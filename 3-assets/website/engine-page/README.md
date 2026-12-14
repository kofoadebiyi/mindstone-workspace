# Engine test page

One file: `index.html`. Open it in a browser.
- **Review board (top bar):** Message direction (Measurement, Intervention, Chief AI Officer, AI owner), Headline A/B/C, and Review notes (sources and launch checks; off by default).
- **Links:** `#<direction><headline>`, for example `#i1` or `#o2`. Add `n` to turn notes on: `#c1n`.
- **What changed in the Dec 2026 rebuild and why:** `CHANGES.md`. Earlier rounds are in git history.
- Customer logos (QIMA, Devolutions, Epignosis, Memrise, Risk Ledger) are in `img/` and inlined in the page.
- Figures in product views are fictional Tarrowline demo data, labelled on the page.

## Mintlify-style version
`mintlify-style.html` is the same engine content in a layout modeled on mintlify.com's homepage (Dec 2026): hairline rails, serif headline, two-tone section heads, bento feature cards, logo grid, a live-style ticker, colored result cards and a closing strip. It's a separate file, so `index.html` is unchanged. Mindstone purple replaces their green, and none of their logos, customers or copy are used. Figures in product views are labelled demo data. The proof numbers carry the same launch checks as the main page (Epignosis clearance, 10,000+ vs 15,000+).
