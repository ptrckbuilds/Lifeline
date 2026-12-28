# Architecture

This is the planned V1 design. Only an empty page and a health check exist so far.

LifeLine is one Node.js server and one PostgreSQL database. The server delivers the web pages, answers requests, runs the search and sends live updates.

```mermaid
flowchart LR
  Caller[Caller page] -->|phone call, no server| P112[112, simulated in demos]
  Caller <--> Server
  Volunteer[Volunteer page] <--> Server
  Admin[Admin page] <--> Server
  Contact[Share link page] <--> Server
  Sim[Simulator] <--> Server
  Server[One Node.js server] <--> DB[(PostgreSQL with PostGIS)]
  Server --> Push[Browser push, optional in V1]
```

## Modules

Each module is one folder on the server. Only the owning module writes to its tables.

| Module      | Owns                                                   | Rule                                           |
| ----------- | ------------------------------------------------------ | ---------------------------------------------- |
| Incidents   | `incidents`, `incident_events`, `responses`            | The only place an incident's status can change |
| Search      | Wave timing and volunteer selection                    | Decides who to alert, and never sends anything |
| Alerts      | `alerts`, live messages, push                          | Sends and records, and never chooses people    |
| Accounts    | Users, `volunteer_profiles`, `certificates`, `reports` | The only place roles are checked               |
| Share links | `share_links`                                          | Can read one incident and change nothing       |

Search asks the Incidents module to set the next wave time.

## Incident status

| Status      | Meaning                                            | Can become                                     |
| ----------- | -------------------------------------------------- | ---------------------------------------------- |
| `searching` | Volunteers are being alerted                       | `accepted`, `cancelled`, `closed`              |
| `accepted`  | At least one volunteer is on the way               | `on_scene`, `searching`, `cancelled`, `closed` |
| `on_scene`  | A volunteer has marked arrival                     | `closed`                                       |
| `cancelled` | The caller cancelled after sending                 | Final                                          |
| `closed`    | Help is finished, or nobody accepted in 10 minutes | Final                                          |

The countdown runs in the caller's browser, so cancelling during it creates no incident. "Nobody has accepted yet" is a message shown during `searching`, not a separate status. Closing records a reason: `resolved` or `no_response`.

## What happens to one SOS

1. The page creates a random request ID, runs the 5-second countdown, and sends the SOS. The 112 button is usable throughout.
2. The server checks the input. In one transaction it saves the incident, its first event and the time of the first wave. A repeated request ID returns the existing incident.
3. The page receives a private incident token, which lets the caller see and cancel that incident without a login.
4. A timer finds incidents whose next wave is due. In one transaction it picks volunteers, records each alert and sets the next wave time. It sends the alerts only after that is saved.
5. A volunteer accepts. The server locks the incident row, counts accepted places, and either grants one or replies that the incident is covered.
6. The caller's page hears that something changed and asks for the current status.
7. The volunteer marks arrival, and later either side closes the incident.
8. Share links stop working 24 hours after closing. Exact coordinates are deleted after 30 days.

The timer runs only while an incident is open. Because the next wave time is in the database, a restarted server continues where it stopped.

## Data

| Table                | Main fields                                                                                                | Relationships                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `users`              | name, email, role, suspended_at                                                                            | Has at most one volunteer profile. Better Auth adds its own login tables |
| `volunteer_profiles` | status, available, home_zone, last_seen_at                                                                 | Belongs to a user, has many certificates                                 |
| `certificates`       | type, issuer, expires_on, reviewed_by                                                                      | Belongs to a volunteer profile                                           |
| `incidents`          | category, status, close_reason, location, accuracy_m, landmark, for_someone_else, next_wave_at, request_id | Has events, alerts, responses and share links                            |
| `incident_events`    | type, actor, details, created_at                                                                           | Belongs to an incident. Rows are added and never edited                  |
| `alerts`             | wave, sent_at, received_at, seen_at                                                                        | Links an incident to a volunteer                                         |
| `responses`          | status, accepted_at, arrived_at, ended_at                                                                  | Links an incident to a volunteer, one each                               |
| `share_links`        | token_hash, expires_at                                                                                     | Belongs to an incident                                                   |
| `reports`            | reason, description, status                                                                                | Links a reporter to an incident                                          |

Event details must not contain exact coordinates, because events are kept after coordinates are deleted. In V1, a volunteer's distance is measured from the centre of their chosen zone.

## When things fail

| Failure                            | What the person sees                        | How it is handled                                                                     |
| ---------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------- |
| Caller has no internet             | "Not sent yet, retrying" and the 112 button | The page retries with the same request ID                                             |
| Server is down                     | The same screen                             | The phone call needs no server                                                        |
| Location refused or poor           | A movable pin and a landmark list           | The incident is saved with its accuracy, and volunteers see it                        |
| Server restarts during a search    | A short reconnect notice                    | The timer continues from the saved wave time                                          |
| Live message is lost               | Old status for up to 5 seconds              | The page asks again after reconnecting, and every 5 seconds while an incident is open |
| Several volunteers accept together | "Already covered" for the extra ones        | The row lock enforces 3 places                                                        |
| Nobody accepts                     | "Nobody has accepted yet. Call 112"         | The search continues until 10 minutes                                                 |
| Accepted volunteer goes quiet      | "No update from your responder"             | The search restarts after a set time (open question OQ-3)                             |

## Known weak points

- One server is a single point of failure. That is acceptable for a demo only.
- Free hosting sleeps when idle, and the server takes about a minute to wake.
- Anonymous SOS requests can be abused. V1 only limits their number.
- Zone-based distance is rough, so availability must be easy to switch off.

## Left out of V1 on purpose

A separate Python service, Redis, a job queue, microservices, certificate uploads and live location tracking. The reasons are in [DECISIONS.md](DECISIONS.md).
