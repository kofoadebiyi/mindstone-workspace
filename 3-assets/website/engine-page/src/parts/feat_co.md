# feat_co: feature section (FEAT) for Chief AI Officer (c) and Owner (o)

Files: parts/feat_co.js, parts/feat_co.css. Preview: previews/feat_co.html (`node ce.js` prints `done`, no errors).

## What changed and why
- **Copy lives only in `IX.c` / `IX.o`** (h, l, f[[key,title,body]]), so the copywriter agents' text drops in with no markup changes.
- **Screens are one point each, few words, at most 1 chip** (was 2 chips plus dense rows). Rewrote `XC.c*`/`XC.o*`, `XW`, `XCH`. Re-registered `V8.xa_/xb_/xc_` for the 8 c/o keys, because the v3 loop fixed the XW titles when it ran. The i and m keys are not touched.
  - cEvery: 6 team rows, each with one tag (Nudge, Tip, Playbook, Leader). Point: every team at once.
  - cLead: 3 leaders, each with a status (Laura Hayes, Sales; Leo Grant, Procurement; Marcus Bell, Operations). Point: every leader has a view.
  - cLive: one signal ("Procurement re-checks AI's quote checks") and a Mon/Tue/Thu timeline. Point: fixed in days.
  - cKeep: one skill card plus "Now used in: Finance, Operations, Procurement". Point: know-how stays and spreads.
  - oMeet: $38,300 back each month, a trend line, "4 of 6 teams on track" and a Share button. Point: a shareable proof of return.
  - oNeeds: 4 teams, each with one need tag. Point: what each team needs.
  - oChamp: one Champion's blocker plus a suggested brief. Point: you equip the Champion.
  - oPlan: a 3-item checklist plus Approve. Point: you decide.
- **Scoping:** I wrapped `SEC.FEAT` to add a `.fco` / `.fco-s` class on c/o only. All CSS is scoped to those classes, so i and m are unaffected.
- **Visual bugs fixed:**
  - Avatar initials were invisible or off-center.
  - In B, chips floated far from their card. They are now pinned to the card's corners.
  - In B, the tall first card had about 300px of empty space. It now has a small second floating card (cEvery "Nudge sent · Finance", oMeet "Shared with leadership"), which makes a real collage.
  - In C, text was clipped ("Procuremer") and the bottom titles sat at different heights. Screen height is now fixed, and the text area flexes.
  - In the C wide card, "Customer Success" was truncated, and there was empty space below.
  - At 390, team names were truncated.
  - Card titles now use text-wrap:balance.
- The A/B/C layouts stay distinct: A = product cards on gray, B = white floating collage with chips, C = cropped app windows (the wide first card has a side nav).

## Copy in place (placeholder until the copywriters deliver)
- c: "AI leadership in every team, without the hire." Cards: Reach every team from day one. / Make every leader an AI leader. / Fix problems in days, not quarters. / Keep the know-how when people move on.
- o: "You lead the change. The Engine equips you." (enable, don't solve). Cards: Show leadership what AI is returning. / Know what each team needs, without chasing. / Set every AI Champion up to succeed. / Decide where to invest next, with confidence.

## Numbers
- Only fictional Tarrowline numbers, and only inside the product UI: $38,300, 214 uses, the Sales ▲ 9 pts, "5 of 6 leaders". No marketing numbers.

## References (Mobbin search_sections)
- FLORA: one large card plus small cards, one-line descriptions.
- Better Stack: a small UI crop per card, one point each.
- Framer: screens cropped at the card edge.
- Mixpanel: a short headline, then a single focused UI panel.
- Ease: one clean panel with a few chips.

## Open questions
- B tall card: are the second floating cards OK, or should B drop to an even 2x2?
- Leo Grant now leads Procurement in c (this matches the trust clinic in oPlan and iHuman). Elsewhere, v3 calls the Sales view "Sales · for Leo Grant".
- Gemini: none of my c/o screens list AI tools. Gemini still appears in other sections from v3.js: the "Connect your AI tools" step, the Claude/ChatGPT/Copilot/Gemini usage chips (V8.cUse/TL), and the FLOWW nudge text. The owners of those sections need to change it.

## Screenshots
previews/feat_co/final/{c,o}-{0,1,2}-{1440,390}.png (sectionIndex 1); every mobile slide stacked: previews/feat_co/final/mob-{c,o}-{0,1,2}.png; before: previews/feat_co/base/
