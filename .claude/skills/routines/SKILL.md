---
name: routines
description: Health check of your scheduled tasks: what ran, what failed, what's paused and what needs the laptop. Use for 'are my automations running', 'check my scheduled tasks' or /routines.
---
# /routines

1. List the user's scheduled tasks (list_triggers; page through all of them).
2. For each task, note: enabled or not, last run status and time, next run, and whether it needs the laptop (it has a bound device, or a suspension reason like `device_absent`).
3. Reply scan-and-act:
   - **Needs you:** failed, abandoned or suspended tasks, each with the likely cause in a few words.
   - **Healthy:** count, and the next 3 runs.
   - **Changed:** for Kofo, anything that differs from the table in `5-agents/routines/README.md`.
4. For Kofo, offer to update that table if it's out of date. Don't change, enable, disable or fire any task without the user's OK.
