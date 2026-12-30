/** Run against a local, already-running Next.js server with npx playwright test scripts/browser.spec.ts --workers=1.
 *  BROWSER_BASE=https://www.seeklon.com runs the same checks against production. */
import { test, expect } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { paths, sections } from '../components/recruitment/pages'
import { roles } from '../lib/recruitment/catalog'

const base = process.env.BROWSER_BASE || 'http://localhost:' + (process.env.BROWSER_PORT || '3000')
test.use({
  baseURL: base, locale: 'fr-FR',
  // Classe ces appels en tests internes dans la mesure d’usage, y compris en production.
  extraHTTPHeaders: { 'x-seeklon-test': '1' },
  launchOptions: { executablePath: process.env.CHROMIUM_PATH },
})

test('Registre MCP sur seeklon.com, preuve directe et redirection des autres pages', async ({ request }) => {
  const local = ['localhost', '127.0.0.1'].includes(new URL(base).hostname)
  test.skip(!local && new URL(base).hostname !== 'www.seeklon.com', 'Domaine de prévisualisation')
  const origin = local ? base : 'https://seeklon.com'
  const options = {
    headers: { Host: 'seeklon.com', Accept: 'text/plain', 'User-Agent': 'mcp-registry/1.0' },
    maxRedirects: 0, timeout: 10000,
  }
  const proof = await request.get(origin + '/.well-known/mcp-registry-auth', options)
  expect(proof.status()).toBe(200)
  expect(proof.headers().location).toBeUndefined()
  expect(proof.headers()['content-type']).toMatch(/^text\/plain(?:;|$)/i)
  expect(await proof.text()).toEqual(readFileSync('public/.well-known/mcp-registry-auth', 'utf8'))
  for (const path of ['/', '/documentation/mcp?a=1', '/.well-known/mcp/server.json', '/.well-known/mcp-registry-auth-extra']) {
    const response = await request.get(origin + path, options)
    expect(response.status(), path).toBe(307)
    expect(response.headers().location).toBe('https://www.seeklon.com' + path)
  }
})

for (const width of [360, 768, 1440]) {
  test('Créer et récupérer un brouillon à ' + width + ' px', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-write', 'clipboard-read'])
    await page.setViewportSize({ width, height: 900 })
    const errors: string[] = []
    const events: string[] = []
    const privateText = 'MISSIONPRIVEE'
    page.on('pageerror', e => errors.push(e.message))
    await page.route('**/*', route => {
      const request = route.request()
      const url = new URL(request.url())
      const body = request.postData() || ''
      if ((request.url() + body).includes(privateText)) errors.push('Texte transmis')
      if (url.pathname === '/api/recruitment') events.push(body)
      return url.origin === base || url.protocol === 'data:' ? route.continue() : route.abort()
    })
    await page.goto('/outils-recrutement?metier=comptable&modele=2')
    const job = page.getByLabel('Métier', { exact: true })
    await expect(job).toHaveValue('Comptable')
    await expect(page.getByLabel('Situation par défaut')).toHaveValue('1')
    await job.fill('vigile')
    await page.getByRole('option', { name: 'Agent de sécurité', exact: true }).click()
    await expect(job).toHaveValue('Agent de sécurité')
    await job.fill('python')
    await job.press('Enter')
    await expect(job).toHaveValue('Développeur Python')
    await page.getByLabel('Expérience').selectOption({ label: 'Senior' })
    await page.getByLabel('Contrat').selectOption({ label: 'Alternance' })
    await expect(page.getByLabel('Expérience')).toHaveValue('')
    await page.getByLabel('Contrat').selectOption({ label: 'CDI' })
    await page.getByLabel('Expérience').selectOption({ label: 'Senior' })
    await page.getByLabel('Secteur').fill('Finance')
    await page.getByLabel('Taille de l’entreprise', { exact: true }).selectOption({ label: 'PME' })
    await page.getByLabel('Lieu et organisation').fill('Paris')
    await page.getByLabel('Missions', { exact: true }).fill(privateText)
    await page.getByLabel('Compétences indispensables').fill('Python et SQL')
    await page.getByRole('button', { name: 'Générer mon offre' }).click()
    const result = await page.getByLabel('Offre générée').inputValue()
    for (const field of [privateText, 'Python et SQL', 'Paris', 'Finance', 'PME', 'CDI', 'Senior']) expect(result).toContain(field)
    await page.getByRole('button', { name: 'Copier', exact: true }).click()
    await expect(page.getByRole('status')).toContainText('Offre copiée')
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(result)
    const download = page.waitForEvent('download')
    await page.getByText('Exporter .txt').click()
    expect((await download).suggestedFilename()).toBe('developpeur-python.txt')
    const signup = page.locator('main a[href*="utm_content=generator"]')
    await expect(signup).toHaveAttribute('href', /^https:\/\/app\.seeklon\.com\/register\?/)
    expect(await signup.getAttribute('href')).not.toContain(privateText)
    expect(events).toHaveLength(0)
    for (const path of ['', '/metiers/agent-securite', '/modeles-offres-emploi/agent-securite', '/modeles-emails-recrutement']) {
      if (path) await page.goto(path)
      await expect(page.locator('h1')).toHaveCount(1)
      expect(await page.locator('article').first().evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true)
    }
    expect(errors).toEqual([])
  })
}

test('Titres, données structurées, canonicals, liens et sitemap', async ({ request }) => {
  test.setTimeout(180_000)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  const titles = new Set<string>()
  const descriptions = new Set<string>()
  const blog = new Set<string>()
  const routes = [...Object.keys(sections).map(section => '/' + section), ...roles.flatMap(r =>
    ['/metiers/' + r.slug, '/modeles-offres-emploi/' + r.slug])]
  const valid = new Set([...routes, '/mcp', '/documentation/mcp'])
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.seeklon.com').replace(/\/$/, '')
  for (const path of routes) {
    const response = await request.get(path, { headers: { 'Accept-Language': 'en' } })
    expect(response.status(), path).toBe(200)
    const html = await response.text()
    expect(html.match(/<h1(?: |>|\n)/g), path).toHaveLength(1)
    expect(html).toContain('BreadcrumbList')
    expect(html).not.toContain('JobPosting')
    expect(html).toContain('rel="canonical" href="' + origin + path + '"')
    const title = html.match(/<title>(.+?)<\/title>/)?.[1]
    const description = html.match(/name="description" content="([^"]+)"/)?.[1]
    expect(title && !titles.has(title), path).toBe(true)
    expect(description && !descriptions.has(description), path).toBe(true)
    titles.add(title!)
    descriptions.add(description!)
    expect(html.includes('noindex'), path).toBe(!paths.includes(path))
    expect(sitemap.includes('<loc>' + origin + path + '</loc>'), path).toBe(paths.includes(path))
    for (const match of Array.from(html.matchAll(/<a [^>]*href="(\/[^"?#]*)/g))) {
      if (match[1].split('/')[1] in sections) expect(valid.has(match[1]), path + ' → ' + match[1]).toBe(true)
      if (match[1].startsWith('/blog/')) blog.add(match[1])
    }
  }
  // Liens vers les articles de référence du blog et fichiers machines hors index.
  expect(blog.size).toBeGreaterThanOrEqual(6)
  for (const href of Array.from(blog)) expect((await request.get(href)).status(), href).toBe(200)
  for (const file of ['/api/metiers', '/api/metiers/comptable', '/openapi.json', '/llms.txt', '/.well-known/mcp/server.json']) {
    const response = await request.get(file)
    expect(response.status(), file).toBe(200)
    expect(response.headers()['x-robots-tag'], file).toBe('noindex')
    expect(sitemap.includes(origin + file + '<'), file).toBe(false)
  }
  expect((await request.get('/metiers/metier-inexistant')).status()).toBe(404)
  expect((await request.get('/en/metiers')).status()).toBe(404)
})
