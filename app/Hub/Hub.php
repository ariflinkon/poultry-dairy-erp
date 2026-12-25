<?php

namespace App\Hub;

use App\Models\Account;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use RuntimeException;
use Throwable;

/** Signed calls between this server and geckox.net, in both directions. */
final class Hub
{
    public static function ready(): bool
    {
        return strlen((string) config('hub.secret')) >= 32;
    }

    public static function signature(string $direction, string $path, string $timestamp, string $body): string
    {
        return hash_hmac('sha256', implode("\n", [$direction, $path, $timestamp, hash('sha256', $body)]), (string) config('hub.secret'));
    }

    /** @throws Throwable when geckox.net does not answer or refuses */
    public static function call(string $action, array $data, int $seconds = 6): array
    {
        if (! self::ready()) {
            throw new RuntimeException('HUB_TOOL_SECRET is not set.');
        }
        $path = '/api/tools/'.config('hub.code')."/$action";
        $body = json_encode((object) $data, JSON_UNESCAPED_UNICODE);
        $time = (string) time();
        $answer = Http::timeout($seconds)->connectTimeout(3)->withBody($body, 'application/json')->acceptJson()
            ->withHeaders(['X-GX-Timestamp' => $time, 'X-GX-Signature' => self::signature('tool-to-site', $path, $time, $body)])
            ->post(config('hub.url').$path)->throw()->json();

        return is_array($answer) ? $answer : throw new RuntimeException('geckox.net gave an unreadable answer.');
    }

    /** Is this call really from geckox.net? */
    public static function verify(Request $request): bool
    {
        $time = (string) $request->header('X-GX-Timestamp');

        return self::ready() && ctype_digit($time) && abs(time() - (int) $time) <= 60
            && hash_equals(self::signature('site-to-tool', '/'.$request->path(), $time, $request->getContent()), strtolower((string) $request->header('X-GX-Signature')));
    }

    public static function openUrl(string $state): string
    {
        return config('hub.url').'/tools/'.config('hub.code').'/open?'.http_build_query(['state' => $state]);
    }

    public static function startUrl(): string
    {
        return config('hub.url').'/tools/'.config('hub.code').'/start';
    }

    public static function closeUrl(User $user): string
    {
        $time = (string) time();

        return config('hub.url').'/tools/'.config('hub.code').'/close?'.http_build_query(['time' => $time, 'signature' => self::signature('tool-to-site', "close/{$user->hub_id}", $time, '')]);
    }

    /** The person as geckox.net tells about them. The phone number and e-mail stay there. */
    public static function person(array $user): User
    {
        return User::updateOrCreate(['hub_id' => (int) $user['id']], ['name' => mb_substr((string) $user['name'], 0, 120), 'locale' => ($user['locale'] ?? 'bn') === 'en' ? 'en' : 'bn']);
    }

    public static function keepAccess(Account $account, ?array $access): void
    {
        $account->update(['access' => $access, 'access_at' => now(), 'access_stale' => false]);
    }

    /** Asks again when the last answer is old. Without an answer the last one counts, so a farmer goes on working. */
    public static function freshen(Account $account): void
    {
        $old = $account->access_stale || ! $account->access_at || $account->access_at->lt(now()->subMinutes(config('hub.access_minutes')));
        // Nobody at geckox.net owns the farm that is shown to everybody.
        $owner = $old ? User::whereKey($account->owner_id)->value('hub_id') : null;
        if ($owner === null || ! self::ready() || ! Cache::add("access:{$account->id}", 1, 60)) {
            return;
        }
        try {
            $answer = self::call('access', ['user' => $owner], 3);
            self::keepAccess($account, $answer['access'] ?? null);
            Phones::catchUp($account);
        } catch (Throwable $e) {
            Log::warning('geckox.net did not tell the access: '.class_basename($e));
        }
    }
}
