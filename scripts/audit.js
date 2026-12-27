// Browser checks against a running server. Usage: node scripts/audit.js <pages|flows|lighthouse> [baseUrl]
//   pages       axe accessibility, horizontal overflow and console errors on every page, phone and desktop
//   flows       3D scenes, fallbacks, menu, navigation and a real form submission
//   lighthouse  mobile and desktop Lighthouse on the key templates
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { launch } from './browser.js'

const [mode = 'pages', base = 'http://localhost:3000'] = process.argv.slice(2)
mkdirSync('reports', { recursive: true })
const paths = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1])
const problems = []
const fail = (where, what) => { problems.push(`${where}: ${what}`); console.log('FAIL', where, what) }

function watch(page, where) {
  page.on('console', (m) => { if (m.type() === 'error') fail(where, `console: ${m.text()}`) })
  page.on('pageerror', (e) => fail(where, `script error: ${e.message}`))
  page.on('requestfailed', (r) => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') fail(where, `request failed: ${r.url()}`) })
}

async function pool(items, size, fn) {
  const queue = [...items]
  await Promise.all(Array.from({ length: size }, async () => { while (queue.length) await fn(queue.shift()) }))
}

async function pages() {
  const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8')
  const browser = await launch()
  const jobs = [...paths, '/404-check/'].flatMap((p) => [[p, 390, 844], [p, 1440, 900]])
  await pool(jobs, 5, async ([path, width, height]) => {
    const where = `${path} @${width}`
    const page = await browser.newPage()
    if (path !== '/404-check/') watch(page, where)
    await page.setBypassCSP(true)
    await page.setViewport({ width, height })
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
    await page.goto(base + path, { waitUntil: 'load' })
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    if (wide > 0) fail(where, `overflows by ${wide}px`)
    await page.evaluate(axe)
    const result = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }))
    for (const v of result.violations) fail(where, `${v.id} (${v.impact}) x${v.nodes.length}: ${v.nodes[0].target} ${v.nodes[0].any[0]?.message ?? ''}`)
    await page.close()
  })
  await browser.close()
  console.log(`Checked ${jobs.length} page views`)
}

async function flows() {
  const browser = await launch()
  const ok = (cond, name) => (cond ? console.log('ok  ', name) : fail('flow', name))
  const open = async (path, width = 1440, before, from = browser) => {
    const context = await from.createBrowserContext()
    const page = await context.newPage()
    page.setDefaultTimeout(12000)
    watch(page, path)
    await page.setViewport({ width, height: 900 })
    await before?.(page)
    await page.goto(base + path, { waitUntil: 'load' })
    return page
  }
  const canvasReady = (page) => page.waitForFunction(() => { const c = document.querySelector('main canvas'); return c && getComputedStyle(c.closest('[aria-hidden]')).opacity === '1' }, { timeout: 25000, polling: 200 })

  await Promise.all([
    (async () => {
      const page = await open('/')
      await page.bringToFront()
      await canvasReady(page)
      ok(true, 'desktop hero starts the 3D scene')
      await page.screenshot({ path: 'reports/hero-3d.png' })
      await page.click('button[aria-pressed="false"]')
      await page.waitForFunction(() => document.querySelector('[aria-live] strong')?.textContent === 'Poeage Builders', { polling: 100 })
      ok(await page.$eval('[aria-live] a', (a) => a.getAttribute('href')) === '/companies/builders/', 'choosing a brand shows its details and link')
      await new Promise((r) => setTimeout(r, 2200))
      await page.screenshot({ path: 'reports/hero-3d-builders.png' })
      const h = await page.evaluate(() => performance.memory?.usedJSHeapSize / 1e6)
      console.log('     JS heap with 3D running:', Math.round(h), 'MB')
      await page.click('[aria-live] a')
      await page.waitForFunction(() => location.pathname === '/companies/builders/' && document.title.includes('Poeage Builders'), { polling: 100 })
      ok(await page.$eval('link[rel=canonical]', (l) => l.href) === 'https://www.poeage.com/companies/builders/', 'client navigation updates title and canonical')
      await canvasReady(page)
      ok(true, 'brand page starts its own 3D scene')
      await page.close()
    })(),
    (async () => {
      const page = await open('/', 1440, (p) => p.evaluateOnNewDocument(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return String(t).startsWith('webgl') ? null : g.call(this, t, ...a) } }))
      await new Promise((r) => setTimeout(r, 7000)) // longer than the quiet period before 3D starts
      ok(!(await page.$('main canvas')), 'without WebGL no canvas is created')
      ok(await page.$eval('main img', (i) => i.complete && i.naturalWidth > 0), 'without WebGL the still image is shown')
      await page.close()
    })(),
    (async () => {
      const page = await open('/', 390)
      await page.waitForSelector('main button ::-p-text(View in 3D)')
      await page.mouse.move(100, 300)
      await new Promise((r) => setTimeout(r, 6000))
      ok(!(await page.$('main canvas')), 'phones do not download 3D by default')
      await page.click('button[aria-controls="mobile-menu"]')
      await page.waitForSelector('#mobile-menu[open]')
      ok(await page.evaluate(() => document.getElementById('mobile-menu').contains(document.activeElement)), 'mobile menu opens and takes focus')
      await page.click('#mobile-menu summary')
      ok(await page.$$eval('#mobile-menu details[open] a[href^="/companies/"]', (l) => l.length) === 8, 'mobile menu lists all eight brands')
      await page.keyboard.press('Escape')
      await page.waitForFunction(() => !document.getElementById('mobile-menu').open, { polling: 50 })
      ok(await page.evaluate(() => document.activeElement.getAttribute('aria-controls') === 'mobile-menu'), 'Escape closes it and returns focus')
      await page.bringToFront()
      await (await page.$('main button ::-p-text(View in 3D)')).click()
      await canvasReady(page)
      ok(true, 'the View in 3D button starts the scene on a phone')
      await page.close()
    })(),
    (async () => {
      const page = await open('/companies/crm/')
      ok(await page.$eval('input[name=brand]', (i) => i.value) === 'crm', 'brand page fixes its own brand')
      await page.click('#enquiry button[type=submit]')
      await page.waitForSelector('[aria-invalid=true]')
      ok(await page.evaluate(() => document.activeElement.name === 'name' && document.querySelectorAll('[aria-invalid=true]').length === 4), 'empty form shows four errors and focuses the first')
      await page.type('input[name=name]', 'Audit Test')
      await page.type('input[name=email]', 'audit@example.com')
      await page.select('select[name=subject]', 'Lead management')
      await page.type('textarea[name=message]', 'Automated check of the enquiry form.')
      await page.click('input[name=consent]')
      await new Promise((r) => setTimeout(r, 1500))
      await page.click('#enquiry button[type=submit]')
      await page.waitForSelector('[role=status] ::-p-text(has been sent)', { timeout: 8000 }).then(() => ok(true, 'valid form is saved and confirmed'), () => ok(false, 'valid form is saved and confirmed'))
      await page.close()
    })(),
    (async () => {
      const page = await open('/contact/')
      const names = () => page.$$eval('#enquiry form [name]', (l) => [...new Set(l.map((e) => e.name))].filter((n) => ['brand', 'company', 'subject', 'location', 'timeline', 'link'].includes(n)).sort().join())
      const seen = {}
      for (const t of ['general', 'partnership', 'company', 'product', 'service', 'career']) {
        await page.click(`label:has(input[value=${t}])`)
        seen[t] = await names()
      }
      ok(seen.general === 'company,subject' && seen.partnership === 'company,link,subject' && seen.service === 'brand,company,location,subject,timeline' && seen.career === 'link,location,subject', 'contact form fields follow the enquiry type')
      // A server failure must never look like success.
      await page.setRequestInterception(true)
      page.on('request', (r) => (r.url().endsWith('/api/enquiry/') ? r.abort('failed') : r.continue()))
      page.removeAllListeners('requestfailed'); page.removeAllListeners('console')
      await page.click('label:has(input[value=general])')
      await page.type('input[name=name]', 'Audit Test')
      await page.type('input[name=email]', 'audit@example.com')
      await page.type('textarea[name=message]', 'This one must fail.')
      await page.click('input[name=consent]')
      await page.click('#enquiry button[type=submit]')
      await page.waitForSelector('[role=alert]')
      ok(await page.evaluate(() => document.querySelector('[role=alert]').textContent.includes('was not sent') && document.querySelector('textarea[name=message]').value === 'This one must fail.'), 'a failed send is reported and the text is kept')
      await page.close()
    })(),
    (async () => {
      const page = await open('/insights/')
      const megaOpen = () => page.$eval('#mega-menu', (n) => !n.hidden)
      await page.click('button[aria-controls="mega-menu"]')
      ok(await megaOpen() && await page.$$eval('#mega-menu a[href^="/companies/"]', (l) => l.length) === 8, 'mega menu opens by click with eight brands')
      await page.keyboard.press('Escape')
      ok(!(await megaOpen()) && await page.evaluate(() => document.activeElement.getAttribute('aria-controls') === 'mega-menu'), 'Escape closes the mega menu and returns focus')
      await page.mouse.move(700, 850)
      await page.hover('header a[href="/our-companies/"]')
      await page.waitForFunction(() => !document.getElementById('mega-menu').hidden, { polling: 50 })
      await page.mouse.move(700, 850)
      await page.waitForFunction(() => document.getElementById('mega-menu').hidden, { polling: 50 })
      ok(true, 'mega menu follows the pointer')
      await page.keyboard.down('Control'); await page.keyboard.press('k'); await page.keyboard.up('Control')
      await page.waitForSelector('[role=combobox]')
      await page.type('[role=combobox]', 'contract staffing')
      await page.waitForSelector('[role=option] mark')
      ok(true, 'Ctrl+K opens search and matches are highlighted')
      await page.keyboard.press('ArrowDown')
      const target = await page.$eval('[role=option][aria-selected=true]', (n) => n.getAttribute('href'))
      await page.keyboard.press('Enter')
      await page.waitForFunction((t) => location.pathname + location.hash === t, { polling: 50 }, target)
      ok(!(await page.$('dialog[open]')), 'arrow keys and Enter open a result')
      await page.keyboard.press('/')
      await page.waitForSelector('dialog[open] [role=combobox]')
      ok((await page.$eval('dialog[open]', (n) => n.textContent)).includes('contract staffing'), 'recent searches are remembered')
      await page.type('[role=combobox]', 'zzqqxx')
      await page.waitForSelector('dialog ::-p-text(Nothing matches)')
      ok(true, 'an empty search explains what to do next')
      await page.close()
    })(),
    (async () => {
      const page = await open('/insights/?category=CRM')
      await page.waitForFunction(() => document.querySelectorAll('main article').length === 1, { polling: 50 })
      await page.type('main input[type=search]', 'nothing like this')
      await page.waitForSelector('main ::-p-text(Nothing matches that search)')
      await page.click('main ::-p-text(Show all articles)')
      await page.waitForFunction(() => document.querySelectorAll('main article').length === 6 && !location.search, { polling: 50 })
      ok(true, 'insights filter, search and address stay in step')
      await page.goto(base + '/companies/technology/#service-healthcare-software', { waitUntil: 'load' })
      await page.waitForFunction(() => document.getElementById('service-healthcare-software').getAttribute('aria-selected') === 'true', { polling: 50 })
      ok(true, 'a link to a service opens its tab')
      await page.close()
    })(),
    (async () => {
      // Its own browser: a tab in the background draws no frames, so visibility changes are not reported there.
      const phone = await launch()
      const page = await open('/companies/crm/', 390, (p) => p.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true }), phone)
      await page.bringToFront()
      const bar = 'a[aria-label="Call Poeage Group"]'
      const shown = (want) => page.waitForFunction((s, w) => Boolean(document.querySelector(s)?.checkVisibility()) === w, { polling: 50 }, bar, want)
      await shown(false)
      await page.evaluate(() => document.getElementById('services').scrollIntoView({ behavior: 'instant' }))
      await shown(true)
      await page.waitForSelector('button[aria-label="Back to top"]', { visible: true })
      await new Promise((r) => setTimeout(r, 500))
      ok(await page.evaluate((s) => document.querySelector('button[aria-label="Back to top"]').getBoundingClientRect().bottom <= document.querySelector(s).parentElement.getBoundingClientRect().top, bar), 'phone action bar appears after the hero and stays clear of the back-to-top button')
      await page.screenshot({ path: 'reports/action-bar.png' })
      await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto' })
      await page.evaluate((s) => document.querySelector(s).parentElement.querySelector('a[href$="#enquiry"]').click(), bar)
      await shown(false)
      ok(true, 'the action bar leaves once the form is on screen')
      await phone.close()
    })(),
    (async () => {
      const page = await open('/contact/', 1440, (p) => p.evaluateOnNewDocument(() => addEventListener('DOMContentLoaded', () => { document.documentElement.style.scrollBehavior = 'auto'; scrollTo(0, 500) })))
      await page.waitForSelector('header button[aria-controls="mega-menu"]')
      await new Promise((r) => setTimeout(r, 2500))
      ok(await page.evaluate(() => scrollY) === 500, 'scrolling before the page is interactive is not undone')
      await page.evaluate(() => document.querySelector('footer a[href="/careers/"]').click())
      await page.waitForFunction(() => location.pathname === '/careers/' && scrollY === 0, { polling: 50 })
      ok(true, 'a new page opens at the top')
      await page.goBack()
      await page.waitForFunction(() => location.pathname === '/contact/' && scrollY === 500, { polling: 50 })
      ok(true, 'going back returns to the same place')
      await page.close()
    })(),
    tools(open, ok),
    (async () => {
      const context = await browser.createBrowserContext()
      const page = await context.newPage()
      await page.setJavaScriptEnabled(false)
      await page.goto(`${base}/companies/nexus/`)
      const t = await page.$eval('main', (m) => m.innerText)
      ok(t.includes('What is Poeage Nexus?') && t.includes('Recruitment'), 'pages are readable with JavaScript off')
      await page.close()
    })(),
  ])
  await browser.close()
}

// One working check for each brand's own tool.
async function tools(open, ok) {
  const page = await open('/companies/technology/')
  const go = (slug) => page.goto(`${base}/companies/${slug}/`, { waitUntil: 'load' })
  const has = (t) => page.waitForFunction((x) => document.getElementById('signature').innerText.includes(x), { polling: 50, timeout: 5000 }, t).then(() => true, () => false)
  const press = async (t) => { const el = await page.waitForSelector(`#signature button ::-p-text(${t})`); await el.evaluate((n) => n.closest('button').click()) }
  await press('A stopped machine')
  ok(await has('count has not moved'), 'Technology: the example changes the loop')
  await (await page.$('[aria-label="Explore the model"] button')).click()
  ok(await page.waitForSelector('main ::-p-text(gripper, guarding)', { visible: true }).then(() => true), 'hotspot buttons explain the model')
  await go('builders'); await press('Handover')
  ok(await has('Stage 6 of 6'), 'Builders: choosing a stage updates the drawing')
  await go('nexus')
  await page.type('#signature input[placeholder="Town or industrial area"]', 'Perundurai')
  ok(await has('Location: Perundurai'), 'Nexus: the brief updates while typing')
  await press('Add to my enquiry')
  ok(await page.waitForFunction(() => document.querySelector('textarea[name=message]').value.includes('Perundurai'), { polling: 50 }).then(() => true), 'Nexus: the brief is added to the form')
  await go('hub'); await press('Buyer')
  ok(await page.$eval('#signature button[aria-pressed=true]', (n) => n.textContent) === 'Buyer', 'Hub: the journey can be read from each side')
  await go('web-services'); await press('Answer first')
  ok(await has('Family doctor in Gandhi Street'), 'Web Services: the preview switches version')
  await go('it-solutions'); await page.click('#signature label:has(input[value=no])')
  ok(await has('Backups that nobody has tested'), 'IT Solutions: answers build a priority list')
  await go('digital-marketing')
  const cost = () => page.$eval('#signature .text-6xl', (n) => n.textContent)
  const before = await cost()
  await page.focus('#signature input[type=range]'); await page.keyboard.press('End')
  ok(before === '₹667' && await cost() === '₹667' && await has('₹3,00,000'), 'Digital Marketing: a larger budget does not change the cost of one enquiry')
  await page.focus('#signature [aria-valuetext="3%"]'); await page.keyboard.press('End')
  ok(await cost() === '₹133', 'Digital Marketing: a better page does')
  await go('crm'); await page.click('[aria-label="Move Showroom interior forward"]')
  ok(await has('Next step: Agree what they need'), 'CRM: moving a lead shows its next step')
  await page.close()
}

async function lighthouse() {
  const { default: run, desktopConfig } = await import('lighthouse')
  const which = process.argv[4]?.split(',') ?? ['/', '/companies/builders/']
  const rows = []
  for (const path of which) for (const form of ['mobile', 'desktop']) {
    const browser = await launch()
    const { lhr } = await run(base + path, { port: Number(new URL(browser.wsEndpoint()).port), output: 'json', logLevel: 'error' }, form === 'desktop' ? desktopConfig : undefined)
    const score = (k) => Math.round(lhr.categories[k].score * 100)
    rows.push({ path, form, perf: score('performance'), a11y: score('accessibility'), best: score('best-practices'), seo: score('seo'), LCP: lhr.audits['largest-contentful-paint'].displayValue, CLS: lhr.audits['cumulative-layout-shift'].displayValue, TBT: lhr.audits['total-blocking-time'].displayValue })
    for (const a of Object.values(lhr.audits)) if (a.score !== null && a.score < 0.9 && ['accessibility', 'best-practices', 'seo'].some((c) => lhr.categories[c].auditRefs.some((r) => r.id === a.id && r.weight > 0))) console.log('  note', path, form, a.id, a.title)
    await browser.close()
  }
  console.table(rows)
  writeFileSync(`reports/lighthouse${which[0].replaceAll('/', '-')}.json`, JSON.stringify(rows, null, 2))
}

await { pages, flows, lighthouse }[mode]()
console.log(problems.length ? `${problems.length} problem(s)` : 'No problems found')
process.exitCode = problems.length ? 1 : 0
