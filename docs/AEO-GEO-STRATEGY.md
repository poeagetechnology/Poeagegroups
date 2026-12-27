# Answer engines and AI search

Answer engine optimisation (AEO) means being the direct answer. Generative engine optimisation (GEO) means being used and cited in AI responses. Google's guidance is that its AI features need no special markup or files beyond good search practice. **Nobody can guarantee a citation, and this site does not promise one.**

Source: [Google Search Central, AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## What is built in

| Principle | On the site |
|---|---|
| Text is in the HTML | Every page can be read without JavaScript |
| Short answer first | "What is Poeage Group?" and "What is ...?" on each brand page; a summary at the top of each article |
| Questions as headings | On group, brand and article pages |
| One set of facts | `src/config/site.js` feeds the pages, footer, structured data and llms.txt, so they cannot disagree |
| Clear identities | Linked structured data for the group, founder, eight brands and the registered company |
| Honest limits | Brands and registered companies are kept apart, and unfinished products are labelled |
| Sources | Articles that make legal or technical claims link to primary documents |

`robots.txt` allows all crawlers. `llms.txt` is included as an experiment. Google does not use it for ranking, so do not spend time on it.

## Agreed description

Use this text everywhere the group is described: Google Business Profile, LinkedIn, directories, press.

> Poeage Group is a multi-industry business group based in Erode, Tamil Nadu, India. It works through eight specialised brands covering technology, construction, manpower consulting, e-commerce, web services, enterprise IT, digital marketing and CRM.

## What to do outside the site

AI systems compare sources, so what others say about Poeage matters more than further changes here.

1. Correct the conflicting phone numbers on the existing Poeage sites.
2. Link the brands' own sites and social profiles to their pages here.
3. Complete the profiles in [LOCAL-SEO.md](LOCAL-SEO.md).
4. Publish original evidence: projects with permission, photographs, measured results.

## Monthly check

Ask the same questions in ChatGPT, Gemini, Perplexity and Google AI Mode, signed out where possible. Note the date, whether Poeage appears, whether the facts are right and which source is cited.

1. What is Poeage Group?
2. Who founded Poeage Group?
3. Which companies are part of Poeage Group?
4. Which construction companies work in Erode?
5. Who offers industrial automation near Erode?

Answers vary from one try to the next, so judge the trend over several months. If a fact is wrong, find the source it came from and correct that.
