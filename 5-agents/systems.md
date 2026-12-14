# Systems and where they live

Links and IDs Claude needs, all in one place. Update this file when something moves.

## Kofo's hubs (claude.ai artifacts)
| What | Link | Notes |
|---|---|---|
| Buyer Research Hub | https://claude.ai/artifact/KuXeWAfCGfXGU2smisHpWt | Files `sales/calls.json`, `sales/discovery.json`, `language/discovery.json`; database collection `survey`; docs `hub/survey_people`, `hub/survey_summary`, `hub/survey_live` |
| Website Test Log | https://claude.ai/artifact/TxygVWR8VGxjHwHfMTKhVe | Collections `analysis`, `metrics`, `tests`, `changes`, `suggestions` |
| Sully's Draft (heatmaps) | https://claude.ai/artifact/YUamECoyZx8CiYRJiQPSDk | Only the `var HM=` line in `index.html` is refreshed |

## Website
- Live site: https://mindstone.com. Homepage test t1 is B vs C (since 2026-11-06, `site_variant` b/c). The case-studies test t2 is finished: ungated won.
- Site code: Replit project "Mindstone.com", replId `065a9856-d629-4b6f-bd9e-6ba83c1b6c11`. Any change must be identical on B and C.
- Analytics: PostHog project `267052` (EU). Exclude learners and job seekers (clicked `app.mindstone.com` or `/careers`), distinct_id `01a07d02-07e2-7f6d-ac63-bb2e3be9dfb4`, and `@mindstone.com` people.
- Leads: HubSpot contacts with `engagements_last_meeting_booked_campaign` in `homepage_test_b`, `homepage_test_c`, `te_page_b`, `te_page_c`. Ignore last name "FormCheck GTM".

## Research
- Buyer survey responses: Google Sheet `102TNhFnzoBP7u3V9qhhzWy4lkZz3Vsj7dtyxx9tb_Vg`, tab "Responses".
- Respondent projects: US & Canada `6b0ed887f186c7d6a36a229d`, UK & Europe `6b0eda83f186c7d6a376a0cc`. Read-only; needs Kofo's Chrome.
- Sales calls: Fireflies, calls with Sully (alexs@mindstone.com) and Angus (angus@mindstone.com).

## Notion
- Sales Reference Framework (source of truth): https://app.notion.com/p/398fb26a868b81079125c160d49c126e
- Social Proof Library (client Timeline of Events pages), Story Pitches database, Case Studies database.

## Other
- mvpr shared Drive folder: https://drive.google.com/drive/folders/1zFMptaMJWkYM7NQRl16rCUaQR4GaJNLV (shared with mvpr; saving there counts as sharing).
- Respondent receipts Drive folder: `1fFOI31a90ZesvBJWyrFoIfVPbS4J1jlM`.
- Kofo on Slack: `U064N49HQE7` (DMs only).
