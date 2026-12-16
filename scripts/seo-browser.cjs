const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const port = Number(process.env.PORT || 3000),
  base = 'http://localhost:' + port
;(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    for (const width of [390, 1440]) {
      const ctx = await b.newContext({
        viewport: { width, height: width == 390 ? 844 : 920 },
        locale: 'fr-FR',
        permissions: ['clipboard-read', 'clipboard-write'],
      })
      const p = await ctx.newPage()
      p.setDefaultTimeout(12000)
      let ga = 0,
        app = 0,
        errors = []
      p.on('pageerror', (e) => errors.push(e.message))
      await ctx.route('**/*', (r) => {
        let u = r.request().url()
        if (u.startsWith(base)) return r.continue()
        if (u.includes('googletagmanager')) {
          ga++
          return r.fulfill({ contentType: 'text/javascript', body: '/* test */' })
        }
        if (u === 'https://app.seeklon.com/register') {
          app++
          return r.fulfill({ status: 204 })
        }
        return r.abort()
      })
      await p.addInitScript(() => {
        window.perf = { lcp: 0, cls: 0 }
        new PerformanceObserver((l) =>
          l.getEntries().forEach((e) => (window.perf.lcp = Math.round(e.startTime))),
        ).observe({ type: 'largest-contentful-paint', buffered: true })
        new PerformanceObserver((l) =>
          l.getEntries().forEach((e) => {
            if (!e.hadRecentInput) window.perf.cls += e.value
          }),
        ).observe({ type: 'layout-shift', buffered: true })
      })
      const stats = async (path) => {
        await p.goto(base + path, { waitUntil: 'domcontentloaded' })
        await p.waitForTimeout(1400)
        console.log(
          width,
          path,
          await p.evaluate(() => [
            window.perf,
            document.documentElement.scrollWidth,
            document.querySelector('h1')?.innerText,
            performance
              .getEntriesByType('resource')
              .filter((e) => e.initiatorType === 'link' && e.name.includes('woff2')).length,
          ]),
        )
        assert(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
        if (process.env.SCREENSHOT_DIR)
          await p.screenshot({
            path:
              process.env.SCREENSHOT_DIR + '/seek-' + port + '-' + width + path.replaceAll('/', '-') + '.png',
          })
      }
      for (let path of ['/', '/product', '/en/blog/recruitment-email-templates']) await stats(path)

      assert.equal(ga, 0)
      await p
        .getByRole('button', { name: /Decline|Reject/ })
        .first()
        .click()
      const copy = p.getByRole('button', { name: 'Copy template' })
      assert.equal(await copy.count(), 12)
      await p.locator('a[href="#first-interview-invitation"]').click()
      await copy.nth(2).click()
      assert((await p.evaluate(() => navigator.clipboard.readText())).startsWith('Subject:'))
      if (width == 390) await p.locator('header nav button[aria-expanded]').first().click()
      await p.locator('a[hreflang="fr"]:visible').first().click()
      await p.waitForURL(base + '/blog/templates-emails-recrutement')
      await p.waitForSelector('html[lang=fr]')
      assert((await ctx.cookies()).some((c) => c.name === 'NEXT_LOCALE' && c.value === 'fr'))
      assert.equal(ga, 0)
      await p.goto(base + '/blog/ats-pour-pme?private=privateTest#secret', {
        referer: 'https://www.google.fr/search?q=privateTest',
      })
      await p.getByRole('button', { name: 'Cookies', exact: true }).click()
      await p.getByRole('button', { name: 'Accepter', exact: true }).click()
      await p.waitForTimeout(500)
      assert.equal(ga, 1)
      await p.locator('main a[href^="/product"]').first().click()
      await p.waitForURL('**/product*')
      await p.waitForTimeout(600)
      const events = () => p.evaluate(() => window.dataLayer?.map((x) => [x[0], x[1], x[2]]))
      let data = await events()

      assert(!JSON.stringify(data).includes('privateTest'))
      assert.equal(data.filter((x) => x[1] === 'blog_to_commercial').length, 1)
      assert.equal(data.filter((x) => x[1] === 'page_view').length, 2)
      await p.locator('main a[href="https://app.seeklon.com/register"]').first().click()
      await p.waitForTimeout(800)
      assert.equal(app, 1)
      await p.locator('main a[href="/contact"]').first().click()
      await p.waitForURL('**/contact')
      await p.waitForTimeout(600)
      data = await events()
      assert.equal(data.filter((x) => x[1] === 'signup_click').length, 1)
      assert.equal(data.filter((x) => x[1] === 'demo_click').length, 1)
      assert(!JSON.stringify(data).includes('register_success'))
      await p.getByRole('button', { name: 'Cookies', exact: true }).click()
      await p.getByRole('button', { name: 'Retirer', exact: true }).click()
      await p.waitForTimeout(300)
      assert(await p.evaluate(() => window['ga-disable-G-TEST123456'] === true))
      // Re-accepting on the same document must not attribute an unmeasured transition.
      await p.goto(base + '/blog/ats-pour-pme')
      const manage = async (name) => {
        await p.getByRole('button', { name: 'Cookies', exact: true }).click()
        await p.getByRole('button', { name, exact: true }).click()
      }
      await manage('Accepter')
      await p.waitForFunction(() => window.dataLayer?.some((x) => x[1] === 'page_view'))
      await manage('Retirer')
      for (const route of ['/about', '/product']) {
        await p
          .locator('footer a[href="' + route + '"]')
          .first()
          .click()
        await p.waitForURL(base + route)
        await p.waitForTimeout(300)
      }
      await manage('Accepter')
      await p.waitForFunction(() =>
        window.dataLayer?.some((x) => x[1] === 'page_view' && x[2].page_path === '/product'),
      )
      data = await events()
      assert.equal(data.filter((x) => x[1] === 'blog_to_commercial').length, 0)
      assert.equal(data.filter((x) => x[1] === 'page_view').at(-1)[2].page_referrer, '')
      const plain = await b.newPage({
        javaScriptEnabled: false,
        viewport: { width, height: 844 },
        locale: 'en-GB',
      })
      await plain.route('**/*', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()))
      for (const path of ['/product', '/en/blog/recruitment-email-templates']) {
        await plain.goto(base + path, { waitUntil: 'domcontentloaded' })
        assert(await plain.locator('h1').isVisible())
        assert(await plain.locator('main a[href="https://app.seeklon.com/register"]').first().isVisible())
      }
      assert.equal(await plain.locator('main pre').count(), 12)
      await plain.close()
      assert.deepEqual(errors, [])
      console.log('PASS', width)
      await ctx.close()
    }
  } finally {
    await b.close()
  }
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
