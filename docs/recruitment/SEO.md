# Indexation des pages de recrutement

Règle appliquée depuis le 21 décembre 2026 : une requête principale correspond à une seule page indexée sur seeklon.com. Une page est indexable si et seulement si elle figure dans `paths` (`components/recruitment/pages.ts`). Toutes les autres pages de recrutement sont servies avec `noindex, follow` et restent hors sitemap. Les tests unitaires et le test navigateur vérifient cette équivalence.

## Page de référence par requête

| Requête visée | Page indexée | Pages qui ne doivent pas concurrencer |
| --- | --- | --- |
| générateur d’offre d’emploi gratuit | `/outils-recrutement` | aucune |
| rédiger une offre d’emploi, modèle d’offre d’emploi | `/blog/rediger-offre-emploi-2027` | `/modeles-offres-emploi` et `/modeles-offres-emploi/<métier>` (noindex) |
| fiche de poste <métier> | `/metiers/<métier>` (15 fiches relues) | `/modeles-offres-emploi/<métier>` (noindex), 35 fiches non relues (noindex) |
| fiches de poste par métier | `/metiers` | `/fiches-de-poste` (noindex) |
| comment écrire une fiche de poste, brief de poste | `/blog/rediger-offre-emploi-2027`, `/blog/intake-meeting-recruteur-manager` | `/fiches-de-poste` (noindex) |
| modèles d’e-mails de recrutement | `/blog/templates-emails-recrutement` | `/modeles-emails-recrutement` (noindex) |
| questions d’entretien par métier | `/questions-entretien` | les guides d’entretien du blog visent d’autres requêtes (grille d’évaluation, entretien structuré, IA) |
| salaire moyen par métier en France | `/salaires` | `/blog/transparence-salariale-offres-emploi-2027` vise l’affichage du salaire dans l’offre |
| serveur MCP recrutement | `/documentation/mcp` | `/mcp` porte un canonical vers la documentation |

Chaque rubrique qui recoupe un article du blog affiche un bloc « À lire sur le blog Seeklon » vers l’article de référence (`guides` dans `pages.ts`). Le test unitaire vérifie que chaque article cité existe et est publié.

## Pourquoi les modèles par métier ne sont pas indexés

L’audit du 21 décembre 2026 a mesuré qu’environ 48 % des 5-grammes d’une page `/modeles-offres-emploi/<métier>` figurent déjà sur `/metiers/<métier>`, et que 65 % des 5-grammes de la page se répètent à l’intérieur de la page (trois offres de même structure). La requête « offre d’emploi <métier> » est en outre dominée par des personnes qui cherchent un poste ouvert. Ces pages restent utiles depuis la fiche et le générateur, sans entrer dans l’index.

## Fichiers destinés aux machines

`/api/*`, `/openapi.json`, `/llms.txt` et `/.well-known/mcp/*` reçoivent l’en-tête `X-Robots-Tag: noindex` (`next.config.js`). Les assistants et les clients MCP les lisent toujours. Ils n’apparaissent simplement pas dans les résultats de recherche. `/mcp` n’a pas de `noindex` parce qu’il porte déjà un canonical vers `/documentation/mcp`, et les deux signaux combinés seraient contradictoires.

## Résultats de l’audit en production

- Aucun titre, description ou H1 en double parmi les adresses du sitemap.
- Canonicals cohérents. `/fr/metiers` redirige en 307, `/metiers/` en 308, les paramètres du générateur pointent vers `/outils-recrutement`.
- Recouvrement lexical avec le blog faible (Jaccard des titres ≤ 0,20, des textes ≤ 0,02). Les recoupements relevés portent sur l’intention de recherche et sont traités par le tableau ci-dessus.
- Similarité entre fiches `/metiers/*` · moyenne 0,31, maximum 0,38.

## Accès depuis le site

Toutes les rubriques et la documentation MCP sont liées depuis le menu « Ressources » et le pied de page de chaque page (`lib/resources.ts`), y compris celles en `noindex, follow`. Ce maillage ne change pas les règles d’indexation ci-dessus. Le site anglais y renvoie aussi, en précisant que ces pages sont en français.

## Ajouter une page

1. Identifier la requête principale et vérifier qu’aucun article du blog ni aucune page déjà indexée ne la vise.
2. Si un article la vise, laisser la nouvelle page hors de `paths` et ajouter l’article dans `guides`.
3. Pour une fiche métier, l’ajouter à `sample` seulement après relecture humaine.
4. Pour une nouvelle rubrique, l’ajouter à `lib/resources.ts` avec ses libellés FR/EN (`Home.resources`). Un test échoue si elle manque au menu.
5. Lancer `npm run test:recruitment` et le test navigateur, puis soumettre de nouveau le sitemap dans Search Console.

## Point préexistant hors de ce chantier

Huit articles du blog existent en édition 2026 et 2027, toutes deux indexées avec leur propre canonical (par exemple `rediger-offre-emploi` et `rediger-offre-emploi-2027`). Les deux éditions se lient entre elles, mais elles visent la même requête. C’est le principal risque de cannibalisation restant sur le site. Il relève d’une décision éditoriale sur le blog.
