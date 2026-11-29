# roamtrail.in

The RoamTrail website. Static pages built with Astro and published with GitHub Pages.

    npm install
    npm run dev       # local preview
    npm run build     # builds dist/ and checks it
    npm run records   # rewrites docs/SITE_MAP.md and ASSETS.md after a build

Guides are copied in with `node scripts/sync-docs.mjs <guide folder>`; edit them at their source.
Legal pages are read from the public roamtrail-releases repository.
All rights reserved.
