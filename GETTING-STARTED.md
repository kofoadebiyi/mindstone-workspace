# Doing the work in Claude Code instead of Cowork

## Where to run it
- **Browser or phone:** claude.ai/code. Start a session with `kofoadebiyi/mindstone-workspace` selected. It runs in the cloud, so it works with the laptop closed.
- **Mac:** the Claude desktop app, Code tab, pointed at a local clone of this repo. Use this when the work needs Chrome (Respondent, Gmail in the browser) or files on the laptop.

Every session on this repo reads `CLAUDE.md` first, so Claude already knows how you work, where things go and which systems you use. Your connectors (Granola, Notion, Slack, HubSpot, PostHog, Drive, Gmail and the Mindstone tools) work in both.

## Everyday commands
Type these in a session:
| Command | Use it for |
|---|---|
| `/debrief` | "Debrief my call with X": writes it into `1-research/` |
| `/experiment` | Log a test, or record its result and decision |
| `/positioning` | Update messaging, segments or a product file from new evidence |
| `/sort-inbox` | File everything in `_inbox/` |
| `/routines` | Check which scheduled tasks ran, failed or need the laptop |

Or just ask in plain words, as in Cowork. The shared Mindstone skills (landing pages, page review, website test analysis, story pitches and so on) work here too.

## Cowork habit → Claude Code
| In Cowork you… | Here you… |
|---|---|
| Kept context in a project's files | Keep it in this repo. Git keeps every version |
| Re-explained preferences each time | Edit `CLAUDE.md` once |
| Had automations tied to the laptop | Run most as cloud scheduled tasks (see `5-agents/routines/`) |
| Saved outputs in chat | Ask Claude to save them in the right folder and push |

## What still needs the laptop
Anything that drives Chrome: the Respondent checks, the survey participant lookups and the Respondent receipt downloads. See `5-agents/routines/README.md`.
