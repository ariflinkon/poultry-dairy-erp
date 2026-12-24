@extends('public')
@use('App\Farm\Words')
@php($title = $c['name'] ?? __('card.animal.'.$c['species']))
@section('title', $title.', '.__('card.for_sale'))
@section('body')
    <main class="saleCard">
        <header>
            <p>{{ $c['farm'] }}</p>
            <h1>{{ $title }}</h1>
            <p>{{ __('card.for_sale') }}</p>
        </header>
        @if ($c['photos'])
            <div class="salePhotos" @if (count($c['photos']) === 1) data-one @endif>
                @foreach ($c['photos'] as $i => $id)
                    <img src="{{ url("s/$secret/$i") }}" alt="{{ __('card.photo') }} {{ Words::digits($i + 1) }}" @if ($i > 0) loading="lazy" @endif>
                @endforeach
            </div>
        @endif
        <p class="salePrice">{{ isset($c['price_p']) ? Words::taka($c['price_p']) : __('card.talk') }}</p>
        <dl>
            @isset($c['weight_g'])
                <div><dt>{{ __('card.weight') }}</dt><dd>{{ Words::kg($c['weight_g']) }}@if ($c['guess'] ?? false) <small>{{ __('card.guess') }}</small>@endif</dd></div>
            @endisset
            <div><dt>{{ __('card.animal.'.$c['species']) }}</dt><dd>{{ __($c['sex'] === 'm' ? 'card.male' : 'card.female') }}</dd></div>
            @isset($c['breed'])
                <div><dt>{{ __('card.breed') }}</dt><dd>{{ $c['breed'] }}</dd></div>
            @endisset
            @isset($c['born_on'])
                <div><dt>{{ __('card.age') }}</dt><dd>{{ Words::age($c['born_on'], App\Calc\Calc::dhakaDate(now()->timestamp)) }}</dd></div>
            @endisset
            @isset($c['tag'])
                <div><dt>{{ __('card.tag') }}</dt><dd>{{ Words::digits($c['tag']) }}</dd></div>
            @endisset
            @isset($c['place'])
                <div><dt>{{ __('card.place') }}</dt><dd>{{ $c['place'] }}</dd></div>
            @endisset
        </dl>
        @isset($c['note'])
            <p class="saleNote">{{ $c['note'] }}</p>
        @endisset
        @isset($c['phone'])
            <a class="go" href="tel:{{ preg_replace('/[^0-9+]/', '', strtr($c['phone'], array_combine(['০','১','২','৩','৪','৫','৬','৭','৮','৯'], range(0, 9)))) }}">{{ __('card.call') }} {{ Words::digits($c['phone']) }}</a>
        @endisset
        <footer>{{ __('card.own_words') }} {{ __('card.until', ['date' => Words::date(App\Calc\Calc::dhakaDate($until->timestamp))]) }}</footer>
    </main>
@endsection
