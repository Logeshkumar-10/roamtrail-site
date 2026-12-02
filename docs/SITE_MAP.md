# Site map

Written by `scripts/check-site.mjs --records`. Do not edit by hand.

```mermaid
graph TD
  home["/"] --> overview["/overview/"]
  home["/"] --> resources["/resources/"]
  home["/"] --> download["/download/"]
  home["/"] --> support["/support/"]
  home["/"] --> privacy["/privacy/"]
  home["/"] --> about["/about/"]
  home["/"] --> contact["/contact/"]
  home["/"] --> credits["/credits/"]
  resources --> docs["/docs/ and the guides"]
```

| Page | Parent | Clicks from Home | Linked from | Links to |
| --- | --- | --- | --- | --- |
| / |  | 0 | /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/, /blog/roamtrail-map-options/ and 46 more | /, /overview/, /features/, /how-it-works/, /use-cases/, /privacy-and-data/ and 20 more |
| /404.html |  |  |  | /404.html, /, /overview/, /features/, /how-it-works/, /use-cases/ and 15 more |
| /about/ | / | 1 | /, /404.html, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/, /blog/roamtrail-map-options/ and 46 more | /about/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /blog/ | / | 1 | /, /404.html, /about/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/, /blog/roamtrail-map-options/ and 46 more | /blog/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 20 more |
| /blog/getting-started-with-roamtrail/ | /blog/ | 2 | /blog/, /blog/roamtrail-key-features/, /blog/roamtrail-map-options/, /blog/roamtrail-workflow/ | /blog/getting-started-with-roamtrail/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 21 more |
| /blog/roamtrail-key-features/ | /blog/ | 2 | /blog/, /blog/roamtrail-settings/, /blog/what-is-roamtrail/ | /blog/roamtrail-key-features/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 22 more |
| /blog/roamtrail-map-options/ | /blog/ | 2 | /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/, /blog/roamtrail-settings/ | /blog/roamtrail-map-options/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 18 more |
| /blog/roamtrail-settings/ | /blog/ | 2 | /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/, /blog/roamtrail-map-options/ | /blog/roamtrail-settings/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 18 more |
| /blog/roamtrail-workflow/ | /blog/ | 2 | /blog/, /blog/getting-started-with-roamtrail/, /blog/what-is-roamtrail/ | /blog/roamtrail-workflow/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 21 more |
| /blog/what-is-roamtrail/ | /blog/ | 2 | /blog/, /blog/roamtrail-workflow/ | /blog/what-is-roamtrail/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 18 more |
| /contact/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /contact/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /credits/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /credits/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 15 more |
| /delete-data/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /delete-data/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /docs/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /docs/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/about/ | /docs/ | 2 | /docs/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/, /docs/faq/ and 22 more | /docs/about/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/backup-and-restore/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 24 more | /docs/backup-and-restore/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/cities-and-travel-mode/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/coverage/, /docs/display-language-units/, /docs/faq/ and 23 more | /docs/cities-and-travel-mode/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/coverage/ | /docs/ | 1 | /, /blog/roamtrail-key-features/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/ and 26 more | /docs/coverage/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/display-language-units/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/faq/ and 22 more | /docs/display-language-units/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/faq/ | /docs/ | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /docs/faq/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/fuel-log/ | /docs/ | 1 | /, /blog/roamtrail-key-features/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/ and 26 more | /docs/fuel-log/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/getting-started/ | /docs/ | 2 | /blog/getting-started-with-roamtrail/, /blog/roamtrail-workflow/, /blog/what-is-roamtrail/, /docs/, /docs/about/, /docs/backup-and-restore/ and 28 more | /docs/getting-started/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/glossary-and-credits/ | /docs/ | 2 | /credits/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 23 more | /docs/glossary-and-credits/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/home-and-privacy-zones/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/home-and-privacy-zones/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/home/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/home/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/install-and-update/ | /docs/ | 2 | /blog/getting-started-with-roamtrail/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 24 more | /docs/install-and-update/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/journeys-and-vehicles/ | /docs/ | 2 | /blog/roamtrail-key-features/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 23 more | /docs/journeys-and-vehicles/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/known-limitations/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 23 more | /docs/known-limitations/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/map-settings/ | /docs/ | 2 | /blog/roamtrail-map-options/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 23 more | /docs/map-settings/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/map/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 25 more | /docs/map/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/notes/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/notes/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/notifications/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/notifications/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/permissions-and-battery/ | /docs/ | 2 | /blog/getting-started-with-roamtrail/, /blog/roamtrail-workflow/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/ and 26 more | /docs/permissions-and-battery/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/privacy/ | /docs/ | 2 | /blog/roamtrail-workflow/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 24 more | /docs/privacy/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/profile/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/profile/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/saved-trips-and-replay/ | /docs/ | 1 | /, /blog/roamtrail-key-features/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/ and 25 more | /docs/saved-trips-and-replay/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/settings/ | /docs/ | 2 | /blog/roamtrail-settings/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 23 more | /docs/settings/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/storage-and-history/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/storage-and-history/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/timeline-and-trips/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 24 more | /docs/timeline-and-trips/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/tracking/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/tracking/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/troubleshooting/ | /docs/ | 2 | /blog/roamtrail-workflow/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 24 more | /docs/troubleshooting/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /docs/what-changed/ | /docs/ | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /docs/what-changed/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 40 more |
| /download/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /download/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 16 more |
| /features/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /features/, /, /overview/, /how-it-works/, /use-cases/, /privacy-and-data/ and 19 more |
| /feedback/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /feedback/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /how-it-works/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /how-it-works/, /, /overview/, /features/, /use-cases/, /privacy-and-data/ and 17 more |
| /overview/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /overview/, /, /features/, /how-it-works/, /use-cases/, /privacy-and-data/ and 16 more |
| /privacy-and-data/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /privacy-and-data/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /privacy/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /privacy/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /resources/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /resources/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /support/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /support/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 16 more |
| /terms/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /terms/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /use-cases/ | / | 1 | /, /404.html, /about/, /blog/, /blog/getting-started-with-roamtrail/, /blog/roamtrail-key-features/ and 46 more | /use-cases/, /, /overview/, /features/, /how-it-works/, /privacy-and-data/ and 19 more |
