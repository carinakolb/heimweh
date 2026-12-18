# Architecture

- Derive sitemap paths from TanStack route decisions using `src/lib/sitemap.ts`; every route sets `staticData.sitemap` so technical and non-discoverable pages stay excluded as the site grows.
