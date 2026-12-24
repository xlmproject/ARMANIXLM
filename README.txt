# ARMANI — Cloudflare Pages website package

## Deploy
1. Extract `ARMANI_Cloudflare_Pages.zip`.
2. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Upload assets** (or upload this folder to your existing Pages project).
3. Upload the contents of this package, keeping the folder structure intact. `index.html` must be at the project root.
4. Set the project custom domain / Pages domain to `armanixlm.pages.dev` if it is not already assigned.

## Included
- `index.html` — responsive navy/red/white storefront-style directory with search and category filters.
- `tokens.json` — 95 directory entries and brief descriptions.
- `assets/images/armani-rainy-nyc.png` — generated rainy New York storefront scene.
- `assets/logos/<token-slug>/logo.svg` — one custom typographic thumbnail per directory entry.
- `stellar.toml` — organization-level metadata and a directory catalogue.

## Important asset / trademark note
The logo SVGs are custom text-based directory marks, not official corporate logos and not endorsements by the named organisations. Replace them with artwork you are authorised to use if official logos are required.

The 95 entries are display labels only. No issuer addresses were supplied, so the package intentionally does not invent `[[CURRENCIES]]` issuer records or claim that each name is an existing Stellar asset. Every Trade link opens the general StellarTerm website; no token-specific trading pair is configured.

The requested Cloudflare / buyer-ownership statement is shown as owner-provided wording with a disclaimer. This package cannot guarantee indefinite hosting, uptime, or legal ownership rights in any token or brand.

## Edit token entries
Update `tokens.json` to change names, descriptions, categories or trade URLs. Add each new logo under `assets/logos/<slug>/logo.svg` and set its `logo` path in `tokens.json`.


## Completed source files
- `styles.css` — extracted complete responsive design and animation styles.
- `script.js` — extracted search, category filters, token cards, and trade helper.
- `index.html` loads both files as external assets.
- `_redirects` and `_headers` are configured for Cloudflare Pages.
