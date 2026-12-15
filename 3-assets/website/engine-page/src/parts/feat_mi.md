# feat_mi: feature section (FEAT) for Measurement (m) and Intervention (i)

Files: `parts/feat_mi.js`, `parts/feat_mi.css`. `SEC.FEAT` is overridden only for dir m and i (`FMI_FEAT0` keeps the original for c/o).
Copy is **not** changed. Headers and cards are read at render time from `F8.m[k]` + `MG[L]` (Measurement, locked) and `IX.i` (Intervention, set by `zx_copy`). Visuals are matched to cards by data key (`adopt/stick/nudge/interv/worth`, `iAdopt/iChamp/iRoi/iHuman`), with a fallback by position. New copy can be dropped in without touching markup.

## What changed, per hero letter (same for m and i)
- **A · product cards.** A compact two-row bento on a 12-column grid (7/5 then 4/4/4 for m; 7/5 then 5/7 for i). One white product card per tile, centered. The visual area has a fixed height (350 / 320 px), so rows line up and nothing overlaps the titles.
- **B · floating collage (Kofo's favorite). Fixes "too long" on wide screens.** On desktop it is now a stepped tab layout: the card titles are a list on the left, the active one opens to show its body, and there is an auto-advance progress line. One collage stage on the right (540 px for m, 470 px for i). It was about 1,550 px tall at 1440 wide and is now about 900 px, with the same visuals, the same order (impact last) and the same copy. Chips are anchored to the edges of the main card, so they can no longer drift away from it or cover it. Phones keep the swipe carousel. The pattern follows Runway's "Act on shared intuition" accordion and Mixpanel and Stripe feature panels (Mobbin).
- **C · cropped app windows.** A two-row bento with the text on top. App windows bleed off the bottom-right edge. Adoption shows the full product shell (side nav with Teams selected).
- **Phones (≤900 px).** All three letters use the shared swipe carousel (`F8M`) with the same visuals and tuned mobile CSS.

## Visuals (Tarrowline demo numbers only)
- **Adoption (m):** reads as insight plus recommendation. A shows the team table plus an Insight card ("Everyone is active, but 9 of 15 only use AI to look things up." Recommended: "Share the ticket-summary skill with those 9." [Send nudge]). B shows Customer Success at 100% active vs 27% teammate or more, with the Insight card overlapping. C shows the Teams window with an insight row and a "Share a skill" button.
- **Fluency (m), the workflow shift manual → AI-assisted → agentic → autonomous, 18 of 24 Finance workflows:**
  - A: two stacked bars, "8 weeks ago" (16 / 8) and "Now" (6 / 9 / 6 / 3), plus a legend.
  - B: **a new Sankey (`FMI_SANK`)** that replaces `SANK()` in this section. The SVG draws only the nodes and bands, stretched to a fixed box (230 px desktop, 210 px phone). The labels are HTML, so they stay 12.5 px (11.5 px on phones) at every width. The card is 520 px wide on desktop. Phone labels stack name over number.
  - C: a workflow table, 8 weeks ago → now, with stage pills (bank reconciliation: Manual → Autonomous, and so on).
  - The original `SANK`/`SKN`/`V8.cStick` are untouched (other directions don't use them).
- **Nudge:** "You've done this by hand for 4 weeks. I built you a skill." [Run once] [Schedule weekly]. B adds a cursor on Schedule weekly plus chips ("✓ 212 lines matched in 4 minutes", "Runs every Monday").
- **Intervene (m):** technical / cultural / personal bottlenecks, each with who steps in. B fans the three cards and adds a "Clinic booked for Thursday" chip.
- **Impact (m), always last:**
  - A: days to close 3.4 (was 7.0), hours back 46 a week, and AI spend $1,100 vs value back $16,600 a month as bars.
  - B: $16,600 back a month for $1,100 of AI spend, with chips "Close: 7.0 → 3.4 days" and "46 hours a week back".
  - C: tiles (7.0 → 3.4, goal 3; 46 a week; $16,600 a month for $1,100 of AI).
- **Intervention:**
  - Adoption: the nudge plus a tip ("You've rewritten this 4 times. Paste an example of the format you want.").
  - Champions: Chloe Park, AI Champion for Marketing. Stuck: "Excited about AI, but no workflow has changed". Next play: "Coaching session · 30 min" [Add to Thursday].
  - ROI: next steps ranked by value: $16,600, $9,200 and $7,100 a month. The chip says **$32,900** a month in reach. The old chip said $33,800, which didn't add up.
  - Human: one diagnosis ("Trust gap: Procurement re-checks AI quote checks that were already right") plus a brief for Marcus Bell: "Run a trust clinic" [Open].
- **Bugs fixed from the old versions:**
  - B adoption: the insight card covered the stats, and there was a big empty gap.
  - B intervene: the cards overlapped and hid text.
  - B impact: a chip covered the chart.
  - i/B: very tall cards with large empty areas.
  - C: the champion and ROI windows had empty space.
  - Text was clipped on the "Run once / Schedule weekly" buttons on phones.
  - Section and card class names collided (`.fmi-c`). This is fixed in this part.

## Sources
Every number is fictional Tarrowline product UI from the BRIEF (7.0 → 3.4 days, $1,100 AI spend, $16,600 back, 46 hours a week, 18 of 24 workflows). No buyer-facing claims were added. No AI tools are listed other than Claude.

## Open questions for Kofo
1. Should Measurement B's tab layout auto-advance (7 s per item, as now), or advance only on click?
2. A and C fluency use the workflow-shift idea in their own style (stacked bars, a stage-pill table), not a Sankey. Should all three letters use the Sankey?
3. On Measurement B adoption, the "Other companies 20%" chip (a benchmark for teammate or more) may need a label like "Similar companies". OK?

## Notes for the lead
- `parts/zx_copy.p37.js` (not mine) gets loaded by a default `build2.py` run and redeclares `CV`, which breaks the page ("Identifier 'CV' has already been declared"). My full-page check builds with an explicit `--parts` list that leaves it out.
- `MG` "day-to-day" should be "day to day" (adverb). I left it alone because the Measurement copy is locked.

## Screenshots (`previews/feat_mi/`, full page with all parts)
- Desktop 1440: `final-m-{0,1,2}-1440.png`, `final-i-{0,1,2}-1440.png`
- Desktop 1920: `final-m-{0,1,2}-1920.png`, `final-i-{0,1,2}-1920.png`
- Each B tab state: `final-tabs-m-{0..4}.png`, `final-tabs-m-1920-{0..4}.png`, `final-tabs-i-{0..3}.png` (fluency Sankey = `final-tabs-m-1.png`)
- Phone 390: `final-{m,i}-{0,1,2}-390.png`, and every carousel slide in `final-ms-m-all.png` and `final-ms-i-all.png`
- Before: `base-*.png`
