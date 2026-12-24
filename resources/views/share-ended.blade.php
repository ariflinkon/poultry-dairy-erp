@extends('public')
@section('title', __('card.ended'))
@section('body')
    <main class="saleCard">
        <header><h1>{{ __('card.ended') }}</h1></header>
        <p class="saleNote">{{ __('card.ended_why') }}</p>
    </main>
@endsection
