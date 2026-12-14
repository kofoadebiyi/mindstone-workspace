# Transformation Engine page: AI search (AEO / GEO) audit

Page: `3-assets/website/engine-page/index.html` (review board build, 14 Dec 2026).
Competitor: Section HQ, https://www.sectionai.com/section-hq (raw HTML fetched 14 Dec 2026 with a GPTBot user agent).
Method: raw HTML read; Playwright (Chromium) with JS on and off at 1440px; Section HQ HTML loaded with JS off and all network blocked.
mindstone.com was **not reachable** from this session (proxy 403 on www.mindstone.com, mindstone.com, transformation.mindstone.com). I could not check mindstone.com/llms.txt, robots.txt or the live site. Check them by hand.

Placeholders: `{{PAGE_URL}}` (the final live URL) and `{{LOGO_URL}}` are not known. Nothing below invents a fact; every product statement is copied from the page's own rendered text (`snap/m1.txt` etc.).

---

## 1. Scorecard

| Check | Engine page (now) | Section HQ | Score |
|---|---|---|---|
| Copy in initial HTML | **No.** Body is 2 empty containers; all page copy is built by 3 inline scripts (\~316 KB of JS) | Yes, Webflow server-rendered | 0/5 |
| Words a non-JS crawler sees | **53**, all review-board chrome ("Engine test: page draft…Direction / Design"). **0 product words** | **960** visible words, JS off | 0/5 |
| Words with JS on | 689 in the page (760 incl. board chrome), default view `#m-b` | n/a | – |
| `<title>` | "Engine test: page draft" | "AI Adoption & Enablement Platform for Enterprise \| Section HQ" | 0/5 |
| Meta description | None | Yes, category + benefits | 0/5 |
| Canonical | None | None | 0/5 |
| Open Graph / Twitter | None | Full set (title, description, image, card) | 0/5 |
| `lang` | `en` ✓ (consider `en-US`) | `en` | 4/5 |
| Heading hierarchy | H1 is the board title "Engine test: page draft". Product headline is an **H2**. 5 feature H3s are **duplicated** (hidden mobile copy). Otherwise H2 → H3 in order | Messy: 3 H1s, split headings ("Built for / enterprise-grade / security") | 1/5 |
| Image alt | 4 logos, alt = slugs `qima`, `epignosis`, `memrise`, `risk-ledger`. No other images (product views are HTML, good) | 74 imgs, 43 without alt | 3/5 |
| Links / CTA | **0 `<a>` links** in the default view. "Register for a free trial" is a `<span>` | Real links | 0/5 |
| JSON-LD | None | 1 block: `SoftwareApplication` with description + featureList + provider | 0/5 |
| Definitional sentence ("X is a … for …") | None near the top. Eyebrow "Transformation Engine by Mindstone" + headline only. The word "platform" or any category noun appears **0 times** in all 4 directions | Yes: "The command center for Heads of AI…", schema description | 1/5 |
| FAQ in text | Strong: 6 real Q&As (ROI, data access, trial, privacy, tools, build vs buy). But JS-only | FAQ heading present, answers are **lorem ipsum** | 3/5 content, 0/5 crawlable |
| Specific facts | Strong: tools (Claude Cowork, ChatGPT Work and Codex, Microsoft 365 Copilot, Rebel), Entra app, collector in your cloud, encryption key, who sees what, 10,000+ coached, Epignosis results | Integrations, personas, security | 4/5 content |
| Demo data risk | Product views show "$16,600 back each month", "3.4 days from 7.0", "Priya Shah". The "demo" label only shows with "Show notes" on. **An LLM can quote these as a customer result** | n/a | 1/5 |
| Comparison / alternatives content | None | None on page | 0/5 |
| llms.txt | Unknown (mindstone.com blocked here) | 404 | ?/5 |
| Variant risk | 4 directions × 2 designs × 3 heroes on **one URL**, switched by `#hash`. Hash is ignored by crawlers. Non-JS bots see nothing; Google sees only the default (Measurement, design B, hero B) | n/a | 0/5 |

**Overall: the content is good, the delivery is invisible.** Today, ChatGPT search, Perplexity and Claude (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot do not run JS) would read a 53-word page titled "Engine test: page draft" with no product in it. Section HQ ships about 960 crawlable words, a category title and a SoftwareApplication entity. Its FAQ is placeholder text, which is an opening: our FAQ answers the questions buyers ask, if crawlers can read it.

### What a non-JS crawler sees today (exact)
```
Engine test: page draft
The full page under the locked hero, told as one story through one demo company. Direction swaps the message for the test angle; Design swaps B (Mindstone brand) and C (navy and ivory). Product views use the fictional Tarrowline demo company.
Direction
Design
B · Mindstone brand
C · Navy & ivory
```
Headings: one H1, "Engine test: page draft". Images: 0. Links: 0. JSON-LD: 0.

### Query fit (would an LLM cite this page?)
| Query | Today | After fixes | Why |
|---|---|---|---|
| how to measure AI adoption ROI | No | Likely, Measurement direction | FAQ "How do you prove ROI?" answers it directly (baseline, time saved, AI spend, goals). Needs to be crawlable, and the title/H1 should carry "AI adoption" and "ROI". |
| tools to track Copilot and ChatGPT usage across employees | No | Possible | Facts exist (tools list, who sees usage by name, Entra app). Page never says "track usage across employees" as one plain sentence; the definition paragraph below fixes that. |
| Section HQ alternatives | No | Unlikely from this page alone | No comparison content and no category term. Needs a separate comparison page (Fix 8). |
| AI transformation platform for Heads of AI | No | Weak | "Heads of AI" and "platform" are never on the page. Owner direction says "You own AI results". A positioning decision is needed on the category noun and the buyer title (Fix 3). |

---

## 2. Prioritized fixes

### Fix 1 (P0). Server-render the page copy into the HTML
The whole page is built in the browser from JS template strings. For the live build, every heading, paragraph, FAQ question and FAQ answer must be in the HTML response. Options, in order of preference:
1. Ship static HTML (export the rendered DOM of the chosen direction, then strip the board chrome and the switcher scripts). Keep JS only for motion, the tour and accordions.
2. If the site is Replit/React or similar: SSR or static prerender (e.g. `vite-plugin-ssr`/Next.js `getStaticProps`, or Prerender.io) for this route.
3. Accordions: keep all FAQ answers in the DOM (use `<details><summary>` or `hidden` toggled by JS), never inject answers on click.

Test: `curl -s {{PAGE_URL}} | sed 's/<[^>]*>/ /g' | wc -w` should be roughly 650+ words, and the Playwright JS-off word count should match the JS-on count within about 10%.

### Fix 2 (P0). One direction per URL, with a canonical; remove the review board
- Remove the board chrome: the H1 "Engine test: page draft", the intro paragraph, the Direction/Design/Hero switchers and the `#m-b` hash logic.
- The canonical URL serves **one** direction, server-rendered (pick the control, e.g. Measurement M-B).
- For the test, either:
  - **Separate URLs** per direction (e.g. `/transformation-engine?v=i` or `/transformation-engine/i`), each with `<link rel="canonical" href="{{PAGE_URL}}">` and `<meta name="robots" content="noindex, follow">` on the non-control variants; traffic split by a server-side or edge redirect using **302** (not 301); or
  - **Server-side split on one URL** (same HTML structure, different copy), canonical to itself. Show Googlebot the same split as users (no cloaking). Keep the test only as long as needed.
- Never rely on `#hash` to set the version: crawlers drop the fragment.
- Keep the same FAQ, facts and definition paragraph in every variant, so whichever one a bot sees still answers the core queries.

### Fix 3 (P0). Add a plain product definition in the first screen of text
Put this paragraph directly under the hero (or as the first paragraph of the next section). It is the sentence LLMs will quote for "what is the Transformation Engine". 57 words, every claim taken from the page:

> The Transformation Engine by Mindstone is an AI adoption and ROI platform for the leaders who own AI results. It measures how each team uses Claude, ChatGPT, Microsoft 365 Copilot and Rebel, ties that use to goals leadership already reports, and nudges people in the flow of work. A Mindstone transformation partner sets it up with you.

```html
<p class="def">The Transformation Engine by Mindstone is an AI adoption and ROI platform for the leaders who own AI results. It measures how each team uses Claude, ChatGPT, Microsoft 365 Copilot and Rebel, ties that use to goals leadership already reports, and nudges people in the flow of work. A Mindstone transformation partner sets it up with you.</p>
```
Notes:
- "AI adoption and ROI platform" is a **category choice, not a page fact**. Section uses "AI adoption & enablement platform". Confirm the noun in `2-positioning/products/` before shipping.
- "ties that use to goals" mirrors the FAQ ("tracks each team's AI use … and progress on those goals"). The README says linking *actions* to an objective is roadmap; check the positioning register that goal tracking itself is shipped.
- If "Heads of AI" is a real buyer title in `2-positioning/segments/`, name it once in text (e.g. in "Who it's for"). Today the page never says it.

### Fix 4 (P0). Real head tags
Replace `<title>Engine test: page draft</title>` with (Measurement version shown; swap title/description per direction URL):
```html
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Measure AI Adoption and ROI | Mindstone Transformation Engine</title>
<meta name="description" content="Mindstone's Transformation Engine tracks how your teams use Claude, ChatGPT, Microsoft 365 Copilot and Rebel, and measures AI's impact against goals you already report.">
<link rel="canonical" href="{{PAGE_URL}}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">

<meta property="og:type" content="website">
<meta property="og:site_name" content="Mindstone">
<meta property="og:url" content="{{PAGE_URL}}">
<meta property="og:title" content="Go beyond AI usage. Measure the business impact.">
<meta property="og:description" content="The Transformation Engine by Mindstone measures how each team uses AI and ties it to the goals you already report. Set up with a Mindstone transformation partner.">
<meta property="og:image" content="{{OG_IMAGE_URL_1200x630}}">
<meta property="og:image:alt" content="Transformation Engine by Mindstone">
<meta property="og:locale" content="en_US">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Go beyond AI usage. Measure the business impact.">
<meta name="twitter:description" content="The Transformation Engine by Mindstone measures how each team uses AI and ties it to the goals you already report.">
<meta name="twitter:image" content="{{OG_IMAGE_URL_1200x630}}">
```
Other directions' titles (hero copy, unchanged):
- Intervention: `The System for Driving AI Change and ROI | Mindstone Transformation Engine`
- Chief AI Officer: `Your Chief AI Officer in a Box | Mindstone Transformation Engine`
- Owner: `Find Which Teams Need What to Make AI Pay Off | Mindstone`

Non-control variants also get `<meta name="robots" content="noindex, follow">` and the canonical pointing at the control.

### Fix 5 (P1). JSON-LD: Organization, SoftwareApplication, FAQPage, BreadcrumbList
Add one `<script type="application/ld+json">` in the `<head>` of the server HTML. All facts are from the page; placeholders in `{{ }}`. No offers/price (pricing is off-limits), no ratings, no certifications.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.mindstone.com/#organization",
      "name": "Mindstone",
      "url": "https://www.mindstone.com/",
      "logo": "{{LOGO_URL}}",
      "sameAs": ["{{LinkedIn company URL}}", "{{YouTube: https://www.youtube.com/@mindstoneapp if confirmed}}"]
    },
    {
      "@type": "SoftwareApplication",
      "@id": "{{PAGE_URL}}#product",
      "name": "Transformation Engine",
      "alternateName": "Mindstone Transformation Engine",
      "url": "{{PAGE_URL}}",
      "applicationCategory": "BusinessApplication",
      "description": "The Transformation Engine by Mindstone measures how each team uses Claude, ChatGPT, Microsoft 365 Copilot and Rebel, ties that use to goals leadership already reports, and nudges people in the flow of work. A Mindstone transformation partner sets it up with you.",
      "brand": { "@id": "https://www.mindstone.com/#organization" },
      "provider": { "@id": "https://www.mindstone.com/#organization" },
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Leaders who own AI results, AI Champions and employees"
      },
      "featureList": [
        "Track AI adoption, fluency and impact by team",
        "Chart the shift from manual to AI workflows",
        "Real-time contextual guidance inside the AI tools people already use",
        "Surface technical, cultural and personal bottlenecks so leaders know when to step in",
        "Measure value created against AI spend, from an agreed baseline",
        "Works with Claude (Claude Cowork), ChatGPT (ChatGPT Work and Codex), Microsoft 365 Copilot and Rebel",
        "Microsoft 365 Copilot connects through your own Microsoft Entra app, with nothing installed on people's computers",
        "Prompts and replies stay in your own cloud, encrypted with a key Mindstone never receives",
        "Set up with a named Mindstone transformation partner"
      ]
    },
    {
      "@type": "WebPage",
      "@id": "{{PAGE_URL}}#webpage",
      "url": "{{PAGE_URL}}",
      "name": "Measure AI Adoption and ROI | Mindstone Transformation Engine",
      "inLanguage": "en-US",
      "about": { "@id": "{{PAGE_URL}}#product" },
      "publisher": { "@id": "https://www.mindstone.com/#organization" },
      "breadcrumb": { "@id": "{{PAGE_URL}}#breadcrumb" }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "{{PAGE_URL}}#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Mindstone", "item": "https://www.mindstone.com/" },
        { "@type": "ListItem", "position": 2, "name": "Transformation Engine", "item": "{{PAGE_URL}}" }
      ]
    }
  ]
}
</script>
```
Fill `sameAs` only with profiles the team confirms. If the page sits under a parent like /products, add that as position 2.

FAQPage (Measurement direction, answers copied verbatim from the rendered page; regenerate per direction because the ROI, trial and last answers differ, and Chief AI Officer swaps the last question):
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "{{PAGE_URL}}#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do you prove ROI?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A Mindstone transformation partner maps your baseline against goals you already report. The Engine then tracks each team’s AI use, estimated time saved and AI spend, and progress on those goals. You see value created set against what AI costs, measured from a real starting point."
      }
    },
    {
      "@type": "Question",
      "name": "Who in our company sees individual data?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Leaders see everyone’s AI usage by name. AI Champions see only their own teams. Admins manage the directory but don’t see per-person usage. Only the person sees their own learning tips."
      }
    },
    {
      "@type": "Question",
      "name": "What happens when we start a free trial?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You fill in a short form. A named Mindstone transformation partner then sets it up with you: a stakeholder kickoff, choosing AI Champions, onboarding sessions, Engine setup and baseline mapping. Your admins connect your AI tools. The partner then helps read the signals and prepare leadership reviews, until you run it yourselves."
      }
    },
    {
      "@type": "Question",
      "name": "Can Mindstone read our people’s conversations?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Prompts and replies are stored by the collector, software that runs in your own cloud. You hold its keys and storage, and conversations are encrypted with a key Mindstone never receives. Mindstone sees usage figures: activity, cost, estimated time saved, and the names of tools and skills used. The one exception is success stories, which share filtered text and can be turned off."
      }
    },
    {
      "@type": "Question",
      "name": "Which AI tools does it work with?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Claude (Claude Cowork), ChatGPT (ChatGPT Work and Codex), Microsoft 365 Copilot, and Rebel, Mindstone’s own AI workspace. Your admins connect each one. Copilot connects through your own Microsoft Entra app, with nothing installed on people’s computers."
      }
    },
    {
      "@type": "Question",
      "name": "Why not build it in-house?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You could count usage. Proving ROI also needs a baseline, a collector that keeps conversations in your environment, and a model of what real progress looks like. The Engine brings all three, built on what Mindstone learned coaching 10,000+ professionals, plus a partner to set it up."
      }
    }
  ]
}
</script>
```
Note: Google shows FAQ rich results only for a few authority sites now, but FAQPage markup is still read by Bing/Copilot and by LLM pipelines, and it costs nothing. The visible FAQ text must match the markup exactly.

### Fix 6 (P1). Label demo data in text, so it can't be quoted as a result
The product views print "$16,600 back each month", "Month-end close 3.4 days from 7.0", "Priya Shah · Finance Champion" with no visible demo label (the label only shows with "Show notes"). An LLM reading the text can say "Mindstone customers cut close from 7 to 3.4 days".
```html
<figure class="demo">
  <!-- product view markup -->
  <figcaption>Example view with a fictional company (Tarrowline). Figures are illustrative, not customer results.</figcaption>
</figure>
```
Keep the real proof (Epignosis 79% / 50+ / 7, 10,000+ coached) in plain text with its source line, as it is now.

### Fix 7 (P1). Fix headings, links and alt text
- One H1 = the hero headline. Change the hero `<h2>` in `frame()` to `<h1>`; drop the board H1. Keep sections H2 and FAQ questions H3 (already in order).
- Render the 5 feature cards **once** (one responsive layout), not a hidden duplicate set of H3s.
- Make CTAs real links: `<a class="btn" href="{{TRIAL_FORM_URL}}">Register for a free trial</a>` (nav, hero, end). Today there are 0 links on the page.
- Logo alts: `alt="QIMA"`, `alt="Epignosis"`, `alt="Memrise"`, `alt="Risk Ledger"` (currently the file slugs). Example in the `BAND` template:
  ```js
  const NAMES={qima:'QIMA',epignosis:'Epignosis',memrise:'Memrise','risk-ledger':'Risk Ledger'};
  ... alt="${NAMES[f]}" ...
  ```
- Wrap the "//mindstone" wordmark in `<a href="https://www.mindstone.com/" aria-label="Mindstone home">`.
- Add a link to the privacy page where data handling is discussed (the Intervention build already has "Read exactly what goes where" → transformation.mindstone.com/privacy; put it in every direction's privacy FAQ answer).

### Fix 8 (P2). Answerable content for "alternatives" and "Heads of AI" queries, plus llms.txt
- **Comparison page.** A separate page, e.g. "Transformation Engine vs Section HQ" or "AI adoption measurement tools compared", with a table on facts we can source: tools connected, where prompts are stored, who sees individual data, human partner included, how ROI is measured. Use only Section's own public claims, cite their page, and get positioning sign-off. This is the only realistic route to "Section HQ alternatives".
- **A short "What the Engine tracks" list in text** (adoption, maturity stages, time saved, AI spend, goal progress) so "tools to track Copilot and ChatGPT usage across employees" has a literal match. Use only items marked shipped in the positioning register.
- **llms.txt.** I could not fetch mindstone.com/llms.txt (blocked here). If it doesn't exist, add one at the site root; if it does, add this entry:
  ```markdown
  # Mindstone
  > Mindstone helps companies build AI capability through coaching, AI Champion programs and the Transformation Engine.

  ## Products
  - [Transformation Engine]({{PAGE_URL}}): measures how each team uses Claude, ChatGPT, Microsoft 365 Copilot and Rebel, ties that use to goals leadership already reports, and nudges people in the flow of work. Set up with a Mindstone transformation partner.
  - [Privacy: what data goes where](https://transformation.mindstone.com/privacy)
  ```
  (Check the first line against the positioning files before publishing.)

---

## 3. What the dev team must do at go-live

1. **Render on the server.** The response HTML for the live URL contains all copy, FAQ answers included. No copy built from JS template strings at runtime. Motion, tour and accordion JS is fine on top.
2. **Strip the review board.** No "Engine test: page draft" H1, no switchers, no hash state, no "Show notes" layer, no `window.LOGOSRC` base64 bundle if real image files are available (use `/img/*.svg` with width/height).
3. **One version per URL.** Control at the canonical URL. Variants at their own URLs with canonical → control and `noindex, follow`, or a server-side split on one URL. 302 redirects for the split. Remove variants and redirects when the test ends.
4. **Head and schema.** Ship Fix 4 tags and the Fix 5 JSON-LD, with real `{{PAGE_URL}}`, `{{LOGO_URL}}`, `{{OG_IMAGE_URL}}`, trial-form URL. Validate at validator.schema.org and Google's Rich Results Test.
5. **Robots.** Check mindstone.com/robots.txt allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended and Bingbot for this path (unless the company has a policy against it). Add the page to sitemap.xml with `lastmod`.
6. **Verify like a bot.**
   - `curl -A "GPTBot" -s {{PAGE_URL}} | grep -c "Transformation Engine"` returns > 0.
   - Playwright with `javaScriptEnabled:false`: word count ≈ JS-on count; exactly one H1; FAQ answers present.
   - Google Search Console URL Inspection → "View crawled page" shows the copy.
7. **Keep demo labels on** in production (Fix 6).
8. **After launch:** ask ChatGPT search, Perplexity and Copilot the four test queries monthly and log whether the page is cited (`4-experiments/`).

---

## Appendix: measurements
- Engine page raw HTML: 552,476 bytes; `<style>` ≈ 235 KB; 3 inline scripts ≈ 32 KB, 95 KB, 189 KB (logo base64 + templates + app). Body markup without scripts: 603 bytes.
- Playwright, 1440px: JS off → 53 words, 1 heading, 0 images, 0 links. JS on → 689 words in `.page` (760 body), default state `#m-b`, 24 headings (incl. 5 hidden duplicate H3s), 4 logo images, 0 links.
- Default state from the code: `dir='m', des='b'`, `HEROPICK={m:1,i:1,c:0,o:0}` → Google's renderer would see Measurement, design B, hero "Go beyond AI usage. Measure the business impact."
- Term counts across rendered directions (m/i/c/o): "platform" 0/0/0/0; "Heads of AI" 0; "ROI" 4/3/1/1; "adoption" 2/1/1/1; "Copilot" 4 each.
- Section HQ: title "AI Adoption & Enablement Platform for Enterprise | Section HQ"; meta description, OG and Twitter tags present; no canonical; 1 JSON-LD block (SoftwareApplication); 960 visible words with JS off; 3 H1s; FAQ answers are lorem ipsum; 43 of 74 images lack alt; /llms.txt returns 404.
- Scripts used: `r38/aeo_measure.js`, `r38/aeo_sec.js`; raw downloads in `r38/aeo_dl/`.
