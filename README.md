# LifeLine

[![Check](https://github.com/ptrckbuilds/Lifeline/actions/workflows/check.yml/badge.svg)](https://github.com/ptrckbuilds/Lifeline/actions/workflows/check.yml)

LifeLine is a web app that will alert trained first-aiders near someone having a medical emergency, while that person is also being pointed to India's emergency number, 112.

> [!WARNING]
> **This is a demo. It does not reach real help.** In a real emergency in India, call 112 from your phone.

## Status

The project is at an early stage. The foundation works, and none of the LifeLine features are built yet.

| Works today                              | Planned for the first version                   |
| ---------------------------------------- | ----------------------------------------------- |
| One page showing the demo warning        | SOS button that needs no login                  |
| A server with a health check             | Search for approved volunteers nearby           |
| Automated tests, linting and type checks | Live status for the caller, and a link to share |
| The same checks on GitHub for every push | Volunteer approval by an admin                  |
| Requirements, architecture and roadmap   | Simulated volunteers, to test the whole system  |

[Progress](docs/PROGRESS.md) lists exactly what is finished.

<img src="docs/images/home.png" alt="The current LifeLine page, with its title and a red box saying that this is a demo and does not reach real help" width="420">

_The page as it looks today._

## Why LifeLine

In a cardiac arrest, help is needed within minutes, and someone trained may be close by without knowing. A [review of Indian studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC10568059/) cites bystander CPR rates of 1.3% to 9.8% outside hospital, though most of those studies cover a single region.

The government's [112 India app](https://en.vikaspedia.in/viewcontent/social-welfare/women-and-child-development/emergency-response-support-system) already shares a caller's location and alerts nearby volunteers. LifeLine explores two further ideas:

- **Checked training.** Only volunteers whose CPR or first-aid certificate has been reviewed receive alerts.
- **One community at a time.** An alert helps only if enough volunteers are close by. In a [UK study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8757292), volunteers accepted about 16% of alerts, so LifeLine starts with a single campus.

## How it will work

This is the planned design.

```mermaid
flowchart TD
  A[Caller presses SOS] --> B{Cancelled within 5 seconds?}
  B -->|Yes| C[No alert is sent]
  B -->|No| D[Alert the nearest approved volunteers]
  D --> E{Has anyone accepted?}
  E -->|Yes| F[Caller sees who is coming]
  E -->|Not yet| G[Widen the search at 30 and 60 seconds]
  G --> E
  E -->|Nobody by 90 seconds| H[Tell the caller plainly and repeat: call 112]
```

After the 90-second message, the search continues for up to 10 minutes. The caller can also share a status link with people they trust.

Four rules shape the design:

1. **112 comes first.** Its button must work even if LifeLine's server is down. In the demo it will only simulate a call.
2. **The caller is never left guessing.** If nobody accepts, the app says so.
3. **Location stays private.** A volunteer sees only an approximate area until they accept.
4. **Volunteers are never sent toward danger.** Anyone who feels unsafe is directed to 112 and their own contacts.

## Run it on your computer

You need [Git](https://git-scm.com) and [Node.js 24](https://nodejs.org).

```
git clone https://github.com/ptrckbuilds/Lifeline.git
cd Lifeline
npm install
npm run dev
```

Open http://localhost:5173. You should see the page shown above. No accounts, keys or settings are needed yet.

| Command                           | What it does                                               |
| --------------------------------- | ---------------------------------------------------------- |
| `npm run dev`                     | Starts the server and pages, and reloads when you save     |
| `npm test`                        | Runs the tests                                             |
| `npm run check`                   | Runs formatting, linting, type checks, tests and the build |
| `npm run format`                  | Fixes formatting                                           |
| `npm run build`, then `npm start` | Runs the finished version at http://localhost:3000         |

## Built with

| Part     | In use today                                         | Planned                                           |
| -------- | ---------------------------------------------------- | ------------------------------------------------- |
| Pages    | React, Vite, Tailwind CSS                            | React Router, Leaflet maps                        |
| Server   | Node.js, Express                                     | Socket.IO for live updates, Better Auth for login |
| Database | None yet                                             | PostgreSQL with PostGIS, through Drizzle          |
| Quality  | TypeScript, Vitest, ESLint, Prettier, GitHub Actions | Simulator for whole-system tests                  |

One server delivers the pages and answers requests, which keeps the project small enough to understand and explain. The reasons for each choice are in [Tech stack](docs/TECH_STACK.md).

## Find your way around

```
client/              the web page
server/              the server and its health check
docs/                the project documents
.github/workflows/   the checks that GitHub runs
```

| Document                                 | What it covers                                              |
| ---------------------------------------- | ----------------------------------------------------------- |
| [Requirements](docs/REQUIREMENTS.md)     | What LifeLine must do, and how each item is tested          |
| [Architecture](docs/ARCHITECTURE.md)     | How the parts fit together, and what happens when they fail |
| [Tech stack](docs/TECH_STACK.md)         | Which tools are used, and when to change them               |
| [Decisions](docs/DECISIONS.md)           | What was decided, and why                                   |
| [Best practices](docs/BEST_PRACTICES.md) | How code is written and tested                              |
| [Roadmap](docs/ROADMAP.md)               | What comes next, with dates                                 |
| [Progress](docs/PROGRESS.md)             | What is finished                                            |

AI assistants should start with [AGENTS.md](AGENTS.md) and [AI_CONTEXT.md](AI_CONTEXT.md).

## What comes next

1. **First version, January 2027.** One SOS from start to finish, on the web, with simulated volunteers.
2. **Android app for volunteers.** Alerts loud enough to notice on a locked phone.
3. **Trust, privacy and reliability.** Account deletion, a security review, and a study of how many volunteers one campus needs.
4. **AI suggestions.** Sorting emergencies into categories, only after alerts have gone out.

Using LifeLine with real people would be a separate decision. It would first need a partner organisation, legal advice and a clinician's review.
