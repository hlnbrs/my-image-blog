# Project architecture

- Off-market presentations use standalone HTML documents and a typed media configuration under `src/lib/off-market`, served by dedicated TanStack server routes with the shared `createOffMarketResponse` helper. This preserves supplied designs and scripts without leaking their styles into the main site.
- Keep off-market pages out of navigation and sitemap, and serve both robots metadata and `X-Robots-Tag: noindex, nofollow, noarchive`; direct access remains unauthenticated because owners share these pages by link.
- Keep binary off-market media in Lovable Assets with committed JSON pointers; each presentation imports only its own media so future property pages can remain independent.