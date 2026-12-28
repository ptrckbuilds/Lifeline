# Decisions

On 28 December 2026 Prateek asked Claude to answer the open planning choices. Entries D-01 to D-17 were therefore **chosen by Claude at Prateek's request**. To reverse one, change its status and add a new entry that says why.

Statuses: Proposed, Agreed, Rejected, Replaced.

## Changes from the v1 PRD

| ID   | Decision                                                                    | Instead of                            | Why                                                         | Status |
| ---- | --------------------------------------------------------------------------- | ------------------------------------- | ----------------------------------------------------------- | ------ |
| D-01 | Start with one campus or complex                                            | All of Bengaluru                      | Volunteers per square kilometre decide whether anyone comes | Agreed |
| D-02 | Send personal safety cases to 112 and trusted contacts only                 | Alerting volunteers                   | Sending strangers toward a threat can make it worse         | Agreed |
| D-03 | Build web only in V1, then an Android app for volunteers                    | A responsive web app for everyone     | Volunteers need an alert that wakes a locked phone          | Agreed |
| D-04 | Send the SOS first, with details afterwards and no login                    | Login, then SOS, then category        | Every step before the alert costs time                      | Agreed |
| D-05 | Make 112 the first and largest action                                       | Showing 112 as one option             | Volunteers add to emergency services and never replace them | Agreed |
| D-06 | Search in timed waves, then say plainly that nobody has accepted            | No defined behaviour                  | Silence is the most dangerous state                         | Agreed |
| D-07 | Put AI in one Node.js module, added late                                    | A separate Python and FastAPI service | A second service adds work without improving the core flow  | Agreed |
| D-08 | Store a volunteer's coarse zone, and exact position only during an incident | Storing location continuously         | Less private data to protect, and no background tracking    | Agreed |
| D-09 | Measure success by the time until a volunteer arrives                       | Counting users and SOS requests       | Sign-ups do not show that the system works                  | Agreed |
| D-10 | Treat the simulator as a core feature                                       | No test environment                   | It proves the system works before anyone depends on it      | Agreed |

## Planning choices

| ID   | Decision                                                                   | Why                                                                     | Status |
| ---- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------ |
| D-11 | Keep the V1 date fixed and cut features if time runs short                 | A finished small version is worth more than a late large one            | Agreed |
| D-12 | Spend nothing on hosting for V1                                            | Free plans are enough for a demo                                        | Agreed |
| D-13 | Use an invented "Demo Campus" over Cubbon Park, Bengaluru, set in one file | It is a public place, and no institution appears to endorse the project | Agreed |
| D-14 | Use the stack in [TECH_STACK.md](TECH_STACK.md)                            | It keeps most of the v1 stack with the fewest parts                     | Agreed |
| D-15 | Use one timer and a saved wave time, with no Redis or job queue            | V1 has one server. Add a queue when there is a second                   | Agreed |
| D-16 | Use made-up certificates in V1, with no file uploads                       | Real identity documents should not be stored in a demo                  | Agreed |
| D-17 | Share status links from the caller's phone, with no automatic SMS          | Indian rules require SMS senders to register as an entity               | Agreed |

Start date, hours, exams, purpose, team and experience are not decisions. They are working assumptions in [REQUIREMENTS.md](REQUIREMENTS.md#working-assumptions).

## Setup choices

Prateek approved these with the setup plan on 28 December 2026.

| ID   | Decision                                                         | Why                                                                                               | Status |
| ---- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------ |
| D-18 | Use Node.js 24 and TypeScript 6.0                                | Node.js 24 is a long-term support release, and typescript-eslint does not accept TypeScript 7 yet | Agreed |
| D-19 | Run the server's TypeScript files directly, without a build step | Node.js 24 supports it, and there is less to explain. Server imports must end in `.ts`            | Agreed |
| D-20 | Keep `client` and `server` in one repository with npm workspaces | One install and one set of checks                                                                 | Agreed |
| D-21 | Add a package only with the requirement that first uses it       | Every package stays explainable                                                                   | Agreed |

## Adding a decision

Use the next number. Record the decision, the option you rejected, why, who chose it and the date.
