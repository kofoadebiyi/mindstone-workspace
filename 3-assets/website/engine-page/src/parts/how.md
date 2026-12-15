# How it works (S3): agent `how`

Files: parts/how.js, parts/how.css. Preview: previews/how.html (`--parts how`). ce.js: `done`, no errors.

## Built
- **Copy is data.** Every visible string is in `HOW_COPY` at the top of how.js: `kicker`, `cta`, `steps` (shared; `HOW_COPY[dir].steps` overrides), `ui` (the words inside the step screens), and `HOW_COPY[dir].head[k]` = [headline, subhead] for hero letter A/B/C. The markup reads only from it. `C5.how` is kept in sync. ORDER is not changed (S3 stays at sectionIndex 2 in both the default ORDER and BAND, FEAT, S3, CLOSE).
- **Screens: the action, almost no words** (per Kofo's feedback). All use Tarrowline data.
  1. Access: three role rows (Leaders, Champions, Everyone) with on/off toggles.
  2. Connect: Claude, ChatGPT and Copilot tiles, each with a "connected" dot, plus an "Approved by IT" check. These are generic letter-glyph tiles, not real logos.
  3. Goals: Priya Shah, Finance Champion, with the goal chip "Goal: close in 3 days".
  4. Act: 7.0 → 3.4 days to close, plus one next-step card ("Share the close skill with Procurement").
  - Dropped the old visuals' people counts (612/488/391/96 people, 38/41). They clashed with Tarrowline's 600 people and 14 in Finance.
- **A:** dark, four equal cards. Each has a screen on a fixed-height stage, then the number, title and line. Reference: Mews and Rox step cards. Mobile: stacked cards.
- **B:** dark, centered header, then a horizontal stepper (number dot, title, line and a progress bar). Below it, one large stage shows that step's screen (scaled 1.3x) and auto-advances every 5s; clicking a step stops it. Reference: Sequence. Mobile: stacked step panels, with the text above the screen.
- **C:** light, two columns. Left: header, subhead and CTA, sticky. Right: a vertical timeline of numbered nodes, with each step's text and a small screen beside it. Reference: Fruitful. Mobile: one column, with the screen under the text.
- CTA: "See it in action" in all three.

## Placeholder copy (copywriters are replacing it)
Steps, the same for every direction. These are Rebel's facts, reworded:
1 Set access: We build your dashboard. You choose who sees it.
2 Connect your AI: The tools you already pay for, cleared by your own IT review.
3 Set goals: A Champion and a goal for each team, tied to numbers you already track.
4 Act on progress: See what's moving, and the next step for every team. (Ongoing customer action, per Kofo's step-4 note.)

Headers (header = what the buyer gets / subhead = how):
- m A: Prove AI's impact on the numbers you already report. / Connect your AI tools, give each team a goal, and track the change in one dashboard.
- m B: See what AI changes, team by team. / Your AI tools feed one dashboard. Each team gets a Champion and a goal, so every gain ties to a number.
- m C: From AI use to proven outcomes. / Connect your tools, set a goal for each team, and watch the numbers move.
- i A: Get to results without another rollout. / Connect the AI you already pay for, put a Champion on each team, and act on the next step.
- i B: Move from AI rollout to results, faster. / We set it up with you. Your Champions lead, and the Engine shows where to act next.
- i C: Less setup. More results. / No new tool for your people. A Champion and a goal for each team, and a clear next step.
- c A: Everything an AI leader would set up, without the hire. / Connect your AI tools, give each team a Champion and a goal, and give every leader a view of progress.
- c B: AI leadership for every team, not one new hire. / A Champion leads each team. Every leader sees progress and the next step.
- c C: Skip the search. Switch on the system. / Connect your AI tools, set goals with your Champions, and track progress in one view.
- o A: Everything you need to lead AI change. / Connect your AI tools, give each team a Champion and a goal, and act on what the data shows.
- o B: Your AI program, run on one system. / Champions on every team, goals tied to your numbers, and the next step always in view.
- o C: Report progress without chasing anyone. / Your AI tools feed one view. Champions lead each team toward a goal you set.

No setup times, security certifications or real-world numbers. "The AI you already pay for" and "No new tool for your people" reuse the page's existing setup bento copy.

## Open questions for Kofo (product facts)
1. Access roles: is it really Leaders = all teams, Champions = own team, Everyone = own progress? Can the customer turn "Everyone" on or off? The screen shows these as toggles.
2. Supported tools: the old copy listed Gemini; the bento says "Claude, ChatGPT and Microsoft 365 Copilot today, plus your agents". The screen shows the three. Is Gemini supported?
3. Who approves: the screen says "Approved by IT". Rebel says "your own IT and security review". Is IT alone right as the short label?
4. One Champion per team: is that a rule or a recommendation?
5. "Faster" in i B is a relative claim with no number. Is it OK, or should it go?

## Screenshots (previews/how/)
- `{m,i,c,o}-{0,1,2}-{1440,390}.png`, where 0/1/2 = A/B/C. All 24 were reviewed.
- `before/`: the same set from before this pass.
- `_mobile_oB_mC.png`: B and C at 390, side by side.
