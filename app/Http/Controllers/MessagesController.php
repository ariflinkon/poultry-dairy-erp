<?php

namespace App\Http\Controllers;

use App\Farm\Channels;
use App\Farm\CurrentFarm;
use App\Farm\License;
use App\Farm\Words;
use App\Models\Farm;
use App\Models\LedgerBalance;
use App\Models\Message;
use App\Models\Party;
use App\Ops\Desk;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

/** A reminder of a debt that goes out by itself, when the super admin has turned that on. The words are made here, so nobody can send anything else with it. */
class MessagesController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $me = app(CurrentFarm::class)->membership();
        $token = $request->attributes->get('token');
        $d = $request->validate(['id' => 'required|uuid', 'channel' => 'required|in:sms,whatsapp', 'party_id' => 'required|uuid']);
        if (! $me->can('see.debts') || ! $me->can('sell')) {
            return $this->no('not_allowed', 403);
        }
        if (! License::mayWrite($token->client)) {
            return $this->no('package_ended', 403);
        }

        // One after another, so that two at once cannot pass the quota.
        return Cache::lock('messages:'.Farm::findOrFail($me->farm_id)->account_id, 40)->block(20, function () use ($d, $me, $token) {
            if ($old = Message::withoutGlobalScope('farm')->find($d['id'])) {
                return $old->farm_id === $me->farm_id ? response()->json(['state' => $old->state]) : $this->no('id_taken', 422);
            }
            $may = Channels::mine()[$d['channel']] ?? null;
            if ($may === null) {
                return $this->no('not_found', 404);
            }
            if ($may['left'] === 0) {
                return $this->no('messages_used', 422);
            }
            $party = Party::find($d['party_id']);
            $owes = $party ? (int) LedgerBalance::where(['ledger' => 'money', 'account' => 'receivable', 'party_id' => $party->id])->sum('qty') : 0;
            if ($owes <= 0) {
                return $this->no($party ? 'owes_nothing' : 'not_found', $party ? 422 : 404);
            }
            if (($to = Channels::number($party->phone)) === null) {
                return $this->no('no_phone', 422);
            }
            // The same person is not asked twice a day.
            if (Message::where('party_id', $party->id)->whereIn('state', ['sent', 'test', 'sending'])->where('created_at', '>', now()->subHours(20))->exists()) {
                return $this->no('asked_today', 422);
            }
            $text = __('card.due', ['farm' => Farm::findOrFail($me->farm_id)->name, 'taka' => Words::taka($owes)]);
            $parts = $d['channel'] === 'sms' ? Channels::parts($text) : 1;
            $message = Message::create(['id' => $d['id'], 'user_id' => $me->user_id, 'party_id' => $party->id, 'channel' => $d['channel'], 'state' => 'sending', 'parts' => $parts,
                'cost_p' => $parts * Channels::all()[$d['channel']]['cost'], 'month' => Channels::month()]);
            $state = $may['mode'] === 'test' ? 'test' : (Channels::carry($d['channel'], $to, $text) ? 'sent' : 'failed');
            $message->update(['state' => $state] + ($state !== 'sent' ? ['cost_p' => 0] : []));
            Desk::note('message.send', ['channel' => $d['channel'], 'party_id' => $party->id, 'state' => $state], $token->client, $token->device);

            return $state === 'failed' ? $this->no('not_sent', 502) : response()->json(['state' => $state]);
        });
    }

    private function no(string $code, int $status): JsonResponse
    {
        return response()->json(['error' => ['code' => $code, 'message' => __("refused.$code")]], $status);
    }
}
