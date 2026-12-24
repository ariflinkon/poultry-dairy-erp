<?php

namespace Tests\Unit;

use App\Farm\Backup;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use RuntimeException;

class BackupTest extends TestCase
{
    private string $file;

    protected function setUp(): void
    {
        $this->file = sys_get_temp_dir().'/farm-backup-'.bin2hex(random_bytes(6));
    }

    protected function tearDown(): void
    {
        @unlink($this->file);
    }

    private function read(string $key): string
    {
        return implode('', [...Backup::unlock($this->file, $key)]);
    }

    /** @return array<string, array{int}> */
    public static function sizes(): array
    {
        return ['nothing' => [0], 'a little' => [100], 'exactly one piece' => [1 << 20], 'more than two pieces' => [(2 << 20) + 7]];
    }

    #[DataProvider('sizes')]
    public function test_what_is_locked_comes_back_the_same(int $size): void
    {
        $key = random_bytes(32);
        $plain = $size === 0 ? '' : random_bytes($size);
        Backup::lock(str_split($plain, 300_000), $this->file, $key);
        $this->assertTrue($plain === $this->read($key));
        $this->assertSame('0600', substr(sprintf('%o', fileperms($this->file)), -4));
    }

    public function test_another_key_a_changed_byte_and_a_cut_file_are_refused(): void
    {
        $key = random_bytes(32);
        Backup::lock([str_repeat('দুধ ', 300_000)], $this->file, $key);
        $whole = file_get_contents($this->file);
        $changed = $whole;
        $changed[5000] = chr(ord($changed[5000]) ^ 1);
        foreach ([[random_bytes(32), $whole], [$key, $changed], [$key, substr($whole, 0, (1 << 20) + 57)], [$key, substr($whole, 0, -1)]] as $i => [$with, $body]) {
            file_put_contents($this->file, $body);
            try {
                $this->read($with);
                $this->fail("case $i was read");
            } catch (RuntimeException $e) {
                $this->assertNotSame('', $e->getMessage());
            }
        }
    }
}
