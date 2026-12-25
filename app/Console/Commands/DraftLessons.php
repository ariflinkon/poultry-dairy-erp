<?php

namespace App\Console\Commands;

use App\Calc\Calc;
use App\Farm\Lists;
use App\Models\ReferenceList;
use Illuminate\Console\Command;

class DraftLessons extends Command
{
    protected $signature = 'farm:lessons';

    protected $description = 'Puts the drafts of the lessons among the lists that wait for approval. One that is there already, in any version, is left alone';

    public function handle(): int
    {
        $there = ReferenceList::where('kind', 'lesson')->pluck('code')->all();
        $new = array_filter(require database_path('lessons/bn.php'), fn ($l) => ! in_array($l['code'], $there, true));
        foreach ($new as $l) {
            Lists::add(['kind' => 'lesson', 'code' => $l['code'], 'name' => $l['name'], 'source' => 'অ্যাপের সঙ্গে আসা খসড়া, বিশেষজ্ঞ দেখার আগে', 'starts_on' => Calc::dhakaDate(now()->timestamp),
                'data' => ['what' => $l['topic'], 'kinds' => $l['kinds'], 'words' => $l['words']]]);
        }
        $this->line(count($new).' drafts of lessons wait for approval.');

        return self::SUCCESS;
    }
}
