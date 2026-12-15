# Shared brief: Transformation Engine test page (below the hero)

You are one of several agents working in parallel on one landing page. Read this whole file first.

## The page
- File people review: `/home/user/mindstone-workspace/3-assets/website/engine-page/index.html` (built output; never edit it by hand, never run the default build).
- It's a positioning test for Mindstone's Transformation Engine, with four directions (switcher at the top of the page):
  - **m Measurement**. Hero sub: "Take the guesswork out of AI change to deliver the outcomes that matter."
  - **i Intervention**. Hero sub: "Steer AI change in the flow of work to drive the outcomes your business counts on."
  - **c Chief AI Officer in a box**. Hero sub: "…to deliver the returns your business counts on."
  - **o Owner** (the Engine *enables* whoever owns AI; it doesn't do the job for them). Hero sub like Intervention.
- Each direction has hero letters A/B/C = three full-page iterations. Sections follow the hero letter: `pk(name)` returns 0/1/2.
- Current order below the hero (`ORDER` in v3.js): `BAND` (customer logos), `FEAT` (feature grid), `S3` (How it works), `FLOWW` ("inside the tools people use": kinds of help), `FIELD` ("why it works": benchmarks), `S5` (objections: "how the numbers are worked out"), `CLOSE` (closing CTA).
- Product UI on the page uses the **fictional Tarrowline** demo company (Finance, Sales, Marketing, Customer Success, Legal, Procurement; people in `PE`: Priya Shah = Finance Champion, Leo Grant, Chloe Park, Felix Moreau…). Keep demo numbers consistent with what's already shown: month-end close 7.0 → 3.4 days, goal 3 days; $41,200 → $24,600 a month, which includes $1,100 of AI spend, so $16,600 back each month; 46 hours a week back; 18 of 24 Finance workflows now run with AI (manual → AI-assisted → agentic → autonomous).

## What Kofo (product marketing lead, the reviewer) has taught us. Follow these.
1. **Feature sections position features as solutions to the pains that block the hero's promise.** Headline = the problem solved / the benefit. Description = how the feature delivers it. Not a feature list.
2. **Write like a polished B2B SaaS website**, not awkward explainer prose. Bad: "Lift adoption with help that shows up mid-task." Good: "Drive adoption with real-time support." Short, confident, plain. US English. No jargon, hype or filler. Say "coaching", never "training".
3. **Intervention** = a *system* for intervening. Value: speed to results and less complexity. It intervenes for adoption (nudges, tips in the flow of work), fluency (AI Champions with playbooks to redesign work), impact/ROI, and human support.
4. **Chief AI Officer in a box** = a tool instead of a hire. A hire can't be in every team; the whole leadership team can use the Engine.
5. **Owner** = the Engine *equips* whoever owns AI success; it doesn't solve it for them.
6. The Engine is built on what Mindstone's transformation partners have learned supporting real companies. Never call it an "embedded partner".
7. **Adoption vs fluency**: usage is shallow; adoption = how people use AI (for real work, confidently, toward objectives). Fluency = the shift from manual to AI workflows (manual → AI-assisted → agentic → autonomous; skills reused, automations, agents).
8. **Nudges say "I built this for you"** ("You've done this by hand for 4 weeks. I built you a skill. Run once / Schedule weekly"), not "a colleague built a skill". Learning happens as **tips in the flow of work** ("You've rewritten this 4 times; paste an example of the format you want"), never "2-minute lessons".
9. **Screens must be light and easy to digest.** One point per screen. Few words. No paragraphs inside UI.
10. Kofo wants us to iterate and decide, not hand-hold. Make the call, note the reasoning briefly.

## Hard rules
- **Numbers on the page**: only numbers already on mindstone.com or from Mindstone data, with the source cited in your notes. Fictional Tarrowline numbers are fine *inside product UI* only.
- **Don't claim "enterprise-grade security"** or any certification unless you find it stated in a Mindstone source (cite it). If unsure, leave it out.
- Never publish, post, email or contact anyone. Never change the live website, HubSpot or Replit. Don't commit or push (the lead agent does that).
- Never put customer personal data on the page.
- Read `/home/user/mindstone-workspace/2-positioning/` (source of truth) before writing messaging.

## How to work (don't collide with the other agents)
Scratchpad: `/tmp/claude-0/s/021253971849/scratchpad/` (call it S).
- **Do NOT edit** `S/v3.js`, `S/v3.css`, `S/v2.css`, `S/old.html`, `S/build2.py`, or any other agent's part.
- Write **only** your own files: `S/parts/<you>.js`, `S/parts/<you>.css`, `S/parts/<you>.md` (notes), and screenshots under `S/previews/<you>/`.
- Your `.js` is spliced into v3.js just before the render code, in the same scope, so you can use every helper there (`av`, `PE`, `MK9`, `H9`, `WIN`, `XB`, `XT`, `SBAR`, `SEL`, `LD`, `RV`, `pk`, `cp`, `dir`, `C5`, `IX`, `MG`, `XC`, `XW`, `XCH`, `V8`, `FR`, `F8`, etc.). Read v3.js to learn them.
  - Override by **mutating** objects (e.g. `C5.how.m=[...]`, `IX.c={...}`, `XC.cEvery=()=>\`...\``, `V8.foo=()=>...`, `FR.acc=()=>...`).
  - Replace or add a whole section with `SEC.NAME=()=>\`<section class="zs ...">...</section>\``, and set `ORDER=[...]` if your preview needs a different order. Every top-level `const`/`function` you declare must start with your prefix (e.g. `ARCH_`, `HOW_`) so nothing collides.
  - Each section should start with `${SEL('<key>','<Label>')}` like the others if it has A/B/C variants (look at how `SEL` and `pk` work), so Kofo can switch iterations.
- Build your own preview, with only your part:
  `cd S && python3 build2.py --parts <you> --out previews/<you>.html`
- Check for errors: `node S/ce.js S/previews/<you>.html` must print `done` with no `PAGEERR`/`CONSOLE error` lines.
- Screenshot a section: `node S/pshot.js previews/<you>.html <dir> <hero 0|1|2> <sectionIndex-or-CSS-selector> previews/<you>/<name>.png [width]` (sectionIndex counts sections below the hero: 0 = logo band). Check **1440 and 390 wide** and **look at your screenshots** (Read the png) before you finish. Fix overlaps, clipped text, empty gaps.
- Mobbin is available (`mcp__Mobbin__search_sections`, load via ToolSearch "select:mcp__Mobbin__search_sections") for real B2B SaaS section references. Use `search_sections` for marketing-site sections.

## When you finish
Your final message (and `S/parts/<you>.md`) must say, briefly: what you built per direction and hero letter, the reasoning, sources for any claims or numbers, open questions for Kofo, and the screenshot paths that show it. Keep it scan-and-act.
