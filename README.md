# జనహిత — వెబ్‌సైట్

Static site, no build step. GitHub Pages serves the main branch.

| File | Tab |
| --- | --- |
| index.html | జనహిత (intent), కార్యక్రమాలు (two programs) |
| december-2026.html | డిసెంబర్ 2026, first round |
| cricket.html | క్రికెట్ టోర్నమెంట్: details and entry form (cricket.js sends entries to WhatsApp) |
| sarpanch-elections-2026.html | సర్పంచ్ ఎన్నికలు 2026, archived campaign page |
| sarpanch-elections-2026-apply.html | archived application form (closed) |
| apply.html | redirect, so old links keep working |

## Run on localhost
    python3 -m http.server 8000

## Editing
The header, contact block and footer are repeated in each page, so change them in every file.
For a new round, copy december-2026.html and add its tab to the header of each page.
