# SEO de la vitrine, recette du 16 décembre 2026

## Révision du 22 décembre 2026

Le lot a été fusionné avec la livraison du 21 décembre (fiches métiers, générateur, serveur MCP). Quatre choix de la première version ont changé :

- **L’accueil garde la requête principale**, « logiciel recrutement pme ». Le site y est en position moyenne 12,3 du 21 septembre au 20 décembre 2026 selon Search Console, sans que l’export dise quelle page ressort. Déplacer cette intention vers `/product` au moment de sponsoriser le site ajoutait un risque sans donnée pour le justifier.
- **`/product` vise « logiciel ATS », la démonstration et les fonctionnalités.** Son titre en ligne est conservé.
- **Les articles repartent du texte en ligne**, auquel s’ajoutent les liens internes. Aucun guide n’est raccourci.
- **Les UTM vers l’application sont conservés.** Voir [le contrat de mesure](conversion-funnel.md).

Les textes commerciaux disent « avec Seeklon » plutôt que « avec l’IA ». Le mot « IA » reste là où il informe : articles sur le sujet, explication du score, hackathon, rôle dans l’équipe.

Les chiffres des tableaux plus bas décrivent la branche du 16 décembre, avant cette fusion.

## Lot du 16 décembre 2026

La page produit conserve sa vidéo, son adresse et les liens déjà publiés. L’accueil présente la proposition de valeur. Les guides aident à prendre une décision précise et conduisent à l’étape correspondante du produit. Aucun nouveau slug commercial ni changement d’URL.

## Intentions et pages

| Besoin | Destination principale | Pour approfondir |
| --- | --- | --- |
| Seeklon, logiciel ou solution de recrutement pour PME sans équipe RH | `/` | `/blog/ats-pour-pme` pour la méthode et les rôles |
| Logiciel ATS, démonstration, fonctionnalités | `/product` | Vidéo, comparaison avec Excel, questions sur la bêta |
| ATS pour PME, logiciel de gestion des candidatures | `/product#candidatures` | `/blog/ats-pour-pme` pour passer du tableur à un outil |
| Quel logiciel choisir, coût gratuit ou payant | `/blog/ats-gratuit-vs-payant` | `/pricing` pour les conditions de Seeklon |
| Outil de tri de CV, logiciel de recrutement IA | `/product#tri-cv` | `/blog/tri-cv-ia-2027` pour la revue des dossiers |
| Rédiger une annonce | `/blog/rediger-offre-emploi-2027` | `/product#offre` |
| Préparer un entretien, comparer deux candidats | `/blog/entretien-structure-vs-non-structure` | `/blog/scorecard-entretien-modele` et `/product#entretien` |
| Prévoir le budget, les délais ou les embauches de janvier | `/blog/budget-recrutement-2027`, `/blog/delai-recrutement-france-2027`, `/blog/plan-recrutement-premier-trimestre` | `/pricing` et `/product#demo-video` |
| Recruter un cadre | `/blog/recruter-cadre-pme` | Brief, message et préparation d’entretien |
| Modèles de courriels | `/blog/templates-emails-recrutement` et `/en/blog/recruitment-email-templates` | Douze situations dans chaque langue, copie du sujet et du corps |

Les ancres désignent des sections d’une même page canonique. Les trois enrichissements de janvier réutilisent les guides existants. La bascule depuis Excel propose trois dossiers fictifs et une liste de contrôle, le tri propose une répartition de 60 CV entre deux lecteurs et le plan T1 détaille la semaine du 4 au 8 janvier. Les exemples chiffrés sont des exercices, sans promesse de résultat. Les révisions de fond renseignent `updatedDate` et préservent les dates de publication.

Le produit gère la préparation des offres, les dossiers déposés via le lien de candidature, l’aide au tri et la préparation des entretiens. Les CTA n’annoncent plus une diffusion automatique universelle ni une présélection fixe de 10 %. Les captures existantes et la vidéo illustrent le parcours. La décision appartient au recruteur.

## Diagnostic et corrections

| Contrôle | Base `d56d331` | Branche |
| --- | --- | --- |
| Langues | Le middleware détectait la langue hors blog. Avec `Accept-Language: en-US`, `/` et `/product` renvoyaient 307 vers leur version anglaise, constaté aussi sur www le 16 décembre | 162 scénarios sur 162 conservent leur URL, contre 138 sur la base |
| Traductions | Correspondance par slug seul. Le sélecteur de l’article anglais des emails menait à `/fr/blog` et le head ne déclarait que l’anglais | 29 couples publiés, dont 13 avec slugs différents, et 12 textes uniquement français. Les adaptations locales Royaume-Uni et France concernent la même intention et la même édition |
| Canonical et langues | Canoniques déjà présentes, 26 pages sans équivalent déclaré malgré une adaptation | URL propre, alternates réciproques et x-default français. L’index du blog reste un repli de navigation pour un texte isolé, jamais son équivalent SEO |
| Rendu | La lecture des headers dans le layout racine déclenchait une réponse dynamique `private, no-store`, malgré les paramètres statiques | 88 routes de la vitrine dans le manifeste de prérendu, HTML initial localisé, cache Next confirmé. Les cartes ont leur propre layout français |
| Sitemap | 18 dates de build présentées comme modifications | Dates éditoriales vérifiées pour les articles, omission sur les autres pages. Robots et sitemap vidéo conservés |
| Liens | Sélecteur via le préfixe transitoire /fr, suggestions parfois sans lien avec le sujet, UTM de campagne vers l’application | Liens directs, thèmes éditoriaux explicites, navigation Produit, CTA vers les sections, aucun UTM entre pages du site. « À lire ensuite » suit l’ordre du thème et 54 liens ajoutés dans le texte de 22 articles. Chaque article reçoit au moins un lien hors de l’index du blog, trois pour les éditions en cours |
| Données structurées | Organization, FAQ tarifaire, VideoObject et Article existaient déjà | Logo de l’organisation, SoftwareApplication, fils d’Ariane et rattachement des articles au même éditeur. Aucun avis, tarif ou résultat enrichi garanti |
| Inscription | Clic, tentative et succès déjà distincts, provenance réécrite par les UTM | Vues et clics après accord, passage commercial. UTM vers l’application rétablis le 22 décembre. L’application n’est pas modifiée. Voir [le contrat de mesure](conversion-funnel.md) |

## Reproduire les contrôles

Node 22, npm et Python 3.10+ suffisent au contrôle HTTP. Après installation depuis le verrou npm, lancer dans un terminal du site :

```sh
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-TEST123456 npm run build
npm run start -- -H localhost -p 4107
```

Dans un autre terminal :

```sh
npm run lint
npm run typecheck
npm run seo:test
PORT=4107 SEO_INVENTORY=/tmp/seeklon-index.json npm run seo:check
PORT=4107 npm run seo:browser
```

Le dernier contrôle nécessite Playwright et Chromium disponibles dans l’environnement de QA. `NODE_PATH` peut pointer vers le dossier node_modules de cet environnement et `CHROMIUM_PATH` vers son exécutable. Les requêtes externes sont interceptées, le consentement est exercé avec un flux factice et aucun compte n’est créé. Ne pas utiliser cet ID de test pour une publication.

Le contrôle HTTP compare les articles publiés au sitemap, inspecte le HTML sans exécuter JavaScript, puis vérifie la navigation depuis l’accueil, les ancres, les CTA, les schémas JSON-LD, les traductions, les statuts et les routes absentes. Les cartes autonomes sont vérifiées séparément. Matrice de six URL, trois en-têtes de langue, trois états du cookie et trois agents dont Googlebot et Bingbot. Les réponses 404 ont le statut attendu et `noindex`. Le message localisé des routes manquantes dépend de l’hydratation Next 14, comme sur la base.

Le choix manuel inscrit `NEXT_LOCALE`. Les liens internes conservent la langue de la page, y compris au rechargement. Un accès ultérieur à `/` sert toujours le français. Les articles programmés nécessitent un nouveau build à la date prévue. Ajouter les nouveaux sujets pertinents dans `lib/article-topics.ts`, à côté des guides proches car l’ordre détermine les suggestions, les slugs traduits dans `lib/article-pairs.json` et les textes d’interface dans les deux catalogues.

## Performance et vérifications visuelles

Trois passages locaux alternés, Chromium 390 × 844, contexte neuf, ressources tierces bloquées, sans limitation réseau. Médianes en millisecondes après passage en statique, avant les derniers ajustements de texte. Ce test indique la dispersion possible. Il ne permet pas de prévoir les Core Web Vitals en production.

| Page | TTFB avant → après | LCP avant → après |
| --- | --- | --- |
| Accueil | 170 → 54 | 512 → 560 |
| Produit | 96 → 58 | 892 → 652 |
| Modèles anglais | 249 → 51 | 780 → 596 |

CLS observé à zéro pendant ces essais courts. INP terrain inconnu. Les fichiers de police préchargés passent de huit à deux, de 181 548 à 51 492 octets sur les pages testées. La vidéo reste différée. Les rapports utilisateurs doivent confirmer les résultats, en particulier le LCP de l’accueil.

Produit et modèles d’emails FR/EN testés avec mouvement réduit à 360, 390, 820, 1280, 1366 et 1440 px. Aucun débordement horizontal constaté. Sur le ciel rendu, contraste minimal mesuré à 3,22 pour le grand titre bleu du produit et supérieur à 5 pour le texte courant testé. Le contrôle automatique du design signale une couleur préexistante du QR des cartes. Les images du badge SVG et de la vue agrandie conservent deux avertissements ESLint. Vérifier la licence commerciale de Genoid mentionnée dans `app/fonts/index.ts`.

## IndexNow après publication uniquement

Enregistrer le premier inventaire valide du build effectivement publié. La commande compare deux inventaires issus de la même version du contrôle, sur le titre, la description et le texte du contenu principal. Conserver ces fichiers en dehors de Git. Les changements purement visuels et les modifications de liens à texte constant ne déclenchent pas de notification.

```sh
npm run seo:indexnow -- /tmp/precedent.json /tmp/courant.json
```

La commande affiche les différences sans écrire sur le réseau. Après vérification du lot et publication effective, un opérateur peut ajouter `--send` avec la même valeur de `INDEXNOW_KEY` dans le serveur et l’environnement d’exécution. Le jeton public doit être accessible sur `https://www.seeklon.com/indexnow.txt`. Sans configuration la route répond 404. Le script contrôle le jeton et le statut des URL publiques avant tout envoi. Un retrait doit répondre 404 ou 410. En cas de redirection, vérifier manuellement. Aucun envoi sans changement, aucun envoi automatique au build. Mettre à jour la référence après traitement du lot. Une réponse positive du service ne garantit pas l’indexation.

## Résultat de la recette locale

Le build de production, les types et le lint de la vitrine passent. La vitrine dispose désormais d’une configuration ESLint reproductible. La commande initiale ouvrait l’assistant de configuration. Le contrôle final passe avec les deux avertissements d’images indiqués plus haut.

- 88 URL, 70 articles issus des sources Markdown, 29 paires, 2 043 destinations et ancres comptées par page, 162 variantes de langue. Aucun lien interne cassé ni page orpheline détectés dans ce périmètre.
- Chromium à 390 et 1440 px, avec et sans JavaScript. Le test interactif couvre le menu, la traduction, la copie, les CTA et le consentement, y compris le retrait suivi d’une navigation et d’une nouvelle acceptation.
- Les deux tests IndexNow utilisent un transport simulé. Le mode aperçu a identifié exactement quatre chemins entre deux builds ne différant dans leur texte que sur ces pages.
- Aucune mise en production, soumission d’URL ni création de compte réel. La vérification des schémas porte sur le JSON et les contrats de contenu locaux. Le rendu Google et les événements reçus par GA4 nécessitent une recette séparée.
