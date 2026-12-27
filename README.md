# Poeage Group website

The corporate website for Poeage Group: 26 pages built to plain HTML, with React, 3D models and interactive tools added in the browser, and a small API for the enquiry form.

## Run it

Needs Node.js 22.22 or newer.

```bash
npm install
cp .env.example .env   # fill in what you have; everything is optional for local work
npm run dev            # site on http://localhost:5173
npm run dev:api        # enquiry API on http://localhost:3000, in a second terminal
```

To run the real production build locally:

```bash
npm run build
npm start              # http://localhost:3000
```

## Commands

| Command | What it does |
|---|---|
| `npm run build` | Builds the browser code, then writes every page to HTML with its sitemap, robots.txt and llms.txt |
| `npm test` | 27 tests on the built pages and the API. Run `npm run build` first |
| `npm run lint` | Code checks |
| `npm run audit pages` | Accessibility, overflow and console errors on every page, phone and desktop. Needs `npm start` running and Chrome installed |
| `npm run audit flows` | 42 checks of 3D, fallbacks, menus, search, each brand's tool and the forms, including a failed send. Needs the same, with `ENQUIRY_LOG_FILE` set on the server |
| `npm run audit lighthouse` | Lighthouse on phone and desktop. Run it with nothing else busy |
| `npm run assets:render` | Re-renders the 3D still images and social cards after a model changes |
| `npm run db:migrate` | Creates or upgrades the enquiries table in PostgreSQL. Safe to run again |

## Where things are

| To change | Edit |
|---|---|
| Address, phone, email, founder, navigation | `src/config/site.js` |
| Brand names, services, questions, page titles | `src/data/brands.js`, `src/data/brand-details.js` |
| Brand page layout, process, 3D labels, tool content | `src/data/brand-extras.js` |
| Vision, mission, values, philosophy | `src/data/about.js` |
| Homepage story, innovation page | `src/data/story.js`, `src/data/innovation.js` |
| Customer quotes | `src/data/testimonials.js` (empty until you have real ones) |
| Articles | `src/data/articles/` |
| Vacancies, milestones, group questions, cities | `src/data/company.js` |
| Industries | `src/data/industries.js` |
| Privacy, terms and cookie text | `src/data/legal.js` |
| 3D models | `src/three/models/` |

## Documents

- [Content verification](docs/CONTENT-VERIFICATION.md): the source of each fact, and what needs sign-off **before launch**
- [Deployment](docs/DEPLOYMENT.md): going live, settings, launch checks, rollback
- [Architecture](docs/ARCHITECTURE.md): how the build, 3D and API work
- [Content guide](docs/CONTENT-GUIDE.md): adding articles, vacancies and brand changes
- [Keyword map](docs/KEYWORD-MAP.md) and [content strategy](docs/CONTENT-STRATEGY.md)
- [Answer engines and AI search](docs/AEO-GEO-STRATEGY.md) and [local SEO](docs/LOCAL-SEO.md)
- [Analytics and reporting](docs/ANALYTICS.md)
- [Testing report](docs/TESTING-REPORT.md)
