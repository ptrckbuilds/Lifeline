# Best practices

How code is written in LifeLine. The safety rules are in [AGENTS.md](../AGENTS.md).

## Code

- Keep each server module in its own folder. Other modules use only what it exports.
- Keep request handling, rules and database code in separate functions, so the rules can be tested without a server.
- Check all input on the server, even if the page already checked it.
- Use full names from the word list in [AI_CONTEXT.md](../AI_CONTEXT.md). Do not call a caller a "user" or a volunteer a "responder" in code.
- Write a comment only to explain why something is done.
- Store times in UTC, and show them in the viewer's time zone.
- Name units in fields, such as `accuracy_m`.

## Database

- Change the schema only through migrations kept in the repository.
- Use a transaction when a change touches more than one table.
- Save first and send second. An alert goes out only after its record is saved.
- Never edit or delete rows in `incident_events`.

## Errors

- Tell the person what happened and what to do next. On caller screens, that always includes 112.
- Never show a success message before the server has confirmed it.
- Log enough to find the problem, without locations, tokens, share links or passwords.

## Testing

| What                                       | How                                                                |
| ------------------------------------------ | ------------------------------------------------------------------ |
| Rules, such as waves and the 3-place limit | Unit tests with a controllable clock                               |
| Endpoints                                  | Tests against a real PostgreSQL database, including the wrong role |
| The main SOS flow                          | One browser test from press to accepted                            |
| Whole system                               | A simulator run with a fixed seed                                  |

- Write the "accepted when" test before calling a requirement finished.
- When fixing a bug, first add a test that fails because of it.
- Never skip or weaken a test to make it pass.

## Accessibility

- Test the SOS screen at 360 pixels wide, with a keyboard and with a screen reader.
- Never use colour alone to show a status.

## Git

- Make one branch for each requirement, named like `fr-04-create-incident`.
- Start commit messages with the ID, such as `FR-04: save the first event with the incident`.
- Never commit secrets. List every setting, without its value, in `.env.example`.
- Merge only when the checks on GitHub pass.
- Before merging, be able to explain every changed line.
