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

Le clic d’inscription déclenche aussi l’événement GA4 existant `signup_click` avec `placement=generator`, uniquement après accord.

## Lecture

Sur Vercel : Observability → Logs, filtre `seeklon.recruitment`, ou export vers un drain de journaux. Requêtes types :

- appels MCP par outil : `event = mcp_request AND channel = mcp`, regrouper par `tool` ;
- clients techniques estimés : nombre de valeurs distinctes de `client` par jour (estimation grossière) ;
- taux de succès : part des `status = 200` ;
- latence : p50 et p95 de `ms` ;
- métiers les plus demandés : regrouper par `role` ;
- usage du générateur : `generator_generate` par jour, puis `generator_resume`.

Un tableau de bord privé n’est pas construit : il dépend du choix de l’outil de journaux en production.
