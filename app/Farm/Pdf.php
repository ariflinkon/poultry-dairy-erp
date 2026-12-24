<?php

namespace App\Farm;

use Illuminate\Support\Facades\File;
use Mpdf\Config\ConfigVariables;
use Mpdf\HTMLParserMode;
use Mpdf\Mpdf;
use Mpdf\Output\Destination;

/**
 * Draws a page of resources/views/paper with mPDF, because a shared host has no browser. Hind Siliguri with every
 * OpenType feature on is the setting that shapes Bangla right; look at the picture of a page before changing it.
 */
final class Pdf
{
    /** @param array<string, string> $images the pictures of the page, used as <img src="var:name"> */
    public static function draw(string $view, array $data, string $title, array $images = [], int $foot = 22): string
    {
        $folder = storage_path('app/mpdf');
        File::ensureDirectoryExists($folder, 0700);
        // mPDF refuses a page that is longer than this, and the file of a large herd is.
        ini_set('pcre.backtrack_limit', (string) max(10_000_000, (int) ini_get('pcre.backtrack_limit')));
        $pdf = new Mpdf([
            'tempDir' => $folder, 'fontDir' => [...(new ConfigVariables)->getDefaults()['fontDir'], resource_path('fonts')],
            'fontdata' => ['hindsiliguri' => ['R' => 'HindSiliguri-Regular.ttf', 'B' => 'HindSiliguri-Bold.ttf', 'useOTL' => 0xFF]],
            'default_font' => 'hindsiliguri', 'default_font_size' => 9.5, 'mode' => 'utf-8', 'format' => 'A4',
            'margin_left' => 15, 'margin_right' => 15, 'margin_top' => 14, 'margin_bottom' => $foot, 'margin_footer' => 8,
            'autoScriptToLang' => false, 'autoLangToFont' => false, 'shrink_tables_to_fit' => 1, 'img_dpi' => 150,
        ]);
        $pdf->imageVars = $images;
        $pdf->SetTitle($title);
        $pdf->SetCreator('');
        $pdf->defaultPageNumStyle = app()->getLocale() === 'bn' ? 'bengali' : '1';
        $pdf->WriteHTML(view('paper.style')->render(), HTMLParserMode::HEADER_CSS);
        if ($foot > 10) {
            $pdf->SetHTMLFooter(self::shaped(view('paper.foot', $data)->render()));
        }
        $pdf->WriteHTML(self::shaped(view("paper.$view", $data)->render()), HTMLParserMode::HTML_BODY);

        return $pdf->Output('', Destination::STRING_RETURN);
    }

    /** mPDF loses the ya-phala after ক্ষ and জ্ঞ (লক্ষ্য, সাক্ষ্য). A joiner before it gives the right shape. */
    public static function shaped(string $html): string
    {
        return str_replace(["ক\u{09CD}ষ\u{09CD}য", "জ\u{09CD}ঞ\u{09CD}য"], ["ক\u{09CD}ষ\u{200D}\u{09CD}য", "জ\u{09CD}ঞ\u{200D}\u{09CD}য"], $html);
    }
}
