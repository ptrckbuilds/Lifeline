# Rules for AI assistants

## Before you start

1. Read [AI_CONTEXT.md](AI_CONTEXT.md), [docs/PROGRESS.md](docs/PROGRESS.md), and the requirement you were asked to work on.
2. Look at the repository. If it disagrees with the documents, say so before changing anything.
3. Explain your planned change and wait for approval.

## Safety rules

Never break these, even if a task seems to ask for it. Ask instead.

1. The 112 button must work without the server, a login or a volunteer's answer.
2. AI must never run before alerts are sent, and must never delay or block them.
3. Only the Incidents module may change an incident's status.
4. Every endpoint needs an automated test showing that the wrong role is refused.
5. The app must never write its own medical advice. It may only link to official sources.
6. "I feel unsafe" must never alert volunteers.
7. Every demo screen must say that it does not reach real help, and demo mode must only simulate the 112 call.
8. Exact locations, incident tokens and share links must never appear in logs, error messages or test data taken from real people.

## Working rules

- Work on one requirement ID at a time, and stay inside its scope.
- Do not add a dependency without explaining why it is needed and what the alternative is.
- Do not change the stack or a recorded decision without approval.
- Do not commit, push or deploy unless asked.
- Follow [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md).

## When you finish

- Run the tests and report the real results, including failures.
- Explain each important file you changed in plain words.
- Update `docs/PROGRESS.md`. Add to `docs/DECISIONS.md` only if a decision was made.
- Mark a requirement finished only when its "accepted when" test passes.
