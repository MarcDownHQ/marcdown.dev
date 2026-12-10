# marcdown.dev

The MarcDown company website: the apps, the projects in the works, the legal notice and the privacy policy, in English and French.

Astro, built to static files and published to Cloudflare on every push to `main`, as the assets-only Worker `marcdown-dev` (`wrangler.jsonc`). English pages send French-speaking browsers to `/fr/` until the visitor picks a language.

```sh
mise run dev     # http://localhost:4321
mise run check   # types and build
```

Apps, company details and UI strings live in `src/data/site.ts`.
