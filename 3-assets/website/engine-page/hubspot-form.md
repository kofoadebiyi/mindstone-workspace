# HubSpot form for the Transformation Engine page

The page's "Register for a free trial" and "Book a walkthrough" forms post to HubSpot (portal 146597480) through the standard form-submission endpoint. They use one HubSpot form. Its GUID goes in one place: `R39_HS.form` in the page build (parts/zz_r39.js). **Status (14 Dec 2026):** created and published. Form ID `b2c3f171-cdff-4695-8517-b100b19b4223`, wired into `R39_HS.form`. All 13 fields are on it (5 visible and required, 8 hidden). Consent is off and no notification recipients are set yet.

The Claude HubSpot connector can read forms but can't create them, so this form needs to be made in HubSpot (Marketing → Forms → Create form → Embedded form). It takes about 3 minutes.

## Form to create
- **Name:** Transformation Engine page | Trial and walkthrough
- **Type:** Embedded form. Every field below must be on the form, or HubSpot rejects the submission. Hidden fields still count, so add them as hidden fields.

| Field (contact property) | Shown on page as | Required | Notes |
|---|---|---|---|
| firstname | First name | Yes | |
| lastname | Last name | Yes | |
| email | Work email | Yes | The page already refuses Gmail, Outlook and similar addresses |
| company | Company | Yes | |
| jobtitle | Job title | Yes | |
| numemployees | Company size | No (hidden) | Sent only for 100-500, 500-1000 or 1000+; "Under 100" has no single matching value |
| company_size | Company size | No (hidden) | Text: Under 100, 100-500, 500-1000 or 1000+ |
| form_source | (hidden) | No | e.g. "Engine page \| Free trial \| m1" or "Engine page \| Walkthrough \| c2": which form, direction and layout |
| utm_source, utm_medium, utm_campaign, utm_content, utm_term | (hidden) | No | Sent when they're in the page URL |

Optional: the "AI tools you use today" checkboxes need a new contact property, `ai_tools_in_use` (multiple checkboxes: Claude, ChatGPT, Microsoft 365 Copilot, Rebel, None yet). Add it to the form, then set `sendTools:true` in `R39_HS`.

## After creating it
1. Copy the form's GUID (in the form's embed code, `formId`).
2. Paste it into `R39_HS.form`, rebuild, and send one test submission with a test address.
3. Decide who follows up and how fast: set a workflow on `form_source` contains "Engine page" to notify the transformation partner team.
