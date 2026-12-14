---
name: debrief
description: Turn a meeting or call (Granola, Fireflies, Fathom or Claude Meetings) into a research file in 1-research/. Use for 'debrief my call with X', 'write up today's interview' or /debrief.
---
# /debrief

Turn one meeting into a research file in this repo.

1. **Find the meeting.** Use what Kofo named (person, company, date). Search Granola, Fireflies, Fathom and Claude Meetings. If more than one matches, ask which.
2. **Classify it.**
   - Buyer or AI-leader interview (including Messy Middle) → `1-research/interviews/`
   - Sales or delivery call → `1-research/calls/`
   - Internal meeting → don't file it; give Kofo the decisions and actions in chat.
3. **Read the transcript**, not just the summary. For a structured research-call debrief, load `anthropic-skills:research-call-debrief` and follow it, then save its output here.
4. **Write the file** as `YYYY-MM-DD-role-company.md` (calls: `YYYY-MM-DD-account-call-type.md`):
   ```
   # <Company>: <role>, <date>
   Source: <meeting link>
   ## Context        (who, why we spoke, stage)
   ## What they said (their own words; exact quotes only where verbatim)
   ## Themes         (3–5 bullets, each tagged roi / leaders / adoption / start / agents / risk / people / help / other)
   ## So what for us (positioning, page or test implications; label as inference)
   ```
   Buyer quotes must be exact from the transcript. Mindstone staff and notetaker bots are never buyers.
5. **Flag positioning impact.** If something contradicts or strengthens a file in `2-positioning/`, say which file and what would change. Don't edit it without asking.
6. Commit and push. Reply with the file path, the top 3 themes and any positioning flag.
