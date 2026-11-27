# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Astro with static output, deployed to GitHub Pages by a GitHub Actions workflow. The user left the choice to the agent (2026-11-27). Chosen because the site is static, GitHub Pages is the host, and events and the board roster change every year: both live as Markdown or data files that a new board can edit in the GitHub web UI without touching layout code. Node is available locally for preview.

The repository is `jhuksea/jhuksea.github.io`, a GitHub user site served from the root URL `https://jhuksea.github.io/`. No base path is needed.

## Users

Primary: prospective members. Johns Hopkins students deciding whether to join the group. (Confirmed by the user.)

Other audiences exist (current members, prospective board members, sponsors and speakers, national KSEA and the Baltimore chapter) but none was named as a priority. Do not design for them ahead of the primary user.

## Product Purpose

The website of KSEA JHU YG Group: the Johns Hopkins student group of the Korean-American Scientists and Engineers Association (KSEA), in its Young Generation (YG) program.

Regular programming begins in Spring 2027, per the group's annual activity plan (no events are planned for August to December 2026, and the group breaks for the summer after May).

Success, as confirmed by the user, is a visitor doing either of two things:

1. Finding an upcoming event and attending it.
2. Joining the group.

The site replaces an abandoned Wix site whose content stops around 2020–21.

## Positioning

Confirmed by the user on 2026-11-27. All four may be stated on the site:

- **National network.** The group is the Hopkins campus group of a national association founded in 1971, and members get access to national KSEA programs and conferences beyond campus (UKC, Katalyst, IMPACTs, YGF/YPF).
- **Baltimore chapter tie.** The group works with the local KSEA Baltimore chapter, whose members are working scientists and engineers.
- **Health fields included.** The group is for pre-med and health-field students as well as science and engineering students, which reflects Hopkins rather than a generic engineering club.
- **No major requirement.** Any Hopkins student can join, regardless of major.

What a neighboring Hopkins club could not truthfully copy is the combination: a Korean-American STEM and health community on campus that is also the local door into a 55-year-old national association and its Baltimore chapter.

## Operating Context

- Visitors are students. The old site pointed to Instagram (`@jhuksea`) and the Student Involvement Fair as the ways people keep up with and discover the group; treat arrival from those as likely but unconfirmed.
- The board changes every academic year, so the roster and the events list are rewritten yearly by people who did not build the site.
- National YG program dates change every year and are published on the national YG board site, not by the group.

## Capabilities and Constraints

Confirmed:

- The group is officially registered with national KSEA (user, 2026-11-27), and the site may say so. The national YG board's 2026–27 list of registered YG groups did not include Johns Hopkins when checked on 2026-11-27; the user's position is that the list is out of date.
- The site must show upcoming events in a way that lets a student attend.
- The site must give a path to joining the group.
- Content is in English only.
- Hosting is GitHub Pages; there is no server, database, or login.

Open decisions (do not invent answers):

- **How a student joins.** The full join process is not settled. Confirmed for now (2026-11-27): a student gets on an interest list, by an interest form whose link does not exist yet, or by email to `jhukseayg@gmail.com`. The form URL goes in `src/data/site.json` (`joinUrl`) when it exists.
- **Event dates, times and places.** The Spring 2027 plan has months only.
- **Vice President.** Not yet named.
- **Social accounts.** The old site listed an Instagram account and a Facebook page. Whether they are still active is unconfirmed, so the site links neither. The old `ksea.yg.jhu` Gmail address is superseded by `jhukseayg@gmail.com`.
- **Custom domain.** The old `jhuksea.com` domain no longer resolves. No custom domain is planned unless the user says so.

Terminology:

- **Display name**: "KSEA JHU YG Group" (confirmed by the user). The national YG visual guide requires "YG Group", not "YG Chapter" or "KSEA Group".
- **Ygnite**: spelled this way, never "YGnite" or "YGNITE" (national YG visual guide).
- **KSEA**: Korean-American Scientists and Engineers Association (national, non-profit, founded 1971).
- **YG**: Young Generation, KSEA's umbrella term for students, entrepreneurs, and early-career professionals in STEM and adjacent fields.
- **YG group / YG chapter**: a campus-based student group within KSEA.
- **UKC**: US–Korea Conference, KSEA's annual flagship event.
- **Katalyst**: KSEA's undergraduate leadership conference.
- **IMPACTs**: KSEA's industry career program for post-graduates.
- **YGF/YPF**: Young Generation Forum / Young Professional Forum.

## Brand Commitments

- **Logo files** are in `KSEA Logos/`. The site uses the blue seal, `Copy of KSEA-Logo_iCon_PNGOnly.png`, copied to `src/assets/ksea-seal.png`.
- **Logo rules are binding** (user, 2026-11-27), from the KSEA YG Social Media Visual Guide (January 2023, `KSEA Logos/YG Social Media Visual Guide.pptx`): keep the logo a perfect circle; the blue seal is the official logo with a transparent background; the black seal is the versatile logo with a transparent background; `KSEA-LOGO.jpg` is for white backgrounds only.
- **The guide's colors and fonts are not binding for the website** (user, 2026-11-27). They are a social-media palette (orange, brown, red, blue, purple) and League Spartan, Poppins and Montserrat.
- **Conventional look, chosen on purpose.** Offered three distinctive directions, the user chose the category standard: a conventional student-organization site executed well. The quality bar they named is professional society sites (SASE, SWE), top student organization sites (HopHacks, HackMIT), and peer KSEA groups. Do not steer later surfaces toward a novelty concept.
- **Hero image.** The home page's image slot holds a photograph of Gilman Hall on the Homewood campus. The user first chose the KSEA seal for it, then asked on 2026-11-27 to replace the seal with "any JHU photo". The photo is "Gilman Hall and the Keyser Quad" by Chris Rycroft, CC BY 2.0, from Wikimedia Commons, stored cropped at `src/assets/gilman-hall.jpg`; the licence requires a credit, which sits in the home page footer (the user asked on 2026-11-27 for no caption under the photo). It shows the campus and is not presented as a group event. The seal remains in the header, footer and icons.

## Evidence on Hand

Supplied by the user on 2026-11-27:

- Logo and brand files, in `KSEA Logos/`.
- The current board roster (as a screenshot): President Minseo Choi, Vice President to be decided, Treasurer Hyunwoo Zong, Secretary Yeonwoo Chung, Public Relations Director Yoojin Nam, with a description of each position. Recorded in `src/data/board.json`.
- The 2026–27 activity plan (as a screenshot): five Spring 2027 events, one per month from January to May, with descriptions. Recorded in `src/data/events.json`.

Internal details in those screenshots that the site must not publish: board members' email addresses and KSEA login IDs, expected attendance, budgets, and funding sources.

Absences that future work must not fabricate:

- **Event photos.** The user did not list any as available. Do not use stock photos presented as the group's events. The one sourced photograph on the site is the credited campus photo in the home page hero.
- **Board headshots.** None supplied.
- **Event dates and locations.** None set yet. The 2020–21 events found online are not current and must not be reused.
- **Member counts, testimonials, sponsors, dues, and awards.** None is confirmed.
- **Founding year.** The old site says the group was founded in 2012; unconfirmed by the user.

Reference sources: the old chapter site at `https://kseaygjhu.wixsite.com/website`, the national YG board site at `https://sites.google.com/view/yg-group-leaders`, and `https://www.ksea.org`.

## Product Principles

1. **Serve the student who has not joined yet.** Every decision is tested against a Hopkins student deciding whether this group is worth their time.
2. **A visitor leaves with a next step.** The two outcomes that matter are attending an event and joining; nothing on the site should compete with them.
3. **Only what is true this year.** The old site failed by going stale. Show current, real content, and leave a section out rather than fill it with invented or outdated material.
4. **A new board can keep it alive.** Yearly updates to events and the roster must be possible by editing content files, without understanding the site's code.
