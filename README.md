# FSTSS Website

The official website of the Faculty of Science and Technology Student Society (FSTSS) at UWI St. Augustine. Students use it to see what is on, meet the council and find the links they need.

**Live site:** https://fstss-website.vercel.app

## What is on the site

| Page | What it does |
|---|---|
| Home | Latest event posters, a council preview and quick links |
| Events | A poster wall of upcoming and past events with type filters (Social, Sports, Community, Trip) and "Add to calendar" |
| About Us | What the society does and the 29-member 2026-2027 council, grouped by role |
| Map | The UWI St. Augustine campus map, viewable online or as a PDF |
| Resources | FST website, handbook, past papers and timetable finder |
| Contact | The Guild representative's details and the society's social media |

## Tech stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, with Bricolage Grotesque and Figtree fonts
- **Hosting:** Vercel, as a static export (no server or database)
- **Testing:** Vitest for unit tests, Playwright with axe-core for browser and accessibility tests
- **CI:** GitHub Actions runs lint, type check, unit tests, build and browser tests on every push and pull request
- **Analytics:** Vercel Web Analytics (turn it on in the Vercel project settings)

## Project layout

```
app/          Pages and layout (one folder per route)
components/   Header, footer, event poster wall, member cards
content/      The data you edit: events, council, links, contact details
lib/          Event date logic, calendar (.ics) export, event categories
hooks/        Small React hooks (today's date in Trinidad)
public/       Images, posters, team photos, campus map
tests/        Unit tests (tests/unit) and browser tests (tests/e2e)
```

## Updating content

Everything the council changes lives in `content/`. You do not need to touch any page code.

| To change | Edit |
|---|---|
| Events | `content/events.ts` |
| Council members | `content/council.json`, plus a photo in `public/assets/team/` |
| Quick links | `content/links.ts` |
| Contact details and social links | `content/site.ts` |

### Add an event

1. Save the poster (JPG, about 1080 px wide, under 300 KB) in `public/assets/posters/`.
2. Copy an existing block in `content/events.ts` and fill it in:

```ts
{
  title: "Welcome Back Lime",
  date: "2027-01-22",          // YYYY-MM-DD; add endDate for multi-day events
  time: "5:00 PM",
  location: "FST Grounds",
  description: "One or two sentences about the event.",
  category: "Social",          // Social, Sports, Community or Trip
  poster: "/assets/posters/welcome-back-lime.jpg",   // optional
},
```

3. Commit and push. Vercel redeploys on its own.

The poster is optional. An event without one gets a colour card with a large date, so the page never looks empty. Events move from "Upcoming" to "Past events" automatically using Trinidad time, which is checked in the visitor's browser so it is never out of date.

A unit test fails if an event has an invalid date or category, if a poster file is missing, or if a council photo is missing, so mistakes show up before they go live.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # unit tests
npm run lint       # code style
npm run typecheck  # TypeScript
npm run build      # static site into ./out
npm run test:e2e   # browser tests (run a build first)
```

Browser tests use Playwright's Chromium. If it is not installed, run `npx playwright install chromium`, or point `CHROME_PATH` at an existing Chrome.

## Quality checks

- Automated accessibility checks (WCAG 2.1 AA, via axe) on every page, on desktop and phone sizes
- Skip link, keyboard navigation, visible focus states and reduced-motion support
- No horizontal scrolling at phone width
- Posters and photos are lazy-loaded, and the large campus map is resized (about 600 KB preview instead of 4 MB)
- Share image and page metadata so links preview well in WhatsApp, Instagram and Facebook

## Deploying

The site is a static export, so any static host works. On Vercel, every push to `main` deploys to production and every pull request gets a preview link. `vercel.json` already points Vercel at the `out/` folder.

## Author

Built and maintained by Dillon Ganpat, [github.com/dillonganpat](https://github.com/dillonganpat).
