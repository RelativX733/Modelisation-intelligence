# Maquette exécutable — les règles du réseau, dans un monde vaste

Le modèle décrit des règles : le trafic prend le chemin le moins coûteux, ce qui sert s’élargit, garder une route se paie, et une part de l’activité reste libre pour chercher des liaisons, en préparer certaines d’avance, et former des notions nouvelles. Cette maquette programme ces règles dans un monde simulé, pour deux usages :

- **voir** le réseau se transformer (onglet « Maquette » de la page) ;
- **mesurer** ce que chaque mécanisme apporte, en le retirant et en comparant.

C’est un jouet. Il ne dit pas si le modèle est vrai du cerveau. Il dit si ses règles tiennent debout une fois programmées, et dans quelles conditions chacune paie.

**Ce que cette version représente du modèle, et ce qu’elle n’en représente pas.** Elle a été refaite quatre fois, chaque fois parce qu’une prémisse du modèle manquait.

| Prémisse du modèle | Dans la maquette |
|---|---|
| Garder une liaison coûte, selon sa largeur et par sa seule existence | Oui : un prix par unité de largeur, un forfait par route, un plafond, et cinq règles d’entretien au choix, dont l’élagage |
| Beaucoup de notions, rien qui change à heure fixe | Oui : 480 notions par défaut, jusqu’à 960 ; chaque besoin naît et s’éteint à son rythme |
| Le système ne consacre jamais tout à une tâche : une part tâtonne, explore, divague | Oui : trois formes d’activité libre, permanentes |
| Une pensée ne relie pas deux notions, elle en réunit beaucoup | En partie : une demande réunit de 2 à 8 notions, et il en passe des centaines par tour ; mais une seule demande avance par pas |
| La curiosité et la divagation forment des notions nouvelles, qui font le pont et s’articulent avec les autres | Oui pour le pont et l’articulation. Non pour le reste : une notion créée ne vaut ici que par les trajets qu’elle raccourcit |
| Une trouvaille fait naître des questions nouvelles | Non. C’est la limite principale (section 7) |

L’étude du premier monde (24 notions) est archivée dans `archives/petit-monde`.

Pour une explication pas à pas, avec des schémas : onglet « Maquette » de la page, bloc « Comprendre la maquette ».

## Les mots de la maquette

| Mot | Sens |
|---|---|
| Notion | Un point du schéma : une connaissance. Le monde en compte 480 par défaut. |
| Domaine | Douze notions qui vont ensemble. Il y en a 40, répartis sur une sphère. |
| Carrefour | La première notion d’un domaine. Les ponts de départ entre domaines partent de là. |
| Route, voie, liaison | Une association entre deux notions. |
| Largeur | L’état d’une route, de 0 à 4. Plus elle est large, moins elle coûte à traverser, et plus elle coûte à garder. |
| Besoin | Un groupe de notions que le monde demande de réunir régulièrement : de 2 à 8. Il naît, dure, décline et disparaît. |
| Demande | Ce qui arrive à un pas donné : réunir les notions d’un besoin. |
| Trajet | Le passage d’une notion à la suivante. Une demande de cinq notions fait quatre trajets. |
| Pas | L’instant élémentaire de la simulation, très court : une demande, et parfois un geste d’activité libre. |
| Tour | Le nombre de pas qu’il faut pour que chaque besoin habituel revienne une fois en moyenne : 383 pas dans le monde de départ. Les durées et les prix sont donnés en tours. |
| Foyer | Le domaine qui concentre une part des demandes à un moment donné : le fil dominant. Il se déplace. |
| Effort | Ce que coûte une demande : la somme des coûts des routes traversées. C’est l’unité de mesure de toute la maquette. |
| Dépense | Tout ce que le système dépense à un pas, en unités d’effort : la demande, l’activité libre, les chantiers et l’entretien. |
| Activité libre | La part de l’activité qui ne répond pas à la demande du moment. Elle prend trois formes. |
| Tâtonner | Chercher de quoi raccourcir un trajet qui revient et qui passe par un détour. |
| Explorer | Essayer une liaison entre deux notions quelconques, sans raison. |
| Divaguer | Partir d’une notion qui vient de servir, suivre ses routes, puis se demander si le départ et l’arrivée iraient ensemble. |
| Notion créée, idée | Une notion que le système forme lui-même, à partir de notions qu’il vient de rapprocher sans pouvoir les relier directement. |
| Pont, travée | Une idée reliée à deux notions fait un pont entre elles. Chacune de ses deux routes est une travée. |
| Plasticité | Une route empruntée s’élargit, tant que cela vaut son entretien. |
| Entretien | Ce que coûte le fait de garder les routes : leur largeur totale multipliée par le prix, plus un forfait par route. |
| Plafond | La largeur totale que le système ne peut pas dépasser, quels que soient les prix. |
| Règle d’entretien | La façon de décider ce qu’on garde. Il y en a cinq. |
| Au juste prix | La règle de départ : chaque route garde la largeur où sa dernière unité rapporte autant qu’elle coûte. |
| Élagage dur | Une autre règle : supprimer des routes entières, les moins utilisées d’abord. |
| Détour | Le meilleur chemin entre les deux bouts d’une route quand on se prive de cette route. |
| Fermeture | La décision de retirer une route de la carte parce qu’elle coûte plus que le détour qu’elle évite. La liaison reste connue. |
| Improviser | Emprunter une liaison connue mais sans route. Possible, mais lent : l’effort est de 4. |
| Essai | Tester si une liaison est possible. Entre deux domaines, 99 fois sur 100, elle ne l’est pas. |
| Chantier | Construire une route avant que le trafic l’exige. |
| Projection | Le calcul qui décide si une liaison, ou un pont, mérite un chantier. |
| Réserve | La mémoire des liaisons trouvées mais pas construites, des routes fermées et des idées qui n’ont pas encore servi. Elle ne coûte rien. |
| Indice | Un signal qui annonce un besoin à naître, à tort ou à raison. |
| Témoin | Dans la page, un système jumeau sans aucune activité libre : il consacre tout aux demandes. |
| Monde | Un tirage au hasard : quels besoins, quelles liaisons possibles. |
| Variante | Le modèle complet privé d’un mécanisme, ou réglé autrement, pour mesurer ce que cela change. |

## 1. Ce que la maquette dit, en bref

Dans le monde de départ : 480 notions, peu reliées au début, où une liaison directe entre deux domaines est rarement possible.

- **Prise en bloc, l’activité libre rapporte beaucoup.** Un système qui consacre tout aux demandes dépense 14,8 % de plus (± 0,7), une fois payé ce que l’activité libre coûte. Mais ses trois formes font en partie le même travail : en retirer une seule change peu (+1,4 % sans tâtonnement, +1,5 % sans exploration au hasard).
- **La divagation, telle qu’elle est programmée, coûte plus qu’elle ne rapporte.** La retirer fait dépenser 1,6 % de moins (± 0,2). Elle suit les routes existantes : elle rapproche donc surtout des notions déjà proches, là où un raccourci rapporte peu. Ce résultat contredit le modèle ; la section 7 dit ce qui, dans la maquette, peut l’expliquer.
- **Des notions nouvelles naissent, et quelques-unes deviennent des carrefours.** En 150 tours, 661 idées naissent par monde. Trois ou quatre seulement reçoivent une route, toutes nées de l’exploration au hasard, aucune de la divagation. Mais d’autres notions viennent s’y relier, 340 fois par monde, et 18 % des demandes finissent par passer par une idée. Retirer la création fait dépenser 1,7 % de plus (± 0,3).
- **Tout cela dépend du monde.** Avec trois ponts de départ par domaine au lieu d’un, l’activité libre coûte plus qu’elle ne rapporte (de −1,6 à −2,5 %) et la création ne sert à rien. À l’inverse, si aucune liaison directe n’est possible entre domaines, la création devient décisive : 16,5 % de dépense en plus sans elle. Et dans un monde deux fois plus grand, tout paie davantage : +28,5 % sans activité libre, +4,3 % sans création.
- **Garder une liaison coûte, et la meilleure règle essayée est de juger chaque route sur ce qu’elle rapporte.** Les quatre autres font moins bien : érosion proportionnelle +13,3 %, priorité à l’usage +6,4 %, même largeur pour toutes +18,1 %, élagage dur +1,5 %. Sous un plafond serré, l’élagage dur devient très coûteux (+39 %) et la même largeur pour toutes plus encore (+47 %).
- **La taille du réseau découle des prix.** Quand le prix de la largeur passe de zéro à trois fois le prix de départ, le système garde de 5,7 à 3,0 de largeur par notion.
- **Construire avant le trafic paie** (+4,8 % sans projection ni chantiers). L’anticipation sur indices (+1,0 %) et la réserve (+0,5 %) paient peu. La plasticité est indispensable : un réseau figé dépense 76 % de plus.

La version précédente de ce document concluait que ni la divagation ni l’exploration ne payaient. Elle partait d’un monde déjà bien relié : trois ponts par domaine, une liaison directe possible une fois sur dix. Ce cas figure dans le tableau de la section 5.3, et la conclusion y tient toujours. Le choix du monde de départ pèse donc lourd, et il est de moi.

## 2. Le monde

- **480 notions en 40 domaines** de douze, répartis sur une sphère. La première notion de chaque domaine en est le carrefour. La taille se règle : les mesures vont de 96 à 960 notions.
- **Un besoin** est un groupe de notions à réunir : 2 au moins (un tiers des besoins), souvent 3, 4 ou 5, au plus 8 ; 3,7 en moyenne. Toutes sont dans le même domaine, ou réparties sur deux domaines, parfois trois (un besoin entre domaines sur quatre). Elles sont rangées domaine par domaine.
- **Une demande** présente un besoin. Le système va d’une notion à la suivante, chaque fois par le chemin le moins coûteux parmi les liaisons qu’il connaît. Une demande de cinq notions fait donc quatre trajets.
- **L’effort** d’une demande est la somme des coûts des liaisons traversées. Une liaison de largeur `w` se parcourt à la vitesse `0,25 + 1,1 × w^0,8` et coûte l’inverse. Une autoroute (largeur 4) coûte 0,28 ; un sentier (largeur 1) 0,74 ; une liaison connue mais sans route, qu’il faut improviser, coûte 4.
- **Au départ**, dans chaque domaine, le carrefour est relié à chaque notion et les autres notions forment un anneau : 22 routes de largeur 1,5. Entre domaines, un pont de largeur 2 relie chaque carrefour à celui du domaine le plus proche, et quelques ponts de plus assurent que tout se tienne : 39 ponts pour 40 domaines. C’est un arbre : entre deux domaines, il n’y a qu’un chemin, souvent long. Le monde de départ est donc peu relié, et presque tout reste à construire. On peut aussi partir de deux ponts par domaine (43 ponts) ou de trois (65 ponts).
- **Des liaisons cachées.** Dans un domaine, toute liaison est possible et connue. Entre deux domaines, une liaison directe n’est possible que pour 1 % des paires de notions, et le système ne sait pas lesquelles : il doit les essayer. Un essai coûte 0,2.
- **Les besoins.** Six par domaine à l’intérieur du domaine, trois entre domaines : 360 en tout, chacun avec un poids tiré entre 0,5 et 1,5. La moitié des besoins entre domaines relient des domaines voisins (reliés par un pont), l’autre moitié des domaines quelconques.
- **Rien ne change à heure fixe.** Chaque besoin a sa durée de vie : 84 tours en moyenne entre domaines (de 42 à 126), quatre fois plus dans un domaine. Il monte pendant le premier dixième de sa vie, décline pendant le dernier, et un successeur naît dans le même domaine quand il s’éteint. Les besoins de départ ont des âges variés : naissances et disparitions s’étalent dès le premier tour.
- **Les indices.** Pendant les 8 tours qui précèdent la naissance d’un besoin entre domaines, le monde émet 6 indices en moyenne. Sept sur dix désignent un passage du besoin à naître d’un domaine à l’autre, les autres une paire quelconque.
- **Le foyer.** À chaque instant, un domaine est le foyer de l’activité. Il change en moyenne tous les 2 tours, pour un domaine tiré au hasard.
- **Les demandes.** À chaque pas : 40 fois sur 100, un besoin qui touche le foyer ; 6 fois sur 100, une demande inédite, faite de notions de deux ou trois domaines pris au hasard, qui ne reviendra pas ; sinon, un besoin quelconque. Les tirages suivent les poids, et ne tiennent pas compte de ce que fait le système.
- **L’entretien.** Garder une route coûte 0,133 d’effort par tour et par unité de largeur, plus un forfait de 0,133 par tour pour sa seule existence. La largeur totale est plafonnée à 6 par notion, soit 2 880.

Trois conventions sont à connaître.

**Le pas et le tour.** Un pas est un instant très court : une seule demande avance par pas. Ce qui se passe « en même temps » dans un cerveau devient ici le partage des pas sur un court instant : tant pour le foyer, tant pour le reste, tant pour l’activité libre. En un tour, le monde de départ présente 383 demandes, soit environ 1 400 notions réunies. Le tour sert d’unité : un monde vingt fois plus grand a vingt fois plus de besoins, donc chaque route y sert vingt fois moins souvent par pas. Compter en tours garde les mêmes prix et les mêmes durées quelle que soit la taille.

**Une demande est une suite.** Les notions d’un besoin sont parcourues dans un ordre fixe, l’une après l’autre. Ce n’est pas la seule façon de « réunir » plusieurs notions ; c’est la plus simple à mesurer.

**Ce sont des choix de ma part, pas des mesures.** La forme du réseau de départ, la part des liaisons directes possibles, la part des besoins lointains, leur durée de vie, la part du foyer. Deux de ces choix décident presque à eux seuls de ce que l’activité libre et la création rapportent : le nombre de ponts de départ et la part de liaisons directes possibles. La section 5.3 les fait varier tous les deux.

## 3. Les règles, telles qu’elles sont programmées

Le code est dans `source/maquette.js`. Les valeurs sont celles de départ.

**R1 — Routage.** Pour chaque trajet d’une demande, le chemin le moins coûteux, calculé sur les liaisons connues, notions créées comprises.

**R2 — Plasticité.** Chaque voie empruntée gagne `0,2 × (1 − w/4)` de largeur, si cela vaut son entretien (R4). Une liaison improvisée ou tout juste trouvée laisse une trace de largeur 0,4.

**R4 — Entretien.** À chaque pas, le système paie la largeur de ses voies et un forfait par voie. Cinq règles décident de ce qu’il garde. Dans tous les cas, la largeur totale reste sous le plafond.

*Au juste prix (règle de départ).* Deux décisions.

La largeur : chaque voie est jugée seule, sur ce que rapporte sa dernière unité de largeur : son trafic récent (mémoire de 8 tours) multiplié par l’effort que cette unité fait gagner à chaque passage. Si ce gain atteint le prix, la voie s’élargit à l’usage. Sinon elle ne s’élargit plus et rétrécit ; une voie qui ne rapporte rien perd 17 % de sa largeur par tour, et quitte la carte sous 0,05. Une voie tout juste construite par un chantier est épargnée une quinzaine de tours. Le système attend 8 tours avant d’appliquer la règle.

La fermeture : tous les 1,3 tour, un quart des voies est passé en revue. Pour chacune :

```
détour = coût du meilleur chemin entre ses deux bouts sans elle (au pire, improviser la liaison : 4)
gagne  = trafic × (détour − coût de la voie)     trafic : le plus grand du trafic récent (8 tours) et du trafic long (32 tours)
coûte  = largeur × prix + forfait
```

Si `coûte` dépasse `gagne` de plus de 25 %, la voie est fermée : elle quitte la carte, son trafic est reporté sur le détour, et la liaison va en réserve. Une voie en chantier, tout juste construite, ou apparue depuis moins de 5 tours n’est pas passée en revue. Si la largeur totale atteint quand même le plafond, toutes les voies cèdent la même fraction.

*Les quatre autres règles.* Elles ne jugent pas les voies une à une. Tout ce qui sert s’élargit, sans compter, et la règle n’intervient que lorsque la largeur totale dépasse une limite. Cette limite est le plafond, ou moins : le système la baisse (de 4 % par tour au plus) tant que la dernière unité de largeur rapporte en moyenne moins qu’elle ne coûte, et la remonte dans le cas contraire. Quand la limite est dépassée, la moitié du dépassement est reprise à chaque réglage :

- *érosion proportionnelle* : toutes les voies perdent la même fraction de leur largeur ;
- *priorité à l’usage* : chaque voie cède en proportion de sa largeur, divisée par `1 + passages par tour + 2 × protection` : celles qui servent sont épargnées ;
- *la même largeur pour toutes* : les plus larges sont rabotées vers un niveau commun ;
- *élagage dur* : des voies entières sont supprimées, les moins utilisées d’abord, jusqu’à repasser sous la limite.

Avec ces quatre règles, il n’y a pas de fermeture par examen du détour.

**R6 — Activité libre.** Trois formes.

*Tâtonner.* Quand un trajet déjà rencontré a dû emprunter au moins deux liaisons, une fois sur deux le système cherche mieux. Entre deux domaines : il réexamine d’abord ce qu’il a en réserve, c’est-à-dire les liaisons connues entre ces deux domaines qui n’ont pas de vraie route, puis les idées qui touchent les deux domaines ; à défaut, il essaie la liaison directe entre les deux bouts ; si elle a déjà été essayée, une liaison qui garde l’un des deux bouts, vers une autre notion du domaine d’en face ou, une fois sur deux, vers une idée qui y mène déjà par une route. Dans un domaine, la liaison directe est connue : il refait seulement le calcul de la projection.

*Explorer.* À 2 % des pas, il essaie une liaison entre deux notions quelconques de domaines différents, idées comprises.

*Divaguer.* À 8 % des pas, il part d’une des cent dernières notions traversées par une demande, et suit ses routes : à chaque notion, il prend une route au hasard, d’autant plus volontiers qu’elle est large, sans revenir sur ses pas. La marche compte au moins deux routes, trois en moyenne, et coûte l’effort de ses traversées. À l’arrivée, il se demande si le départ et l’arrivée iraient ensemble : si la liaison est connue mais sans vraie route, il refait le calcul de la projection ; s’il ne l’a jamais essayée, il l’essaie.

Une liaison essayée et impossible n’est jamais réessayée.

*Créer.* Quand l’exploration ou la divagation rapproche deux notions que rien ne peut relier directement, le rapprochement donne naissance, trois fois sur dix, à une notion nouvelle. Elle coûte 0,6 d’effort.

- Elle naît des notions que l’activité vient de réunir : les deux notions d’un essai au hasard ; toutes celles qu’une marche a traversées. Elle peut être reliée à chacune d’elles.
- Elle fait le pont entre les deux notions rapprochées, en deux travées.
- Elle est une notion à part entière : les demandes passent par elle, les marches aussi, et elle peut entrer dans une idée nouvelle. D’autres notions peuvent s’y relier : quand on l’essaie, la liaison est possible trois fois sur dix (contre une fois sur cent entre deux notions ordinaires de domaines différents). C’est un choix de ma part : une idée est plus facile à rattacher qu’une notion brute.
- Elle ne coûte rien tant qu’elle n’a pas de route. Une idée restée 42 tours sans aucune route est oubliée (5 tours sans la réserve). Il y a de la place pour une idée pour deux notions du monde ; au-delà, les plus anciennes idées sans route s’effacent.

En option, le tâtonnement peut créer lui aussi : buter sur un trajet qui revient, dont la liaison directe est impossible, fait alors naître une notion qui réunit toutes les notions de la demande. Cette option est fermée au départ.

**R5 — Projection et chantier.** Une liaison trouvée ou réexaminée est évaluée :

```
V = B − C − R
B : effort économisé sur les trajets rencontrés au moins deux fois et sur les besoins annoncés, sur 21 tours
C : coût du chantier (0,5 par unité de largeur construite)
R : ce que la voie coûtera à garder sur 21 tours : sa largeur et son forfait
```

Le coût actuel de chaque trajet est celui du réseau tel qu’il sera, chantiers en cours compris. Si `V` dépasse de 25 % la somme `C + R`, un chantier s’ouvre et la voie se construit à raison de 0,57 de largeur par tour, sans attendre le trafic.

Une idée est jugée comme un pont : ses deux travées ensemble, avec deux chantiers, deux largeurs à payer et deux forfaits. L’une sans l’autre ne mène nulle part. Un pont par une idée coûte donc deux fois plus qu’une liaison directe, pour un trajet un peu plus long.

**R5 — Anticipation.** À chaque indice, le système tâtonne entre les deux notions désignées (trois essais au plus) et évalue ce qu’il trouve, en comptant le besoin annoncé parmi ses trajets. Il apprend la fiabilité de ses indices : la part des paires annoncées qui se sont réellement présentées dans les vingt tours qui suivent.

**R8 — Réserve.** Une liaison trouvée mais non construite reste connue, comme une route fermée, comme une idée dont le pont ne valait pas son entretien. Sans réserve, tout cela est oublié : il faut le retrouver, ou le recréer. Se souvenir ne coûte rien dans la maquette.

**Non simulé.** La consolidation (R3), l’arbre des idées (R7), le méta-apprentissage (R9) hormis l’apprentissage de la fiabilité des indices.

## 4. Protocole

<!-- AUTO:PROTOCOLE -->
Tous les mondes ont 480 notions en 40 domaines, sauf dans le tableau des tailles. Tableau des variantes : 8 mondes. Autres tableaux : 6 mondes. 150 tours par monde, tous comptés. Monde de départ : 1 pont par domaine au départ, une liaison directe possible pour 1 % des paires de notions de domaines différents, 4 notions par demande en moyenne (réglage), le foyer prend 40 % des demandes. Système de départ : il divague à 8 % des pas, explore au hasard à 2 %, tâtonne une fois sur deux quand un trajet qui revient fait un détour, et un rapprochement impossible donne naissance à une notion 30 % du temps ; une unité de largeur coûte 0,133 d’effort par tour, chaque route un forfait de 0,133, et la largeur totale est plafonnée à 6 par notion. Dans un même monde, toutes les variantes vivent exactement la même suite de demandes et d’indices. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type. Dans chaque tableau, la ligne en gras est le réglage de départ.
<!-- /AUTO:PROTOCOLE -->

La dépense par pas additionne quatre postes : l’effort des demandes, l’activité libre (essais, marches, notions créées), les chantiers (construction et projections) et l’entretien. Moins, c’est mieux.

**Deux façons de compter l’activité libre.** Les tableaux donnent les deux.

- *Comme une dépense en plus.* On suppose qu’un système qui ne divague pas économise cet effort. C’est la lecture la plus sévère.
- *Comme une part d’activité qui existe de toute façon.* On suppose que le système est toujours actif, et que la question est seulement l’usage qu’il fait de sa part libre. On compare alors les dépenses sans le poste « activité libre ».

**Lire un écart.** `+5 %` : la variante dépense 5 % de plus que le modèle complet, donc le mécanisme retiré rapportait. `−5 %` : elle dépense moins, donc il coûtait plus qu’il ne rapportait. Un écart plus petit que deux fois son erreur type n’est pas un résultat.

Les variantes :

| Variante | Ce qui change |
|---|---|
| Modèle complet | Rien |
| Sans création de notions | Un rapprochement impossible ne donne plus naissance à rien |
| Avec création aussi en tâtonnant | Le tâtonnement peut former une notion qui réunit la demande |
| Sans divagation | Plus de marches libres |
| Sans exploration au hasard | Plus d’essais entre deux notions quelconques |
| Sans tâtonnement | Plus de recherche quand un trajet fait un détour |
| Sans aucune activité libre | Ni tâtonnement, ni exploration, ni divagation, ni anticipation, donc aucune création : tout va aux demandes |
| Sans anticipation | Les indices ne sont plus pris en compte |
| Sans réserve | Les liaisons trouvées mais non construites, les routes fermées et les idées sans route sont oubliées |
| Sans projection ni chantiers | Plus d’évaluation ni de construction avant l’usage ; la réserve et l’anticipation tombent avec |
| Sans fermeture de routes | Une route ne disparaît qu’en s’amincissant |
| Entretien : quatre autres règles | Érosion proportionnelle, priorité à l’usage, même largeur pour toutes, élagage dur |
| Réseau figé | Plus rien, pas même la plasticité : il garde et paie son réseau de départ |

## 5. Résultats

### 5.1 Retirer un mécanisme à la fois

<!-- AUTO:VARIANTES -->
| Variante | Dépense par pas | dont tâches | dont activité libre | dont chantiers | dont entretien | Routes | Écart au modèle complet | Le même, sans compter l’activité libre | Mondes où elle fait moins bien |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Modèle complet** | 2,915 | 1,905 | 0,099 | 0,011 | 0,899 | 612 | référence | référence | — |
| Sans création de notions | 2,966 | 2,004 | 0,088 | 0,009 | 0,865 | 576 | +1,7 % ± 0,3 | +2,2 % ± 0,3 | 8 sur 8 |
| Avec création aussi en tâtonnant | 2,928 | 1,878 | 0,109 | 0,013 | 0,928 | 649 | +0,5 % ± 0,3 | +0,1 % ± 0,3 | 6 sur 8 |
| Sans divagation | 2,868 | 1,924 | 0,033 | 0,010 | 0,900 | 611 | −1,6 % ± 0,2 | +0,7 % ± 0,2 | 0 sur 8 |
| Sans exploration au hasard | 2,959 | 1,990 | 0,088 | 0,010 | 0,870 | 581 | +1,5 % ± 0,4 | +1,9 % ± 0,4 | 7 sur 8 |
| Sans tâtonnement | 2,957 | 2,016 | 0,079 | 0,004 | 0,858 | 574 | +1,4 % ± 0,3 | +2,2 % ± 0,3 | 7 sur 8 |
| Sans aucune activité libre | 3,347 | 2,560 | 0,000 | 0,000 | 0,787 | 516 | +14,8 % ± 0,7 | +18,9 % ± 0,7 | 8 sur 8 |
| Sans anticipation | 2,944 | 1,950 | 0,093 | 0,011 | 0,890 | 603 | +1,0 % ± 0,2 | +1,3 % ± 0,2 | 8 sur 8 |
| Sans réserve | 2,930 | 1,906 | 0,109 | 0,011 | 0,905 | 629 | +0,5 % ± 0,2 | +0,2 % ± 0,1 | 7 sur 8 |
| Sans projection ni chantiers | 3,054 | 2,080 | 0,109 | 0,000 | 0,864 | 635 | +4,8 % ± 0,5 | +4,6 % ± 0,5 | 8 sur 8 |
| Sans fermeture de routes | 2,951 | 1,837 | 0,119 | 0,009 | 0,985 | 746 | +1,2 % ± 0,1 | +0,6 % ± 0,1 | 8 sur 8 |
| Entretien : érosion proportionnelle | 3,310 | 1,787 | 0,132 | 0,013 | 1,378 | 1170 | +13,6 % ± 0,3 | +12,9 % ± 0,3 | 8 sur 8 |
| Entretien : priorité à l’usage | 3,103 | 1,841 | 0,152 | 0,012 | 1,099 | 974 | +6,4 % ± 0,2 | +4,8 % ± 0,2 | 8 sur 8 |
| Entretien : la même largeur pour toutes | 3,457 | 1,922 | 0,131 | 0,019 | 1,384 | 1186 | +18,6 % ± 0,5 | +18,1 % ± 0,5 | 8 sur 8 |
| Entretien : élagage dur | 2,959 | 1,854 | 0,099 | 0,011 | 0,994 | 637 | +1,5 % ± 0,2 | +1,5 % ± 0,2 | 8 sur 8 |
| Réseau figé | 5,119 | 4,314 | 0,000 | 0,000 | 0,805 | 919 | +75,6 % ± 1,0 | +81,8 % ± 1,1 | 8 sur 8 |
<!-- /AUTO:VARIANTES -->

<!-- AUTO:DETAIL -->
Dans le modèle complet, un monde de 480 notions compte 383 pas par tour. Une demande réunit 3,9 notions en moyenne, soit 2,9 trajets. Par pas, le système dépense 1,905 sur les tâches, 0,099 en activité libre (0,025 à tâtonner, 0,007 à explorer au hasard, 0,067 à divaguer ; la création de notions compte pour 0,007 dans ces trois postes), 0,011 en chantiers et projections, et 0,899 en entretien (0,686 pour la largeur, 0,212 de forfaits). L’activité libre fait 3,4 % de la dépense, l’entretien 31 %. Il garde en moyenne 1977 de largeur (4,1 par notion) sur 612 routes, fait 4619 marches libres et 9079 essais, ouvre 291 chantiers (15 sur un indice, 32 sur une liaison ou une idée en réserve) et ferme 992 routes. Pendant ce temps, 345 besoins naissent.
<!-- /AUTO:DETAIL -->

**L’activité libre, en bloc et en détail.** Sans aucune activité libre, la dépense monte de 14,8 % ; de 18,9 % si l’on ne compte pas ce que l’activité libre coûte. Pourtant, retirées une à une, ses formes pèsent peu : +1,4 % sans tâtonnement, +1,5 % sans exploration au hasard, −1,6 % sans divagation. La somme est loin du compte. Les formes se remplacent donc en grande partie : tant qu’il en reste une pour trouver des liaisons, le réseau se construit ; quand il n’en reste aucune, le système garde son réseau de départ, où il n’y a qu’un chemin entre deux domaines.

**La divagation.** Elle coûte 0,067 par pas, soit 2,3 % de la dépense, et fait gagner 0,7 % sur le reste. Le solde est négatif : −1,6 %.

**La création.** Sans elle, +1,7 %, dans les huit mondes. Laisser aussi le tâtonnement créer des notions n’apporte rien : il en naît davantage, la dépense ne baisse pas (+0,5 % ± 0,3, et +0,1 % ± 0,3 sans compter l’activité libre).

**Le reste.** Construire avant le trafic reste le mécanisme le plus rentable après l’activité libre : +4,8 % sans projection ni chantiers. La fermeture de routes vaut 1,2 %, l’anticipation 1,0 %, la réserve 0,5 %. Un réseau figé, sans plasticité, dépense 75,6 % de plus.

**Les règles d’entretien** sont reprises en section 5.6.

### 5.2 Les notions créées

<!-- AUTO:IDEES -->
Dans le modèle complet, 661 notions nouvelles naissent par monde en 150 tours : 361 en divaguant, 300 en explorant au hasard. 3,3 reçoivent au moins une route (3,3 nées de l’exploration, 0,0 de la divagation). En moyenne, 182 idées sont en mémoire, dont 11,3 reliées au réseau ; 340 fois, une notion de plus s’est révélée pouvoir s’y relier. 18,4 % des demandes passent par une notion créée.
<!-- /AUTO:IDEES -->

Ce que chaque forme d’activité libre coûte, ce qu’elle trouve, et ce qu’il en reste une fois la projection passée :

<!-- AUTO:FORMES -->
| Forme d’activité libre | Dépense par pas | Essais par monde | Liaisons trouvées | Chantiers ouverts à cette occasion | Idées nées | Idées qui ont reçu une route |
|---|---:|---:|---:|---:|---:|---:|
| Tâtonner | 0,025 | 7089 | 210 | 221 | 0 | 0,0 |
| Explorer au hasard | 0,007 | 1167 | 172 | 6 | 300 | 3,3 |
| Divaguer | 0,067 | 823 | 38 | 16 | 361 | 0,0 |
<!-- /AUTO:FORMES -->

**Beaucoup d’idées, très peu de routes.** Sur 661 idées, 3,3 reçoivent une route. Les autres restent en réserve, sans rien coûter, puis sont oubliées. La raison est dans la projection : un pont par une idée demande deux routes, donc deux largeurs et deux forfaits à payer, pour un trajet de deux travées. Il ne vaut son entretien que s’il remplace un long détour, ou s’il sert à beaucoup de trajets.

**Les idées utiles viennent de l’exploration au hasard, pas de la divagation.** La divagation fait naître plus d’idées (361 contre 300), et aucune ne reçoit de route. Explication probable, que je n’ai pas isolée : une marche suit les routes et s’arrête à deux ou trois étapes de son départ ; elle réunit donc des notions du même domaine ou de domaines voisins, déjà bien reliées. L’exploration au hasard rapproche des notions de domaines éloignés, là où un pont remplace un long détour. Un essai avec des marches plus longues (6 puis 10 routes), mené dans un monde sans liaison directe et non repris dans les tableaux, n’a pas changé ce constat.

**Les idées gardées deviennent des carrefours.** Une fois qu’une idée a ses deux premières routes, d’autres notions s’y relient : en tâtonnant (une demande pénible cherche à se raccrocher à une idée qui mène déjà au domaine d’en face) et en explorant. Cela arrive 340 fois par monde. Dans le premier monde que montre la page (graine 1), l’idée la plus ancienne a ainsi, au quarantième tour, 14 routes vers 12 domaines, et voit passer 24 demandes par tour. C’est ce qui explique qu’une poignée d’idées porte 18 % des demandes.

**Ce que la création ne fait pas ici.** Une idée ne raccourcit que des trajets. Elle ne dispense pas de parcourir les notions qu’elle réunit, et elle n’ouvre aucune question nouvelle (section 7).

### 5.3 Selon le monde

Le même système, placé dans dix-huit mondes : un, deux ou trois ponts de départ par domaine ; une liaison directe possible pour aucune paire de notions, ou pour 0,5 %, 1 %, 2 %, 5 % ou 10 % d’entre elles. Dans chaque monde, la référence est le modèle complet.

<!-- AUTO:MONDES -->
| Ponts de départ par domaine | Liaisons directes possibles | Dépense du modèle complet | Idées qui ont reçu une route | Demandes passant par une idée | Sans création | Sans aucune activité libre | Le même, sans compter l’activité libre |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0 % | 2,945 | 5,3 | 23,8 % | +16,5 % ± 0,8 | +14,6 % ± 0,8 | +18,6 % ± 0,8 |
| 1 | 0,5 % | 2,939 | 4,0 | 19,7 % | +2,9 % ± 0,5 | +14,8 % ± 0,6 | +18,8 % ± 0,6 |
| **1** | **1 %** | 2,940 | 3,2 | 17,9 % | +1,6 % ± 0,3 | +14,8 % ± 0,9 | +18,9 % ± 0,9 |
| 1 | 2 % | 2,941 | 2,7 | 10,9 % | +0,4 % ± 0,4 | +14,8 % ± 0,8 | +18,8 % ± 0,8 |
| 1 | 5 % | 2,924 | 1,3 | 2,3 % | −0,3 % ± 0,2 | +15,4 % ± 1,0 | +19,7 % ± 1,0 |
| 1 | 10 % | 2,906 | 0,3 | 0,3 % | −0,3 % ± 0,1 | +16,1 % ± 0,9 | +20,7 % ± 0,9 |
| 2 | 0 % | 2,913 | 4,5 | 20,3 % | +6,6 % ± 0,3 | +4,3 % ± 0,3 | +7,9 % ± 0,3 |
| 2 | 0,5 % | 2,900 | 3,5 | 17,2 % | +1,8 % ± 0,4 | +4,7 % ± 0,4 | +8,4 % ± 0,4 |
| 2 | 1 % | 2,904 | 2,5 | 12,7 % | +0,8 % ± 0,3 | +4,6 % ± 0,4 | +8,3 % ± 0,5 |
| 2 | 2 % | 2,903 | 1,7 | 2,8 % | −0,2 % ± 0,2 | +4,6 % ± 0,5 | +8,3 % ± 0,5 |
| 2 | 5 % | 2,878 | 0,7 | 0,0 % | −0,5 % ± 0,1 | +5,5 % ± 0,4 | +9,5 % ± 0,5 |
| 2 | 10 % | 2,866 | 0,3 | 0,1 % | −0,5 % ± 0,1 | +6,0 % ± 0,5 | +10,2 % ± 0,5 |
| 3 | 0 % | 2,899 | 1,5 | 3,0 % | −0,1 % ± 0,1 | −2,5 % ± 0,2 | +0,8 % ± 0,2 |
| 3 | 0,5 % | 2,896 | 1,7 | 0,9 % | −0,4 % ± 0,1 | −2,4 % ± 0,1 | +0,9 % ± 0,2 |
| 3 | 1 % | 2,889 | 1,3 | 2,0 % | −0,3 % ± 0,1 | −2,2 % ± 0,2 | +1,3 % ± 0,2 |
| 3 | 2 % | 2,884 | 0,7 | 0,1 % | −0,3 % ± 0,1 | −2,0 % ± 0,2 | +1,5 % ± 0,3 |
| 3 | 5 % | 2,872 | 0,7 | 0,0 % | −0,5 % ± 0,1 | −1,6 % ± 0,3 | +2,1 % ± 0,3 |
| 3 | 10 % | 2,871 | 0,2 | 0,0 % | −0,3 % ± 0,1 | −1,6 % ± 0,2 | +2,3 % ± 0,2 |
<!-- /AUTO:MONDES -->

**Le réseau de départ décide de ce que vaut l’activité libre.** Avec un pont par domaine, s’en priver coûte de 14,6 à 16,1 %. Avec deux ponts, de 4,3 à 6,0 %. Avec trois ponts, c’est l’inverse : l’activité libre coûte plus qu’elle ne rapporte, et s’en priver fait économiser de 1,6 à 2,5 %. Elle trouve encore de quoi gagner de 0,8 à 2,3 % sur le reste, mais pas de quoi se payer. Dans un monde déjà bien relié, il reste peu à chercher.

**La part de liaisons directes possibles décide de ce que vaut la création.** Avec un pont par domaine : sans création, +16,5 % si aucune liaison directe n’est possible, +2,9 % si elle l’est pour 0,5 % des paires, +1,6 % pour 1 %. À 2 %, l’écart n’est plus mesurable (+0,4 % ± 0,4). À partir de 5 %, la création ne fait plus que coûter (−0,3 %). Avec deux ponts, même profil, moins marqué. Avec trois ponts, la création ne rapporte jamais.

**Créer une notion et trouver une liaison directe sont deux moyens du même but.** Là où une liaison directe se trouve, le système la préfère : elle coûte moitié moins à garder. Les idées restent alors en réserve. Là où aucune liaison directe n’existe, les idées sont le seul moyen de raccourcir un trajet, et près d’une demande sur quatre passe par l’une d’elles.

**Le monde de départ est un choix.** J’ai retenu un pont par domaine et 1 % de liaisons directes, en gras dans le tableau : un monde où presque tout reste à construire, et où relier directement deux notions de domaines différents est rare. Ce choix est défendable, pas démontré. Le tableau donne les dix-sept autres cas pour qu’on puisse en juger.

### 5.4 La dose de chaque forme d’activité libre

Dans le monde de départ. La référence est le réglage de départ.

<!-- AUTO:DOSEDIV -->
| Part des pas passés à divaguer | Dépense par pas | dont tâches | dont activité libre | Écart au réglage de départ | Le même, sans compter l’activité libre | Demandes passant par une idée |
|---:|---:|---:|---:|---:|---:|---:|
| 0 % | 2,893 | 1,947 | 0,033 | −1,6 % ± 0,2 | +0,7 % ± 0,2 | 16,2 % |
| 2 % | 2,885 | 1,923 | 0,049 | −1,8 % ± 0,3 | −0,1 % ± 0,3 | 18,4 % |
| **8 %** | 2,940 | 1,928 | 0,100 | référence | référence | 17,9 % |
| 16 % | 2,994 | 1,918 | 0,164 | +1,9 % ± 0,4 | −0,3 % ± 0,3 | 18,9 % |
| 32 % | 3,138 | 1,923 | 0,299 | +6,7 % ± 0,2 | −0,0 % ± 0,3 | 17,9 % |
<!-- /AUTO:DOSEDIV -->

<!-- AUTO:DOSEEXP -->
| Part des pas avec un essai au hasard | Dépense par pas | dont tâches | dont activité libre | Écart au réglage de départ | Le même, sans compter l’activité libre | Demandes passant par une idée |
|---:|---:|---:|---:|---:|---:|---:|
| 0 % | 2,973 | 1,997 | 0,089 | +1,1 % ± 0,4 | +1,5 % ± 0,5 | 9,0 % |
| 1 % | 2,931 | 1,930 | 0,095 | −0,3 % ± 0,2 | −0,2 % ± 0,2 | 18,0 % |
| **2 %** | 2,940 | 1,928 | 0,100 | référence | référence | 17,9 % |
| 4 % | 2,956 | 1,930 | 0,108 | +0,6 % ± 0,4 | +0,3 % ± 0,4 | 17,0 % |
| 8 % | 2,989 | 1,931 | 0,125 | +1,7 % ± 0,3 | +0,8 % ± 0,3 | 17,4 % |
| 16 % | 3,018 | 1,921 | 0,151 | +2,7 % ± 0,3 | +0,9 % ± 0,3 | 17,3 % |
<!-- /AUTO:DOSEEXP -->

<!-- AUTO:DOSETAT -->
| Chance de tâtonner sur un détour | Dépense par pas | dont tâches | dont activité libre | Écart au réglage de départ | Le même, sans compter l’activité libre | Demandes passant par une idée |
|---:|---:|---:|---:|---:|---:|---:|
| 0 % | 2,978 | 2,035 | 0,079 | +1,3 % ± 0,4 | +2,1 % ± 0,4 | 15,8 % |
| 25 % | 2,948 | 1,942 | 0,095 | +0,3 % ± 0,3 | +0,5 % ± 0,3 | 16,6 % |
| **50 %** | 2,940 | 1,928 | 0,100 | référence | référence | 17,9 % |
| 100 % | 2,945 | 1,927 | 0,102 | +0,2 % ± 0,2 | +0,1 % ± 0,2 | 16,2 % |
<!-- /AUTO:DOSETAT -->

<!-- AUTO:DOSECREA -->
| Chance qu’un rapprochement impossible crée une notion | Dépense par pas | dont tâches | dont activité libre | Écart au réglage de départ | Le même, sans compter l’activité libre | Demandes passant par une idée |
|---:|---:|---:|---:|---:|---:|---:|
| 0 % | 2,986 | 2,021 | 0,088 | +1,6 % ± 0,3 | +2,0 % ± 0,3 | 0,0 % |
| 10 % | 2,925 | 1,931 | 0,094 | −0,5 % ± 0,3 | −0,3 % ± 0,3 | 17,2 % |
| **30 %** | 2,940 | 1,928 | 0,100 | référence | référence | 17,9 % |
| 60 % | 2,951 | 1,929 | 0,106 | +0,4 % ± 0,3 | +0,2 % ± 0,3 | 16,9 % |
| 100 % | 2,944 | 1,916 | 0,113 | +0,1 % ± 0,2 | −0,3 % ± 0,2 | 19,6 % |
<!-- /AUTO:DOSECREA -->

**Divaguer.** Plus le système divague, plus il dépense : +1,9 % à 16 % des pas, +6,7 % à 32 %. Sans compter ce que la divagation coûte, les écarts sont nuls à leur erreur près dès 2 % des pas : au-delà, divaguer davantage ne trouve rien de plus.

**Explorer au hasard.** Il en faut, et il en faut peu. Sans exploration, +1,1 % ; à 1 % des pas, la dépense est la même qu’à 2 % ; au-delà, chaque essai de plus coûte plus qu’il ne rapporte (+1,7 % à 8 %, +2,7 % à 16 %).

**Tâtonner.** Sans tâtonnement, +1,3 %. Entre une chance sur quatre et toujours, pas de différence mesurable.

**Créer.** Sans création, +1,6 %. Une chance sur dix suffit (−0,5 % ± 0,3 par rapport au réglage de départ, à la limite du mesurable) ; créer à chaque rapprochement manqué n’apporte rien de plus.

Dans les quatre cas, le résultat a la même forme : un peu d’activité libre rapporte, beaucoup ne rapporte pas davantage et coûte.

### 5.5 Ce que coûte une liaison : le prix de la largeur, le forfait, le plafond

Avec la règle « au juste prix ». Le prix de la largeur :

<!-- AUTO:PRIX -->
| Prix de la largeur, par tour | Largeur gardée | par notion | Routes | Dépense par pas | dont tâches | dont entretien |
|---:|---:|---:|---:|---:|---:|---:|
| 0,000 | 2731 | 5,7 | 896 | 2,107 | 1,658 | 0,311 |
| 0,033 | 2543 | 5,3 | 731 | 2,302 | 1,707 | 0,475 |
| 0,067 | 2262 | 4,7 | 664 | 2,537 | 1,798 | 0,623 |
| **0,133** | 1981 | 4,1 | 612 | 2,940 | 1,928 | 0,900 |
| 0,266 | 1654 | 3,4 | 578 | 3,625 | 2,166 | 1,349 |
| 0,399 | 1452 | 3,0 | 571 | 4,235 | 2,412 | 1,711 |
<!-- /AUTO:PRIX -->

Le forfait par route :

<!-- AUTO:FORFAIT -->
| Forfait par route, par tour | Routes | Largeur gardée | Routes fermées par décision | Dépense par pas | dont tâches | dont entretien |
|---:|---:|---:|---:|---:|---:|---:|
| 0,000 | 641 | 2039 | 1047 | 2,693 | 1,869 | 0,708 |
| 0,067 | 627 | 2012 | 1028 | 2,815 | 1,895 | 0,807 |
| **0,133** | 612 | 1981 | 983 | 2,940 | 1,928 | 0,900 |
| 0,266 | 595 | 1947 | 945 | 3,180 | 1,982 | 1,090 |
| 0,399 | 588 | 1930 | 940 | 3,417 | 2,028 | 1,283 |
<!-- /AUTO:FORFAIT -->

Le plafond, aux prix de départ puis avec un entretien gratuit :

<!-- AUTO:PLAFOND -->
| Plafond, par notion | Largeur gardée aux prix de départ | Dépense | Écart | Largeur gardée si l’entretien est gratuit | Dépense | Écart |
|---:|---:|---:|---:|---:|---:|---:|
| **6** | 4,1 par notion | 2,940 | référence | 5,9 par notion | 2,003 | référence |
| 4 | 3,9 par notion | 2,954 | +0,5 % ± 0,2 | 4,0 par notion | 2,327 | +16,2 % ± 0,6 |
| 3 | 3,0 par notion | 3,106 | +5,7 % ± 0,4 | 3,0 par notion | 2,729 | +36,2 % ± 0,5 |
| 2 | 2,0 par notion | 3,531 | +20,1 % ± 0,6 | 2,0 par notion | 3,367 | +68,1 % ± 1,1 |
<!-- /AUTO:PLAFOND -->

**Le prix de la largeur règle la largeur.** De zéro à trois fois le prix de départ, le système garde de 5,7 à 3,0 de largeur par notion, et de 896 à 571 routes. Les demandes coûtent alors plus cher (de 1,66 à 2,41 par pas), parce que les routes sont plus étroites. Personne ne fixe la taille du réseau : elle découle du prix.

**Le forfait règle peu la carte, beaucoup la facture.** De zéro à trois fois le forfait de départ, le nombre de routes ne baisse que de 641 à 588 : la règle ferme déjà d’elle-même les routes qui ne servent pas. Mais l’entretien passe de 0,71 à 1,28 par pas.

**Le plafond est une limite de capacité.** Aux prix de départ, le système garde 4,1 de largeur par notion : un plafond de 6 ne joue pas, un plafond de 4 presque pas (+0,5 %). En dessous, le système manque de largeur : +5,7 % à 3, +20,1 % à 2. Si l’entretien était gratuit, le plafond serait la seule limite, et chaque unité de largeur retirée coûterait cher : +16 % à 4, +36 % à 3, +68 % à 2.

### 5.6 Les cinq règles d’entretien

Aux prix de départ, sous trois plafonds. À chaque plafond, la référence est la règle « au juste prix ».

<!-- AUTO:REGLES -->
| Règle d’entretien | Plafond 6 : dépense | routes | largeur par notion | écart à la règle « au juste prix » | Plafond 4 : dépense | routes | largeur par notion | écart à la règle « au juste prix » | Plafond 3 : dépense | routes | largeur par notion | écart à la règle « au juste prix » |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Au juste prix** | 2,940 | 612 | 4,1 | référence | 2,954 | 616 | 3,9 | référence | 3,106 | 599 | 3,0 | référence |
| Érosion proportionnelle | 3,331 | 1163 | 5,8 | +13,3 % ± 0,3 | 3,222 | 993 | 4,0 | +9,1 % ± 0,3 | 3,212 | 775 | 3,0 | +3,4 % ± 0,4 |
| Priorité à l’usage | 3,127 | 977 | 4,6 | +6,4 % ± 0,1 | 3,058 | 790 | 4,0 | +3,5 % ± 0,3 | 3,099 | 622 | 3,0 | −0,2 % ± 0,2 |
| La même largeur pour toutes | 3,471 | 1173 | 5,8 | +18,1 % ± 0,4 | 4,008 | 1196 | 4,0 | +35,7 % ± 0,5 | 4,573 | 1284 | 3,0 | +47,2 % ± 0,9 |
| Élagage dur | 2,984 | 639 | 4,6 | +1,5 % ± 0,1 | 3,309 | 555 | 4,0 | +12,0 % ± 0,9 | 4,330 | 473 | 3,0 | +39,4 % ± 1,4 |
<!-- /AUTO:REGLES -->

**Sous le plafond de départ, que le système n’atteint pas avec la règle « au juste prix ».** Les quatre autres règles laissent le réseau grossir, puis reprennent de la largeur sans regarder ce que chaque route rapporte. L’érosion proportionnelle et la même largeur pour toutes gardent près de deux fois plus de routes (1 163 et 1 173 contre 612) et paient l’entretien de toutes : +13,3 % et +18,1 %. La priorité à l’usage fait mieux (+6,4 %). L’élagage dur est le plus proche (+1,5 %) : il garde à peu près autant de routes (639), un peu plus larges que nécessaire (4,6 de largeur par notion contre 4,1), et paie cette largeur.

**Sous un plafond serré, le classement change.** À 3 de largeur par notion, la priorité à l’usage rejoint la règle « au juste prix » (−0,2 % ± 0,2) : quand il faut choisir, épargner ce qui sert revient à peu près au même que juger chaque route. L’érosion proportionnelle s’en approche (+3,4 %). L’élagage dur, lui, devient très coûteux : +12,0 % à 4, +39,4 % à 3. Il supprime des routes entières dont le système a encore besoin : à 3, il ne garde que 473 routes contre 599, et l’effort des demandes passe de 2,24 à 3,46 par pas. La même largeur pour toutes est la pire dans tous les cas : +35,7 % à 4, +47,2 % à 3. Elle rabote les grandes routes, celles qui portent le trafic : l’effort des demandes monte à 3,33.

Deux politiques sont donc à écarter : donner la même largeur à toutes les routes, et supprimer d’un coup les moins utilisées quand la place manque.

### 5.7 Le nombre de notions par demande

<!-- AUTO:AMPLEUR -->
| Réglage | Notions par demande, mesuré | Trajets par demande | Dépense par pas | dont tâches | dont entretien | Largeur gardée | Demandes passant par une idée | Sans création | Sans aucune activité libre |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 2 | 2,0 | 1,0 | 1,742 | 0,951 | 0,677 | 1378 | 18,3 % | +4,5 % ± 0,6 | +19,5 % ± 0,7 |
| 3 | 3,0 | 2,0 | 2,421 | 1,488 | 0,824 | 1775 | 18,5 % | +2,7 % ± 0,5 | +17,5 % ± 1,0 |
| **4** | 3,9 | 2,9 | 2,940 | 1,928 | 0,900 | 1981 | 17,9 % | +1,6 % ± 0,3 | +14,8 % ± 0,9 |
| 6 | 4,9 | 3,9 | 3,457 | 2,391 | 0,954 | 2123 | 19,3 % | +1,8 % ± 0,1 | +13,6 % ± 0,7 |
<!-- /AUTO:AMPLEUR -->

Plus une demande réunit de notions, plus elle fait de trajets, et plus le réseau porte de trafic : le système garde alors plus de largeur (de 1 378 à 2 123) et dépense davantage. La part des demandes qui passent par une idée ne change pas (18 à 19 %). Ce que l’activité libre et la création rapportent baisse un peu en proportion (de +19,5 à +13,6 %, et de +4,5 à +1,8 %) : les trajets ajoutés se font surtout à l’intérieur d’un domaine, où il y a moins à gagner.

### 5.8 La taille du monde

<!-- AUTO:TAILLE -->
| Notions | Pas par tour | Dépense par pas | dont tâches | dont entretien | Routes par notion | Demandes passant par une idée | Sans création | Sans aucune activité libre | Sans projection ni chantiers |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 96 | 77 | 2,745 | 1,765 | 0,884 | 1,21 | 4,8 % | −0,5 % ± 0,3 | +1,5 % ± 0,5 | +4,3 % ± 0,2 |
| 240 | 191 | 2,852 | 1,868 | 0,880 | 1,23 | 8,5 % | +0,5 % ± 0,3 | +3,3 % ± 0,4 | +3,5 % ± 0,4 |
| **480** | 383 | 2,940 | 1,928 | 0,900 | 1,27 | 17,9 % | +1,6 % ± 0,3 | +14,8 % ± 0,9 | +4,8 % ± 0,6 |
| 960 | 766 | 2,909 | 1,896 | 0,900 | 1,29 | 22,9 % | +4,3 % ± 0,2 | +28,5 % ± 1,3 | +5,5 % ± 0,4 |
<!-- /AUTO:TAILLE -->

La taille change tout. Dans un monde de 96 notions, l’activité libre rapporte à peine (+1,5 %) et la création rien (−0,5 % ± 0,3). À 960 notions, s’en priver coûte 28,5 % et 4,3 %, et près d’une demande sur quatre passe par une idée. Plus le monde est vaste, plus les détours du réseau de départ sont longs, et plus un raccourci rapporte. La projection, elle, vaut à peu près la même chose à toutes les tailles (de 3,5 à 5,5 %). Les trois plus petits mondes sont mesurés sur 6 tirages, le plus grand sur 3.

### 5.9 Le foyer

<!-- AUTO:FOYER -->
| Part du foyer dans les demandes | Dépense par pas | Effort d’une demande du foyer | Routes | Sans aucune activité libre |
|---:|---:|---:|---:|---:|
| 0 % | 2,826 | — | 583 | +12,1 % ± 0,8 |
| 20 % | 2,877 | 1,92 | 595 | +13,6 % ± 0,9 |
| **40 %** | 2,940 | 1,90 | 612 | +14,8 % ± 0,9 |
| 60 % | 2,997 | 1,92 | 622 | +16,6 % ± 0,9 |
| 80 % | 3,096 | 2,00 | 642 | +19,3 % ± 1,0 |
<!-- /AUTO:FOYER -->

Quand le foyer prend une plus grande part des demandes, la dépense monte un peu (de 2,83 à 3,10) : le trafic se déplace avec lui, et le réseau doit suivre. L’activité libre rapporte alors davantage : s’en priver coûte 12,1 % sans foyer, 19,3 % quand il prend 80 % des demandes.

### 5.10 Ce que le premier monde avait montré

L’étude archivée (`archives/petit-monde/MAQUETTE.md`) portait sur 24 notions, des demandes de deux notions et un contexte qui basculait à heure fixe. Deux de ses résultats ne dépendent pas de ces simplifications et se retrouvent ici : la taille du réseau découle des prix (section 5.5), et juger chaque route sur ce qu’elle rapporte fait mieux que les quatre autres règles (section 5.6). Ses chiffres, eux, ne valent que pour ce petit monde.

## 6. Ce que la maquette a changé dans le modèle

Programmer les règles a fait apparaître plusieurs défauts des rédactions successives. Tous sont corrigés dans `MODELE.md`.

1. **L’entretien.** D’abord une règle qui effaçait les sentiers, puis un budget qui ne faisait rien payer. La règle retenue fait payer chaque route, par sa largeur et par un forfait, et juge chacune sur ce qu’elle rapporte.
2. **La projection.** Il faut compter les chantiers déjà lancés, sans quoi deux ponts s’ouvrent là où un suffit ; chiffrer ce que la voie coûtera à garder ; et, dans un monde vaste, recalculer le coût actuel de chaque trajet au lieu de se fier au dernier coût constaté. Avec un coût périmé, le système ouvrait dix fois trop de chantiers.
3. **La réserve.** Elle ne paie que si elle est rouverte au moment où un besoin se présente, et ressortir une liaison de la réserve, c’est refaire le calcul, pas refaire la route.
4. **Les chantiers.** Un chantier a un devis fixé à son ouverture.
5. **L’activité libre.** Le premier monde la réduisait à un essai au hasard de temps en temps. Elle est maintenant une part permanente de l’activité, sous trois formes, et elle peut créer des notions. La règle R6 du modèle a été réécrite.
6. **La création.** Le modèle disait qu’un concept nouveau peut devenir carrefour, sans dire comment on décide de le garder. Une fois programmée, la règle doit juger une notion créée comme un pont, ses deux travées ensemble : une travée seule ne mène nulle part, donc ne rapporte rien.

## 7. Ce que la maquette ne dit pas

- **Elle ne teste pas la découverte de problèmes.** Toute la valeur y est de l’effort économisé sur des demandes données. Une trouvaille qui ferait naître un but nouveau n’a pas de place dans ce monde. Y ajouter des « trésors cachés » ne prouverait rien : le résultat ne ferait que refléter le nombre de trésors qu’on y aurait mis.
- **Une idée n’y est qu’un carrefour.** Elle ne vaut que par les trajets qu’elle raccourcit. Penser une idée ne dispense pas de parcourir les notions qu’elle réunit, alors qu’un concept sert justement à cela dans un esprit. Elle n’ouvre aucune question nouvelle. Ce qu’une idée apporte de plus qu’un raccourci, la maquette ne le compte pas.
- **La divagation suit les routes existantes.** Elle rapproche donc surtout des notions déjà proches, là où un raccourci rapporte peu. Une divagation qui sauterait d’un fil d’activité à un autre n’est pas représentée.
- **La simultanéité est une convention.** Une seule demande avance par pas. Le foyer, le fond et l’activité libre se partagent les pas ; ils ne se gênent pas, ne se nourrissent pas l’un l’autre, et rien ne manque quand ils sont nombreux.
- **Une demande est une suite ordonnée.** Réunir plusieurs notions, ce n’est pas forcément les parcourir dans un ordre fixe.
- **Les résultats dépendent du monde.** La section 5.3 le montre : selon le réseau de départ et la part de liaisons directes possibles, l’activité libre rapporte beaucoup, ou coûte plus qu’elle ne rapporte. J’ai choisi comme monde de départ un monde peu relié, où presque tout reste à construire. Dans un monde déjà bien relié, les conclusions s’inversent.
- **Les liaisons possibles sont tirées au hasard**, sans géométrie du sens : rien ne rend un rapprochement lointain plus fécond qu’un autre.
- **Les prix de l’entretien sont des réglages**, et se souvenir ne coûte rien.
- **Les réglages sont arbitraires.** Vitesses, coûts, fréquences, durées : je les ai choisis. Les balayages de la section 5 montrent la sensibilité à quelques-uns, pas à tous.
- **Le monde et les règles ont été ajustés en cours de route**, par moi, en regardant les résultats. Les corrections étaient motivées par des défauts identifiés (section 6) ou par des prémisses du modèle qui manquaient, mais le risque de circularité existe.
- **Le routage n’est pas une règle locale.** Le chemin le moins coûteux est calculé d’un coup, par un algorithme.
- **Ce n’est pas un réseau de neurones.** C’est une simulation au niveau des règles. Elle prépare l’étape suivante, elle ne la remplace pas.

## 8. Refaire les mesures

```
node source/experiences.mjs                    toutes les expériences (un quart d’heure environ, sur plusieurs processus)
node source/experiences.mjs --rapide           mondes plus petits et moins nombreux, pour un essai
node source/experiences.mjs --partie=mondes    une seule partie : variantes, mondes, doses, prix, forfait, plafond, regles, ampleur, taille ou foyer
node source/experiences.mjs --remplir          réécrit seulement les tableaux de ce document
node source/build.mjs                          régénère la page, avec les résultats de référence
```

Tout est déterministe : la même graine donne le même monde et la même histoire. Dans la page, l’onglet « Maquette » permet de changer en cours de route la part de chaque forme d’activité libre, la chance de créer, la règle d’entretien, les prix, le plafond, et le monde lui-même.

L’étude du premier monde se rejoue depuis son dossier : `node archives/petit-monde/experiences.mjs --rapide`.
