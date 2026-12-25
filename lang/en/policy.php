<?php

/* What happens with the data. Change it together with the app: it has to stay true. */
return [
    'who' => 'Contact',
    'by' => 'This service is run by :name.',
    'seller' => 'With a question, write to where you got your package, or from the page "Help" in the app.',
    'write' => 'Write on WhatsApp',
    'date' => 'Last change: 25 December 2026',
    'privacy' => [
        'title' => 'Privacy policy',
        'lead' => 'The data of your farm is yours. Here is what is kept, who sees it and how you delete it.',
        'parts' => [
            ['What is kept', [
                'Your name, and the names and phone numbers of those you add (workers, buyers, dealers, vets).',
                'What is written about the farm: animals, feed, eggs, milk, health, buying, selling, money and debts.',
                'Photos and spoken notes, if you add them.',
                'Which phone signed in: its name, the version of the app and when it was last used. This is needed to shut out a lost phone.',
            ]],
            ['What it is used for', [
                'Only to show the figures of your farm, to remind you, and to make your reports.',
                'There are no advertisements, nothing follows you, and data is not sold.',
                'The data of farms is not used to train AI.',
            ]],
            ['Who can see it', [
                'The owner sees everything. Workers, managers and vets see as much as their role allows.',
                'A dealer or a company sees nothing unless you allow it yourself, for a set number of days. You can end it at any time.',
                'The support looks only when you allow it for 24 hours, and even then sees no money, no names and no phone numbers.',
                'If you join the averages of other farms you are only counted in a sum. Nobody knows whose number is whose, and you can leave.',
            ]],
            ['What goes to other services', [
                'For the weather only the place of your district goes to the Norwegian weather service, not your name or farm.',
                'If you turn on writing by voice, your phone\'s own service (usually Google or Apple) turns speech into words. It is off at first.',
                'If automatic SMS or WhatsApp to buyers is turned on, the number and the message go to that service. It is off at first too.',
            ]],
            ['Permissions of the phone', [
                'Camera: photos and codes. Microphone: spoken notes. Bluetooth: scale and printer. NFC: ear tags. Notifications: reminders.',
                'Older Android asks for the location to look for Bluetooth devices; your location is not read or kept.',
                'The rest of the app works without any of them.',
            ]],
            ['How it is kept safe', [
                'Everything is encrypted on its way. Phone numbers, photos and the small books are encrypted on the server, and so is the copy on your phone.',
                'An encrypted backup is made every night and deleted after 14 days.',
            ]],
            ['How long, and how to take or delete it', [
                'As long as you want. You can still read and download it when your package has ended.',
                'Everything can be downloaded as Excel and PDF from the page of the reports.',
                'To delete it all, press "Delete the account and all data" in the settings. It is gone after :days days.',
            ]],
        ],
    ],
    'leave' => [
        'title' => 'Deleting the account and its data',
        'lead' => 'The owner can delete everything at any time, also when the package has ended.',
        'parts' => [
            ['How to delete', [
                'Sign in as the owner, on the web or in the phone app.',
                'Press "Delete the account and all data": on the web in the settings, in the app under "More".',
                'Download your data first from the page of the reports, if you want to keep it.',
                'Within :days days you can take it back in the same place. After that there is no way back.',
            ]],
            ['What is deleted', [
                'All your farms with everything written in them, photos, notes, names and phone numbers, and the access of all workers.',
                'The copies in the encrypted backups are gone within 14 days after that.',
            ]],
            ['What may stay', [
                'Receipts and payments of your package stay with the website where you bought it, as long as the law asks.',
                'A paper or photo that you sent to somebody yourself stays with them.',
            ]],
            ['If you are a worker, manager or vet', [
                'Ask the owner of the farm. When they remove you, your access ends at once.',
            ]],
        ],
    ],
];
