# Testing
## Automated tests
Run node --test tests/*.test.mjs. Twelve core tests cover validation, metrics, ranking and persistence. Eight mocked AI tests cover completed-task filtering, empty and oversized workloads, predicted category and score display, blocked-task ordering, model-load errors, invalid predictions and category-dependent recommendations. GitHub Actions workflow runs the suite if enabled. Previous core version passed 12 local tests; new CI results must be checked.
## Manual acceptance (pending)
- [ ] Open deployed site in current Chrome/Edge; add, edit, delete tasks and reject whitespace-only names.
- [ ] Complete a task and verify metrics; refresh and verify local saving.
- [ ] Load sample tasks and verify blocked-first recommendations.
- [ ] Click Generate AI action plan; observe download and actual category predictions, task-specific next steps and priority ordering; assess relevance.
- [ ] Simulate a failed model download and verify error and usable task dashboard.
- [ ] Check mobile layout and capture screenshots of dashboard and actual AI output.
## Defect report
User reported empty generated text on the hosted app. Revised the prompt format, added a minimum generation length and a second inference attempt, and added a regression test. User retest produced repetitive low-quality text: “To prepare a sprint, you should prepare a sprint test.” Replaced free-form generation with pretrained MobileBERT semantic classification and category-dependent next-step templates. The new version requires live retesting.
Mocked inference tests do not prove live model classification. Browser verification remains pending.