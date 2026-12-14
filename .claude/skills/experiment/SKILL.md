---
name: experiment
description: Log a new website, ad or messaging test in 4-experiments/, or record its result and decision. Use for 'log this test', 'record the result of X' or /experiment.
---
# /experiment

## New test
Create `4-experiments/YYYY-MM-DD-short-name.md`:
```
# <Test name>
Status: Running · Started <date> · Owner: Kofo
## Hypothesis   (If we <change>, <audience> will <behaviour>, because <evidence link>.)
## Setup        (variants, audience, channel, dates, success metric, how much data we need)
## Result
## Decision
```
Ask for anything missing from the hypothesis or the success metric. Don't guess them.

## Record a result
1. Open the test file. For website tests, pull numbers from the Website Test Log (`metrics/t1`, `analysis/t1`; see `5-agents/systems.md`) or PostHog. Use buyers only.
2. Fill **Result** with numbers and their source. A winner needs about 30 leads per version and a 20%+ lead. Otherwise write "Too early" and why.
3. Fill **Decision**: what changes because of it, even if nothing.
4. If it changes positioning, name the `2-positioning/` file and the change, and ask before editing it.
5. Set Status to Done. Commit and push.
