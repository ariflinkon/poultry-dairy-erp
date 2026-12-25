<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        @hasSection('found')@else<meta name="robots" content="noindex, nofollow">@endif
        <title>@yield('title')</title>
        <link rel="icon" href="{{ App\Hub\Face::shown()['favicon'] ?? App\Hub\Face::shown()['mark'] }}">
        @vite(['resources/css/app.css'])
        <style nonce="{{ Vite::cspNonce() }}">{!! App\Hub\Face::css() !!}</style>
    </head>
    <body class="public">
        @yield('body')
    </body>
</html>
