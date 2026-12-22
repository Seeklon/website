// Le sujet et le corps restent éditables avant tout envoi manuel.
const letters = `
approche|Un projet autour de [savoir-faire]|Votre travail sur [réalisation publique] m’a intéressé pour [raison précise]. Souhaitez-vous échanger sur la mission [objectif] chez [entreprise] ?
recommandation|Mise en relation|[Contact autorisé] m’a proposé de vous écrire au sujet de [mission]. Je peux vous transmettre la fiche détaillée si le sujet vous intéresse.
salon|Notre échange à [événement]|Vous évoquiez [sujet professionnel]. Voici comme convenu [lien] et les modalités de candidature pour rejoindre [équipe].
portfolio|À propos de [projet]|Sur votre portfolio, j’ai remarqué [choix technique]. Nous rencontrons une difficulté comparable sur [périmètre]. Accepteriez-vous un premier échange ?
mobilite|Mobilité interne|Un poste s’ouvre dans [service]. Vous pouvez rencontrer [référent] pour explorer les missions avant de décider de déposer une candidature.
ancien|De nouvelles missions chez [entreprise]|Depuis votre passage dans l’équipe, [changement]. Seriez-vous disponible pour discuter du rôle que vous pourriez y tenir aujourd’hui ?
vivier|Une opportunité dans votre domaine|Vous aviez accepté que nous vous recontactions pour [famille de postes]. Voici [fiche]. Dites-moi si vous préférez ne plus recevoir ces propositions.
relance|Suite à ma proposition|Avez-vous eu le temps de consulter [fiche] ? Sans réponse, je ne vous relancerai plus sur cette opportunité.
forum|Rencontrons-nous au forum|L’équipe sera à [lieu] le [date]. Vous pouvez réserver [créneau] ou venir directement avec vos questions sur nos métiers.
collectif|Présentation de l’équipe|Le [date], nous présenterons les projets et contraintes du service en ligne. Participation facultative via [lien], sans évaluation.
reception|Candidature reçue|Nous avons reçu votre dossier. [Équipe] l’étudiera au regard de [critères publiés]. Vous aurez de nos nouvelles avant le [date].
spontanee|Votre candidature spontanée|Merci pour votre démarche. Nous n’avons actuellement aucune ouverture correspondant à [domaine]. Vous trouverez les prochaines publications sur [page].
doublon|Deux versions de votre dossier|Nous avons reçu deux candidatures pour la même référence. Quelle version souhaitez-vous nous voir examiner ?
piece|Document à compléter|Il manque [pièce nécessaire] pour vérifier [critère]. Pourriez-vous la déposer via [espace sécurisé] avant le [date] ?
illisible|Fichier difficile à ouvrir|Nous n’arrivons pas à lire [fichier]. Pouvez-vous le déposer à nouveau au format [format accessible] via [canal sécurisé] ?
lien|Accès à votre réalisation|Le lien vers [réalisation] demande une autorisation. Un extrait anonymisé ou une présentation orale conviendrait également.
precision|Précision sur votre expérience|Dans [projet], quel livrable avez-vous réalisé directement ? Quelques lignes suffisent pour nous aider à comprendre votre contribution.
disponibilite|Calendrier de prise de poste|Le démarrage est envisagé entre [dates]. Cette période vous convient-elle ou devons-nous étudier un autre calendrier ?
perimetre|Périmètre du poste|Le quotidien se partage entre [activité A] et [activité B]. Cette répartition correspond-elle à ce que vous recherchez ?
retrait|Retrait confirmé|Nous prenons acte de votre décision et arrêtons le processus pour cette référence. Merci du temps consacré à nos échanges.
invitation|Proposition d’entretien|Nous aimerions vous rencontrer pour discuter de [mission]. Le [date] à [heure et fuseau] ou le [alternative] vous conviendrait-il ?
telephone|Premier appel|Je vous propose un appel de [durée] pour vérifier ensemble les missions, les conditions et le calendrier. Quel créneau préférez-vous parmi [options] ?
visio|Lien de visioconférence|Retrouvons-nous le [date et heure] sur [lien]. En cas de difficulté, vous pourrez joindre [contact] pour passer au téléphone.
site|Accès à nos locaux|Votre rendez-vous est prévu à [adresse]. Présentez-vous à [accueil] et demandez [contact]. Le trajet depuis [repère] prend environ [durée].
confirmation|Rendez-vous confirmé|Je vous confirme notre entretien du [date et heure] avec [fonction], à [lieu ou lien]. Nous prévoyons [durée], questions comprises.
rappel|Notre rendez-vous de demain|Voici un rappel pour demain à [heure]. Si vous avez un empêchement, [contact] peut vous proposer un autre horaire.
report|Demande de report|Un imprévu de notre côté nous oblige à déplacer l’entretien. Veuillez nous en excuser. Pourriez-vous choisir entre [options] ou proposer une autre date ?
annulation|Entretien annulé|Le rendez-vous du [date] est annulé en raison de [motif communicable]. Nous préciserons la suite du processus d’ici le [date].
absence|Nouveau créneau possible|Nous n’avons pas pu échanger à l’heure prévue. Souhaitez-vous convenir d’un autre moment ? Nous restons joignables via [canal].
panne|Reprendre notre entretien|La connexion a interrompu notre échange. Nous reprendrons à partir de [sujet], sans recommencer les étapes terminées. Voici [options].
amenagement|Format de l’entretien|Nous pouvons adapter le format, la durée ou le lieu de l’entretien. Vous pouvez nous indiquer les modalités utiles sans communiquer d’information médicale.
trajet|Organisation de votre déplacement|Avant de réserver, consultez [modalités de prise en charge] et faites confirmer [trajet] par [contact]. Une rencontre à distance est aussi envisageable [à vérifier].
programme|Déroulé de la rencontre|Nous commencerons par [activité], puis [séquence]. Gardez vos questions pour le temps dédié avec [personne] en fin de séance.
equipe|Rencontre avec vos futurs collègues|[Équipe] vous présentera un dossier type et ses méthodes de travail. Vous pourrez notamment aborder [sujet] avec [fonction].
manager|Échange avec la personne responsable|Le prochain entretien portera sur les objectifs des premiers mois et les décisions qui vous reviendraient. Voici les disponibilités de [responsable].
binome|Séance en binôme|Pendant [durée], vous explorerez un problème fictif avec [fonction]. Nous observerons surtout la manière dont vous explicitez vos choix.
jury|Composition du jury|Vous rencontrerez [fonctions]. Chacun abordera un thème distinct parmi [thèmes]. Une seule présentation de votre parcours sera nécessaire.
visite|Visite du site|Nous vous proposons de découvrir [zone] pour mieux comprendre le poste. Avant de venir, consultez les consignes d’accès et de sécurité [lien].
final|Dernier entretien|Il reste à éclaircir [point professionnel]. Nous consacrerons [durée] à ce sujet puis répondrons à vos questions avant la décision.
langue|Partie de l’entretien en [langue]|Pour reproduire [interaction liée au poste], nous mènerons [séquence] en [langue]. L’objectif est de vérifier [capacité concrète].
exercice|Cas pratique|Vous trouverez [énoncé fictif] en pièce jointe. Limitez votre travail à [durée]. Les critères sont [critères], sans utilisation commerciale du rendu.
consignes|Précision sur la consigne|La question [numéro] porte sur [objectif]. Nous transmettons cette précision à toutes les personnes participant à l’exercice.
outils|Outils autorisés pour le cas|Vous pouvez utiliser [outils] pendant la séance. Merci d’indiquer les ressources employées et de ne saisir aucune donnée confidentielle.
delai|Délai supplémentaire|La date de remise passe au [date et heure] pour l’ensemble du groupe. Les critères et le temps de travail conseillé restent inchangés.
rendu|Exercice bien reçu|Votre travail est accessible à l’équipe d’évaluation. Nous reviendrons vers vous le [date] pour discuter de votre démarche.
restitution|Présentation de votre solution|Préparez une explication de [durée] sur vos hypothèses et un compromis que vous avez dû faire. Aucun support supplémentaire n’est attendu.
debrief|Retour sur l’exercice|Votre choix de [approche] répondait à [objectif]. Sur [point], nous aurions aimé comprendre comment vous vérifiez [résultat]. Un échange est possible le [date].
alternative|Autre format d’évaluation|Nous proposons [alternative] pour démontrer la même compétence. La grille d’évaluation reste identique. Ce format vous conviendrait-il ?
protection|Confidentialité des exemples|Pour la présentation, remplacez les noms et montants réels par des données fictives. Vous pouvez décrire la méthode sans partager de document interne.
references|Autorisation de prise de références|Acceptez-vous que nous contactions [référence] sur [sujets professionnels] ? Nous attendrons votre accord et celui de cette personne avant tout appel.
attente|Point sur votre candidature|L’équipe termine les entretiens. Nous avions annoncé un retour le [date] et vous tiendrons désormais au courant au plus tard le [nouvelle date].
decision|Décision décalée|La validation de [élément] prend plus de temps que prévu. Prévenez-moi si votre propre calendrier nécessite une réponse avant [date].
pause|Recrutement en pause|Le besoin doit être réexaminé à la suite de [motif]. Aucune nouvelle étape n’est programmée. Nous ferons un point le [date].
reprise|Reprise du recrutement|Le poste est de nouveau ouvert avec [modifications]. Souhaitez-vous reprendre à l’étape [étape] après lecture de la fiche mise à jour ?
fermeture|Suppression de l’ouverture|Notre organisation a changé et nous renonçons à pourvoir ce poste. Nous arrêtons donc le processus pour toutes les candidatures.
refus|Réponse à votre candidature|Nous ne poursuivrons pas votre candidature. Pour cette mission, nous avons privilégié une expérience de [critère annoncé] directement applicable à [tâche]. Merci pour votre démarche.
refus-entretien|Suite à notre rencontre|Merci pour vos exemples sur [point fort]. Nous avons décidé de ne pas poursuivre car [écart professionnel lié au poste]. Je peux vous détailler ce retour par téléphone.
refus-test|Décision après le cas pratique|Nous avons apprécié [élément concret]. Le rendu ne permettait toutefois pas de vérifier [critère communiqué]. Nous ne proposons donc pas d’étape supplémentaire.
pourvu|Poste pourvu|Nous venons de conclure ce recrutement. Votre dossier n’a pas pu être examiné avant la clôture. Merci de l’intérêt porté à [activité].
autre|Une piste dans une autre équipe|Nous ne retenons pas votre candidature pour cette mission. Une autre équipe recherche [compétence]. Souhaitez-vous recevoir la fiche avant tout partage de dossier ?
accord-vivier|Garder le contact|Seriez-vous d’accord pour conserver votre dossier pendant [durée] afin de vous proposer [types de postes] ? Voici [notice] et le moyen de retirer votre accord.
fin-vivier|Fin de conservation du dossier|La période prévue pour le suivi de votre dossier se termine le [date]. Les modalités de suppression et vos droits figurent dans [notice].
droits|Votre demande concernant vos données|Nous avons transmis votre demande à [service compétent]. Le suivi se fera via [canal sécurisé]. Merci de ne pas envoyer de justificatif par retour de courriel.
correction|Rectification du dossier|La modification demandée sur [rubrique] a été effectuée [à confirmer]. Vous pouvez en vérifier l’exactitude dans [espace sécurisé].
avis|Votre avis sur le parcours|Accepteriez-vous de répondre à [questionnaire facultatif] sur la clarté des étapes ? Votre réponse est indépendante de la décision de recrutement.
retour|Votre demande de retour|Je peux détailler les observations liées à [critère] le [créneau]. Nous nous limiterons à votre entretien et aux attentes de la fonction.
budget|Fourchette prévue|Le budget validé est de [montants bruts et période], avec [part variable éventuelle]. Ces conditions vous permettent-elles d’envisager la suite ?
horaires|Organisation des horaires|Le planning comprend [plages et rotations] avec [préavis]. Nous pouvons préciser ensemble les contraintes liées à cette organisation.
distance|Travail à distance|L’équipe se retrouve à [lieu] selon [rythme]. Voici les modalités applicables au reste de la semaine [lien]. Quels points souhaitez-vous clarifier ?
deplacements|Fréquence des déplacements|Les interventions couvrent [zone] à raison de [fréquence]. Les nuitées et frais sont traités selon [règles validées]. Ce périmètre vous convient-il ?
stage|Objet du stage|Le stage porterait sur [objectif pédagogique] avec [tuteur]. Votre établissement peut-il confirmer les dates et les objectifs à inscrire dans la convention ?
alternance|Rythme d’alternance|Pour organiser le tutorat, pourriez-vous transmettre le calendrier école-entreprise et la date de rentrée prévus pour [formation] ?
ecole|Coordination avec l’école|Avec votre accord, nous proposons un échange avec [référent pédagogique] sur les compétences visées et les modalités de suivi. Quel canal privilégier ?
interim|Détails de la mission temporaire|La mission est prévue du [début] au [fin] sur [site]. [Agence] vous confirmera les conditions avant toute prise de poste.
freelance|Cadrage de la prestation|Voici le résultat attendu [livrable], les échéances et le budget [montant]. Pouvez-vous préciser votre méthode et les exclusions de votre proposition ?
saison|Calendrier de la saison|Les besoins se concentrent sur [période]. Voici les dates d’ouverture, le rythme et les conditions pratiques [lien]. Pour quelles semaines êtes-vous disponible ?
remplacement|Période de remplacement|La passation est prévue le [date]. Les priorités à maintenir sont [activités]. Nous préciserons les conditions de fin de mission lors de l’échange.
creation|Création de poste|Le périmètre est en construction. [Décisions] sont déjà arrêtées et [sujets] restent ouverts. Quel appui vous semblerait utile au démarrage ?
mutation|Passage dans la nouvelle équipe|Pour organiser votre mobilité, nous proposons une réunion entre les deux responsables et vous le [date]. L’objectif sera de convenir du calendrier de transition.
temps-partiel|Répartition du temps de travail|Pour [volume horaire], l’équipe doit couvrir [plages]. Les autres heures peuvent être discutées selon [marge réelle]. Quelle répartition proposeriez-vous ?
proposition|Présentation des conditions|Nous souhaitons discuter avec vous d’une proposition pour ce poste. [Contact] vous présentera les conditions validées et répondra à vos questions le [date].
ecrit|Document à examiner|Le document reprenant les conditions discutées est disponible sur [accès sécurisé]. Merci de vérifier notamment [points] et de signaler toute divergence.
negociation|Suite à votre demande|Nous avons bien compris votre demande concernant [élément]. Je dois la faire examiner par [fonction] avant de pouvoir vous répondre le [date].
revision|Conditions révisées|La nouvelle version datée du [date] modifie [rubrique]. Merci de consulter le document complet via [canal sécurisé] avant de vous prononcer.
reflexion|Temps de réflexion|Nous pouvons prolonger le délai de réponse jusqu’au [date]. D’ici là, [contact] reste disponible pour éclaircir les derniers points.
decline|Votre décision|Merci de nous avoir informés de votre décision de décliner la proposition. Si vous souhaitez partager ce qui a pesé dans votre choix, je suis disponible.
acceptation|Prochaines étapes administratives|Nous avons reçu votre réponse positive. [Service] vous indiquera les formalités restantes et le canal à utiliser pour vos documents.
signature|Signature du document|L’invitation à signer proviendra de [service vérifié]. Si vous ne la recevez pas d’ici [date], contactez [référent] sans transmettre de pièce par courriel.
demarrage|Date de démarrage|Pour préparer votre arrivée, pouvez-vous confirmer le [date] convenu avec [responsable] ? Nous organiserons ensuite l’accueil avec l’équipe.
bienvenue|Bienvenue dans l’équipe|Nous vous attendons le [date] à [heure] à [lieu]. [Prénom et fonction] vous accueillera et vous présentera le programme de la matinée.
materiel|Préparation du matériel|Le poste de travail comprend [matériel]. Signalez à [service] les équipements complémentaires nécessaires à vos missions avant le [date].
acces|Première connexion|Vous recevrez les instructions de connexion via [canal officiel]. En cas de difficulté, contactez [assistance]. Ne partagez jamais votre mot de passe.
tuteur|Votre accompagnement|[Tuteur] sera votre interlocuteur pour [missions]. Un premier point est prévu le [date] pour définir vos objectifs d’apprentissage.
semaine|Votre première semaine|Au programme figurent [rencontres], [formation] et [premier dossier]. Le calendrier est disponible sur [espace]. Nous l’ajusterons ensemble.
distance-accueil|Accueil à distance|Votre premier rendez-vous aura lieu sur [lien] à [heure et fuseau]. Nous vérifierons les accès avant de rejoindre l’équipe pour [activité].
formation|Inscription à la formation|La session [intitulé] est prévue le [date]. Voici les prérequis et le temps réservé sur votre planning [détails]. Contactez [référent] si besoin.
bilan|Point après la prise de poste|Lors de notre échange du [date], nous reviendrons sur une réussite, un blocage et les ressources utiles pour les prochaines semaines.
passation|Organisation de la passation|Nous avons réservé [durée] avec [fonction] pour passer en revue les dossiers ouverts. Vous trouverez la liste des priorités sur [espace].
objectifs|Objectifs du premier mois|Nous proposons de commencer par [résultat observable]. Le [date], nous vérifierons ensemble les moyens disponibles et les points à ajuster.
cloture|Fin du parcours d’accueil|Votre parcours initial se termine le [date]. Quels repères vous ont manqué et quels sujets souhaitez-vous approfondir avec [responsable] ?
`
export const emails=letters.trim().split('\n').map(line=>{
 const [slug,title,message]=line.split('|')
 return {slug,title,body:'Objet — '+title+' • [poste]\n\nBonjour [prénom],\n\n'+message+'\n\nBien cordialement,\n[Signature]'}
})
