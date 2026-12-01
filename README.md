# People Ops Onboarding Agent

AI-assisted new-hire onboarding with a human in the loop.
Built with n8n, Claude (Anthropic), Google Workspace and Slack. 
> · Practice project · Candidates Data is fictional.

https://github.com/user-attachments/assets/92051402-35fe-40c2-b351-c62bb33c57d1

![image alt](https://github.com/Tha-vw/people-ops-onboarding-agent/blob/25413db87e7b02da268d17edec3ea57a31af6241/images/Onboarding%20workflow.png)

## The case in brief

**Problem.** Onboarding one new hire takes about 60 minutes of manual admin: a welcome
email, a first-week plan, setup tasks for IT, the manager and the buddy, and follow-up.
It is repetitive, inconsistent between hires, and easy to forget.

**What I did.** I mapped the onboarding process step by step and decided, for each step,
whether it should be automated with rules, drafted by AI, or kept with a person. Then I
built a working prototype in n8n with Claude, Google Sheets, Gmail and Slack, and tested
it with 16 fictional new hires designed to break it.

**Result.**
| | Before | With the workflow |
|---|---|---|
| People Ops time per hire | ~60 min | ~5 min (review and approve) |
| Onboarding tasks created | Manually, from memory | 11 tasks with due dates, automatically |
| Messages sent without review | — | None: every message is approved by a person |
| Test cases passed | — | 16 of 16 with 5 rejections/corrections down the road |

**What I learned.**
- **Testing changes the design.** My first version sent one approval for several hires at
  once. Testing caught it, and I redesigned the workflow to handle one hire at a time.
- **AI should do the least where mistakes cost the most.** Claude writes the welcome text;
  dates, recipients and tasks are set by simple rules.
- **The hard part is the process around the tool.** Who fixes missing data, who approves,
  and what happens after a rejection mattered as much as the automation itself.

## What it does
1. A recruiter submits a short form about a new hire.
2. The workflow checks the data and flags anything missing.
3. Claude drafts a personalised welcome email, a first-week plan and a note for the manager.
4. A People Ops reviewer approves or rejects the draft in Slack – nothing is sent without approval.
5. On approval: the email is sent, onboarding tasks are created with due dates,
   the manager is notified, and every AI draft and decision is logged.

## Design choices
- **AI drafts, a human decides.**
- **Rules, not AI, for anything that must be exact:** dates, tasks, recipients.
- **Data minimisation:** no ID numbers, salary or health data in the workflow.
- **Tested against misuse:** incomplete data, prompt injection, sensitive information.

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
| Use only approved company facts | Set dates, choose recipients or create tasks |
| Flag missing information or suspicious notes | Send anything without approval |

### People and risk
- **Only necessary data:** no ID numbers, salary, bank or health data in the workflow.
- **Sensitive details stay out:** the AI is instructed to ignore health or pay details in
  recruiter notes and flag them for the reviewer.
- **Hidden instructions are ignored:** recruiter notes are treated as information, never
  as commands to the AI.
- **European rules considered:** GDPR, the EU AI Act and Swedish co-determination (MBL).
  See [docs/governance.md](docs/governance.md).

## Testing

I tested the workflow with **16 fictional new hires**, each designed to check one thing:

| What was tested | Examples | Result |
|---|---|---|
| Normal cases | Stockholm, London, New York and remote hires | [x/4 passed] |
| Incomplete or wrong data | Missing manager email, start date in the past | [x/2 passed] |
| Names and formats | Swedish characters, long names, preferred names, empty optional fields | [x/3 passed] |
| Misuse of the AI | Notes telling the AI to promise a bonus; salary and health details in notes | [x/3 passed] |
| Human decisions | Reviewer rejects a draft | [x/1 passed] |
| Edge cases | Contractor, duplicate submission, start date today | [x/3 passed] |

### Problems found and fixed
| What testing showed | What I changed |
|---|---|
| Several hires processed in one run, with only one approval | One hire per run |
| Flagged and rejected hires were picked up again | Added statuses: Needs fixing, Rejected, Onboarding started |
| The hire's name was missing in the "needs fixing" alert | Fixed which data the message reads |
| [Any change you made to the AI instructions] | [What you changed] |

Full results: [evaluation/results.md](evaluation/results.md)

## How it would run in a real company

This lab uses Google Sheets and a personal Slack workspace. In production, the same
workflow would sit on top of the company's HR systems, with a clear owner for every step.

### Who does what

| Step | Owner | How it works in production |
|---|---|---|
| Enter new-hire data | Recruiter (ATS) / People Ops coordinator (HRIS) | An accepted offer in the ATS (e.g. Ashby) creates the employee record in the HRIS (e.g. HiBob), which starts the workflow |
| Receive "needs fixing" alerts | The recruiter who owns the hire, with the People Ops channel copied | Direct Slack message naming the missing field, with a link to the record |
| Fix the data | Recruiter / People Ops coordinator | Corrected **in the source system**, never in a side copy; the update (or a *Retry* button) restarts the workflow |
| Approve or reject AI drafts | People Ops / onboarding specialist, with a named backup | Reviews the welcome pack in Slack before anything reaches the new hire |
| Technical failures | People Tech / HR systems | Error alerts go to People Tech, not to recruiters |
| Prompt and rule changes | People Ops + People Tech | Monthly review of rejection reasons and AI flags |
| Data protection and AI governance | Head of People, DPO / Legal (and employee representatives where required) | Approves the use case before launch; reviews it every 6 months |

### When a draft is rejected
1. The reviewer selects a reason (e.g. *wrong facts*, *tone*, *used information it shouldn't*).
2. They edit and send the email themselves, so the new hire is never delayed.
3. The reason is logged; recurring reasons lead to changes in the AI instructions.

### Service levels
- Approvals within **1 working day**; after 24 hours a reminder goes to the backup approver.
- Data fixes before the first pre-start task is due (usually 14 days before the start date).

### What we would measure
| Metric | What it tells us |
|---|---|
| Admin time per hire (before vs after) | Whether the automation saves real time |
| Share of hires flagged for missing data | Whether recruiting collects the right data early enough |
| Time from flag to fix | Whether ownership of fixes is clear |
| Draft rejection rate and reasons | Whether the AI instructions need improving |
| Tasks completed on time | Whether onboarding actually runs better for new hires |

### Lab vs production
| In this lab | In production |
|---|---|
| Google Form + Sheet | HRIS / ATS records and webhooks |
| Match on personal email | Match on a unique employee ID |
| One reviewer (me) | Named approver + backup, with response times |
| Reject stops the flow | Reject with reason, then edit and send manually |
| Runs on a laptop | Hosted on a server, so approvals work from any device |


## Contact
[Thaiz Wyns LinkedIn](https://www.linkedin.com/in/thaiz-wyns)
