HY STORE OFFICIAL — PWA PHASE 1
================================

Included
--------
- index.html: supplied original website HTML with PWA-only metadata and
  browser/service-worker lifecycle integration.
- manifest.json: HY STORE OFFICIAL app identity and icon declarations.
- service-worker.js: network-first update strategy for page/static files,
  cache cleanup, and offline fallback.
- offline.html: basic offline page.
- favicon.png and icons/: generated from the supplied original logo.png.
- This README.

DEPLOYMENT
----------
1. Keep the existing website's original supporting assets and backend files.
2. Upload the contents of this folder to the ROOT of the website served at
   https://hystoreofficial.com (the same root as index.html).
3. Confirm the custom domain has valid HTTPS and GitHub Pages serves:
   /manifest.json
   /service-worker.js
   /icons/icon-192.png
   /icons/icon-512.png
   /icons/icon-maskable-512.png
   /icons/apple-touch-icon.png
4. Open the site in Android Chrome. Chrome decides when its native Install
   affordance is eligible/visible. There is deliberately no custom install
   button or fake dialog.
5. For updates, commit and deploy the changed files. The service worker checks
   for updates on page load, focus, return to foreground, and network return.
   HTML and same-origin static files are fetched from the network first and
   fall back to cache when offline.

INSTALLATION BEHAVIOUR / BROWSER LIMITS
---------------------------------------
- The site observes beforeinstallprompt where supported but does not call
  prompt() or suppress Chrome's own behaviour. A website cannot force Chrome
  to display its native install UI on every visit.
- Chrome may expose installation through its browser menu or other native UI.
  Eligibility and prompt timing are controlled by Chrome and may vary by
  browser version, engagement heuristics, and device state.
- Installed state is detected with display-mode: standalone and the
  iOS navigator.standalone fallback. No dismissal flag is persisted.
- The browser/OS creates the supported launch splash experience from the
  manifest and icons; custom native splash-screen control is not guaranteed.
- Launcher icon/manifest updates may be delayed by Android/Chrome caching.

CACHE / SECURITY
----------------
- Only successful same-origin GET static assets and navigated HTML pages are
  cached. POST requests and cross-origin requests are not cached.
- Dynamic API endpoints, authentication, payment submission, and live order
  data are not intentionally cached.
- Checkout, payments, account actions, and live tracking require internet.
- HTML and assets are network-first so deployed changes are requested online;
  cached copies are used as an offline fallback.

IMPORTANT EXISTING-ASSET NOTE
-----------------------------
The supplied HTML references these existing website assets:
- gold.png
- owner.png

They were not among the two files supplied for Phase 1. They have not been
recreated or substituted, because doing so could change the existing website
images/advertisements. Keep the original copies in the same website root when
deploying this package. Any other assets loaded dynamically by the existing
site must also remain in the repository.

PHASE 2
-------
The supplied HTML contains substantial inline JavaScript and does not contain
a separate custom JavaScript file reference in its script src attributes.
The external libraries already referenced by the HTML remain unchanged.
When the original backend/Apps Script or any separate JavaScript file is
provided, inspect it and integrate it into this same project without replacing
the existing inline application logic.

TEST STATUS
-----------
Local structural checks are performed on the HTML, manifest, icon dimensions,
service-worker syntax, and ZIP contents. Live Chrome installation, live
GitHub Pages deployment, APIs, checkout, payments, and account flows cannot be
certified from the supplied HTML and logo alone.
