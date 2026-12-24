# LocalTieout

Convert bank and credit-card statement PDFs to CSV, Excel (`.xlsx`), QBO, or OFX directly in your browser—with an automatic running-balance tie-out check before export.

**Live tool:** https://wubiaoqing.github.io/localtieout/

## What it does
- **100% browser-local parsing:** Statement PDFs are read on your own device and never uploaded to a server.
- **Running-balance tie-out:** Checks every row (`previous balance + amount = balance`) and verifies `opening + money in − money out = closing`, flagging any mismatch for inline editing before export.
- **Multiple export formats:** CSV, Excel (`.xlsx`), QuickBooks Web Connect (`.qbo`), and OFX.
- **Built-in sample statements:** Try the converter and tie-out workflow immediately without uploading a real statement.

## Known limits
- Text-based PDF statements only (scanned or photographed PDFs are not supported yet).

## Privacy
- No statement files or transaction rows are sent to any server.
- Uses cookieless, privacy-friendly pageview analytics only.

## Guides
- [Bank Statement PDF to CSV](https://wubiaoqing.github.io/localtieout/bank-statement-pdf-to-csv.html)
- [Bank Statement PDF to Excel](https://wubiaoqing.github.io/localtieout/bank-statement-pdf-to-excel.html)
- [Bank Statement PDF to QBO / OFX](https://wubiaoqing.github.io/localtieout/bank-statement-to-qbo.html)
- [Credit Card Statement to Excel or CSV](https://wubiaoqing.github.io/localtieout/credit-card-statement-to-excel.html)
