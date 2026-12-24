@use('App\Farm\Cell')
@use('App\Farm\Words')
@php($class = fn ($t, $i) => Cell::right($t['cols'][$i][1]) ? 'n' : trim(($t['cols'][$i][1] === 'date' ? 'd' : '').($i > 0 && Cell::right($t['cols'][$i - 1][1]) ? ' a' : '')))
<table class="head"><tr><td><p class="soft">{{ $s['farm']['name'] }}</p><h1>{{ $title }}</h1><p class="soft">{{ __('report.span', ['from' => Words::date($from), 'to' => Words::date($to)]) }}</p></td></tr></table>
@forelse ($tables as $t)
    <h2>{{ $t['title'] }}</h2>
    <table class="list">
        <thead><tr>@foreach ($t['cols'] as $i => [$name, $type])<th class="{{ $class($t, $i) }}">{{ $name }}</th>@endforeach</tr></thead>
        @foreach ($t['rows'] as $row)
            <tr>@foreach ($t['cols'] as $i => [, $type])<td class="{{ $class($t, $i) }}">{{ Cell::said($type, $row[$i]) }}</td>@endforeach</tr>
        @endforeach
        @if ($t['sum'])
            <tr class="sum">@foreach ($t['cols'] as $i => [, $type])<td class="{{ $class($t, $i) }}">{{ Cell::said($type, $t['sum'][$i]) }}</td>@endforeach</tr>
        @endif
    </table>
    @if ($t['note'])<p class="soft" style="margin-top: 1.5mm">{{ $t['note'] }}</p>@endif
@empty
    <p>{{ __('report.nothing') }}</p>
@endforelse
