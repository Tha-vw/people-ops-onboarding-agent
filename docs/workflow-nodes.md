# Node reference

| # | Node | n8n node type | Purpose | Key settings |
|---|---|---|---|---|
| 1 | When clicking 'Execute workflow' | Manual Trigger | Process the next pending hire on demand | — |
| 2 | Get all hires | Google Sheets: Get rows | Read the New Hires tab | Sheet `New Hires` |
| 3 | Not yet processed | Filter | Keep rows without a status | `{{ $json.Status }}` is empty |
| 4 | Limit | Limit | One hire per execution | Max items: 1 |
| 5 | New hire submitted | Google Sheets Trigger | Start automatically on a new form row | Event: row added; poll every minute |
| 6 | Clean up data | Edit Fields (Set) | Normalise fields; compute days until start | e.g. `personalEmail` = trimmed, lower-case |
| 7 | All info present? | If | Validate required data | personal email, manager email not empty; `daysUntilStart >= 0` |
| 8 | Update row in sheet | Google Sheets: Update row | Mark invalid rows | Status = `Needs fixing` |
| 9 | Flag missing info | Slack: Send message | Alert People Ops | #people-ops-approvals |
| 10 | Draft welcome pack | Basic LLM Chain | Generate the welcome pack | System + user prompt (`prompts/`) |
| 10a | Anthropic Chat Model | Language model sub-node | Claude | Low temperature (0.3) |
| 10b | Structured Output Parser | Output parser sub-node | Enforce JSON shape | `prompts/output-schema.json` |
| 11 | Ask for approval | Slack: Send and wait for response | Human approval | Approve / Reject; time limit |
| 12 | Log AI review | Google Sheets: Append row | Audit trail of draft, flags and decision | Tab `AI Review Log` |
| 13 | Approved? | If | Route on the reviewer's decision | `data.approved` is true |
| 14 | Mark as rejected | Google Sheets: Update row | Close rejected records | Status = `Rejected` |
| 15 | Tell People Ops: rejected | Slack: Send message | Notify that nothing was sent | — |
| 16 | Send welcome email | Gmail: Send | Send approved email, cc manager | Text email; n8n attribution off |
| 17 | Get task templates | Google Sheets: Get rows | Read the standard checklist | Tab `Task Templates` |
| 18 | Build task list | Code (JavaScript) | Filter by office; resolve owners; calculate due dates | `code/build-task-list.js` |
| 19 | Add tasks to tracker | Google Sheets: Append rows | Write tasks | Tab `Onboarding Tasks`; map automatically |
| 20 | Tell the manager | Slack: Send message | Summary + first-week plan | Execute once |
| 21 | Mark as started | Google Sheets: Update row | Close the record | Status = `Onboarding started`; execute once |
