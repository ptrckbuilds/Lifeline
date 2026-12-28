# AI context

Background for an AI assistant that has not seen earlier conversations. The rules to follow are in [AGENTS.md](AGENTS.md).

## The project

LifeLine alerts trained volunteers near someone having a medical emergency. It adds to India's 112 service and never replaces it. The first community is one campus, because an alert only helps if enough volunteers are close by.

The government's 112 India app already shares location and alerts nearby volunteers. LifeLine differs by checking each volunteer's CPR or first-aid training, and by managing how many volunteers cover one place.

## The developer

These are working assumptions, not confirmed facts:

- One student developer, working alone for about 15 hours a week.
- Has used React and Node.js, a little TypeScript, and no PostGIS.
- Is building a portfolio project that may later become a real pilot.

The developer must be able to understand and explain all the code. Prefer the simple version, and explain any new idea the first time it appears.

## Words used in this project

| Word            | Meaning                                                                |
| --------------- | ---------------------------------------------------------------------- |
| Caller          | The person asking for help, or a bystander asking for them             |
| Volunteer       | An adult whose CPR, first-aid or medical training an admin has checked |
| Trusted contact | Someone who opens the status link the caller shared                    |
| Incident        | One SOS, from the moment it is sent until it closes                    |
| Wave            | One step of the search. Each wave covers a wider area                  |
| Alert           | One message about one incident to one volunteer                        |
| Response        | A volunteer's accept or decline, and what they did next                |
| Place           | One of the 3 accepted volunteer spots on an incident                   |

## Where things stand

- [PROGRESS.md](docs/PROGRESS.md) lists what exists. Trust it over any plan.
- [DECISIONS.md](docs/DECISIONS.md) lists what is settled. Claude made these choices at Prateek's request, so raise a concern if one looks wrong.
- [REQUIREMENTS.md](docs/REQUIREMENTS.md) ends with the open questions.
