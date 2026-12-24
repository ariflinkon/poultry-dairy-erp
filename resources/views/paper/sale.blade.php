@use('App\Farm\Words')
@use('App\Calc\Calc')
<table class="head"><tr><td><p class="soft">{{ __('paper.sale') }}</p><h1>{{ $s['farm']['name'] }}</h1><p class="soft">{{ Words::date($op->work_date) }}, {{ __('paper.receipt_no') }} {{ Words::digits($op->id) }}</p></td></tr></table>
<table class="facts">
    @if ($buyer)
        <tr><td class="k">{{ __('paper.buyer') }}</td><td>{{ $buyer }}</td></tr>
    @endif
    @if ($op->type === 'batch.sell')
        <tr><td class="k">{{ __('paper.birds') }}</td><td>{{ Words::number($d['birds']) }}</td></tr>
        <tr><td class="k">{{ __('paper.net') }}</td><td>{{ Words::kilo($d['weight_g']) }}</td></tr>
        <tr><td class="k">{{ __('paper.avg') }}</td><td>{{ Words::kilo(Calc::ratio([$d['weight_g']], $d['birds'])) }}</td></tr>
        <tr><td class="k">{{ __('paper.rate') }}</td><td>{{ __('paper.per_kg', ['price' => Words::taka($d['price_p'])]) }}</td></tr>
    @elseif ($op->type === 'eggs.out')
        <tr><td class="k">{{ __('paper.sold_what.eggs') }}</td><td>{{ __('paper.pieces', ['n' => Words::number($d['pieces'])]) }}</td></tr>
        <tr><td class="k">{{ __('paper.rate') }}</td><td>{{ __('paper.per_1000', ['price' => Words::taka($d['price_p'])]) }}</td></tr>
    @elseif ($op->type === 'milk.sell')
        <tr><td class="k">{{ __('paper.sold_what.milk') }}</td><td>{{ Words::litre($d['ml']) }}</td></tr>
        <tr><td class="k">{{ __('paper.rate') }}</td><td>{{ __('paper.per_litre', ['price' => Words::taka($d['price_p'])]) }}</td></tr>
    @elseif ($animal)
        <tr><td class="k">{{ __('paper.sold_what.animal') }}</td><td>{{ __('paper.kinds.'.$animal->species) }}{{ $animal->name ? ', '.$animal->name : '' }}{{ $animal->tag ? ', '.__('paper.tag').' '.$animal->tag : '' }}</td></tr>
        @isset($d['weight_g'])
            <tr><td class="k">{{ __('paper.weights') }}</td><td>{{ Words::kilo($d['weight_g']) }}</td></tr>
        @endisset
    @else
        <tr><td class="k">{{ __('paper.what') }}</td><td>{{ __('paper.sold_what.'.$d['what']) }}{{ isset($d['note']) ? ', '.$d['note'] : '' }}</td></tr>
    @endif
</table>
@if ($d['cages'] ?? [])
    <h2>{{ __('paper.cages') }}</h2>
    <table class="list">
        <thead><tr><th>{{ __('paper.cage') }}</th><th class="n">{{ __('paper.birds') }}</th><th class="n">{{ __('paper.gross') }}</th><th class="n">{{ __('paper.empty_cage') }}</th><th class="n">{{ __('paper.net') }}</th></tr></thead>
        @foreach ($d['cages'] as $i => $c)
            <tr><td>{{ Words::digits($i + 1) }}</td><td class="n">{{ isset($c['birds']) ? Words::digits($c['birds']) : '' }}</td><td class="n">{{ Words::kilo($c['gross_g']) }}</td><td class="n">{{ Words::kilo($c['empty_g']) }}</td><td class="n">{{ Words::kilo($c['gross_g'] - $c['empty_g']) }}</td></tr>
        @endforeach
    </table>
@endif
<h2></h2>
<table class="list">
    <tr class="sum"><td>{{ __('paper.amount') }}</td><td class="n">{{ Words::taka($amount) }}</td></tr>
    <tr><td>{{ __('paper.paid') }}</td><td class="n">{{ Words::taka($paid) }}</td></tr>
    <tr><td>{{ __('paper.due') }}</td><td class="n">{{ Words::taka($amount - $paid) }}</td></tr>
</table>
<p class="soft">{{ __('paper.thanks') }}</p>
