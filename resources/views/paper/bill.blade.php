@use('App\Farm\Words')
@php([$taken, $paid] = [$lines->filter(fn ($l) => $l['p'] > 0)->sum('p'), -$lines->filter(fn ($l) => $l['p'] < 0)->sum('p')])
<table class="head"><tr><td><p class="soft">{{ __('paper.bill') }}, {{ Words::month($month) }}</p><h1>{{ $party }}</h1><p class="soft">{{ $s['farm']['name'] }}</p></td></tr></table>
<table class="list">
    <tr><td>{{ __('paper.before_month') }}</td><td class="n">{{ Words::taka($before) }}</td></tr>
    <tr><td>{{ __('paper.day_total') }}</td><td class="n">{{ Words::taka($taken) }}</td></tr>
    <tr><td>{{ __('paper.paid_month') }}</td><td class="n">{{ Words::taka($paid) }}</td></tr>
    <tr class="sum"><td>{{ __('paper.to_pay') }}</td><td class="n">{{ Words::taka($before + $taken - $paid) }}</td></tr>
</table>
@if ($sales)
    <h2>{{ __('paper.more') }}</h2>
    <table class="list">
        <thead><tr><th>{{ __('paper.day') }}</th><th>{{ __('paper.what') }}</th><th class="n">{{ __('paper.qty') }}</th><th class="n">{{ __('paper.rate') }}</th><th class="n">{{ __('paper.amount') }}</th></tr></thead>
        @foreach ($sales as $l)
            <tr><td>{{ Words::date($l['on']) }}{{ $l['session'] ? ', '.__('paper.'.$l['session']) : '' }}</td><td>{{ __('paper.sold_what.'.$l['what']) }}</td>
                <td class="n">{{ match ($l['what']) { 'birds' => Words::kilo($l['qty']), 'milk' => Words::litre($l['qty']), 'eggs' => __('paper.pieces', ['n' => Words::number($l['qty'])]), default => '' } }}</td>
                <td class="n">{{ Words::taka($l['price_p']) }}</td><td class="n">{{ Words::taka($l['amount_p']) }}</td></tr>
        @endforeach
    </table>
@endif
<p class="soft">{{ __('paper.thanks') }}</p>
