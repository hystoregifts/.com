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

After deployment, open `index.html` and replace `PASTE_DEPLOYED_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` in `SHEETS_API_URL` with the deployed URL ending in `/exec`. Save and publish the site. The storefront fetches Products, Categories, Home, and Help as JSON. Product and category pages and Help FAQs update from these tabs.

The five drawer buttons are HOME, PRODUCT, CATEGORIES, TRACK, and HELP. TRACK currently shows the tracking lookup page; real tracking updates need an order/shipping service. Home promo copy and order processing are not yet connected to the sheet/backend.

## Important

The starter script does not write any orders. The Orders tab is a manager-ready column template; order collection and customer checkout require a separate backend and should not be treated as active payment processing.
