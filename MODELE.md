# Intelligence exploratoire — modèle v2

Modèle conceptuel d’une intelligence qui ne se contente pas de résoudre des problèmes : elle explore, découvre, anticipe et réorganise son propre réseau. Cette version reprend le modèle construit dans la discussion d’origine et sa première représentation 3D, et corrige ce qui y manquait.

<!-- AUTO:COMPTE -->
28 fonctions, 77 liens, 6 boucles
<!-- /AUTO:COMPTE -->

Les tableaux de ce document sont générés à partir de `source/modele.js`, qui est la seule source de vérité. La page `intelligence-exploratoire-v2.html` est générée à partir du même fichier.

Les règles du réseau de routes ont été programmées et mesurées dans une maquette : voir `MAQUETTE.md`. Elle a conduit à réécrire quatre règles de la section 9, et à en ajouter une sur les limites des carrefours (R10). Quatre ajouts sont venus ensuite de l’auteur du modèle : une pensée tient plusieurs notions à la fois et les articule en toile (fonction **Assemblage**, règle R1) ; certaines notions sont centrales, les pensées s’organisent autour d’elles et y reviennent sans cesse (règle R1) ; le système mesure sa propre ébullition et la pondère (fonction **Jauge d’ébullition**, règle R11) ; et deux domaines dont les notions se supposent sont liés d’emblée : avoir la notion de molécule, c’est déjà tenir quelque chose de celle d’atome. Le réseau de départ suit donc le sens des notions, pas le hasard, et ce qui va de soi reste relié (fonctions **Représentations** et **Connexions**, règles R1 et R4). Trois autres ont suivi. Ce que l’on demande à un esprit façonne son réseau : un spécialiste n’a pas les mêmes routes qu’un autre (fonction **Entretien différencié**, règle R4). Il n’a pas non plus les mêmes notions : sa pratique lui en apprend que les autres n’ont pas, et il en naît des besoins que lui seul a (fonctions **Représentations** et **Contexte et buts**, règles R1 et R4). Et des domaines nouveaux peuvent se former, où naissent des besoins que le système est seul à avoir (fonctions **Restructuration** et **Contexte et buts**, règle R6).

## 1. Définition

> L’intelligence serait la capacité d’un système à organiser et réorganiser ses ressources, à apprendre de l’expérience, à anticiper ses besoins et à explorer de lui-même de nouvelles relations entre ses connaissances. Elle ne se contente pas de résoudre des problèmes : elle les découvre et les formule.

Trois idées portent le modèle, toutes issues de la discussion :

1. **Un réseau de routes inégales.** Les connaissances forment un réseau de transport : autoroutes, routes, sentiers. Le système n’entretient pas toutes les routes avec la même énergie, et ne supprime pas celles qui servent peu.
2. **Une réorganisation préparée d’avance.** Par ses réflexions et ses anticipations, le système ébauche les restructurations avant qu’elles deviennent nécessaires.
3. **Trouver des problèmes.** L’exploration de liaisons improbables fait apparaître des questions que personne n’avait posées. Un tri par projection (l’arbre des conséquences) distingue les idées fécondes des idées stériles sans tout explorer.

## 2. Ce que la v2 change

| | Version 1 | Version 2 | Pourquoi |
|---|---|---|---|
| Structure | 21 fonctions et 48 liens à plat, 4 familles de couleurs | 28 fonctions, 77 liens, organisés en 3 strates et 6 boucles | Les boucles sont le cœur du modèle ; elles étaient invisibles |
| Pensée | Un rapprochement entre deux notions | Fonction **Assemblage** : une pensée tient plusieurs notions à la fois et les articule en toile | Relier deux notions n’est que le cas le plus simple |
| Ébullition | Non mesurée | Fonction **Jauge d’ébullition** : cinq signes pondérés, et une pondération de la part libre | Le système n’avait aucune lecture de sa propre effervescence |
| Temps | Non représenté | Chaque lien porte un tempo : rapide, lent, très lent | La discussion distingue trois échelles : le trafic, les voies, les infrastructures |
| Entretien du réseau | Absent | Fonction **Entretien différencié** : chaque route paie son entretien | C’est l’idée de départ : ne pas entretenir toutes les routes de la même façon |
| Restructuration | Absente (seule la plasticité figurait) | Fonction **Restructuration**, préparée par l’anticipation | « Préparer l’ébauche de ces restructurations » est la deuxième idée du modèle |
| Moteur de l’exploration | Aucun | Fonction **Curiosité** | Rien n’expliquait pourquoi le système explorerait sans y être poussé |
| Part d’exploration | Implicite | Fonction **Dosage de l’exploration** | C’est la question sur laquelle la discussion s’achève |
| Connaissances | Un seul bloc | **Représentations** (les villes) et **Connexions** (les routes) | Le réseau change ses routes, mais aussi ses villes |
| Retour d’expérience | Un seul signal | Trois erreurs : prédiction, sélection, confiance | Elles n’alimentent pas les mêmes boucles |
| Découverte | Reliée au contexte | Passe par la **(Re)formulation** ; la projection peut aussi faire surgir un problème | Trouver une anomalie n’est pas encore poser un problème |
| Les trois vues | Indépendantes | Le réseau de routes et l’arbre sont des zooms du système, reliés fonction par fonction, et se déroulent par étapes | Montrer que c’est un seul modèle |
| Explications | Une ligne par élément | Une fiche par fonction et par lien : rôle, exemple, confusion à éviter, équivalent artificiel, solidité, entrées et sorties | Demande explicite de la seconde discussion |
| Réseaux artificiels | Non traité | Un équivalent candidat par fonction et par boucle ; maquette de règles ; ordre de construction | C’est le but annoncé du schéma |
| Solidité | Non indiquée | Chaque fonction est marquée : mécanisme étudié, plausible, hypothèse du modèle | Ne pas présenter une hypothèse comme un fait |

## 3. Lecture d’ensemble

Trois strates, de bas en haut :

- **Le réseau et ses chantiers.** Ce que le système sait, comment c’est relié, et les travaux lents qui transforment ces liaisons.
- **La circulation des idées.** Ce que le système fait de son réseau, ici et maintenant : mobiliser, explorer, projeter, trier, agir.
- **La régulation.** Ce qui règle la circulation et les chantiers : combien explorer, quand s’arrêter, quoi protéger, à quel coût.

La pensée va de gauche à droite. L’expérience revient par le bas, où elle transforme le réseau, et par le haut, où elle transforme la manière de penser.

Deux fonctions font l’interface entre le réseau et la pensée : le **routage** fait monter les connaissances vers la pensée ; l’**anticipation** fait redescendre la pensée vers le réseau, pour le préparer.

Une pensée n’est pas un trajet d’une notion à une autre. Le routage amène plusieurs notions à la fois ; l’**assemblage** les tient ensemble et les articule entre elles. C’est cette toile, et non une paire, qui est l’unité de la circulation.

## 4. Garde-fous

Ces distinctions viennent des réserves formulées pendant la discussion. Elles évitent les contresens les plus probables.

1. **Le trafic n’est pas la route.** Mobiliser une connaissance est instantané ; modifier le réseau est lent. D’où trois fonctions : routage, plasticité, restructuration.
2. **Déclasser n’est pas effacer.** Une voie peu entretenue reste empruntable. Une piste élaguée laisse intactes les connaissances qui l’avaient nourrie.
3. **Foisonnement n’est pas validité.** Une idée fausse peut bourgeonner ; une idée féconde peut sembler pauvre. D’où plusieurs critères, et le passage par le réel.
4. **L’organisation prime sur la quantité.** Ni le réseau le plus dense ni le plus plastique ne l’emporte, mais celui qui fait communiquer les bonnes régions au bon moment.
5. **Les connaissances pertinentes, pas toutes.** La mobilisation procède par élargissements successifs.
6. **Tout a un coût.** Entretenir, explorer, anticiper, se surveiller : chaque fonction puise dans le même budget.
7. **Pas de chef d’orchestre.** Les fonctions sont des rôles, pas des organes ni des modules. Des règles locales et des signaux diffus peuvent les remplir.
8. **L’anticipation s’apprend.** Préparer d’avance n’est rentable que si les paris sont corrigés par l’expérience.
9. **Une pensée est un assemblage.** Elle tient plusieurs notions à la fois, souvent de plusieurs domaines, et les articule entre elles. Relier deux notions n’en est que le cas le plus simple. Et toutes les notions n’y pèsent pas autant : quelques-unes sont centrales, tout s’articule autour d’elles, et l’on y revient sans cesse.
10. **Ébullition n’est pas fécondité.** La jauge mesure une quantité d’activité qui cherche et qui invente, pas ce que cette activité vaut.
11. **Tout le monde n’a pas les mêmes notions.** Ce qu’un esprit pratique lui en apprend que les autres n’ont pas, et ses besoins en dépendent. Deux réseaux ne diffèrent pas seulement par la largeur de leurs routes : ils n’ont pas les mêmes villes.

## 5. Les fonctions

*(v2)* signale une fonction ajoutée ou scindée dans cette version.

<!-- AUTO:FONCTIONS -->
| Fonction | Strate | Rôle | Équivalent candidat en réseau artificiel | Solidité |
|---|---|---|---|---|
| **Représentations** *(v2)* | Le réseau et ses chantiers | Les « villes » du réseau : notions, savoirs et savoir-faire, chacun porté par un ensemble d’unités. | Représentations distribuées — Vecteurs d’activation (embeddings) : chaque concept est un motif réparti sur de nombreuses unités, pas une unité dédiée. | Mécanisme étudié |
| **Connexions** *(v2)* | Le réseau et ses chantiers | Les « routes » entre les villes : du sentier de terre à l’autoroute, selon l’investissement reçu. | Poids à deux vitesses — Poids synaptiques. Une piste : deux composantes par connexion, une lente (la largeur de la route) et une rapide (la trace d’usage récent, ou l’ébauche). La limite des carrefours correspond à une contrainte sur ce que chaque unité peut recevoir et émettre : normalisation des poids entrants et sortants, goulot d’information. | Mécanisme étudié |
| **Plasticité** | Le réseau et ses chantiers | Élargit ou rétrécit durablement les routes, selon ce qui a circulé et ce que cela a donné. | Règle d’apprentissage — Mise à jour des poids : descente de gradient, ou règle locale de type hebbien modulée par un signal de réussite. | Mécanisme étudié |
| **Restructuration** *(v2)* | Le réseau et ses chantiers | Refait le plan du réseau : ouvre ou déclasse des voies, crée, fusionne ou redécoupe des villes, fait naître des domaines. | Recâblage dynamique — Créer et supprimer des connexions en cours d’apprentissage (entraînement parcimonieux dynamique, familles SET et RigL), faire croître le réseau, apprendre de nouvelles représentations. | Plausible |
| **Consolidation** | Le réseau et ses chantiers | Stabilise ce qui a fait ses preuves et le protège des apprentissages suivants. | Protection des acquis — Pénaliser la modification des poids importants (EWC, intelligence synaptique), rejouer d’anciens exemples, ou séparer un apprentissage rapide d’un apprentissage lent. | Mécanisme étudié |
| **Entretien différencié** *(v2)* | Le réseau et ses chantiers | Ne dépense pas la même énergie pour toutes les routes : chacune garde la largeur que son usage justifie. | Prix par poids — Une pénalité qui fait payer chaque poids et le met en balance avec ce qu’il fait gagner (régularisation L1, compromis débit-distorsion) : un poids décroît dès que son utilité passe sous son prix, sans coupe brutale, et la taille du réseau découle du prix au lieu d’être fixée d’avance. La décroissance proportionnelle (« weight decay ») sous un budget fixe donne des résultats proches quand ce budget est bien choisi. | Plausible |
| **Pistes en réserve** | Le réseau et ses chantiers | Garde à bas coût les idées dont on ne sait pas encore ce qu’elles valent. | Archive de pistes — Archive d’hypothèses diverses, à la manière des méthodes qualité-diversité (MAP-Elites, Go-Explore), réévaluée quand le modèle du monde change. | Hypothèse du modèle |
| **Contexte et buts** | La circulation des idées | La situation présente et ce que le système cherche, y compris les buts qu’il s’est donnés lui-même. | État et but courants — État de la tâche et but, fournis en entrée (conditionnement par le but). Les buts peuvent être produits par le système lui-même. | Mécanisme étudié |
| **Routage flexible** | La circulation des idées | Mobilise pour un instant les connaissances pertinentes : il règle le trafic, pas les routes. | Attention et portes — Mécanismes d’attention et de portes (gating) dépendant du contexte ; récupération dans une mémoire associative, par cercles de plus en plus larges. | Mécanisme étudié |
| **Assemblage** *(v2)* | La circulation des idées | Tient plusieurs notions ensemble et les articule entre elles : une pensée est une toile, pas un trait entre deux points. | Composition et liaison — Mettre en relation tous les éléments d’un contexte : auto-attention (chaque élément pondère tous les autres), mémoire ou espace de travail partagé, liaison de variables, représentations compositionnelles. Le regroupement en une notion correspond à l’apprentissage d’une représentation qui résume un ensemble. | Plausible |
| **Exploitation** | La circulation des idées | Emprunte les chemins connus pour traiter un problème déjà identifié. | Inférence gloutonne — Suivre les associations les plus fortes : choisir le meilleur candidat connu, sans tirage aléatoire. | Mécanisme étudié |
| **Exploration libre** | La circulation des idées | Essaie des associations rares ou improbables, sans objectif fixé d’avance. | Échantillonnage exploratoire — Tirage aléatoire à température élevée, prime à la nouveauté, sauts à longue distance dans le graphe d’associations. | Mécanisme étudié |
| **Découverte** | La circulation des idées | Fait apparaître ce qu’on ne cherchait pas : une question, une contradiction, un problème caché, une possibilité. | Détection de surprise — Repérer ce que le modèle n’explique pas (surprise, incohérence), puis en faire un but : c’est le principe des agents qui se donnent leurs propres objectifs. | Plausible |
| **(Re)formulation** | La circulation des idées | Transforme une trouvaille en problème bien posé, ou repose autrement un problème existant. | Changement de représentation — Ré-encoder le problème : changer d’abstraction, de variables ou d’espace de recherche avant de chercher une solution. | Plausible |
| **Projection** | La circulation des idées | Déroule les conséquences d’une idée comme un arbre : le tronc, les grosses branches, puis les petites. | Modèle du monde — Déroulés imaginés à partir d’un modèle du monde (rollouts) et recherche arborescente, comme dans la recherche de Monte-Carlo (MCTS). | Mécanisme étudié |
| **Évaluation** | La circulation des idées | Estime ce que vaut une piste, sur plusieurs critères, et avec quelle incertitude. | Critique multi-critères — Fonction de valeur à plusieurs têtes, une par critère, accompagnée d’une estimation d’incertitude (par exemple un ensemble de modèles). | Plausible |
| **Allocation** | La circulation des idées | Décide du sort de chaque piste : développer, connecter, réserver, élaguer ou tester. | Valeur du calcul — Méta-raisonnement : choisir la prochaine opération par sa valeur attendue ; répartir un budget entre branches comme un bandit (UCB), avec temps de calcul adaptatif et élargissement progressif. | Plausible |
| **Élagage** | La circulation des idées | Cesse d’investir dans une piste reconnue comme impasse, parfois avant de l’avoir explorée jusqu’au bout. | Arrêt de branche — Cesser d’étendre une branche de l’arbre de recherche (coupe par borne, arrêt précoce). Les poids du réseau ne sont pas touchés. | Mécanisme étudié |
| **Action et test** | La circulation des idées | Confronte la piste retenue au réel : agir, expérimenter, ou chercher l’information qui tranche. | Action, apprentissage actif — Agir dans l’environnement ; en apprentissage actif, choisir l’expérience dont le résultat sera le plus informatif. | Mécanisme étudié |
| **Retour d’expérience** | La circulation des idées | Compare ce qui s’est passé à ce qui était attendu, et distingue trois sortes d’erreurs. | Signaux d’erreur — Erreur de prédiction (différence temporelle), regret sur les choix de branches, erreur de calibration de la confiance : trois signaux d’apprentissage distincts. | Mécanisme étudié |
| **Anticipation** | La circulation des idées | Prépare des voies avant d’en avoir besoin : amorce un trajet, ébauche une liaison. | Rejeu hors ligne — Apprendre à partir d’expériences simulées plutôt que vécues (planification comme apprentissage, type Dyna), en donnant la priorité aux rejeux selon leur utilité future attendue. | Hypothèse du modèle |
| **Curiosité** *(v2)* | La régulation | Le moteur interne de l’exploration : l’attrait pour ce qui est nouveau, surprenant, ou en train de devenir compréhensible. | Motivation intrinsèque — Récompense interne : erreur de prédiction, gain d’information ou progrès d’apprentissage, sans récompense extérieure. | Plausible |
| **Dosage de l’exploration** *(v2)* | La régulation | Répartit l’effort entre exploiter, anticiper et explorer, en gardant une part pour les pistes qui semblent sans intérêt. | Température d’exploration — Température, taux d’exploration ε ou coefficient d’entropie, réglés par apprentissage plutôt que fixés à la main. | Hypothèse du modèle |
| **Jauge d’ébullition** *(v2)* | La régulation | Mesure l’ébullition intellectuelle et la pondère : assez pour inventer, pas au point de tout disperser. | Thermostat d’exploration — Mesurer l’activité exploratoire (entropie de la politique, taux de nouveauté, erreur de prédiction) et l’asservir à une cible : réglage automatique de la température pour tenir une entropie visée, comme le font certaines méthodes d’apprentissage par renforcement. | Hypothèse du modèle |
| **Métacognition** | La régulation | Juge ses propres jugements : confiance, erreurs, limites. Dit quand continuer, vérifier ou s’arrêter. | Estimation de confiance — Estimer et calibrer sa propre incertitude, détecter ses erreurs, savoir s’abstenir ou demander une vérification. | Mécanisme étudié |
| **Méta-apprentissage** | La régulation | Apprend à mieux apprendre : il corrige les stratégies, pas seulement les réponses. | Apprendre à apprendre — Méta-gradients, optimiseurs appris, méta-apprentissage par épisodes (type MAML) : optimiser les réglages qui gouvernent l’apprentissage lui-même. | Mécanisme étudié |
| **Métaplasticité** | La régulation | Règle la facilité avec laquelle le réseau se modifie : la plasticité de la plasticité. | Plasticité réglable — Taux d’apprentissage propre à chaque connexion, règles de plasticité apprises, signaux modulateurs globaux (neuromodulation). | Mécanisme étudié |
| **Ressources limitées** | La régulation | Temps, énergie, mémoire : tout a un coût, y compris réfléchir et se surveiller. | Budget de calcul — Contraintes de calcul, de mémoire et d’énergie inscrites dans l’objectif : pénalité de coût, parcimonie, temps de réflexion limité. | Mécanisme étudié |
<!-- /AUTO:FONCTIONS -->

## 6. Les six boucles

<!-- AUTO:BOUCLES -->
### 1. Résoudre — Traiter un problème connu par des chemins connus

Le but oriente le routage, qui amène les notions utiles ; l’assemblage les tient ensemble et les articule par les grandes routes ; la solution connue est simulée, jugée, appliquée, et le résultat met la situation à jour.

- **Ce qu’elle apporte.** L’efficacité : répondre vite et bien à ce qu’on sait déjà traiter.
- **Sans elle.** Tout serait à réinventer à chaque fois : aucune expertise, aucune rapidité. Seule, en revanche, elle donne un système performant mais captif des problèmes qu’on lui pose.
- **Dans un réseau artificiel.** Une passe d’inférence classique : entrée, récupération en mémoire, décision, sortie.
- **Liens (15).** Contexte et buts → Routage flexible · Représentations → Routage flexible · Connexions → Routage flexible · Ressources limitées → Routage flexible · Contexte et buts → Assemblage · Routage flexible → Assemblage · Ressources limitées → Assemblage · Assemblage → Exploitation · Routage flexible → Exploitation · Exploitation → Projection · Projection → Évaluation · Évaluation → Allocation · Allocation → Action et test · Action et test → Retour d’expérience · Retour d’expérience → Contexte et buts

### 2. Découvrir — Trouver des problèmes que personne n’avait posés

La curiosité pousse l’exploration hors des grandes routes, autour des pensées qui résistent ou sans raison ; un rapprochement inattendu révèle une question ; formulée, elle devient un but nouveau. La jauge d’ébullition mesure ce bouillonnement et le pondère.

- **Ce qu’elle apporte.** Des destinations nouvelles : problèmes cachés, contradictions, possibilités d’amélioration.
- **Sans elle.** Un système très efficace sur les problèmes qu’on lui donne, incapable d’en trouver un seul par lui-même.
- **Dans un réseau artificiel.** Un agent qui se fixe ses propres buts, poussé par une récompense de curiosité.
- **Liens (15).** Curiosité → Exploration libre · Dosage de l’exploration → Exploration libre · Routage flexible → Exploration libre · Assemblage → Exploration libre · Exploration libre → Jauge d’ébullition · Découverte → Jauge d’ébullition · Jauge d’ébullition → Dosage de l’exploration · Exploration libre → Découverte · Exploration libre → Projection · Projection → Découverte · Découverte → (Re)formulation · (Re)formulation → Contexte et buts · (Re)formulation → Projection · Découverte → Curiosité · Méta-apprentissage → Curiosité

### 3. Trier — Dérouler les conséquences d’une idée et décider où investir

La projection fait pousser l’arbre ; l’évaluation estime chaque branche ; l’allocation tranche : développer, connecter, réserver, élaguer ou tester.

- **Ce qu’elle apporte.** Le discernement : distinguer une idée féconde d’une association simplement inhabituelle, sans tout explorer.
- **Sans elle.** Soit l’épuisement, à vouloir tout explorer. Soit l’arbitraire, à choisir sans avoir regardé où mène l’idée.
- **Dans un réseau artificiel.** Une recherche arborescente guidée par une critique, avec un contrôleur qui décide où dépenser le calcul.
- **Liens (14).** Routage flexible → Projection · Exploration libre → Projection · Projection → Évaluation · Évaluation → Allocation · Ressources limitées → Allocation · Allocation → Projection · Allocation → Exploration libre · Allocation → Pistes en réserve · Représentations → Pistes en réserve · Pistes en réserve → Projection · Allocation → Élagage · Élagage → Ressources limitées · Allocation → Action et test · Projection → Découverte

### 4. Anticiper — Préparer le réseau avant que le besoin se présente

La projection signale des besoins possibles ; chaque préparation est évaluée comme un pari ; les plus prometteuses sont amorcées, ébauchées ou protégées.

- **Ce qu’elle apporte.** De l’avance : quand la situation arrive, une partie du chemin est déjà faite.
- **Sans elle.** Un réseau toujours en retard d’un problème, qui ne se réorganise qu’après avoir échoué.
- **Dans un réseau artificiel.** Des phases hors ligne où le réseau s’entraîne sur des situations simulées, choisies pour leur utilité attendue.
- **Liens (10).** Projection → Anticipation · Évaluation → Anticipation · Exploration libre → Anticipation · Dosage de l’exploration → Anticipation · Anticipation → Routage flexible · Anticipation → Plasticité · Anticipation → Restructuration · Anticipation → Entretien différencié · Retour d’expérience → Anticipation · Méta-apprentissage → Anticipation

### 5. Apprendre — Inscrire l’expérience dans le réseau, sans tout entretenir ni tout réécrire

L’usage et le résultat disent quoi renforcer ; la consolidation protège les acquis ; l’entretien, inégal, garde les sentiers à bas coût ; à la longue, le plan lui-même change.

- **Ce qu’elle apporte.** Une carte qui s’améliore : plus rapide là où l’on passe souvent, encore praticable ailleurs.
- **Sans elle.** Un système qui refait indéfiniment les mêmes raisonnements, ou qui oublie l’ancien à chaque nouveauté.
- **Dans un réseau artificiel.** L’apprentissage continu : mise à jour des poids, protection des acquis, parcimonie sous budget.
- **Liens (17).** Action et test → Retour d’expérience · Routage flexible → Plasticité · Retour d’expérience → Plasticité · Métaplasticité → Plasticité · Plasticité → Connexions · Retour d’expérience → Consolidation · Consolidation → Connexions · Consolidation → Plasticité · Routage flexible → Entretien différencié · Anticipation → Entretien différencié · Ressources limitées → Entretien différencié · Entretien différencié → Connexions · Plasticité → Restructuration · Assemblage → Restructuration · Restructuration → Connexions · Restructuration → Représentations · Connexions → Routage flexible

### 6. S’améliorer — Régler sa propre manière de penser et d’apprendre

Les erreurs de confiance et de sélection remontent ; la métacognition ajuste les décisions en cours ; le méta-apprentissage révise critères, dosage, anticipation et plasticité.

- **Ce qu’elle apporte.** Le progrès du second ordre : mieux choisir quoi apprendre, quoi explorer, quand s’arrêter.
- **Sans elle.** Un système qui apprend, mais toujours de la même façon, et répète les mêmes erreurs de jugement.
- **Dans un réseau artificiel.** Une boucle externe d’optimisation qui règle les hyperparamètres de la boucle interne.
- **Liens (21).** Retour d’expérience → Métacognition · Ressources limitées → Métacognition · Métacognition → Évaluation · Métacognition → Allocation · Ressources limitées → Allocation · Métacognition → Dosage de l’exploration · Ressources limitées → Dosage de l’exploration · Restructuration → Jauge d’ébullition · Méta-apprentissage → Jauge d’ébullition · Jauge d’ébullition → Dosage de l’exploration · Dosage de l’exploration → Exploitation · Dosage de l’exploration → Exploration libre · Dosage de l’exploration → Anticipation · Métacognition → Méta-apprentissage · Retour d’expérience → Méta-apprentissage · Méta-apprentissage → Évaluation · Méta-apprentissage → Dosage de l’exploration · Méta-apprentissage → Anticipation · Méta-apprentissage → Curiosité · Méta-apprentissage → Métaplasticité · Métaplasticité → Plasticité
<!-- /AUTO:BOUCLES -->

## 7. Les liens

Quatre types : **transmet** (une information avance), **revient** (un résultat remonte vers l’amont), **règle** (la source module la cible sans lui fournir de contenu), **prépare** (la source agit avant que le besoin existe).

Trois tempos : **rapide** (secondes, minutes : seul le trafic change), **lent** (heures, jours : les routes changent), **très lent** (mois, années : le plan du réseau et les stratégies changent).

<!-- AUTO:LIENS -->
| De | Vers | Ce que fait le lien | Type | Tempo | Boucles |
|---|---|---|---|---|---|
| Contexte et buts | Routage flexible | oriente la mobilisation | Transmet | Rapide | Résoudre |
| Représentations | Routage flexible | fournit ce qui peut être mobilisé | Transmet | Rapide | Résoudre |
| Connexions | Routage flexible | offre les chemins disponibles | Transmet | Rapide | Résoudre, Apprendre |
| Contexte et buts | Assemblage | dit ce qui doit tenir ensemble | Transmet | Rapide | Résoudre |
| Routage flexible | Assemblage | apporte les notions à tenir ensemble | Transmet | Rapide | Résoudre |
| Assemblage | Exploitation | demande ses articulations aux chemins connus | Transmet | Rapide | Résoudre |
| Ressources limitées | Assemblage | borne ce qui peut être tenu à la fois | Règle | Rapide | Résoudre |
| Routage flexible | Exploitation | ouvre les chemins connus | Transmet | Rapide | Résoudre |
| Exploitation | Projection | propose des solutions connues à dérouler | Transmet | Rapide | Résoudre |
| Projection | Évaluation | soumet ses conséquences au jugement | Transmet | Rapide | Résoudre, Trier |
| Évaluation | Allocation | chiffre l’intérêt de continuer | Transmet | Rapide | Résoudre, Trier |
| Allocation | Action et test | choisit ce qui mérite l’épreuve du réel | Transmet | Rapide | Résoudre, Trier |
| Action et test | Retour d’expérience | produit des résultats observables | Transmet | Rapide | Résoudre, Apprendre |
| Retour d’expérience | Contexte et buts | met à jour la situation | Revient | Rapide | Résoudre |
| Curiosité | Exploration libre | pousse à quitter les grandes routes | Règle | Rapide | Découvrir |
| Routage flexible | Exploration libre | rend accessibles des associations rares | Transmet | Rapide | Découvrir |
| Assemblage | Exploration libre | laisse des articulations sans chemin | Transmet | Rapide | Découvrir |
| Exploration libre | Jauge d’ébullition | fait monter la jauge | Revient | Rapide | Découvrir |
| Découverte | Jauge d’ébullition | pèse par ses trouvailles et ses surprises | Revient | Rapide | Découvrir |
| Exploration libre | Découverte | révèle des questions et des possibilités | Transmet | Rapide | Découvrir |
| Exploration libre | Projection | propose des associations à dérouler | Transmet | Rapide | Découvrir, Trier |
| Découverte | (Re)formulation | demande à être formulée en problème | Transmet | Rapide | Découvrir |
| (Re)formulation | Contexte et buts | pose un nouveau but | Revient | Rapide | Découvrir |
| (Re)formulation | Projection | ouvre d’autres scénarios | Transmet | Rapide | Découvrir |
| Découverte | Curiosité | relance l’envie d’explorer | Revient | Rapide | Découvrir |
| Projection | Découverte | fait surgir des problèmes imprévus | Transmet | Rapide | Découvrir, Trier |
| Routage flexible | Projection | apporte les connaissances utiles à la simulation | Transmet | Rapide | Trier |
| Allocation | Projection | développer : approfondir la branche | Revient | Rapide | Trier |
| Allocation | Exploration libre | connecter : croiser avec une piste éloignée | Revient | Rapide | Trier |
| Allocation | Pistes en réserve | réserver : garder à bas coût | Transmet | Rapide | Trier |
| Allocation | Élagage | élaguer : cesser d’investir | Transmet | Rapide | Trier |
| Pistes en réserve | Projection | reprend une piste revalorisée | Revient | Lent | Trier |
| Représentations | Pistes en réserve | une connaissance nouvelle réveille une piste | Transmet | Lent | Trier |
| Élagage | Ressources limitées | rend des ressources | Revient | Rapide | Trier |
| Ressources limitées | Allocation | borne l’investissement par piste | Règle | Rapide | Trier, S’améliorer |
| Projection | Anticipation | signale des besoins à venir | Transmet | Rapide | Anticiper |
| Évaluation | Anticipation | chiffre le pari de chaque préparation | Transmet | Rapide | Anticiper |
| Exploration libre | Anticipation | suggère des routes exploratoires | Transmet | Rapide | Anticiper |
| Anticipation | Routage flexible | amorce un trajet possible | Prépare | Rapide | Anticiper |
| Anticipation | Plasticité | ébauche des voies avant le besoin | Prépare | Lent | Anticiper |
| Anticipation | Restructuration | esquisse une réorganisation | Prépare | Très lent | Anticiper |
| Anticipation | Entretien différencié | signale les voies à garder pour plus tard | Prépare | Lent | Anticiper, Apprendre |
| Retour d’expérience | Anticipation | corrige les prévisions | Revient | Lent | Anticiper |
| Routage flexible | Plasticité | laisse une trace d’usage | Transmet | Lent | Apprendre |
| Retour d’expérience | Plasticité | dit quoi renforcer et quoi affaiblir | Revient | Lent | Apprendre |
| Plasticité | Connexions | élargit ou rétrécit les voies | Revient | Lent | Apprendre |
| Plasticité | Restructuration | à force, remodèle le plan | Transmet | Très lent | Apprendre |
| Assemblage | Restructuration | un assemblage qui revient devient une notion | Transmet | Très lent | Apprendre |
| Restructuration | Connexions | ouvre ou déclasse des voies | Revient | Très lent | Apprendre |
| Restructuration | Représentations | crée, fusionne ou redécoupe des notions | Revient | Très lent | Apprendre |
| Retour d’expérience | Consolidation | désigne ce qui mérite d’être stabilisé | Revient | Lent | Apprendre |
| Consolidation | Connexions | protège les voies éprouvées | Revient | Lent | Apprendre |
| Consolidation | Plasticité | freine ce qui menacerait les acquis | Règle | Lent | Apprendre |
| Routage flexible | Entretien différencié | indique ce qui sert | Transmet | Lent | Apprendre |
| Entretien différencié | Connexions | entretient inégalement | Règle | Très lent | Apprendre |
| Ressources limitées | Entretien différencié | borne l’énergie d’entretien | Règle | Très lent | Apprendre |
| Ressources limitées | Routage flexible | borne ce qu’un carrefour peut traiter | Règle | Rapide | Résoudre |
| Retour d’expérience | Métacognition | révèle les erreurs de confiance et de sélection | Revient | Lent | S’améliorer |
| Métacognition | Évaluation | calibre l’incertitude des jugements | Règle | Rapide | S’améliorer |
| Métacognition | Allocation | aide à continuer, vérifier ou s’arrêter | Règle | Rapide | S’améliorer |
| Métacognition | Dosage de l’exploration | signale quand le connu ne suffit plus | Règle | Rapide | S’améliorer |
| Métacognition | Méta-apprentissage | signale les erreurs qui se répètent | Transmet | Très lent | S’améliorer |
| Retour d’expérience | Méta-apprentissage | juge les stratégies, pas seulement les réponses | Revient | Très lent | S’améliorer |
| Méta-apprentissage | Évaluation | révise les critères de sélection | Règle | Très lent | S’améliorer |
| Méta-apprentissage | Dosage de l’exploration | apprend le bon dosage | Règle | Très lent | S’améliorer |
| Méta-apprentissage | Anticipation | apprend à mieux anticiper | Règle | Très lent | S’améliorer, Anticiper |
| Méta-apprentissage | Curiosité | oriente la curiosité vers ce qui s’est révélé fertile | Règle | Très lent | S’améliorer, Découvrir |
| Méta-apprentissage | Métaplasticité | ajuste les règles d’adaptation | Règle | Très lent | S’améliorer |
| Métaplasticité | Plasticité | règle la facilité à se modifier | Règle | Lent | S’améliorer, Apprendre |
| Restructuration | Jauge d’ébullition | pèse par ses chantiers | Revient | Lent | S’améliorer |
| Jauge d’ébullition | Dosage de l’exploration | pondère la part libre | Règle | Rapide | S’améliorer, Découvrir |
| Méta-apprentissage | Jauge d’ébullition | apprend le niveau qui convient | Règle | Très lent | S’améliorer |
| Dosage de l’exploration | Exploitation | fixe la part des chemins connus | Règle | Rapide | S’améliorer |
| Dosage de l’exploration | Exploration libre | réserve une part à l’inattendu | Règle | Rapide | S’améliorer, Découvrir |
| Dosage de l’exploration | Anticipation | fixe la part de préparation | Règle | Rapide | S’améliorer, Anticiper |
| Ressources limitées | Dosage de l’exploration | fixe l’enveloppe à répartir | Règle | Rapide | S’améliorer |
| Ressources limitées | Métacognition | limite le coût du contrôle | Règle | Rapide | S’améliorer |
<!-- /AUTO:LIENS -->

## 8. Trois sortes d’erreurs

Le retour d’expérience ne produit pas un signal mais trois. C’est ce qui permet au système d’améliorer sa manière de penser et pas seulement ses connaissances.

| Erreur | Ce qu’elle dit | Ce qu’elle corrige | Boucle |
|---|---|---|---|
| **De prédiction** | Le monde n’a pas répondu comme prévu | Les liaisons du réseau | Apprendre |
| **De sélection** | Une piste écartée était la bonne ; une piste choisie était stérile | Les critères de tri, le seuil d’élagage, le dosage | S’améliorer |
| **De confiance** | On était sûr à tort, ou hésitant à tort | La calibration de l’incertitude | S’améliorer |

La réserve joue ici un rôle précis : sans elle, une piste écartée disparaît et l’erreur de sélection ne peut jamais être constatée.

## 9. Maquette de règles

Cette section traduit le modèle en variables et en règles. Elle sert à préparer une implémentation. **Les formules sont illustratives : ce ne sont ni des lois établies ni des réglages validés.**

### Variables

Pour chaque liaison entre deux représentations *i* et *j* :

| Variable | Sens | Tempo |
|---|---|---|
| `w` | Largeur durable de la voie (0 : pas de voie ; 1 : sentier ; 4 : autoroute) | lent |
| `e` | Ébauche : préparation pas encore confirmée par l’usage | lent |
| `u` | Trace d’usage récent | rapide |
| `s` | Consolidation : degré de protection de la voie | lent |
| `v` | Utilité future estimée | lent |

Pour chaque représentation *i* (une notion) :

| Variable | Sens | Tempo |
|---|---|---|
| `U` | L’ensemble des unités qui la portent. Deux notions ne peuvent être reliées que si leurs ensembles se recoupent | lent |
| `h` | Sa charge : le trafic récent qui passe par elle sans s’y arrêter | rapide |
| `W` | La largeur totale des voies qui partent d’elle | lent |
| `tenue` | Si le système a cette notion. Il a celles de tout le monde, celles que sa pratique lui a apprises (R1) et celles qu’il a créées (R6) | lent |

Pour chaque pensée *p* : `N` (les notions qu’elle tient ensemble), `A` (ses articulations : les paires de notions qui doivent se tenir). Sa complexité se lit sur trois nombres : combien de notions, de combien de domaines, par combien d’articulations. Chaque notion a aussi une centralité `c` : la fréquence avec laquelle les pensées la prennent et s’articulent autour d’elle.

Pour chaque piste *b* de l’arbre : `q` (valeur estimée), `sigma` (incertitude de cette estimation), `c` (coût d’un pas de plus).

Réglages globaux : `prix` (ce que coûte une unité de largeur gardée, à chaque instant), `forfait` (ce que coûte l’existence d’une voie, à chaque instant), `E` (plafond d’entretien), `H` (ce qu’un carrefour peut traiter), `D` (ce qu’il peut distribuer), `epsilon` (part d’exploration), `alpha` (part d’anticipation), `eta` (plasticité de base), `omega` (poids des critères), `theta` (seuils), `J` (jauge d’ébullition, de 0 à 100), `p` (poids de chacun de ses signes), `J*` (niveau visé), `m` (pondération : ce par quoi la part libre est multipliée).

### Règles

**R1 — Assemblage et routage (rapide).** Une pensée n’est pas un trajet. C’est un ensemble de notions `N`, tenues ensemble, et une toile d’articulations `A` entre elles : chaque notion s’articule avec une ou plusieurs autres. Le système fait chaque articulation par le chemin le moins coûteux ; rien n’est modifié. Le coût d’un chemin additionne les voies traversées et la charge des carrefours par lesquels il passe (R10) : un carrefour saturé est contourné dès qu’un autre chemin existe.

```
trafic(i→j) = porte(contexte, i, j) × (w + k·e) × activation(i)
coût(p)     = Σ sur les articulations (i, j) de A : coût du chemin le moins coûteux de i à j
```

La toile a une ossature et un tissage. L’ossature tient la pensée d’un seul tenant : chaque notion s’articule avec une de celles qui la précèdent, ce qui fait un arbre. Le tissage ajoute des articulations entre notions qui n’étaient pas encore articulées : une même notion tient alors à deux, trois, parfois sept autres. Une file, où l’on irait d’une notion à la suivante, est le cas particulier d’une ossature sans branche ni tissage ; une paire, celui d’une pensée de deux notions.

La toile n’est pas régulière. Quelques notions sont centrales : une pensée les prend plus volontiers que les autres, et c’est avec elles que les autres notions s’articulent de préférence. La plupart des notions d’une pensée ne tiennent donc qu’à une ou deux autres, tandis que la notion centrale tient à quatre, cinq ou davantage : la pensée y revient à chaque articulation ou presque. Et comme ce sont les mêmes notions qui sont centrales d’une pensée à l’autre, le trafic se concentre sur elles.

```
poids d’une notion pour entrer dans une pensée :        c = 1 / rang^a          rang 1 : la plus centrale de son domaine
poids d’une notion pour qu’une autre s’y articule :      c^b                      b > 1 : la pensée se resserre autour de ses notions centrales
```

Une notion centrale devient un carrefour par l’usage (R2) : beaucoup de voies en partent. Elle bute alors sur ce qu’un carrefour peut distribuer (R10).

*Dans la maquette.* Une pensée réunit de 3 à 16 notions (6,7 en moyenne), d’un à quatre domaines, par 7,5 articulations en moyenne. La plupart de ses notions tiennent à une ou deux autres ; sa notion la plus articulée tient à 4,1 autres en moyenne, et 55 % des articulations de la pensée passent par elle. D’une pensée à l’autre, la notion la plus centrale de chaque domaine figure dans 55 % des articulations. Le réseau de départ est organisé autour d’elle : elle part avec onze voies dans son domaine, et en garde 9 à la fin, jusqu’à 13, quand une notion ordinaire en garde 1,7. Une notion centrale sur deux a atteint ce qu’un carrefour peut distribuer (R10). Si l’on organise le réseau de départ autour d’une notion quelconque, le système le réorganise de lui-même autour de la notion centrale, mais dépense 8 % de plus.

Le monde de la maquette est bâti sur une carte des liens entre domaines, écrite notion par notion. Un lien de base va de soi : la farine et le blé, la molécule et l’atome ; c’est une voie dès le départ, et elle le reste (R4). Un rapprochement est seulement possible : le miel et le sucre, l’aile et l’avion ; le système doit le trouver. Quand une pensée réunit deux domaines, ce sont le plus souvent des domaines liés, et elle passe de l’un à l’autre par les deux notions du lien.

Tout le monde n’a pas les mêmes notions. Une pensée ne réunit que des notions que le système tient, et sa pratique lui en apprend que les autres n’ont pas : une de plus chaque fois qu’il a assez pensé aux choses de sa spécialité. Chacune s’appuie sur deux notions qu’il tenait déjà. Elle leur est reliée dès qu’elle est apprise, par un sentier qui ne se fermera pas : on n’a pas le pointage sans avoir la pâte et le levain. Et chacune fait naître des besoins, qui la réunissent à ses appuis et aux autres notions de la spécialité : ces besoins-là, lui seul les a. Dans la maquette, un boulanger apprend ainsi douze notions, du pétrissage au ressuage, et un professeur douze autres, de la consigne au bulletin ; un généraliste n’en apprend aucune. La règle R4 dit ce que cela change.

Une articulation coûte 0,48 d’effort dans un domaine et 1,17 entre deux domaines. À trafic égal, des notions centrales rendent la pensée moins coûteuse : 12 % de moins par articulation que dans un monde où toutes les notions se valent, parce qu’on repasse par les mêmes voies. Et des pensées complexes ne coûtent pas plus cher par articulation que des paires ou des files. Ce que la complexité change, ce sont les idées : plus les pensées articulent de notions, plus les notions créées deviennent des nœuds à plusieurs branches (R6).

Trois limites sont à garder en tête. La toile, la centralité et la carte sont données par le monde : le système ne choisit que par où passer, une notion ne devient pas centrale, et la carte est écrite à la main, comme la liste des notions que chaque spécialité apprend. Tenir beaucoup de notions à la fois ne coûte rien en soi, alors qu’un esprit ne tient que quelques éléments ensemble. Et revenir à une notion ne la charge pas : seule compte une notion qu’on traverse.

**R2 — Plasticité (lent).** L’usage propose, le résultat tranche, la protection freine.

```
Δw = eta × (1 − s) × modulateur × retour × u
```

`retour` est positif si la prédiction était juste, négatif sinon. `modulateur` est le réglage de la métaplasticité.

**R3 — Consolidation.** `s` monte quand la voie a servi plusieurs fois avec succès, et redescend lentement sinon. Un acquis consolidé reste révisable : il faut seulement plus de preuves. Dans la maquette, une voie consolidée s’érode moins vite et passe plus rarement en revue ; la métaplasticité la rend aussi plus lente à s’élargir. Mesurée, la consolidation y coûte un peu plus qu’elle ne rapporte (0,5 % de dépense, ± 0,2). Explication probable, que la maquette n’isole pas : les besoins qui disparaissent n’y reviennent pas, et protéger une voie qui ne resservira pas retarde seulement sa fermeture. La règle attend un monde où ce qui a été appris redevient utile.

**R4 — Entretien au juste prix (lent).** Garder une voie coûte à chaque instant, de deux façons : en proportion de sa largeur, et par un forfait pour sa seule existence. Cette dépense est prise sur les mêmes ressources que l’effort de pensée. Chaque voie est jugée seule. Sa largeur dépend de ce que rapporte sa dernière unité de largeur : son trafic récent, multiplié par l’effort que cette unité fait gagner à chaque passage. Tant que ce gain dépasse le prix, l’usage élargit la voie (R2). Sinon elle rétrécit peu à peu. Son existence dépend du détour qu’elle évite : si elle coûte plus qu’elle ne fait gagner, détour compris, elle est fermée. La taille du réseau n’est pas fixée d’avance : elle découle de ces deux prix. Une limite de capacité `E` reste en garde-fou.

```
dépense d’entretien = prix × Σ w + forfait × nombre de voies     payée à chaque instant
rapporte(i→j)       = trafic récent × gain d’effort par unité de largeur
si rapporte ≥ prix :  la voie peut s’élargir à l’usage (R2)
si rapporte < prix :  w ← w × (1 − rythme × (1 − rapporte / prix))
gagne(i→j)          = trafic × (coût du détour sans la voie − coût de la voie)
si prix × w + forfait dépasse nettement gagne :  la voie est fermée, la liaison va en réserve (R8)
si Σ w > E :          toutes les voies cèdent la même fraction
```

Une voie qui sert de temps en temps, et qui évite un vrai détour, reste un sentier. Une voie qui ne sert plus du tout s’efface, mais la liaison reste connue (R8) : la rouvrir coûte un effort, bien moindre que de la redécouvrir.

*Règle réécrite deux fois après la maquette.*

- La première rédaction faisait céder d’abord les voies les moins prioritaires (`priorité = u + b·v + d·s`). Programmée, elle efface les sentiers et pénalise les tâches inédites.
- La deuxième limitait la somme des largeurs par un budget, avec une érosion proportionnelle, sans rien faire payer : garder une route ne coûtait rien à l’effort mesuré, et un budget plus large était toujours meilleur. Une fois l’entretien compté dans la dépense, un budget fixe n’est bon que pour un seul prix.
- La règle actuelle trouve seule la taille du réseau. Dans la maquette, elle fait mieux que les deux précédentes.
- Le forfait par voie a été ajouté ensuite. Il change peu la carte, parce que la règle efface déjà d’elle-même ce qui ne sert pas ; mais il pénalise tout ce qui garde beaucoup de voies étroites, et il rend la réserve (R8) bien plus utile.

La maquette permet de remplacer cette règle par quatre autres, qui fixent une limite de largeur totale puis décident à qui reprendre de la largeur : érosion proportionnelle, priorité à l’usage, même largeur pour toutes, élagage dur. Toutes font moins bien. Sous une limite large, elles coûtent 18 %, 10 %, 20 % et 8 % de dépense en plus. Sous une limite serrée, la priorité à l’usage est la moins mauvaise (4 % de plus), mais la même largeur pour toutes coûte 40 % de plus et l’élagage dur 25 %. Deux politiques sont donc à écarter : donner la même largeur à toutes les voies, et supprimer d’un coup les moins utilisées quand la place manque.

Une exception : ce qui va de soi reste relié. La voie entre deux notions qui se supposent l’une l’autre peut rétrécir jusqu’à un sentier, pas se fermer : avoir les deux notions, c’est déjà avoir le lien. Dans la maquette, ce sont les 207 liens de base de la carte. Après 150 tours, de 52 à 69 d’entre eux ne sont plus que des sentiers, selon le monde, et de 37 à 53 sont devenus des autoroutes. Ce choix ne coûte rien de mesurable (0,4 % de dépense, ± 0,2). Si on laisse ces voies se fermer comme les autres, le système en ferme 77 sur 207 dans le monde regardé : une première rédaction de la maquette le permettait, et la chimie s’y retrouvait sans voie vers la physique.

*Ce que la règle fait d’un spécialiste.* Appliquée à quelqu’un dont les besoins reviennent sans cesse aux mêmes domaines, la même règle donne un réseau resserré. Dans la maquette, un spécialiste dépense 10 % de moins qu’un généraliste pour autant de pensées (± 0,4), et une pensée nouvelle de sa spécialité lui coûte 20 % de moins. Mais il a laissé se défaire le reste : une pensée nouvelle quelconque lui coûte le double de ce qu’elle coûte au généraliste, et plus qu’avant toute expérience. La spécialisation n’est pas un mécanisme de plus : c’est ce que donnent l’usage (R2) et l’entretien quand la demande se concentre. Il n’a pas non plus les mêmes notions (R1) : en pratiquant, il en apprend douze que les autres n’ont pas, la dernière au tour 32. Elles deviennent parmi les mieux reliées de son réseau : 4,3 voies et 16 de largeur chacune, quand une notion hors de sa spécialité en porte 2,2. Et 10 % de ses pensées naissent d’elles : ce sont des besoins que lui seul a. Ce savoir a un prix : avec lui, il dépense 1,6 % de plus par articulation (± 0,2) que sans, surtout parce que ses pensées lui demandent plus d’effort. Sans son savoir, il dépenserait 12 % de moins qu’un généraliste. Mesuré sur onze profils, dont un boulanger, un professeur et un physicien : voir `MAQUETTE.md`, section 5.12.

Une limite à garder en tête : dans la maquette, une voie inutilisée ne vaut que l’effort qu’elle économiserait. Si un sentier négligé peut aussi faire naître une question que personne n’avait posée, ce que le modèle affirme, sa valeur est plus grande que ce que la règle lui reconnaît. La maquette ne sait pas le mesurer.

**R5 — Anticipation.** Chaque préparation est un pari.

```
V = P × B − C − R
```

`P` : probabilité que la voie serve. `B` : bénéfice attendu. `C` : coût de construction. `R` : ce que la voie coûtera une fois construite, c’est-à-dire son entretien, et ce qu’elle prendra aux autres si le réseau est à sa limite. Si `V` dépasse un seuil, `e` augmente. Si l’usage confirme, la plasticité est accélérée sur cette voie ; sinon `e` s’efface.

*Précisions apportées par la maquette.* Une liaison tout juste trouvée n’est qu’un sentier : le trafic lui préfère le détour par les grandes routes, et l’usage seul ne l’élargira jamais. Il faut la construire avant qu’elle serve. Deux garde-fous sont nécessaires : compter les chantiers déjà lancés comme terminés quand on en évalue un autre, sinon deux ponts s’ouvrent là où un suffit ; et chiffrer ce que la voie coûtera une fois construite (son entretien, et ce qu’elle prendra aux autres si le réseau est à sa limite), sinon les chantiers se multiplient. Avec la règle R4 actuelle, une voie construite pour rien est reprise d’elle-même.

**R6 — Activité libre.** Le système ne consacre jamais toute son activité à la pensée du moment. Une part `epsilon` reste libre, et prend trois formes :

- *tâtonner* : quand une articulation qui revient passe par un détour, essayer la liaison directe entre ses deux bouts, ou une liaison qui garde l’un des deux ;
- *explorer* : essayer une association entre deux notions quelconques, sans raison ;
- *divaguer* : partir d’une notion qui vient de servir, se laisser porter le long des voies, puis se demander si le point de départ et le point d’arrivée iraient ensemble.

*Créer.* Quand l’activité libre rapproche des notions qui ne peuvent pas être reliées directement, parce qu’elles n’ont aucune unité en commun, le rapprochement peut donner naissance à une notion nouvelle. Elle prend quelques unités aux notions qui viennent d’être réunies : d’abord aux deux qu’il fallait articuler, puis à celles qui s’articulent avec elles dans la pensée, puis aux autres. Elle fait d’abord le pont entre les deux premières. Mais elle n’articule pas seulement deux notions : dès qu’elle a ses deux premières voies, elle se relie, si cela en vaut la peine, aux autres notions dont elle est née, et d’autres viennent s’y relier ensuite. Plusieurs notions s’y tiennent : c’est un nœud d’articulation. Elle devient une notion à part entière : le trafic passe par elle, et elle peut à son tour entrer dans une idée nouvelle. Sa portée est limitée : elle ne tient pas plus d’unités qu’une notion ordinaire, donc plus elle réunit de choses, moins elle garde de chacune. Aucune idée ne relie tout ; il en faut beaucoup, de proche en proche. Elle est jugée comme une liaison (R5) : ses deux premières voies ensemble, puisque l’une sans l’autre ne mène nulle part, puis chaque voie de plus à son tour. Tant qu’elle n’a pas de voie, elle reste en réserve (R8) et ne coûte rien. Dans la maquette, son nom dit d’où elle vient : une des deux notions rapprochées, et le domaine de l’autre.

*Des domaines nouveaux.* Les domaines ne sont pas donnés une fois pour toutes. Quand le système a créé et gardé deux notions entre les deux mêmes domaines, elles forment un domaine nouveau, à la frontière des deux. Elles reçoivent alors une unité commune, comme les notions de tout domaine : elles peuvent se relier entre elles. Des besoins y naissent : des pensées qui réunissent ses notions et celles dont elles sont nées, et qui passent par lui d’un domaine d’origine à l’autre. Le système est seul à les avoir. Il y consacre une part de ses pensées, à la place de celles qu’on lui demande, et c’est ce qui relie ses notions entre elles. S’il ne reste qu’une notion, le domaine se défait, et ses besoins avec lui. L’autre façon d’avoir un domaine de plus est de l’apprendre : c’est ce que fait une spécialité (R1).

*Ce que dit la maquette.* Les mesures qui suivent valent pour un monde de 960 notions bâti sur une carte des liens entre domaines : ce qui va de soi y est relié dès le départ et le reste, les carrefours ont des limites (R10), et une pensée réunit 6,7 notions en moyenne, autour de quelques notions centrales (R1).

- Ce qui rapporte le plus est la recherche guidée par un problème qui revient : sans tâtonnement, la dépense monte de 15 %. Sans aucune activité libre, de 18 %.
- La création de notions rapporte 5 %. Elle compte davantage quand la carte aide moins : 9 % quand les pensées réunissent plus souvent des domaines éloignés, 11 % quand aucune liaison directe n’est possible entre deux domaines, 9 % quand le monde est peu relié au départ, et une dépense multipliée par quatre quand ces deux derniers cas se cumulent. Dans la version précédente de la maquette, où le réseau de départ était posé d’après la géométrie et non d’après le sens des notions, s’en priver doublait la dépense : ce chiffre devait beaucoup à un départ incohérent.
- L’exploration au hasard ne change rien de mesurable. La divagation, telle qu’elle est programmée (une marche le long des voies existantes), coûte un peu plus qu’elle ne rapporte : le système, qui règle lui-même ses parts, réduit l’une et l’autre à leur part réservée.
- Le système retrouve de lui-même une part des rapprochements possibles : de 35 à 37 sur 142 en 150 tours, dont 17 à 22 deviennent des voies.
- Une idée est un nœud plus qu’un pont. À la fin, une idée reliée a 2,5 voies en moyenne, et 41 % en ont trois ou plus. Cela tient à la complexité des pensées : dans un monde où l’on ne demande que des paires, 8 % seulement des idées ont trois voies ; dans un monde de toiles, 44 %.
- Aucune idée ne devient un carrefour universel. 77 % des idées reliées touchent deux domaines, aucune plus de quatre ; 36 idées suffisent pour 80 domaines, et 16 % des pensées passent par l’une d’elles. Les idées utiles naissent surtout là où la carte ne propose pas de lien direct : sur 131 idées reliées, 66 entre deux domaines qu’un troisième relie, 40 entre deux domaines sans lien, et 25 entre deux domaines déjà liés. Le plus souvent, une idée raccourcit un détour.
- Des notions créées forment parfois un domaine nouveau : il s’en forme 6,2 par monde en 150 tours, et il en reste 6,2 à la fin. Des besoins y naissent, que le système est seul à avoir : 2,5 % de ses pensées en viennent, à la place de pensées demandées, et à la fin 3,5 paires de notions d’un même domaine nouveau sur 9,2 ont une voie (aucune dans la version précédente). Couper ces besoins ne change rien de mesurable à la dépense par pas (0,1 % de dépense, ± 0,2). Une de ces pensées coûte 0,41 par articulation, contre 0,60 pour une pensée demandée : deux systèmes ne pensent donc plus tout à fait les mêmes pensées, et leurs écarts se lisent avec cette réserve.
- Moins le monde est relié au départ, plus l’activité libre compte. Quand le réseau de départ n’a que de quoi tout relier, s’en priver multiplie la dépense par 4 à 6.

Deux réserves pèsent sur ces résultats. D’abord, ils dépendent du monde et des limites données aux carrefours : `MAQUETTE.md` fait varier les deux. Ensuite, la maquette ne compte comme gain que l’effort économisé sur des pensées données. Une idée seule n’y est qu’un relais : elle n’y fait naître aucun besoin. Il en naît quand plusieurs forment un domaine, mais ce sont des besoins tirés par une règle : le système ne les formule pas, et ne juge pas s’ils valent d’être poursuivis. Si la divagation et les idées servent d’abord à faire naître des questions (découverte de problèmes), elle ne peut pas le voir.

**R7 — Projection et allocation.** La valeur d’une piste est une somme pondérée de critères : cohérence, pouvoir explicatif, fécondité, transversalité, vérifiabilité. La question n’est pas « l’idée est-elle bonne ? » mais « un pas de plus vaut-il son coût ? ».

| Valeur estimée | Incertitude | Décision |
|---|---|---|
| Élevée | Faible ou moyenne | **Développer** |
| Moyenne, transversalité élevée | Moyenne | **Connecter** à une autre piste |
| Faible | Forte | **Réserver** |
| Faible | Faible | **Élaguer** |
| Quelconque, une conséquence est vérifiable | — | **Tester** |

Cas à part : une piste qui foisonne sans qu’aucune de ses conséquences soit vérifiable doit être testée avant de recevoir des ressources.

**R8 — Réserve.** Quand une connaissance nouvelle arrive ou qu’un besoin se présente (une tâche qui a dû faire un détour, un indice), le système rouvre d’abord les pistes en réserve qui s’y rapportent, avant de chercher du neuf.

*Précisions apportées par la maquette.* Réexaminer la réserve à intervalles fixes lance des chantiers sur des croyances périmées et fait perdre de l’effort. La réserve ne paie que rouverte au moment du besoin, et rouverte souvent : avec un réexamen tous les six tours, elle coûtait plus qu’elle ne rapportait ; avec un réexamen à chaque fois que l’articulation revient, au plus une fois par tour, le système dépensait 5 à 6 % de moins. Dans la version actuelle, la réserve vaut 0,6 % de dépense (± 0,2). Elle garde aussi les notions créées qui n’ont pas encore de voie.

**R9 — Méta.** Après coup, mesurer les trois erreurs de la section 8, puis ajuster : les poids des critères, le seuil d’élagage, `epsilon`, `alpha`, le seuil d’anticipation, la plasticité.

*Dans la maquette.* Deux de ces réglages sont appris. La part de chaque forme d’activité libre monte ou descend selon ce qu’elle a rapporté et coûté, sans jamais passer sous une part réservée. Et le bénéfice attendu d’une voie est corrigé de ce que les voies déjà construites ont réellement donné. Avec le dosage, la curiosité, la métaplasticité et la pondération de l’ébullition (R11), cette régulation fait gagner 3 % de dépense. Un seul régulateur compte : le réglage appris des parts libres (2 %), qui évite de chercher pour rien. La correction des projections, avec l’arrêt des recherches qui tournent en rond, le dosage selon le contexte, la curiosité, la métaplasticité et la pondération ne changent rien de mesurable dans ce monde, où ce qui va de soi est déjà relié, où rien ne presse, et où une trouvaille n’ouvre aucune question.

**R10 — Limites des carrefours.** Une notion par laquelle le trafic passe, sans s’y arrêter, joue le rôle de carrefour : elle reçoit et elle distribue. Elle a deux limites, qui tiennent à sa structure.

```
traiter :     coût d’un passage par i = k × (h / H)³      presque rien loin de la capacité H, élevé au-delà
distribuer :  W ≤ D                                        au-delà, toutes ses voies cèdent la même fraction, et aucune voie nouvelle ne s’y raccorde
```

Ces limites valent pour toutes les notions, y compris celles que le système crée. Les notions centrales (R1), vers lesquelles beaucoup de voies se construisent, sont les premières à buter sur la limite de distribution : dans la maquette, une sur deux l’atteint. Elles ont trois conséquences. Aucun carrefour ne peut tout relier : le trafic doit se répartir sur beaucoup de notions. Une voie nouvelle ne se juge pas seulement à ce qu’elle raccourcit, mais aussi à ce qu’elle décharge. Et un réseau qui ne se restructure pas s’engorge. Dans la maquette, ces limites coûtent 7 % de dépense. Dans le monde cohérent d’aujourd’hui, la création de notions compte à peu près autant avec ou sans elles ; dans la version précédente, où le réseau de départ était peu relié, c’est sous ces limites qu’elle comptait le plus.

*Règle ajoutée après la maquette.* Dans une version précédente, rien ne limitait ce qu’une notion créée pouvait relier ni ce qu’elle pouvait traiter : trois ou quatre idées se reliaient à la moitié des domaines, et près d’une demande sur cinq passait par elles. Deux corrections y répondent : la portée d’une notion tient désormais à ses unités (R6), et tout carrefour a ses limites (R10).

**R11 — Jauge d’ébullition et pondération.** Le système lit en permanence l’intensité de ce qui, en lui, cherche et invente. Cinq signes, lissés sur quelques tours :

| Signe | Ce qu’il mesure |
|---|---|
| Agitation | La part de l’effort passée en activité libre : tâtonner, explorer, divaguer, créer |
| Naissances | Les notions nouvelles qui naissent |
| Trouvailles | Les liaisons trouvées |
| Chantiers | Les voies mises en construction |
| Étonnement | La part des articulations nouvelles, ou qui coûtent tout autre chose que la dernière fois |

```
note d’un signe :   n_k = x_k / (x_k + r_k)                 0,5 quand le signe est à sa référence r_k, 0,75 au triple, 0,25 au tiers
jauge :             J = 100 × Σ p_k × n_k / Σ p_k           de 0 (calme plat) à 100 (bouillonnement)
pondération :       si J > J* + tolérance :  m diminue, d’autant plus vite que l’écart est grand
                    si J < J* − tolérance :  m augmente
                    sinon :                  m ne bouge pas
part libre :        epsilon × dose (contexte) × part apprise (R9) × m
```

Les poids `p` disent ce qui compte dans l’ébullition ; ils se choisissent, et pourraient s’apprendre. Le niveau visé `J*` n’est pas une vérité : c’est un réglage, que le méta-apprentissage devrait fixer selon le monde. La jauge mesure une quantité, pas une valeur : une ébullition peut être stérile, et c’est R9 qui juge ce que chaque forme d’activité libre rapporte.

*Dans la maquette.* Les références sont calibrées pour que le système se lise à 50 quand il se règle seul. Mesuré : forcer la jauge vers le haut coûte de 3 à 5 % de dépense, et bouillonner davantage ne donne pas plus d’idées utiles : il en naît de 1,7 à 2,0 fois plus, il n’y en a pas plus qui servent. La forcer vers le bas change peu la dépense : pour un niveau visé de 20, rien de mesurable (+0,3 % ± 0,4) ; pour un niveau visé de 35, une économie de 1,0 % (± 0,1). La pondération ne change rien de mesurable quand la part libre est bien réglée. Elle fait gagner 6,0 % quand la part libre est réglée dix fois trop haut, ce que le réglage appris (R9) ne rattrape pas seul, et 1,3 % quand elle est réglée dix fois trop bas. La jauge distingue bien les régimes : 10 sans aucune activité libre, 39 sans création, 56 quand le système oublie ce qu’il trouve. Elle ne dit pas lequel est le meilleur.

*Règle ajoutée à la demande de l’auteur du modèle.* « Pondération » y est prise dans ses deux sens : le poids de chaque signe dans la jauge, et le fait de tempérer ou de relancer l’ébullition.

## 10. Vers un réseau de neurones artificiel

Les équivalents ci-dessous sont des **points de départ**, pas une architecture validée. Les familles de techniques citées dans le tableau des fonctions existent ; leur assemblage, lui, reste à concevoir et à tester. Avant toute implémentation, il faudra vérifier chaque technique dans la littérature récente.

### Blocs candidats

| Bloc | Fonctions couvertes |
|---|---|
| Mémoire associative à deux vitesses (poids lents, traces rapides) | Représentations, Connexions, Plasticité |
| Routeur contextuel (attention, portes) | Contexte et buts, Routage flexible, Exploitation |
| Mémoire de travail relationnelle (auto-attention entre les éléments tenus ensemble, regroupement) | Assemblage |
| Modèle du monde et recherche arborescente | Projection |
| Critique à plusieurs têtes, avec incertitude | Évaluation, Métacognition |
| Méta-contrôleur (valeur du calcul) | Allocation, Élagage, Dosage de l’exploration, Ressources limitées |
| Thermostat d’exploration (mesure de l’activité exploratoire, asservie à une cible) | Jauge d’ébullition |
| Archive de pistes | Pistes en réserve |
| Curiosité et génération de buts | Curiosité, Exploration libre, Découverte, (Re)formulation |
| Rejeu hors ligne priorisé | Anticipation, Consolidation |
| Gestion de la parcimonie | Entretien différencié, Restructuration |
| Boucle externe de méta-apprentissage | Méta-apprentissage, Métaplasticité |
| Interaction avec l’environnement | Action et test, Retour d’expérience |

### Ordre de construction proposé

Chaque étape ajoute une boucle et se teste seule, en retirant la boucle pour mesurer ce qu’elle apporte. Avant tout réseau de neurones, les règles R1, R2, R4, R5, R6, R8, R10 et R11 ont été mises à l’épreuve de cette façon dans une simulation au niveau des règles (`MAQUETTE.md`).

| Étape | On ajoute | On vérifie | Si on la retire |
|---|---|---|---|
| 1 | Réseau à deux vitesses et routage | Deux tâches sur le même réseau sans interférence ; le trafic change, pas les poids lents | Chaque tâche écrase l’autre |
| 2 | Plasticité, consolidation, entretien payé au juste prix | La dépense totale (tâches et entretien) baisse sans perdre les associations qui servent de temps en temps | Soit tout est gardé (coût), soit le rare est perdu |
| 3 | Projection, évaluation, allocation | À budget de calcul égal, de meilleures décisions qu’une recherche uniforme | Épuisement ou choix arbitraire |
| 4 | Curiosité, découverte, réserve | Nombre de problèmes trouvés sans avoir été donnés ; pistes reprises après une connaissance nouvelle | Aucun problème trouvé ; erreurs de sélection indétectables |
| 5 | Anticipation | Gain de vitesse sur les situations annoncées par des indices ; coût des préparations inutiles | Réorganisation seulement après échec |
| 6 | Méta-apprentissage | Baisse du taux d’erreurs de sélection et de confiance au fil des tâches | Mêmes erreurs de jugement répétées |

La question décisive est la dernière de la section suivante : l’assemblage fait-il mieux que la somme des parties ? Elle ne se tranche qu’avec ces comparaisons.

## 11. Questions ouvertes

1. Quelle part d’énergie réserver aux pistes qui semblent sans intérêt, et comment la faire varier selon le contexte ?
2. Comment distinguer une découverte féconde d’une association simplement inhabituelle, sans écarter trop tôt les idées qui ne révèlent leur valeur que plus tard ?
3. Comment estimer la probabilité et le bénéfice d’une liaison qui n’a encore jamais servi ?
4. Quel signal tient lieu de « retour » pour une exploration sans but ?
5. Quelles règles locales suffisent à produire ces fonctions sans chef d’orchestre ?
6. L’assemblage apporte-t-il plus que la somme des mécanismes pris un à un ?
7. Combien de notions une pensée peut-elle tenir ensemble, et que devient ce qui dépasse ?
8. Quel niveau d’ébullition convient, et selon quoi doit-il varier ?
9. Une notion apprise fait naître des besoins, un domaine que le système forme aussi. Mais ces besoins prennent la place de pensées qu’on lui demandait : comment mesurer ce qu’ils valent, quand deux systèmes ne pensent plus les mêmes pensées ?

## 12. Ce qui est solide, ce qui ne l’est pas

- **Étudié séparément.** Compromis exploration–exploitation, plasticité et consolidation, métacognition, méta-apprentissage, rejeu et simulation mentale, recherche arborescente et élagage, coût énergétique des connexions.
- **Plausible.** La curiosité comme moteur structurel, la découverte de problèmes comme fonction à part, l’évaluation multi-critères, la valeur d’une exploration supplémentaire, l’entretien selon l’utilité future, l’assemblage en toile comme unité de la pensée, des notions propres à chaque pratique et les besoins qui en naissent.
- **Hypothèses propres au modèle.** La préparation anticipée des restructurations ; la réserve de pistes ; le dosage de l’exploration réglé par le système lui-même ; une jauge unique de l’ébullition, et sa pondération ; et surtout l’intégration de tout cela en un mécanisme général.

Le modèle est fonctionnel : il décrit des rôles, pas des régions du cerveau. Les positions dans le schéma 3D n’ont aucune signification anatomique. Les deux exemples (le réseau biologie–fluides–logistique et l’arbre d’une idée) sont illustratifs, tout comme leurs chiffres.

## 13. Fichiers

| Fichier | Rôle |
|---|---|
| `intelligence-exploratoire-v2.html` | La représentation 3D, autonome. S’ouvre d’un double-clic (connexion nécessaire pour la bibliothèque 3D et les polices). |
| `MODELE.md` | Ce document. |
| `MAQUETTE.md` | La maquette exécutable : le monde simulé, les règles programmées, les mesures et leurs limites. |
| `modele.json` | Le modèle en données, pour un usage par programme. |
| `source/modele.js` | **Source de vérité** : fonctions, liens, boucles, exemples, parcours guidé. |
| `source/app.js`, `source/app-maquette.js`, `source/style.css`, `source/page.html` | Moteur 3D, interface, mise en forme. |
| `source/maquette.js` | Le moteur de simulation de la maquette, utilisable seul. |
| `source/vocabulaire.js`, `source/check-vocabulaire.mjs` | La carte du monde de la maquette : les domaines, leurs notions, les liens de base et les rapprochements entre domaines, les profils de spécialistes et ce que chaque spécialité apprend ; et son contrôle. |
| `source/experiences.mjs`, `source/resultats.json` | Les expériences sur la maquette et leurs résultats. |
| `source/build.mjs` | Valide le modèle, régénère la page, `modele.json` et les tableaux de ce document. |
| `source/check-modele.mjs` | Contrôles de cohérence (références, boucles, étapes, budget). |
| `source/serve.mjs` | Serveur local de prévisualisation. |

Pour modifier le modèle : éditer `source/modele.js`, puis lancer `node source/build.mjs`.

## 14. Sources

- Discussion d’origine, « Définir l’intelligence et débats » : définitions, plasticité, réseau de routes, anticipation, exploration, découverte de problèmes, arbre des conséquences.
- Session de construction de la première représentation 3D (trois vues, puis demande d’explications pour les concepts et leurs liens).
- Fichier `intelligence-exploratoire-3d.html` : version 1 du modèle (21 fonctions, 48 liens, trois vues).
