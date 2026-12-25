@extends('public')
@section('title', __("policy.$what.title"))
@section('found', 'yes')
@section('body')
    <main class="policy">
        <header>
            <h1>{{ __("policy.$what.title") }}</h1>
            <p>{{ __("policy.$what.lead") }}</p>
            <a href="?lang={{ app()->getLocale() === 'bn' ? 'en' : 'bn' }}" lang="{{ app()->getLocale() === 'bn' ? 'en' : 'bn' }}">{{ app()->getLocale() === 'bn' ? 'English' : 'বাংলা' }}</a>
        </header>
        @foreach (__("policy.$what.parts") as [$title, $lines])
            <section>
                <h2>{{ $title }}</h2>
                <ul>@foreach ($lines as $line)<li>{{ str_replace(':days', App\Farm\Erase::DAYS === 7 && app()->getLocale() === 'bn' ? '৭' : App\Farm\Erase::DAYS, $line) }}</li>@endforeach</ul>
            </section>
        @endforeach
        <section>
            <h2>{{ __('policy.who') }}</h2>
            <p>{{ $operator ? __('policy.by', ['name' => $operator]) : __('policy.seller') }}</p>
            @if ($help)<p><a class="button quiet" href="https://wa.me/{{ ltrim($help, '+') }}">{{ __('policy.write') }}</a></p>@endif
            <p><a href="{{ url($what === 'privacy' ? 'delete-account' : 'privacy') }}{{ app()->getLocale() === 'en' ? '?lang=en' : '' }}">{{ __('policy.'.($what === 'privacy' ? 'leave' : 'privacy').'.title') }}</a></p>
        </section>
        <p class="policy-date">{{ __('policy.date') }}</p>
    </main>
@endsection
