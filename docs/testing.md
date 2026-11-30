# Testing
## Automated tests
Run node --test tests/*.test.mjs. Twelve core tests cover validation, metrics, ranking and persistence. Seven mocked AI tests cover prompt filtering, empty and oversized workloads, successful generation, model-load errors and empty responses. GitHub Actions workflow runs the suite if enabled. Previous core version passed 12 local tests; new CI results must be checked.
## Manual acceptance (pending)
- [ ] Open deployed site in current Chrome/Edge; add, edit, delete tasks and reject whitespace-only names.
- [ ] Complete a task and verify metrics; refresh and verify local saving.
- [ ] Load sample tasks and verify blocked-first recommendations.
- [ ] Click Generate AI action plan; observe download and actual generated output; assess relevance.
- [ ] Simulate a failed model download and verify error and usable task dashboard.
- [ ] Check mobile layout and capture screenshots of dashboard and actual AI output.
## Defect report
User reported empty generated text on the hosted app. Revised the prompt format, added a minimum generation length and a second inference attempt, and added a regression test. Live retest pending.
Mocked inference tests do not prove live model generation. Browser verification remains pending.