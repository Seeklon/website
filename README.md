# Seeklon — Site web (landing & blog)

Documentation du projet **Seeklon Web** : site vitrine et blog multilingue (FR/EN) pour l’ATS Seeklon (recrutement assisté par IA).

---

## Sommaire

- [Vue d’ensemble](#vue-densemble)
- [Stack technique](#stack-technique)
- [Prérequis et installation](#prérequis-et-installation)
- [Scripts](#scripts)
- [Structure du projet](#structure-du-projet)
- [Internationalisation (i18n)](#internationalisation-i18n)
- [Blog](#blog)
- [Pages et routes](#pages-et-routes)
- [Composants](#composants)
- [Styles et thème](#styles-et-thème)
- [SEO : sitemap et robots](#seo--sitemap-et-robots)
- [Configuration](#configuration)
- [Déploiement](#déploiement)

---

## Vue d’ensemble

- **Produit** : Seeklon — ATS (Applicant Tracking System) avec tri des candidatures par IA sémantique.
- **Site** : landing (accueil, produit, tarifs, contact, à propos, mentions légales, confidentialité, RGPD) + blog d’articles (conseils recrutement, marque employeur, tech RH).
- **Langues** : français (par défaut) et anglais. Contenu UI et articles de blog gérés par locale.
- **URL de production** : `https://www.seeklon.com`.

---

## Stack technique

| Technologie | Usage |
|-------------|--------|
| **Next.js 14** | App Router, SSR, génération statique |
| **React 18** | UI |
| **TypeScript** | Typage |
| **next-intl** | i18n (routing, messages, middleware) |
| **Tailwind CSS** | Styles + thème (couleurs, polices) |
| **Framer Motion** | Animations |
| **gray-matter** | Frontmatter des articles (Markdown) |
| **react-markdown** | Rendu du contenu blog |
| **Lucide React** | Icônes |

---

## Prérequis et installation

- **Node.js** : 18+ (recommandé 20+)
- **npm** (ou yarn/pnpm)

```bash
# Cloner le dépôt (si besoin) puis aller dans le dossier du site
cd website

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

Le site est disponible en local sur [http://localhost:3000](http://localhost:3000). La locale par défaut est `fr` ; l’anglais est sous `/en` (ex. `/en`, `/en/blog`).

---

## Scripts

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement (hot reload) |
| `npm run build` | Build de production (Next.js) |
| `npm run start` | Serveur de production (après `build`) |
| `npm run lint` | ESLint (règles Next.js) |

---

## Structure du projet

```
website/
├── app/                      # Next.js App Router
│   ├── [locale]/             # Toutes les pages sous une locale
│   │   ├── layout.tsx        # Layout avec Header, Footer, next-intl
│   │   ├── page.tsx          # Accueil
│   │   ├── about/
│   │   ├── blog/
│   │   │   ├── page.tsx       # Liste des articles
│   │   │   └── [slug]/page.tsx
│   │   ├── contact/
│   │   ├── legal/
│   │   ├── pricing/
│   │   ├── privacy/
│   │   ├── product/
│   │   └── rgpd/
│   ├── globals.css
│   ├── Document.tsx          # HTML partagé par les layouts [locale] et carte
│   ├── robots.ts             # Génération de robots.txt
│   └── sitemap.ts            # Génération du sitemap XML
├── components/               # Composants réutilisables
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── WhyAtsIA.tsx
│   ├── Features.tsx
│   ├── TrustBar.tsx
│   ├── SocialProof.tsx
│   ├── Newsletter.tsx
│   ├── Pricing.tsx
│   ├── CTA.tsx
│   └── Button.tsx
├── content/
│   └── blog/
│       ├── fr/               # Articles en français (.md)
│       └── en/               # Articles en anglais (.md)
├── i18n/
│   ├── routing.ts            # Locales, defaultLocale, localePrefix
│   ├── request.ts            # Chargement des messages par locale
│   └── navigation.ts         # Link, useRouter, usePathname (next-intl)
├── lib/
│   └── blog.ts               # Lecture des articles (getAllPosts, getPostBySlug)
├── messages/
│   ├── fr.json               # Traductions françaises
│   └── en.json               # Traductions anglaises
├── public/                   # Assets statiques (images, vidéos, fonts)
├── middleware.ts            # next-intl (détection locale, redirections)
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Internationalisation (i18n)

### Configuration

- **Fichier central** : `i18n/routing.ts`
  - `locales` : `['fr', 'en']`
  - `defaultLocale` : `'fr'`
  - `localePrefix` : `'as-needed'` → l’URL par défaut n’a pas de préfixe (`/`, `/blog`), l’anglais est préfixé (`/en`, `/en/blog`).

### Utilisation dans le code

- **Liens et navigation** : utiliser `Link`, `useRouter`, `usePathname` depuis `@/i18n/navigation` (et non depuis `next/link` / `next/navigation`) pour que les URLs incluent la locale quand il le faut.
- **Traductions** : `useTranslations('Namespace')` (client) ou `getTranslations('Namespace')` (server). Les clés sont dans `messages/fr.json` et `messages/en.json` par namespace (ex. `Header`, `Footer`, `Hero`, `Blog`, etc.).
- **Locale dans les pages** : les pages sous `app/[locale]/` reçoivent `params.locale`. Pour la génération statique : `generateStaticParams()` retourne `routing.locales.map(locale => ({ locale }))` (et pour le blog, les paires `{ locale, slug }`).

### Middleware

`middleware.ts` utilise `createMiddleware(routing)` de `next-intl` pour :
- Résoudre la langue par URL. Les en-têtes et le cookie ne redirigent jamais une URL explicite. Le sélecteur conserve NEXT_LOCALE pendant un an et les liens suivent la langue affichée,
- Exclure les chemins statiques (`api`, `_next`, `_vercel`, fichiers avec extension).

---

## Blog

### Organisation du contenu

- Un dossier par locale : `content/blog/fr/` et `content/blog/en/`.
- Un fichier `.md` par version linguistique. Conservez les slugs des articles existants. Si les slugs diffèrent, ajouter le couple FR → EN dans `lib/article-pairs.json`. Vérifier le millésime et les adaptations locales. Les slugs identiques sont associés automatiquement.
- Le slug est le nom du fichier sans `.md` et sert d’URL : `/blog/entretien-embauche-ia` ou `/en/blog/entretien-embauche-ia`.

### Frontmatter (YAML)

Chaque article doit contenir :

```yaml
---
title: "Titre de l’article"
date: "2026-02-15"
publishDate: "2026-02-23"   # optionnel, sinon date utilisée
updatedDate: "2026-12-09"   # optionnel, date de la dernière révision de fond
edition: "2027"            # optionnel, année éditoriale de cette version
previousEditionSlug: "mon-article-2026"   # optionnel, même langue
category: "Conseils Recrutement"
excerpt: "Résumé court pour les cartes et SEO."
coverImage: "/logo.png"
draft: false
---
```

- **En production** : les articles avec `draft: true` ou avec `publishDate` dans le futur ne sont pas listés ni accessibles.
- **En développement** : tous les articles sont visibles (brouillons et dates futures inclus).

Pour publier une nouvelle édition annuelle, ajoutez un fichier sous un nouveau slug avec `edition` et le slug de l’édition précédente. Chaque version conserve sa propre URL canonique. Le blog indique le millésime et relie les éditions disponibles dans la même langue.

### API blog (`lib/blog.ts`)

- `getAllPosts(locale)` : liste des articles publiés pour une locale, triés par date (décroissant).
- `getPostBySlug(slug, locale)` : un article par slug et locale, ou `null` si absent / non publié.

Les pages sous `app/[locale]/(figma)/blog/` appellent ces fonctions avec la `locale` courante.

### Ajouter un article

1. Créer `content/blog/fr/mon-slug.md` (et `content/blog/en/mon-slug.md` pour l’anglais).
2. Remplir le frontmatter et le contenu Markdown.
3. Les pages blog et le sitemap prennent en compte les nouveaux fichiers au prochain build.

---

## Pages et routes

| Route | Description |
|-------|-------------|
| `/` | Accueil (Hero, WhyAtsIA, Features, TrustBar, SocialProof, Newsletter) |
| `/about` | À propos |
| `/blog` | Liste des articles du blog |
| `/blog/[slug]` | Article de blog |
| `/contact` | Contact / demande de démo |
| `/pricing` | Tarifs |
| `/product` | Page produit avec la démo vidéo (`#demo-video`) |
| `/legal` | Mentions légales |
| `/privacy` | Politique de confidentialité |
| `/rgpd` | Page RGPD |
| `/carte/thomas` | Carte de visite publique de Thomas Briand, sans navigation du site |

- **Redirection** : `/demo` → `/contact` (permanent), configurée dans `next.config.js`.

### Carte de visite de Thomas

La carte française est accessible directement à `https://www.seeklon.com/carte/thomas`, hors du layout localisé. Une exception exacte dans `middleware.ts` évite les redirections de langue sur cette seule route.

Les informations sont centralisées dans `lib/business-card.ts` : identité, email confirmé, coordonnées facultatives, visuel fourni et URL publique dérivée de `lib/site.ts`. Les actions sans coordonnée sont masquées. La page propose un contact vCard UTF-8, une vue QR, un export PNG de 1080 × 1920 et le partage natif avec repli vers la copie du lien. Aucun compte, service externe de génération ou stockage n’est utilisé.

Voir [la documentation de la carte](docs/carte-thomas.md) pour les assets, les validations et la mise en ligne.

### Accès à l'application

Les appels à l'action principaux conduisent à `https://app.seeklon.com/register`.
« Connexion » ouvre `https://app.seeklon.com/login`. Les demandes de démo passent par
Contact. La vidéo est sur la page Produit et accessible depuis le parcours de l'accueil.
Les destinations et leurs étiquettes UTM sont centralisées dans `lib/app-links.ts`. Les
UTM servent uniquement vers l'application, jamais entre deux pages du site. Voir
[le parcours de conversion](docs/conversion-funnel.md).

---

## Composants

- **Header** : navigation (liens i18n), CTA « Testez le produit ».
- **Footer** : liens (Produit, À propos, Blog, Contact, Légal, Confidentialité, Cookies), tagline, copyright.
- **Hero** : titre, sous-titre, CTA, visuel dashboard.
- **Ressources** : menu de `HomeNav` et colonne de `HomeFooter`, alimentés par `lib/resources.ts`. Les pages liées n’existent qu’en français.
- **WhyAtsIA** : valeur ajoutée ATS IA (chiffres, avantages, confiance).
- **Features** : étapes du parcours (rédaction, diffusion, tri IA, entretien).
- **TrustBar** : compatibilité plateformes (job boards, etc.).
- **SocialProof** : témoignages / citations.
- **Newsletter** : formulaire d’inscription.
- **Pricing** : blocs tarifaires (si présente sur la page tarifs).
- **CTA** : boutons d’action réutilisables.
- **Button** : bouton de base (variantes, liens).

Les textes affichés viennent des namespaces dans `messages/fr.json` et `messages/en.json`.

---

## Styles et thème

- **Tailwind CSS** : configuration dans `tailwind.config.js` et styles globaux dans `app/globals.css`.
- **Couleurs** :
  - `background` : `#F0F5FF`
  - `primary` (DEFAULT, light, dark) : bleu Seeklon
  - `text.main` / `text.muted`
  - `glass.border` / `glass.surface`
- **Polices** :
  - Sans : **Plus Jakarta Sans** (variable `--font-jakarta`), chargée dans le root layout.
  - Titres : **Satoshi** (Fontshare), chargée via lien dans `app/layout.tsx`.
- **Typographie** : plugin `@tailwindcss/typography` pour le contenu prose (blog).

---

## SEO : sitemap et robots

Voir [la recette SEO et les choix éditoriaux](docs/seo-janvier-2027.md) pour les commandes, les contrôles de langue et IndexNow.

### Sitemap (`app/sitemap.ts`)

- **URL** : `https://www.seeklon.com/sitemap.xml`
- Génère des entrées pour :
  - Chaque **locale** (fr sans préfixe, en avec préfixe `/en`).
  - Toutes les **pages statiques** (accueil, about, blog, contact, pricing, product, legal, privacy, rgpd).
  - Chaque **article de blog** par locale (`/blog/[slug]` ou `/en/blog/[slug]`).
- Les pages sans date de modification fiable omettent `lastmod`. Pour un article, le sitemap utilise `updatedDate` lorsqu’une révision de fond a été effectuée. La date de publication d’origine reste celle affichée comme date de parution et celle du champ `datePublished`.
- `changeFrequency` : weekly pour les pages, monthly pour les articles.
- `priority` : 1 pour l’accueil, 0.8 pour les autres pages, 0.7 pour les articles.

Le [sitemap vidéo](https://www.seeklon.com/sitemap-video.xml) décrit la démo sur
`/product` et `/en/product`. Les deux pages et le sitemap utilisent les mêmes textes
et les mêmes URL de miniature et de lecteur. La publication sur YouTube date du
11 décembre 2026. La miniature est hébergée sur le site et le lecteur se charge au clic.

### Robots (`app/robots.ts`)

- **URL** : `https://www.seeklon.com/robots.txt`
- Contenu :
  - `host` : `https://www.seeklon.com`
  - `allow: /` pour tout le site
  - `sitemap` comprend `/sitemap.xml` et `/sitemap-video.xml` sur le domaine canonique (`lib/site.ts`).

---

## Configuration

### next.config.js

- Plugin **next-intl** (`withNextIntl`) pour l’i18n.
- **Redirects** : `/demo` → `/contact` (301).

### Variables d’environnement

Aucune variable obligatoire documentée pour le build. Si des services (newsletter, formulaire contact) utilisent des clés API, les définir dans `.env.local` (et ne pas les committer).

### Métadonnées

- **Root** : `app/layout.tsx` définit `metadataBase`, `title` (template `%s | Seeklon`), `description`, icônes.
- Les pages peuvent surcharger `title` et `description` via `generateMetadata` (ex. page d’accueil avec namespace `Metadata`).

---

## Déploiement

1. **Build** : `npm run build`
2. **Lancer** : `npm run start` (ou déploiement sur Vercel/autre avec la même commande de build/start).
3. **Domaine** : `https://www.seeklon.com` est défini dans `lib/site.ts`. En cas de changement, renseigner `NEXT_PUBLIC_SITE_URL` avec le nouveau domaine canonique utilisé par les métadonnées, les sitemaps et `robots.txt`.

---

## Résumé des points importants

- **i18n** : toujours utiliser `@/i18n/navigation` pour les liens et la navigation ; utiliser les namespaces de `messages/*.json` pour les textes.
- **Blog** : un fichier `.md` par article et par locale dans `content/blog/{locale}/`, avec frontmatter valide ; en prod, `draft` et `publishDate` contrôlent la visibilité.
- **SEO** : sitemap et robots sont générés au build et incluent toutes les locales et tous les articles publiés.

Pour toute question sur l’architecture ou l’ajout de fonctionnalités, se référer à cette documentation et au code dans `app/`, `components/`, `i18n/` et `lib/`.
