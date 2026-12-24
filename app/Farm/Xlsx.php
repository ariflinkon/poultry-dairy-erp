<?php

namespace App\Farm;

use RuntimeException;
use ZipArchive;

/** A plain Excel file: one sheet for each table, bold first row, numbers as numbers. */
final class Xlsx
{
    /**
     * Each sheet is written to the disk row by row, so that a farm of many years fits in the memory of a shared host.
     *
     * @param  array<string, iterable<list<string|int|float|null>>>  $sheets  rows by the name of the sheet, the first row is the heading
     */
    public static function make(array $sheets): string
    {
        $path = tempnam(sys_get_temp_dir(), 'xlsx');
        $zip = new ZipArchive;
        if ($zip->open($path, ZipArchive::CREATE | ZipArchive::OVERWRITE) !== true) {
            throw new RuntimeException('The Excel file could not be made.');
        }
        $head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
        $main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
        $rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
        $types = $list = $links = '';
        $files = [];
        $n = 0;
        foreach ($sheets as $name => $rows) {
            $n++;
            $types .= "<Override PartName=\"/xl/worksheets/sheet$n.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/>";
            // Excel allows 31 signs in the name of a sheet, and none of these.
            $list .= '<sheet name="'.self::text(mb_substr(str_replace(['[', ']', ':', '*', '?', '/', '\\'], ' ', (string) $name), 0, 31))."\" sheetId=\"$n\" r:id=\"rId$n\"/>";
            $links .= "<Relationship Id=\"rId$n\" Type=\"$rel/worksheet\" Target=\"worksheets/sheet$n.xml\"/>";
            $out = fopen($files[] = $file = tempnam(sys_get_temp_dir(), 'sheet'), 'w');
            fwrite($out, "$head<worksheet xmlns=\"$main\"><sheetViews><sheetView workbookViewId=\"0\"><pane ySplit=\"1\" topLeftCell=\"A2\" activePane=\"bottomLeft\" state=\"frozen\"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight=\"18\"/><cols><col min=\"1\" max=\"40\" width=\"18\" customWidth=\"1\"/></cols><sheetData>");
            $r = 0;
            foreach ($rows as $row) {
                $cells = '';
                foreach (array_values($row) as $c => $value) {
                    $at = self::column($c).($r + 1);
                    $style = $r === 0 ? ' s="1"' : '';
                    $cells .= match (true) {
                        $value === null || $value === '' => '',
                        is_int($value), is_float($value) => "<c r=\"$at\"$style><v>$value</v></c>",
                        // As text, so that a name that begins with "=" is never run as a formula.
                        default => "<c r=\"$at\"$style t=\"inlineStr\"><is><t xml:space=\"preserve\">".self::text($value).'</t></is></c>',
                    };
                }
                fwrite($out, '<row r="'.(++$r)."\">$cells</row>");
            }
            fwrite($out, '</sheetData></worksheet>');
            fclose($out);
            $zip->addFile($file, "xl/worksheets/sheet$n.xml");
        }
        $style = $n + 1;
        $zip->addFromString('[Content_Types].xml', "$head<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Override PartName=\"/xl/workbook.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\"/><Override PartName=\"/xl/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml\"/>$types</Types>");
        $zip->addFromString('_rels/.rels', "$head<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"><Relationship Id=\"rId1\" Type=\"$rel/officeDocument\" Target=\"xl/workbook.xml\"/></Relationships>");
        $zip->addFromString('xl/workbook.xml', "$head<workbook xmlns=\"$main\" xmlns:r=\"$rel\"><sheets>$list</sheets></workbook>");
        $zip->addFromString('xl/_rels/workbook.xml.rels', "$head<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\">$links<Relationship Id=\"rId$style\" Type=\"$rel/styles\" Target=\"styles.xml\"/></Relationships>");
        $zip->addFromString('xl/styles.xml', "$head<styleSheet xmlns=\"$main\"><fonts count=\"2\"><font><sz val=\"11\"/><name val=\"Calibri\"/></font><font><b/><sz val=\"11\"/><name val=\"Calibri\"/></font></fonts><fills count=\"2\"><fill><patternFill patternType=\"none\"/></fill><fill><patternFill patternType=\"gray125\"/></fill></fills><borders count=\"1\"><border/></borders><cellStyleXfs count=\"1\"><xf/></cellStyleXfs><cellXfs count=\"2\"><xf xfId=\"0\"/><xf xfId=\"0\" fontId=\"1\" applyFont=\"1\"/></cellXfs></styleSheet>");
        $zip->close();
        $bytes = file_get_contents($path);
        array_map(unlink(...), [$path, ...$files]);

        return $bytes;
    }

    private static function column(int $n): string
    {
        return ($n >= 26 ? self::column(intdiv($n, 26) - 1) : '').chr(65 + $n % 26);
    }

    private static function text(string $s): string
    {
        return htmlspecialchars(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', '', $s), ENT_XML1 | ENT_QUOTES);
    }
}
