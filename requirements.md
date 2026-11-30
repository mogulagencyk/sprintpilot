# Requirements
## Scope
Single-user browser task manager with rule-based recommendations and local generative AI action plans. No accounts, database or cloud AI API.
## Functional requirements
- FR1: Add, edit and delete tasks with name, priority and status.
- FR2: Change status and display total, completed and outstanding counts.
- FR3: Recommend up to three unfinished tasks, blocked first, then high, medium and low priority.
- FR4: Save and restore tasks locally; load sample tasks on request.
- FR5: Generate a contextual action plan from up to 50 outstanding tasks using Ollama and Llama 3.2 1B; show loading, errors and generated text; retain rule-based recommendations when the model is unavailable.
## Non-functional requirements
Validate names (1–120 characters), priority and status; safely render user text; handle storage errors; use labeled controls, responsive styling, modular JavaScript and automated tests.
## Assumptions
One user, one modern browser, manually entered tasks. No confidential information. Rule-based recommendations are deterministic; generated plans may vary and require human review. Local AI requires Ollama, downloaded model, a running local service and browser connectivity. Treat task names as untrusted data and render generated text safely. Do not transmit completed tasks or task IDs.