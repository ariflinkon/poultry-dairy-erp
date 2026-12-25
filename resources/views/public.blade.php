<!DOCTYPE html>
<html lang="{{ app()->getLocale() }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        @hasSection('found')@else<meta name="robots" content="noindex, nofollow">@endif
        <title>@yield('title')</title>
        <link rel="icon" href="{{ App\Hub\Face::shown()['favicon'] ?? asset('icon.svg') }}">
        @vite(['resources/css/app.css'])
    </head>
    <body class="public">
        @yield('body')
    </body>
</html>
