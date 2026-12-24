<?php

namespace App\Providers;

use App\Farm\CurrentFarm;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->scoped(CurrentFarm::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Model::preventLazyLoading(! $this->app->isProduction());
        // Many phones stand behind one address of a mobile network, so what is counted is the key, and the address only far above it.
        RateLimiter::for('farm', fn (Request $r) => [
            Limit::perMinute(config('farm.per_minute'))->by('key:'.hash('sha256', $r->bearerToken() ?? $r->cookie(config('session.cookie')) ?? $r->ip())),
            Limit::perMinute(3000)->by('ip:'.$r->ip()),
        ]);
    }
}
