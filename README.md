# KSEA JHU YG Group website

The website of KSEA JHU YG Group, the Johns Hopkins student group of the Korean-American Scientists and Engineers Association. It is published at https://jhuksea.github.io/.

The site is built with [Astro](https://astro.build) and deployed by GitHub Pages every time a change is pushed to the `main` branch.

## Updating the content

Everything that changes from year to year lives in three small files in `src/data/`. You can edit them on github.com (open the file, click the pencil icon, commit) and the site rebuilds in a minute or two.

### Events: `src/data/events.json`

Each event looks like this:

```json
{
  "id": "january",
  "month": "January",
  "short": "Info session",
  "title": "Spring Membership Drive & Information Session",
  "description": "One or two sentences about the event.",
  "date": "",
  "place": "",
  "link": ""
}
```

- `date`: leave as `""` to show "Date to be announced". Once the date is set, write it as `"2027-01-28"` (year-month-day).
- `place`: optional, for example `"Gilman 50"` or `"Zoom"`. Shown next to the date.
- `link`: optional RSVP or details link. Leave as `""` if there isn't one.
- `short`: two or three words for the timeline on the home page.
- `title` and `description`: the full name and details, shown on the events page.
- `id`: a short lowercase name with no spaces. It becomes the link to that event, for example `https://jhuksea.github.io/events/#january`.

### Board: `src/data/board.json`

One entry per position, with `role`, `name`, `photo` and `does` (one sentence on what the position does). Leave `name` as `""` for an unfilled position and it shows "To be announced".

To add a headshot:

1. Crop the photo square, at least 400 by 400 pixels, and save it as a JPG under about 200 KB.
2. Upload it to the `public/board/` folder, for example `public/board/minseo-choi.jpg`.
3. Set that person's `photo` to `"/board/minseo-choi.jpg"` (note: it starts with `/board/`, without `public`).

While `photo` is `""`, the slot shows the person's initials.

### Site settings: `src/data/site.json`

- `email`: the group's contact address.
- `joinUrl`: the interest form link. While it is `""`, the join buttons open an email to the group. Paste the form link here and they open the form instead.
- `term`: the term shown in headings, for example `"Spring 2027"`.
- `boardYear`: the academic year shown above the board, for example `"2026–27"`.

Do not publish board members' personal email addresses, KSEA login IDs, budgets or funding details.

## Running it on your computer

You need [Node.js](https://nodejs.org) 22.23 or newer.

```sh
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:4321). `npm run build` produces the finished site in `dist/`.

## Publishing

1. Push to `main`.
2. The first time only: in the repository on github.com, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The **Deploy to GitHub Pages** workflow builds and publishes the site. Its progress is under the **Actions** tab.

## Where things are

- `src/pages/index.astro`: the home page.
- `src/pages/events.astro`: the events page.
- `src/layouts/Base.astro`: the header and footer shared by every page.
- `src/components/JoinBand.astro`: the blue "Join the interest list" band.
- `src/styles/global.css`: all styles.
- `src/assets/ksea-seal.png`: the official KSEA seal. Keep it circular and unaltered.
- `src/assets/gilman-hall.jpg`: the photo at the top of the home page. It is by Chris Rycroft and licensed CC BY 2.0, which requires the credit shown in the home page's footer. If you replace it with the group's own photo, also update `heroPhoto` at the top of `src/pages/index.astro` and remove the credit at the bottom of that file.
- `public/`: fonts, favicon and the link-preview image.
- `KSEA Logos/`: the original logo files. (The national YG visual guide is kept out of this repository because it contains personal email addresses.)
- `PRODUCT.md`: what the site is for and which facts are confirmed.
