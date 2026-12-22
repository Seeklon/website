# Coûts prévisionnels

Hypothèse : le site reste sur son hébergement actuel (configuration Vercel détectée dans `next.config.js`). Aucun service payant n’a été souscrit.

| Poste | Coût marginal | Justification |
| --- | --- | --- |
| API d’IA | 0 € | Génération par gabarits et données précalculées. Aucun appel externe. |
| Base de données | 0 € | Données embarquées dans le code (environ 1,8 Mo pour l’annuaire ROME, chargé côté serveur uniquement). |
| Calcul `/mcp` et `/api` | Négligeable | 7 ms en médiane par appel mesuré en local, réponses de 1 200 jetons au plus. Coût réel à confirmer sur la facturation de la plateforme. |
| Pages SEO | Nul | Pages statiques ou rendues à la demande et mises en cache. |
| Journaux de mesure | 0 € à faible | Lignes JSON dans les journaux de l’hébergeur. Une conservation longue ou un drain externe peut devenir payant. |
| Données sources | 0 € | ROME 4.0 (Licence ouverte ROME) et Insee (Licence Ouverte 2.0). |
| Maintenance | Temps humain | Relecture des nouvelles fiches et mise à jour annuelle des repères Insee. |

Risque principal : un usage abusif de `/mcp`. La limite est de 60 requêtes par minute et par adresse sur chaque instance. En production, il faut l’ajouter aussi au pare-feu de la plateforme.
