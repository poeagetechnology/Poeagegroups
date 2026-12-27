# Content guide

After any change: `npm run build`, `npm test`, then deploy. The build adds new pages to the sitemap by itself.

## Add an article

1. Add an entry to `src/data/articles/index.js`.

| Field | Notes |
|---|---|
| `slug` | Lowercase words with hyphens. Never change it after publishing without adding a redirect in `vercel.json` |
| `title` | The headline on the page |
| `seoTitle` | For search results, up to about 60 characters |
| `description` | 120 to 160 characters |
| `category` | One of `categories` at the top of the file |
| `brands` | One or more brand slugs. The first one supplies the picture |
| `keyword`, `intent` | For planning only; not shown. Update [the keyword map](KEYWORD-MAP.md) too |
| `published`, `updated` | `YYYY-MM-DD`. Change `updated` only when the content really changed |
| `minutes` | Reading time |

2. Add the text to `src/data/articles/bodies.js` under the same slug: a `summary` that answers the question in two or three sentences, the `blocks`, and `references`.

```js
blocks: [
  'A paragraph. Links look like [this](/companies/crm/).',
  { h: 'A question as a heading?' },
  { ul: ['Point', 'Point'] },
  { ol: ['Step', 'Step'] },
  { table: { head: ['A', 'B'], rows: [['1', '2']] } },
  { note: 'A short highlighted remark. Plain text only.' },
]
```

Legal, tax and safety claims need a primary source in `references` and a second reader.

The insights page, search and related links pick the article up by themselves. Page numbers appear from the tenth article.

## Add a vacancy

Add an entry to `jobs` in `src/data/company.js` only for a real, approved opening. It creates `/careers/<slug>/` with job markup for Google.

| Field | Example |
|---|---|
| `slug` | `site-engineer-erode` |
| `title` | `Site Engineer` |
| `location` | `Erode, Tamil Nadu` |
| `summary` | One sentence for the page and search results |
| `posted`, `validThrough` | `2027-01-15`, `2027-02-28` |
| `employmentType` | `FULL_TIME`, `PART_TIME`, `CONTRACTOR` or `INTERN` |
| `descriptionHtml` | The full job description as simple HTML, for the job markup |
| `blocks` | The same description as page blocks, as in articles |
| `brand` | Brand slug, for example `builders` |

The markup gives the Erode office as the workplace. For a job elsewhere, change `jobLocation` in `src/lib/schema.js` first. Remove the entry when the vacancy closes: expired job markup breaks Google's rules.

## Change a brand

- Names and one-line descriptions: `src/data/brands.js`
- Definition, services, use cases, questions, page title: `src/data/brand-details.js`
- Page arrangement, process steps, "what you receive", 3D labels and tool content: `src/data/brand-extras.js`. The options are listed in [ARCHITECTURE.md](ARCHITECTURE.md#brand-pages)
- When a brand's own website is live, set its `publicUrl` in `brand-details.js` to link to it

## Add a customer quote

The quotes section stays hidden until `src/data/testimonials.js` has an entry. Each needs `quote`, `name`, `role`, `company`, `brand` and `permission`, which records when and how the customer agreed. `npm test` fails without the permission note. Use the customer's own words.

## Change an industry

Edit `src/data/industries.js`: the typical problem, what the brands can do, and related services and articles. Describe what a brand offers. Mention past work in an industry only when you can show it.

## House rules

- Publish numbers, client names, certificates and reviews only with proof and permission.
- Say what a brand does today. Label anything unfinished as in development.
- Write the brand name in full on first use: "Poeage Builders", not "Builders".
- Do not describe the Chennai e-office as a branch.
- Do not make near-identical pages for different cities.
