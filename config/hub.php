<?php

/* geckox.net: sign-in, packages and devices. Its rules are in docs/online-tools.md of GeckoX-Business-Hub. */
return [
    'url' => rtrim((string) env('HUB_URL', 'https://geckox.net'), '/'),
    'secret' => env('HUB_TOOL_SECRET'),
    'code' => 'geckox-farm',
    // The address that opens the phone app after sign-in in the browser.
    'app_link' => env('APP_LINK', 'farmbook://signed-in'),
    'access_minutes' => 15,
    // Who runs this service, named only on the privacy page, as the stores want it.
    'operator' => env('OPERATOR_NAME'),
];
