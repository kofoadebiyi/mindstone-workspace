# proof: credibility band (SEC.PROOF) + FAQ (SEC.FAQ)

Preview: `S/previews/proof.html`, using `ORDER=['BAND','FEAT','PROOF','S3','FAQ','CLOSE']`. `node ce.js` prints `done` with no errors.
All visible strings are in `PROOF_COPY` and `FAQ_COPY` at the top of `parts/proof.js`, so new copy can drop straight in. FAQ answers have per-direction overrides in `FAQ_COPY.dir`.

## What's on the page (v2, after FACTS_V2.md)
**PROOF.** A tinted indigo band: violet on design C. It is set apart from the light features above and the dark navy How it works below. Message: the Engine is built on real AI transformations. The headline and line change by direction. The layout changes by hero letter:
- **A:** three big numbers in a row (10,000+ coached, Epignosis 79%, Epignosis 50+). Then "Results from Mindstone coaching programs and AI Champion networks. The Engine is built on what they taught us." Then "Learned from: coaching programs · AI Champion networks · PACE sessions".
- **B:** an "At Epignosis" result card (79% big, plus 50+ and 7), with the direction line, 10,000+ and the source note beside it. No quote: customer quotes need written consent.
- **C:** a huge "10,000+" with a flow on the right (programs → the Transformation Engine), and the three Epignosis numbers in a footer row.
- Numbers count up when they come into view (not under reduced motion). Turn on "Show notes" to see the source under each number. No placeholders left.

**FAQ.** Accessible accordion: real buttons inside `<h3>`, `aria-expanded` and `aria-controls`, labeled regions, a focus ring, and collapsed answers hidden from screen readers. One delegated click handler. Layout by hero letter: A has the title on the left and the list on the right. B is a two-column grid. C is one centered column.
Six questions: ROI · data and who sees it · which AI tools · setup · build in-house · Champions and coaching.
Direction overrides:
- m: ROI.
- i: Champions.
- c: "hire or build?" and ROI.
- o: "Does it do the AI owner's job…?"

## Claims and sources
| Claim | Source | Status |
|---|---|---|
| 10,000+ professionals coached | mindstone.com `/llms.txt`. The Sales Reference Framework has 15,000+ (internal, not on site). The site also says 70K+ people (about page) and 6,000+ (AI Competency). | **Kofo to confirm the figure** |
| Epignosis: 79% daily active users after a 3-week AI Champion phase; 50+ agentic workflows across 12 departments in the first 3 months; 7 company-wide skills in the 3-week Champion phase | Sales Reference Framework → Social Proof Library (approved there). Customer Proof Library: logo/name "Permitted"; evidence "Needs verification". | **Confirm cleared for external use.** Framed as Mindstone program results the Engine is built on, not Engine results |
| Not used: Pearson $3.9M, NatWest/Coutts 10.56×, any quote (Epignosis or Hyatt) | Per the FACTS_V2 update: not cleared yet / needs written consent | They're kept out of the data object |
| "Learned from" coaching programs, Champion networks, PACE | Bet 20 in the story.md register | Product to confirm |
| Privacy (FAQ): prompts and replies stay in your environment, encrypted with a key Mindstone never receives. The collector runs in your cloud and only talks outbound. Mindstone gets counts, costs, estimated time saved, and tool and skill names. Success stories are the exception and can be kept private. Leaders see usage by person, Champions see their teams, only each person sees their tips. | Privacy doc (FACTS_V2: last updated 2026-12-14) | Matches the doc. It does not say "Mindstone never sees text". |
| Tools: Claude (Cowork), ChatGPT (Work and Codex), Microsoft 365 Copilot, Rebel (Mindstone's own AI workspace). Admins connect each one; Copilot uses your own Entra app, nothing installed. **No Gemini.** | Privacy doc | Yes |
| Setup: a transformation partner runs the kickoff, sets up the Engine and maps baselines. IT and security approve each connection. One Champion per team; goals from outcomes you track. The partner helps read signals and prep leadership reviews until you run it yourselves. | Sales Reference Framework → Transformation Partner page (via FACTS_V2) | Yes. No setup-time claim |
| ROI = hours saved × your rates vs tool spend; baselines you set | story.md register (Built) | Yes |
| No security certifications | None in the privacy doc | Nothing claimed |

## Open for Kofo
1. Which people-coached figure: 10,000+ (site) or 15,000+ (Sales Reference Framework)?
2. Are the Epignosis numbers cleared for a public page? A name check on the card is optional.
3. Optional: once the Pearson and NatWest numbers are cleared, add them to `PROOF_COPY.stats` and the index lists.

## Flags beyond my section
- **The logo band shows Devolutions, but the Customer Proof Library says Devolutions logo/name use is "Prohibited"** (contract). QIMA and Memrise: not checked. Risk Ledger: contract silent. Epignosis: Permitted. The live mindstone.com TE page also shows Devolutions.
- mindstone.com couldn't be fetched (host blocked in this session). I read the site's Replit source read-only instead.

## Mobbin references
Railway, Twingate, Better Stack, Duolingo, Kajabi (stat bands); Sana, Relume, HubSpot (FAQ layouts).

## Screenshots (`S/previews/proof/`)
- PROOF 1440: `pf-m-0-1440.png` (A), `pf-i-1-1440.png` (B), `pf-c-2-dc-1440.png` (C, design C)
- PROOF 390: `pf-i-0-390.png` (A), `pf-m-1-dc-390.png` (B, design C), `pf-o-2-390.png` (C)
- FAQ 1440: `pq-m-0-1440.png`, `pq-m-1-1440.png`, `pq-m-2-1440.png`, `pq-c-1-dc-1440-open.png`
- FAQ 390: `pq-o-0-390-open.png` (setup answer open)
