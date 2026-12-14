# Engine page: visual QC checklist

Run this before sharing any build. Check full-page screenshots of every direction at 1440 and 390. Look at the pictures, not just the build checks.

## Brand and realism
- Tool logos are the real marks (Claude, ChatGPT/OpenAI, Microsoft Copilot, Rebel). No drawn stand-ins.
- People show as photos of fictional faces, never initials (faces: SFHQ synthetic set, MIT).
- Demo numbers match across sections (Tarrowline: 7.0 → 3.4 days, $16,600 a month, 46 hours a week, 18 of 24).

## Page rhythm
- No two dark or saturated sections in a row. Current order: light features, light proof, dark How it works, white Who, tinted FAQ, dark close.
- Every section's CSS actually loads. build2 only loads a part's CSS if a .js file with the same name sits next to it.

## Cards and screens
- Each mock fills its card: no big empty band above or below it, no clipped chips, no truncated labels.
- Grids are even unless the layout is meant to be uneven.
- On a phone: no sideways scroll, nothing covers the hero CTA, and logos line up.

## Copy
- Every claim is LIVE in r38/answers.md, or is tagged Coming soon on its screen.

## End to end (added round 39: "when I say QC, I mean end to end")
QC is not done until each of these has been clicked or read in a real browser, at 1440 and 390, in every direction and layout.
- **Every button and link does something.** Register for a free trial (nav, hero, close, mobile bar), Book a walkthrough, How we handle your data, FAQ topic links. Nothing points at `#` or an anchor that isn't on the page.
- **Forms:** empty submit shows errors, a personal email is refused, a valid submit shows the confirmation, Esc and the close button work, focus returns to the button that opened it, and Tab stays inside the dialog.
- **Real brand marks only:** Claude, ChatGPT, Copilot and Rebel (the //m mark) logos, customer logos that are cleared. No drawn stand-ins, no letter tiles, no initials in place of faces.
- **No internal or demo labels:** no demo company names (Tarrowline), "Example" tags, cursor name flags, or captions that repeat the heading.
- **Claims match the product today:** anything on the roadmap is marked "coming soon" and nothing near it says it already runs. No real-time claims for weekly features.
- **FAQ:** answers checked against the fact pack, grouped, collapsed, with FAQPage structured data.
- **Console:** no errors on load or on any click.
