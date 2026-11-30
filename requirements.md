# Requirements
## Scope
Single-user browser task manager with deterministic recommendations and browser-based AI classification. No accounts, database, API key or backend.
## Functional requirements
- FR1: Add, edit and delete tasks with name, priority and status.
- FR2: Change status and display total, completed and outstanding counts.
- FR3: Recommend up to three unfinished tasks, blocked first, then high, medium and low priority.
- FR4: Save and restore tasks locally; load sample tasks on request.
- FR5: Generate a short action plan from 1–10 outstanding tasks using pretrained MobileBERT zero-shot classification in the browser, using the predicted category to select a next-step template and combine with task priorities; show download progress and errors; keep basic recommendations available if AI fails.
## Non-functional requirements
Validate task names (1–120 characters), priority and status; safely render user and model text; handle storage and model errors; use labeled controls, responsive styling, modular JavaScript and automated tests. Do not send task text to an external inference API. AI results must be reviewed by users.
## Assumptions
One user, modern WASM-capable browser, adequate memory, internet access for model/library downloads, English task names, no confidential information. Predicted categories may be inaccurate; scores express relative model preference rather than calibrated certainty. Deployment uses GitHub Pages.