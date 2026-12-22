# Contrat d’intégration avec l’application Seeklon (à implémenter côté app)

Statut : proposé. Rien n’est implémenté dans `app.seeklon.com`. Le site vitrine propose aujourd’hui « Créer un compte » ou « Se connecter » puis copier-coller du texte.

## Objectif

Permettre à un recruteur de reprendre l’offre générée (vitrine ou MCP) dans Seeklon, avec ses compétences et critères, sans placer de contenu dans une URL et sans rien créer sans action explicite.

## Flux proposé

1. Sur la vitrine, le clic « Reprendre dans Seeklon » envoie `POST https://app.seeklon.com/api/public/draft-handoffs` avec le brouillon (JSON ci-dessous). Requête CORS limitée à l’origine `https://www.seeklon.com`.
2. L’application stocke le brouillon chiffré pendant 30 minutes, sans compte associé, et renvoie un identifiant opaque à usage unique (`hid`, 128 bits aléatoires).
3. La vitrine ouvre `https://app.seeklon.com/register?handoff=<hid>` (ou `/login`). L’identifiant ne contient aucune donnée.
4. Après inscription ou connexion, l’application affiche un aperçu : « Importer ce brouillon d’offre ? ». Rien n’est créé tant que le recruteur n’a pas confirmé.
5. À la confirmation, l’application crée un brouillon d’offre non publié, avec compétences et critères de comparaison, puis supprime le `hid`.

## Charge utile

```json
{
  "schema": "seeklon.offer-draft/1",
  "source": "website-generator | mcp",
  "role": { "slug": "developpeur-python", "title": "Développeur Python", "rome": "M1805" },
  "contract": "CDI", "level": "Senior", "location": "Paris", "sector": "Finance", "size": "PME",
  "text": "…offre complète…",
  "skills": { "required": ["…"], "optional": ["…"] },
  "criteria": [{ "skill": "…", "check": "…" }]
}
```

Limites : 20 Ko, aucun champ libre hors `text`, aucune donnée de candidat.

## Mesure attribuable

Le paramètre `utm_content=generator_fr` existe déjà sur les liens d’inscription. L’application peut compter, sans les relier à une personne côté vitrine : inscriptions avec `handoff`, brouillons importés, premières offres publiées, premières candidatures reçues.

## Côté MCP

Une version ultérieure pourrait ajouter un outil en écriture `prepare_seeklon_handoff`, annoté `readOnlyHint: false`, qui renvoie seulement un lien de reprise. Il n’est pas implémenté pour garder un serveur public strictement en lecture seule.
