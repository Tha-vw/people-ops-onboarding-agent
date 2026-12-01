# Decision log

| # | Decision | Why | Trade-off |
|---|---|---|---|
| 1 | Build in n8n | Visual, widely used for AI workflows, integrates with HRIS APIs; skills transfer to other tools | Self-hosting adds setup work |
| 2 | AI drafts, a person approves every message | Onboarding messages reach real people; quality and trust matter more than speed | Adds a review step (a few minutes per hire) |
| 3 | Dates, tasks and recipients set by rules and code | These must be exactly right; language models are not reliable for this | Templates must be maintained |
| 4 | Structured output parser | Later steps need predictable fields, not free text | Occasional format errors need a retry |
| 5 | Validate data before the AI step | No model cost or risk for incomplete records | Extra branch to maintain |
| 6 | Process one hire per run (Filter + Limit) | Testing showed that a batch run sent one approval for many hires | Manual runs are one at a time; production design: one sub-workflow execution per hire |
| 7 | Status lifecycle (Needs fixing / Rejected / Onboarding started) | Re-runs must not pick up the same record twice | Corrections require clearing the status |
| 8 | Self-hosted n8n in Docker | Free, full control | Approval links only work on the host machine; production needs a hosted instance with HTTPS |
| 9 | Slack bot token instead of Slack OAuth | Simpler for a local instance | Token must be stored securely and rotated if exposed |
| 10 | Fictional company facts and test data | No real personal data in a public portfolio | Not validated against a real HRIS |
