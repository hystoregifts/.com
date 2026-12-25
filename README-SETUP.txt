HY STORE OFFICIAL — PWA PACKAGE

FILES TO UPLOAD TO THE SAME WEBSITE ROOT FOLDER:
1. index.html                 (main website; use this as the homepage file)
2. manifest.webmanifest       (app name, colors, install metadata)
3. sw.js                      (offline shell + update handling)
4. icon-192.png               (app icon)
5. icon-512.png               (large app icon)
6. icon-512-maskable.png      (Android adaptive/maskable icon)

IMPORTANT:
- Upload all six files to the SAME root folder of your HTTPS website.
- If using GitHub Pages, put them in the published root and make sure the main file is named index.html.
- PWA installation requires HTTPS (GitHub Pages provides HTTPS).
- Open the website in Chrome/Edge on Android. After the browser recognizes the PWA, the Install App button appears in the site's navigation. Tap it and accept the browser prompt.
- On iPhone/iPad, open in Safari > Share > Add to Home Screen (iOS does not provide the same automatic install prompt).
- The service worker caches the website shell only. Google Sheets / Apps Script requests and external resources are not cached, so live orders and product data continue to come from your existing backend when online.
- To publish a new website version, replace index.html and upload it. The service worker checks for updates on later visits. If you change the service-worker caching behavior, increment CACHE_NAME in sw.js (for example hy-store-shell-v2).
- The browser decides when to display its native install prompt; a website cannot force the permission dialog to appear automatically on every visit.
