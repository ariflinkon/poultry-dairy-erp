<?php

namespace App\Http\Controllers;

use App\Calc\Calc;
use App\Farm\Channels;
use App\Farm\CurrentFarm;
use App\Farm\Erase;
use App\Farm\HerdBook;
use App\Farm\Lists;
use App\Farm\Weather;
use App\Hub\Face;
use App\Hub\Hub;
use App\Hub\Palette;
use App\Models\Account;
use App\Models\AppSetting;
use App\Models\Batch;
use App\Models\Farm;
use App\Models\Message;
use App\Models\Operation;
use App\Models\ReferenceList;
use App\Models\Unit;
use App\Models\User;
use App\Ops\Desk;
use App\Ops\FarmOps;
use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

/**
 * The super admin works at geckox.net; its server asks here with signed calls and keeps the reason and the name of who did it.
 * No answer holds the name of a buyer, a phone number, a price or a profit of a farm.
 */
class AdminController extends Controller
{
    private const QUIET_DAYS = 7;

    public function __invoke(Request $request, string $what): JsonResponse
    {
        app()->setLocale('en');
        $act = match ($what) {
            'overview' => $this->overview(...), 'customers' => $this->customers(...), 'customer' => $this->customer(...),
            'customer/recheck' => $this->recheck(...), 'customer/suspend' => $this->suspend(...), 'customer/logs' => $this->look(...),
            'branding' => fn () => Face::page(), 'branding/save' => $this->saveFace(...), 'branding/back' => function () {
                abort_unless(Face::back(), 422, 'There is no look before this one.');

                return Face::page();
            },
            'channels' => $this->channels(...), 'channels/save' => $this->saveChannels(...), 'report' => $this->report(...),
            'settings' => $this->settings(...), 'settings/save' => $this->saveSettings(...),
            'lists' => $this->lists(...), 'lists/one' => $this->list(...), 'lists/save' => $this->saveList(...), 'lists/approve' => $this->approve(...), 'lists/withdraw' => $this->withdraw(...),
            default => abort(404),
        };
        // An answer that got lost is asked for again with the same id, and nothing is done twice.
        $id = $request->json('request');

        return response()->json(is_string($id) ? $this->once($id, fn () => $act($request)) : $act($request));
    }

    private function once(string $id, Closure $act): array
    {
        return Cache::lock("admin:$id", 30)->block(20, function () use ($id, $act) {
            $done = Cache::get("admin-done:$id");
            if (! is_array($done)) {
                Cache::put("admin-done:$id", $done = $act(), 600);
            }

            return $done;
        });
    }

    private function overview(): array
    {
        $accounts = Account::real()->get();
        $samples = Farm::whereNotNull('sample')->pluck('id');
        $used = $this->lastUse();
        $states = array_fill_keys(['trial', 'active', 'grace', 'read_only', 'suspended'], 0);
        foreach ($accounts as $a) {
            $states[self::state($a)]++;
        }
        $quiet = Farm::whereNull('sample')->pluck('account_id', 'id')->groupBy(fn ($account) => $account, preserveKeys: true)->filter(fn ($farms) => max([0, ...$farms->keys()->map(fn ($id) => strtotime($used[$id] ?? '1970-01-01'))]) < now()->subDays(self::QUIET_DAYS)->timestamp);
        $living = $quiet->keys()->intersect($accounts->filter(fn ($a) => in_array(self::state($a), ['trial', 'active', 'grace'], true))->pluck('id'))->count();
        // Of those whose first trial is over: how many have bought.
        $was = $accounts->filter(fn ($a) => $a->created_at->lt(now()->subDays(14)));
        $bought = $was->filter(fn ($a) => $a->access !== null && ! ($a->access['trial'] ?? false));
        $entries = fn (int $hours) => DB::table('operations')->whereNotIn('farm_id', $samples)->where('received_at', '>', now()->subHours($hours))->count();
        $refused = DB::table('operations')->whereNotIn('farm_id', $samples)->where('received_at', '>', now()->subDays(7))->where('status', 'refused')->count();
        $jobs = DB::table('failed_jobs')->count();
        $ran = Cache::get('scheduler-ran');
        $waiting = ReferenceList::whereNull('approved_at')->whereNull('approved_by')->count();
        $daily = DB::table('operations')->whereNotIn('farm_id', $samples)->where('received_at', '>', now()->subDays(14))->selectRaw('DATE(CONVERT_TZ(received_at, "+00:00", "+06:00")) d, COUNT(*) n, COUNT(DISTINCT farm_id) f, SUM(status = "refused") r')->groupBy('d')->orderByDesc('d')->get();

        return [
            'states' => $states,
            'facts' => [
                ['Farms', number_format(Farm::whereNull('sample')->count()), $accounts->count().' customers', null],
                ['Quiet for '.self::QUIET_DAYS.' days', number_format($living), 'with a running package or trial', $living > 0 ? 'warning' : null],
                ['From trial to package', $was->isEmpty() ? 'none yet' : round($bought->count() / $was->count() * 100).'%', $bought->count().' of '.$was->count().' who came more than 14 days ago', null],
                ['Running batches', number_format(DB::table('batches')->where('state', '!=', 'closed')->count()), 'and '.number_format(DB::table('animals')->whereNotIn('state', HerdBook::GONE)->count()).' animals', null],
                ['Entries in 24 hours', number_format($entries(24)), number_format($refused).' refused in 7 days', null],
                ['Lists that wait', number_format($waiting), 'written, not approved', $waiting > 0 ? 'warning' : null],
                ['Failed jobs', number_format($jobs), 'Cron ran: '.($ran === null ? 'never' : Carbon::createFromTimestamp($ran)->diffForHumans()), $jobs > 0 || ! $ran || $ran < now()->subMinutes(10)->timestamp ? 'danger' : null],
            ],
            'daily' => ['columns' => ['Entries', 'Farms that wrote', 'Refused'], 'rows' => $daily->map(fn ($r) => [$r->d, (int) $r->n, (int) $r->f, (int) $r->r])->all()],
            'missing' => array_keys(array_filter(['HUB_TOOL_SECRET' => ! Hub::ready(), 'WEATHER_AGENT' => ! Weather::agent()])),
            'alarms' => array_values(array_filter([
                Cache::get('ledgers-differ') ? 'The nightly check found '.Cache::get('ledgers-differ').' stock or money totals that differ from their lines. See the log.' : null,
                ReferenceList::where('kind', 'vaccine_plan')->whereNotNull('approved_at')->doesntExist() ? 'No vaccine plan is approved, so farmers write the days themselves.' : null,
                ReferenceList::where('kind', 'medicine')->whereNotNull('approved_at')->doesntExist() ? 'No list of medicines is approved, so farmers copy the withdrawal days from the label.' : null,
            ])),
        ];
    }

    public static function state(Account $a): string
    {
        $access = $a->access;
        $now = now()->timestamp;

        return match (true) {
            $a->suspended_at !== null, in_array($access['status'] ?? null, ['suspended', 'revoked'], true) => 'suspended',
            $access === null => 'read_only',
            ($access['ends_at'] ?? null) === null || $access['ends_at'] >= $now => ($access['trial'] ?? false) ? 'trial' : 'active',
            ($access['grace_until'] ?? 0) >= $now => 'grace',
            default => 'read_only',
        };
    }

    /** @return array<int, string> farm => last use of a key */
    private function lastUse(): array
    {
        return DB::table('access_tokens')->groupBy('farm_id')->selectRaw('farm_id, MAX(used_at) u')->pluck('u', 'farm_id')->filter()->all();
    }

    private function customers(Request $request): array
    {
        $d = $request->validate(['search' => 'nullable|string|max:80', 'state' => 'nullable|string', 'page' => 'nullable|integer|min:1', 'per_page' => 'nullable|integer|between:1,100']);
        $all = Account::real()->when($d['search'] ?? null, fn ($q, $s) => $q->where(fn ($q) => $q->where('name', 'like', '%'.addcslashes($s, '%_\\').'%')->orWhereIn('owner_id', DB::table('users')->where('name', 'like', '%'.addcslashes($s, '%_\\').'%')->select('id'))))
            ->orderByDesc('id')->get()->filter(fn ($a) => ! isset($d['state']) || self::state($a) === $d['state'])->values();
        $each = $d['per_page'] ?? 25;
        $page = new LengthAwarePaginator($all->forPage($d['page'] ?? 1, $each)->values(), $all->count(), $each, $d['page'] ?? 1);

        return ['items' => $page->getCollection()->map($this->row(...))->all(), 'total' => $page->total()];
    }

    private function row(Account $a): array
    {
        $farms = Farm::where('account_id', $a->id)->get();
        $ids = $farms->pluck('id');
        $most = $a->access['entitlements'] ?? [];
        $owner = DB::table('users')->find($a->owner_id);
        $line = fn (int $used, ?int $limit) => ['used' => $used, 'limit' => $limit, 'warn' => $limit !== null && $used * 10 >= $limit * 9, 'full' => $limit !== null && $used >= $limit];
        $birds = (int) DB::table('ledger_balances')->whereIn('farm_id', $ids)->where(['ledger' => 'birds', 'account' => 'shed'])->whereIn('batch_id', DB::table('batches')->whereIn('farm_id', $ids)->where('state', '!=', 'closed')->select('id'))->sum('qty');
        $end = $a->access['ends_at'] ?? null;

        return [
            'id' => $a->id, 'name' => $a->name, 'owner' => ['name' => $owner->name, 'geckox_id' => $owner->hub_id], 'state' => self::state($a), 'suspended_reason' => $a->suspended_reason, 'delete_requested_at' => $a->erase_at?->subDays(Erase::DAYS)->toIso8601String(),
            'plan_name' => $a->access['plan_name'] ?? $a->access['plan'] ?? null, 'license' => $a->access['license'] ?? null, 'ends_at' => $end === null ? null : Carbon::createFromTimestamp($end)->toIso8601String(),
            'kinds' => $farms->pluck('kinds')->flatten()->unique()->values()->all(),
            'usage' => [
                'birds' => $line($birds, $most['max_birds'] ?? null),
                'cattle' => $line(DB::table('animals')->whereIn('farm_id', $ids)->whereNotIn('state', HerdBook::GONE)->count(), $most['max_cattle'] ?? null),
                'farms' => $line($farms->count(), null),
                'storage_mb' => $line((int) ceil(DB::table('files')->whereIn('farm_id', $ids)->sum('bytes') / 1048576), null),
            ],
            'last_active_at' => collect($this->lastUse())->only($ids)->max(),
            'support_until' => $farms->max('support_until')?->isFuture() ? $farms->max('support_until')->toIso8601String() : null,
        ];
    }

    private function account(Request $request): Account
    {
        return Account::findOr((int) $request->json('company'), fn () => abort(404));
    }

    private function customer(Request $request): array
    {
        $a = $this->account($request);

        return $this->row($a) + ['checked_at' => $a->access_at?->toIso8601String(), 'created_at' => $a->created_at->toIso8601String(),
            'devices' => DB::table('access_tokens')->whereIn('access_tokens.farm_id', Farm::where('account_id', $a->id)->select('id'))->whereNull('revoked_at')->where('client', 'app')->join('memberships', 'memberships.id', '=', 'membership_id')
                ->orderByDesc('used_at')->limit(50)->get(['access_tokens.id', 'device_name', 'role', 'used_at', 'platform', 'app_version'])
                // The role is enough here. The names of workers belong to the farm.
                ->map(fn ($t) => ['id' => $t->id, 'name' => $t->device_name ?? 'Phone', 'platform' => $t->platform ?? 'phone', 'app_version' => $t->app_version ?? '', 'user' => ['name' => $t->role], 'last_seen_at' => $t->used_at])->all()];
    }

    private function recheck(Request $request): array
    {
        $a = $this->account($request);
        $a->update(['access_stale' => true]);
        Cache::forget("access:$a->id");
        Hub::freshen($a);

        return $this->row($a->refresh());
    }

    private function suspend(Request $request): array
    {
        $a = $this->account($request);
        $on = $request->boolean('suspend');
        $a->update(['suspended_at' => $on ? now() : null, 'suspended_reason' => $on ? mb_substr((string) $request->json('reason'), 0, 300) : null]);

        return $this->row($a);
    }

    /** What the owner lets the support see for 24 hours: how the farm is set up and what went wrong. That somebody looked stands in the history of the farm. */
    private function look(Request $request): array
    {
        $farms = Farm::where('account_id', $this->account($request)->id)->where('support_until', '>', now())->get();
        abort_if($farms->isEmpty(), 403, 'The owner has not allowed the support to look, or the 24 hours are over.');
        $parts = [];
        foreach ($farms as $farm) {
            app(CurrentFarm::class)->run($farm->id, function () use ($farm, &$parts) {
                $today = Calc::dhakaDate(now()->timestamp);
                Desk::note('support.look', [], 'web', by: User::firstOrCreate(['hub_id' => 0], ['name' => __('setup.support', locale: 'bn')])->id);
                $units = Unit::orderBy('name')->get();
                $parts[] = ['title' => "$farm->name: houses", 'columns' => ['Name', 'Kind', 'State', 'Room for'], 'rows' => $units->map(fn ($u) => [$u->name, $u->type, $u->state, $u->capacity ?? ''])->all()];
                $parts[] = ['title' => "$farm->name: batches", 'columns' => ['Name', 'Kind', 'State', 'Placed on', 'Age in days', 'House'], 'rows' => Batch::orderByDesc('placed_on')->limit(40)->get()
                    ->map(fn ($b) => [$b->name, $b->kind, $b->state, $b->placed_on, Calc::ageDays($b->placed_on, $today), $units->firstWhere('id', $b->unit_id)?->name ?? ''])->all()];
                // What was written stays with the farm. Its kind, its time and why it was refused help to find a fault.
                $parts[] = ['title' => "$farm->name: last entries", 'columns' => ['Written', 'For the day', 'What', 'From', 'State', 'Why'], 'rows' => Operation::orderByDesc('id')->limit(150)->get()
                    ->map(fn ($o) => [$o->received_at->timezone('Asia/Dhaka')->format('d M, H:i'), $o->work_date, $o->type, $o->client, $o->status, $o->result['code'] ?? ''])->all()];
            });
        }

        return ['parts' => $parts];
    }

    private function saveFace(Request $request): array
    {
        $colour = ['nullable', 'regex:/^#[0-9a-fA-F]{6}$/D'];
        $d = $request->validate(['name' => 'required|string|max:60', 'name_en' => 'required|string|max:60', 'title' => 'nullable|string|max:80', 'title_en' => 'nullable|string|max:80', 'main' => $colour, 'accent' => $colour,
            'font' => 'nullable|in:'.implode(',', array_keys(Palette::FONTS['font'])), 'font_en' => 'nullable|in:'.implode(',', array_keys(Palette::FONTS['font_en'])), 'pictures' => 'array', 'pictures.*' => 'nullable|string|max:2900000']);
        Face::save($d, $d['pictures'] ?? []);

        return Face::page();
    }

    private function channels(): array
    {
        $by = array_count_values(array_filter(Account::real()->get()->map(fn ($a) => Channels::plan($a->access))->all()));

        return ['plans' => Channels::PLANS, 'agencies' => array_map(fn ($p) => $by[$p] ?? 0, array_combine(Channels::PLANS, Channels::PLANS)), 'channels' => Channels::all(), 'carriers' => Channels::carriers()];
    }

    private function saveChannels(Request $request): array
    {
        $d = $request->validate([
            'channels' => 'required|array:whatsapp,sms,email,share', 'channels.*.mode' => 'required|in:off,test,on', 'channels.*.cost' => 'required|integer|between:0,100000',
            'channels.*.plans' => ['required', 'array:'.implode(',', Channels::PLANS)], 'channels.*.plans.*.on' => 'required|boolean', 'channels.*.plans.*.quota' => 'nullable|integer|between:0,1000000',
            'carriers' => 'required|array:sms,whatsapp', 'carriers.sms.url' => ['nullable', 'url:https', 'max:300'], 'carriers.sms.method' => 'nullable|in:POST,GET', 'carriers.sms.fields' => 'nullable|string|max:1000',
            'carriers.sms.sender' => 'nullable|string|max:60', 'carriers.sms.ok' => 'nullable|string|max:100', 'carriers.sms.key' => 'nullable|string|max:1000',
            'carriers.whatsapp.phone_id' => 'nullable|digits_between:5,30', 'carriers.whatsapp.template' => ['nullable', 'regex:/^[a-z0-9_]{1,200}$/'], 'carriers.whatsapp.language' => ['nullable', 'regex:/^[a-z]{2}(_[A-Z]{2})?$/'], 'carriers.whatsapp.key' => 'nullable|string|max:1000',
        ]);
        Channels::save($d['channels'], $d['carriers']);

        return $this->channels();
    }

    private function report(Request $request): array
    {
        $month = $request->validate(['month' => ['nullable', 'regex:/^\d{4}-(0[1-9]|1[0-2])$/']])['month'] ?? Channels::month();
        $rows = Message::withoutGlobalScope('farm')->where('month', $month)->join('farms', 'farms.id', '=', 'messages.farm_id')->join('accounts', 'accounts.id', '=', 'farms.account_id')
            ->groupBy('accounts.id', 'channel')
            ->selectRaw('accounts.id company, channel, SUM(messages.state = "sent") messages, SUM(IF(messages.state = "sent", parts, 0)) parts, SUM(cost_p) cost, SUM(messages.state = "test") test, SUM(messages.state = "failed") failed')->toBase()->get();
        $accounts = Account::whereIn('id', $rows->pluck('company')->unique())->get()->keyBy('id');
        $owners = DB::table('users')->whereIn('id', $accounts->pluck('owner_id'))->pluck('name', 'id');

        return ['month' => $month, 'months' => Message::withoutGlobalScope('farm')->distinct()->orderByDesc('month')->limit(24)->pluck('month')->push(Channels::month())->unique()->sortDesc()->values()->all(),
            'rows' => $rows->map(fn ($r) => ['agency' => $accounts[$r->company]->name, 'owner' => $owners[$accounts[$r->company]->owner_id], 'plan' => Channels::plan($accounts[$r->company]->access), 'channel' => $r->channel,
                'messages' => (int) $r->messages, 'parts' => (int) $r->parts, 'cost' => (int) $r->cost, 'test' => (int) $r->test, 'failed' => (int) $r->failed])->all()];
    }

    private function settings(): array
    {
        return ['settings' => AppSetting::read('general') + ['support_whatsapp' => null, 'weather_agent' => null], 'providers' => ['weather' => ['key' => Weather::agent() ? 'set' : 'missing']]];
    }

    private function saveSettings(Request $request): array
    {
        $d = $request->validate(['settings' => 'required|array:support_whatsapp,weather_agent', 'settings.support_whatsapp' => ['nullable', 'string', fn ($a, $v, $no) => Channels::number($v) ?? $no('Write a mobile number of Bangladesh, such as 01712345678.')],
            'settings.weather_agent' => ['nullable', 'string', 'max:200', 'regex:/^[A-Za-z0-9._-]+\/[0-9.]+ (https:\/\/\S+|\S+@\S+)$/']], ['settings.weather_agent.regex' => 'Write it like "farmbook/1.0 https://example.com/contact".'])['settings'];
        AppSetting::keep('general', ['support_whatsapp' => Channels::number($d['support_whatsapp'] ?? null), 'weather_agent' => $d['weather_agent'] ?? null]);

        return $this->settings();
    }

    private function lists(): array
    {
        $rows = ReferenceList::orderByDesc('id')->limit(1000)->get();
        $used = DB::table('batches')->whereNotNull('standard_id')->where('state', '!=', 'closed')->groupBy('standard_id')->selectRaw('standard_id, COUNT(*) n')->pluck('n', 'standard_id');

        return ['kinds' => Lists::described(), 'animals' => FarmOps::KINDS, 'what' => Lists::WHAT, 'districts' => array_map(fn ($p) => ['id' => $p['id'], 'upazilas' => array_column($p['upazilas'], 0)], Weather::places()),
            'items' => $rows->map(fn ($l) => $l->only('id', 'kind', 'code', 'version', 'name', 'source', 'starts_on', 'approved_by') + ['approved_at' => $l->approved_at?->toIso8601String(), 'withdrawn' => $l->approved_at === null && $l->approved_by !== null,
                'lines' => count($l->data['days'] ?? $l->data['prices'] ?? $l->data['rows'] ?? []), 'about' => array_diff_key($l->data, ['days' => 1, 'prices' => 1, 'rows' => 1]), 'batches' => (int) ($used[$l->id] ?? 0)])->all()];
    }

    private function list(Request $request): array
    {
        $l = ReferenceList::findOr((int) $request->json('id'), fn () => abort(404));

        return $l->only('id', 'kind', 'name', 'source', 'version') + ['rows' => $l->data['days'] ?? $l->data['prices'] ?? $l->data['rows'] ?? []];
    }

    private function saveList(Request $request): array
    {
        $d = $request->validate(['kind' => ['required', Rule::in(array_keys(Lists::KINDS))], 'name' => 'required|string|max:160', 'code' => 'nullable|string|max:80', 'source' => 'required|string|min:5|max:1000', 'starts_on' => 'required|date_format:Y-m-d', 'rows' => 'nullable|string|max:400000',
            'data' => 'nullable|array:kind,kinds,district,upazila,until,words,what,phone', 'data.kind' => 'nullable|string', 'data.kinds' => 'nullable|array', 'data.kinds.*' => 'string', 'data.district' => 'nullable|string|max:40', 'data.upazila' => 'nullable|string|max:60', 'data.until' => 'nullable|date_format:Y-m-d',
            'data.words' => 'nullable|string|max:600', 'data.what' => 'nullable|string|max:120', 'data.phone' => 'nullable|string|max:20']);
        $l = Lists::add($d);

        return ['id' => $l->id, 'version' => $l->version] + $this->lists();
    }

    private function approve(Request $request): array
    {
        $d = $request->validate(['id' => 'required|integer', 'by' => 'required|string|min:3|max:120']);
        $l = ReferenceList::findOr($d['id'], fn () => abort(404));
        abort_if($l->approved_at !== null, 422, 'This version is approved already.');
        $l->update(['approved_by' => $d['by'], 'approved_at' => now()]);

        return $this->lists();
    }

    /** It is no longer offered. Batches that began with it, and entries that were filled in with it, stay as they are. */
    private function withdraw(Request $request): array
    {
        $l = ReferenceList::findOr((int) $request->json('id'), fn () => abort(404));
        abort_if($l->approved_at === null, 422, 'This version is not in use.');
        $l->update(['approved_at' => null]);

        return $this->lists();
    }
}
