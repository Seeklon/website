# Dossier de distribution du MCP (aucune soumission effectuée)

## Prérequis communs

- Déployer `/mcp` en production sur `https://www.seeklon.com/mcp` et vérifier avec MCP Inspector.
- Pages publiques déjà prévues : documentation `/documentation/mcp`, confidentialité `/privacy`, mentions `/legal`, contact `/contact`.
- Faire relire la politique de confidentialité pour y mentionner les journaux techniques du MCP (aucun contenu conservé).

## Répertoire de plugins ChatGPT

Source : developers.openai.com/plugins, pages « Define tools », « Optimize metadata », « Plugin guidelines », « Upload and submit » (consultées le 21 décembre 2026).

- Manifeste Codex prêt : `integrations/seeklon/.codex-plugin/plugin.json` et `.mcp.json` (authentification `none`).
- Champs obligatoires restant à fournir : logo carré dédié (le logo actuel fait 1,4 Mo), vidéo de démonstration, cas d’usage, notes de version, conditions d’utilisation dédiées si le service est public.
- Avant soumission, exécuter le jeu `docs/recruitment/benchmark/prompts.jsonl` en mode développeur ChatGPT et consigner pour chaque requête l’outil choisi et les arguments. Viser zéro déclenchement sur les 20 requêtes négatives.
- Les règles interdisent la publicité dans les réponses. Les réponses du MCP ne contiennent aucun appel à l’inscription.

## Registre officiel MCP

- Fichier prêt : `integrations/seeklon/server.json` (schéma 2025-12-11, nom `com.seeklon/recruitment`, remote `streamable-http`).
- Le nom en `com.seeklon/` exige une preuve de domaine (enregistrement DNS TXT ou fichier HTTP `/.well-known/mcp-registry-auth`) générée avec `mcp-publisher`. Rien n’est généré.

## Claude

- Connecteur personnalisé utilisable dès le déploiement. Le répertoire Anthropic suit une procédure de candidature séparée, non engagée.

## Mécanismes de découverte

| Mécanisme | Statut |
| --- | --- |
| Serveur MCP Streamable HTTP | Standard officiel |
| `server.json` pour le registre MCP | Standard officiel du registre |
| Manifeste de plugin ChatGPT / Codex | Officiel OpenAI |
| OpenAPI 3.1 | Standard |
| `/.well-known/mcp/server.json` | Expérimental, aucun client connu ne le lit à ce jour |
| `llms.txt` | Convention communautaire, effet non démontré |
| JSON-LD (Organization, SoftwareApplication, BreadcrumbList, Article, DefinedTerm) | Standard schema.org, utilisé par les moteurs |
