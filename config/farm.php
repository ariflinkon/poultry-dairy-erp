<?php

/* Services that the farm app can use. Each is off until its line in .env is filled. */
return [
    // api.met.no wants to know which application asks and how to reach its owner.
    // Requests a minute for one signed-in key. tools/check.sh raises it: the browser tests open pages faster than a person.
    'per_minute' => (int) env('FARM_PER_MINUTE', 240),
    'weather' => ['url' => 'https://api.met.no/weatherapi/locationforecast/2.0/compact', 'agent' => env('WEATHER_AGENT')],
    // The version of Meta's Graph API for automatic WhatsApp. Meta ends each version after about two years.
    'whatsapp_version' => env('WHATSAPP_VERSION', 'v26.0'),
];
