# Content verification

What the site states about Poeage, where each fact came from, and what someone at Poeage must confirm. Research was done on public pages on 28 December 2026.

## Confirm before launch

| # | Question | What the site says now | Where to change it |
|---|---|---|---|
| 1 | **Which phone number is right for the group?** The group and Nexus sites use 80568 89616. The Technology site uses 73580 39616. | +91 80568 89616 | `src/config/site.js` |
| 2 | **Is there a WhatsApp number?** The old site linked to 917358096160, which matches neither number above and may be a typing error. | No WhatsApp link | `src/config/site.js` |
| 3 | **Is Poeage Group a legal entity, and does it own Poeage Technology Private Limited?** Only that one company was found in public records. | Eight brands, one registered company, no ownership claim | `registeredCompany` in `src/config/site.js` |
| 4 | **Which brands are taking work today?** Only Technology and Nexus have a working website of their own. | Poeage Hub is described as in development. The others are described as offering their services | `src/data/brand-details.js` |
| 5 | **Are the service lists and "Why choose" points accurate for each brand?** They were written from your brief and the existing sites. | As published on each brand page | `src/data/brand-details.js` |
| 6 | **Is the milestone history right?** | 2023 start, 2024 AI, 2025 company and products, 2026 robotics | `milestones` in `src/data/company.js` |
| 7 | **Has a lawyer read the privacy, terms and cookie pages?** They are working drafts. | Published as written | `src/data/legal.js` |
| 8 | **Is there a co-founder?** An old code comment says "Added Co-Founder", but no name was found. | Not mentioned | `src/pages/Leadership.jsx` |
| 9 | **Do the vision, mission, values and philosophy say what the founder means?** They are drafts written for this site. | Published as written on the About page | `src/data/about.js` |
| 10 | **Do the process steps and "what you receive" lists match how each brand really works?** Customers may hold you to them. | As published on each brand page | `src/data/brand-extras.js` |
| 11 | **Is the industries page right?** It lists ten, including human resources and digital business, by what the brands offer. It claims no past clients. | Ten industries | `src/data/industries.js` |

## Facts and sources

| Fact | Source | Confidence |
|---|---|---|
| Founder: Mr. Gowrishankar Gunasekaran | Your brief, existing Poeage sites | Good |
| Office: 36A, Main Road, Kavandhapadi, Erode 638455 | Existing Poeage sites | Good |
| Chennai (Guindy) is an e-office, not a staffed branch | Your brief | Good; the site says so plainly |
| Poeage Technology Private Limited, CIN U62011TZ2025PTC035440, incorporated 26 July 2025, active | Tracxn company listing | Medium: check against the MCA certificate |
| Work began in 2023 | Poeage Technology site ("founded 2023") | Medium: earlier than incorporation, so the site describes the two separately |
| Social profiles | Links on the Poeage Technology site | Good; attached to that company, not to the group |

## Found but left out

These appear on existing Poeage sites with no evidence behind them. Publish them only with proof.

- Nexus: "20K+ workers", "30+ clients", 95% retention, ISO certification, a testimonial, and the logos of Ashok Leyland, Mahindra, L&T and Reliance
- Technology: counters of 70+, 100+ and 28
- The founder's education and earlier career

Showing another company's logo as a client also needs that company's permission.

## Problems on the existing websites

- **poeagedigitalmarketing.com** loads but shows meaningless text. Fix it or point it to the new brand page.
- **No response:** poeagebuilders.com, poeagehub.com, poeagewebservices.com, poeagewebservers.com, poeageitsolutions.com and poeagecrm.com. The new site does not link to them.
- **poeage.com** serves crawlers an almost empty page, and its robots.txt and sitemap.xml return HTML. The new site fixes both.

## Images

No founder portrait, project photographs or separate brand logos were supplied. Each brand is shown by an icon and its 3D model instead.

No photographs are shown, and no stock photos stand in for them. All 3D models are original, built in code for this site. Real photographs of the founder, the office and finished work would add more trust than any other change.
