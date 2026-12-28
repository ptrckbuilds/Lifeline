# Roadmap

The dates depend on working assumptions A-1 and A-2 in [REQUIREMENTS.md](REQUIREMENTS.md#working-assumptions). If the start moves, every date moves with it.

## V1: 4 to 31 January 2027

| Week          | Goal                                         | Requirements                                           | Finished when                                                                                             |
| ------------- | -------------------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| 1 (4–10 Jan)  | Foundation                                   | None                                                   | A deployed page reads one row from the database, and tests run on every push                              |
| 2 (11–17 Jan) | One SOS from start to finish                 | FR-01, FR-02, FR-03, FR-04, FR-07, FR-09, FR-16, FR-17 | An SOS sent from a phone is accepted on a laptop, and the phone shows it                                  |
| 3 (18–24 Jan) | The right people, alerted in the right order | FR-05, FR-06, FR-10, FR-18                             | Unapproved volunteers are never alerted, and a search with no acceptances tells the caller at 90 seconds  |
| 4 (25–31 Jan) | Proof and demo                               | FR-08, FR-19, then any Should items                    | A 50-volunteer simulated run passes, a mid-search restart loses nothing, and a 3-minute demo video exists |

If time runs short, drop items in this order: FR-22, FR-21, FR-20, FR-14. Never drop FR-17, FR-18 or the role tests.

## After V1

| Stage                 | Dates in 2027   | Builds                                                                                                       | Finished when                                                                                                                                  |
| --------------------- | --------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Volunteer Android app | 1 Feb – 14 Mar  | Loud alerts, one-tap availability, position sent only when an alert arrives                                  | 200 test alerts have gone to at least 3 locked phones of different brands, and the share that rang within 10 seconds is published. Target: 95% |
| Trust and privacy     | 15 Mar – 18 Apr | Saved contacts by email, reports and suspension if not done, access log, account deletion, location deletion | A written security review has no open serious issue, and a test proves deletion                                                                |
| Reliability study     | 19 Apr – 16 May | Failure tests, load tests, larger simulator                                                                  | A chart shows how many volunteers a campus needs at different acceptance rates                                                                 |
| AI and first aid      | 17 May – 6 Jun  | FR-12, FR-13                                                                                                 | Accuracy is published on at least 200 hand-labelled messages, and switching AI off changes no SOS timing                                       |
| Showcase              | 7 – 20 Jun      | Public demo mode, case study, sessions with 5 people                                                         | A stranger can run the demo and understand the project alone                                                                                   |

FR-11 and FR-15 have no date yet.

## Pilot

A pilot with real people is a separate decision after June. It needs a written agreement with a partner, answers from a lawyer, a clinician's review, always-on hosting with someone on call, and enough checked volunteers.
