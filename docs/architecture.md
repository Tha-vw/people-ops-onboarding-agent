# Architecture

The onboarding agent is one n8n workflow with two entry points. A language model (Claude) drafts text; deterministic steps validate data, calculate dates and choose recipients; a person approves every message before it is sent.

## Flow

```mermaid
flowchart LR
    M([Manual run]) --> GA[Get all hires<br/>Sheets: read]
    GA --> F{Not yet processed<br/>Status is empty}
    F -->|kept| L[Limit: 1 hire]
    T([New hire submitted<br/>Sheets trigger: row added]) --> C
    L --> C[Clean up data<br/>Edit Fields]
    C --> V{All info present?}
    V -->|false| NF[Update row: Needs fixing] --> FM[Slack: Flag missing info]
    V -->|true| D[Draft welcome pack<br/>LLM chain + Claude + structured output]
    D --> A[Slack: Ask for approval<br/>send and wait]
    A --> LOG[Log AI review<br/>Sheets: append]
    LOG --> AP{Approved?}
    AP -->|false| MR[Mark as rejected] --> TR[Slack: Tell People Ops]
    AP -->|true| E[Gmail: Send welcome email]
    E --> TT[Get task templates] --> B[Build task list<br/>Code] --> AT[Add tasks to tracker]
    AT --> TM[Slack: Tell the manager] --> MS[Mark as started]
```

## Components

| Layer | Tool | Role |
|---|---|---|
| Orchestration | n8n Community Edition (self-hosted in Docker) | Runs the workflow, stores credentials, logs executions |
| Language model | Claude via the Anthropic API | Drafts welcome email, 5-day plan, manager note, flags |
| Data store (lab stand-in for HRIS) | Google Sheets | New hires, task templates, task tracker, AI review log |
| Email | Gmail | Sends the approved welcome email |
| Human-in-the-loop | Slack | Approval request with Approve / Reject; alerts |

## Design principles

1. **AI drafts, a person decides.** The workflow pauses until a reviewer responds in Slack.
2. **Deterministic where it must be exact.** Dates, task lists, recipients and statuses are set by rules and code, never by the model.
3. **Structured model output.** A structured output parser forces the model to return a fixed JSON shape (see `prompts/output-schema.json`), so later steps never parse free text.
4. **One hire per run.** A Limit node processes one record at a time, so every approval maps to exactly one person.
5. **Idempotent status lifecycle.** Each processed row gets a status, so a re-run only picks up unprocessed rows (see `docs/data-model.md`).
6. **Data minimisation.** No ID numbers, salary, bank or health data enter the workflow.

## Error handling

| Situation | Behaviour |
|---|---|
| Missing or invalid data | Row marked `Needs fixing`; Slack alert; no model call |
| Reviewer rejects | Row marked `Rejected`; People Ops notified; nothing sent |
| Node failure (e.g. expired credential) | Execution fails visibly in n8n; recommended: error workflow posting to Slack |
| Prompt injection in recruiter notes | Notes passed as data with an explicit instruction to ignore embedded instructions; model raises a flag |
