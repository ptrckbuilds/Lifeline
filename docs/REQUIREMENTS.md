# Requirements

Requirement IDs never change and are never reused. FR-01 to FR-15 come from Prateek's v1 PRD. FR-16 to FR-22 were added by Claude. Claude also chose the V1 priorities and target numbers, at Prateek's request, on 28 December 2026.

## Problem

In a medical emergency, trained help may be a few hundred metres away with no way of knowing. The caller may not know who to contact, may struggle to describe where they are, and may get no sign that anyone is coming.

## Roles

| Role                         | Can see                                                                     |
| ---------------------------- | --------------------------------------------------------------------------- |
| Caller (no account)          | Their own incident, and the first names and training of accepted volunteers |
| Volunteer (approved account) | Category and approximate area before accepting. Exact location after        |
| Trusted contact (share link) | The status and location of one incident, until it closes                    |
| Admin (account)              | Volunteer applications, reports and incidents, with every view logged       |

## Functional requirements

"Won't" means not in V1.

| ID    | Requirement                               | V1     | Accepted when                                                                                                                        |
| ----- | ----------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| FR-01 | Volunteers and admins register and log in | Must   | A logged-out visitor cannot open a volunteer or admin page                                                                           |
| FR-02 | Trigger an SOS                            | Must   | One press starts a 5-second countdown. Pressing repeatedly creates one incident                                                      |
| FR-03 | Get the caller's location                 | Must   | Accuracy is shown in metres, the pin can be moved, and an SOS still works from a landmark list if location is refused                |
| FR-04 | Create an incident                        | Must   | It is saved before anyone is alerted, and every status change is logged with its time                                                |
| FR-05 | Find nearby volunteers                    | Must   | Only approved, available volunteers inside the current wave are chosen, nearest first                                                |
| FR-06 | Alert volunteers                          | Must   | An open volunteer page shows the alert within 5 seconds. Sent, received and seen times are recorded                                  |
| FR-07 | Accept or decline                         | Must   | When several volunteers accept at the same instant, no more than 3 get a place                                                       |
| FR-08 | Notify trusted contacts                   | Must   | The caller can share a status link from their phone. It hides the location when the incident closes and stops working 24 hours later |
| FR-09 | Track incident status                     | Must   | The caller sees a change within 5 seconds, and the correct status after a reload                                                     |
| FR-10 | Verify volunteers                         | Must   | An admin can approve or reject an application, recording the certificate type and expiry date                                        |
| FR-11 | Show nearby hospitals                     | Could  | A hand-checked list shows the date each entry was checked                                                                            |
| FR-12 | AI classification                         | Won't  | To be written before work starts                                                                                                     |
| FR-13 | First-aid information                     | Could  | The app links to an official source and contains no medical advice written by us or by AI                                            |
| FR-14 | Admin dashboard                           | Should | An admin sees live incidents and each one's event log                                                                                |
| FR-15 | Incident analytics                        | Won't  | To be written before work starts                                                                                                     |
| FR-16 | Send an SOS without logging in            | Must   | A first-time visitor can send an SOS in two presses, plus the location prompt                                                        |
| FR-17 | Put 112 first                             | Must   | The call button is the largest item on the SOS screen and works with the server switched off                                         |
| FR-18 | Widen the search and report honestly      | Must   | With no acceptances, waves start at 0, 30 and 60 seconds, and the caller is told at 90 seconds                                       |
| FR-19 | Simulate volunteers                       | Must   | One command runs a repeatable scenario with a set number of volunteers and acceptance rate                                           |
| FR-20 | Get help for someone else                 | Should | One tap marks the caller as a bystander, and volunteers see that                                                                     |
| FR-21 | Report and suspend users                  | Should | A suspended volunteer receives no further alerts                                                                                     |
| FR-22 | Push alerts to a closed browser           | Should | A volunteer on Android Chrome gets a notification with the page closed                                                               |

### Search waves

| Wave | Starts at  | Who is alerted                        |
| ---- | ---------- | ------------------------------------- |
| 1    | 0 seconds  | Up to 5 volunteers within 300 m       |
| 2    | 30 seconds | Up to 10 more within 800 m            |
| 3    | 60 seconds | Everyone else available on the campus |

The search stops 10 minutes after the SOS if nobody accepts. These numbers are starting guesses for the simulator to test.

## Business rules

- **BR-1.** Calling 112 never depends on LifeLine's server, a login or a volunteer's answer.
- **BR-2.** Only volunteers approved by an admin, with a certificate that has not expired, receive alerts.
- **BR-3.** A volunteer sees an area of about 200 m until they accept, and the exact point afterwards.
- **BR-4.** At most 3 volunteers can hold an accepted place on one incident. Others are told it is covered.
- **BR-5.** If the last accepted volunteer withdraws, the search restarts straight away.
- **BR-6.** Choosing "I feel unsafe" never alerts volunteers. It shows 112 and the option to share a link with trusted contacts.
- **BR-7.** One device can have only one open incident, and repeated presses return to it.
- **BR-8.** Any published demo states on every screen that it does not reach real help, and its 112 button only simulates a call.

## Non-functional requirements

| ID     | Quality       | V1 target                                                                                           |
| ------ | ------------- | --------------------------------------------------------------------------------------------------- |
| NFR-01 | Speed         | 95% of first alerts leave the server within 2 seconds of the SOS, on a server that is already awake |
| NFR-02 | Reliability   | Restarting the server mid-incident loses no incident and skips no search wave                       |
| NFR-03 | Poor network  | A failed SOS retries by itself, shows that it is retrying, and never creates a duplicate            |
| NFR-04 | Privacy       | Exact location is visible only to the caller, accepted volunteers, link holders and admins          |
| NFR-05 | Retention     | Exact coordinates are deleted 30 days after an incident closes                                      |
| NFR-06 | Security      | Every endpoint has an automated test showing that the wrong role is refused                         |
| NFR-07 | Accessibility | The SOS screen meets WCAG 2.2 AA and works on a 360-pixel-wide phone                                |

## Working assumptions

Prateek has not confirmed these facts about their own situation. Correct them here first.

| ID  | Assumption                                                                    |
| --- | ----------------------------------------------------------------------------- |
| A-1 | V1 starts on 4 January 2027 and ends on 31 January 2027                       |
| A-2 | About 15 hours a week are available, with no exams before June                |
| A-3 | This is a portfolio project, with a possible pilot later                      |
| A-4 | One developer works alone                                                     |
| A-5 | The developer has used React and Node.js, a little TypeScript, and no PostGIS |

## Out of scope

- Ambulance dispatch, or any promise about response times
- Live hospital beds, doctors or capacity
- Volunteers responding to violence or threats
- Volunteers under 18
- Medical diagnosis or treatment advice from AI
- iPhone volunteer app, wearables, voice activation and hotspot prediction

## Open questions

| ID   | Question                                                                                         | Needed by        |
| ---- | ------------------------------------------------------------------------------------------------ | ---------------- |
| OQ-1 | What went wrong for real people who needed help like this? Ask three people                      | Week 1           |
| OQ-2 | How many anonymous SOS requests should one device or network address be allowed?                 | Week 2           |
| OQ-3 | How long can an accepted volunteer be silent before the search restarts?                         | Week 3           |
| OQ-4 | How does a volunteer reset a forgotten password? Render's free plan blocks the usual email ports | Week 3           |
| OQ-5 | Which licence should the repository use, if it becomes public?                                   | Showcase         |
| OQ-6 | Are volunteers legally protected outside road accidents? This needs a lawyer                     | Before any pilot |
