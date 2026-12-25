<!DOCTYPE html>
<html lang="bn">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="robots" content="noindex">
        <meta name="base" content="{{ rtrim(url('/'), '/') }}">
        {{-- For browsers that do not say themselves which site a request comes from. --}}
        <meta name="csrf" content="{{ csrf_token() }}">
        <title>{{ App\Hub\Face::title() }}</title>
        {{-- Before the first paint, so that a dark barn does not flash white. --}}
        <script nonce="{{ Vite::cspNonce() }}">
            (function (d) {
                var c = {};
                try { c = JSON.parse(localStorage.getItem('farm-choices')) || {}; } catch (e) {}
                d.lang = c.lang || 'bn';
                d.dataset.look = c.look && c.look !== 'system' ? c.look : (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day');
                d.dataset.size = c.size || 'normal';
            })(document.documentElement);
        </script>
        <link rel="icon" href="{{ App\Hub\Face::shown()['favicon'] ?? App\Hub\Face::shown()['mark'] }}">
        <link rel="apple-touch-icon" href="{{ App\Hub\Face::shown()['app'] ?? App\Hub\Face::shown()['icon'] ?? App\Hub\Face::shown()['mark'] }}">
        <link rel="manifest" href="{{ url('app.webmanifest') }}">
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        <style nonce="{{ Vite::cspNonce() }}">{!! App\Hub\Face::css() !!}</style>
    </head>
    <body>
        <div id="farm"></div>
        <noscript>{{ __('setup.needs_js') }}</noscript>
    </body>
</html>
