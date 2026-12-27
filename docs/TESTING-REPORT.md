# Testing report

28 December 2026. Production build on a Windows 11 laptop, tested with Chrome on that machine. **Nothing here was measured on the live domain or on a real phone.**

## Results

| Check | Result |
|---|---|
| Production build | 26 pages plus 404, sitemap, robots.txt and llms.txt |
| Automated tests (`npm test`) | 27 of 27 pass |
| Code checks (`npm run lint`) | Clean |
| Every page at phone and desktop size (`audit pages`) | 54 views: no accessibility violations found by axe, no sideways scrolling, no console errors |
| Every page at 320, 768 and 1024 px wide | No sideways scrolling |
| Browser flows (`audit flows`) | 42 of 42 pass: 3D and its fallbacks, menus, search, article filters, all eight brand tools, the phone action bar, scrolling, and the forms |
| A failed send | The form says the message was not sent and keeps the text |
| Cookie consent, with a dummy Analytics ID (tested on the first version; the code has not changed) | Nothing sent before a choice or after Decline. One page view per page after Accept |
| Known vulnerabilities in production packages (`npm audit`) | None |

One fault was found and fixed late: a visitor who scrolled before the page had fully started was sent back to the top. The flow checks now cover it.

Automated accessibility tools find only part of all possible issues. A screen reader test by a person is still worthwhile.

## Lighthouse

Simulated phone on slow 4G, and desktop. One run each, on a laptop that was 42 to 52% busy with other programs when checked.

| Page | Device | Performance | Accessibility | Best practices | SEO | LCP | CLS | Blocking time |
|---|---|---|---|---|---|---|---|---|
| Home | Phone | 68 | 100 | 100 | 100 | 2.5 s | 0 | 3,150 ms |
| Home | Desktop | 70 | 100 | 100 | 100 | 0.7 s | 0 | 990 ms |
| Poeage Builders | Phone | 68 | 100 | 100 | 100 | 2.2 s | 0 | 4,300 ms |
| Poeage Builders | Desktop | 73 | 100 | 100 | 100 | 0.6 s | 0 | 820 ms |
| Article | Phone | 72 | 100 | 100 | 100 | 0.8 s | 0 | 2,030 ms |
| Article | Desktop | 70 | 100 | 100 | 100 | 0.2 s | 0 | 1,130 ms |
| Contact | Phone | 71 | 100 | 100 | 100 | 0.8 s | 0 | 2,540 ms |
| Contact | Desktop | 83 | 100 | 100 | 100 | 0.2 s | 0 | 370 ms |

- **LCP and CLS meet their targets** (2.5 s and 0.1) on all four pages. The home page on a phone is right at the LCP limit.
- **The performance score is not where it should be, and blocking time is the reason.** This needs a second measurement on a quiet computer or the live site before anyone relies on it.
- **What we know about the blocking time.** In a trace, the largest task was a wait of 265 to 509 ms that used no processor time: Chrome waiting for its own graphics process. The phone simulation multiplies it by four. The first version of the site showed the same wait when measured in turn with this one on the same day (home page on a phone: 710 to 3,390 ms for the first version, 1,870 to 3,770 ms for this one). On a quieter day the first version had scored 86 with 480 ms.
- **What the new design costs.** About 80 ms more script time on a simulated phone, as far as it could be measured.
- **INP** (target 200 ms) needs real visitors and has not been measured.
- **Lighthouse does not include 3D.** It starts on the first mouse or key action, or after four quiet seconds.

To settle it, run [PageSpeed Insights](https://pagespeed.web.dev/) on the preview address after the first deployment.

## Acceptance criteria

| # | Criterion | Status |
|---|---|---|
| 1 | Homepage responsive | Pass at 320, 390, 768, 1024 and 1440 px |
| 2 | Eight brand pages work | Pass |
| 3 | Navigation links work | Pass, including the brand menu, search and phone menu |
| 4 | Unique metadata | Pass, tested on every page |
| 5 | Canonical URLs | Pass |
| 6 | Sitemap valid | Pass. Not yet submitted to Google |
| 7 | robots.txt correct | Pass |
| 8 | Structured data validates | **Partly.** Our tests pass. Google's and Schema.org's validators need a public address |
| 9 | Content crawlable | Pass, readable with JavaScript off |
| 10 | Internal links work | Pass |
| 11 | Redirects verified | Pass on the Node server. Recheck on the live host |
| 12 | No accidental noindex | Pass |
| 13 | Mobile performance tested | **Partly.** Tested in simulation. Loading speed passes; blocking time needs a repeat on a quiet machine. Real phones not tested |
| 14 | 3D fallback works | Pass |
| 15 | Contact forms work | **Partly.** Works in testing. Needs your email or database settings, then a real test |
| 16 | Spam protection configured | Trap field, timing, origin and rate limit are active. Turnstile needs your keys |
| 17 | Analytics configured | **Partly.** Code tested. Needs your ID |
| 18 | Search Console ready | Pass. Needs your verification value |
| 19 | Corporate information verified | **Partly.** See the open questions in [CONTENT-VERIFICATION.md](CONTENT-VERIFICATION.md) |
| 20 | No fabricated statistics or testimonials | Pass |
| 21 | Production build succeeds | Pass |
| 22 | Deployment documented | Pass, see [DEPLOYMENT.md](DEPLOYMENT.md) |

## Not tested

- The enquiry function running on Vercel
- A real mail server, PostgreSQL server or Turnstile key. The database code was tested on PGlite, an embedded PostgreSQL
- Safari, Firefox, and real iPhones or Android phones
- Screen readers

## Run it again

```bash
npm run build && npm test && npm run lint
ENQUIRY_LOG_FILE=.data/enquiries.jsonl TRUST_PROXY=0 npm start   # keep this running
npm run audit pages
npm run audit flows
npm run audit lighthouse                                         # on its own
```
