# Prochaines améliorations, classées par retour sur investissement

1. Déployer `/mcp` et les pages, puis exécuter le jeu de 100 requêtes dans ChatGPT (mode développeur) et Claude. C’est la seule façon de mesurer le déclenchement réel, aucune mesure n’existe aujourd’hui.
2. Faire relire les 35 fiches non indexées par lots de 10 et les ajouter à `sample` dans `components/recruitment/pages.ts`.
3. Implémenter la reprise automatique dans l’application selon `INTEGRATION-APP.md` (brouillon temporaire, identifiant à usage unique, confirmation explicite).
4. Adapter le contexte par défaut au secteur saisi (une variante par grand secteur) pour les 15 métiers les plus demandés selon la mesure.
5. Étendre le corpus par familles ROME à forte demande (vagues de 50), avec le test de quasi-doublons comme garde-fou.
6. Ajouter les identifiants ESCO (API ESCO, licence CC BY 4.0) aux fiches. Le champ `esco` existe mais il est vide.
7. Préparer la soumission au répertoire ChatGPT et au registre MCP selon `DISTRIBUTION.md` (logo dédié, vidéo, preuve de domaine), après accord.
8. Proposer une version anglaise pour les métiers internationaux (IA, data, développement) si la mesure montre une demande.
9. Construire un tableau de bord privé une fois l’outil de journaux de production choisi.
