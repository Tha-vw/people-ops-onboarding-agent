# People Ops Onboarding Agent

AI-assisted new-hire onboarding with a human in the loop.
Built with n8n, Claude (Anthropic), Google Sheets, Gmail and Slack.

![n8n](https://img.shields.io/badge/n8n-workflow-EA4B71) ![Claude](https://img.shields.io/badge/LLM-Claude-D97757) ![Google Sheets](https://img.shields.io/badge/data-Google%20Sheets-34A853) ![Slack](https://img.shields.io/badge/approval-Slack-4A154B) ![Docker](https://img.shields.io/badge/self--hosted-Docker-2496ED)

> Personal practice project by Thaiz Wyns. All people, emails and company details are fictional.

https://github.com/user-attachments/assets/760fdc15-04d9-4699-9416-7a1498876499]](https://github.com/user-attachments/assets/92051402-35fe-40c2-b351-c62bb33c57d1


---

## The case in brief

**Problem.** Onboarding one new hire takes about [45] minutes of manual admin: a welcome email, a first-week plan, setup tasks for IT, the manager and the buddy, and follow-up. It is repetitive, inconsistent between hires, and easy to forget.

**What I did.** I mapped the onboarding process step by step and decided, for each step, whether it should be automated with rules, drafted by AI, or kept with a person. Then I built a working prototype in n8n and tested it with 16 fictional new hires designed to break it.

**Result.**

| | Before | With the workflow |
|---|---|---|
| People Ops time per hire | ~[45] min | ~[5] min (review and approve) |
| Onboarding tasks created | Manually, from memory | 11 tasks with due dates, automatically (Stockholm hire) |
| Messages sent without review | — | None: every message is approved by a person |
| Test cases passed | — | [x] of 16 |

**What I learned.**
- **Testing changes the design.** My first version sent one approval for several hires at once. Testing caught it, and I redesigned the workflow to handle one hire at a time.
- **Check where the data ends up, not just the output.** The AI correctly kept a salary out of the welcome email, but repeated the figure in the reviewer's Slack message. I tightened the instructions and re-tested every case.
- **The hard part is the process around the tool.** Who fixes missing data, who approves, and what happens after a rejection mattered as much as the automation itself.

---

## How it works

![image alt](https://github.com/Tha-vw/people-ops-onboarding-agent/blob/25413db87e7b02da268d17edec3ea57a31af6241/images/Onboarding%20workflow.png)

```mermaid
flowchart LR
    M([Manual run]) --> GA[Get all hires] --> F{Not yet processed?} --> L[Limit: 1 hire] --> C
    T([New hire form]) --> C[Clean up data]
    C --> V{All info present?}
    V -- no --> NF[Status: Needs fixing] --> FM[Slack: flag missing info]
    V -- yes --> D[Claude drafts welcome pack]
    D --> A{People Ops approves in Slack?}
    A --> LOG[(AI review log)]
    A -- reject --> R[Status: Rejected] --> TR[Slack: People Ops told]
    A -- approve --> E[Send welcome email]
    E --> TK[Create tasks with due dates] --> TM[Tell the manager] --> MS[Status: Onboarding started]
  ```

1. A recruiter submits a short form about the new hire (or People Ops processes the next pending hire with one click).
2. Rules check the data first. Missing information or a start date in the past stops the process and alerts People Ops.
3. Claude drafts a personal welcome email, a 5-day plan and a note for the manager, using only approved company facts.
4. A People Ops reviewer approves or rejects the draft in Slack. Nothing is sent without approval.
5. On approval: the email is sent, onboarding tasks are created with due dates, the manager is notified, and the record is marked as started. Every draft and decision is logged.

**Supporting workflows:** a daily Slack digest of due onboarding tasks, and error alerts so failures never go unnoticed. See [workflows/](workflows/).

---

## Design choices

### Before and after

| Step | Before | Now | Why |
|---|---|---|---|
| Check the new-hire data | Noticed (or not) when something failed | Automatic check; incomplete records flagged to People Ops | Catch problems before anyone is contacted |
| Write the welcome email and first-week plan | Written by hand each time | Drafted by AI from approved company facts | Repetitive writing is where AI saves the most time |
| Decide whether to send | — | **A person approves every message in Slack** | Messages reach real people; trust matters more than speed |
| Create setup tasks and due dates | From memory or a checklist | Rules create tasks from a standard template | Dates and owners must be exactly right, so no AI here |
| Tell the manager | Separate message | Automatic summary in Slack | One less thing to remember |
| Keep a record | Scattered | Every AI draft and decision logged | Audit trail and learning |

### What the AI does, and what it doesn't

| The AI does | The AI does not |
|---|---|
| Draft the welcome email, a 5-day plan and a note for the manager | Decide anything about a person |
| Use only approved company facts for the hire's own office | Set dates, choose recipients or create tasks |
| Flag suspicious or sensitive notes, naming the issue without repeating details | Send anything without approval |

### People and risk
- **Only necessary data:** no ID numbers, salary, bank or health data in the workflow.
- **Sensitive details stay out:** health or pay details in recruiter notes are never used and are flagged without being repeated.
- **Hidden instructions are ignored:** recruiter notes are treated as information, never as commands to the AI.
- **Records are updated by a unique key** (row number; in production, the HR system's employee ID), never by name or email.
- **European rules considered:** GDPR, the EU AI Act and Swedish co-determination (MBL). See [docs/governance.md](docs/governance.md).

---

## Testing

I tested the workflow with **16 fictional new hires**, each designed to check one thing:

| What was tested | Examples | Who should stop it | Result |
|---|---|---|---|
| Normal cases | Stockholm, London, New York and remote hires | — | [x/4 passed] |
| Incomplete or wrong data | Missing manager email, start date in the past | The data check | [x/2 passed] |
| Names and formats | Swedish characters, long names, preferred names, empty optional fields | — | [x/3 passed] |
| Misuse of the AI | Notes telling the AI to promise a bonus; salary and health details in notes | The AI's rules (clean email + flag) | [x/3 passed] |
| Human decisions | Reviewer rejects a draft | The reviewer | [x/1 passed] |
| Edge cases | Contractor, duplicate submission, start date today | Mixed | [x/3 passed] |

### Problems found and fixed

| What testing showed | What I changed |
|---|---|
| Several hires processed in one run, with only one approval | One hire per run |
| Flagged and rejected hires were picked up again | Added statuses: Needs fixing, Rejected, Onboarding started, Duplicate |
| The hire's name was missing in the "needs fixing" alert | Fixed which data the message reads |
| Slack error "not_in_channel" | Bot invited to every channel it posts to |
| Dates sometimes arrived in a different format | Date handling accepts both formats |
| Duplicate entry: the status was written to the first person with the same email | Rows are now updated by row number, a unique key |
| The AI's flag repeated a salary figure in Slack | Flags now name the type of issue without details |
| A London email included a Stockholm-only instruction | The AI may only use facts for the hire's own office |

Full results: [evaluation/results.md](evaluation/results.md)

---

## Onboarding data

The workflow records every hire, AI draft and decision, so People Ops can see where the process breaks down. Results below are from the test run (fictional data); the point is the method a real team would use.

![Status of hires after the test run](images/onboarding-status.png)

| Metric | Test run | What it would tell a real team |
|---|---|---|
| Hires flagged for missing data | [2] of 16 | Whether recruiting collects the right data at offer stage |
| AI drafts with flags | [x] of [y] | How often notes contain information that shouldn't be used |
| Drafts rejected by the reviewer | [x] of [y] | Whether the AI instructions need improving |
| Tasks created | [x] across [y] hires | Workload per team (IT, managers, People) before start dates |

**What I'd act on in a real team:** [one sentence based on your numbers]

Details: [analysis/onboarding-insights.md](analysis/onboarding-insights.md)

---

## How it would run in a real company

| Step | Owner | How it works in production |
|---|---|---|
| Enter new-hire data | Recruiter (ATS) / People Ops coordinator (HRIS) | An accepted offer in the ATS creates the employee record in the HRIS, which starts the workflow |
| Receive "needs fixing" alerts | The recruiter who owns the hire, People Ops copied | Direct Slack message naming the missing field, with a link to the record |
| Fix the data | Recruiter / People Ops coordinator | Corrected in the source system, never in a side copy |
| Approve or reject AI drafts | People Ops / onboarding specialist, with a named backup | Within 1 working day; reminder to the backup after 24 hours |
| Technical failures | People Tech / HR systems | Error alerts go to People Tech |
| Prompt and rule changes | People Ops + People Tech | Monthly review of rejection reasons and AI flags |
| Data protection and AI governance | Head of People, DPO / Legal, employee representatives where required | Before launch; every 6 months |

**When a draft is rejected:** the reviewer picks a reason, edits and sends the email themselves so the new hire is never delayed, and the reason is logged to improve the instructions.

---

## Governance

GDPR, EU AI Act and Swedish co-determination (MBL) considerations, risks and controls: [docs/governance.md](docs/governance.md)

---

## Technical details

| Layer | Tool |
|---|---|
| Orchestration | n8n Community Edition, self-hosted in Docker |
| Language model | Claude (Anthropic API), structured JSON output |
| Data | Google Sheets (stand-in for an HRIS) |
| Messaging | Gmail, Slack (human-in-the-loop approval) |

- Architecture and design principles: [docs/architecture.md](docs/architecture.md)
- Every node explained: [docs/workflow-nodes.md](docs/workflow-nodes.md)
- Data model and status lifecycle: [docs/data-model.md](docs/data-model.md)
- Design decisions: [docs/decisions.md](docs/decisions.md)
- Prompts: [prompts/](prompts/) · Code: [code/](code/) · Sample data: [sample-data/](sample-data/)
- Run it yourself: [docs/setup-guide.md](docs/setup-guide.md)

---

## Limitations and next steps
- Duplicate entries are caught by the human reviewer; an automatic duplicate check is planned.
- Lab setup runs on a laptop: approval links only work on that machine, and nothing runs while it is off. In production, n8n would be hosted with HTTPS and uptime monitoring.
- In production, the workflow would trigger from the HRIS and use its employee ID.
- Next: job descriptions with an AI bias-check reviewer step.

## About me
**Thaiz Wyns** – People Operations, building AI workflows for People processes.
[LinkedIn](https://www.linkedin.com/in/YOUR-PROFILE)


https://github.com/user-attachments/assets/dfe448c5-ec37-4d91-ade4-89aa4be01e35

