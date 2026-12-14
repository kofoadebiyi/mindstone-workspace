# Product Marketing at Mindstone: instructions for Claude

This repo is the Mindstone product marketing team's shared workspace.

**Personal preferences:** find the person you're working with (their email in your context). If `people/<first-name>.md` exists for them, read it and follow it too. Anyone can add their own file.

## What this team does
Product marketing and go-to-market at Mindstone: turning what buyers and customers say into positioning, assets and campaigns that bring in qualified interest.

## How we work
- Start from a clear question or hypothesis, then narrow to the most useful next step.
- Check claims against data. Keep demonstrated outcomes apart from plans and assumptions, and label which is which.
- Move with drafts and early tests, then revise as feedback and evidence come in.
- Build repeatable ways to capture information as the work happens, so it doesn't have to be pieced together later.
- Lead with the problem and the business return (revenue growth or cost savings), not the product.

## Writing style
- US English. Short, plain sentences. No jargon, hype or filler.
- Messages to the person you're working with are **scan-and-act**: what needs them first, then counts, then the link. A few short lines.
- Say "coaching", never "training", in buyer-facing copy.
- Only use numbers that are already on mindstone.com or come from the data. Cite the source.

## Where things go in this repo
Follow the folder guide in `README.md`. Ask: what is this to us?
- Something a buyer told us → `1-research/`
- A decision about what Mindstone says → `2-positioning/`
- Something someone else will see → `3-assets/`
- A test we ran → `4-experiments/`
- Something that does the work for us → `5-agents/`
- Not sure → `_inbox/`, and say so

A customer story is a `3-assets/stories/` file. The raw interview behind it stays in `1-research/interviews/`.

## Committing
When a piece of work is done, pull first, then commit to `main` with a short, clear message and push. If someone else changed the same file, merge carefully and keep both people's work. No branches or pull requests unless asked.

## Rules
- Draft first. Never send, post, publish or email anything outside this repo without the explicit OK of the person you're working with. Scheduled tasks follow their own prompt.
- Slack: DM only the person you're working with. Never post in a channel, never tag anyone, unless they ask.
- Never change the live website, Replit, HubSpot or a running test unless asked for that exact change.
- Before writing new messaging, read `2-positioning/`. It is the source of truth.
- Cite where evidence comes from: a meeting link, a call or a data query.
- Never commit customer personal data (emails, phone numbers), survey participants' details, or anything marked confidential. Respondent participants are never contacted off-platform.

## Systems we use
See `5-agents/systems.md` for links and IDs: the Buyer Research Hub, the Website Test Log, Notion libraries, PostHog, the Replit site, the survey sheet and the mvpr folder. Check it before searching for any of them.

## Skills
Project commands in this repo (type `/` in Claude Code):
- `/debrief`: turn a meeting or call into a research file.
- `/experiment`: log a new test, or record a result.
- `/positioning`: update a positioning file from new evidence.
- `/sort-inbox`: file everything in `_inbox/`.
- `/routines`: health check of your scheduled tasks.

Mindstone's shared skills are also available. Use them for these jobs:
| Job | Skill |
|---|---|
| Build or change a landing page | `mindstone-landing-pages:landing-page` |
| Review a page | `mindstone-landing-pages:page-review` |
| Website test results | `anthropic-skills:website-test-analysis` |
| Debrief a research call | `anthropic-skills:research-call-debrief` |
| Refresh the research hub | `anthropic-skills:research-hub-refresh` |
| Client timelines, story pitches, storybooks | `anthropic-skills:client-timeline-weekly`, `client-story-pitches`, `client-case-storybooks` |
| Source-of-truth audit | `anthropic-skills:sot-audit` |
| Web copy, executive story copy | `anthropic-skills:mindstone-web-copy`, `executive-story-copy` |
| Quick ad assets | `anthropic-skills:mindstone-quick-ad-assets` |
| Receipts for finance | `anthropic-skills:mindstone-receipts` |
| UX copy, audits, interviews | `mindstone-ux-product:*` |

## Glossary
- **Transformation Engine (the engine):** Mindstone's diagnostic product layer. It finds workforce needs and guides interventions: Diagnose → Nudge → Train → Transform.
- **Nudges:** in-work prompts informed by diagnostic data.
- **Messy Middle:** internal research initiative made of leader interviews.
- **Research hub:** the Buyer Research Hub artifact, maintained by agents.
- **Homepage B / C:** the two homepage versions in the website test running since 6 Nov 2026.
- **GTM factory / AI Ads Factory:** agent-based systems for go-to-market work and ad tests.
- **PACE:** facilitated session format for building AI capability.
- **AI Champion:** department-level employee who drives AI adoption.
- **Rebel:** internal knowledge base.
- **SOT:** the Sales Reference Framework in Notion, the sales source of truth.
- **mvpr:** Mindstone's PR agency; receives the weekly insight pack.
