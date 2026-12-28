# LifeLine

LifeLine helps someone in a medical emergency reach trained first-aiders nearby, while they are also being pointed to 112.

> **This is a demo. It does not reach real help.** In a real emergency in India, call 112 from your phone. The 112 button in the demo only simulates a call.

## Status

The project foundation is set up. No LifeLine feature is implemented yet. See [progress](docs/PROGRESS.md).

## How it will work

1. A caller presses SOS. No login is needed.
2. LifeLine alerts approved volunteers nearby, widening the search every 30 seconds.
3. The caller sees who is coming. If nobody has accepted after 90 seconds, LifeLine says so and repeats the advice to call 112.
4. The caller can share a status link with people they trust.

V1 is a web app for one invented campus, with simulated volunteers. An Android app for volunteers comes after V1.

## Setup

You need [Node.js 24](https://nodejs.org) and Git. From the project folder:

```
npm install
npm run dev
```

Then open http://localhost:5173. The page shows only the demo warning for now.

| Command                           | What it does                                               |
| --------------------------------- | ---------------------------------------------------------- |
| `npm run dev`                     | Starts the server and pages, and reloads when you save     |
| `npm test`                        | Runs the tests                                             |
| `npm run check`                   | Runs formatting, linting, type checks, tests and the build |
| `npm run format`                  | Fixes formatting                                           |
| `npm run build`, then `npm start` | Runs the finished version at http://localhost:3000         |

No settings are needed yet. When they are, copy `.env.example` to `.env`.

## Documents

| Read this                                | To find out                                                 |
| ---------------------------------------- | ----------------------------------------------------------- |
| [Requirements](docs/REQUIREMENTS.md)     | What LifeLine must do, and how each item is accepted        |
| [Architecture](docs/ARCHITECTURE.md)     | How the parts fit together, and what happens when they fail |
| [Tech stack](docs/TECH_STACK.md)         | Which tools are used, and when to change them               |
| [Best practices](docs/BEST_PRACTICES.md) | How code is written and tested here                         |
| [Decisions](docs/DECISIONS.md)           | What was decided, by whom, and why                          |
| [Roadmap](docs/ROADMAP.md)               | What comes next, with dates                                 |
| [Progress](docs/PROGRESS.md)             | What is actually finished                                   |

AI assistants should start with [AGENTS.md](AGENTS.md) and [AI_CONTEXT.md](AI_CONTEXT.md).
