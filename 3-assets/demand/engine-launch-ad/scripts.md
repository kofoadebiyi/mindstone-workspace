# Transformation Engine launch ad: three fully generated scripts (punchy cut)

**Draft v2, 14 Dec 2026. Nothing has been made or published.**
Brief from Kofo: nothing is filmed. Everything is generated: product screens plus B-roll. It has to hit hard. Add a "Chief AI Officer in a box" version.
Built on `1-research/market/b2b-video-ad-best-practices.md`.

## What "punchy" means here

- **Open on a provocation, not a scene-setter.** The first frame says the thing the buyer is afraid of.
- **Cuts of 1–2 seconds.** Each one lands on a beat or a hard sound hit (bass thud, record scratch, silence).
- **Two to six words on screen at a time.** Huge type. Let it fill the frame.
- **Silence as a weapon.** One beat of dead air and black before the turn.
- **20 seconds, with a 15-second cut.** Nothing longer for cold audiences.
- **The product is the payoff, fast.** Three rapid product moments, not a tour.

Same rules as before: works muted, no logo until the end card, text added in the edit (never generated), built features only, product shots labeled "Illustrative data".

## Music and sound

Driving, minimal electronic track at about 120–128 BPM, so each cut lands on a beat. Use a hard stop into silence at the turn, then the drop on the product reveal. Sound hits: a low thud on each text slam, a soft digital tick on each UI change. Runway can generate the sound effects. License the track.

---

## Script 1: "Prove it" (proof angle)

| Time | Shot | Source | On screen |
|---|---|---|---|
| 0–2s | Usage chart rockets up. Confetti-style UI sparkle. | New UI frame | **Nice usage chart.** |
| 2–4s | Smash cut: the same chart printed on paper, sliding across a dark boardroom table. | Runway | **Now prove it made money.** |
| 4–5s | Black. Silence. | Edit | — |
| 5–7s | Fast push into a "Business impact" card: flat line, cursor blinking. | New UI frame | **Can't?** |
| 7–8.5s | Hard cut: glass tower at night, every window glowing violet. | Runway | **Neither can most companies.** |
| 8.5–11s | Drop. Engine team lines draw in fast. Finance flattens and is flagged **Stalled**. | UI capture | **See who's really changing.** |
| 11–13.5s | Value counts up, value and spend bars snap up. | UI capture | **See what it's worth.** |
| 13.5–16s | Help appears inside an assistant window. | UI capture | **Fix what isn't working.** |
| 16–20s | End card, slammed on a beat. | Edit | **Usage isn't impact.** · Transformation Engine by Mindstone · CTA |

**15s cut:** 0–4 → 5–7 → 8.5–13.5 → end card.

## Script 2: "Week six" (habits angle)

| Time | Shot | Source | On screen |
|---|---|---|---|
| 0–2s | Cursor blinks in an AI chat box, a prompt types fast. Warm light. | Runway | **Day 1: "This changes everything."** |
| 2–3.5s | Chat windows explode across dozens of screens. | Runway | **Everyone's in.** |
| 3.5–5s | Record-scratch stop. The chat tab snaps shut. | New UI frame | **Week 6.** |
| 5–7s | An old spreadsheet opens. Hands: copy, paste, copy, paste. Cold light. | New UI frame + Runway | **Back to the old way.** |
| 7–8s | Black. Silence. | Edit | **Nobody noticed.** |
| 8–10s | Kinetic type, one line slams after the other. | Edit | **AI isn't a learning curve.** / **It's a behavior curve.** |
| 10–13s | Drop. Engine team stages: Sales stuck at an early stage, flashing. | UI capture | **See who's stuck.** |
| 13–16s | A tip appears inside the assistant. Usage line ticks back up. | UI capture | **Help them mid-task.** |
| 16–20s | End card. | Edit | **Move the behavior curve.** · Transformation Engine by Mindstone · CTA |

**15s cut:** 0–2 → 3.5–8 → 10–16 → end card.

## Script 3: "Chief AI Officer in a box"

**The idea:** every company needs someone running AI change. Most don't have them. Here's that job, in a box.
**Matches** the "Chief AI Officer in a box" hero direction on the engine page test ("What's in the box." / "The three jobs a Chief AI Officer spends the week on, handled by the Engine.").

| Time | Shot | Source | On screen |
|---|---|---|---|
| 0–2s | An empty executive chair spins slowly in a dark glass office. Nameplate on the desk, blank. | Runway | **Wanted: Chief AI Officer.** |
| 2–3.5s | Smash cut: a stack of job specs blowing across an empty floor. | Runway | **Can't find one?** |
| 3.5–5s | Same chair, still empty, lights flicker. | Runway | **Can't wait for one?** |
| 5–6s | Black. Silence. A low thud. | Edit | — |
| 6–8.5s | A matte black box lands on the desk with weight. Purple light leaks from the seam. | Runway | **Try this.** |
| 8.5–10s | The lid lifts. Light floods up. | Runway | — |
| 10–12s | Drop. Out of the light, the Engine interface unfolds: every team at once. | UI capture | **Sees every team.** |
| 12–14s | Finance flagged **Stalled**. | UI capture | **Finds who's stuck.** |
| 14–16s | Help appears inside an assistant window. | UI capture | **Sends the help.** |
| 16–18s | Value counts up. | UI capture | **Shows the return.** |
| 18–22s | Box closes. End card. | Runway + Edit | **Your Chief AI Officer. In a box.** · Transformation Engine by Mindstone · CTA |

**15s cut:** 0–2 → 3.5–5 → 6–10 → 10–16 (faster, 1.5s each) → end card.

**Watch-out:** "in a box" can read as "no humans needed". The product's principle is "nothing happens automatically", and every plan comes with a Transformation Partner. The verbs above (sees, finds, sends, shows) keep it as the system doing the Chief AI Officer's weekly work, not replacing people. Keep it that way in any edits.

---

## How each shot gets made

| Source | Used for | How |
|---|---|---|
| **UI capture** | Engine screens with readable text | Record the animated product moments in `3-assets/website/engine-page/index.html` (team lines, Finance "Stalled", value counting up, help in the assistant) at ad size with Playwright. Speed them up 1.5–2× in the edit for punch. |
| **New UI frames** | Usage chart rocketing, flat impact card, chat tab closing, old spreadsheet | Small HTML pages in the same design, recorded the same way. |
| **Runway B-roll** | Boardroom, tower, chair, box, hands, screens | Text-to-video or image-to-video. No text or logos in prompts. |
| **Edit** | Kinetic type, cuts on the beat, sound hits, end card | Runway's editor or CapCut. Inter Black for slams, white on navy `#0F172A`, purple `#8B5CF6` accent. |

Formats: **4:5** master for the LinkedIn feed, plus **9:16** and **16:9** cuts. Keep the action in the center.

## Runway prompts

Add to every prompt: *"cinematic, high contrast, deep navy shadows with violet accent light, shallow depth of field, photoreal, no text, no logos, no readable screens, no faces."*

**Script 1**
1. **Boardroom slide:** "A printed sheet with an upward line chart slides fast across a long dark boardroom table and stops, low angle, hard side light, tense."
2. **Tower:** "Night aerial of a glass office tower, every window lit by a glowing violet screen, fast drone push-in."

**Script 2**
3. **Cursor:** image-to-video from a text-free still. "Extreme close-up of a blinking cursor in a minimal chat input, warm light, quick focus pull."
4. **Screens explode:** "Rapid sequence of dozens of laptop screens in a dark open-plan office lighting up one after another, streaks of light, high energy."
5. **Copy-paste:** "Tight close-up of hands hitting copy and paste on a laptop keyboard, repetitive, cold blue afternoon light."

**Script 3**
6. **Empty chair:** "An empty leather executive chair slowly spinning in a dark glass corner office at night, city lights behind, blank nameplate on the desk, eerie stillness."
7. **Job specs:** "Sheets of paper blowing across an empty dark office floor in slow motion, moody light."
8. **Box lands:** "A heavy matte black cube drops onto a dark desk with a thud, dust lifts, thin violet light leaking from its seam, low angle, dramatic."
9. **Lid opens:** "The lid of a matte black cube lifts slowly, intense violet light floods upward and fills the frame, volumetric light, awe."
10. **Box closes (end):** "The matte black cube's lid closes, violet light fading to a thin line, camera pulls back, calm."

Generate 3–4 takes per prompt. Keep 1–2 seconds from the best. Use one reference still for color so all shots match.

## Claims check

| On screen | Status |
|---|---|
| Team progress by stage, which teams are moving ("Sees every team", "See who's stuck") | Built |
| Value = hours saved × your rate ("See what it's worth", "Shows the return") | Built |
| Works across ChatGPT, Copilot, Claude | Built |
| "Stalled" flag on a team | Partly a bet (bets 16–17). Fall back to the stage view if not live |
| Help inside the assistant mid-task ("Help them mid-task", "Sends the help") | Bet 19. The weekly personal tip is built; in-the-moment help needs a product check. Fallback text: "Sends the right help." |
| "Prove it made money" | Shown as value in hours × rate, not revenue. Don't add revenue figures |

## Before production
- Product check on the two bets above.
- Pick the CTA: free trial (engine page close) or book a demo.
- Log the test with `/experiment`: three scripts, same budget and audience. Judge on cost per engine-page visit and reading time on the page.
- The Runway connector needs authorizing in claude.ai connector settings before anything is generated from here.
