# Deployment

## Before you start

- [ ] The questions in [CONTENT-VERIFICATION.md](CONTENT-VERIFICATION.md) are answered
- [ ] A lawyer has read the legal pages
- [ ] You have either SMTP details or a PostgreSQL database. **Without one, the enquiry form cannot send**
- [ ] The code is in a private Git repository (`git init`; `.env` is already ignored)

## Settings

Copy names from `.env.example`. Settings marked Build are baked in, so changing one needs a new build.

| Name | When | Needed? |
|---|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `MAIL_FROM`, `MAIL_TO` | Server | These, or `DATABASE_URL` |
| `DATABASE_URL` | Server | This, or the SMTP set. Both is best |
| `VITE_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` | Build / Server | Recommended. Set both or neither |
| `VITE_GA4_ID` **or** `VITE_GTM_ID` | Build | For analytics |
| `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` | Build | Optional |
| `TRUST_PROXY` | Server | Number of proxies in front of Node. Default 1 |
| `NODE_ENV=production` | Server | Yes on your own server. Vercel sets it |

`MAIL_FROM` must be an address your mail provider lets you send from, or messages will go to spam. Anything beginning with `VITE_` is visible to visitors, so never put a secret there.

## Option A: Vercel

The current poeage.com is hosted there, and `vercel.json` is ready.

1. Import the repository as a **new** project, so the old site stays available for rollback. Choose a Node.js version of 22.22 or newer.
2. Add the settings above for Production and Preview.
3. If you use a database, run `npm run db:migrate` from your computer with `DATABASE_URL` in `.env`. If the table already exists from the earlier version, run it again **immediately before** you deploy this one. The two versions save different enquiry types, so do not leave a gap between the steps.
4. Deploy, open the preview address and work through the launch checks. **Send a real enquiry**: the Vercel function has not been run on Vercel yet.
5. Move `www.poeage.com` and `poeage.com` from the old project to the new one. Make `www` the main domain and set `poeage.com` to redirect to it permanently.

The form's limit of five messages in ten minutes is counted separately in each running copy of the function. Turnstile or a Vercel Firewall rule on `/api/enquiry/` gives firm protection.

## Option B: your own server

```bash
npm ci
npm run build
npm run db:migrate          # only with a database
NODE_ENV=production npm start
```

Keep it running with systemd or PM2, and put Nginx or Caddy in front for HTTPS. The proxy must pass `Host`, `X-Forwarded-For` and `X-Forwarded-Proto`, and send `poeage.com` to `https://www.poeage.com` with a 301. Node already compresses responses and applies the redirects and headers in `vercel.json`.

## Launch checks

- [ ] `http://poeage.com`, `https://poeage.com` and `http://www.poeage.com` all reach `https://www.poeage.com/`
- [ ] `/sitemap.xml` and `/robots.txt` open as plain files
- [ ] A made-up address returns 404
- [ ] Old addresses redirect: `/aboutus`, `/contactus`, `/carriers`, `/companies`, `/faq`, `/product`, `/privacypolicy`, `/termsandconditions`
- [ ] An enquiry arrives in the inbox or database
- [ ] View source on a brand page shows its text
- [ ] The home page and a brand page pass [Google's Rich Results Test](https://search.google.com/test/rich-results) and the [Schema Markup Validator](https://validator.schema.org/)
- [ ] The link preview looks right when shared on WhatsApp and LinkedIn
- [ ] Tried on a real Android phone and an iPhone
- [ ] Preview addresses are not indexed by Google
- [ ] Sitemap submitted in Search Console

## Rollback

- **Vercel:** Deployments, choose the last good one, Instant Rollback. In the first days you can also move the domain back to the old project.
- **Own server:** keep the previous release folder and point the service back to it.

The database only ever gains rows, so rolling back the site loses no enquiries.

## Upkeep

| How often | What |
|---|---|
| Weekly | Confirm that enquiries are arriving |
| Monthly | `npm audit`, update packages, run the checks in [TESTING-REPORT.md](TESTING-REPORT.md) |
| When something closes or changes | Vacancies, phone, address, product status |
| As your privacy policy promises | Delete old enquiries |
