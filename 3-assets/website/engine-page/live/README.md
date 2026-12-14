# Live pages from the Engine test (approved picks, 14 Dec 2026)

Clean pages: no review board, no notes. Each comes in design B (Mindstone brand) and C (navy and ivory).

| Page | Proposed URL | Hero | Features | Proof | How it works | Who it's for | FAQ |
|---|---|---|---|---|---|---|---|
| Measurement | mindstone.com/measure-ai | B | B | A | B | B | same in all |
| Intervention | mindstone.com/ai-adoption | B | B | B | C | A | same in all |
| Chief AI Officer in a box | mindstone.com/chief-ai-officer | C | C | B (new headline) | B | A | same in all |
| Owner | mindstone.com/ai-program | C | C | B | B | A | same in all |

- Form: posts to HubSpot form `b2c3f171-cdff-4695-8517-b100b19b4223`. form_source reads "Measure AI page | Free trial" or "AI adoption page | Walkthrough", etc.
- Chief AI Officer proof headline, per Kofo's note: "Built on what transformation partners learned inside real companies." Sub: "From Mindstone's coaching and AI Champion programs." Also changed on the test page.
- Fix in this round: the proof section had dark text on the purple band in design C. Now light.
- Built by `build_prod.py <m|i> <b|c>` from the scratch build; picks live in its PICKS table.
- **Live since 14 Dec 2026** on mindstone.com (Replit commits bfc8b4e, 1f23f76). Served by the site B/C split (`?v=b` / `?v=c`), noindex, not in sitemap or nav.
- Live test, 14 Dec: all 4 pages × 2 designs × desktop and phone load (200), correct design, noindex header and meta, ms_variant cookie set, all three buttons open, form posts to the HubSpot form (mocked in the test, no contacts made), no sideways scroll, no page errors.
