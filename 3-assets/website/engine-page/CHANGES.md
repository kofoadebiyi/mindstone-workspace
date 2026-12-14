# Engine page: fresh-eyes rebuild (14 Dec 2026)

I rebuilt `index.html` from scratch as one clean file, about 150 KB (was 694 KB and 39 rounds of layered overrides). I kept the real assets: customer logos, tool marks and the fictional faces. I also kept every product fact from the old FAQ and data drawer. I checked it in Chromium at 1440 and 390 wide, before and after: no console errors and no sideways scroll.

## What changed and why

**1. The product is in the hero.** The old hero had words over a motion background and no product. A cold visitor couldn't tell what the Engine is. The new hero shows one demo screen: people using AI, time saved at your rates next to AI spend, three teams with their status, and one next step with an owner. It tells the whole product story in one glance. The motion backgrounds are gone.

**2. The page leads with the problem.** A new dark section opens with the leader quote ("We are spending a lot of money on this. What does it mean?"). Then it names three gaps: admin reports count logins, you can't see which team is stuck, and nobody owns the next step.

**3. One product story: See, Prove, Act.** This replaces five jargon-heavy feature tabs ("the intelligent way…", "the true economics of tokens spent"). Each job gets plain copy and one demo screen:
- **See:** the five-stage chart by team.
- **Prove:** the return worked out in the open. Hours saved × your rates, set next to AI spend, plus a goal measure (days to close).
- **Act:** the Thursday leader email and a weekly tip.

**4. Removed claims the product can't back yet.**
- The old feature copy said guidance arrives "right inside the AI tools people already use". The old FAQ says tips inside Claude, ChatGPT and Copilot are roadmap. The page now says where tips arrive today (email, progress page, Rebel) and labels the rest "On our roadmap".
- I dropped "Chart the shift from manual to AI workflows" and "Workflows run with AI 18 of 24". Workflow mapping is still vision in `2-positioning/products/transformation-engine-measurement-model.md`.
- Nothing links next steps to a specific objective. Per the README, that is a bet.

**5. Data and privacy is a full section, not a hidden drawer.** IT and security sign-off is a real buying step. The section covers:
- where the collector runs and what Mindstone receives
- that nothing connects in
- EU hosting and the DPA
- a "who sees what" table

It also states plainly that leaders see usage by name.

**6. New "Why not use what you have?" section.** It compares the Engine with tool admin reports, building in-house and hiring a Chief AI Officer. The Chief AI Officer direction shows the hire card first.

**7. Tighter FAQ and close.**
- The FAQ has 13 questions (was 19), covering what blocks a decision. It is also output as FAQPage structured data, so search and answer engines can read it.
- The close lists what happens after you register, in three steps, and says nothing renews by itself.

**8. The form works end to end on the page.** It validates fields, rejects personal email domains, traps focus, closes on Escape and records the direction and headline seen. It is deliberately **not** wired to HubSpot: see the TODO in the code.

**9. Simpler review board.** Message (4 directions) × Headline (A/B/C) × Review notes. Links like `#i1`, `#o2` or `#c1n` (n turns notes on).
- I dropped the B/C design switch. Two visual systems doubled the QA, and the design question is separate from the message test.
- Review notes show sources and launch checks next to the claims they cover.

**10. Headlines.**
- I kept the picked heroes.
- Measurement B is new: "See what AI is returning, team by team."
- Intervention A is new: "Know which teams need help with AI, and what to do next." It replaces "Agentic intelligence…" and "The intelligent way…", which buyers can't picture.
- Every subhead now says what the product does, not what it means.

## Check before launch
- **Leader quote:** I couldn't find its interview record in `1-research/`. Link it or cut it.
- **Epignosis stats:** sourced from the Sales Reference Framework. Confirm they are cleared for external use. **10,000+ coached:** from mindstone.com/llms.txt, but the SOT says 15,000+.
- **Stage names:** the "How AI is used" legend uses plainer names than the product does. Confirm with product.
- **Demo numbers:** all figures in product views are demo data (Tarrowline, fictional) and labelled "Demo data".
- **To ship:** wire the form to HubSpot, then remove the review board block and its script.
