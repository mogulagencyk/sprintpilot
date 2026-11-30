# SprintPilot — AI Task Manager
SprintPilot helps users organize tasks, track progress and generate contextual productivity plans. ChatGPT assisted the software development lifecycle. A pretrained MobileBERT natural language inference model classifies task intent directly in the browser. The application combines these predictions with priority rules and category-specific action templates to create a structured plan; it does not generate free-form text.
## Features
Add, edit, delete and update tasks; select priority and status; view progress counts; receive rule-based recommendations; save tasks locally; load fictional sample tasks; generate an AI action plan.
## Installation / deployment
No application installation, API key, paid AI credits or backend is required for the hosted version. Enable GitHub Pages in repository Settings → Pages → Deploy from a branch → main → / (root). Expected site: https://mogulagencyk.github.io/sprintpilot/ (user reported running previous version; latest deployment not yet verified).
Use a current Chrome or Edge browser with internet access. The first AI request downloads the library and quantized model weights from jsDelivr and Hugging Face. Downloads may be substantial; subsequent use may benefit from browser caching. Basic task management works even if model loading fails.
## Usage
Open the site, load sample tasks or add your own, change status or edit/delete tasks, and review progress. Click Generate AI action plan for up to 10 outstanding tasks. Wait for the model download and inference, then review the ranked tasks, AI categories, model scores and suggested next steps. Task text is processed locally by the model; external hosts serve library and model files. Do not enter confidential data. AI classifications can be inaccurate; model scores are not calibrated probabilities.
## Troubleshooting
If model loading or classification fails, check internet access and refresh. Basic rule-based recommendations remain available and are not represented as AI predictions.
## Screenshots
Pending actual browser verification: capture the dashboard and generated AI output and add them here.
## Technologies used
HTML, CSS, JavaScript modules, localStorage, Transformers.js 3.8.1, ONNX Runtime (WASM), Xenova/mobilebert-uncased-mnli (quantized), GitHub Pages, Node.js test runner and ChatGPT.
Model: https://huggingface.co/Xenova/mobilebert-uncased-mnli
Library: https://huggingface.co/docs/transformers.js/v3.8.1/en/index
## Testing
GitHub Actions runs `node --test tests/*.test.mjs` when configured. The suite includes 12 core tests and eight mocked AI tests; a successful CI run does not establish live classification. See [testing checklist](docs/testing.md).
## Future enhancements
Due dates, search, additional categories, improved classification accuracy.
## Documentation
[Requirements](requirements.md) · [Planning](docs/planning.md) · [AI usage log](docs/ai-usage-log.md) · [Demo](docs/demo.md)