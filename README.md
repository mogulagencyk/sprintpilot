# SprintPilot — AI-Assisted Task Manager
A simple browser-based tool for organizing tasks, tracking progress and prioritizing work. ChatGPT assisted development; the application combines explainable rules with an optional local generative AI model (Ollama).
## Features
Add, edit, delete and update tasks; choose priority; see progress counts; receive up to three recommendations; save locally; load fictional sample tasks; generate a contextual AI action plan.
## Installation
Clone or download this repository. Open its root folder in VS Code. Run `python -m http.server 8000` (or `py -m http.server 8000` on Windows). Visit http://localhost:8000. Basic task management needs no dependencies or API keys. GitHub Pages can host the basic dashboard. For the AI demonstration, use the local site at http://localhost:8000.

### Enable genuine AI
1. Install Ollama from https://ollama.com/download.
2. In a terminal run `ollama pull llama3.2:1b` (requires internet and model storage).
3. Ensure Ollama is running (start `ollama serve` if not already running).
4. Open the local site using localhost, load sample tasks and select Generate AI action plan. The browser sends outstanding task names, priorities and statuses to the local model at port 11434. No cloud API key is required. If the browser cannot reach Ollama, check the service, model and allowed origins. Hosted Pages AI access is not guaranteed; demonstrate locally.
## Usage
Load sample tasks or enter a name, priority and status, then click Add task. Change status from the task row, or select Edit/Delete. Review recommendations. Click Generate AI action plan to obtain contextual suggestions from the model. Review its output; it may be inaccurate. Refresh to check that tasks are retained.
## Screenshots
Pending: open the running application, load sample tasks and save a screenshot as docs/dashboard.png. Browser navigation was blocked in the development environment; no screenshot is falsely presented as verified.
## Technologies used
HTML, CSS, JavaScript modules, localStorage, Ollama, Llama 3.2 1B, Git, GitHub, ChatGPT; Python for optional local hosting and Node.js for optional tests.
## Testing
Run `node --test tests/*.test.mjs` (12 baseline tests previously passed; 6 new mocked AI tests require execution). See [testing checklist](docs/testing.md).
## Future enhancements
Due dates, search, multiple users, optional AI summaries of meeting notes.
## Documentation
[Requirements](requirements.md), [planning](docs/planning.md), [AI usage log](docs/ai-usage-log.md), [demo](docs/demo.md).