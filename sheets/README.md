# HY STORE sheet setup

The original storefront backup is at `backups/index.before-sheets.html`.

## Create editable sheet tabs

1. Open the target Google spreadsheet.
2. Choose **Extensions → Apps Script**.
3. Replace the editor contents with `sheets/Code.gs`.
4. Save and run `setupStoreSheets` once; approve the requested spreadsheet access. It creates the columns and adds small demo rows only where the sheet has no data.
5. Choose **Deploy → New deployment → Web app**. Run as yourself and allow access to anyone with the link. Copy the deployed URL.

Tabs created: **Products**, **Categories**, **Home**, **Help**, **Orders**, and **Settings**. Edit the demo rows in Sheets; delete them when you have real data. Keep the first row (column headings) intact. Product fields `whatsInside` accept semicolon-separated values.

## Connect the storefront

The deployed web-app URL is needed before the HTML can fetch this specific spreadsheet. Send that URL and the spreadsheet link so the storefront can be connected and its existing menu/demo content can be replaced safely.

## Important

The starter script does not write any orders. The Orders tab is a manager-ready column template; order collection and customer checkout require a separate backend and should not be treated as active payment processing.
