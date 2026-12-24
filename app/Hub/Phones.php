<?php

namespace App\Hub;

use App\Farm\Words;
use App\Models\AccessToken;
use App\Models\Account;
use App\Models\AccountPhone;
use App\Models\Farm;
use App\Models\LinkedPhone;
use App\Models\User;
use App\Ops\Refused;
use Illuminate\Http\Client\RequestException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * How many phones the package allows. geckox.net counts them. When it is silent a phone comes in all the same and is counted later,
 * because a farmer in a shed must not wait for another server.
 */
final class Phones
{
    /** The app says with every call what it is: `android 12 1.0.3` (platform, build, version). @return array{platform: string, build: ?int, version: ?string} */
    public static function told(Request $request): array
    {
        preg_match('/^(android|ios) (\d{1,9}) ([0-9A-Za-z.+-]{1,20})$/', (string) $request->header('X-App'), $m);

        return ['platform' => $m[1] ?? 'android', 'build' => isset($m[2]) ? (int) $m[2] : null, 'version' => $m[3] ?? null];
    }

    public static function tooOld(Request $request): bool
    {
        $app = self::told($request);

        return $app['build'] !== null && $app['build'] < (int) (Cache::get('app-releases')[$app['platform']]['min_build'] ?? 0);
    }

    /** @throws Refused when all places are taken */
    public static function enter(Account $account, string $device, ?string $name, Request $request): void
    {
        $app = self::told($request);
        $phone = AccountPhone::firstOrCreate(['account_id' => $account->id, 'device' => $device], ['name' => $name, 'platform' => $app['platform'], 'version' => $app['version'], 'public_key' => self::newKey()]);
        try {
            self::register($account, $phone);
        } catch (Refused $e) {
            $phone->delete();
            throw $e;
        }
    }

    /** @throws Refused */
    private static function register(Account $account, AccountPhone $phone): void
    {
        $license = $account->access['license'] ?? null;
        if ($phone->hub_id !== null || $license === null || ! Hub::ready()) {
            return;
        }
        try {
            $answer = Hub::call('devices', ['user' => User::whereKey($account->owner_id)->value('hub_id'), 'license' => $license, 'device_id' => self::id($phone->public_key), 'public_key' => $phone->public_key,
                'platform' => $phone->platform, 'name' => $phone->name ?? 'Phone', 'app_version' => $phone->version ?? '']);
            $phone->update(['hub_id' => $answer['device']['id'] ?? null]);
        } catch (RequestException $e) {
            $code = $e->response->json('error.code');
            if ($code === 'DEVICE_LIMIT_REACHED') {
                throw new Refused('phones_full', ['most' => Words::digits((string) ($e->response->json('error.max_devices') ?? $e->response->json('error.details.max_devices') ?? $account->access['entitlements']['max_mobile_devices'] ?? ''))]);
            }
            if ($code === 'PLATFORM_NOT_ALLOWED') {
                throw new Refused('app_not_in_package');
            }
            Log::warning('A phone was not counted: '.($code ?? $e->response->status()));
        } catch (Throwable $e) {
            Log::warning('A phone was not counted: '.class_basename($e));
        }
    }

    /** Phones that came in while geckox.net was silent, or before a new licence, are counted afterwards. Nobody is thrown out by this. */
    public static function catchUp(Account $account): void
    {
        foreach (AccountPhone::where('account_id', $account->id)->whereNull('hub_id')->limit(3)->get() as $phone) {
            rescue(fn () => self::register($account, $phone), report: false);
        }
    }

    /** The place becomes free when no farm of the account knows this phone any more. */
    public static function leave(Account $account, string $device): void
    {
        $farms = Farm::where('account_id', $account->id)->pluck('id');
        $phone = AccountPhone::where(['account_id' => $account->id, 'device' => $device])->first();
        if (! $phone || LinkedPhone::withoutGlobalScope('farm')->whereIn('farm_id', $farms)->where('device', $device)->whereNull('revoked_at')->exists()
            || AccessToken::whereIn('farm_id', $farms)->where('device', $device)->whereNull('revoked_at')->where('wipe', false)->exists()) {
            return;
        }
        if ($phone->hub_id !== null) {
            rescue(fn () => Hub::call('devices/sign-out', ['user' => User::whereKey($account->owner_id)->value('hub_id'), 'license' => $account->access['license'] ?? null, 'device' => $phone->hub_id], 4), report: false);
        }
        $phone->delete();
    }

    /** geckox.net knows a device by a P-256 key. The phone proves itself to this server with its own secret, so the key is only its number there. */
    private static function newKey(): string
    {
        $ec = openssl_pkey_get_details(openssl_pkey_new(['private_key_type' => OPENSSL_KEYTYPE_EC, 'curve_name' => 'prime256v1']))['ec'];

        return rtrim(strtr(base64_encode(str_pad($ec['x'], 32, "\0", STR_PAD_LEFT).str_pad($ec['y'], 32, "\0", STR_PAD_LEFT)), '+/', '-_'), '=');
    }

    private static function id(string $publicKey): string
    {
        $bytes = hash('sha256', base64_decode(strtr($publicKey, '-_', '+/')), true);
        $bits = implode('', array_map(fn ($b) => str_pad(decbin($b), 8, '0', STR_PAD_LEFT), unpack('C*', $bytes)));

        return implode('', array_map(fn ($five) => '0123456789ABCDEFGHJKMNPQRSTVWXYZ'[bindec($five)], array_slice(str_split($bits, 5), 0, 26)));
    }
}
