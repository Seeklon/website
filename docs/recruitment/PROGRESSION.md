# Chantier local du 21 décembre 2026

Branche tmp/recruitment-mcp, origine main 53050ef vérifiée. Publication en production autorisée par Thomas et effectuée le 21 décembre 2026 (commit a12f8e3).
Point d’entrée Agentic, core, task-router, profil et index Seeklon consultés. Aucun dossier privé requis.

## Audit

Next 14 App Router TypeScript, next-intl fr sans préfixe et en, SkyShell et Tailwind. L’hébergement prévu par la configuration est Vercel. Racine dynamique (headers), pas de base applicative ici. Blog Markdown, 41 entrées FR sur disque avec filtrage par date et brouillons, métadonnées et JSON-LD par page. Sitemap bilingue et vidéo, robots permissif. Aucun point MCP existant. Réserver POST /mcp au protocole et GET HTML à la présentation. Garder les nouvelles routes françaises hors négociation automatique de langue et hors alternates anglais. GA4 après accord et UTM fixes vers app.seeklon.com. Aucune API de reprise exposée dans la vitrine.
SaaSLaunchIndex consulté en lecture seule (README, docs/progress, src/agent-http.php, integrations/server.json). Reprendre la séparation du trafic, les limites de corps, la documentation publique et le registre. Aucun flux d’écriture ni base SQL nécessaire.

## Répartition

Corpus original dans editorial.ts, imports ouverts dans sources.ts et directory.ts, vitrine dans components/recruitment. Contrat partagé dans catalog.ts. SDK TypeScript v2 pour le protocole 2026-07-28 et la compatibilité 2025. Vérifier compilation, tests HTTP et navigateur avant clôture. Les objectifs de volume restent subordonnés à la qualité.

## Reprise du 21 décembre 2026, après l’arrêt des agents

Les agents corpus, sources et interface se sont arrêtés sur une limite d’usage. La suite a été faite sans délégation.

Fait :
- corpus complété à 50 métiers (20 fiches ajoutées : vendeur, chef de rayon, négociateur immobilier, ouvrier maraîcher, boulanger, menuisier, technicien éolien, formateur, juriste, gestionnaire de paie, acheteur industriel, plombier, mécanicien, cariste, responsable logistique, graphiste, développeur web, administrateur systèmes, chargé de recrutement, assistant dentaire) ;
- serveur MCP branché sur `app/mcp/route.ts` (limite de débit, CORS, mesure), outil d’e-mail utilisable sans métier ;
- API REST `/api/metiers`, OpenAPI, `llms.txt`, `server.json`, manifeste de plugin, page `/documentation/mcp` ;
- mesure agrégée (`telemetry.ts`, `/api/recruitment`), séparation mcp, api, web, robots et tests internes ;
- tests : 18 tests unitaires et MCP, 4 scénarios navigateur, benchmark local de 80 appels ;
- champs du générateur rendus accessibles (nom explicite, libellé « Taille de l’entreprise ») ;
- documentation : README, intégration app, mesure, distribution, qualité, coûts, priorités, échantillon de contrôle.

Reste : tests réels dans ChatGPT et Claude, relecture des 35 fiches non indexées, intégration côté application, extension du corpus.

## Mise en production et audit SEO du 21 décembre 2026

- Mise en production sur www.seeklon.com, vérifiée par 24 adresses, 80 appels MCP avec le client officiel, la limite de débit et les scénarios navigateur.
- Audit de cannibalisation avec le blog et entre pages générées. Une seule page indexée par requête principale. Les modèles par métier, `/fiches-de-poste`, `/modeles-offres-emploi` et `/modeles-emails-recrutement` passent en `noindex, follow` et renvoient vers l’article de référence du blog. Le sitemap passe de 38 à 20 URL de recrutement. Fichiers machines en `X-Robots-Tag: noindex`. Détails dans `SEO.md`.
