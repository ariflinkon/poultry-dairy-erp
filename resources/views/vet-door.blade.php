@extends('public')
@use('App\Farm\Words')
@section('title', __('card.vet_door'))
@section('body')
    <main class="saleCard">
        <header>
            <p>{{ $farm }}</p>
            <h1>{{ $name }}</h1>
            <p>{{ __('card.vet_door') }}</p>
        </header>
        <p class="saleNote">{{ __('card.vet_what') }}</p>
        <form method="post" action="{{ url("d/$secret") }}">
            @csrf
            <button class="go" type="submit">{{ __('card.vet_enter') }}</button>
        </form>
        <footer>{{ __('card.vet_until', ['date' => Words::date(App\Calc\Calc::dhakaDate($until->timestamp))]) }}</footer>
    </main>
@endsection
