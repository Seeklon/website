# Parcours vitrine → application

Décision de Thomas, 9 novembre 2026 : inscription autonome en priorité, démo en complément.

Gratuité précisée par Thomas le 9 novembre 2026 : **la bêta est gratuite jusqu’au
31 janvier 2027**. Les mentions FR/EN et la communication reprennent cette date. Cette
précision ne définit ni les tarifs ultérieurs, ni une facturation automatique.

## Destinations

- Inscription : `https://app.seeklon.com/register`.
- Connexion : `https://app.seeklon.com/login`.
- Demande de démonstration via la page Contact, en français ou en anglais.
- Vidéo disponible depuis le parcours de l'accueil, sur `/product#demo-video` ou `/en/product#demo-video`. La page Produit utilise la même navigation et le même pied de page que l’accueil.

Les deux routes de l'application ont répondu HTTP 200 le 9 novembre 2026. Le formulaire
d'inscription public propose d'abord l'entreprise, puis le compte de son propriétaire.
La création effective d'un compte n'a pas été exécutée pendant cette vérification.
L'application affiche actuellement l'inscription en français, quelle que soit la langue
de la vitrine : ne pas fabriquer de route `/en/register`.

## Points d'entrée

La navigation, l'accueil, le parcours mobile, le plan bêta des tarifs et les appels à
l'action de fin de page conduisent directement à l'inscription. Les liens « Connexion »
dans la navigation et le pied de page conduisent au compte existant. La page Contact
propose aussi l'inscription à côté des informations sur la bêta.

Les liens de demande de démonstration ouvrent Contact. Les packs futurs restent reliés à
la liste d'information sur les tarifs. Le CTA explicite de la page introuvable garde sa
destination Contact. Les formulaires et les cartes de visite conservent leur parcours.

## Provenance

`lib/app-links.ts` centralise les destinations ; `components/SignupLink.tsx` rend un lien
HTML vers l'application dans le même onglet, sans passer par le routeur de langue.

Chaque lien d'inscription porte uniquement ces paramètres publics :

| Paramètre | Valeur |
| --- | --- |
| `utm_source` | `seeklon_website` |
| `utm_medium` | `website` |
| `utm_campaign` | `beta` |
| `utm_content` | Emplacement fixe et langue, par exemple `home-hero_fr` ou `pricing-beta_en` |

Ces liens ne recopient pas les paramètres de l'URL courante. Ils préparent l'attribution
des arrivées côté application.

## Mesure d'audience

`components/CookieConsentAnalytics.tsx` (repris de la branche
`agent/website-polish-prospection`) charge GA4 uniquement après acceptation du bandeau.
Le site a sa propre propriété GA4, « Seeklon - Site vitrine » (`G-269CM30LS9`), distincte
de celle de l'application, pour garder deux tableaux de bord lisibles. L'ID vient de
`NEXT_PUBLIC_GA_MEASUREMENT_ID` ; à défaut, `G-269CM30LS9` n'est utilisé que sur le
déploiement Vercel de production (`VERCEL_ENV=production`, inliné par `next.config.js`).
Les previews Vercel et les builds locaux ne mesurent rien. Pour tester une preview, donner
à `NEXT_PUBLIC_GA_MEASUREMENT_ID` (environnement Preview) l'ID d'un flux de la propriété
« Seeklon - Test ».

Le consentement est lu par `lib/analytics.ts` (`canTrack()`), jamais déduit de la présence
de `window.gtag`, qui reste défini après un retrait. Si le navigateur bloque le stockage,
le choix vaut pour la page en cours. Un refus ne supprime que le cookie de session du site
(`_ga_<id>`) et le `_ga` partagé, seulement si aucune autre propriété (l'app) n'a encore
de cookie `_ga_*`.

Les arrivées sur l'application depuis le site se lisent dans la propriété de l'app :
Acquisition de trafic, source/support `seeklon_website / website`, dimension secondaire
« Contenu de la session manuelle » pour l'emplacement du bouton. Le parcours sur le site
(articles lus, etc.) n'est pas relié à l'inscription dans un même rapport.

- `page_view` à chaque changement de route (`send_page_view: false` puis envoi manuel).
  Retirer puis réaccepter sur la même page ne la compte pas deux fois.
- `generate_lead` après un envoi réussi du formulaire de contact, avec
  `lead_source: website_contact`.
- Un double-clic sur un bouton d'inscription, de connexion ou de démo ne compte qu'un clic.
- `signup_click` et `login_click` au clic sur « Créez votre compte » et « Connexion »
  (`components/AppLink.tsx`, via `SignupLink` et `LoginLink`), avec `placement` (même nom
  que dans `utm_content`, par exemple `home-hero`, `nav-mobile`) et `site_locale` (`fr`,
  `en`). Le clic attend la confirmation de GA, 400 ms au plus, avant de suivre le lien :
  sans cela, GA4 perd le hit en quittant la page. Sans consentement, le lien part
  immédiatement.
- `demo_click` au clic sur « Demandez une démo » (`components/DemoLink.tsx`), avec les
  mêmes `placement` que les boutons d'inscription voisins (`home-hero`, `nav-mobile`,
  `pricing-beta`, `footer`, `<page>-closing`, `product-cta`) et
  `site_locale`. Le lien reste sur le site (page Contact), la navigation n'est donc pas
  retenue. `generate_lead` mesure ensuite les demandes réellement envoyées.

Pour voir `placement` et `site_locale` dans les rapports, les déclarer comme dimensions
personnalisées (portée événement) dans la propriété du site.
- Refus ou retrait : `ga-disable-<ID>`, consentement `denied` et suppression des `_ga`.
- Signaux Google et personnalisation publicitaire désactivés.

Le code d'inscription de l'application contient déjà les événements
`register_page_view`, `register_step_completed`, `register_submitted`, `register_success`
et `register_error`. Leur émission dépend du consentement et de la configuration
analytique de l'application ; leur collecte et leurs rapports n'ont pas été validés
dans ce chantier vitrine.

## Sources

- [Inscription publique](https://app.seeklon.com/register), consultée le 9 novembre 2026.
- [Connexion publique](https://app.seeklon.com/login), consultée le 9 novembre 2026.
- Code produit consulté en lecture seule :
  `apps/frontend/webapp/app/(public)/register/page.tsx`, `lib/gaEvents.ts` et
  `lib/analyticsPrivacy.ts` du dépôt produit Seeklon.
- Consignes d'entrée : dépôt Agentic, profil Seeklon, procédure `saas-copywriting` ;
  charte locale `.claude/skills/vitrine-design-system/SKILL.md` pour le rendu.

## Vérifications du 9 novembre 2026

- `npm run build` : réussi, 76 pages générées et types validés.
- Navigateur : 58 combinaisons de page, langue et taille vérifiées ; pas de débordement
  horizontal ni de chevauchement entre liens de navigation. Accueil et tarifs couvrent
  sept largeurs de 360 à 1440 px ; à propos, blog, article, contact et produit en couvrent trois.
- Menu mobile, fermeture au clavier, inscription sans JavaScript, destinations démo,
  packs futurs et page introuvable vérifiés.
- Un clic réel depuis l'accueil arrive au formulaire public `/register` avec ses UTM.
  Aucun formulaire de création de compte n'a été soumis.
- Captures locales : accueil et tarifs sur ordinateur et mobile, arrivée sur l'inscription.
- Détecteur visuel : les trois signalements restants concernent du code préexistant
  (taille du filigrane du footer historique, image à props déstructurées du parcours,
  titre en dégradé de la page Produit).
