# Dossier de distribution du MCP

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

Le registre publie `com.seeklon/recruitment`. La preuve [HTTP Ed25519](https://modelcontextprotocol.io/registry/authentication#http-authentication) porte sur `seeklon.com`. Le serveur [distant](https://modelcontextprotocol.io/registry/remote-servers) reste accessible en Streamable HTTP sur `https://www.seeklon.com/mcp`, sans identifiants client.

### Préparer une version

Utiliser Bash, curl, jq, OpenSSL 3, xxd et [mcp-publisher](https://github.com/modelcontextprotocol/registry/releases) dans le PATH. Version testée le 30 décembre 2026, 1.8.61. Vérifier la somme SHA-256 de l’archive avant extraction.

1. Modifier `integrations/seeklon/server.json`. Chaque [version publiée](https://modelcontextprotocol.io/registry/versioning) est immuable. Choisir une version SemVer inédite et vérifier la cohérence avec `initialize`. Le [schéma](https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json) accepte une description standard de 100 caractères. Le texte français dans les métadonnées éditeur est facultatif pour les clients.
2. Copier le manifeste public et vérifier les fichiers. La commande `check` valide localement puis auprès du registre sans authentification ni publication.

```bash
cp integrations/seeklon/server.json public/.well-known/mcp/server.json
bash scripts/mcp-registry.sh check
npm ci
npm run test:recruitment
npm run build
npm start -- -H localhost -p 3000
# Dans un second terminal à la racine du dépôt
BROWSER_BASE=http://localhost:3000 npx playwright test scripts/browser.spec.ts -g 'Registre MCP'
```

### Déployer après validation du diff

1. Déployer le correctif et vérifier d’abord `https://www.seeklon.com/.well-known/mcp-registry-auth` et le manifeste sous `www`.
2. Dans [Vercel → Domains](https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting), relever le réglage de `seeklon.com`. Si le domaine redirige globalement vers `www`, le rattacher au même déploiement de production que `www` après autorisation. La règle Next.js assure alors le 307 vers `www` pour les pages ordinaires et exclut le chemin de preuve. Aucun TXT requis. En cas de régression, restaurer le réglage relevé avant de revenir au déploiement précédent.
3. Vérifier le 200 direct en moins de 10 s, le type `text/plain` et le contenu de la preuve. Contrôler aussi les redirections, `initialize` et les 12 outils sans authentification.

```bash
bash scripts/mcp-registry.sh verify
BROWSER_BASE=https://www.seeklon.com npx playwright test scripts/browser.spec.ts -g 'Registre MCP'
```

### Publier après validation explicite

Conserver le PEM Ed25519 dédié à Seeklon hors Git, mode 600 dans un espace privé. Définir `SEEKLON_MCP_PEM` avec son chemin absolu. Seule la preuve publique figure dans `public/.well-known/mcp-registry-auth`. Conserver cette identité entre les versions.

```bash
bash scripts/mcp-registry.sh publish
bash scripts/mcp-registry.sh status
```

`publish` refait les vérifications, refuse une version déjà visible, compare la clé publique, puis exécute `login http --domain seeklon.com`, `validate --online` et `publish`. Le jeton reste dans un dossier temporaire supprimé à la sortie. Seul le login confirme que le registre atteint la preuve. Si la publication est acceptée et que [l’API publique](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.seeklon%2Frecruitment) tarde à afficher le manifeste exact, actif et le plus récent, relancer uniquement `status`.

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
