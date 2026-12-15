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

## The test plan

Source: Kofo's test plan, "Engine vs CAIO Test" (Test plan tab), https://claude.ai/artifact/RrAs6Zsrpt63wXou6h1yuS. The page copy has moved on since that plan, but the questions and the method still hold.

**Why:** learn how buyers want the Transformation Engine positioned. The answer shapes what we lead with in sales, ads, the product and the website.

**Four stories, three questions**

| Question | Compare | What we think | What it decides |
|---|---|---|---|
| Do buyers want proof, or results? | 1 Measurement vs 2 Intervention | Results (2): making AI pay off matters more than proving it. | Whether we lead with measurement or with action. |
| Position Mindstone as the AI leader, or as what enables the people leading AI? | 3 Chief AI Officer vs 4 Enables the owner | The AI leader (3) for most companies. Where someone already leads AI, enabling them (4) wins. | Which of those two we position Mindstone as. |
| Product, or a job done? | 2 vs 3 and 4 | A job done (3 or 4) beats describing the product (2). | Whether we talk about the product or the job it does. |

**Stage 1: ads (run by Vion)**
- Four ads, one per story. Targeting and visuals are identical; only the headline and intro text change.
- About 30,000 impressions per ad. That's enough to tell 0.45% from 0.6% click-through.
- The winner is decided by click-through rate, at 95% confidence (two-sided). Cost per sign-up is tracked but doesn't decide.
- A separate ad set targets the "Head of AI" title, so 3 vs 4 can be read for people who already lead AI. If it can't reach the volume, treat it as directional only.
- Read once, at the end. If no story wins clearly, pages 1 and 3 (the biggest contrast) go to Stage 2.

**Stage 2: landing pages**
- The top two stories from Stage 1 go head to head as landing pages.
- One neutral ad sends visitors to a single URL, which randomly splits them between the two pages.
- About 2,000 target buyers per page, from the same audience and channels. Run for at least two weeks, and read once at the end.
- A page wins only at 95% confidence (two-sided two-proportion test). Otherwise it's a tie, and the Stage 1 winner stands. If both stages tie, the current story (page 2) stays.

**How we pick a winner**
- **Main measure:** sign-up rate per visitor. A sign-up is a free trial or walkthrough request.
- **Quality:** the share of sign-ups from target buyers, and calls booked and attended.
- **Rules:** one UTM per ad and page, and no other traffic to these pages.

**Gaps between the plan and what's live (15 Dec 2026)**
- The single splitting URL for Stage 2 isn't built yet. Today each story has its own URL. Build the split once the two Stage 2 pages are known, then ask Replit for a route that randomly assigns a visitor to one of the two pages and keeps them there with a cookie.
- The plan's form asked "Who leads AI at your company?", to read 3 vs 4 by whether someone already leads AI. The live form doesn't ask it; it has job title and company size. Add the question before Stage 2, or rely on the Head of AI ad set.
- Every page comes in version B and version C (the homepage test). Report results by story first. The version is recorded too.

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
