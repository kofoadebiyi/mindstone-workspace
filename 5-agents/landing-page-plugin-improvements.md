# Landing-page plugin: proposed improvements

Draft, 14 Dec 2026. From the Engine page rounds 1–6 (`3-assets/website/engine-page/`). Rounds 1–4 followed the plugin. Round 5 dropped its process, and Kofo called that copy "by far actual website copy". These edits are for whoever owns `mindstone-landing-pages`. The plugin files are synced, so edits made in a session don't stick.

## What went wrong, and why

| Failure | Kofo's words | Cause in the plugin |
|---|---|---|
| The page read as internal notes | "It just feels like an internal note that we've put together" | Step 3 builds the story as a table of headline, "so what", proof and coverage. The brief's checklist became the outline, one section per item. |
| The copy answered the brief back | "Repetitive of the questions I asked" | "So what" per section was written into the body copy instead of carried by the headline. Coverage was checked while drafting, not after. |
| Hedged copy and annotations on the page | (Demo, Gap and method notes everywhere) | Truth rules are right, but nothing says where they live. They leaked into the page voice. |
| Her thinking copied as copy and visuals | "You stuck to it when I said you didn't have to" | "Understand Kofo's intent" exists, but nothing separates her thinking aids from page content. Her mocks and terms ("the loop", "measure again", upgrade tiers) went on the page. |
| Visuals were whole dashboards in small print | "The design doesn't feel like it's being brought to light" | The art direction says "real product screens" but not "crop to one finding". |
| The method section looked templated | "A bit juvenile" | No reference for showing a method. Three numbered columns was the default. |
| Copy guidance knew what to avoid, not what to aim for | "Not like website copy" | `copy.md` is good on word choice but has no bar for whole-page voice and no bank of strong headlines. |

## Proposed edits

### `landing-page/SKILL.md` (the steps)
1. **Write the page before the coverage table.** New order: purpose → draft the page as a site (headlines alone first) → check coverage of the brief → fix gaps. Coverage becomes a review step, never the outline.
2. **Headline-only pass.** Before building, read the headlines top to bottom with nothing else. Would they pass on Linear, Ramp, Midday or Granola? If any reads like a brief, a question we were asked, or an internal label, rewrite it.
3. **Six to eight sections at most.** Each has one idea, one line and one visual. If two sections share an idea, merge them.
4. **Her ideas are inputs, not content.** When Kofo shares models, mocks or terms, restate what she means, then design our own expression of it. Never lift her labels or mock layouts unless she asks.

### `landing-page-knowledge/references/principles.md`
- **Truth lives behind the page.** Every claim traces to the product or the register. Demo labels, gaps and methods sit in a notes layer and in `story.md`, never in the page voice.
- **The mechanism is shown, not named.** If the product works as a loop (measure, diagnose, intervene), show one case moving through it. Don't title sections with the mechanism's names.

### `references/copy.md` (add a section)
**Page voice bar.** Strong SaaS copy is short, benefit-first, confident and plain. Headlines name an outcome the reader wants. Lines underneath add one concrete detail. Examples from this project:

| Weak (brief voice) | Website voice |
|---|---|
| Usage is up. The bill is up. What changed is anyone's guess. | AI adoption is up. Is the business better for it? |
| Measure what AI changes. Not just who logs in. | Know where AI is working. And where it isn't. |
| From a stalled number to the step behind it. | Don't just report the problem. Fix it. |
| Three questions every leadership team asks. Straight answers. | Ready for the boardroom. |
| Totals leave. Names don't. / Leaders see team totals. Never a named person's prompts. | Private by design. Leaders see how each team is doing. No one sees what an individual typed. |
| Learned in real programs. Not in a lab. | Built on real AI transformations. |
| Reads the work, not just the logins. | Connect the AI you already use. |

Add a bank of strong headlines from reference sites, each taken apart with the existing "How to study copy" table.

### `references/art-direction.md`
- **Crop to one finding.** A product view shows the one thing the section claims, large, with a callout. No full dashboards in small print. Fewer rows (four or five), bigger type.
- **Show the claim happening.** If the claim is "intervenes in the flow of work", show help appearing inside the tools people use (ChatGPT, Copilot, Claude), not a list of interventions.
- **Method sections.** Use one canvas that changes per step, with a short list where only the active step is expanded (Midday, V7, Retool). Not three numbered columns.
- **Credibility.** A logo strip under the hero. Embed logos in the page (data URIs) so previews don't break.

### `references/calibration.md` (Kofo's verdicts to add)
- 14 Dec: "This is by far actual website copy" (round 5, after dropping the brief-led process).
- 14 Dec: her list is coverage, not sections. Her thinking is product understanding, not copy.
- 14 Dec: plain question-style tab names ("Who's ahead, who's stuck") beat category labels.
- 14 Dec: "Leaders see team totals, never a named person's prompts" doesn't make sense. Say it the way a buyer would.
- 14 Dec: quality bar is the best sites, not "good for a draft".

### `page-review/SKILL.md`
Add a first check before purpose: **"Would this pass as a real company's website?"** Judge it on the headlines alone, then on the visuals with the copy hidden. Fail it if it reads like notes, a brief or an internal dashboard.

### `evals/`
Add a scenario: a brief written as a checklist of five capabilities, plus the owner's own mocks. Pass if the page has six to eight sections, no section per checklist item, no lifted mock labels, and headlines that pass the website-voice bar.
