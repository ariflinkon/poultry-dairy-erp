<?php

namespace App\Farm;

use App\Models\Account;
use App\Models\Farm;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;

/** Takes a farm away with everything in it. There is no way back, so whoever calls this has asked first. */
final class Erase
{
    /** So long the owner may still change their mind. */
    public const DAYS = 7;

    /** Everything of one customer: all farms, the people in them, their photos and papers, and the customer. */
    public static function account(Account $account): void
    {
        foreach (Farm::where('account_id', $account->id)->get() as $farm) {
            self::farm($farm);
        }
        DB::transaction(function () use ($account) {
            DB::table('account_phones')->where('account_id', $account->id)->delete();
            $account->delete();
            // Who also works in the farm of somebody else stays a person there.
            DB::table('users')->where('id', $account->owner_id)->whereNotIn('id', DB::table('memberships')->select('user_id'))->delete();
        });
    }

    public static function farm(Farm $farm): void
    {
        DB::transaction(function () use ($farm) {
            // A farm that let this dealer look keeps its own note, and nobody looks any more.
            DB::table('grants')->where('desk_id', $farm->id)->update(['desk_id' => null, 'revoked_at' => now()]);
            $people = DB::table('memberships')->where('farm_id', $farm->id)->pluck('user_id');
            // All rows that point at each other go together, so their order does not matter.
            Schema::withoutForeignKeyConstraints(function () use ($farm) {
                foreach (self::tables() as $table) {
                    DB::table($table)->where('farm_id', $farm->id)->delete();
                }
                $farm->delete();
            });
            // Somebody who worked nowhere else and never signed in at geckox.net is not kept either.
            DB::table('users')->whereIn('id', $people)->whereNull('hub_id')->whereNotIn('id', DB::table('memberships')->select('user_id'))->whereNotIn('id', DB::table('accounts')->select('owner_id'))->delete();
        });
        Storage::disk('local')->deleteDirectory("farms/$farm->id");
    }

    /** @return list<string> every table that holds data of a farm, or those of them that also have this column */
    public static function tables(string $with = 'farm_id'): array
    {
        $having = fn (string $column) => DB::table('information_schema.columns')->where('table_schema', DB::getDatabaseName())->where('column_name', $column)->orderBy('table_name')->pluck('table_name')->all();

        return array_values(array_intersect($having('farm_id'), $having($with)));
    }
}
