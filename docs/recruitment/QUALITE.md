# Rapport de qualité éditoriale — 21 décembre 2026

## Volume réel

| Élément | Nombre |
| --- | --- |
| Fiches métier rédigées | 50, sur 26 familles de secteur (sécurité privée, propreté, santé, BTP, agriculture, artisanat, énergie, juridique, distribution, immobilier, etc.) |
| Part des métiers informatique, IA, data et cybersécurité | 6 sur 50 |
| Modèles d’offres | 150 (trois contextes par métier : croissance, remplacement, création de poste ou réorganisation) |
| Modèles d’e-mails RH | 100 |
| Guides d’entretien | 100 (retour d’expérience et étude de cas pour chaque métier) |
| Fiches ROME consultables hors corpus | 1 923 |
| Fiches rattachées à un code ROME | 49 sur 50 (le vendeur en magasin reste sans code tant que la spécialité n’est pas choisie) |
| Fiches avec repère salarial Insee | 43 sur 50 |

Les objectifs de 500 métiers et 1 500 offres ne sont pas atteints. Le premier lot de 50 métiers et 150 offres est complet et contrôlé.

## Contrôles automatiques (`npm run test:recruitment`)

- Schéma Zod versionné validé pour les 50 fiches. Métiers connexes existants.
- 150 contextes uniques. Similarité lexicale maximale entre deux contextes inférieure à 0,5 (indice de Jaccard sur les mots de plus de trois lettres).
- Offres du lot de contrôle : similarité moyenne 0,35 et maximale 0,44 entre deux métiers.
- Aucun montant, avantage chiffré, « obligatoire » ou « exigé par la loi » dans le texte éditorial. Tout chiffre de salaire provient de l’Insee avec sa source.
- Aucun terme discriminatoire (âge, sexe, nationalité, situation familiale, apparence) dans les 150 offres.
- Aucune balise `JobPosting`.
- Pipeline de données vérifié : `scripts/sources.py --check` reproduit les instantanés depuis des archives épinglées par empreinte SHA-256.

## Relecture de l’échantillon de contrôle

Voir `ECHANTILLON-CONTROLE.md` (15 offres brutes).

Points solides :
- les contextes sont concrets et propres au métier (accès de nuit d’un site logistique, terrasse qui rouvre, rapprochement des paiements) ;
- les informations inconnues sont signalées entre crochets au lieu d’être inventées (rémunération, avantages, effectif, étapes) ;
- stage et alternance changent le vocabulaire (« sous supervision », tutorat, gratification) ;
- la rémunération n’est jamais remplie avec la moyenne Insee, qui décrit une catégorie et non une offre.

Limites constatées :
- toutes les offres partagent la même structure en sept blocs. La variété tient au contenu, pas à la mise en forme ;
- la phrase sur l’autonomie dépend seulement du niveau et se répète d’un métier à l’autre ;
- les offres font environ 150 mots. Un recruteur devra ajouter le contexte d’entreprise, qui fait la différence ;
- le secteur saisi s’affiche en en-tête mais ne modifie pas le contexte par défaut. Le champ « Votre contexte » permet de le remplacer ;
- l’écriture inclusive n’est appliquée qu’au titre (F/H) ;
- les fiches n’ont pas été relues par un professionnel de chaque métier.

## Indexation

Seules les 15 fiches `/metiers/<métier>` du lot de contrôle sont indexables, avec quatre rubriques (`/outils-recrutement`, `/metiers`, `/questions-entretien`, `/salaires`) et `/documentation/mcp`, soit 20 URL dans le sitemap. Les pages de modèles par métier, les rubriques qui recoupent un article du blog et les 35 autres fiches sont servies avec `noindex, follow`. Les pages anglaises de ces sections renvoient 404. Règles et justification dans `SEO.md`.
