# Project planning document
## Problem statement
Managing tasks manually makes priorities and blockers difficult to track.
## Objectives
Create a simple task manager that tracks progress, generates contextual AI action plans, recommends next steps and demonstrates AI-assisted development.
## Functional requirements
Add, edit, delete and update tasks; display metrics; suggest next steps; save tasks locally. See [requirements](../requirements.md).
## System features
Single dashboard, task list, progress counts, recommendations, local AI action plans and sample tasks.
## Software design
Browser UI → controller → validation and recommendation functions → browser localStorage. Each task has an ID, name, priority and status. Basic dashboard requires no backend or account. AI flow: browser controller → prompt builder → local Ollama HTTP API → Llama 3.2 1B → plain-text action plan. Model failures leave the basic dashboard available.
## Technology stack
HTML, CSS, JavaScript, localStorage, Node.js test runner, Git/GitHub, ChatGPT, Ollama and Llama 3.2 1B.
## Development timeline (proposed)
Day 1: requirements and design. Day 2: task logic and UI. Day 3: recommendations and storage. Day 4: AI integration, testing, documentation and demonstration. Proposed schedule, not actual elapsed time.