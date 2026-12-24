<?php

namespace Tests\Unit;

use App\Calc\Calc;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class CalcVectorsTest extends TestCase
{
    public static function vectors(): array
    {
        $file = json_decode(file_get_contents(__DIR__.'/../../shared/calc-vectors.json'), true, flags: JSON_THROW_ON_ERROR);

        return array_combine(array_column($file['vectors'], 'id'), array_map(fn ($v) => [$v], $file['vectors']));
    }

    #[DataProvider('vectors')]
    public function test_vector(array $v): void
    {
        $this->assertSame($v['out'], Calc::{$v['fn']}(...$v['in']));
    }

    public function test_split_never_loses_a_paisa(): void
    {
        mt_srand(7);
        for ($i = 0; $i < 2000; $i++) {
            $amount = mt_rand(-9_999_999, 9_999_999);
            $weights = array_map(fn () => mt_rand(0, 5000), range(0, mt_rand(0, 11)));
            $weights[0]++;
            $this->assertSame($amount, array_sum(Calc::split($amount, $weights)));
        }
    }
}
