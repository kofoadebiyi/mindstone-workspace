---
name: sort-inbox
description: File everything in _inbox/ into the numbered folders, renaming to the repo's conventions. Use for 'tidy my inbox', 'sort the inbox' or /sort-inbox.
---
# /sort-inbox

1. List every file in `_inbox/` except README.md.
2. For each file, decide where it goes using the rules in `README.md`, and give it a name that follows the conventions (`YYYY-MM-DD-topic.md` for dated items).
3. Show Kofo the plan as a table: file → new path, plus any you'd delete (empty, duplicate or superseded). Wait for OK.
4. Move the files with `git mv`, delete the agreed ones, commit and push.
