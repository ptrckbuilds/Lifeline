# Tech stack

Claude chose this stack on 28 December 2026, at Prateek's request. The versions below were installed on that date. `package-lock.json` holds the exact version of every package.

## V1

| Layer            | Choice                              | Why                                                      | Change it when                                   |
| ---------------- | ----------------------------------- | -------------------------------------------------------- | ------------------------------------------------ |
| Language         | TypeScript                          | One language everywhere, with mistakes caught early      | Week 1 stalls on it. Then use JavaScript         |
| Pages            | React, Vite, React Router, Tailwind | Familiar, and React carries over to the later phone app  | Public pages need search ranking                 |
| Maps             | Leaflet with OpenStreetMap tiles    | No account or payment needed                             | Traffic grows, or a pilot needs guaranteed tiles |
| Server           | Node.js with Express                | Small and widely taught                                  | Several developers need a stricter structure     |
| Live updates     | Socket.IO                           | Reconnects by itself                                     | Updates only ever flow one way                   |
| Login            | Better Auth, email and password     | Avoids writing password security by hand                 | A pilot needs phone-number login                 |
| Database         | PostgreSQL with PostGIS             | Distance search and safe transactions in one place       | Not expected                                     |
| Database access  | Drizzle                             | Supports PostGIS points and stays close to SQL           | Plain SQL feels clearer                          |
| Server hosting   | Render, free plan                   | No cost                                                  | Real users depend on it                          |
| Database hosting | Neon, free plan                     | No cost, and avoids Render's 30-day free database expiry | Real users depend on it                          |

## Installed versions

| Tool             | Version         | Note                                                           |
| ---------------- | --------------- | -------------------------------------------------------------- |
| Node.js          | 24              | Set in `.nvmrc`, which Render also reads                       |
| TypeScript       | 6.0.3           | Stay below 6.1 until typescript-eslint accepts version 7       |
| React, React DOM | 19.3.1          |                                                                |
| Vite             | 8.4.6           |                                                                |
| Tailwind         | 4.3.5           | Set up in `client/src/index.css`, with no `tailwind.config.js` |
| Express          | 5.3.0           | Older tutorials use version 4                                  |
| Vitest           | 5.1.2           |                                                                |
| ESLint, Prettier | 10.17.0, 3.10.3 |                                                                |

React Router, Leaflet, Socket.IO, Better Auth and Drizzle are not installed yet. Each is added with the requirement that first uses it.

## After V1

| Need                | Choice                                                     | Change it when                           |
| ------------------- | ---------------------------------------------------------- | ---------------------------------------- |
| Volunteer phone app | Expo (React Native), Android first                         | Alerts prove unreliable. Then use Kotlin |
| AI classification   | One server module calling a model API. Provider not chosen | You train your own model                 |

## Limits to remember

| Tool          | Limit                                                                                  | Source                                                                 |
| ------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Render        | A free server sleeps after 15 minutes without traffic and takes about a minute to wake | [Render](https://render.com/docs/free.md)                              |
| Render        | Free servers cannot send email through ports 25, 465 or 587                            | [Render](https://render.com/docs/free.md)                              |
| Neon          | The free database sleeps after 5 minutes and includes 100 compute-hours a month        | [Neon](https://neon.com/docs/introduction/plans.md)                    |
| Socket.IO     | Each message is delivered at most once, so pages must also ask for the current status  | [Socket.IO](https://socket.io/docs/v4/delivery-guarantees)             |
| Drizzle       | It does not add the PostGIS extension. A migration must do that                        | [Drizzle](https://orm.drizzle.team/docs/guides/postgis-geometry-point) |
| Better Auth   | It needs ES modules, and must be mounted before `express.json()`                       | [Better Auth](https://better-auth.com/docs/integrations/express.md)    |
| OpenStreetMap | Tiles need visible credit, must not be downloaded in bulk, and have no uptime promise  | [OSM Foundation](https://operations.osmfoundation.org/policies/tiles/) |
| iPhone        | Browser push works only after the site is added to the Home Screen                     | [WebKit](https://webkit.org/?p=13878)                                  |

These were checked on 28 December 2026. Check them again before relying on one.
