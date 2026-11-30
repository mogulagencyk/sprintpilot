# Testing
## Automated results
The local project passed 12 tests using node --test tests/core.test.mjs. Covers validation, metrics, recommendation ranking, completed-task exclusion, recommendation count, storage roundtrip and corrupt data. Re-run after publishing.
## AI integration tests
Six additional mocked tests cover task filtering, empty and oversized workloads, request construction, HTTP failure and empty responses. Execute with `node --test tests/*.test.mjs`. Mocked tests do not verify actual model inference.
## Manual acceptance checklist (pending)
- [ ] Add a task, edit its title, delete it; reject whitespace-only names.
- [ ] Change a task to Done and verify counts update.
- [ ] Load sample tasks; confirm blocked tasks appear first.
- [ ] Refresh to verify changes persist; verify sample replacement requires confirmation.
- [ ] Resize to mobile width and verify controls.
- [ ] With Ollama and the model running, generate a plan from sample tasks and inspect the output for relevance.
- [ ] Stop Ollama and verify a clear error and continued rule-based functionality.
- [ ] Capture screenshot for README.
Local browser navigation was blocked in the development environment. No manual tests are claimed as passed.