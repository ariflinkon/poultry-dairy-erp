<?php

namespace Tests\Unit;

use App\Farm\Today;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

class TodayVectorsTest extends TestCase
{
    public static function vectors(): array
    {
        $file = json_decode(file_get_contents(__DIR__.'/../../shared/today-vectors.json'), true, flags: JSON_THROW_ON_ERROR);

        return array_combine(array_column($file['vectors'], 'id'), array_map(fn ($v) => [$v], $file['vectors']));
    }

    #[DataProvider('vectors')]
    public function test_vector(array $v): void
    {
        $this->assertSame($v['out'], Today::tasks($v['state']));
    }
}
