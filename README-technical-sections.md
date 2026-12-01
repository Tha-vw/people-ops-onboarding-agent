<!-- Paste these sections into README.md, then delete this file. -->

![n8n](https://img.shields.io/badge/n8n-workflow-EA4B71) ![Claude](https://img.shields.io/badge/LLM-Claude-D97757) ![Google Sheets](https://img.shields.io/badge/data-Google%20Sheets-34A853) ![Slack](https://img.shields.io/badge/approval-Slack-4A154B) ![Docker](https://img.shields.io/badge/self--hosted-Docker-2496ED)

## Tech stack
| Layer | Tool |
|---|---|
| Orchestration | n8n Community Edition, self-hosted in Docker |
| Language model | Claude (Anthropic API), structured JSON output |
| Data | Google Sheets (stand-in for an HRIS) |
| Messaging | Gmail, Slack (human-in-the-loop approval) |

## Architecture
21 nodes, two entry points, one approval gate. See [docs/architecture.md](docs/architecture.md) for the flow diagram and design principles, and [docs/workflow-nodes.md](docs/workflow-nodes.md) for every node.

## Repository structure
```
├── README.md
├── CHANGELOG.md
├── workflows/        n8n workflow export (credentials not included)
├── prompts/          system prompt, user prompt, output schema
├── code/             JavaScript used in Code nodes
├── sample-data/      task templates and 16 fictional test hires
├── evaluation/       test cases and results
├── docs/             architecture, nodes, data model, setup, decisions, governance
└── images/           screenshots and videos
```
