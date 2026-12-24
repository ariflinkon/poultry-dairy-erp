<table class="tags">
    @foreach ($rows as $row)
        <tr>
            @for ($i = 0; $i < 3; $i++)
                <td @if (! isset($row[$i])) style="border: 0" @endif>
                    @isset($row[$i])
                        <barcode code="{{ $mark.$row[$i]['id'] }}" type="QR" error="M" size="0.78" disableborder="1" />
                        <div class="no">{{ $row[$i]['tag'] ?? $row[$i]['name'] }}</div>
                        @if ($row[$i]['tag'] && $row[$i]['name'])<div>{{ $row[$i]['name'] }}</div>@endif
                    @endisset
                </td>
            @endfor
        </tr>
    @endforeach
</table>
