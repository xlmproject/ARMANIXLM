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
- `assets/logos/<token-slug>.svg` — all custom typographic thumbnails stored together in one flat folder (no per-token subfolders).
- `stellar.toml` — organization-level metadata and a directory catalogue.

## Important asset / trademark note
The logo SVGs are custom text-based directory marks, not official corporate logos and not endorsements by the named organisations. Replace them with artwork you are authorised to use if official logos are required.

The 95 entries are display labels only. The supplied issuer `GBMR7CSCX5CPEBOKIY6VDIG3SVSP474IRVKO7HAH62JLMV7XZC25GOLD` is attached to every directory entry and listed in `ACCOUNTS`. Direct StellarTerm XLM pairs are configured only for labels that are valid 1–12 character alphanumeric Stellar asset codes. Longer or spaced labels open the issuer account page for verification; they are not treated as valid asset codes. Confirm that the issuer has actually issued each asset and that a market/liquidity exists before buying. No `[[CURRENCIES]]` records are asserted without independent on-chain verification.

The requested Cloudflare / buyer-ownership statement is shown as owner-provided wording with a disclaimer. This package cannot guarantee indefinite hosting, uptime, or legal ownership rights in any token or brand.

## Edit token entries
Update `tokens.json` to change names, descriptions, categories or trade URLs. Add each new logo directly under `assets/logos/<slug>.svg` and set its `logo` path in `tokens.json`.
