<?php

namespace App\Farm;

use App\Models\AppSetting;
use App\Models\Farm;
use App\Models\Message;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Support\Facades\Http;
use Illuminate\Validation\ValidationException;

/**
 * Ways to write to the people a farm trades with. Everybody may share from their own WhatsApp. SMS, WhatsApp and e-mail that go out by
 * themselves are off until the super admin turns them on, with an account of this product and never through the phones of geckox.net.
 */
final class Channels
{
    public const ALL = ['whatsapp', 'sms', 'email', 'share'];

    /** The size of the package decides, not on which device it runs. */
    public const PLANS = ['trial', 'small', 'medium', 'large', 'dealer', 'free'];

    /** @return array<string, array{mode: string, cost: int, plans: array<string, array{on: bool, quota: ?int}>}> */
    public static function all(): array
    {
        $kept = AppSetting::read('channels');
        $out = [];
        foreach (self::ALL as $c) {
            $plans = [];
            foreach (self::PLANS as $p) {
                $plans[$p] = $kept[$c]['plans'][$p] ?? ['on' => $c === 'share', 'quota' => null];
            }
            $out[$c] = ['mode' => $kept[$c]['mode'] ?? ($c === 'share' ? 'on' : 'off'), 'cost' => $kept[$c]['cost'] ?? 0, 'plans' => $plans];
        }

        return $out;
    }

    public static function plan(?array $access): ?string
    {
        if ($access === null) {
            return null;
        }
        if ($access['trial'] ?? false) {
            return 'trial';
        }
        $code = (string) ($access['plan'] ?? '');

        return match (true) {
            $code === 'free', $code === 'dealer' => $code, str_ends_with($code, '-l') => 'large', str_ends_with($code, '-m') => 'medium', default => 'small',
        };
    }

    /** What this farm may use. A channel that is off is not in the answer, so nobody meets its name. @return array<string, array{mode: string, left: ?int}> */
    public static function mine(): array
    {
        $plan = self::plan(License::access());
        $out = [];
        foreach (self::all() as $c => $one) {
            $of = $one['plans'][$plan] ?? ['on' => false];
            if ($one['mode'] !== 'off' && $of['on']) {
                $out[$c] = ['mode' => $one['mode'], 'left' => $of['quota'] === null ? null : max(0, $of['quota'] - self::used($c))];
            }
        }

        return $out;
    }

    private static function used(string $channel): int
    {
        // The quota is of the account, not of each of its farms.
        $farms = Farm::where('account_id', Farm::findOrFail(app(CurrentFarm::class)->id())->account_id)->pluck('id');

        return Message::withoutGlobalScope('farm')->whereIn('farm_id', $farms)->where('channel', $channel)->where('month', self::month())->where('state', '!=', 'failed')->count();
    }

    public static function month(): string
    {
        return now()->timezone('Asia/Dhaka')->format('Y-m');
    }

    /** @return array<string, array<string, mixed>> without the keys */
    public static function carriers(): array
    {
        $kept = AppSetting::read('carriers');
        $has = fn (array $a, array $needs) => array_filter($needs, fn ($n) => blank($a[$n] ?? null)) === [];
        $sms = ($kept['sms'] ?? []) + ['url' => null, 'method' => 'POST', 'fields' => null, 'sender' => null, 'ok' => null];
        $whatsapp = ($kept['whatsapp'] ?? []) + ['phone_id' => null, 'template' => null, 'language' => 'bn'];

        return [
            'sms' => array_diff_key($sms, ['key' => 1]) + ['ready' => $has($sms, ['url', 'fields', 'key']), 'has_key' => filled($sms['key'] ?? null)],
            'whatsapp' => array_diff_key($whatsapp, ['key' => 1]) + ['ready' => $has($whatsapp, ['phone_id', 'template', 'language', 'key']), 'has_key' => filled($whatsapp['key'] ?? null)],
        ];
    }

    public static function save(array $channels, array $carriers): void
    {
        $kept = AppSetting::read('carriers');
        foreach (['sms', 'whatsapp'] as $c) {
            $new = $carriers[$c] ?? [];
            // An empty key keeps the one that is there.
            blank($new['key'] ?? null) && $new['key'] = $kept[$c]['key'] ?? null;
            $kept[$c] = array_intersect_key($new, array_flip(['url', 'method', 'fields', 'sender', 'ok', 'phone_id', 'template', 'language', 'key']));
        }
        $was = AppSetting::read('carriers');
        AppSetting::keep('carriers', $kept);
        foreach (['sms' => 'SMS', 'whatsapp' => 'Automatic WhatsApp'] as $c => $name) {
            if (($channels[$c]['mode'] ?? 'off') === 'on' && ! self::carriers()[$c]['ready']) {
                AppSetting::keep('carriers', $was);
                throw ValidationException::withMessages(["channels.$c.mode" => "$name cannot be switched on before its account below is filled in."]);
            }
        }
        AppSetting::keep('channels', $channels);
    }

    /** An SMS in Bangla has 70 letters, or 67 in each part of a longer one. In plain Latin letters it is 160 and 153. */
    public static function parts(string $text): int
    {
        $latin = preg_match('/^[\x0A\x0D\x20-\x5F\x61-\x7A]*$/', $text) === 1;
        $n = intdiv(strlen(mb_convert_encoding($text, 'UTF-16BE', 'UTF-8')), 2);
        [$one, $each] = $latin ? [160, 153] : [70, 67];

        return $n <= $one ? 1 : (int) ceil($n / $each);
    }

    /** @return bool did the carrier take it? */
    public static function carry(string $channel, string $to, string $text): bool
    {
        $a = AppSetting::read('carriers')[$channel];
        try {
            if ($channel === 'whatsapp') {
                return Http::withToken($a['key'])->timeout(15)->connectTimeout(5)->withoutRedirecting()
                    ->post('https://graph.facebook.com/'.config('farm.whatsapp_version')."/{$a['phone_id']}/messages", ['messaging_product' => 'whatsapp', 'to' => ltrim($to, '+'), 'type' => 'template',
                        // A variable of a template may hold no line breaks.
                        'template' => ['name' => $a['template'], 'language' => ['code' => $a['language']], 'components' => [['type' => 'body', 'parameters' => [['type' => 'text', 'text' => preg_replace('/\s+/u', ' ', $text)]]]]]])->successful();
            }
            parse_str(strtr($a['fields'], ['{' => '%7B', '}' => '%7D']), $fields);
            $fields = array_map(fn ($v) => is_string($v) ? strtr($v, ['{key}' => $a['key'], '{sender}' => (string) $a['sender'], '{to}' => ltrim($to, '+'), '{text}' => $text]) : $v, $fields);
            $http = Http::timeout(15)->connectTimeout(5)->withoutRedirecting();
            $answer = ($a['method'] ?? 'POST') === 'GET' ? $http->get($a['url'], $fields) : $http->asForm()->post($a['url'], $fields);

            return $answer->successful() && (blank($a['ok'] ?? null) || str_contains($answer->body(), $a['ok']));
        } catch (ConnectionException) {
            return false;
        }
    }

    /** A number of Bangladesh as +8801XXXXXXXXX, or null. */
    public static function number(?string $phone): ?string
    {
        $n = preg_replace('/[^0-9]/', '', strtr((string) $phone, array_combine(['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'], range(0, 9))));

        return preg_match('/^(?:880|0)?(1[3-9]\d{8})$/', $n, $m) ? "+880$m[1]" : null;
    }
}
