# Analytics and reporting

The site has the code for Google Analytics. **It collects nothing until you add your own ID**, and then only from visitors who accept the cookie banner.

## Set up

**1. Google Analytics 4**

1. In analytics.google.com, create a property with time zone India and currency INR, and a web stream for `https://www.poeage.com`.
2. In the stream's Enhanced measurement, open Page views, Advanced settings, and turn **off** "Page changes based on browser history events". The site sends its own page views, so leaving it on counts pages twice.
3. Copy the measurement ID (`G-...`) into `VITE_GA4_ID` and rebuild.
4. Mark `generate_lead` as a key event.

**Or Google Tag Manager.** Use `VITE_GTM_ID` **instead of** `VITE_GA4_ID`, never both. In the container, add a Google tag with automatic page views switched off, and GA4 event tags triggered by the custom events below. A tag for any other company also needs its domain added to the security policy in `vercel.json`.

The old site's code contained the ID `G-9F3GN1LRG3`. If you own that property and want its history, use it again.

**2. Google Search Console**

1. Add `poeage.com` as a **Domain** property and verify it with the DNS record Google gives you. Or put the HTML tag's value in `GOOGLE_SITE_VERIFICATION` and rebuild.
2. Submit `https://www.poeage.com/sitemap.xml`.
3. Inspect the home page and one brand page, and request indexing.

**3. Bing Webmaster Tools:** import the site from Search Console, or set `BING_SITE_VERIFICATION`.

## Events

| Event | When | Details sent |
|---|---|---|
| `page_view` | Each page, including in-site navigation | `page_location`, `page_title` |
| `generate_lead` | An enquiry was accepted by the server | `brand`, `form_type` (general, partnership, company, product, service or career) |
| `contact_click` | Phone, email or directions link pressed | `method`, `place` |
| `search` | A visitor searched the site | `search_term`, `results` (how many were found) |

Register `brand`, `form_type`, `method`, `place` and `results` as event-scoped custom dimensions in GA4 to use them in reports. Names, emails and messages are never sent. A search that contains an @ sign or five digits in a row is not sent either, in case it is an email or phone number.

## Check it works

1. Open the site in a private window. In the browser's network tab, no request goes to Google before a choice.
2. Press Accept. GA4's Realtime report shows the visit.
3. Visit a second page and send a test enquiry. Expect one `page_view` per page and one `generate_lead`.
4. On the cookie policy page, press "Change cookie choice". The banner opens again.

## Monthly report

First working week of each month. About an hour for one person.

| Question | Where | Record |
|---|---|---|
| Are people finding us? | Search Console, Performance | Clicks and impressions, with and without the word "poeage" |
| Which pages earn it? | Search Console, Pages | Top ten, and the biggest gains and losses |
| What do they look for and not find? | GA4, `search` events with 0 results | Topics worth a page or article |
| Do they get in touch? | The enquiries table or inbox | Enquiries per brand, and how many were genuine |
| Can Google read the site? | Search Console, Pages and Enhancements | Pages not indexed, and why |
| Is it fast for real visitors? | Search Console, Core Web Vitals | Phone results, once there is enough traffic |
| Do AI tools describe us correctly? | The check in [AEO-GEO-STRATEGY.md](AEO-GEO-STRATEGY.md) | Mentions, mistakes, sources |

End with three lines: what changed, why we think so, what we will do next. Compare with the same month last year once possible.

Count enquiries from the database or inbox, not from Analytics. Visitors who decline cookies are missing from Analytics, so its totals always run low.

```sql
SELECT date_trunc('month', created_at) AS month, coalesce(brand, 'general') AS brand, count(*)
FROM enquiries WHERE type <> 'career' AND status <> 'spam'
GROUP BY 1, 2 ORDER BY 1 DESC, 3 DESC;
```
