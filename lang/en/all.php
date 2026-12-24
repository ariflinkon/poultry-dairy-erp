<?php

/* The Excel file with all that a farm has written (F140). */
return [
    'yes' => 'Yes', 'no' => 'No',
    'sheets' => ['units' => 'Houses', 'batches' => 'Batches', 'animals' => 'Animals', 'weights' => 'Measured', 'items' => 'Store', 'parties' => 'Partners', 'treatments' => 'Treatments', 'vaccinations' => 'Vaccines', 'records' => 'Small books',
        'birds' => 'Ledger of birds', 'eggs' => 'Ledger of eggs', 'milk' => 'Ledger of milk', 'stock' => 'Ledger of the store', 'money' => 'Ledger of money', 'files' => 'List of photos', 'entries' => 'All entries'],
    'cols' => ['name' => 'Name', 'kind' => 'Kind', 'length_m' => 'Length (m)', 'width_m' => 'Width (m)', 'capacity' => 'Capacity', 'state' => 'State', 'breed' => 'Breed', 'shed' => 'House', 'placed_on' => 'Placed on', 'placed' => 'Placed', 'left' => 'Left', 'dead' => 'Dead', 'culled' => 'Culled', 'sold' => 'Sold',
        'closed_on' => 'Closed on', 'cost' => 'Cost (taka)', 'income' => 'Income (taka)', 'tag' => 'Tag', 'sex' => 'Sex', 'born_on' => 'Born on', 'mother' => 'Mother', 'father' => 'Father', 'since' => 'Since', 'calved_on' => 'Last calving', 'lactation' => 'Lactation', 'chip' => 'Chip', 'day' => 'Date', 'what' => 'What', 'value' => 'Value',
        'batch' => 'Batch', 'animal' => 'Animal', 'void' => 'Taken back', 'maker' => 'Company', 'pack' => 'In a bag (g)', 'in_store' => 'In store (g or pieces)', 'value_taka' => 'Value (taka)', 'phone' => 'Phone', 'we_get' => 'Owes the farm (taka)', 'we_owe' => 'The farm owes (taka)', 'limit' => 'Credit limit (taka)',
        'starts_on' => 'First dose', 'last_dose_on' => 'Last dose', 'medicine' => 'Medicine', 'antibiotic' => 'Antibiotic', 'reason' => 'Reason', 'dose' => 'Dose', 'advised_by' => 'Advised by', 'meat_days' => 'No meat (days)', 'milk_days' => 'No milk (days)', 'egg_days' => 'No eggs (days)', 'source' => 'Source',
        'due_on' => 'Due on', 'done_on' => 'Given on', 'way' => 'How', 'count' => 'Count', 'lot' => 'Lot', 'expires_on' => 'Expires on', 'given_by' => 'Given by', 'book' => 'Book', 'until' => 'Until', 'open' => 'Open', 'party' => 'With whom', 'data' => 'What was written', 'account' => 'Account', 'line' => 'Line',
        'taka' => 'Taka', 'litres' => 'Litres', 'grams' => 'Grams or pieces', 'item' => 'Thing', 'entry' => 'Number of the entry', 'note' => 'Note', 'bytes' => 'Size (bytes)', 'written_at' => 'Written at', 'who' => 'Who wrote it', 'type' => 'Kind of entry'],
    'types' => ['shed' => 'Shed', 'barn' => 'Barn', 'pen' => 'Pen'], 'sexes' => ['f' => 'Female', 'm' => 'Male'], 'media' => ['photo' => 'Photo', 'voice' => 'Voice'],
    'kinds' => ['broiler' => 'Broiler', 'sonali' => 'Sonali', 'layer' => 'Layer', 'cock' => 'Cockerel', 'duck' => 'Duck', 'quail' => 'Quail', 'turkey' => 'Turkey', 'pigeon' => 'Pigeon', 'cow' => 'Cattle', 'buffalo' => 'Buffalo', 'goat' => 'Goat', 'sheep' => 'Sheep'],
    'things' => ['feed' => 'Feed', 'medicine' => 'Medicine', 'vaccine' => 'Vaccine', 'semen' => 'Semen', 'other' => 'Other'],
    'partners' => ['dealer' => 'Dealer', 'hatchery' => 'Hatchery', 'buyer' => 'Buyer', 'lender' => 'Lender', 'company' => 'Company', 'technician' => 'Technician', 'vet' => 'Vet', 'centre' => 'Milk centre', 'other' => 'Other'],
    'metrics' => ['weight' => 'Weight (g)', 'water' => 'Water (ml)', 'temp' => 'Temperature (°C)', 'sold_g' => 'Weight sold (g)', 'uniformity' => 'Evenness (%)'],
    'states' => ['running' => 'Running', 'selling' => 'Being sold', 'sold' => 'Sold', 'closed' => 'Closed', 'empty' => 'Empty', 'ready' => 'Ready', 'cleaning' => 'Being cleaned', 'disinfecting' => 'Being disinfected', 'resting' => 'Resting', 'calf' => 'Calf', 'heifer' => 'Heifer', 'open' => 'Open', 'milking' => 'Milking', 'dry' => 'Dry', 'bull' => 'Bull',
        'dead' => 'Dead', 'stolen' => 'Stolen', 'ended' => 'Ended', 'failed' => 'Failed', 'due' => 'Due', 'done' => 'Done', 'skipped' => 'Skipped', 'review' => 'To decide', 'refused' => 'Not taken', 'reversed' => 'Taken back'],
    'books' => ['advice' => 'Advice of the vet', 'air' => 'Air of the houses', 'attend' => 'Attendance', 'contract' => 'Contracts', 'customer' => 'Houses with daily milk', 'hand' => 'Workers and wages', 'ill' => 'Illness of workers', 'inquiry' => 'Why they died', 'isolate' => 'Kept apart', 'lift' => 'Liftings', 'loan' => 'Loans',
        'machine' => 'Machines and buildings', 'nutrient' => 'Nutrients', 'order' => 'Orders', 'own' => 'Family work and own use', 'paper' => 'Papers of the farm', 'partner' => 'Partners', 'plot' => 'Fields of grass', 'power' => 'Power and generator', 'ration' => 'Rations', 'recipe' => 'Mixing feed', 'safety' => 'Safety list',
        'sick' => 'Illness', 'silage' => 'Silage', 'statement' => 'Compare with the dealer', 'visit' => 'Visits', 'visitor' => 'Visitors', 'waste' => 'Dung, litter, the dead'],
    'grades' => ['good' => 'Good', 'cracked' => 'Cracked', 'small' => 'Small', 'dirty' => 'Dirty', 'held' => 'Held because of medicine'] + (require __DIR__.'/books.php')['grade'],
    'accounts' => [
        'birds' => ['outside' => 'From outside', 'shed' => 'In the house', 'dead' => 'Dead', 'culled' => 'Culled', 'sold' => 'Sold', 'home' => 'Eaten at home', 'moved' => 'Moved to another batch'],
        'eggs' => ['laid' => 'Laid', 'store' => 'In store', 'sold' => 'Sold', 'home' => 'Eaten at home', 'broken' => 'Broken', 'hatch' => 'Hatched'],
        'milk' => ['cow' => 'From the cow', 'tank' => 'In the tank', 'sold' => 'Sold', 'calf' => 'Calf', 'home' => 'Drunk at home', 'wasted' => 'Poured away'],
        'stock' => ['outside' => 'From outside', 'store' => 'In store', 'used' => 'Fed', 'given' => 'Given', 'lost' => 'Lost or missing', 'grown' => 'Own land', 'mixed' => 'Mixed', 'company' => 'Of the company'],
        'money' => (require __DIR__.'/books.php')['accounts'] + ['herd' => 'Worth of the animals'],
    ],
];
