# Base métier, générateur et serveur MCP Seeklon

Documentation technique du chantier « Recruitment Intelligence ». En production sur www.seeklon.com depuis le 21 décembre 2026. Règles d’indexation dans `SEO.md`.

## Architecture

Tout tient dans le site vitrine Next.js 14. Aucun microservice, aucune base de données, aucune API d’IA payante.

| Élément | Fichier | Rôle |
| --- | --- | --- |
| Corpus éditorial | `lib/recruitment/editorial.ts` | 50 fiches originales, schéma `Editorial`, trois contextes de recrutement par fiche |
| Références ouvertes | `lib/recruitment/references.json`, `sources.ts` | Rapprochements ROME 4.0 et Insee PCS par fiche, avec licence et dates |
| Annuaire ROME | `lib/recruitment/directory.json`, `directory.ts` | 1 923 fiches ROME 4.0 v63 pour la recherche hors corpus (serveur uniquement) |
| Modèles et règles | `lib/recruitment/catalog.ts` | Recherche locale, offre, guide, prérequis, niveau de responsabilité |
| E-mails | `lib/recruitment/emails.ts` | 100 modèles d’e-mails RH |
| Serveur MCP | `lib/recruitment/mcp.ts`, `tools.ts`, `app/mcp/route.ts` | SDK officiel `@modelcontextprotocol/server` 2.6, 12 outils en lecture seule |
| API REST | `app/api/metiers/…`, `public/openapi.json` | Recherche et fiche complète en JSON |
| Mesure | `lib/recruitment/telemetry.ts`, `app/api/recruitment/route.ts` | Journaux JSON agrégés, sans contenu ni IP |
| Pages | `components/recruitment/*`, `app/[locale]/(figma)/…` | Annuaires, fiches, modèles, générateur, documentation MCP |
| Découverte | `public/llms.txt`, `public/.well-known/mcp/server.json`, `integrations/seeklon/` | Fichiers de découverte et dossier de distribution |

Le schéma de fiche est versionné (`version: 1`) et validé par Zod (`profile` dans `mcp.ts`). Ajouter un champ obligatoire impose de passer en `version: 2` et de migrer les fiches.

## Commandes

```bash
npm run test:recruitment   # schéma, diversité, doublons, sources, recherche, MCP de bout en bout
npm run benchmark:mcp      # exécute les 80 appels attendus du jeu de 100 requêtes
npm run build && npm start # puis npx playwright test scripts/browser.spec.ts --workers=1
python3 scripts/sources.py # régénère references.json et directory.json depuis data.gouv.fr
```

## Ajouter un métier

1. Ajouter l’entrée dans `editorial.ts` (trois contextes réellement différents, une question de mise en situation, un métier connexe existant).
2. Ajouter la ligne `slug,rome,pcs,target,training` dans `scripts/sources-map.csv` puis relancer `scripts/sources.py`.
3. Lancer `npm run test:recruitment`. Le test de quasi-doublons refuse un contexte trop proche d’un autre.
4. La fiche est servie par le MCP et le générateur, mais reste hors index (`noindex`, hors sitemap) tant qu’elle n’est pas ajoutée à `sample` dans `components/recruitment/pages.ts` après relecture humaine. Seule la fiche `/metiers/<métier>` entre alors dans le sitemap. La page de modèles du métier reste hors index (voir `SEO.md`).

## Contrat MCP

- `POST /mcp` : JSON-RPC, protocole 2026-07-28 et rétrocompatibilité 2025 (mode sans état du SDK). Réponses JSON, sans flux SSE.
- `GET /mcp` depuis un navigateur : réécrit vers `/documentation/mcp`. Un client MCP qui demande `text/event-stream` reçoit 405, conformément à la spécification.
- Corps limité à 16 Ko, 60 requêtes par minute et par adresse sur une instance, CORS ouvert en lecture.
- Tous les outils : `readOnlyHint: true`, `destructiveHint: false`, `idempotentHint: true`, `openWorldHint: false` (base bornée, aucun accès internet).
- Erreur métier : `isError: true` et message qui indique l’outil à appeler ensuite.

Fusions évaluées : `get_job_description_template` et `generate_job_description` restent séparés (le premier ne prend que métier et scénario, ce qui aide la sélection quand l’utilisateur veut « un exemple »). `get_job_skills` et `get_job_requirements` restent séparés (classement par niveau d’un côté, prérequis et points à clarifier de l’autre). La liste complète des outils pèse environ 5 100 jetons.

## Reprise dans Seeklon

Voir `INTEGRATION-APP.md`. Aujourd’hui, la reprise se fait par copier-coller après inscription. Aucun transfert automatique n’est actif.
