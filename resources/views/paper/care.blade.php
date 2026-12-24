@use('App\Farm\Words')
@if ($rows->isEmpty())
    <p class="soft">{{ __('paper.none') }}</p>
@else
    <table class="list">
        <thead><tr><th style="width: 32mm">{{ __('paper.day') }}</th><th style="width: 52mm">{{ __('paper.what') }}</th><th>{{ __('paper.more') }}</th></tr></thead>
        @foreach ($rows as $r)
            <tr>
                <td>{{ Words::date($r['on']) }}</td>
                @if ($r['kind'] === 'treatment')
                    <td>{{ $r['medicine'] }}</td>
                    <td>{{ collect([$r['reason'], $r['dose'] ? __('paper.dose').': '.$r['dose'] : null, $r['advised_by'] ? __('paper.advised').': '.$r['advised_by'] : null,
                        ...collect(['meat' => $r['meat_days'], 'milk_hold' => $a['sex'] === 'f' ? $r['milk_days'] : 0])->filter(fn ($d) => $d !== 0)->map(fn ($d, $of) => __("paper.$of").': '.($d === null ? __('paper.hold_unknown') : __('paper.hold', ['days' => Words::digits($d)]))),
                    ])->filter()->join(', ') }}</td>
                @else
                    <td>{{ __('paper.'.$r['kind']) }}</td>
                    <td>{{ match ($r['kind']) {
                        'check' => collect([__('paper.'.$r['result']), $r['by'] ?? null])->filter()->join(', '),
                        'score' => Words::digits(sprintf('%d.%02d', intdiv($r['x100'], 100), $r['x100'] % 100)).' ('.__('paper.of_five').')',
                        'udder' => collect(['lf', 'rf', 'lr', 'rr'])->map(fn ($q) => __("paper.quarter.$q").': '.(isset($r[$q]) ? __('paper.cmt.'.$r[$q]) : __('paper.no_milk')))->join(', '),
                        default => $r['note'] ?? '',
                    } }}</td>
                @endif
            </tr>
        @endforeach
    </table>
@endif
