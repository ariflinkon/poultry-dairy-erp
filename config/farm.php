<?php

/* Services that the farm app can use. Each is off until its line in .env is filled. */
return [
    // api.met.no wants to know which application asks and how to reach its owner.
    'weather' => ['url' => 'https://api.met.no/weatherapi/locationforecast/2.0/compact', 'agent' => env('WEATHER_AGENT')],
];
