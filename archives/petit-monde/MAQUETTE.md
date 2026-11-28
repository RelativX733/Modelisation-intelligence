# Maquette exécutable — les règles du réseau, mises à l’épreuve

Le modèle décrit des règles : le trafic prend le chemin le moins coûteux, ce qui sert s’élargit, garder une route se paie, la pensée cherche des liaisons et en prépare certaines d’avance. Cette maquette programme ces règles dans un petit monde simulé, pour deux usages :

- **voir** le réseau se transformer étape après étape (onglet « Maquette » de la page) ;
- **mesurer** ce que chaque mécanisme apporte, en le retirant et en comparant.

C’est un jouet. Il ne dit pas si le modèle est vrai du cerveau. Il dit si ses règles tiennent debout une fois programmées, et dans quelles conditions chacune paie.

Pour une explication pas à pas, avec des schémas : onglet « Maquette » de la page, bloc « Comprendre la maquette ».

## Les mots de la maquette

| Mot | Sens |
|---|---|
| Notion | Un point du schéma : une connaissance. Il y en a 24. |
| Domaine | Quatre notions qui vont ensemble. Il y en a 6, de A à F. |
| Carrefour | La première notion d’un domaine. Les ponts de départ entre domaines partent de là. |
| Route, voie, liaison | Une association entre deux notions. |
| Largeur | L’état d’une route, de 0 à 4. Plus elle est large, moins elle coûte à traverser, et plus elle coûte à garder. |
| Tâche | Une demande : relier deux notions. Il en arrive une par étape. |
| Étape | Un pas de la simulation : une tâche arrive, le système la fait, le réseau change un peu, l’entretien est payé. |
| Effort | Ce que coûte une tâche : la somme des coûts des routes traversées. C’est l’unité de mesure de toute la maquette. |
| Dépense | Tout ce que le système dépense à une étape, en unités d’effort : la tâche, la recherche (essais, chantiers, projections) et l’entretien. C’est elle qu’on compare. |
| Plasticité | Une route empruntée s’élargit, tant que cela vaut son entretien. |
| Entretien | Ce que coûte le fait de garder les routes : à chaque étape, leur largeur totale multipliée par le prix, plus un forfait par route. Aussi : la règle qui décide de ce qu’on garde. |
| Prix de la largeur | L’effort payé à chaque étape pour une unité de largeur gardée. 0,007 au départ. |
| Forfait | L’effort payé à chaque étape pour chaque route de la carte, quelle que soit sa largeur. 0,007 au départ. |
| Au juste prix | La règle d’entretien de départ : chaque route garde la largeur où sa dernière unité rapporte autant qu’elle coûte. |
| Détour | Le meilleur chemin entre les deux bouts d’une route quand on se prive de cette route. |
| Fermeture | La décision de retirer une route de la carte parce qu’elle coûte plus que le détour qu’elle évite. La liaison reste connue. |
| Plafond | La largeur totale maximale, quel que soit le prix. S’appelait « budget » dans la première version, où il était la seule limite. |
| Élagage dur | Une des règles d’entretien : supprimer en entier les routes les moins utilisées, sans regarder le détour. |
| Improviser | Emprunter une liaison connue mais sans route. Possible, mais lent : l’effort est de 4. |
| Essai | Tester si une liaison entre deux domaines est possible. Neuf fois sur dix, elle ne l’est pas. |
| Chantier | Construire une route avant que le trafic l’exige. |
| Projection | Le calcul qui décide si une liaison trouvée mérite un chantier. |
| Réserve | La mémoire des liaisons trouvées mais pas construites, et des routes fermées. Elle ne coûte rien. |
| Bascule | Le changement de contexte : trois tâches habituelles sont remplacées. |
| Indice | Un signal qui annonce une tâche à venir, à tort ou à raison. |
| Témoin | Dans la page, un système jumeau sans exploration libre, projection, réserve ni anticipation, qui reçoit les mêmes tâches et paie le même entretien. |
| Monde | Un tirage au hasard : quelles tâches sont habituelles, quelles liaisons sont possibles. |
| Variante | Le modèle complet privé d’un mécanisme, pour mesurer ce que ce mécanisme apporte. |

## 1. Ce que la maquette dit, en bref

Les chiffres sont des écarts de dépense par rapport au modèle complet, dans le monde par défaut (tableaux en section 5). La dépense comprend l’entretien des routes, qui en représente 49 %.

**Garder une route se paie, de deux façons.** Dans la première version, garder une route ne coûtait rien : un budget limitait seulement la largeur totale. Depuis, chaque unité de largeur se paie à chaque étape, et chaque route paie en plus un forfait pour sa seule existence.

- **La largeur du réseau découle du prix de la largeur.** Quand ce prix passe de 0,002 à 0,02, le système garde de 85 à 37 de largeur, sur les mêmes 25 routes environ.
- **Le forfait change peu la carte, et beaucoup la facture.** De zéro au forfait le plus élevé, le réseau passe de 26 à 24 routes : la règle d’entretien efface déjà d’elle-même les routes qui ne servent pas. Mais les forfaits pèsent 14 % de la dépense au réglage de départ.
- **Juger chaque route sur ce qu’elle rapporte reste la meilleure règle essayée.** Elle fait 2,4 % de mieux que la priorité à l’usage et 9,8 % de mieux que l’érosion proportionnelle, qui garde 39 routes au lieu de 25.
- **La réserve devient un mécanisme majeur.** Sans elle, la dépense monte de 7,4 % : le système retrouve sans cesse les mêmes liaisons et repaie leur trace à chaque fois.

**Trois mécanismes pèsent très lourd.**

- **La plasticité.** Un réseau figé dépense environ 40 % de plus.
- **Ne pas entretenir toutes les routes de la même façon.** Donner la même énergie à toutes coûte environ 47 % de plus, dans tous les mondes tirés. C’est l’idée de départ du modèle, et c’est le résultat le plus net.
- **Ne pas supprimer sans regarder le détour.** Supprimer d’un coup les routes les moins utilisées coûte environ 21 % de plus, et multiplie par 1,5 l’effort sur les tâches inédites. Fermer une route en comptant le détour qu’elle évite, au contraire, ne coûte rien et rapporte un peu.

**Trois mécanismes comptent nettement.**

- **Projeter puis construire avant que le trafic l’exige.** Sans projection, la réserve et l’anticipation tombent avec elle : 8,8 % de plus, dans les 60 mondes. Une liaison tout juste trouvée n’est qu’un sentier : le trafic lui préfère le détour par les grandes routes. Il faut évaluer ce qu’elle vaudrait une fois construite, puis la construire, pour qu’elle soit adoptée.
- **Se souvenir de ce qu’on a trouvé.** Sans réserve, 7,4 % de plus, dans les 60 mondes.
- **Chercher de nouvelles liaisons.** Un réseau qui ne fait que renforcer ses habitudes dépense environ 6 % de plus.

**Deux mécanismes ont un effet faible, surtout visible après un changement de contexte.**

- **L’anticipation sur indices** : 1,8 % au total, 19 % juste après une bascule.
- **L’exploration libre** : 1,0 % au total, 8 % après une bascule. Elle ne rapporte rien si les liaisons possibles sont très rares, ni si un essai coûte cher.

**Quatre résultats vont contre des rédactions antérieures du modèle ou de la maquette.**

- La première règle d’entretien que j’avais écrite (faire céder d’abord les routes les moins utilisées) pénalise les tâches inédites.
- La deuxième (une érosion proportionnelle sous un budget) ne faisait rien payer. Elle garde beaucoup de routes étroites, ce qui coûte cher dès que chaque route a un coût fixe.
- Quand les liaisons utiles sont faciles à trouver, le réseau « réactif simple » faisait mieux que le modèle complet dans la première version. Ce n’est plus le cas (section 5.5).
- La réserve retraçait une route pour chaque liaison qu’elle ressortait, avant même de l’évaluer. Avec un forfait par route, cette habitude coûtait 3,5 % de dépense. Ressortir une liaison de la réserve, c’est maintenant refaire le calcul, pas refaire la route.

**Ce que la maquette ne teste pas.** L’idée centrale du modèle, trouver des problèmes que personne n’avait posés, n’y figure pas. Et son monde reste très éloigné d’un cerveau : 24 notions, un contexte qui change d’un bloc toutes les 800 étapes, une seule tâche à la fois, et presque aucune activité en dehors de cette tâche. Voir la section 7.

## 2. Le monde

- **24 notions en 6 domaines** (A à F), quatre par domaine. La première de chaque domaine en est le carrefour.
- **Une tâche** demande de relier deux notions. Le système emprunte le chemin le moins coûteux parmi les liaisons qu’il connaît.
- **L’effort** d’une tâche est la somme des coûts des liaisons traversées. Toutes les liaisons ont la même longueur : seuls comptent leur nombre et leur largeur. Une liaison de largeur `w` se parcourt à la vitesse `0,25 + 1,1 × w^0,8` et coûte l’inverse. Une autoroute (largeur 4) coûte 0,28 ; un sentier (largeur 1) 0,74 ; une liaison connue mais sans voie, qu’il faut improviser, coûte 4.
- **Au départ**, toutes les voies internes à un domaine existent (largeur 1,5), et une chaîne de cinq ponts relie les carrefours : A–B, B–C, C–D, D–E, E–F. Aller de A à F oblige donc à traverser quatre domaines.
- **Des liaisons cachées.** Entre deux domaines, 10 % des liaisons sont possibles. Le système ne sait pas lesquelles : il doit les essayer. Un essai coûte 5 % d’une improvisation, soit 0,2.
- **Les tâches.** Douze tâches habituelles internes, six habituelles entre domaines, et 6 % de tâches inédites entre deux domaines tirés au hasard. Le détail du tirage est donné plus bas.
- **Le contexte change.** Toutes les 800 étapes, trois tâches habituelles entre domaines sont remplacées. Pendant les 150 étapes qui précèdent, des indices annoncent des tâches à venir ; 70 % disent vrai.
- **L’entretien.** À chaque étape, qu’elle serve ou non, une route coûte deux choses : 0,007 d’effort par unité de largeur, et un forfait de 0,007 pour sa seule existence. Une autoroute coûte donc 0,035 par étape, un sentier 0,014. Le réseau de départ, 64 de largeur en 41 routes, coûte 0,74 par étape.
- **Le plafond.** La largeur totale ne peut pas dépasser 120. Aux prix de départ, il n’est jamais atteint : ce sont les prix qui limitent le réseau.

D’où viennent ces prix ? Le prix de la largeur, 0,007, est celui pour lequel le budget de 60 des premières versions était le meilleur plafond fixe : ce budget revenait à supposer ce prix sans le dire. Le forfait est fixé au même niveau : garder une route coûte, en plus de sa largeur, autant qu’une unité de largeur. Ce sont des réglages, pas des mesures ; la section 5.3 montre ce qui change quand on les fait varier.

### Comment les tâches sont choisies

Par le monde, au hasard, sans tenir compte de ce que fait le système. Une tâche n’a pas de contenu : c’est seulement une paire de notions à relier.

**À la création du monde**, 18 tâches habituelles sont fixées :

- dans chaque domaine, 2 paires de notions parmi les 6 possibles, soit 12 tâches internes ;
- 6 paires de notions de domaines différents, parmi les 240 possibles ;
- chaque tâche reçoit un poids tiré entre 0,5 et 1,5.

**À chaque étape**, une seule tâche est tirée :

- 6 fois sur 100, une tâche inédite : deux notions de domaines différents, au hasard, qui ne forment pas une tâche habituelle ;
- sinon, une des 18 tâches habituelles, avec une probabilité proportionnelle à son poids.

Conséquences :

- En moyenne, 63 % des tâches restent dans un même domaine, 31 % sont des tâches habituelles entre deux domaines, 6 % sont inédites. Selon les poids tirés, la première part va de 58 % à 68 % dans neuf mondes sur dix.
- Une tâche habituelle revient en moyenne toutes les 19 étapes, soit 5 % des étapes. Dans un même monde, la plus fréquente revient en moyenne 2,6 fois plus souvent que la plus rare : 7,6 % des étapes contre 2,9 %.
- Les tirages sont indépendants d’une étape à l’autre : il n’y a pas de suite d’idées, pas de tâche qui en appelle une autre.
- Deux systèmes placés dans le même monde reçoivent exactement la même suite de tâches. C’est ce qui permet de les comparer.

**À chaque bascule** :

- 150 étapes avant, le monde tire les 3 tâches entre domaines qui deviendront habituelles ;
- pendant ces 150 étapes, il émet un indice 12 fois sur 100, soit 18 indices en moyenne ; 7 sur 10 désignent l’une de ces 3 tâches, les autres une paire de notions de domaines différents tirée au hasard ;
- à la bascule, 3 des 6 tâches habituelles entre domaines, tirées au hasard, sont remplacées par les 3 nouvelles, avec de nouveaux poids. Les tâches internes ne changent jamais.

Ces proportions ont été vérifiées sur les tirages eux-mêmes : sur 60 mondes de 6 400 étapes, 63,1 % de tâches dans un même domaine, 30,8 % de tâches habituelles entre domaines et 6,0 % de tâches inédites ; 69,8 % des indices disaient vrai.

Ce sont des choix de ma part, pas des mesures. Le partage entre tâches internes et tâches entre domaines traduit une hypothèse : l’essentiel de la pensée courante reste dans un domaine. Trois simplifications sont à garder en tête : les tâches inédites relient toujours deux domaines ; dans un domaine, seules 2 paires sur 6 sont demandées, les autres ne servent que de passage ; et toutes les tâches ont le même enjeu.

## 3. Les règles, telles qu’elles sont programmées

Le code est dans `source/maquette.js`. Les valeurs sont celles par défaut ; toutes sont des choix de ma part, pas des mesures.

**R1 — Routage.** Le chemin le moins coûteux, calculé sur les liaisons connues.

**R2 — Plasticité.** Chaque voie empruntée gagne `0,2 × (1 − w/4)` de largeur : elle s’élargit vite au début, puis plafonne à 4. Une liaison improvisée laisse une trace de largeur 0,4. Avec la règle d’entretien « au juste prix », une voie ne s’élargit que si cela vaut son entretien (R4).

**R4 — Entretien.** À chaque étape, le système paie `prix × somme des largeurs + forfait × nombre de voies`. Cette dépense s’ajoute à l’effort des tâches. Cinq manières de décider ce qu’on garde sont comparées.

*Au juste prix (par défaut) : la largeur.* Chaque voie est jugée seule, sur ce que rapporte sa dernière unité de largeur :

```
rapporte = (passages récents / 150) × effort gagné à chaque passage par une unité de largeur de plus
```

- Si `rapporte` atteint le prix, la voie s’élargit à l’usage, comme le veut R2.
- Sinon elle ne s’élargit plus, et perd à chaque étape `1 % × (1 − rapporte / prix)` de sa largeur. Une voie qui ne sert plus du tout perd donc 1 % par étape ; sous 0,05 de largeur, elle quitte la carte.
- Une voie tout juste construite par un chantier est épargnée le temps de faire ses preuves.
- Le système attend 150 étapes avant d’appliquer la règle, le temps de connaître son trafic.

*Au juste prix : la fermeture.* Toutes les 25 étapes, le système passe ses voies en revue. Pour chacune :

```
détour = coût du meilleur chemin entre ses deux bouts sans elle (au pire, improviser la liaison : 4)
gagne  = trafic × (détour − coût de la voie)     trafic : le plus grand du trafic récent (150 étapes) et du trafic long (600 étapes)
coûte  = largeur × prix + forfait
```

- Si `coûte` dépasse `gagne` de plus de 25 %, la voie est fermée : elle quitte la carte et son trafic est reporté sur le détour.
- La liaison reste connue : elle va en réserve (R8).
- La voie qui se paie le moins est fermée d’abord, puis le calcul est refait : fermer une voie change le détour des autres.
- Ne sont pas passées en revue : une voie en chantier, une voie construite depuis peu, une voie apparue depuis moins de 100 étapes.

*Les quatre autres règles* fixent une largeur totale à ne pas dépasser, puis reprennent à chaque étape la moitié du dépassement. Elles paient le forfait sans en tenir compte.

| Politique | Qui cède |
|---|---|
| **Proportionnel à la largeur** | Toutes les voies perdent la même fraction de leur largeur |
| **Priorité à l’usage** | Chaque voie cède en proportion de sa largeur, mais d’autant moins qu’elle a servi récemment ou qu’elle est jugée prometteuse |
| **Même entretien pour toutes** | Les voies les plus larges sont ramenées à un niveau commun |
| **Élagage dur** | Les voies les moins utilisées sont supprimées en entier |

La largeur à ne pas dépasser est le plafond, ou moins. Le système estime ce que rapporte en moyenne la dernière unité de largeur du réseau ; tant que c’est moins que le prix, il baisse sa limite, de 0,2 % par étape au plus ; dans le cas contraire, il la remonte.

Dans tous les cas, la largeur totale ne dépasse jamais le plafond.

**R6 — Chercher des liaisons.** Deux déclencheurs. *Recherche en cas de détour* : quand une tâche a dû passer par un troisième domaine, une fois sur deux le système essaie une liaison directe entre ses deux domaines. *Exploration libre* : à 8 % des étapes, il essaie une liaison au hasard, sans problème à résoudre. Une liaison essayée et impossible n’est jamais réessayée. Une liaison trouvée laisse une trace de largeur 0,4.

**R5 — Projection et chantier.** Une liaison trouvée est évaluée :

```
V = B − C − R
B : effort économisé sur les tâches connues et annoncées, sur 400 étapes
C : coût du chantier (0,5 par unité de largeur construite)
R : ce que la voie coûtera sur 400 étapes : sa largeur au prix de la largeur (ou ce qu’elle prendra
    aux autres voies, si le réseau est à sa limite), et son forfait
```

Si `V` dépasse de 25 % la somme `C + R`, un chantier s’ouvre et la voie se construit à raison de 0,03 de largeur par étape, sans attendre le trafic. Les chantiers en cours comptent comme terminés quand on en évalue un autre.

**R5 — Anticipation.** À chaque indice, le système cherche une liaison entre les deux domaines concernés (trois essais au plus) et évalue ce qu’il trouve, en comptant la tâche annoncée parmi ses besoins. Après chaque bascule, il vérifie quelle part des tâches annoncées s’est réalisée, et s’en sert pour pondérer les indices suivants.

**R8 — Réserve.** Une liaison trouvée mais non construite reste connue, comme une route fermée. Quand un besoin se présente (un détour, un indice), le système réexamine d’abord ce qu’il connaît, avant d’essayer du neuf : il refait le calcul de la projection, sans retracer de route. Sans réserve, une liaison qui quitte la carte est oubliée : il faut la retrouver. Se souvenir d’une liaison sans route ne coûte rien dans la maquette.

**Non simulé.** La consolidation (R3), l’arbre des idées (R7), le méta-apprentissage (R9) hormis l’apprentissage de la fiabilité des indices.

## 4. Protocole

<!-- AUTO:PROTOCOLE -->
60 mondes tirés au hasard pour le tableau des variantes, 30 pour chaque balayage ; 6400 étapes par monde, toutes comptées. Sauf mention contraire, une unité de largeur coûte 0,007 d’effort par étape, chaque route coûte en plus un forfait de 0,007, et le plafond est à 120. Dans un même monde, toutes les variantes vivent exactement la même suite de tâches, d’indices et de bascules. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type.
<!-- /AUTO:PROTOCOLE -->

La dépense par étape additionne l’effort des tâches, la recherche (essais, chantiers, projections) et l’entretien (largeur et forfaits). Moins, c’est mieux.

Les variantes :

| Variante | Ce qui change |
|---|---|
| Modèle complet | Rien |
| Sans exploration libre | Plus d’essais gratuits ; la recherche en cas de détour reste |
| Sans anticipation | Les indices ne sont plus pris en compte |
| Sans réserve | Les liaisons trouvées mais non construites, et les routes fermées, sont oubliées |
| Sans projection ni chantiers | Plus d’évaluation ni de construction avant l’usage ; la réserve et l’anticipation, qui en dépendent, tombent avec |
| Entretien : érosion proportionnelle | Toutes les voies cèdent la même fraction, sous une limite que le système règle |
| Entretien : priorité à l’usage | Ce qui sert peu cède d’abord, sous une limite que le système règle |
| Même entretien pour toutes | L’entretien nivelle les largeurs |
| Élagage dur | L’entretien supprime les voies les moins utilisées |
| Réseau réactif simple | Il ne reste que la plasticité, l’entretien et la recherche en cas de détour |
| Réseau d’habitudes | Plus aucune recherche de liaisons |
| Réseau figé | Plus rien, pas même la plasticité : il garde et paie son réseau de départ |

## 5. Résultats

### 5.1 Retirer un mécanisme à la fois

<!-- AUTO:VARIANTES -->
| Variante | Dépense totale | dont tâches | dont recherche et chantiers | dont largeur | dont forfait | Largeur gardée | Routes sur la carte | Tâches inédites | Écart au modèle complet | Mondes où elle fait moins bien |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Modèle complet** | 1,282 | 0,639 | 0,016 | 0,451 | 0,176 | 64,5 | 25,1 | 1,69 | référence | — |
| Sans exploration libre | 1,294 | 0,657 | 0,009 | 0,456 | 0,172 | 65,1 | 24,6 | 1,69 | +1,0 % ± 0,2 | 46 sur 60 |
| Sans anticipation | 1,305 | 0,661 | 0,014 | 0,457 | 0,173 | 65,3 | 24,7 | 1,69 | +1,8 % ± 0,1 | 57 sur 60 |
| Sans réserve | 1,377 | 0,637 | 0,029 | 0,467 | 0,244 | 66,7 | 34,9 | 1,64 | +7,4 % ± 0,2 | 60 sur 60 |
| Sans projection ni chantiers | 1,395 | 0,663 | 0,025 | 0,470 | 0,238 | 67,1 | 34,0 | 1,66 | +8,8 % ± 0,2 | 60 sur 60 |
| Entretien : érosion proportionnelle | 1,407 | 0,641 | 0,016 | 0,476 | 0,275 | 68,0 | 39,2 | 1,53 | +9,8 % ± 0,3 | 60 sur 60 |
| Entretien : priorité à l’usage | 1,313 | 0,653 | 0,019 | 0,457 | 0,185 | 65,3 | 26,4 | 1,80 | +2,4 % ± 0,2 | 56 sur 60 |
| Même entretien pour toutes | 1,879 | 0,831 | 0,011 | 0,577 | 0,460 | 82,5 | 65,7 | 1,40 | +46,6 % ± 0,4 | 60 sur 60 |
| Élagage dur | 1,550 | 0,979 | 0,023 | 0,391 | 0,157 | 55,8 | 22,5 | 2,58 | +20,9 % ± 0,4 | 60 sur 60 |
| Réseau réactif simple | 1,342 | 0,676 | 0,011 | 0,463 | 0,192 | 66,2 | 27,4 | 1,69 | +4,7 % ± 0,3 | 60 sur 60 |
| Réseau d’habitudes | 1,357 | 0,730 | 0,000 | 0,465 | 0,162 | 66,5 | 23,1 | 1,68 | +5,8 % ± 0,4 | 59 sur 60 |
| Réseau figé | 1,795 | 1,060 | 0,000 | 0,448 | 0,287 | 64,0 | 41,0 | 1,92 | +40,0 % ± 0,6 | 60 sur 60 |
<!-- /AUTO:VARIANTES -->

<!-- AUTO:DETAIL -->
Dans le modèle complet, un monde demande en moyenne 235 essais pour 29,3 liaisons trouvées, 1070 réexamens de liaisons en réserve et 14,8 chantiers, dont 4,8 ouverts sur une liaison sortie de réserve et 9,4 sur un indice ; 69 routes sont fermées par décision et 11 trajets empruntent une liaison sans route. Par étape, il dépense 0,639 sur les tâches, 0,007 en essais, 0,002 en chantiers, 0,007 en projections, 0,451 pour la largeur de ses routes et 0,176 de forfaits. L’entretien fait 49 % du total. Il garde en moyenne 64 de largeur, réparties sur 25 routes.
<!-- /AUTO:DETAIL -->

Lecture. Les grands écarts sont ceux du réseau figé, du même entretien pour toutes et de l’élagage dur : de 21 % à 47 % de dépense en plus. Viennent ensuite trois écarts de 7 à 10 % : l’érosion proportionnelle, l’absence de projection et l’absence de réserve. Puis la recherche de liaisons (5 à 6 %), la priorité à l’usage (2,4 %), l’anticipation (1,8 %) et l’exploration libre (1,0 %).

Trois lignes se lisent ensemble. Le réseau d’habitudes ne cherche rien et dépense 5,8 % de plus. Le réseau réactif simple cherche quand une tâche fait un détour : 4,7 %. La variante sans projection cherche aussi au hasard, sans pouvoir évaluer ni retenir ce qu’elle trouve : 8,8 %. Depuis qu’une route a un coût fixe, trouver des liaisons sans savoir quoi en faire coûte plus cher que ne rien chercher : chaque trouvaille laisse une trace qui se paie.

Sans réserve, le système fait 832 essais par monde au lieu de 235, pour retrouver 626 fois des liaisons qu’il avait déjà trouvées puis oubliées.

Les deux entretiens dégradés montrent deux façons opposées de mal faire. Le même entretien pour toutes garde beaucoup de largeur (83) sur beaucoup de routes médiocres (66) : il paie cher et circule mal. L’élagage dur garde peu (56 de largeur en 23 routes) : il paie peu, mais doit improviser dès qu’une route manque.

### 5.2 Juste après un changement de contexte

Effort sur les tâches nouvellement devenues habituelles, pendant les 250 étapes qui suivent une bascule. L’entretien n’entre pas dans ce chiffre : c’est l’effort des seules tâches.

<!-- AUTO:APRES -->
| Variante | Effort après une bascule | Écart au modèle complet |
|---|---:|---:|
| **Modèle complet** | 1,11 | référence |
| Sans exploration libre | 1,19 | +7,5 % ± 1,1 |
| Sans anticipation | 1,32 | +19,3 % ± 1,2 |
| Sans réserve | 1,16 | +4,4 % ± 0,7 |
| Sans projection ni chantiers | 1,24 | +12,1 % ± 1,0 |
| Entretien : érosion proportionnelle | 1,21 | +9,1 % ± 0,9 |
| Entretien : priorité à l’usage | 1,29 | +16,7 % ± 1,1 |
| Même entretien pour toutes | 1,27 | +15,3 % ± 1,1 |
| Élagage dur | 1,55 | +40,6 % ± 2,2 |
| Réseau réactif simple | 1,29 | +17,0 % ± 1,3 |
| Réseau d’habitudes | 1,37 | +24,4 % ± 1,4 |
| Réseau figé | 1,89 | +71,1 % ± 2,2 |
<!-- /AUTO:APRES -->

Lecture. C’est ici que l’anticipation, l’exploration libre et la réserve montrent leur utilité : elles raccourcissent la période d’adaptation. La priorité à l’usage et l’érosion proportionnelle s’adaptent moins vite que la règle au juste prix.

### 5.3 Ce que coûte l’entretien

**Selon le prix de la largeur.** La règle « au juste prix », comparée à trois autres façons de faire, toutes fondées sur l’érosion proportionnelle : une limite que le système règle lui-même ; un plafond fixe choisi au mieux pour chaque prix, ce qui suppose de connaître la réponse d’avance ; et le plafond fixe de 60 des premières versions.

<!-- AUTO:PRIX -->
| Prix d’une unité de largeur, par étape | Largeur gardée | Routes sur la carte | Dépense totale | dont entretien | Érosion proportionnelle réglée | Écart | Meilleur plafond fixe | Écart | Plafond fixe à 60 | Écart |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0,002 | 85 | 26 | 0,892 | 39 % | 1,209 | +35,5 % ± 0,4 | 1,072 (plafond 70) | +20,2 % ± 0,5 | 1,079 | +20,9 % ± 0,7 |
| 0,0035 | 78 | 26 | 1,023 | 44 % | 1,352 | +32,1 % ± 0,6 | 1,169 (plafond 60) | +14,2 % ± 0,6 | 1,169 | +14,2 % ± 0,6 |
| 0,005 | 72 | 25 | 1,138 | 47 % | 1,350 | +18,7 % ± 0,5 | 1,259 (plafond 60) | +10,7 % ± 0,5 | 1,259 | +10,7 % ± 0,5 |
| **0,007** | 64 | 25 | 1,272 | 49 % | 1,400 | +10,0 % ± 0,3 | 1,378 (plafond 50) | +8,3 % ± 0,4 | 1,379 | +8,4 % ± 0,5 |
| 0,01 | 54 | 25 | 1,443 | 50 % | 1,525 | +5,7 % ± 0,3 | 1,528 (plafond 50) | +5,9 % ± 0,4 | 1,560 | +8,1 % ± 0,5 |
| 0,014 | 46 | 25 | 1,636 | 50 % | 1,699 | +3,9 % ± 0,3 | 1,706 (plafond 40) | +4,3 % ± 0,6 | 1,800 | +10,1 % ± 0,5 |
| 0,02 | 37 | 25 | 1,867 | 49 % | 1,928 | +3,3 % ± 0,4 | 1,912 (plafond 30) | +2,5 % ± 0,6 | 2,161 | +15,8 % ± 0,5 |
<!-- /AUTO:PRIX -->

Lecture.

- La largeur gardée suit le prix : 85 quand la largeur est bon marché, 37 quand elle est chère. Le nombre de routes ne bouge pas : ce sont les largeurs qui changent, pas la carte.
- L’entretien pèse entre 39 % et 50 % de la dépense.
- Les trois autres façons de faire coûtent plus cher à tous les prix : de 3 % à 36 % pour la limite réglée, de 2,5 % à 20 % pour le meilleur plafond fixe, de 8 % à 21 % pour le plafond de 60. L’érosion proportionnelle garde beaucoup de routes étroites, et chacune paie son forfait.
- Avant le forfait, ces écarts étaient plus petits, et le plafond de 60 était le meilleur plafond fixe au prix de 0,007. C’est ce qui avait servi à fixer ce prix.

**Selon le forfait par route.** Le modèle complet, comparé à lui-même sans la revue des routes, puis avec une réserve qui retrace chaque liaison qu’elle ressort.

<!-- AUTO:FORFAIT -->
| Forfait par route, par étape | Routes sur la carte | Largeur gardée | Dépense totale | dont forfait | Routes fermées par monde | Sans la revue des routes | Écart | Réserve qui retrace | Écart |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 26 | 64 | 1,083 | 0 % | 65 | 1,080 | −0,3 % ± 0,3 | 1,089 | +0,5 % ± 0,2 |
| 0,002 | 26 | 64 | 1,141 | 5 % | 63 | 1,139 | −0,1 % ± 0,3 | 1,157 | +1,4 % ± 0,2 |
| 0,0035 | 26 | 64 | 1,180 | 8 % | 65 | 1,184 | +0,3 % ± 0,3 | 1,202 | +1,9 % ± 0,1 |
| **0,007** | 25 | 64 | 1,272 | 14 % | 68 | 1,288 | +1,2 % ± 0,2 | 1,317 | +3,5 % ± 0,2 |
| 0,01 | 25 | 64 | 1,354 | 18 % | 74 | 1,374 | +1,5 % ± 0,3 | 1,415 | +4,5 % ± 0,3 |
| 0,014 | 24 | 64 | 1,455 | 23 % | 79 | 1,488 | +2,2 % ± 0,2 | 1,535 | +5,5 % ± 0,2 |
<!-- /AUTO:FORFAIT -->

Lecture.

- Le forfait change peu la carte : 26 routes sans forfait, 24 avec le plus élevé. La règle au juste prix efface déjà d’elle-même les routes qui ne servent pas.
- Il change la facture : les forfaits pèsent 14 % de la dépense au réglage de départ, 23 % au plus élevé.
- La revue des routes ne rapporte que si le forfait est élevé : rien de mesurable jusqu’à 0,0035, 1,2 % au réglage de départ, 2,2 % au plus élevé.
- Ne plus retracer les liaisons sorties de la réserve rapporte davantage : 0,5 % sans forfait, 3,5 % au réglage de départ, 5,5 % au plus élevé.

Les autres règles d’entretien, qui paient le forfait sans en tenir compte :

<!-- AUTO:FORFAITREGLES -->
| Forfait par route, par étape | Au juste prix | Priorité à l’usage | Écart | Érosion proportionnelle | Écart | Élagage dur | Écart |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0 | 1,083 en 26 routes | 1,114 en 27 | +2,9 % ± 0,3 | 1,112 en 40 | +2,6 % ± 0,2 | 1,401 en 23 | +29,4 % ± 0,6 |
| 0,002 | 1,141 en 26 routes | 1,171 en 27 | +2,6 % ± 0,3 | 1,191 en 39 | +4,4 % ± 0,4 | 1,447 en 23 | +26,9 % ± 0,6 |
| 0,0035 | 1,180 en 26 routes | 1,209 en 26 | +2,5 % ± 0,3 | 1,253 en 39 | +6,2 % ± 0,4 | 1,477 en 23 | +25,2 % ± 0,7 |
| **0,007** | 1,272 en 25 routes | 1,302 en 26 | +2,4 % ± 0,3 | 1,400 en 39 | +10,0 % ± 0,3 | 1,549 en 22 | +21,8 % ± 0,5 |
| 0,01 | 1,354 en 25 routes | 1,386 en 26 | +2,4 % ± 0,3 | 1,521 en 39 | +12,4 % ± 0,4 | 1,607 en 22 | +18,7 % ± 0,5 |
| 0,014 | 1,455 en 24 routes | 1,491 en 26 | +2,5 % ± 0,3 | 1,679 en 39 | +15,4 % ± 0,3 | 1,696 en 22 | +16,6 % ± 0,5 |
<!-- /AUTO:FORFAITREGLES -->

Lecture.

- La priorité à l’usage reste à 2,5 % derrière, quel que soit le forfait.
- L’érosion proportionnelle décroche à mesure que le forfait monte, de 2,6 % à 15 % : elle garde 39 routes là où la règle au juste prix en garde 25.
- L’élagage dur garde le moins de routes et se rapproche, de 29 % à 17 %, sans rattraper.

**Selon la règle et le plafond**, aux prix de départ :

<!-- AUTO:REGLES -->
| Plafond | Au juste prix | Érosion proportionnelle | Écart | Priorité à l’usage | Écart | Même entretien pour toutes | Écart | Élagage dur | Écart |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 40 | 1,416 | 1,425 | +0,7 % ± 0,7 | 1,441 | +1,8 % ± 0,7 | 2,145 | +51,7 % ± 1,0 | 2,290 | +61,7 % ± 1,8 |
| 60 | 1,287 | 1,377 | +7,1 % ± 0,6 | 1,335 | +3,7 % ± 0,6 | 1,964 | +52,7 % ± 0,6 | 1,637 | +27,2 % ± 1,2 |
| 80 | 1,273 | 1,396 | +9,6 % ± 0,3 | 1,304 | +2,4 % ± 0,3 | 1,878 | +47,6 % ± 0,5 | 1,543 | +21,2 % ± 0,6 |
| 120 | 1,272 | 1,400 | +10,0 % ± 0,3 | 1,302 | +2,4 % ± 0,3 | 1,869 | +47,0 % ± 0,4 | 1,549 | +21,8 % ± 0,5 |
<!-- /AUTO:REGLES -->

Ce que chaque règle garde :

<!-- AUTO:LARGEURS -->
| Plafond | Au juste prix | Érosion proportionnelle | Priorité à l’usage | Même entretien pour toutes | Élagage dur |
|---:|---:|---:|---:|---:|---:|
| 40 | 40 en 24 routes | 40 en 28 routes | 40 en 22 routes | 40 en 65 routes | 40 en 15 routes |
| 60 | 60 en 25 routes | 60 en 35 routes | 60 en 25 routes | 60 en 66 routes | 56 en 20 routes |
| 80 | 64 en 25 routes | 67 en 39 routes | 65 en 26 routes | 79 en 66 routes | 55 en 22 routes |
| 120 | 64 en 25 routes | 68 en 39 routes | 65 en 26 routes | 82 en 66 routes | 56 en 22 routes |
<!-- /AUTO:LARGEURS -->

Lecture.

- La règle au juste prix est la meilleure à tous les plafonds. Au plus serré, l’érosion proportionnelle fait jeu égal.
- La priorité à l’usage suit, de 2 à 4 % derrière.
- Le même entretien pour toutes coûte environ 50 % de plus. L’élagage dur coûte 21 % de plus quand le plafond est large, 62 % quand il est serré.
- Au-delà de 80, le plafond ne joue plus : les prix suffisent à limiter le réseau.

**Les réglages propres à la règle.**

<!-- AUTO:REGLAGES -->
| Réglage de la règle « au juste prix » | Dépense totale | Largeur gardée | Routes | Tâches inédites | Écart |
|---|---:|---:|---:|---:|---:|
| Réglages par défaut | 1,272 | 64 | 25 | 1,69 | référence |
| Règle trois fois plus lente (une voie inutile perd 0,3 % par étape) | 1,283 | 67 | 25 | 1,59 | +0,8 % ± 0,2 |
| Règle trois fois plus rapide (3 % par étape) | 1,268 | 62 | 25 | 1,77 | −0,4 % ± 0,2 |
| Mémoire de l’usage deux fois plus courte (75 étapes) | 1,267 | 63 | 25 | 1,79 | −0,4 % ± 0,2 |
| Mémoire de l’usage quatre fois plus longue (600 étapes) | 1,297 | 63 | 25 | 1,67 | +1,9 % ± 0,3 |
| Aucun délai d’observation au départ | 1,301 | 64 | 25 | 1,73 | +2,2 % ± 0,5 |
| Revue des routes quatre fois moins fréquente (toutes les 100 étapes) | 1,278 | 64 | 26 | 1,68 | +0,4 % ± 0,2 |
| Fermeture sans marge (dès que la route coûte plus qu’elle ne rapporte) | 1,268 | 64 | 25 | 1,72 | −0,3 % ± 0,2 |
| Fermeture sans mémoire longue (trafic des 150 dernières étapes seulement) | 1,270 | 64 | 24 | 1,76 | −0,1 % ± 0,2 |
| Une route nouvelle a 300 étapes pour faire ses preuves, au lieu de 100 | 1,278 | 64 | 26 | 1,68 | +0,4 % ± 0,1 |
<!-- /AUTO:REGLAGES -->

Lecture. Ces réglages déplacent la dépense de 2 % au plus. Deux comptent : une mémoire de l’usage trop longue, et l’absence de délai d’observation au départ. Sans ce délai, la revue ferme des routes avant de connaître leur trafic. Les quatre réglages propres à la fermeture (fréquence de la revue, marge, mémoire longue, durée d’essai d’une route nouvelle) ne changent rien de plus de 0,4 %.

### 5.4 Trois moteurs : ce que change le fait de compter l’entretien

Le même modèle complet, dans les trois moteurs successifs :

<!-- AUTO:MOTEURS -->
| Moteur | Dépense du modèle complet | dont tâches | dont recherche | dont largeur | dont forfait | Largeur gardée | Routes sur la carte |
|---|---:|---:|---:|---:|---:|---:|---:|
| Entretien gratuit, plafond 60 | 0,680 | 0,665 | 0,015 | 0,000 | 0,000 | 60 | 46 |
| Largeur payée, sans forfait | 1,084 | 0,609 | 0,016 | 0,460 | 0,000 | 66 | 36 |
| Largeur et forfait (aujourd’hui) | 1,282 | 0,639 | 0,016 | 0,451 | 0,176 | 64 | 25 |
<!-- /AUTO:MOTEURS -->

Les mêmes retraits dans chacun. Chaque écart est mesuré par rapport au modèle complet de son propre moteur ; les deux premiers moteurs sont mesurés sur 30 mondes.

<!-- AUTO:AVANT -->
| Variante | Entretien gratuit, plafond 60 : écart | en effort par étape | Largeur payée, sans forfait : écart | en effort par étape | Largeur et forfait : écart | en effort par étape |
|---|---:|---:|---:|---:|---:|---:|
| Sans exploration libre | +2,3 % ± 0,6 | +0,015 | +2,2 % ± 0,4 | +0,024 | +1,0 % ± 0,2 | +0,012 |
| Sans anticipation | +1,8 % ± 0,4 | +0,012 | +1,6 % ± 0,2 | +0,017 | +1,8 % ± 0,1 | +0,023 |
| Sans réserve | +0,7 % ± 0,5 | +0,004 | +1,0 % ± 0,2 | +0,011 | +7,4 % ± 0,2 | +0,095 |
| Sans projection ni chantiers | +4,5 % ± 0,6 | +0,031 | +5,0 % ± 0,5 | +0,054 | +8,8 % ± 0,2 | +0,113 |
| Entretien : érosion proportionnelle | — | — | +2,3 % ± 0,2 | +0,025 | +9,8 % ± 0,3 | +0,125 |
| Entretien : priorité à l’usage | −1,7 % ± 0,4 | −0,012 | +0,8 % ± 0,2 | +0,008 | +2,4 % ± 0,2 | +0,031 |
| Même entretien pour toutes | +60,6 % ± 0,8 | +0,411 | +31,0 % ± 0,5 | +0,335 | +46,6 % ± 0,4 | +0,597 |
| Élagage dur | +63,1 % ± 2,4 | +0,431 | +30,8 % ± 0,6 | +0,333 | +20,9 % ± 0,4 | +0,268 |
| Réseau réactif simple | +5,3 % ± 0,8 | +0,035 | +4,5 % ± 0,5 | +0,048 | +4,7 % ± 0,3 | +0,060 |
| Réseau d’habitudes | +14,4 % ± 1,2 | +0,098 | +8,8 % ± 0,7 | +0,095 | +5,8 % ± 0,4 | +0,074 |
| Réseau figé | +62,0 % ± 1,4 | +0,421 | +38,5 % ± 0,8 | +0,417 | +40,0 % ± 0,6 | +0,512 |
<!-- /AUTO:AVANT -->

Lecture.

- D’un moteur au suivant, le réseau rétrécit : 46 routes quand l’entretien était gratuit, 36 quand la largeur se paie, 25 quand chaque route paie aussi un forfait. La largeur gardée change peu.
- La réserve et la projection apportent de plus en plus, en effort par étape : de 0,004 à 0,095 pour la réserve, de 0,031 à 0,113 pour la projection et ce qui en dépend. Plus une route coûte, plus il importe de se souvenir sans construire, et de calculer avant de construire.
- L’exploration libre apporte moins avec un forfait (de 0,024 à 0,012) : chaque liaison trouvée au hasard laisse une trace qui paie le forfait le temps d’être jugée.
- L’anticipation apporte un peu plus à chaque fois.
- Le même entretien pour toutes s’éloigne avec le forfait, parce qu’il garde 66 routes ; l’élagage dur se rapproche, parce qu’il en garde 23.
- En pourcentage, tous les écarts sont plus petits qu’au premier moteur pour une raison comptable : la dépense comprend maintenant 0,63 d’entretien, que toutes les variantes paient.

### 5.5 Exploration libre

Le dosage, dans quatre mondes (dépense par étape ; en gras, le minimum de chaque ligne) :

<!-- AUTO:DOSAGE -->
| Monde | 0 % | 2 % | 5 % | 8 % | 15 % | 30 % |
|---|---:|---:|---:|---:|---:|---:|
| Monde stable (pas de bascule, peu d’inédit) | 1,212 | 1,203 | 1,197 | **1,197** | 1,201 | 1,199 |
| Monde par défaut | 1,287 | 1,281 | 1,271 | 1,272 | 1,271 | **1,269** |
| Monde mouvant (bascules deux fois plus fréquentes, deux fois plus d’inédit) | 1,365 | 1,361 | 1,356 | 1,358 | 1,355 | **1,354** |
| Monde par défaut, essais dix fois plus chers | **1,320** | 1,339 | 1,337 | 1,338 | 1,337 | 1,335 |
<!-- /AUTO:DOSAGE -->

Ce que coûte un essai :

<!-- AUTO:COUT -->
| Coût d’un essai (part d’une improvisation) | Modèle complet | Sans exploration libre | Écart | Réseau réactif simple | Écart |
|---:|---:|---:|---:|---:|---:|
| 1 % | 1,266 | 1,284 | +1,4 % ± 0,3 | 1,325 | +4,6 % ± 0,4 |
| 5 % | 1,272 | 1,287 | +1,1 % ± 0,3 | 1,334 | +4,8 % ± 0,4 |
| 10 % | 1,280 | 1,290 | +0,8 % ± 0,3 | 1,345 | +5,1 % ± 0,4 |
| 25 % | 1,302 | 1,301 | −0,0 % ± 0,3 | 1,378 | +5,9 % ± 0,4 |
| 50 % | 1,338 | 1,320 | −1,4 % ± 0,3 | 1,434 | +7,1 % ± 0,5 |
<!-- /AUTO:COUT -->

La rareté des liaisons possibles :

<!-- AUTO:DENSITE -->
| Liaisons possibles entre deux domaines | Modèle complet | Sans exploration libre | Écart | Réseau réactif simple | Écart | Réseau d’habitudes | Écart |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 % | 1,311 | 1,310 | −0,1 % ± 0,3 | 1,359 | +3,7 % ± 0,5 | 1,372 | +4,7 % ± 0,7 |
| 10 % | 1,272 | 1,287 | +1,1 % ± 0,3 | 1,334 | +4,8 % ± 0,4 | 1,344 | +5,6 % ± 0,5 |
| 30 % | 1,244 | 1,284 | +3,3 % ± 0,4 | 1,333 | +7,2 % ± 0,5 | 1,359 | +9,3 % ± 0,7 |
| 100 % | 1,226 | 1,283 | +4,6 % ± 0,5 | 1,309 | +6,8 % ± 0,6 | 1,365 | +11,3 % ± 0,8 |
<!-- /AUTO:DENSITE -->

Lecture. Dans le monde par défaut, l’exploration libre rapporte un peu plus de 1 %, et la courbe est plate au-delà de 5 % d’étapes explorées. Elle ne rapporte rien quand les liaisons possibles sont très rares (5 %), ni quand un essai coûte un quart d’une improvisation ; elle fait perdre 1,4 % quand il en coûte la moitié. Elle rapporte davantage quand les liaisons sont nombreuses : 4,6 % quand elles sont toutes possibles.

Un résultat a changé depuis la première version. Quand toutes les liaisons étaient possibles, le réseau réactif simple faisait alors mieux que le modèle complet (4,3 % de moins). Il fait maintenant moins bien à toutes les densités. J’ai vérifié, avant le forfait, ce qui avait fait basculer ce résultat : pas le prix de la largeur (avec une érosion proportionnelle, payée ou non, le réseau réactif gardait l’avantage), mais la règle au juste prix. L’explication la plus simple, que je n’ai pas isolée : une route construite pour rien y est reprise, au lieu de prendre durablement de la largeur aux autres.

Une réserve sur le dosage : le monde n’a que 240 liaisons à essayer. Une fois qu’elles l’ont toutes été, explorer ne coûte plus rien et ne rapporte plus rien. La maquette ne met donc pas vraiment à l’épreuve la question du bon dosage dans la durée.

### 5.6 Anticipation

Selon la lenteur des chantiers :

<!-- AUTO:LENTEUR -->
| Étapes pour construire une route | Dépense totale avec anticipation | sans | Écart | Après une bascule, avec | sans | Écart |
|---:|---:|---:|---:|---:|---:|---:|
| 10 | 1,274 | 1,294 | +1,6 % ± 0,2 | 1,11 | 1,30 | +17,4 % ± 1,5 |
| 33 | 1,271 | 1,294 | +1,8 % ± 0,2 | 1,10 | 1,30 | +18,0 % ± 1,5 |
| 67 | 1,272 | 1,294 | +1,7 % ± 0,2 | 1,11 | 1,30 | +18,0 % ± 1,7 |
| 200 | 1,273 | 1,296 | +1,8 % ± 0,2 | 1,13 | 1,30 | +16,3 % ± 1,8 |
<!-- /AUTO:LENTEUR -->

Selon la fiabilité des indices :

<!-- AUTO:FIABILITE -->
| Fiabilité réelle des indices | Dépense totale avec anticipation | sans | Écart | Après une bascule, avec | sans | Écart | Fiabilité estimée par le système |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 20 % | 1,288 | 1,294 | +0,5 % ± 0,2 | 1,21 | 1,30 | +7,8 % ± 1,3 | 16 % |
| 50 % | 1,279 | 1,294 | +1,2 % ± 0,2 | 1,14 | 1,30 | +14,4 % ± 1,4 | 27 % |
| 70 % | 1,272 | 1,294 | +1,7 % ± 0,2 | 1,11 | 1,30 | +18,0 % ± 1,7 | 38 % |
| 95 % | 1,274 | 1,294 | +1,6 % ± 0,3 | 1,09 | 1,30 | +20,1 % ± 1,5 | 77 % |
<!-- /AUTO:FIABILITE -->

Lecture. L’anticipation rapporte d’autant plus que les indices sont fiables, et reste légèrement positive même avec des indices très peu fiables, parce qu’une fausse alerte coûte peu ici. Elle ne dépend pas de la lenteur des chantiers : dans ce monde, le temps perdu après une bascule est surtout du temps de recherche, pas de construction. La dernière colonne montre que le système apprend bien quelque chose sur ses indices, mais pas leur fiabilité exacte : il estime la part des tâches annoncées qui se sont réalisées, et les fausses alertes, dispersées sur beaucoup de tâches différentes, tirent ce chiffre vers le bas.

## 6. Ce que la maquette a changé dans le modèle

Programmer les règles a fait apparaître six défauts des rédactions successives. Tous sont corrigés dans `MODELE.md`.

1. **L’entretien, première rédaction.** La règle écrite d’abord faisait céder en premier les voies les moins utilisées. Programmée, elle efface les sentiers et pénalise les tâches inédites.
2. **L’entretien, deuxième rédaction.** Je l’avais remplacée par une érosion proportionnelle sous un budget. Mais ce budget n’était qu’un plafond : garder une route ne coûtait rien à l’effort mesuré, un budget plus large était toujours meilleur, et rien ne disait comment le choisir. Une fois l’entretien payé dans la même monnaie que l’effort, la règle retenue juge chaque voie sur ce qu’elle rapporte.
3. **Le coût fixe d’une route.** Seule la largeur se payait : une route étroite ne coûtait presque rien. Avec un forfait par route, trois choses changent : la projection compte le forfait avant d’ouvrir un chantier ; une route qui coûte plus que le détour qu’elle évite est fermée ; et la réserve ne retrace plus de route pour une liaison qu’elle ne fait que réexaminer.
4. **La projection.** Évaluées séparément, deux liaisons qui rendent le même service paraissent toutes deux rentables, et le système ouvre deux ponts là où un suffit. Il faut compter les chantiers déjà lancés. Il faut aussi chiffrer ce que la nouvelle voie coûtera, sans quoi les chantiers se multiplient.
5. **La réserve.** Réexaminer les pistes en réserve à intervalles fixes lance des chantiers sur des croyances périmées et fait perdre de l’effort. La réserve ne paie que si elle est rouverte au moment où un besoin se présente.
6. **Les chantiers.** Dans une première version, un chantier se poursuivait tant que la largeur visée n’était pas atteinte. Quand l’entretien reprenait la largeur aussi vite qu’elle se construisait, la dépense n’avait plus de fin. Un chantier a désormais un devis fixé à son ouverture.

Il faut le dire aussi : dans une première version du monde, où chaque tâche pénible suggérait d’elle-même la route qui l’aurait raccourcie, le réseau réactif simple faisait mieux que le modèle complet. Le monde a été refait sur deux hypothèses que le modèle énonce (les liaisons utiles sont rares et cachées ; restructurer prend du temps). Les résultats ci-dessus valent sous ces hypothèses.

Une conséquence touche à l’intuition de départ. Dans le modèle, un sentier négligé reste sur la carte et rend possible, un jour, un rapprochement inattendu. Dans la maquette, quand l’entretien se paie, une route qui ne sert plus du tout s’efface en quelques centaines d’étapes ; seule une route qui sert de temps en temps reste un sentier. Ce qui subsiste d’une route effacée, c’est le souvenir qu’elle existe, et ce souvenir est gratuit ici. Garder des sentiers inutilisés ne peut donc pas se justifier par l’effort économisé sur des tâches connues ; il faudrait qu’ils aient une autre valeur, celle de faire naître des questions, que la maquette ne sait pas mesurer.

## 7. Ce que la maquette ne dit pas

- **Elle ne teste pas la découverte de problèmes.** Toute la valeur y est de l’effort économisé sur des tâches données. Une exploration qui ferait naître un but nouveau n’a pas de place dans ce monde. Y ajouter des « trésors cachés » ne prouverait rien : le résultat ne ferait que refléter le nombre de trésors qu’on y aurait mis.
- **Le monde est minuscule.** 24 notions, 240 liaisons à essayer. Les questions de dosage dans la durée ne s’y posent pas vraiment.
- **Le contexte y change d’un bloc, à heure fixe.** Trois tâches sont remplacées toutes les 800 étapes. Rien ne dérive.
- **Le système n’y fait qu’une chose à la fois.** Une tâche par étape, et presque rien en dehors : les essais d’exploration pèsent 0,6 % de la dépense. Un cerveau ne consacre jamais toute son activité à une seule tâche ; une part divague, explore, tâtonne. Ces trois défauts sont ceux que la prochaine version de la maquette doit corriger.
- **Les prix de l’entretien sont des réglages.** La part de l’entretien dans la dépense (49 %) en découle ; elle ne dit rien d’un cerveau.
- **Se souvenir ne coûte rien.** La réserve est gratuite. C’est ce qui la rend si utile dès qu’une route a un coût fixe ; un coût de la mémoire changerait ce résultat.
- **Les réglages sont arbitraires.** Vitesses, coûts, fréquences : je les ai choisis. Les balayages de la section 5 montrent la sensibilité à quelques-uns, pas à tous.
- **Le monde et les règles ont été ajustés en cours de route**, par moi, en regardant les résultats. Les corrections étaient motivées par des défauts identifiés (section 6), mais le risque de circularité existe. La règle « au juste prix » a été retenue parce qu’elle faisait mieux dans ce monde : la comparaison est honnête à l’intérieur d’un monde, elle ne dit rien d’un autre.
- **Le routage n’est pas une règle locale.** Le chemin le moins coûteux est calculé d’un coup, par un algorithme, et la revue des routes s’en sert pour calculer les détours. Le modèle affirme qu’il n’y a pas de chef d’orchestre ; la maquette ne le démontre pas.
- **Ce n’est pas un réseau de neurones.** C’est une simulation au niveau des règles. Elle prépare l’étape suivante, elle ne la remplace pas.

## 8. Refaire les mesures

```
node source/experiences.mjs            toutes les expériences (huit minutes environ)
node source/experiences.mjs --rapide   moins de mondes, pour un essai ; n’écrit rien
node source/experiences.mjs --remplir  réécrit seulement les tableaux de ce document
node source/build.mjs                  régénère la page, avec les résultats de référence
```

Tout est déterministe : la même graine donne le même monde et la même histoire. Dans la page, l’onglet « Maquette » permet de changer les réglages en cours de route, dont les deux prix de l’entretien, et de relancer la comparaison des variantes sur douze mondes.

Pour retrouver les moteurs précédents, le code en garde les réglages : `MAQUETTE.SANS_FORFAIT` (la largeur se paie, pas l’existence d’une route) et `MAQUETTE.ANCIEN` (entretien gratuit sous un plafond de 60). Avec eux, le moteur redonne exactement les résultats des versions précédentes.
