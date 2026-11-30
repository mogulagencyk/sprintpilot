# Requirements
## Scope
Single-user browser task manager with rule-based recommendations. No accounts, database, integrations or live AI API.
## Functional requirements
- FR1: Add, edit and delete tasks with name, priority and status.
- FR2: Change status and display total, completed and outstanding counts.
- FR3: Recommend up to three unfinished tasks, blocked first, then high, medium and low priority.
- FR4: Save and restore tasks locally; load sample tasks on request.
## Non-functional requirements
Validate names (1–120 characters), priority and status; safely render user text; handle storage errors; use labeled controls, responsive styling, modular JavaScript and automated tests.
## Assumptions
One user, one modern browser, manually entered tasks. No confidential information. Recommendations are deterministic and require human review.