<?php

namespace App\Ops;

use App\Farm\CurrentFarm;
use App\Farm\Dealers;
use App\Models\AccessToken;
use App\Models\Membership;
use App\Models\Operation;
use App\Models\Unit;
use App\Models\User;

/** Who works on the farm and what they reach. A PIN never passes here, because entries are kept as they came. */
class PeopleOps
{
    #[Op('person.save', 'people', [
        'id' => 'nullable|integer', 'name' => 'required|string|max:120', 'phone' => 'nullable|string|max:20', 'role' => 'required|in:manager,worker,vet,accountant,field',
        'unit_ids' => 'array|max:200', 'unit_ids.*' => 'uuid', 'extra' => 'array', 'extra.*' => 'in:see.money,see.debts',
    ])]
    public function save(Operation $op, array $d, bool $accepted = false): array
    {
        $units = array_values(array_unique($d['unit_ids'] ?? []));
        if (Unit::whereIn('id', $units)->count() !== count($units)) {
            throw new Refused('not_found');
        }
        // Field staff visit the farms of a dealer or a company, and nobody else does.
        if (($d['role'] === 'field') !== Dealers::isDesk() && in_array($d['role'], ['field', 'worker', 'vet'], true)) {
            throw new Refused('role_not_here');
        }
        $row = ['role' => $d['role'], 'unit_ids' => $d['role'] === 'worker' ? $units : null, 'extra' => $d['role'] === 'manager' ? ($d['extra'] ?? []) : null];
        if (isset($d['id'])) {
            $member = $this->other($d['id']);
            // Somebody with an account at geckox.net has their name there.
            if ($member->user->hub_id === null) {
                $member->user->update(['name' => $d['name'], 'phone' => $d['phone'] ?? $member->user->phone]);
            }
            $member->update($row);
        } else {
            $user = User::create(['name' => $d['name'], 'phone' => $d['phone'] ?? null, 'locale' => app()->getLocale()]);
            $member = Membership::create($row + ['user_id' => $user->id]);
        }

        return ['person' => $member->id];
    }

    /** Somebody left: every key of theirs ends now, and what they wrote stays. */
    #[Op('person.stop', 'people', ['id' => 'required|integer'])]
    public function stop(Operation $op, array $d, bool $accepted = false): array
    {
        $member = $this->other($d['id']);
        $member->update(['ends_at' => now(), 'pin_hash' => null]);
        AccessToken::where('membership_id', $member->id)->whereNull('revoked_at')->update(['revoked_at' => now(), 'wipe' => true]);

        return [];
    }

    private function other(int $id): Membership
    {
        $member = Membership::with('user')->findOr($id, fn () => throw new Refused('not_found'));
        if ($member->role === 'owner' || $member->id === app(CurrentFarm::class)->membership()->id) {
            throw new Refused('not_allowed');
        }

        return $member;
    }
}
