HY STORE OFFICIAL — PWA PHASE 1 (UPDATED HTML)
===============================================

SOURCE
This package uses the newly supplied index-updated-ads.html as its index.html.
Its existing HTML, styles, sections, inline scripts, external script references, product content,
ads/banners, and existing links were retained. Only PWA metadata and service-worker registration
were added. The previously supplied original logo PNG was used to generate the icons.

CONTENTS
- index.html
- manifest.json
- service-worker.js
- offline.html
- icons/icon-192.png
- icons/icon-512.png
- icons/icon-maskable-512.png
- icons/apple-touch-icon.png

DEPLOYMENT
1. Back up the current live website.
2. Upload the contents of this folder to the published root of the GitHub Pages repository.
3. Keep existing repository files (including CNAME and assets) that are not replaced by this package.
4. The custom domain should serve this site at https://hystoreofficial.com/ for the root paths used here.
5. After deployment, verify /manifest.json, /service-worker.js and /icons/... over HTTPS.
6. Open the site in Android Chrome and use Chrome's own menu / install option when Chrome considers it eligible.
   Chrome controls native install UI; it is not guaranteed to appear on every visit.

UPDATES AND OFFLINE
- The page registers the service worker and requests an update check on load.
- Same-origin page navigation and static asset GET requests are network-first, so new online
  GitHub Pages content is preferred; cached copies are fallback when offline.
- A changed service-worker.js installs a new worker and removes older HY STORE PWA caches on activation.
- Offline fallback is for basic connectivity messaging only. Checkout, payment, account, login,
  order submission and live tracking still require a working internet connection and backend.

PHASE 2
The original separate JavaScript Script file has not been supplied yet. Existing scripts and
references in the supplied HTML were left intact; no replacement script was invented.
When the original Script is provided, integrate it into this same project and then re-check paths,
API connections, AI voice, invoices, authentication, cart, checkout and tracking.

PATH ASSUMPTION
The manifest and service worker use root-absolute paths for https://hystoreofficial.com/.
If deployment is under a repository subdirectory rather than the custom-domain root, paths and
service-worker scope must be adapted before deployment.

VERIFICATION
The package builder validates manifest JSON, icon dimensions, presence of PWA references,
and ZIP integrity. A live Chrome install, deployed GitHub Pages site, backend/API operations,
and end-to-end feature tests have not been performed here.
