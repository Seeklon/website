const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const port = Number(process.env.PORT || 3000),
  base = 'http://localhost:' + port,
  signup = 'https://app.seeklon.com/register'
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
          return r.fulfill({ contentType: 'text/javascript', body: "window.offAtStart = window['ga-disable-G-TEST123456']" })
        }
        if (u.startsWith(signup + '?')) {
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
      await p.locator('a[href="#template-3-invitation-to-a-first-interview-phone-or-video"]').click()
      await copy.nth(2).click()
      assert((await p.evaluate(() => navigator.clipboard.readText())).startsWith('Subject:'))
      if (width == 390) await p.locator('header nav button[aria-expanded]').first().click()
      await p.locator('a[hreflang="fr"]:visible').first().click()
      await p.waitForURL(base + '/blog/templates-emails-recrutement')
      await p.waitForSelector('html[lang=fr]')
      assert((await ctx.cookies()).some((c) => c.name === 'NEXT_LOCALE' && c.value === 'fr'))
      assert.equal(ga, 0)
      await p.goto(base + '/blog/ats-pour-pme?private=privateTest&utm_source=lettre&utm_medium=email&utm_campaign=janvier-2027&utm_term=privateTest@mail.fr#secret', {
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
      // Google's script must start switched off, or it counts the arrival page a second time.
      assert.equal(await p.evaluate(() => window.offAtStart), true)
      let data = await events()

      assert(!JSON.stringify(data).includes('privateTest'))
      assert.equal(data.filter((x) => x[1] === 'blog_to_commercial').length, 1)
      const views = data.filter((x) => x[1] === 'page_view').map((x) => x[2])
      assert.equal(views.length, 2)
      // The campaign goes with the first view only, on the clean address.
      assert.equal(
        views[0].page_location,
        base + '/blog/ats-pour-pme?utm_source=lettre&utm_medium=email&utm_campaign=janvier-2027',
      )
      assert.equal(views[1].page_location, base + '/product')
      assert.deepEqual(views.map((x) => x.content_group), ['article', 'product'])
      assert.deepEqual(
        data.filter((x) => x[1] === 'section_change').map((x) => [x[2].from_group, x[2].to_group]),
        [['article', 'product']],
      )
      const target = p.locator(`main a[href^="${signup}"]`).first()
      assert.match(
        await target.getAttribute('href'),
        /\?utm_source=lettre&utm_medium=email&utm_campaign=janvier-2027&utm_content=product-hero_fr$/,
      )
      await target.click()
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
      // The MCP address opened in a browser counts as its documentation, never as a 404.
      await p.goto(base + '/mcp?gclid=privateClick')
      await p.waitForFunction(() => window.dataLayer?.some((x) => x[1] === 'page_view'))
      await p.getByRole('button', { name: 'Copier l’adresse' }).click()
      assert.match(await p.evaluate(() => navigator.clipboard.readText()), /^https:\/\/[^/]+\/mcp$/)
      await p.getByRole('button', { name: 'Copier la configuration' }).click()
      assert(JSON.parse(await p.evaluate(() => navigator.clipboard.readText())).mcpServers.seeklon.url)
      data = await events()
      assert(!JSON.stringify(data).includes('privateClick'))
      const mcp = data.find((x) => x[1] === 'page_view')[2]
      assert.equal(mcp.page_path, '/documentation/mcp')
      assert.equal(mcp.content_group, 'mcp_docs')
      assert.equal(mcp.page_location, base + '/documentation/mcp?utm_source=google&utm_medium=cpc')
      assert.deepEqual(
        data.filter((x) => x[1] === 'mcp_copy').map((x) => [x[2].item, x[2].method]),
        [['endpoint', 'button'], ['config', 'button']],
      )
      assert.match(await p.locator(`main a[href^="${signup}"]`).first().getAttribute('href'), /utm_content=mcp_docs_fr$/)
      await p.goto(base + '/outils-recrutement?metier=comptable')
      await p.waitForFunction(() => window.dataLayer?.some((x) => x[1] === 'page_view'))
      await p.getByLabel('Missions', { exact: true }).fill('privateTest')
      await p.getByRole('button', { name: 'Générer mon offre' }).click()
      await p.getByRole('button', { name: 'Copier', exact: true }).click()
      await p.waitForTimeout(300)
      data = await events()
      assert(!JSON.stringify(data).includes('privateTest'))
      for (const name of ['generator_open', 'generator_generate', 'generator_copy'])
        assert.equal(data.filter((x) => x[1] === name && x[2].job_role === 'comptable').length, 1, name)
      const plain = await b.newPage({
        javaScriptEnabled: false,
        viewport: { width, height: 844 },
        locale: 'en-GB',
      })
      await plain.route('**/*', (r) => (r.request().url().startsWith(base) ? r.continue() : r.abort()))
      for (const path of ['/product', '/en/blog/recruitment-email-templates']) {
        await plain.goto(base + path, { waitUntil: 'domcontentloaded' })
        assert(await plain.locator('h1').isVisible())
        assert(await plain.locator(`main a[href^="${signup}?utm_source=seeklon_website"]`).first().isVisible())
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
