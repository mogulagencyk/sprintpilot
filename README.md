# SprintPilot — AI-Assisted Task Manager
A simple browser-based tool for organizing tasks, tracking progress and prioritizing work. ChatGPT assisted development; the application uses explainable rules, not a live AI model.
## Features
Add, edit, delete and update tasks; choose priority; see progress counts; receive up to three recommendations; save locally; load fictional sample tasks.
## Installation
Clone or download this repository. Open its root folder in VS Code. Run `python -m http.server 8000` (or `py -m http.server 8000` on Windows). Visit http://localhost:8000. No dependencies or API keys. Alternatively enable GitHub Pages from the main branch root.
## Usage
Load sample tasks or enter a name, priority and status, then click Add task. Change status from the task row, or select Edit/Delete. Review recommendations. Refresh to check that tasks are retained.
## Screenshots
Pending: open the running application, load sample tasks and save a screenshot as docs/dashboard.png. Browser navigation was blocked in the development environment; no screenshot is falsely presented as verified.
## Technologies used
HTML, CSS, JavaScript modules, localStorage, Git, GitHub, ChatGPT; Python for optional local hosting and Node.js for optional tests.
## Testing
Run `node --test tests/core.test.mjs` (12 local tests passed). See [testing checklist](docs/testing.md).
## Future enhancements
Due dates, search, multiple users, optional generative AI summaries.
## Documentation
[Requirements](requirements.md), [planning](docs/planning.md), [AI usage log](docs/ai-usage-log.md), [demo](docs/demo.md).