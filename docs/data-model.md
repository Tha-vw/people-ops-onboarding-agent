# Data model

In the lab, Google Sheets stands in for the HRIS. Spreadsheet: `Onboarding Lab`.

## Tabs and columns

| Tab | Columns | Written by |
|---|---|---|
| New Hires | Full name, Preferred first name, Personal email, Start date (yyyy-mm-dd), Job title, Team, Office, Manager name, Manager email, Buddy name, Employment type, Notes, Status, Processed at | Google Form + workflow (Status) |
| Task Templates | Task, Owner role, Days from start, Applies to | People Ops (static) |
| Onboarding Tasks | Hire name, Task, Owner, Due date, Status, Created at | Workflow |
| AI Review Log | Hire name, Draft subject, Draft email, AI flags, Approved, Logged at | Workflow |

## Status lifecycle

```mermaid
stateDiagram-v2
    [*] --> Pending: row added (Status empty)
    Pending --> NeedsFixing: validation fails
    NeedsFixing --> Pending: data corrected, Status cleared
    Pending --> Rejected: reviewer rejects draft
    Pending --> OnboardingStarted: approved, email sent, tasks created
    OnboardingStarted --> [*]
    Rejected --> [*]
```

## Data minimisation
Not collected: personal identity number, salary, bank details, health data, performance data.
