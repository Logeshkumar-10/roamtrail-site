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
| / |  | 0 | /404.html, /about/, /contact/, /credits/, /delete-data/, /docs/ and 39 more | /, /overview/, /features/, /how-it-works/, /use-cases/, /privacy-and-data/ and 19 more |
| /404.html |  |  |  | /404.html, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /about/ | / | 1 | /, /404.html, /contact/, /credits/, /delete-data/, /docs/ and 39 more | /about/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 13 more |
| /contact/ | / | 1 | /, /404.html, /about/, /credits/, /delete-data/, /docs/ and 39 more | /contact/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 13 more |
| /credits/ | / | 1 | /, /404.html, /about/, /contact/, /delete-data/, /docs/ and 39 more | /credits/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 14 more |
| /delete-data/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /docs/ and 39 more | /delete-data/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 13 more |
| /docs/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /docs/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/about/ | /docs/ | 2 | /docs/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/, /docs/faq/ and 22 more | /docs/about/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/backup-and-restore/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 24 more | /docs/backup-and-restore/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/cities-and-travel-mode/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/coverage/, /docs/display-language-units/, /docs/faq/ and 23 more | /docs/cities-and-travel-mode/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/coverage/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/display-language-units/ and 25 more | /docs/coverage/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/display-language-units/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/faq/ and 22 more | /docs/display-language-units/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/faq/ | /docs/ | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /docs/faq/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/fuel-log/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 25 more | /docs/fuel-log/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/getting-started/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 25 more | /docs/getting-started/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/glossary-and-credits/ | /docs/ | 2 | /credits/, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 23 more | /docs/glossary-and-credits/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/home-and-privacy-zones/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/home-and-privacy-zones/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/home/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/home/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/install-and-update/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 23 more | /docs/install-and-update/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/journeys-and-vehicles/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/journeys-and-vehicles/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/known-limitations/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 23 more | /docs/known-limitations/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/map-settings/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/map-settings/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/map/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 25 more | /docs/map/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/notes/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/notes/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/notifications/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/notifications/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/permissions-and-battery/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 24 more | /docs/permissions-and-battery/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/privacy/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 23 more | /docs/privacy/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/profile/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/profile/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/saved-trips-and-replay/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 24 more | /docs/saved-trips-and-replay/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/settings/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/settings/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/storage-and-history/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/storage-and-history/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/timeline-and-trips/ | /docs/ | 1 | /, /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/ and 24 more | /docs/timeline-and-trips/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/tracking/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 22 more | /docs/tracking/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/troubleshooting/ | /docs/ | 2 | /docs/, /docs/about/, /docs/backup-and-restore/, /docs/cities-and-travel-mode/, /docs/coverage/, /docs/display-language-units/ and 23 more | /docs/troubleshooting/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /docs/what-changed/ | /docs/ | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /docs/what-changed/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 39 more |
| /download/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /download/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 15 more |
| /features/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /features/, /, /overview/, /how-it-works/, /use-cases/, /privacy-and-data/ and 18 more |
| /feedback/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /feedback/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 13 more |
| /how-it-works/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /how-it-works/, /, /overview/, /features/, /use-cases/, /privacy-and-data/ and 16 more |
| /overview/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /overview/, /, /features/, /how-it-works/, /use-cases/, /privacy-and-data/ and 15 more |
| /privacy-and-data/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /privacy-and-data/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 13 more |
| /privacy/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /privacy/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 13 more |
| /resources/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /resources/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 13 more |
| /support/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /support/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 15 more |
| /terms/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /terms/, /, /overview/, /features/, /how-it-works/, /use-cases/ and 13 more |
| /use-cases/ | / | 1 | /, /404.html, /about/, /contact/, /credits/, /delete-data/ and 39 more | /use-cases/, /, /overview/, /features/, /how-it-works/, /privacy-and-data/ and 18 more |
