# Mesure de l’acquisition

## Événements émis

Chaque événement est une ligne JSON `{"type":"seeklon.recruitment", …}` dans les journaux du serveur. Aucun prompt, texte d’offre, CV, adresse IP ou identifiant de personne n’est enregistré.

| `event` | Origine | Champs |
| --- | --- | --- |
| `mcp_request` | `POST /mcp` | `channel`, `client` (famille d’agent utilisateur), `method`, `tool`, `role` (slug seulement), `status`, `ms` |
| `rate_limited` | `/mcp` | `channel` |
| `api_search`, `api_role` | API REST | `channel`, `results` ou `role` |
| `generator_open`, `generator_generate`, `generator_copy`, `generator_resume` | Générateur web, après accord de mesure d’audience | `channel`, `role` |

`channel` sépare `mcp`, `api`, `web`, `crawler` et `internal` (tests locaux, en-tête `x-seeklon-test: 1` ou environnement hors production). Les conversions commerciales restent mesurées dans l’application (UTM `utm_content=generator_fr`, `recruitment_fr`, `mcp_docs_fr`). Un appel MCP n’est jamais compté comme un utilisateur.

## Événements GA4

Depuis le 22 décembre 2026, les mêmes étapes partent aussi vers GA4, uniquement après accord :

- **Générateur** : `generator_open`, `generator_generate`, `generator_copy`, `generator_resume` et `generator_export`, avec `job_role`.
- **Documentation MCP** : `mcp_copy` (`item` : adresse ou configuration, `method` : bouton ou sélection) et `mcp_file_open`. Les vues de `/mcp` ouvert dans un navigateur comptent pour `/documentation/mcp`.
- **Inscription** : `signup_click`, avec `placement=generator` ou `placement=mcp_docs`.
- **Retour depuis un assistant** : les liens donnés par le serveur MCP portent `utm_source=seeklon_mcp` et `utm_medium=ai-assistant`.

Les appels faits par un assistant ne passent pas par un navigateur : ils restent dans les journaux du serveur, jamais dans GA4. Voir [le contrat de mesure](../conversion-funnel.md).

## Lecture

Sur Vercel : Observability → Logs, filtre `seeklon.recruitment`, ou export vers un drain de journaux. Requêtes types :

- appels MCP par outil : `event = mcp_request AND channel = mcp`, regrouper par `tool` ;
- clients techniques estimés : nombre de valeurs distinctes de `client` par jour (estimation grossière) ;
- taux de succès : part des `status = 200` ;
- latence : p50 et p95 de `ms` ;
- métiers les plus demandés : regrouper par `role` ;
- usage du générateur : `generator_generate` par jour, puis `generator_resume`.

Un tableau de bord privé n’est pas construit : il dépend du choix de l’outil de journaux en production.
