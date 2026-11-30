# Project planning document
## Problem statement
Managing tasks manually makes priorities and blockers difficult to track.
## Objectives
Create a simple task manager that tracks progress, creates AI-assisted action plans and demonstrates AI-assisted development.
## Functional requirements
CRUD, status metrics, basic recommendations, local saving and browser AI plans. See [requirements](../requirements.md).
## System features
Single dashboard, progress counts, task list, sample tasks, rule-based suggestions and AI action plans.
## Software design
GitHub Pages serves the static interface. Browser controller → task validation and localStorage; AI button → task text → Transformers.js/ONNX Runtime (WASM) → quantized MobileBERT zero-shot classifier → predicted category and score → priority sorting and category-specific next-step templates → structured action plan. Library and model assets are downloaded from external hosts; inference happens locally. No backend needed.
## Technology stack
HTML, CSS, JavaScript, localStorage, Transformers.js 3.8.1, Xenova/mobilebert-uncased-mnli, GitHub Pages, GitHub Actions, Node.js test runner and ChatGPT.
## Development timeline (proposed)
Day 1: requirements/design. Day 2: core logic and UI. Day 3: storage and recommendations. Day 4: AI integration, tests and documentation. Final milestone: browser-only deployment, live validation and screenshots. Proposed schedule, not actual elapsed time.