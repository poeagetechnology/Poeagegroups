# Architecture

## Overview

```
src/data + src/config ──► React pages ──► vite build ──► prerender ──► dist/ (static HTML per page)
                                                                         │
visitor ──► HTML and still images first ──► React takes over ──► 3D loads later, if suitable
                                                                         │
                               enquiry form ──► /api/enquiry/ ──► PostgreSQL and/or email
```

- **Front end:** React 19, React Router, Vite, Tailwind CSS, JavaScript only.
- **Motion:** Framer Motion and CSS. Everything stops for visitors who ask for reduced motion.
- **3D:** Three.js with React Three Fiber and Drei, in one separately loaded file.
- **API:** one Express router. It runs inside `server/index.js` on a Node host, or as `api/enquiry.js` on Vercel.
- **Database:** PostgreSQL, one table. Optional: email alone is enough.

## Pages are real HTML

`npm run build` has three steps: the browser build, a server build into `.ssr/`, and `scripts/prerender.js`. The last one writes each route to its own file with its own title, description, canonical address and structured data. A crawler or a visitor without JavaScript gets the full text.

Each file in `src/pages/` exports:

| Export | Purpose |
|---|---|
| `Component` | The page |
| `handle.seo()` | Title, description, path, breadcrumbs and extra schema. The same function feeds the HTML build and in-browser navigation |
| `loader` | Only where a page can be missing or loads its text separately |
| `ErrorBoundary` | The not-found view for dynamic routes |

Unknown brands, articles and jobs return a real 404.

## Scrolling and in-page links

Pages can be read and scrolled before React takes over. `src/entry-client.jsx` stops the router from sending an early reader back to the top, and `scrollKey` in `Layout.jsx` stops it from undoing `#anchor` links. `audit flows` covers both.

## Design tokens

Colours, fonts, corner radii, shadows and easing are in the `@theme` block at the top of `src/styles.css`; timing and layer order are just below it. Change them there, not in components.

## Brand pages

All eight use `src/pages/Company.jsx`, but each is arranged by its own entry in `src/data/brand-extras.js`:

| Field | Effect |
|---|---|
| `hero` | One of five openings: `dark`, `plan`, `reverse`, `stack`, `split` |
| `order` | Which sections appear, in which order. The section menu follows it |
| `services` | How services are shown: `tabs`, `index`, `cards`, `carousel`, `bento`, `rows` or `hTabs` |
| `flow`, `why` | Style of the process and "Why choose" sections |
| `hotspots` | Three labelled points on the 3D model |

Each brand also has one working tool in `src/components/signature/`:

| Brand | Tool |
|---|---|
| Technology | `SignalLoop`: follow a signal from machine to decision |
| Builders | `BuildStages`: a house drawn stage by stage |
| Nexus | `BriefBuilder`: write a staffing brief and add it to the form |
| Hub | `MarketJourney`: one order seen by buyer, seller and platform |
| Web Services | `DevicePreview`: two versions of a sample page, on phone, tablet and desktop |
| IT Solutions | `RiskCheck`: answers become a priority list |
| Digital Marketing | `CostCalculator`: cost of one enquiry from budget, click price and page results |
| CRM | `PipelineDemo`: move sample leads and see the next step |

The tools run in the browser and store nothing. Their figures are labelled as examples or are the visitor's own.

## Search

`src/lib/search-index.js` builds the index from the same data as the pages, so new brands, services and articles appear without extra work. It is a plain text match in the browser, not AI, and the site does not claim otherwise. Recent searches stay on the visitor's device.

## Structured data

`src/lib/schema.js` builds one linked graph per page: Organization, WebSite, Person, WebPage and BreadcrumbList everywhere, plus Brand, Service, BlogPosting, LocalBusiness (Erode only) or JobPosting where they apply.

- There is no FAQPage markup. Google stopped showing FAQ results on 7 May 2026.
- No parent company relationship is declared until `registeredCompany.parentRelationshipVerified` is set to `true` in `src/config/site.js`. Do that only with documents that prove it.

## 3D

Every scene has a still image rendered from the same model. That image is what loads first and what is shown when 3D is unsuitable.

| Visitor | What happens |
|---|---|
| Desktop | 3D starts on the first mouse, key or scroll action, or after 4 quiet seconds |
| Phone, tablet, data saver or weak device | Still image with a "View in 3D" button. Nothing 3D downloads until it is pressed |
| Reduced motion setting, or no WebGL | Still image only |

Shaders compile in the background, and a scene stops drawing when it leaves the screen. Models are JSX in `src/three/models/`, so there are no model files to download. After changing one, run `npm run assets:render` to refresh the still images and social cards.

| Component | Role |
|---|---|
| `SceneSlot` | Decides between still image, button and live 3D |
| `SceneCanvas` | The canvas, camera and warm-up |
| `GroupHeroScene`, `CompanyEcosystem` | Homepage ring of eight brands |
| `BrandScene` | One brand model on its page |
| `Interactive3DViewer` | A brand model with its labelled points. The labels also work without 3D |
| `CorporateGlobe`, `Industry3DScene`, `InnovationScene` | About, industries and innovation scenes |

## Enquiry form

There are six enquiry types: general, partnership, company, product, service and career. `ENQUIRY_TYPES` in `src/lib/validate-enquiry.js` sets the fields each one shows and requires. The same rules run in the browser and on the server, and consent is required for all of them; its time is saved with the enquiry. The server also checks the request's origin, a hidden trap field, how fast the form was filled, a rate limit per address and, when configured, Cloudflare Turnstile.

An enquiry goes to every configured destination. The visitor sees success only if at least one accepted it. With none configured, the form says it could not send and shows the phone and email. The form also works without JavaScript.

## Redirects and security headers

`vercel.json` is the only place for these. Vercel reads it directly and the Express server reads the same file. The content security policy lists every outside domain the site may use, so a new embed or tracking tool must be added there.
