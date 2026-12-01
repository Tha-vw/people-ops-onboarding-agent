# Run it yourself

## 1. Start n8n locally (Docker)

```bash
docker run -it --rm --name n8n -p 5678:5678 \
  -e WEBHOOK_URL=http://localhost:5678/ \
  -e GENERIC_TIMEZONE=Europe/Stockholm \
  -v n8n_data:/home/node/.n8n \
  docker.n8n.io/n8nio/n8n
```

Open http://localhost:5678 and create a local owner account.

## 2. Prepare Google Sheets
Create a spreadsheet with the four tabs and columns in `docs/data-model.md`. Import `sample-data/task-templates.csv` into **Task Templates**. Optionally connect a Google Form to the **New Hires** tab.

## 3. Create credentials in n8n

| Service | Credential type | You need |
|---|---|---|
| Claude | Anthropic | API key from console.anthropic.com |
| Google Sheets | Google Sheets OAuth2 API (+ Google Sheets Trigger OAuth2 API) | OAuth client ID and secret from a Google Cloud project with Sheets, Drive and Gmail APIs enabled; redirect URI from n8n |
| Gmail | Gmail OAuth2 API | Same OAuth client |
| Slack | Slack API (access token) | Bot token (`xoxb-…`) with `chat:write`, `channels:read`, `groups:read`, `users:read`, `im:read`, `mpim:read`; invite the bot to each channel |

## 4. Import the workflow
In n8n: **Create workflow → ⋯ → Import from file →** `workflows/onboarding-agent.json`. Select your credentials in each node and re-select the spreadsheet, tabs and Slack channels.

## 5. Run
Fill the New Hires tab (or use `sample-data/test-hires.csv` with your own email addresses), then run **When clicking 'Execute workflow'**. Approve in Slack on the same machine (approval links point to localhost).
