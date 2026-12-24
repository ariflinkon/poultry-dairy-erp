@use('App\Farm\Words')
<table class="head"><tr><td><p class="soft">{{ __('paper.farm') }}</p><h1>{{ $s['farm']['name'] }}</h1><p class="soft">{{ __('paper.made_on', ['date' => Words::date($s['today'])]) }}</p></td></tr></table>
<table class="facts">
    <tr><td class="k">{{ __('paper.has') }}</td><td>{{ collect($s['farm']['kinds'])->map(fn ($k) => __("paper.kinds.$k"))->join(', ') }}</td></tr>
</table>

@if ($s['units'])
    <h2>{{ __('paper.sheds') }}</h2>
    <table class="list">
        <thead><tr><th>{{ __('paper.name') }}</th><th class="n">{{ __('paper.capacity') }}</th></tr></thead>
        @foreach ($s['units'] as $u)
            <tr><td>{{ $u['name'] }}</td><td class="n">{{ $u['capacity'] ? Words::number($u['capacity']) : '' }}</td></tr>
        @endforeach
    </table>
@endif

@if ($s['animals'])
    <h2>{{ __('paper.animals') }} ({{ Words::digits(count($s['animals'])) }})</h2>
    <table class="list">
        <thead><tr><th>{{ __('paper.tag') }}</th><th>{{ __('paper.name') }}</th><th>{{ __('paper.species') }}</th><th>{{ __('paper.breed') }}</th><th>{{ __('paper.age') }}</th><th>{{ __('paper.state') }}</th></tr></thead>
        @foreach ($s['animals'] as $a)
            <tr><td>{{ $a['tag'] }}</td><td>{{ $a['name'] }}</td><td>{{ __('paper.kinds.'.$a['species']) }}, {{ __($a['sex'] === 'm' ? 'paper.male' : 'paper.female') }}</td><td>{{ $a['breed'] }}</td>
                <td>{{ $a['born_on'] ? Words::age($a['born_on'], $s['today']) : '' }}</td><td>{{ __('paper.states.'.$a['state']) }}</td></tr>
        @endforeach
    </table>
@endif

@if ($s['batches'])
    <h2>{{ __('paper.batches') }}</h2>
    <table class="list">
        <thead><tr><th>{{ __('paper.batch') }}</th><th>{{ __('paper.placed') }}</th><th class="n">{{ __('paper.number') }}</th><th class="n">{{ __('paper.left_now') }}</th><th class="n">{{ __('paper.age') }}</th><th class="n">{{ __('paper.weight') }}</th></tr></thead>
        @foreach ($s['batches'] as $b)
            @php($f = $b['figures'])
            <tr><td>{{ $b['name'] }}, {{ __('paper.kinds.'.$b['kind']) }}</td><td>{{ Words::date($b['placed_on']) }}</td><td class="n">{{ Words::number($f['placed']) }}</td><td class="n">{{ Words::number($f['left']) }}</td>
                <td class="n">{{ __('paper.days', ['days' => Words::digits($f['age_days'])]) }}</td><td class="n">{{ $f['avg_g'] ? Words::kg($f['avg_g']) : '' }}</td></tr>
        @endforeach
    </table>
@endif

@if ($s['past'] ?? [])
    <h2>{{ __('paper.past') }}</h2>
    <table class="list">
        <thead><tr><th>{{ __('paper.batch') }}</th><th>{{ __('paper.closed') }}</th><th class="n">{{ __('paper.number') }}</th><th class="n">{{ __('paper.dead') }}</th><th class="n">{{ __('paper.income') }}</th><th class="n">{{ __('paper.cost') }}</th><th class="n">{{ __('paper.profit') }}</th></tr></thead>
        @foreach ($s['past'] as $b)
            @php($f = $b['figures'])
            <tr><td>{{ $b['name'] }}, {{ __('paper.kinds.'.$b['kind']) }}</td><td>{{ Words::date($b['closed_on']) }}</td><td class="n">{{ Words::number($f['placed']) }}</td><td class="n">{{ Words::number($f['dead']) }}</td>
                <td class="n">{{ Words::taka($f['income_p']) }}</td><td class="n">{{ Words::taka($f['cost_p']) }}</td><td class="n">{{ Words::taka($f['profit_p']) }}</td></tr>
        @endforeach
    </table>
@endif

@if ($s['milk_days'] ?? [])
    <h2>{{ __('paper.milk') }}</h2>
    <table class="list">
        <tr><td>{{ __('paper.milked') }}</td><td class="n">{{ Words::litre(array_sum(array_column($s['milk_days'], 'milked'))) }}</td></tr>
        <tr><td>{{ __('paper.sold') }}</td><td class="n">{{ Words::litre(array_sum(array_column($s['milk_days'], 'sold'))) }}</td></tr>
    </table>
@endif

@if ($months)
    <h2>{{ __('paper.money') }}</h2>
    <table class="list">
        <thead><tr><th>{{ __('paper.month') }}</th><th class="n">{{ __('paper.income') }}</th><th class="n">{{ __('paper.cost') }}</th><th class="n">{{ __('paper.profit') }}</th></tr></thead>
        @foreach ($months as $m => $v)
            <tr><td>{{ Words::month($m) }}</td><td class="n">{{ Words::taka($v['income']) }}</td><td class="n">{{ Words::taka($v['cost']) }}</td><td class="n">{{ Words::taka($v['income'] - $v['cost']) }}</td></tr>
        @endforeach
        @php([$in, $out] = [array_sum(array_column($months, 'income')), array_sum(array_column($months, 'cost'))])
        <tr class="sum"><td>{{ __('paper.total') }}</td><td class="n">{{ Words::taka($in) }}</td><td class="n">{{ Words::taka($out) }}</td><td class="n">{{ Words::taka($in - $out) }}</td></tr>
    </table>
    <p class="soft">{{ __('paper.since') }}</p>
@endif
