"""Audit the production server's initial HTML. Python 3.10+, no third-party packages."""
import hashlib
import json
import os
import re
import subprocess
from collections import Counter, defaultdict
from datetime import date
from html.parser import HTMLParser
from http.client import HTTPConnection
from itertools import product
from pathlib import Path
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree

origin = os.getenv("NEXT_PUBLIC_SITE_URL", "https://www.seeklon.com").rstrip("/")
port = int(os.getenv("PORT", "3000"))
errors = defaultdict(list)
# Sections published in French only (components/recruitment/pages.ts), with a sourced date.
french_only = re.compile(r"/(metiers|outils-recrutement|modeles-offres-emploi|fiches-de-poste|salaires"
                         r"|questions-entretien|modeles-emails-recrutement|documentation)(/|$)")
signup = "https://app.seeklon.com/register"


def check(condition, rule, detail):
    if not condition:
        errors[rule].append(detail)


def get(path, headers=None):
    connection = HTTPConnection("localhost", port, timeout=30)
    try:
        connection.request("GET", path, headers=headers or {})
        response = connection.getresponse()
        return response.status, response.headers, response.read().decode()
    finally:
        connection.close()


def path_of(url):
    return urlsplit(url).path or "/"


def locale(path):
    return "en" if path == "/en" or path.startswith("/en/") else "fr"


class Page(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.tags = defaultdict(list)
        self.ids = set()
        self.schema = {}
        self.title = ""
        self.main = False
        self.body_links = set()
        self.content = []
        self.active = None
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags[tag].append(attrs)
        if tag == "a" and self.main:
            self.body_links.add(attrs.get("href", ""))
        if tag == "main":
            self.main = True
        if tag == "script":
            self.active = "ignore"
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "title" or (tag == "script" and attrs.get("type") == "application/ld+json"):
            self.active = tag

    def handle_endtag(self, tag):
        if tag == "main":
            self.main = False
        if tag == self.active or tag == "script":
            self.active = None

    def handle_data(self, text):
        if self.main and not self.active and text.strip():
            self.content.append(text.strip())
        if self.active == "title":
            self.title += text
        if self.active == "script":
            data = json.loads(text)
            for item in data if isinstance(data, list) else [data]:
                assert item["@context"] == "https://schema.org"
                for node in item.get("@graph", [item]):
                    self.schema[node["@type"]] = node


def sitemap(name):
    status, _, text = get("/" + name)
    assert status == 200 and origin + "/" + name in robots
    root = ElementTree.fromstring(text)
    result = {}
    for entry in root:
        loc = entry.findtext("{*}loc")
        path = path_of(loc)
        check(loc.rstrip("/") == (origin + path).rstrip("/") and path not in result, "sitemap URL", loc)
        result[path] = entry.findtext("{*}lastmod")
    return result


status, _, robots = get("/robots.txt")
assert status == 200 and "Allow: /" in robots and "Disallow: /" not in robots
urls = sitemap("sitemap.xml")
assert set(sitemap("sitemap-video.xml")) == {"/product", "/en/product"}
# Cross-check discovery against sources, even when both the index and sitemap omit a post.
source = json.loads(subprocess.check_output(["node", "-e", """
const fs = require('node:fs')
const matter = require('gray-matter')
const articles = {}
for (const locale of ['fr', 'en']) {
  const dir = 'content/blog/' + locale
  for (const file of fs.readdirSync(dir).filter(name => name.endsWith('.md'))) {
    const { data } = matter.read(dir + '/' + file)
    const published = data.publishDate ?? data.date
    if (data.draft || published > new Date().toISOString().slice(0, 10)) continue
    const path = (locale === 'en' ? '/en' : '') + '/blog/' + file.slice(0, -3)
    articles[path] = [published, data.updatedDate || published, data.title]
  }
}
console.log(JSON.stringify(articles))
"""]))
check(set(source) == {p for p in urls if '/blog/' in p}, "published articles", set(source) ^ {p for p in urls if '/blog/' in p})
pairs = json.loads(Path("lib/article-pairs.json").read_text())
assert len(set(pairs.values())) == len(pairs)
reverse = {v: k for k, v in pairs.items()}
pages, graph = {}, defaultdict(set)
titles, descriptions = Counter(), Counter()
inventory = {}
pairs_found = 0
for path, modified in urls.items():
    status, headers, body = get(path)
    check(status == 200, "HTTP", (path, status))
    page = pages[path] = Page(body)
    tags = page.tags
    lang = locale(path)
    check(tags["html"] and tags["html"][0].get("lang") == lang, "lang", path)
    check(len(tags["h1"]) == 1, "h1", path)
    check(all("alt" in img for img in tags["img"]), "alt", path)
    meta = {m.get("name"): m.get("content", "") for m in tags["meta"]}
    rules = headers.get("X-Robots-Tag", "") + " ".join(meta.get(k, "") for k in ("robots", "googlebot", "bingbot"))
    check(not re.search(r"noindex|nofollow|\bnone\b", rules, re.I), "robots", path)
    fingerprint = [page.title, meta.get("description"), *page.content]
    inventory[path] = hashlib.sha256(json.dumps(fingerprint).encode()).hexdigest()
    titles[page.title] += 1
    descriptions[meta.get("description", "")] += 1
    canonical = [a["href"] for a in tags["link"] if a.get("rel") == "canonical"]
    check(len(canonical) == 1 and canonical[0].rstrip("/") == (origin + path).rstrip("/"), "canonical", path)
    alternates = {a["hreflang"]: a["href"].rstrip("/") for a in tags["link"] if "hreflang" in a}
    route = (path[3:] or "/") if lang == "en" else path
    fr = en = route
    if route.startswith("/blog/"):
        slug = route[6:]
        fr = "/blog/" + reverse.get(slug, slug)
        en = "/blog/" + pairs.get(slug, slug)
        data = page.schema.get("Article", {})
        check(data.get("mainEntityOfPage") == origin + path and data.get("inLanguage") == lang, "Article", path)
        expected = data.get("dateModified") or data.get("datePublished")
        check(source.get(path) == [data.get("datePublished"), expected, data.get("headline")], "editorial data", path)
        check(modified and modified[:10] == expected and expected <= date.today().isoformat(), "lastmod", path)
        check("BreadcrumbList" in page.schema, "BreadcrumbList", path)
    elif french_only.match(route):
        check(lang == "fr" and modified and modified[:10] <= date.today().isoformat(), "recruitment page", path)
        check("BreadcrumbList" in page.schema, "BreadcrumbList", path)
    else:
        check(not modified, "unsourced lastmod", path)
    en = "/en" + en.rstrip("/")
    targets = {key: value for key, value in {"fr": fr, "en": en}.items() if value in urls}
    if lang == "fr" and len(targets) == 2 and route.startswith("/blog/"):
        pairs_found += 1
    expected = {key: (origin + value).rstrip("/") for key, value in targets.items()}
    if "fr" in expected:
        expected["x-default"] = expected["fr"]
    check(alternates == expected, "hreflang", path)
    for key, value in targets.items():
        switches = [a.get("href") for a in tags["a"] if a.get("hreflang") == key]
        check(switches and all(href == value for href in switches), "language picker", (path, key))
    if route == "/":
        check({"Organization", "WebSite"} <= page.schema.keys(), "home schema", path)
        check(page.title.startswith("Seeklon") and page.title.count("Seeklon") == 1, "home title", page.title)
    if route == "/product":
        check({"VideoObject", "SoftwareApplication", "BreadcrumbList"} <= page.schema.keys(), "product schema", path)
    links = {a.get("href", "") for a in tags["a"]}
    check(any(href.startswith(signup) for href in links), "signup", path)
    for href in links:
        url = urlsplit(urljoin(origin + path, href))
        # Labels name the button that leads to the application. Between pages of the site they
        # would overwrite the source of the visit.
        if href.startswith(signup):
            check(re.search(rf"utm_source=seeklon_website&.*utm_content=[a-z_-]+_{lang}$", url.query), "signup UTM", (path, href))
        else:
            check("utm_" not in url.query or url.hostname not in ("www.seeklon.com", "app.seeklon.com"), "internal UTM", path)
        if url.netloc != urlsplit(origin).netloc:
            continue
        dest = url.path or "/"
        if Path("public" + dest).is_file():
            continue
        graph[path].add((dest, unquote(url.fragment)))

for counts, rule in [(titles, "title"), (descriptions, "description")]:
    for text, count in counts.items():
        check(text.strip() and count == 1, rule, (text, count))
# The two standalone French cards are linked from About, outside the editorial sitemap.
for card in ("/carte/thomas", "/carte/robin"):
    status, _, html = get(card)
    page = Page(html)
    check(status == 200 and page.tags["html"][0].get("lang") == "fr", "card", card)
    check(any(a.get("rel") == "canonical" and a.get("href") == origin + card for a in page.tags["link"]), "card canonical", card)
# Some recruitment pages stay reachable but out of the index (docs/recruitment/SEO.md).
unlisted = {}
for path, edges in graph.items():
    for dest, fragment in edges:
        if dest not in pages and french_only.match(dest):
            if dest not in unlisted:
                status, _, html = get(dest)
                unlisted[dest] = status == 200 and 'content="noindex' in html
            check(unlisted[dest], "unlisted page", (path, dest))
            continue
        check(dest in pages or dest in ("/carte/thomas", "/carte/robin"), "link", (path, dest))
        if dest in pages and fragment:
            check(fragment in pages[dest].ids, "anchor", (path, dest, fragment))
# The blog index lists every post, so it would hide an article that nothing else recommends.
for article in source:
    sources = [path for path, page in pages.items()
               if path not in (article, "/blog", "/en/blog") and locale(path) == locale(article)
               and article in {urlsplit(href).path for href in page.body_links}]
    check(sources, "isolated article", article)
seen, queue = set(), ["/"]
while queue:
    path = queue.pop()
    if path not in seen:
        seen.add(path)
        queue.extend(dest for dest, _ in graph[path])
check(not urls.keys() - seen, "orphan", sorted(urls.keys() - seen))

cases = 0
for path, accept, cookie, agent in product(
    ("/", "/product", "/en", "/en/product", "/blog/templates-emails-recrutement", "/en/blog/recruitment-email-templates"),
    ("", "fr-FR,fr;q=0.9", "en-US,en;q=0.9"), ("", "fr", "en"), ("Mozilla/5.0", "Googlebot/2.1", "bingbot/2.0")
):
    headers = {"User-Agent": agent}
    if accept:
        headers["Accept-Language"] = accept
    if cookie:
        headers["Cookie"] = "NEXT_LOCALE=" + cookie
    status, response, body = get(path, headers)
    check(status == 200 and f'<html lang="{locale(path)}"' in body and "Location" not in response,
          "language matrix", (path, accept, cookie, agent, status))
    cases += 1
for path in ("/seo-absent", "/en/seo-absent", "/blog/seo-absent", "/en/blog/seo-absent"):
    status, _, error_page = get(path)
    check(status == 404 and 'name="robots" content="noindex"' in error_page, "soft 404", path)
for path, target in [("/demo", "/contact"), ("/en/demo", "/en/contact"), ("/fr/product", "/product")]:
    status, headers, _ = get(path)
    check(status in (307, 308) and path_of(headers.get("Location", "")) == target, "redirect", path)
print(f"{len(pages)} URLs, {pairs_found} article pairs, {sum(map(len, graph.values()))} links, {cases} language cases")
for rule, examples in errors.items():
    print(rule, len(examples), examples[:5])
if not errors and os.getenv("SEO_INVENTORY"):
    Path(os.environ["SEO_INVENTORY"]).write_text(json.dumps(inventory, sort_keys=True, indent=2) + "\n")
raise SystemExit(int(bool(errors)))
