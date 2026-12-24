<?php

namespace Tests\Feature;

use App\Farm\Today;
use App\Models\Farm;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Routing\Middleware\ThrottleRequests;
use Illuminate\Support\Str;
use Tests\FarmTestCase;
use ZipArchive;

/** F130 and F131: reports of a span of days, as PDF and Excel, and the papers for an office. */
class ReportTest extends FarmTestCase
{
    use RefreshDatabase;

    private string $item;

    private array $key;

    private array $worker;

    private array $manager;

    private array $accountant;

    private array $vet;

    private function begin(): string
    {
        $this->key = $this->signIn($this->farm());
        $batch = $this->batch($this->key, 1000);
        $this->item = $feed = $this->feed($this->key, 500000, 3000000);
        foreach (['2027-01-30' => [3, 40000], '2027-01-31' => [2, 60000]] as $on => [$dead, $g]) {
            $this->done($this->key, 'batch.daily', ['batch_id' => $batch, 'dead' => $dead, 'culled' => 0, 'feed' => [['item_id' => $feed, 'g' => $g]]], $on);
        }

        return $batch;
    }

    private function words(string $what, string $more = '', ?array $key = null): string
    {
        $pdf = $this->ask($key ?? $this->key, 'GET', "papers/report?what=$what&from=2027-01-01&to=2027-01-31&lang=en$more")->assertOk()->assertHeader('Content-Type', 'application/pdf')->getContent();
        $file = tempnam(sys_get_temp_dir(), 'pdf');
        file_put_contents($file, $pdf);
        $text = (string) shell_exec('pdftotext -layout '.escapeshellarg($file).' - 2>/dev/null');
        unlink($file);

        return preg_replace('/\s+/', ' ', $text);
    }

    /** @return array<string, string> the XML of the sheets by name */
    private function sheets(string $what): array
    {
        $file = tempnam(sys_get_temp_dir(), 'xlsx');
        file_put_contents($file, $this->ask($this->key, 'GET', "papers/report?what=$what&from=2027-01-01&to=2027-01-31&lang=en&as=xlsx")->assertOk()->getContent());
        $zip = new ZipArchive;
        $this->assertTrue($zip->open($file));
        preg_match_all('/<sheet name="([^"]+)"/', $zip->getFromName('xl/workbook.xml'), $names);
        $all = [];
        foreach ($names[1] as $i => $name) {
            $all[$name] = $zip->getFromName('xl/worksheets/sheet'.($i + 1).'.xml');
        }
        $zip->close();
        unlink($file);

        return $all;
    }

    public function test_f130_production_and_feed_say_what_was_written(): void
    {
        $this->begin();
        $text = $this->words('production');
        $this->assertStringContainsString('30 January 2027 3 40 kg', $text);
        $this->assertStringContainsString('Died 5', $text);
        // The farm has no eggs and no milk, so no line and no column of zeros.
        $this->assertStringNotContainsString('Milk', $text);
        $this->done($this->key, 'stock.buy', ['item_id' => $this->item, 'qty' => 100000, 'cost_p' => 600000], '2027-01-29');
        $feed = $this->sheets('feed');
        $this->assertSame(['Feed eaten', 'Feed bought', 'Feed left'], array_keys($feed));
        // Numbers stay numbers, with the unit in the heading.
        $this->assertStringContainsString('Feed (kg)', $feed['Feed eaten']);
        $this->assertStringContainsString('<v>100</v>', $feed['Feed eaten']);
        $this->assertStringContainsString('<v>6000</v>', $feed['Feed eaten']);
        $this->assertStringContainsString('<v>6000</v>', $feed['Feed bought']);
    }

    public function test_f130_the_result_is_the_same_as_in_the_books(): void
    {
        $this->begin();
        $profit = $this->books($this->key, 'profit', ['by' => 'farm', 'from' => '2027-01-01', 'to' => '2027-01-31'])['rows'][0]['profit_p'];
        $this->assertStringContainsString('<v>'.($profit / 100).'</v>', $this->sheets('money')['Result']);
        $this->assertNotSame(0, $profit);
    }

    public function test_f131_health_and_office_papers_with_days_of_withholding(): void
    {
        $batch = $this->begin();
        $this->done($this->key, 'treatment.save', ['id' => (string) Str::uuid(), 'batch_id' => $batch, 'medicine' => 'Medicine A', 'starts_on' => '2027-01-20', 'last_dose_on' => '2027-01-22', 'meat_days' => 7, 'period_source' => 'Dr. Karim']);
        $this->done($this->key, 'vaccine.save', ['id' => $v = (string) Str::uuid(), 'batch_id' => $batch, 'name' => 'Vaccine B', 'due_on' => '2027-01-25', 'source' => 'Dr. Karim']);
        $this->done($this->key, 'vaccine.give', ['id' => $v, 'count' => 990, 'lot_no' => 'L42'], '2027-01-25');
        $this->done($this->key, 'paper.save', ['id' => (string) Str::uuid(), 'what' => 'registration', 'name' => 'Farm registration', 'number' => 'DLS-77', 'until' => '2028-06-30']);
        $text = $this->words('official');
        // An unknown period is called unknown and never none.
        foreach (['Medicine A', 'meat 7 days', 'eggs not known', 'Vaccine B', 'L42', 'DLS-77', '30 June 2028', '995'] as $part) {
            $this->assertStringContainsString($part, $text);
        }
        $this->assertStringContainsString('Medicine A', $this->words('health'));
        $this->assertNotSame('', $this->words('official', '&lang=bn'));
    }

    public function test_f130_each_role_gets_only_its_own_reports(): void
    {
        $this->begin();
        $this->withoutMiddleware(ThrottleRequests::class);
        $farm = Farm::findOrFail($this->key['farm']);
        $may = fn (string $role) => array_values(array_filter(['production', 'feed', 'health', 'money', 'official'],
            fn ($what) => $this->ask($this->{$role}, 'GET', "papers/report?what=$what&from=2027-01-01&to=2027-01-31")->status() === 200));
        foreach (['worker' => [], 'manager' => ['production', 'feed', 'health'], 'accountant' => ['production', 'feed', 'money'], 'vet' => ['health']] as $role => $allowed) {
            $this->{$role} = $this->signIn($farm, $role);
            $this->assertSame($allowed, $may($role), $role);
        }
        // The manager sees what was eaten and not what it cost; another farm sees nothing of this one.
        $this->assertStringNotContainsString('taka', $this->words('feed', '', $this->manager));
        $this->assertStringContainsString('Nothing is written', $this->words('production', '', $this->signIn($this->farm())));
        $this->ask($this->key, 'GET', 'papers/report?what=money&from=2020-01-01&to=2027-01-31')->assertStatus(422);
    }

    public function test_f130_the_report_is_asked_for_on_the_chosen_day_and_once(): void
    {
        $this->begin();
        $tasks = fn () => array_values(array_filter(Today::tasks($this->state($this->key)), fn ($t) => $t['kind'] === 'report'));
        $this->assertSame([], $tasks());
        // The first of February 2027 is a Monday.
        $this->done($this->key, 'farm.save', ['settings' => ['report' => ['every' => 'week', 'day' => 1]]]);
        $this->assertSame([['2027-02-01', '2027-01-25', '2027-01-31']], array_map(fn ($t) => [$t['due_on'], $t['from'], $t['to']], $tasks()));
        $this->done($this->key, 'task.mark', ['task' => 'report:week', 'due_on' => '2027-02-01', 'state' => 'done']);
        $this->assertSame([], $tasks());
        $this->done($this->key, 'farm.save', ['settings' => ['report' => ['every' => 'month', 'day' => 5]]]);
        $this->assertSame([['2027-01-05', '2026-12-01', '2026-12-31']], array_map(fn ($t) => [$t['due_on'], $t['from'], $t['to']], $tasks()));
        $this->done($this->key, 'farm.save', ['settings' => ['report' => null]]);
        $this->assertSame([], $tasks());
    }
}
