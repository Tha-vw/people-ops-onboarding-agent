# Governance note: People Ops Onboarding Agent

> Personal practice project with fictional data. This note shows how I would assess the
> workflow before using it with real employee data. It is not legal advice.
> Last reviewed: November 2026

## 1. Use case
| | |
|---|---|
| Purpose | Speed up and standardise new-hire onboarding: welcome email, first-week plan, manager note, onboarding tasks |
| Affected people | New hires, hiring managers, buddies |
| What the AI does | Drafts text only (Claude via API) |
| What the AI does **not** do | Make or recommend any decision about a person; set dates, tasks or recipients (deterministic rules do this) |
| Human oversight | Every draft is approved or rejected in Slack before anything is sent |

## 2. EU AI Act classification
- **Role:** deployer (the AI model provider is Anthropic).
- **Risk level:** not high-risk. The system is not used for recruitment, selection, promotion,
  termination, task allocation, or monitoring/evaluation of workers (Annex III, point 4).
  Annex III obligations apply from 2 December 2027 under the Digital Omnibus.
- **Obligations that still apply:** AI literacy for the people operating and reviewing the
  workflow (Art. 4); being transparent with employees that AI assists in drafting onboarding messages.
- **Watch-out:** extending this workflow to evaluation or performance use cases would likely
  make it high-risk and require a new assessment.

## 3. Data protection (GDPR)
| Topic | Assessment |
|---|---|
| Lawful basis | Necessary for the employment relationship / legitimate interest in a smooth start (Art. 6) |
| Data used | Name, personal email, role, team, office, start date, manager, buddy, employment type, optional recruiter notes |
| Data excluded | Personal identity number, salary, bank details, health data, performance data |
| Special-category data | Not collected. The AI is instructed to ignore and flag any that appears in notes (tested: case 10) |
| Processors | Google (Sheets, Gmail), Slack, Anthropic. In production: data processing agreements and, where data leaves the EU, transfer safeguards with each |
| Automated decisions (Art. 22) | None: the AI drafts, a person decides |
| Retention | Review log and task data deleted 12 months after the start date (proposed) |
| Transparency | Employee privacy notice to mention AI-assisted onboarding communications |
| Data subject rights | Records are findable by name and email, so access and erasure requests can be met |
| DPIA | Screening completed: low risk (no decisions, minimal data, human review). Full DPIA not required; to be re-screened if scope changes |

## 4. Employee involvement (Sweden)
Where a collective agreement applies, the employer may need to inform and negotiate with the
union before introducing new systems affecting employees (MBL). To be confirmed with HR/Legal
before rollout.

## 5. Risks and controls
| Risk | Control | Evidence |
|---|---|---|
| AI invents facts (perks, addresses, people) | Facts-only instructions; human review | Scorecard: "no invented facts" must-pass |
| Prompt injection via recruiter notes | Notes treated as information only; AI flags instructions | Test case 9 |
| Sensitive data repeated in emails | Instruction to ignore and flag; data minimisation in form | Test cases 10, 14 |
| Wrong recipient or date | Data validation before AI; dates and recipients set by rules | Test cases 5, 6 |
| Message sent without review | Slack approval gate; nothing sent on reject | Test case 12 |
| Unnoticed failures | Error alerts to People Tech; audit log of every draft and decision | Error workflow; AI Review Log |

## 6. Testing
16 test cases, including missing data, past start dates, special characters, prompt injection,
sensitive information and rejection. All must-pass criteria met before use.
Details: [evaluation/results.md](../evaluation/results.md)

## 7. Ownership and review
| Role | Owner |
|---|---|
| Process owner | People Operations |
| Technical owner | People Tech / HR systems |
| Approves changes to prompts or scope | People Operations + People Tech |
| Data protection sign-off | DPO / Legal |
| Review | Every 6 months, or when tools, data or scope change |
