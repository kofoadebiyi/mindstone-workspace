# Transformation Engine launch ad: two fully generated scripts

**Draft, 14 Dec 2026. Nothing has been made or published.**
Brief from Kofo: nothing is filmed. Everything is generated: product screens plus B-roll. No presenters, no actors talking.
Built on `1-research/market/b2b-video-ad-best-practices.md`.

## How a product-only ad still gets a story

The research says the ads people remember have one tension, one idea and a payoff. Without people, **the story happens in the interface.** A number goes up, another stays flat, a team gets flagged, help appears, and the line moves. B-roll sets the mood and stakes. Kinetic text carries the message, because 79% of LinkedIn video plays muted.

Rules for both scripts:
- **One idea per ad.** One line at the start, the same idea at the end.
- **No logo until the end card.** Open on the problem.
- **Every frame works muted.** Music only. Voiceover is optional.
- **Put text in the edit, never in the generation.** Runway garbles text.
- **Show only what's built today** (see "Claims check" below).
- **Label the data.** Product screens use the fictional Tarrowline demo company. Show a small "Illustrative data" line on product shots.

## How each shot gets made

| Source | Used for | How |
|---|---|---|
| **UI capture** | Real-looking Engine screens with readable text | Record the animated product moments already built in `3-assets/website/engine-page/index.html` (team lines drawing, Finance flagged "Stalled", the value counting up, help appearing in the assistant window). Capture as video at ad size with Playwright. |
| **New UI frames** | Screens the page doesn't have (a climbing usage chart, a flat "impact" card, an old spreadsheet) | Build as small HTML pages in the same design, then capture the same way. |
| **Runway B-roll** | Mood, places, abstract motion, hands on keyboards | Runway text-to-video, or image-to-video from a still. No text or logos in the prompt. |
| **Edit** | Kinetic text, cuts, music, end card | Runway's editor or CapCut. Text in Inter, Mindstone purple `#8B5CF6` on navy `#0F172A`. |

Formats: **4:5** master for the LinkedIn feed, with **9:16** and **16:9** cuts. Frame every shot with the key action in the center.

---

## Script 1: "Usage isn't impact" (proof angle)

**For:** leaders asked to prove AI's return. **The idea:** usage is easy to show, impact isn't, and the Engine shows impact.
**Matches** the locked website hero, "Go beyond AI usage. Measure the business impact."

| Time | Shot | Source | On-screen text |
|---|---|---|---|
| 0–3s | Night aerial of a glass office tower. Hundreds of windows, each with a screen glowing the same soft purple. Slow push in. | Runway | **Everyone has AI now.** |
| 3–6s | A usage chart climbs steeply and fast. Satisfying. | New UI frame | **Usage: up.** |
| 6–9s | Pull back: beside the chart sits a "Business impact" card with a flat line and a blinking cursor where a number should be. | New UI frame | **Impact: ?** |
| 9–13s | An empty boardroom at dawn. One printed page on the long table: the climbing usage chart. Slow dolly toward it. | Runway | **Your board will ask what changed.** |
| 13–20s | The Engine: team lines draw in. Three rise, Finance flattens and is flagged **Stalled**. | UI capture | **See which teams are really changing how they work.** |
| 20–25s | Value counts up as value and spend bars grow. | UI capture | **And what it's worth.** |
| 25–30s | End card. Navy, purple accent, //m mark. | Edit | **Go beyond AI usage. Measure the business impact.** · Transformation Engine by Mindstone · CTA |

**15s cut:** 0–3 (aerial) → 3–9 (usage up, impact ?) → 13–20 (Engine, Stalled) → end card.

## Script 2: "The behavior curve" (habits angle)

**For:** leaders whose rollout looked good and then stalled. **The idea:** AI is easy to learn and hard to make stick, and the Engine finds where and helps.

| Time | Shot | Source | On-screen text |
|---|---|---|---|
| 0–3s | Macro: a cursor blinks in an empty AI chat box, then the first prompt types out. Warm light. | Runway (image-to-video from a text-free still) | **Day 1.** |
| 3–6s | Fast cuts: chat windows multiply across many screens. Answers stream. Energy. | Runway | **Everyone tries AI.** |
| 6–10s | Same desk, later, cooler light. The chat tab closes. An old spreadsheet opens. Copy, paste. | New UI frame + Runway hands-on-keyboard close-up | **Week 6. Back to the old way.** |
| 10–13s | Black. Kinetic type, one line then the next. | Edit | **AI isn't a learning curve.** / **It's a behavior curve.** |
| 13–19s | The Engine: team progress by stage. Sales is stuck at an early stage while other teams move up. | UI capture | **See where each team is stuck.** |
| 19–25s | An assistant window: someone types a request, and a helpful tip appears inline. | UI capture | **Help them right where they work.** |
| 25–30s | End card. | Edit | **Move the behavior curve.** · Transformation Engine by Mindstone · CTA |

**15s cut:** 0–3 → 6–10 → 10–13 (type) → 19–25 (help in the flow) → end card.

---

## Runway prompts (B-roll)

Add to every prompt: *"cinematic, shallow depth of field, soft natural light, muted navy and violet palette, no text, no logos, no readable screens, photoreal."*

1. **Tower (S1, 0–3s):** "Night aerial of a modern glass office tower, hundreds of windows each lit by a softly glowing violet computer screen, slow drone push-in, calm and vast."
2. **Boardroom (S1, 9–13s):** "Empty corporate boardroom at dawn, long dark wood table, a single printed sheet with an upward line chart lying in the center, slow dolly toward the page, quiet tension."
3. **Cursor (S2, 0–3s):** image-to-video from a text-free still of a chat box. "Extreme close-up of a blinking cursor in a minimal chat input on a laptop screen, warm morning light, gentle focus pull."
4. **Many screens (S2, 3–6s):** "Fast-paced montage of many laptop screens in an open-plan office lighting up one after another, abstract streaming light on each screen, energetic, no people's faces."
5. **Back to the old way (S2, 6–10s):** "Close-up of hands on a laptop keyboard pressing copy and paste, cool late-afternoon light, a coffee cup going cold, a sense of routine."

Tip: generate 3–4 takes per prompt and keep 2–3 seconds from the best. Use one reference still for color across all shots so they look like one film.

## Claims check (from the positioning register in the engine page story)

| On screen | Status |
|---|---|
| Team progress by stage, which teams are moving | Built |
| Works across ChatGPT, Copilot, Claude | Built |
| Value = hours saved × your rate | Built |
| Weekly personal tip from a person's own AI use | Built (nudges) |
| "Stalled" flag on a team | Partly a bet (bets 16–17). Use the stage view if product says it isn't live |
| Help appearing inside the assistant as someone works | Bet 19. The weekly tip is built; in-the-moment help needs a product check |
| Business impact tied to company KPIs | Bet 18. The ads only hint at this ("Impact: ?") and show value in hours × rate |

## Before production
- Product check on the two bets above (in-the-moment help, "Stalled").
- Pick the CTA: free trial (engine page close) or book a demo.
- Log the test with `/experiment`: Script 1 vs Script 2, same budget and audience. Judge on cost per engine-page visit and reading time on the page.
- The Runway connector needs authorizing in claude.ai connector settings before anything is generated from here.
