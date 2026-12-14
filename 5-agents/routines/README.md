# Kofo's scheduled tasks

Kofo's recurring automations, as of 2026-12-14. The full prompt for each one lives in the scheduled task itself. Ask Claude to show or change one by name. Run `/routines` for a health check.

**Runs on** says what each task needs. *Cloud* tasks run without Kofo's laptop. *Laptop* tasks need the Mac awake with Claude running, because they use Chrome (Respondent, Gmail in the browser).

| Task | When (London) | Runs on | What it does | Output |
|---|---|---|---|---|
| Daily sales call refresh | Daily 06:41 | Cloud | New Fireflies calls → Sales area and Buyer language tab | Buyer Research Hub |
| Homepage heatmap refresh | Daily 07:44 | Cloud | PostHog click data → heatmap line | Sully's Draft artifact |
| Website test log daily results | Daily 07:52 | Cloud | B vs C performance numbers | Website Test Log `metrics/t1` |
| Buyer survey daily check | Daily 08:38 | Laptop | Who to approve or reject on Respondent | Slack DM |
| Survey live sync | Every 2h, 07–21 | Laptop | Survey sheet → hub, QC, exec summary | Buyer Research Hub. **Off** (laptop was away) |
| mvpr Weekly Insight Pack | Mon 08:53 | Cloud | Picks transcripts for mvpr; waits for Kofo's yes | Slack DM, then Drive + email |
| SOT audit weekly | Tue 08:45 | Cloud | Read-only audit of the sales source of truth | Claude Docs doc + Slack DM |
| Website test analysis | Wed 11:23 | Cloud | Section-by-section analysis and suggestions before Thursday's meeting | Website Test Log + Slack DM |
| Client timeline weekly | Thu 08:54 | Cloud | Updates client timelines | Notion + Slack DM |
| Website freshness check | Mon/Wed/Fri 10:36 | Cloud | Fixes stale events and dead links; reports the rest | Replit (facts only) + Slack DM |
| Client story pitches weekly | Fri 10:41 | Cloud | Story pitches from client timelines | Notion + Slack DM |
| Weekly receipts | Fri 10:45 | Laptop | Receipts to finance, Respondent PDFs | Gmail + Drive + Slack DM. Last run was abandoned |
| Client case storybooks weekly | Fri 13:47 | Cloud | Builds storybooks for ready cases | Artifacts + Slack DM |
| Weekly status summary | Fri 15:40 | Cloud | Kofo's weekly status update | Message + email |

One-off reminders (Respondent boost follow-up, sales refresh check) are left out.

## Moving a task off the laptop
The three *Laptop* tasks only need Chrome for Respondent and Gmail-in-browser steps. To make them reliable:
- Keep the Mac awake with the Claude desktop app open at their run times, or
- Split each one: a cloud task does the Sheet and Gmail-connector parts, and the Chrome part runs only when Kofo asks.
