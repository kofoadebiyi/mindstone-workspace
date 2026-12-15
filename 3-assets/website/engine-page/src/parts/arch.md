# arch: page architecture + WHO + STACK

## Recommended order below the hero
`ARCH_ORDER = BAND, FEAT, PROOF, S3, WHO, STACK, FAQ, CLOSE`

| # | Section | Job for the buyer |
|---|---|---|
| 1 | BAND (logos) | Quick reassurance: real companies work with Mindstone. |
| 2 | FEAT (feat_mi / feat_co) | "Does this fix my problem?" Pains that block the hero's promise, each solved. |
| 3 | PROOF (proof agent) | Credibility break between features and mechanism (Kofo's call). Replaces FIELD. |
| 4 | S3 How it works (how agent) | "Can I believe it?" The mechanism, kept light. |
| 5 | WHO (new) | "Is it for my org, not only me?" Leaders, AI Champions and employees each get something. |
| 6 | STACK (new) | "Do we have to switch tools?" No. It works across the AI tools they already pay for. |
| 7 | FAQ (proof agent) | Last objections before the ask. Replaces S5. No "how the numbers are worked out". |
| 8 | CLOSE | The ask. |

**Cut:**
- **FLOWW** ("inside the tools people use"). Kofo couldn't see its purpose. Its job is now covered by WHO (the employees row) and STACK (help inside the tool in use).
- **FIELD** ("why it works"). Replaced by PROOF.
- **S5** (objections grid / "how numbers are worked out"). Replaced by FAQ.

**Not added:** pricing (Kofo said no). No separate use-cases section, because FEAT and WHO already cover it.

**Lead, please fix the ORDER collision.** Parts load alphabetically, so `arch.js` runs before PROOF/FAQ exist, and `proof.js` resets `ORDER` without WHO/STACK. After all parts, set `ORDER=ARCH_ORDER.filter(n=>SEC[n])`, or drop the ORDER line in proof.js. I tested that with every part loaded: `BAND FEAT PROOF S3 WHO STACK FAQ CLOSE`, `ce.js` done, no errors.

## What I built (parts/arch.js + arch.css)
All visible strings are in **`ARCH_COPY`** at the top of arch.js. `_` holds shared strings, and `m/i/c/o` override per direction (WHO headline/lede/leader line/goal line, STACK headline/lede). New copy drops in without touching markup.

**SEC.WHO ("Who it's for")**: Leaders, AI Champions, Employees. Each shows one light Tarrowline UI moment:
- Leaders: Finance month-end close 3.4 days (from 7.0, goal 3) and $16,600 back each month.
- Champions: Priya Shah, 18 of 24 workflows run with AI, next to redesign: Intercompany matching (Manual → AI-assisted), with "Open playbook".
- Employees: a tip in Claude: "You've rewritten this 4 times. Paste an example of the format you want."
- A: three cards with the UI on top (Granola/Maze pattern).
- B: role tabs on the left that rotate on their own, with a large product view on the right (Amplemarket/Voiceflow/Fibery pattern).
- C: "one goal, three levels". A goal pill (Close the books in 3 days), then zig-zag rows joined by a line.

**SEC.STACK ("Your AI stack")**: Claude, ChatGPT, Microsoft 365 Copilot, Rebel.
- A: a hub diagram with the Engine in the center and four tools around it, plus three points (Lattice/incident.io pattern).
- B: a split layout. Copy and checks on the left; a "Connected AI tools · Tarrowline" window on the right with people per tool (Airtable/incident.io pattern).
- C: "same help, any tool". Tool tabs swap the same kind of nudge into each tool's window, plus three points.

## Sources and claims
- Tools: privacy doc (`S/privacy.md`, "What the collector reads") and `parts/FACTS_V2.md`: Claude Cowork, ChatGPT Work/Codex, Microsoft 365 Copilot, Rebel. **No Gemini.** Note: v3.js still shows Gemini in `TL`, the feature-grid usage rows and the nudges copy. Other parts or the lead need to remove it.
- No security, certification or "enterprise-grade" claims. No public numbers. The only numbers are fictional Tarrowline figures inside UI, matching the brief (3.4/7.0/3 days, $16,600, 18 of 24). People counts 612/488/391/96 are reused from the page's existing TL demo, with Gemini's 96 moved to Rebel.

## Open questions for Kofo
1. **Help inside each tool:** STACK C shows a nudge inside ChatGPT, Copilot and Rebel too. The privacy doc names the collector and Rebel as nudge senders, so delivery inside Copilot and ChatGPT may be vision. If so, use STACK A or B, or limit C to Claude and Rebel.
2. Should the WHO leader line follow the hero letter, or one per direction (as now)?
3. Champion "playbook" is in the brief's Intervention definition. Please confirm it's built.

## Mobbin references
- Integrations: Lattice (logo grid around the headline), incident.io (split, logos on the right), Airtable (split, tool cards), Attio/Miro (tool card grids).
- Who it's for: Amplemarket (role tabs with an outcome panel), Voiceflow (role columns over a product window), Fibery (role list on the left with the product on the right), Granola and Maze (role cards), Ploy (stacked audiences).
- Proof and FAQ placement: Amplemarket (stats mixed with quotes), Lemon Squeezy and Legora (FAQ just before the close).

## Screenshots (S = /tmp/claude-0/s/021253971849/scratchpad)
- WHO 1440: S/previews/arch/who_0.png, who_1.png, who_2.png. Design C: dc_ar-who.png
- WHO 390: S/previews/arch/who_390_all.png (A/B/C side by side)
- STACK 1440: S/previews/arch/stack_0.png, stack_1.png, stack_2.png
- STACK 390: S/previews/arch/stack_390_all.png
- Preview: S/previews/arch.html (arch only). Every part plus the order fix: S/previews/arch_all.html
