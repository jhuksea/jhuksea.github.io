---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/events.astro"]
---

# Home page

Scope: the home page, `src/pages/index.astro`. Visitor mode: Persuade.

## Audience and job

A Johns Hopkins student deciding whether this group is worth their time, usually on a phone.

- Action: email the group to get on the Spring 2027 interest list. The interest form link does not exist yet; when it does, it replaces the email as the button's destination through `src/data/site.json`.
- Proof and content on hand: the five planned Spring 2027 events (months only, no dates), the current board (names and positions), the official KSEA seal, and the national association's 1971 founding.
- Constraints: no event photos, no headshots, no confirmed dates, join process unsettled, logo rules from the YG visual guide (seal stays a perfect circle, unaltered, on white or a pale ground).
- Not published: board emails, KSEA login IDs, budgets, funding sources, expected attendance.

## Direction contract

THESIS: The category standard, chosen by the user and played straight. A student-society home page with one job: get a Hopkins student onto the Spring 2027 interest list. It refuses stock photography and invented proof; the real programme, the real board and the real seal carry it.

OWN-WORLD: White ground, deep navy ink, and KSEA seal blue as the brand colour: filled buttons, links, one full-width blue join band, and pale blue tint panels. One second colour, used once: Johns Hopkins Spirit Blue as a marker stroke behind the word "Hopkins" in the H1, added at the user's request (2026-11-27) to tie the page to Hopkins. Archivo bold headings with tight tracking over Hanken Grotesk body. 8px-radius buttons, 14px-radius panels with hairline borders, one soft offset shadow.

STORY: The visitor learns this is KSEA's student group at Hopkins, that regular programming begins in Spring 2027 with five named events, who runs it, and that it belongs to a national association founded in 1971. They email the group to join the interest list.

FIRST VIEWPORT: Nav bar with the seal, the group name, section links and a Join button. Left: the H1 "KSEA at Hopkins" on two lines at 96px with "Hopkins" on its Spirit Blue marker stroke (shortened from "Korean-American scientists and engineers at Hopkins" at the user's request on 2026-11-27; the full association name moved into the subcopy), two lines of subcopy naming the association with its initials K, S, E, A set bold (user request, 2026-11-27), the primary button "Join the interest list" and a secondary link to the events. Right: the official blue KSEA seal, large and circular, on a pale blue panel. Below: a three-card row linking to About, Spring events and Board.

SIGNATURE INTERACTION AND MOTION: The join action is a working composed email (subject and a short template prefilled) with a copy-address fallback that confirms inline. Motion is one orchestrated hero entrance from a visible default (copy rises, the seal settles, the marker stroke sweeps in behind "Hopkins"), plus quick state transitions on controls; reduced motion removes the entrance.

FORM: The category standard, the standing exit the user chose on the decision page; it was not on the ordered grounded list. seed:e1ec77f04bb23059. Quality bar named by the user: professional society sites (SASE, SWE), top student organisation sites (HopHacks, HackMIT), and peer KSEA groups. The chosen sketch is `.impeccable/mocks/decision/canon.html`.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Resolved after the first review

- Registration: the user confirmed on 2026-11-27 that the group is officially registered with national KSEA and that the site may say so. The national-association heading stands.
- Positioning: the user confirmed four statements for use on the site: access to national KSEA programs, the tie to the KSEA Baltimore chapter, health-field students included, and no major requirement.
- Sources: the board duty lines, "summer break after May" and "mentorship opportunities" all come from the user's roster and activity-plan screenshots. The three program URLs resolved (HTTP 200) on 2026-11-27.

## Changes after sign-off (user requests, 2026-11-27)

- The About section was cut to about half its words, with key phrases bold in Ink.
- The board entries gained headshot slots (initials until a photo is added).
- The events section on the home page is now a five-step timeline (month, short name) and each step links to the event's entry on a new dedicated page, `src/pages/events.astro` (`/events/`), which carries the full titles, descriptions and date status. The header, footer and join band are shared by both pages (`src/layouts/Base.astro`, `src/components/JoinBand.astro`).

- The hero image slot now holds a credited photograph of Gilman Hall (Chris Rycroft, CC BY 2.0, cropped) in place of the KSEA seal, at the user's request. The FIRST VIEWPORT line above predates this: read "the official blue KSEA seal, large and circular, on a pale blue panel" as "a photograph of Gilman Hall filling the panel, with its credit line beneath". The seal stays in the header and footer.

## Unresolved

- Interest form URL.
- Event dates, times and locations.
- Vice President.
- Instagram and other social accounts; none is linked.
