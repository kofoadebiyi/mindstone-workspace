# Transformation Engine page tests: handover

Kofo is on leave. This file explains what is live, what we are testing, and how to change anything. **Claude Code:** read this file first when asked to work on these pages.

## What's live (published 15 Dec 2026)

Four landing pages on mindstone.com. Each page comes in two versions, which follow the site-wide homepage test:
- **B:** Mindstone brand.
- **C:** navy and ivory.

| Page | Direction | B link | C link |
|---|---|---|---|
| /measure-ai | Measurement | mindstone.com/measure-ai?v=b | mindstone.com/measure-ai?v=c |
| /ai-adoption | Intervention | mindstone.com/ai-adoption?v=b | mindstone.com/ai-adoption?v=c |
| /chief-ai-officer | Chief AI Officer in a box | mindstone.com/chief-ai-officer?v=b | mindstone.com/chief-ai-officer?v=c |
| /ai-program | Enables the owner | mindstone.com/ai-program?v=b | mindstone.com/ai-program?v=c |

- Without `?v=`, visitors see the version their homepage-test cookie says (`ms_variant`).
- All pages carry noindex, so they stay out of Google. Traffic only arrives through links we send.

## The two tests

The hypotheses come from `README.md` (Directions and picks) and `story.md`.

**Test 1: Measurement vs Intervention** (/measure-ai vs /ai-adoption)
- **Measurement bet:** buyers want proof of AI's business impact, beyond usage.
- **Intervention bet:** buyers want a system that says what to do next and drives AI change in the flow of work.
- **Question:** which story makes a senior AI owner act, by registering for a free trial or booking a walkthrough?

**Test 2: Chief AI Officer in a box vs Enables the owner** (/chief-ai-officer vs /ai-program)
- **Chief AI Officer bet:** companies without a Chief AI Officer want that role's work done, not another hire.
- **Owner bet:** the person who already owns AI results wants to be equipped to deliver them, not replaced.
- **Question:** which framing gets more of those owners to act?

**Fixed across all pages:**
- the product (the Transformation Engine);
- the calls to action;
- the form;
- the film;
- the FAQ.

Only the story and its sections change.

**To confirm with Kofo** (not written down anywhere):
- how traffic is split and sent: ads, email or sales;
- the sample size or date for calling each test.

## How to read results

**Leads (HubSpot)**
- Form "Transformation Engine page | Trial and walkthrough", ID `b2c3f171-cdff-4695-8517-b100b19b4223`, portal 146597480.
- The contact property **Form source** shows the page, the button and the version, e.g. `Measure AI page | Walkthrough | Version C`.
  - Page labels: Measure AI page, AI adoption page, Chief AI Officer page, AI owner page.
  - Buttons: Free trial or Walkthrough.
  - Version: B or C.
- UTM fields (utm_source, utm_campaign and others) are captured too.

**Behavior (PostHog)**
- Project 267052 (EU). Filter on page paths /measure-ai, /ai-adoption, /chief-ai-officer and /ai-program.
- Film plays send the event `engine_film_play`.
- Exclusions: follow `5-agents/systems.md` (learners, job seekers, @mindstone.com).

**Log results** in the Website Test Log, following `4-experiments/README.md`.

## How to change a page

The Replit app "Mindstone.com" serves the pages as plain HTML files from `public/engine-pages/<slug>-<b|c>.html`. The film lives in `public/assets/videos/`.

1. **Source:** `src/`. Each section's copy and layout is a "part" in `src/parts/`. Most copy lives in `src/parts/zx_copy.js`, `zz_r39.js` (FAQ, form, data panel) and `zzz_film.js`.
2. **Section picks per page:** `PICKS` in `src/build_prod.py`.
3. **Build the review board:** `cd src && python3 build2.py`. This writes `index.html`, the board with every option. Check it with `node ce.js`, which should print "done".
4. **Build the live pages:**
   - Run `python3 build_prod.py <m|i|c|o> <b|c> ../live/<slug>-<b|c>.html`.
   - Then make the Replit copy, which removes internal notes: `cd tools && npm ci && node scrub.mjs <in> ../../live/replit/<slug>-<b|c>.html "<title>" "<description>"`.
   - Titles and descriptions are in `live/README.md`.
5. **Test:** `node tests/site.js https://mindstone.com live` tests every page and version at desktop and phone width. It also mocks the form, so no real leads are created.
6. **Commit to main and push.**
   - Ask the Replit agent to replace the files from that commit's raw GitHub URLs. Give it the sha256 of each file so it can check them.
   - Then publish.
   - Never let the Replit agent rewrite the pages itself.

Rebuilding from `src/` reproduces the live files exactly (checked 15 Dec 2026).

## Rules that still apply
- No pricing. No SOC 2 or ISO claims. Say "coaching", never "training".
- Only use numbers that are on mindstone.com or come from the data.
- Every change must be the same on B and C, except their look.
- Don't post or publish anything outside the repo without the owner's OK. See `CLAUDE.md`.

## Open items
- **Lead notifications:** no one is set to receive them on the HubSpot form yet.
- **Test contacts to delete in HubSpot:** "Test Engineform" (engine-page-test@mindstone.com) and "Replit AgentTest" (email "not-an-email").
- **Clearances before paid traffic:**
  - the 10,000+ figure;
  - the Epignosis stats;
  - the customer logos (QIMA, Memrise, Risk Ledger).
- **Mobile:** the decorative hero lines cross the headline on the Chief AI Officer and Owner pages.
- **Repo:** it's public so Replit can fetch files. If it goes private again, Replit needs another way to receive files.
- **Film files:** the launch film's original is with the team. The web copy is `live/media/transformation-engine-launch-film-v2.mp4`.
