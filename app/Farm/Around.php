<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\Farm;
use App\Models\ReferenceList;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

/** What comes from outside the farm: market prices, warnings and services of its district. All of it carries its source and its day. */
final class Around
{
    /** Fewer farms than this say too much about one of them. */
    public const LEAST_FARMS = 5;

    private const DAYS = 7;

    public static function of(Farm $farm, string $today): array
    {
        $near = fn (string $kind) => ReferenceList::where('kind', $kind)->whereNotNull('approved_at')->where('starts_on', '<=', $today)->orderByDesc('starts_on')->orderByDesc('version')->limit(300)->get()
            ->filter(fn ($l) => ($l->data['district'] ?? null) === null || $l->data['district'] === $farm->district);
        $prices = [];
        foreach ($near('market') as $l) {
            foreach ($l->data['prices'] as $p) {
                // The newest price of the own district counts before the one of the country.
                $own = $l->data['district'] !== null;
                if (! isset($prices[$p['what']]) || ($own && ! $prices[$p['what']]['own'])) {
                    $prices[$p['what']] = ['what' => $p['what'], 'low_p' => $p['low_p'], 'high_p' => $p['high_p'], 'on' => $l->starts_on, 'source' => $l->source, 'district' => $l->data['district'], 'own' => $own];
                }
            }
        }

        return [
            'weather' => Weather::of($farm->district, $today),
            'market' => array_map(fn ($p) => array_diff_key($p, ['own' => 1]), array_values($prices)),
            'farmers' => $farm->setting('share_prices') === true && $farm->district !== null ? self::farmers($farm->district, $today) : [],
            'alerts' => $near('alert')->filter(fn ($l) => ($l->data['until'] ?? '9999') >= $today && self::concerns($l->data['kinds'] ?? [], $farm->kinds))
                ->map(fn ($l) => ['id' => $l->id, 'title' => $l->name, 'on' => $l->starts_on, 'source' => $l->source] + $l->data)->values()->all(),
            'services' => $farm->district === null ? [] : ReferenceList::where('kind', 'service')->whereNotNull('approved_at')->orderBy('name')->get()
                ->filter(fn ($l) => $l->data['district'] === $farm->district)->sortBy(fn ($l) => ($l->data['upazila'] ?? null) === $farm->upazila ? 0 : 1)
                ->map(fn ($l) => ['id' => $l->id, 'name' => $l->name, 'source' => $l->source] + $l->data)->values()->all(),
        ];
    }

    private static function concerns(array $kinds, array $farm): bool
    {
        return $kinds === [] || array_intersect($kinds, $farm) !== [];
    }

    /**
     * What farms of a district that agreed to it really got, without a name (F108). Below five farms nothing is shown, and prices
     * far from the middle one are left out.
     */
    public static function farmers(string $district, string $today): array
    {
        return Cache::remember("farmers:$today:".sha1($district), 3600, function () use ($district, $today) {
            $farms = Farm::where('district', $district)->where('settings->share_prices', true)->pluck('id');
            // The only place that reads over several farms: prices alone, and only of farms that joined.
            $sales = DB::table('operations')->whereIn('farm_id', $farms)->whereIn('type', ['batch.sell', 'eggs.out', 'milk.sell'])->where('status', 'done')
                ->where('work_date', '>', Calc::addDays($today, -self::DAYS))->get(['farm_id', 'type', 'data']);
            $kinds = DB::table('batches')->whereIn('farm_id', $farms)->pluck('kind', 'id');
            $by = [];
            foreach ($sales as $o) {
                $d = json_decode($o->data, true);
                $what = match ($o->type) {
                    'batch.sell' => $kinds[$d['batch_id']] ?? null, 'eggs.out' => ($d['way'] ?? null) === 'sold' && $d['grade'] === 'good' ? 'eggs' : null, default => 'milk',
                };
                if ($what !== null && ($d['price_p'] ?? 0) > 0) {
                    $by[$what][$o->farm_id][] = $d['price_p'];
                }
            }
            $out = [];
            foreach ($by as $what => $prices) {
                // Each farm has one voice, however often it sold.
                $each = array_values(array_map(self::middle(...), $prices));
                $middle = self::middle($each);
                $each = array_values(array_filter($each, fn ($p) => abs($p - $middle) * 10 <= 3 * $middle));
                if (count($each) >= self::LEAST_FARMS) {
                    $out[] = ['what' => $what, 'low_p' => min($each), 'high_p' => max($each), 'middle_p' => self::middle($each), 'farms' => count($each), 'on' => $today];
                }
            }

            return $out;
        });
    }

    private static function middle(array $prices): int
    {
        sort($prices);
        $n = count($prices);

        return $n % 2 === 1 ? $prices[intdiv($n, 2)] : Calc::ratio([$prices[$n / 2 - 1] + $prices[$n / 2]], 2);
    }
}
