<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Str;
use Tests\FarmTestCase;

/** F131, F136 and F138: attendance and wages, the illness of workers, the papers of the farm. */
class StaffTest extends FarmTestCase
{
    use RefreshDatabase;

    private function hand(array $key, array $more = []): string
    {
        $this->done($key, 'hand.save', ['id' => $id = (string) Str::uuid(), 'name' => 'রহিম', 'pay' => 'month', 'rate_p' => 1200000, 'from' => '2027-01-01', ...$more]);

        return $id;
    }

    private function book(array $key, string $kind): array
    {
        return ((array) $this->state($key)['books'])[$kind] ?? [];
    }

    private function lines(array $key, string $account): int
    {
        return (int) \DB::table('ledger_balances')->where('farm_id', $key['farm'])->where('ledger', 'money')->where('account', $account)->sum('qty');
    }

    public function test_f136_one_line_for_a_day_whoever_marks_it(): void
    {
        $key = $this->signIn($farm = $this->farm());
        [$a, $b] = [$this->hand($key), $this->hand($key, ['name' => 'করিম', 'pay' => 'day', 'rate_p' => 60000])];
        $manager = $this->signIn($farm, 'manager');
        $this->done($key, 'attend.save', ['id' => (string) Str::uuid(), 'marks' => [$a => 2, $b => 2]], '2027-01-31');
        $second = $this->done($manager, 'attend.save', ['id' => (string) Str::uuid(), 'marks' => [$b => 1]], '2027-01-31');
        $days = $this->book($key, 'attend');
        $this->assertSame([1, 2, 1], [count($days), $days[0]['marks'][$a], $days[0]['marks'][$b]]);
        // What was changed can be taken back, and the first mark stands again.
        $this->done($key, 'entry.correct', ['operation_id' => $second['id'], 'reason' => 'সারা দিন ছিলেন']);
        $this->assertSame(2, $this->book($key, 'attend')[0]['marks'][$b]);
        // Nobody marks a worker of another farm, and a worker marks nobody.
        $other = $this->signIn($this->farm());
        $this->assertSame('not_found', $this->write($other, 'attend.save', ['id' => (string) Str::uuid(), 'marks' => [$a => 0]])['code']);
        $worker = $this->signIn($farm, 'worker');
        $this->assertSame('not_allowed', $this->write($worker, 'attend.save', ['id' => (string) Str::uuid(), 'marks' => [$a => 0]])['code']);
        $this->assertSame([[], []], [$this->book($worker, 'hand'), $this->book($worker, 'attend')]);
        // The manager marks who came and is not told what they are paid.
        $seen = $this->book($manager, 'hand')[0];
        $this->assertSame([], array_intersect(['rate_p', 'pay', 'advance_p', 'paid', 'bonus_p'], array_keys($seen)));
    }

    public function test_f136_an_advance_is_no_cost_until_it_goes_off_a_wage(): void
    {
        $key = $this->signIn($farm = $this->farm());
        $hand = $this->hand($key);
        $this->done($key, 'wage.pay', ['id' => $hand, 'what' => 'advance', 'amount_p' => 300000]);
        $this->assertSame([-300000, 300000, 0], [$this->lines($key, 'cash'), $this->lines($key, 'advance'), $this->lines($key, 'shared')]);
        $this->assertSame('more_than_advance', $this->write($key, 'wage.pay', ['id' => $hand, 'what' => 'wage', 'month' => '2027-01', 'amount_p' => 1200000, 'less_p' => 300001])['code']);
        $paid = $this->done($key, 'wage.pay', ['id' => $hand, 'what' => 'wage', 'month' => '2027-01', 'amount_p' => 1200000, 'less_p' => 300000]);
        // The whole wage is the cost; only the rest of it left the purse now.
        $this->assertSame([-1200000, 0, 1200000], [$this->lines($key, 'cash'), $this->lines($key, 'advance'), $this->lines($key, 'shared')]);
        // Changing the name later loses nothing of what was paid.
        $this->done($key, 'hand.save', ['id' => $hand, 'name' => 'রহিম মিয়া', 'pay' => 'month', 'rate_p' => 1300000, 'from' => '2027-01-01']);
        $now = $this->book($key, 'hand')[0];
        $this->assertSame(['রহিম মিয়া', 0, ['advance', 'wage']], [$now['name'], $now['advance_p'], array_column($now['paid'], 'what')]);
        $this->done($key, 'hand.save', ['id' => $hand, 'name' => 'রহিম', 'pay' => 'month', 'rate_p' => 1200000, 'from' => '2027-01-01']);
        // A manager and a worker give no money.
        foreach (['worker', 'field'] as $role) {
            $this->assertSame('not_allowed', $this->write($this->signIn($farm, $role), 'wage.pay', ['id' => $hand, 'what' => 'advance', 'amount_p' => 100])['code'], $role);
        }
        $this->even($key);
        $this->assertNotEmpty($paid['id']);
    }

    public function test_f136_a_wage_written_wrong_is_taken_back_whole(): void
    {
        $key = $this->signIn($this->farm());
        $hand = $this->hand($key);
        $this->done($key, 'wage.pay', ['id' => $hand, 'what' => 'advance', 'amount_p' => 300000]);
        $paid = $this->done($key, 'wage.pay', ['id' => $hand, 'what' => 'wage', 'month' => '2027-01', 'amount_p' => 1200000, 'less_p' => 300000]);
        $this->done($key, 'entry.correct', ['operation_id' => $paid['id'], 'reason' => 'ভুল মাস']);
        $this->assertSame([-300000, 300000, 0], [$this->lines($key, 'cash'), $this->lines($key, 'advance'), $this->lines($key, 'shared')]);
        $now = $this->book($key, 'hand')[0];
        $this->assertSame([300000, 1], [$now['advance_p'], count($now['paid'])]);
        $this->even($key);
    }

    public function test_f136_a_bonus_is_a_cost_of_its_batch_while_it_runs(): void
    {
        $key = $this->signIn($this->farm());
        $hand = $this->hand($key, ['bonus_p' => 100]);
        $batch = $this->batch($key, 1000);
        $this->done($key, 'wage.pay', ['id' => $hand, 'what' => 'bonus', 'batch_id' => $batch, 'amount_p' => 90000]);
        $this->assertSame([90000, 0], [$this->lines($key, 'batch'), $this->lines($key, 'shared')]);
        $this->done($key, 'batch.sell', ['batch_id' => $batch, 'birds' => 1000, 'weight_g' => 1800000, 'price_p' => 15000, 'paid_p' => 27000000]);
        $this->done($key, 'batch.close', ['batch_id' => $batch]);
        // The result of a closed batch does not change any more.
        $this->done($key, 'wage.pay', ['id' => $hand, 'what' => 'bonus', 'batch_id' => $batch, 'amount_p' => 10000]);
        $this->assertSame([90000, 10000], [$this->lines($key, 'batch'), $this->lines($key, 'shared')]);
        $this->even($key);
    }

    public function test_f138_who_is_ill_is_read_by_the_owner_the_manager_and_who_wrote_it(): void
    {
        $key = $this->signIn($farm = $this->farm());
        $this->done($key, 'farm.save', ['settings' => ['ill_name' => 'করিম', 'ill_phone' => '01700000000']]);
        [$worker, $other, $manager] = [$this->signIn($farm, 'worker'), $this->signIn($farm, 'worker'), $this->signIn($farm, 'manager')];
        $this->done($worker, 'ill.save', ['id' => $id = (string) Str::uuid(), 'who' => 'রহিম', 'fever' => true, 'near' => true]);
        $this->assertSame([1, 1, 1, 0], [count($this->book($key, 'ill')), count($this->book($manager, 'ill')), count($this->book($worker, 'ill')), count($this->book($other, 'ill'))]);
        $tasks = fn (array $who) => array_values(array_filter(array_column($this->state($who)['today_tasks'], 'task'), fn ($t) => str_starts_with($t, 'ill:')));
        $this->assertSame([["ill:$id"], ["ill:$id"], [], []], array_map($tasks, [$key, $manager, $worker, $other]));
        $this->assertSame('01700000000', $this->state($worker)['farm']['settings']['ill_phone']);
        $this->done($key, 'record.end', ['id' => $id]);
        $this->assertSame([], $tasks($key));
        // It is kept unreadable in the database.
        $this->assertStringNotContainsString('fever', \DB::table('records')->where('id', $id)->value('data'));
    }

    public function test_f131_a_paper_is_asked_for_thirty_days_before_it_ends_and_only_by_the_owner(): void
    {
        $key = $this->signIn($farm = $this->farm());
        $this->done($key, 'paper.save', ['id' => $id = (string) Str::uuid(), 'what' => 'registration', 'name' => 'খামার নিবন্ধন', 'number' => '৪৫/২৬', 'until' => '2027-03-03']);
        $this->done($key, 'paper.save', ['id' => (string) Str::uuid(), 'what' => 'licence', 'name' => 'ট্রেড লাইসেন্স', 'until' => '2027-03-04']);
        $tasks = array_values(array_filter($this->state($key)['today_tasks'], fn ($t) => $t['kind'] === 'paper'));
        $this->assertSame([["paper:$id", 30]], array_map(fn ($t) => [$t['task'], $t['n']], $tasks));
        $manager = $this->signIn($farm, 'manager');
        $this->assertSame([], $this->book($manager, 'paper'));
        $this->assertSame('not_allowed', $this->write($manager, 'paper.save', ['id' => $id, 'what' => 'other', 'name' => 'x'])['code']);
    }
}
