<?php

namespace App\Farm;

use App\Calc\Calc;
use App\Models\AppSetting;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

/**
 * The forecast of a district (F090), from api.met.no: MET Norway, CC BY 4.0. Only the middle of the district goes out, never where
 * a farm is. Their rules: say who asks, wait until `Expires`, and ask with `If-Modified-Since`.
 */
final class Weather
{
    public const SOURCE = 'MET Norway, CC BY 4.0, api.met.no';

    private const DAYS = 4;

    public static function on(): bool
    {
        return self::agent() !== null;
    }

    /** Who asks, as their rules want it. The super admin writes it, else it stands in .env. */
    public static function agent(): ?string
    {
        return AppSetting::read('general')['weather_agent'] ?? (config('farm.weather.agent') ?: null);
    }

    /** @return array{days: list<array>, source: string, at: int}|null */
    public static function of(?string $district, string $today): ?array
    {
        $kept = $district === null || ! self::on() ? null : Cache::get("weather:$district");
        $days = array_values(array_filter($kept['days'] ?? [], fn ($d) => $d['on'] >= $today));

        return $days === [] ? null : ['days' => $days, 'source' => self::SOURCE, 'at' => $kept['at']];
    }

    /** Asks when the last answer has run out. A failure leaves the old forecast, with its own time. */
    public static function fetch(string $district): bool
    {
        $place = collect(self::places())->firstWhere('id', $district);
        $kept = Cache::get("weather:$district");
        if (! $place || ($kept !== null && $kept['until'] > now()->timestamp)) {
            return false;
        }
        $answer = Http::timeout(10)->withHeaders(['User-Agent' => self::agent()] + (isset($kept['modified']) ? ['If-Modified-Since' => $kept['modified']] : []))
            ->get(config('farm.weather.url'), ['lat' => $place['lat'] / 100, 'lon' => $place['lon'] / 100])->throw();
        $until = rescue(fn () => Carbon::parse($answer->header('Expires'))->timestamp, now()->addHour()->timestamp, false);
        $new = $answer->status() === 304 ? $kept : ['days' => self::days($answer->json('properties.timeseries') ?? []), 'at' => now()->timestamp, 'modified' => $answer->header('Last-Modified') ?: null];
        Cache::put("weather:$district", ['until' => max($until, now()->addMinutes(30)->timestamp)] + $new, 3 * 86400);

        return true;
    }

    /** Hours in UTC become days in Dhaka with their highest and lowest. A day of which less than half is known is left out. */
    private static function days(array $hours): array
    {
        $days = [];
        foreach ($hours as $h) {
            $c = $h['data']['instant']['details']['air_temperature'] ?? null;
            if ($c === null) {
                continue;
            }
            $time = Carbon::parse($h['time'])->timezone('Asia/Dhaka');
            $days[$time->toDateString()][] = [(int) round($c * 10), (int) round($h['data']['instant']['details']['relative_humidity'] ?? 0), $time->hour];
        }
        $days = array_filter($days, fn ($d) => max(array_column($d, 2)) - min(array_column($d, 2)) >= 12);

        return array_map(fn ($on, $d) => ['on' => $on, 'high_c10' => max(array_column($d, 0)), 'low_c10' => min(array_column($d, 0)), 'humid' => Calc::ratio([array_sum(array_column($d, 1))], count($d))],
            array_slice(array_keys($days), 0, self::DAYS), array_slice(array_values($days), 0, self::DAYS));
    }

    /** @return list<array{id: string, bn: string, lat: int, lon: int, upazilas: list<array{0: string, 1: string}>}> */
    public static function places(): array
    {
        return once(fn () => json_decode(file_get_contents(base_path('shared/places.json')), true)['districts']);
    }
}
