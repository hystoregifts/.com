HY STORE OFFICIAL — PWA PHASE 1
================================

WHAT IS INCLUDED
- index.html: the supplied HTML page with only PWA metadata and service-worker registration added.
- manifest.json: app identity, standalone display settings, and icon declarations.
- service-worker.js: network-first update strategy, safe static caching, and offline fallback.
- offline.html: a simple branded offline page.
- icons/: generated sizes of the supplied original PNG logo.

DEPLOYMENT (GitHub Pages + custom domain)
1. Back up the current live website/repository.
2. Upload the CONTENTS of this HY-STORE-PWA folder to the repository's published root.
   The custom domain must serve the site at https://hystoreofficial.com/ (root scope).
3. Keep the repository's existing CNAME file and all existing assets/files that are not replaced.
4. Commit and push the changes.
5. Open https://hystoreofficial.com/ in Android Chrome, then check Chrome's menu for Install app
   or Add to Home screen. Chrome decides when its native install UI is offered.
6. Verify these URLs load over HTTPS:
   /manifest.json
   /service-worker.js
   /icons/icon-192.png
   /icons/icon-512.png
   /icons/icon-maskable-512.png

UPDATE BEHAVIOUR
- The service worker checks for an updated script when the page registers it.
- Navigations and same-origin static assets use network-first fetching, so online visitors
  normally receive the newest deployed content. Previously cached files are used as fallback offline.
- A changed service-worker.js is installed as a new version; old HY STORE caches are removed on activation.
- Increment CACHE_NAME in service-worker.js when changing the service-worker caching rules or precache list.
- Android/browser launcher icon refresh may be delayed by device/browser caching.

SAFETY / LIMITATIONS
- API, order, payment, login, account, profile, and tracking-like URL paths are intentionally not cached.
- Requests with non-GET methods are never intercepted.
- Offline mode does not support checkout, payments, login, live order tracking, or other server-dependent actions.
- This is a Phase 1 PWA wrapper, not a complete functional audit of every site feature.
- The uploaded HTML contains an inline product-rendering script and no separate JavaScript file reference.
  That inline script was preserved. No missing external Script filename/path was present to preserve.
  When the original JavaScript Script is supplied in Phase 2, it can be inspected and integrated
  into this same project without replacing the website design.

IMPORTANT PATH ASSUMPTION
The supplied HTML is a standalone page with no linked local asset paths. The manifest and service
worker use root-absolute paths because the requested production origin is https://hystoreofficial.com/.
If the GitHub Pages deployment is actually under a repository subdirectory rather than the custom
domain root, the manifest, service-worker scope, and asset paths must be adjusted before deployment.

TESTING STATUS
- Manifest JSON and icon dimensions are checked when this package is built.
- HTML and service-worker source are inspected for the added references and syntax structure.
- A real Chrome installation, GitHub Pages deployment, live API, account, payment, voice, and invoice
  end-to-end test cannot be claimed from the supplied standalone HTML alone.
