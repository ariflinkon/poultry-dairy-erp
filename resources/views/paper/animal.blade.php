@use('App\Farm\Words')
@php($title = $a['name'] ?? __('paper.tag').' '.$a['tag'])
@php($money = isset($s['milk_price_p']))
<table class="head"><tr>
    <td><p class="soft">{{ $s['farm']['name'] }}, {{ __('paper.animal') }}</p><h1>{{ $title }}</h1><p class="soft">{{ __('paper.made_on', ['date' => Words::date($s['today'])]) }}</p></td>
    <td style="text-align: right; width: 30mm"><barcode code="{{ App\Http\Controllers\PapersController::TAG.$a['id'] }}" type="QR" error="M" size="0.7" disableborder="1" /></td>
</tr></table>
@php($facts = array_filter([
    'tag' => $a['tag'], 'chip' => $a['chip'], 'species' => __('paper.kinds.'.$a['species']), 'sex' => __($a['sex'] === 'm' ? 'paper.male' : 'paper.female'), 'breed' => $a['breed'],
    'born' => $a['born_on'] ? Words::date($a['born_on']) : null, 'age' => $a['born_on'] ? Words::age($a['born_on'], $s['today']) : null,
    'mother' => $mother ? ($mother['name'] ?? $mother['tag']) : null, 'father' => $a['father'], 'state' => __('paper.states.'.$a['state']), 'lactation' => $a['lactation'] ? Words::digits($a['lactation']) : null,
    'shed' => collect($s['units'])->firstWhere('id', $a['unit_id'])['name'] ?? null,
]))
<table class="facts">
    @foreach (array_chunk($facts, 2, true) as $pair)
        <tr>
            @foreach ($pair as $k => $v)<td class="k">{{ __("paper.$k") }}</td><td>{{ $v }}</td>@endforeach
            @if (count($pair) === 1)<td></td><td></td>@endif
        </tr>
    @endforeach
</table>
@if ($images)
    <table class="photos"><tr>
        @foreach ($images as $part)<td><img src="var:{{ $part }}" style="width: 56mm; max-height: 48mm"><br><span class="soft">{{ __("paper.$part") }}</span></td>@endforeach
        @for ($i = count($images); $i < 3; $i++)<td></td>@endfor
    </tr></table>
@else
    <p class="soft" style="margin-top: 3mm">{{ __('paper.no_photo') }}</p>
@endif

@if ($health)
    <h2>{{ __('paper.health') }}</h2>
    <div class="vet"><h3>{{ __('paper.by_vet') }}</h3>@include('paper.care', ['rows' => $byVet])</div>
    <div class="own"><h3>{{ __('paper.by_farm') }}</h3>@include('paper.care', ['rows' => $byFarm])</div>
@endif

@if ($a['month']['ml'] > 0 || $a['laps'])
    <h2>{{ __('paper.milk') }}</h2>
    <table class="list">
        @if ($a['month']['ml'] > 0)
            <tr><td>{{ __('paper.month_milk') }} <span class="soft">({{ __('paper.milk_days', ['days' => Words::digits($a['month']['days'])]) }})</span></td><td class="n">{{ Words::litre($a['month']['ml']) }}</td></tr>
            <tr><td>{{ __('paper.a_day') }}</td><td class="n">{{ Words::litre(App\Calc\Calc::ratio([$a['month']['ml']], $a['month']['days'])) }}</td></tr>
        @endif
        @if ($peak = collect($a['laps'][0]['weeks'] ?? [])->sortByDesc(1)->first())
            <tr><td>{{ __('paper.peak') }} <span class="soft">({{ __('paper.peak_week', ['week' => Words::digits($peak[0] + 1)]) }})</span></td><td class="n">{{ Words::litre($peak[1]) }}</td></tr>
        @endif
        @if ($money && $a['month']['ml'] > 0)
            @php($income = App\Calc\Calc::ratio([$a['month']['ml'], $s['milk_price_p']], 1000))
            <tr><td>{{ __('paper.month_income') }} <span class="soft">({{ __('paper.month_price', ['price' => Words::taka($s['milk_price_p'])]) }})</span></td><td class="n">{{ Words::taka($income) }}</td></tr>
            <tr><td>{{ __('paper.month_feed') }}</td><td class="n">{{ Words::taka($a['month']['feed_p']) }}</td></tr>
            <tr><td>{{ __('paper.month_other') }}</td><td class="n">{{ Words::taka($a['month']['other_p']) }}</td></tr>
            <tr class="sum"><td>{{ __('paper.month_rest') }}</td><td class="n">{{ Words::taka($income - $a['month']['feed_p'] - $a['month']['other_p']) }}</td></tr>
        @endif
    </table>
@endif

@if ($running || $calvings->isNotEmpty())
    <h2>{{ __('paper.calvings') }}</h2>
    <table class="list">
        @if ($running)
            <tr><td style="width: 32mm">{{ Words::date($running['served_on']) }}</td><td style="width: 52mm">{{ __('paper.served') }}</td><td>{{ collect([$running['sire'], __('paper.'.($running['state'] === 'pregnant' ? 'pregnant' : 'waiting'))])->filter()->join(', ') }}</td></tr>
        @endif
        @foreach ($calvings as $c)
            <tr><td style="width: 32mm">{{ Words::date($c['calved_on']) }}</td><td style="width: 52mm">{{ __('paper.calved') }}</td><td>{{ __('paper.alive', ['alive' => Words::digits($c['alive']), 'born' => Words::digits($c['born'])]) }}, {{ __('paper.ease.'.$c['ease']) }}</td></tr>
        @endforeach
    </table>
@endif

@if ($weights->isNotEmpty())
    <h2>{{ __('paper.weights') }}</h2>
    <table class="list">
        @foreach ($weights as $w)
            <tr><td style="width: 32mm">{{ Words::date($w['on']) }}</td><td>{{ Words::kg($w['g']) }}@if ($w['guess'] ?? false) <span class="soft">({{ __('paper.guess') }})</span>@endif</td></tr>
        @endforeach
    </table>
@endif
