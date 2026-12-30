# Parcours vitrine → application

Décision de Thomas, 9 novembre 2026 : inscription autonome en priorité, démo en complément.

Gratuité prolongée par Thomas le 30 décembre 2026 : **la bêta est gratuite jusqu’au
31 mars 2027** (31 janvier 2027 auparavant). Les mentions FR/EN et la communication reprennent cette date. Cette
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

## Mesure du parcours au 22 décembre 2026

Périmètre fixé par Thomas le 16 décembre 2026 : le chantier SEO porte uniquement sur la vitrine. Les signaux `register_*` ci-dessous sont ceux qui existent déjà dans l’application, sans modification.

Les deux hôtes utilisent des propriétés GA4 distinctes : `G-269CM30LS9` pour le site, `G-ESLW9PENZ4` pour l’application. Les visiteurs peuvent accepter ou refuser séparément sur les deux hôtes.

### UTM

Un UTM est une étiquette ajoutée à un lien pour savoir d’où vient un visiteur. Décision du 22 décembre 2026, qui remplace celle du 16 décembre : les liens d’inscription gardent leurs UTM, car ce sont eux qui relient un bouton du site à une inscription dans la propriété de l’application.

- **Du site vers l’application** (`getSignupHref`, `lib/app-links.ts`) : `utm_source=seeklon_website`, `utm_medium=website`, `utm_campaign=beta` et `utm_content=<bouton>_<langue>`.
- **Visiteur venu d’une campagne** : ses `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` et `utm_id` sont transmis à l’application. `utm_content` nomme toujours le bouton cliqué.
- **Entre deux pages du site** : jamais d’UTM. Ils écraseraient la source réelle de la visite. `npm run seo:check` les refuse.
- **Liens donnés par le serveur MCP** : `utm_source=seeklon_mcp`, `utm_medium=ai-assistant`.

`arrivalCampaign` (`lib/analytics.ts`) lit la campagne une fois, à l’arrivée. Elle reste en mémoire : une page rechargée ou ouverte dans un nouvel onglet ne la connaît plus. Les valeurs de plus de 80 caractères ou contenant `@` sont ignorées. Sans UTM, un identifiant `gclid`, `gbraid` ou `wbraid` est lu comme google/cpc et `msclkid` comme bing/cpc. L’identifiant lui-même n’est ni conservé ni transmis : le détail d’une campagne Google Ads exige donc des UTM dans l’URL finale de l’annonce.

### Événements

| Signal | Déclencheur | Lecture |
| --- | --- | --- |
| `page_view` | Vitrine, page canonique vue après accord | Chemin sans paramètres ni fragment, titre, `site_locale`, `content_group`, origine du référent externe, chemin précédent interne si mesuré. La première vue porte aussi la campagne d’arrivée |
| `section_change` | Passage d’une rubrique à une autre | `from_group` et `to_group`, avec les valeurs de `contentGroup` |
| `blog_to_commercial` | Passage depuis le blog à l’accueil, au produit, aux tarifs ou au contact | `source_type` distingue index et article, `destination_page` indique l’arrivée |
| `mcp_copy`, `mcp_file_open` | Documentation MCP : copie de l’adresse ou de la configuration, ouverture d’un fichier | `item` et `method` (bouton ou sélection), `file` |
| `template_copy` | Copie d’un modèle d’e-mail dans un article | `template`, première ligne du modèle publié |
| `generator_open`, `generator_generate`, `generator_copy`, `generator_resume`, `generator_export` | Générateur d’offres | `job_role`, identifiant du métier. Jamais le texte saisi |
| `signup_click`, `login_click`, `demo_click` | Clic sur le lien correspondant | `placement` et `site_locale`. Une demande de démo mène au contact |
| `generate_lead` | Retour positif du formulaire de contact | Contact reçu, sans présumer une démo tenue |
| `register_page_view` | Ouverture du formulaire, si l’accord est déjà donné dans l’application | Sous-estime les arrivées, car un accord donné ensuite ne rattrape pas cette vue |
| `register_step_completed`, `register_submitted` | Étape validée ou tentative d’envoi | Compter les erreurs séparément |
| `register_success` | Retour positif de `createCompanyWithOwner` | L’API a créé entreprise et propriétaire dans une transaction. Ne prouve ni validation d’adresse ni activation ni qualification commerciale |

La vitrine charge le tag uniquement après accord. `NEXT_PUBLIC_GA_MEASUREMENT_ID` peut définir un flux de test. Sans ID explicite, seule la production Vercel utilise la configuration vitrine par défaut. Les vues sont manuelles, avec `send_page_view: false`. Ce réglage ne suffit pas : le script de Google envoie quand même sa propre vue de la page d’arrivée en démarrant, avec l’adresse complète. La mesure reste donc coupée (`ga-disable-<ID>`) jusqu’à la fin de ce démarrage. Constaté le 22 décembre 2026 avec le script réel de la propriété du site. Un retrait bloque les appels, nettoie les cookies concernés et interrompt l’attribution des navigations non mesurées. Aucun rattrapage des clics ou des saisies antérieurs à l’accord.

Dans l’application, `GA_MEASUREMENT_ID` est lu côté serveur en mode production.

### Complément possible côté application, non réalisé

- Aucun événement ne marque la première saisie. Le premier signal d’avancement est `register_step_completed` avec `step: 1`. Un événement `register_started` à la première saisie non vide du nom d’entreprise, sans transmettre ce contenu, donnerait le vrai début d’inscription.
- Les événements d’inscription n’ont pas de paramètre dédié à la langue ni à la provenance depuis la vitrine. Deux paramètres, `site_locale` et `entry_site`, combleraient ce manque.

### Recette GA4 avant toute attribution de bout en bout

1. Sur une préproduction, utiliser le même flux Web de test sur les deux hôtes. Vérifier le domaine du cookie `_ga`, la continuité client/session et l’absence d’auto-référence. Les sous-domaines d’un même domaine peuvent partager le cookie sans décorer les liens. Conserver les deux choix de consentement et tester les quatre combinaisons.
2. Dans DebugView et les requêtes de collecte, vérifier une seule vue par navigation et désactiver la détection automatique des vues par historique : elle double les vues manuelles à chaque navigation interne, constaté le 22 décembre 2026 sur la propriété du site (Administration → Flux de données → Mesures améliorées → Pages vues → Paramètres avancés → « Modifications de page basées sur l’historique du navigateur »). Contrôler aussi les événements automatiques de formulaire, la collecte d’URL et la suppression de données sensibles dans le flux. Tester un refus, un retrait, un retour et un échec d’inscription.
3. Enregistrer les dimensions d’événement `site_locale`, `placement`, `source_type`, `destination_page`, `from_group`, `to_group`, `item`, `method`, `file`, `template` et `job_role`. `content_group` est une dimension standard de GA4. Marquer seulement `register_success` comme événement clé d’inscription. Utiliser source/support de session et page de destination, avec filtre Organic Search et pays France. Une acceptation tardive peut faire perdre la première page.
4. Si l’équipe conserve deux propriétés, publier deux entonnoirs distincts. Aucune jointure visiteur fiable ne peut être déduite des totaux. Pour un parcours unique, valider le flux commun et la politique de consentement avant tout changement en production. Une qualification suppose ensuite un critère métier convenu et vérifié dans l’application.

## Sources

- [Inscription publique](https://app.seeklon.com/register), consultée le 9 novembre 2026.
- [Connexion publique](https://app.seeklon.com/login), consultée le 9 novembre 2026.
- Références produit historiques du 9 novembre :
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
