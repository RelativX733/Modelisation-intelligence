# Maquette exécutable — les règles du réseau, dans un univers vaste

Le modèle décrit des règles : le trafic prend le chemin le moins coûteux, ce qui sert s’élargit, garder une route se paie, un carrefour a ses limites, et une part de l’activité reste libre pour chercher des liaisons, en préparer d’avance, former des notions nouvelles et se régler elle-même. Cette maquette programme ces règles dans un monde simulé, pour deux usages :

- **voir** le réseau se transformer (onglet « Maquette » de la page) ;
- **mesurer** ce que chaque mécanisme apporte, en le retirant et en comparant.

C’est un jouet. Il ne dit pas si le modèle est vrai du cerveau. Il dit si ses règles tiennent debout une fois programmées, et dans quelles conditions chacune paie.

**Ce que cette version représente du modèle, et ce qu’elle n’en représente pas.** Elle a été refaite plusieurs fois, chaque fois parce qu’une prémisse du modèle manquait.

| Prémisse du modèle | Dans la maquette |
|---|---|
| Garder une liaison coûte, selon sa largeur et par sa seule existence | Oui : un prix par unité de largeur, un forfait par route, un plafond, et cinq règles d’entretien au choix, dont l’élagage |
| Beaucoup de notions, rien qui change à heure fixe | Oui : 960 notions par défaut, jusqu’à 1 920 ; chaque besoin naît et s’éteint à son rythme |
| Le système ne consacre jamais tout à une tâche : une part tâtonne, explore, divague | Oui : trois formes d’activité libre, permanentes |
| Une pensée ne relie pas deux notions, elle en réunit beaucoup | En partie : une demande réunit de 2 à 8 notions ; mais une seule demande avance par pas |
| L’activité libre forme des notions nouvelles, qui font le pont et s’articulent avec les autres | Oui. Une notion créée ne vaut pourtant ici que par les trajets qu’elle raccourcit ou qu’elle décharge |
| Les notions sont séparées : une seule notion ne peut pas les relier toutes | Oui : chaque notion est portée par quelques unités, et ne se relie qu’à celles qui en partagent |
| Un carrefour a des limites pour traiter l’information et pour la distribuer | Oui : une capacité de traitement et une capacité de distribution, pour toute notion |
| Couche 1 : représentations, connexions, plasticité, restructuration, consolidation, entretien, réserve | Oui, sauf la fusion et le redécoupage des notions |
| Couche 3 : curiosité, dosage, métacognition, méta-apprentissage, métaplasticité, ressources limitées | Oui, chacune sous une forme simple (section 3) |
| Couche 2 : projection en arbre, évaluation, tri des pistes, action, test, retour d’expérience | Non, hormis le routage, l’exploration, une projection chiffrée et l’anticipation |
| Une trouvaille fait naître des questions nouvelles | Non. C’est la limite principale (section 7) |

Les versions précédentes sont archivées : `archives/petit-monde` (24 notions) et `archives/monde-vaste-v4` (480 notions, sans unités ni régulation ni limites aux carrefours).

Pour une explication pas à pas, avec des schémas : onglet « Maquette » de la page, bloc « Comprendre la maquette ».

## Les mots de la maquette

| Mot | Sens |
|---|---|
| Notion | Un point du schéma : une connaissance. Le monde en compte 960 par défaut. |
| Unité | Ce qui porte une notion. Chaque notion en a 6. Deux notions qui partagent une unité peuvent être reliées directement ; les autres, non. |
| Domaine | Douze notions qui vont ensemble : elles partagent une unité. Il y en a 80, répartis sur une sphère. |
| Carrefour | Toute notion par laquelle des trajets passent sans s’y arrêter. Au départ, c’est la première notion de chaque domaine. |
| Route, voie, liaison | Une association entre deux notions. |
| Largeur | L’état d’une route, de 0 à 4. Plus elle est large, moins elle coûte à traverser, et plus elle coûte à garder. |
| Solidité | Ce qu’une route a gagné à force de servir, de 0 à 1. Une route solide s’érode moins vite. |
| Besoin | Un groupe de notions que le monde demande de réunir régulièrement : de 2 à 8. Il naît, dure, décline et disparaît. |
| Demande | Ce qui arrive à un pas donné : réunir les notions d’un besoin. |
| Trajet | Le passage d’une notion à la suivante. Une demande de cinq notions fait quatre trajets. |
| Pas | L’instant élémentaire de la simulation, très court : une demande, et parfois un geste d’activité libre. |
| Tour | Le nombre de pas qu’il faut pour que chaque besoin habituel revienne une fois en moyenne : 766 pas dans le monde de départ. Les durées et les prix sont donnés en tours. |
| Foyer | Le domaine qui concentre une part des demandes à un moment donné : le fil dominant. Il se déplace. |
| Effort | Ce que coûte une demande : les routes traversées, plus la traversée des carrefours chargés. C’est l’unité de mesure de toute la maquette. |
| Dépense | Tout ce que le système dépense à un pas, en unités d’effort : la demande, l’activité libre, les chantiers et l’entretien. |
| Charge | Le nombre de passages qu’une notion traite par tour. |
| Capacité de traitement | La charge qu’une notion supporte sans peine. Au-delà, elle ralentit tout ce qui passe par elle. |
| Capacité de distribution | La largeur totale des routes qu’une même notion peut entretenir. |
| Activité libre | La part de l’activité qui ne répond pas à la demande du moment. Elle prend trois formes. |
| Tâtonner | Chercher de quoi raccourcir un trajet qui revient et qui passe par un détour. |
| Explorer | Essayer une liaison entre deux notions quelconques, sans raison. |
| Divaguer | Partir d’une notion qui vient de servir, suivre ses routes, puis se demander si le départ et l’arrivée iraient ensemble. |
| Notion créée, idée | Une notion que le système forme lui-même, avec quelques unités prises aux notions qu’il vient de rapprocher sans pouvoir les relier. |
| Pont, travée | Une idée reliée à deux notions fait un pont entre elles. Chacune de ses deux routes est une travée. |
| Plasticité | Une route empruntée s’élargit, tant que cela vaut son entretien. |
| Entretien | Ce que coûte le fait de garder les routes : leur largeur totale multipliée par le prix, plus un forfait par route. |
| Plafond | La largeur totale que le système ne peut pas dépasser, quels que soient les prix. |
| Au juste prix | La règle d’entretien de départ : chaque route garde la largeur où sa dernière unité rapporte autant qu’elle coûte. |
| Élagage dur | Une autre règle : supprimer des routes entières, les moins utilisées d’abord. |
| Fermeture | La décision de retirer une route de la carte parce qu’elle coûte plus que le détour qu’elle évite. La liaison reste connue. |
| Improviser | Emprunter une liaison connue mais sans route. Possible, mais lent : l’effort est de 4. |
| Essai | Rapprocher deux notions pour savoir si elles peuvent être reliées. |
| Chantier | Construire une route avant que le trafic l’exige. |
| Projection | Le calcul qui décide si une liaison, ou un pont, mérite un chantier. |
| Réserve | La mémoire des liaisons trouvées mais pas construites, des routes fermées et des idées qui n’ont pas encore servi. Elle ne coûte rien. |
| Dosage | Le réglage de la part libre selon le contexte. |
| Part réservée | Le minimum qu’une forme d’activité libre garde, même quand elle ne rapporte pas : un quart de son réglage de départ. |
| Indice | Un signal qui annonce un besoin à naître, à tort ou à raison. |
| Témoin | Dans la page, un système jumeau sans aucune activité libre : il consacre tout aux demandes. |
| Monde | Un tirage au hasard : quelles unités, quels besoins. |
| Variante | Le modèle complet privé d’un mécanisme, ou réglé autrement, pour mesurer ce que cela change. |

## 1. Ce que la maquette dit, en bref

Dans le monde de départ : 960 notions en 80 domaines, peu reliés au début ; des notions portées par des unités ; des carrefours limités.

- **Créer des notions est le premier levier.** Sans création, la dépense monte de 58 % (± 7). Entre domaines éloignés, rien d’autre ne peut raccourcir un trajet ni décharger un carrefour.
- **Les idées utiles naissent d’un problème qui revient.** Sans tâtonnement, +24 %. L’exploration au hasard ne change rien de mesurable ; la divagation, telle qu’elle est programmée, coûte un peu plus qu’elle ne rapporte (0,8 %). Ces deux résultats contredisent le modèle ; la section 7 dit ce qui, dans la maquette, peut les expliquer.
- **Aucune idée ne relie tout.** Une idée reliée touche 2,2 domaines en moyenne, 4 au plus, sur 80. Il en faut environ 150 en même temps, et plus d’une demande sur quatre passe par l’une d’elles.
- **Sans aucune activité libre, le réseau s’engorge** : la dépense est multipliée par quatre.
- **Les limites des carrefours coûtent 10 % et répartissent le trafic.** Sans elles, un carrefour voit passer jusqu’à 769 trajets par tour ; avec elles, 62 au plus. C’est sous ces limites que la création compte le plus : sur une mesure plus courte (3 mondes, 100 tours), s’en priver coûte 80 % avec elles, 18 % sans.
- **La régulation rapporte 4 %.** Le réglage appris des parts libres en fait la moitié (2,1 %), la métacognition 1,6 %. Le dosage selon le contexte, la curiosité et la métaplasticité ne changent rien de mesurable. La consolidation ne rapporte rien : son effet est à la limite du mesurable, et plutôt un coût (−0,4 % ± 0,2 sans elle). Dans ce monde, un besoin qui disparaît ne revient pas.
- **Construire avant le trafic paie** (+15 % sans projection ni chantiers), fermer les routes inutiles aussi (3,2 %), la réserve un peu (1,3 %). L’anticipation sur indices ne change rien de mesurable.
- **Juger chaque route sur ce qu’elle rapporte reste la meilleure règle d’entretien.** Les quatre autres coûtent de 11 à 27 % de plus. Sous un plafond serré, l’élagage dur et la même largeur pour toutes coûtent près de 30 % de plus.
- **Plus l’univers est vaste, plus tout cela compte.** Le modèle complet dépense à peu près la même chose de 240 à 1 920 notions. Sans création, il dépense 7,5 % de plus à 240 notions, et sept fois plus à 1 920.

Ces résultats tiennent dans les neuf mondes essayés (section 5.5). Ils dépendent en revanche des limites données aux carrefours, qui sont un réglage de ma part : sans elles, la création vaut quatre fois moins.

## 2. Le monde

- **960 notions en 80 domaines** de douze, répartis sur une sphère. La taille se règle : les mesures vont de 240 à 1 920 notions.
- **Les unités.** Chaque domaine a 16 unités à lui. Chaque notion est portée par 6 unités : la première de son domaine, commune à toutes ses notions, et cinq autres tirées au hasard dans son domaine ou, une fois sur sept environ, empruntées à l’un des quatre domaines les plus proches.
- **Ce qui peut être relié.** Deux notions peuvent être reliées directement si elles partagent au moins une unité, et seulement dans ce cas. Dans un domaine, c’est toujours possible, et connu. Entre deux domaines proches, c’est possible pour une paire de notions sur neuf environ. Entre deux domaines éloignés, jamais. Sur l’ensemble des paires de notions de domaines différents, 0,7 % sont reliables. Le système ne sait pas lesquelles : il doit les rapprocher pour le découvrir. Un essai coûte 0,2.
- **Un besoin** est un groupe de notions à réunir : 2 au moins (un tiers des besoins), souvent 3, 4 ou 5, au plus 8. Toutes sont dans le même domaine, ou réparties sur deux domaines, parfois trois (un besoin entre domaines sur quatre). Elles sont rangées domaine par domaine.
- **Une demande** présente un besoin. Le système va d’une notion à la suivante, chaque fois par le chemin le moins coûteux parmi les liaisons qu’il connaît.
- **L’effort** d’une demande additionne les liaisons traversées et la traversée des carrefours chargés (voir plus bas). Une liaison de largeur `w` se parcourt à la vitesse `0,25 + 1,1 × w^0,8` et coûte l’inverse. Une autoroute (largeur 4) coûte 0,28 ; un sentier (largeur 1) 0,74 ; une liaison connue mais sans route, qu’il faut improviser, coûte 4.
- **Au départ**, dans chaque domaine, la première notion est reliée à toutes les autres et les autres forment un anneau : 22 routes de largeur 1,5. Entre domaines, un pont de largeur 2 relie chaque carrefour à celui du domaine le plus proche, et quelques ponts de plus assurent que tout se tienne : 79 ponts pour 80 domaines. C’est un arbre : entre deux domaines, il n’y a qu’un chemin, souvent long. Presque tout reste à construire. On peut aussi partir de deux ou de trois ponts par domaine.
- **Les besoins.** Six par domaine à l’intérieur du domaine, trois entre domaines : 720 en tout, chacun avec un poids tiré entre 0,5 et 1,5. La moitié des besoins entre domaines relient des domaines voisins (reliés par un pont), l’autre moitié des domaines quelconques, parfois très éloignés.
- **Rien ne change à heure fixe.** Chaque besoin a sa durée de vie : 84 tours en moyenne entre domaines (de 42 à 126), quatre fois plus dans un domaine. Il monte pendant le premier dixième de sa vie, décline pendant le dernier, et un successeur naît dans le même domaine quand il s’éteint.
- **Les indices.** Pendant les 8 tours qui précèdent la naissance d’un besoin entre domaines, le monde émet 6 indices en moyenne. Sept sur dix désignent un passage du besoin à naître d’un domaine à l’autre, les autres une paire quelconque.
- **Le foyer.** À chaque instant, un domaine est le foyer de l’activité. Il change en moyenne tous les 2 tours, pour un domaine tiré au hasard.
- **Les demandes.** À chaque pas : 40 fois sur 100, un besoin qui touche le foyer ; 6 fois sur 100, une demande inédite, faite de notions de deux ou trois domaines pris au hasard ; sinon, un besoin quelconque. Les tirages ne tiennent pas compte de ce que fait le système.
- **L’entretien.** Garder une route coûte 0,133 d’effort par tour et par unité de largeur, plus un forfait de 0,133 par tour. La largeur totale est plafonnée à 6 par notion.
- **Les carrefours.** Une notion traite 60 passages par tour sans peine, et ne peut entretenir plus de 30 de largeur de routes en tout.

Trois conventions sont à connaître.

**Le pas et le tour.** Un pas est un instant très court : une seule demande avance par pas. Ce qui se passe « en même temps » dans un cerveau devient ici le partage des pas sur un court instant. En un tour, le monde de départ présente 766 demandes, soit environ 2 900 notions réunies. Compter en tours garde les mêmes prix et les mêmes durées quelle que soit la taille du monde.

**Une demande est une suite.** Les notions d’un besoin sont parcourues dans un ordre fixe, l’une après l’autre.

**Ce sont des choix de ma part, pas des mesures.** La forme du réseau de départ, le nombre d’unités et la part d’unités empruntées, la part des besoins lointains, les capacités des carrefours, les prix. Plusieurs de ces choix décident du résultat ; les sections 5.4 à 5.6 les font varier.

## 3. Les règles, telles qu’elles sont programmées

Le code est dans `source/maquette.js`. Les valeurs sont celles de départ.

### Couche 1 — le réseau et ses chantiers

**Représentations.** Une notion est un ensemble de 6 unités. Une liaison n’est possible qu’entre deux notions qui partagent une unité.

**R2 — Plasticité.** Chaque voie empruntée gagne `0,2 × (1 − w/4)` de largeur, si cela vaut son entretien (R4). Une liaison improvisée ou tout juste trouvée laisse une trace de largeur 0,4.

**R3 — Consolidation.** Chaque voie a une solidité, de 0 à 1. Chaque passage lui en fait gagner 2 % de ce qui lui manque ; sans passage, elle retombe en 64 tours. Une voie solide s’érode jusqu’à cinq fois moins vite, et échappe à quatre revues sur cinq.

**R4 — Entretien.** À chaque pas, le système paie la largeur de ses voies et un forfait par voie. Cinq règles décident de ce qu’il garde. Dans tous les cas, la largeur totale reste sous le plafond.

*Au juste prix (règle de départ).* La largeur : chaque voie est jugée seule, sur ce que rapporte sa dernière unité de largeur : son trafic récent (mémoire de 8 tours) multiplié par l’effort que cette unité fait gagner à chaque passage. Si ce gain atteint le prix, la voie s’élargit à l’usage. Sinon elle rétrécit ; une voie qui ne rapporte rien perd 17 % de sa largeur par tour, et quitte la carte sous 0,05. La fermeture : tous les 1,3 tour, un quart des voies est passé en revue. Pour chacune :

```
détour = coût du meilleur chemin entre ses deux bouts sans elle (au pire, improviser la liaison : 4)
gagne  = trafic × (détour − coût de la voie)
coûte  = largeur × prix + forfait
```

Si `coûte` dépasse `gagne` de plus de 25 %, la voie est fermée, son trafic est reporté sur le détour, et la liaison va en réserve. Une voie en chantier, tout juste construite, ou apparue depuis moins de 5 tours n’est pas passée en revue.

*Les quatre autres règles.* Elles ne jugent pas les voies une à une. Tout ce qui sert s’élargit, sans compter, et la règle n’intervient que lorsque la largeur totale dépasse une limite : le plafond, ou moins si le système juge que sa dernière unité de largeur ne vaut pas son prix. La moitié du dépassement est alors reprise à chaque réglage :

- *érosion proportionnelle* : toutes les voies perdent la même fraction de leur largeur ;
- *priorité à l’usage* : chaque voie cède d’autant moins qu’elle sert, ou qu’elle est neuve, ou solide ;
- *la même largeur pour toutes* : les plus larges sont rabotées vers un niveau commun ;
- *élagage dur* : des voies entières sont supprimées, les moins utilisées d’abord.

**Restructuration : créer une notion.** Voir R6.

**R8 — Réserve.** Une liaison trouvée mais non construite reste connue, comme une route fermée, comme une idée dont le pont ne valait pas son entretien. Quand un trajet pénible revient, le système réexamine ce qu’il a en réserve entre les deux domaines concernés, au plus une fois par tour pour une même liaison. Sans réserve, tout cela est oublié. Se souvenir ne coûte rien dans la maquette.

### Couche 2 — la circulation

**R1 — Routage.** Pour chaque trajet d’une demande, le chemin le moins coûteux : les liaisons traversées, plus la traversée des carrefours chargés (R10).

**R6 — Activité libre.** Trois formes.

*Tâtonner.* Quand un trajet déjà rencontré a dû emprunter au moins deux liaisons, le système cherche mieux, une fois sur deux au départ. Entre deux domaines : il réexamine d’abord ce qu’il a en réserve (les liaisons connues entre ces deux domaines, puis les idées qui touchent les deux) ; à défaut, il essaie la liaison directe entre les deux bouts ; si elle a déjà été essayée, une liaison qui garde l’un des deux bouts, vers une autre notion du domaine d’en face ou vers une idée qui y mène déjà. Si rien n’est possible, il peut former une notion nouvelle. Dans un domaine, la liaison directe est connue : il refait seulement le calcul de la projection.

*Explorer.* À 2 % des pas au départ, il essaie une liaison entre deux notions quelconques, idées comprises.

*Divaguer.* À 8 % des pas au départ, il part d’une des cent dernières notions traversées, et suit ses routes : à chaque notion, il prend une route au hasard, d’autant plus volontiers qu’elle est large, sans revenir sur ses pas. La marche compte au moins deux routes, trois en moyenne, et coûte l’effort de ses traversées. À l’arrivée, il se demande si le départ et l’arrivée iraient ensemble.

*Créer.* Quand un rapprochement échoue parce que les deux notions n’ont aucune unité en commun, il donne naissance, trois fois sur dix au départ, à une notion nouvelle. Elle coûte 0,6 d’effort.

- Elle est portée par 6 unités, comme toute notion, prises tour à tour à chacune des notions réunies : toutes celles de la demande pour un tâtonnement, les deux notions d’un essai, toutes celles d’une marche. Les deux notions rapprochées sont servies les premières.
- Elle peut être reliée aux notions qui partagent ses unités : celles dont elle est née, et leurs voisines. À rien d’autre. Plus elle réunit de choses, moins elle garde de chacune : née de deux notions, elle tient trois unités de chacune ; née de six, une seule.
- Elle fait le pont entre les deux notions rapprochées, en deux travées, et devient une notion à part entière : les demandes passent par elle, les marches aussi, et elle peut entrer dans une idée nouvelle.
- Elle ne coûte rien tant qu’elle n’a pas de route. Une idée restée 42 tours sans aucune route est oubliée (5 tours sans la réserve). La mémoire des idées a une taille : une idée pour deux notions du monde, soit 480. Dans le monde de départ elle est pleine en permanence, et les plus anciennes idées sans route s’effacent pour faire place aux nouvelles. Diviser cette taille par deux, ou la doubler, ne change rien de mesurable (essai sur 3 mondes de 480 notions).

**R5 — Projection et chantier.** Une liaison trouvée ou réexaminée est évaluée :

```
V = B − C − R
B : effort économisé sur les trajets rencontrés au moins deux fois et sur les besoins annoncés, sur 21 tours, charge des carrefours comprise
C : coût du chantier (0,5 par unité de largeur construite)
R : ce que la voie coûtera à garder sur 21 tours : sa largeur et son forfait
```

Si `V` dépasse de 25 % la somme `C + R`, un chantier s’ouvre et la voie se construit à raison de 0,57 de largeur par tour, sans attendre le trafic. Une voie ne se construit pas si l’un de ses bouts a atteint sa capacité de distribution. Une idée est jugée comme un pont : ses deux travées ensemble, avec deux largeurs à payer et deux forfaits.

**R5 — Anticipation.** À chaque indice, le système tâtonne entre les deux notions désignées et évalue ce qu’il trouve, en comptant le besoin annoncé parmi ses trajets. Il apprend la fiabilité de ses indices.

### Couche 3 — la régulation

**Dosage.** La part libre suit le contexte. Le système compare l’effort d’un trajet sur le dernier tour à sa moyenne sur seize tours. Des trajets 10 % plus chers que d’habitude augmentent de 20 % toute la part libre ; des trajets moins chers la réduisent. Elle reste entre la moitié et le double.

**Méta-apprentissage (R9).** À chaque tour, chaque forme d’activité libre est jugée sur ce qu’elle a rapporté et sur ce qu’elle a coûté pendant les derniers tours. Ce qu’elle a rapporté : la valeur `V` des chantiers ouverts grâce à elle. Sa part monte de 10 % si elle a rapporté plus qu’elle n’a coûté, descend de 10 % sinon. Elle ne passe jamais sous un quart du réglage de départ, la part réservée, ni au-dessus de quatre fois ce réglage. La chance de créer est réglée de la même façon.

**Curiosité.** Chaque domaine a un niveau de curiosité. Il monte quand un trajet jamais vu le concerne, quand un trajet connu coûte tout autre chose que prévu, et quand une trouvaille y ouvre un chantier ; il retombe en 4 tours. L’exploration tire sa première notion dans un domaine d’autant plus volontiers qu’il intrigue, et la divagation part, entre trois notions actives, de celle dont le domaine intrigue le plus.

**Métacognition.** Deux jugements sur ses propres jugements. Quand une voie construite passe pour la première fois en revue, le système compare ce qu’elle fait gagner à ce que sa projection en attendait, et corrige d’autant le bénéfice de ses projections suivantes. Et après 8 essais manqués entre deux domaines, sans un seul réussi, il cesse d’y chercher une liaison directe.

**Métaplasticité.** Une voie neuve s’élargit une fois et demie plus vite que la plasticité de base, une voie solide deux fois moins vite.

**R10 — Limites des carrefours (ressources limitées).** Elles valent pour toute notion, créée ou non.

```
traiter :     effort ajouté à chaque passage par une notion = 0,25 × (charge / 60)³
distribuer :  largeur totale de ses voies ≤ 30
```

La charge d’une notion est le nombre de passages par tour qui la traversent sans s’y arrêter, mesuré sur deux tours. À la moitié de sa capacité, un passage coûte 0,03 de plus ; à sa capacité, 0,25 ; au double, 2. Quand la largeur totale des voies d’une notion dépasse sa limite, toutes ses voies cèdent la même fraction, et aucune voie nouvelle ne peut s’y raccorder.

**Non simulé.** L’arbre des idées et le tri des pistes (R7), l’action, le test et le retour d’expérience, la fusion et le redécoupage des notions.

## 4. Protocole

<!-- AUTO:PROTOCOLE -->
Tous les mondes ont 960 notions en 80 domaines, sauf dans le tableau des tailles. Tableau des variantes : 6 mondes, 150 tours par monde. Autres tableaux : 3 mondes, 100 tours. Tous les tours sont comptés, y compris ceux du début, où le réseau se construit. Monde de départ : 1 pont par domaine au départ ; chaque notion est portée par 6 unités, dont 15 % empruntées en moyenne à un domaine proche ; 4 notions par demande en moyenne (réglage) ; le foyer prend 40 % des demandes. Système de départ : il divague à 8 % des pas, explore au hasard à 2 %, tâtonne une fois sur deux quand un trajet qui revient fait un détour, et un rapprochement impossible donne naissance à une notion 30 % du temps ; ces quatre parts sont ensuite réglées par le système lui-même. Une unité de largeur coûte 0,133 d’effort par tour, chaque route un forfait de 0,133, et la largeur totale est plafonnée à 6 par notion. Une notion traite 60 passages par tour sans peine, et ne peut entretenir plus de 30 de largeur de voies. Dans un même monde, toutes les variantes vivent exactement la même suite de demandes et d’indices. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type. Dans chaque tableau, la ligne en gras est le réglage de départ.
<!-- /AUTO:PROTOCOLE -->

La dépense par pas additionne quatre postes : l’effort des demandes, l’activité libre (essais, marches, notions créées), les chantiers (construction et projections) et l’entretien. Moins, c’est mieux.

**Lire un écart.** `+5 %` : la variante dépense 5 % de plus que le modèle complet, donc le mécanisme retiré rapportait. `−5 %` : elle dépense moins, donc il coûtait plus qu’il ne rapportait, ou bien c’est une contrainte qu’on a levée. Un écart plus petit que deux fois son erreur type n’est pas un résultat.

**Deux façons de compter l’activité libre.** Comme une dépense en plus, ou comme une part d’activité qui existe de toute façon : dans ce second cas, on compare les dépenses sans le poste « activité libre ». Le tableau des variantes donne les deux.

## 5. Résultats

### 5.1 Retirer un mécanisme à la fois

<!-- AUTO:VARIANTES -->
| Variante | Dépense par pas | dont tâches | dont activité libre | dont chantiers | dont entretien | Routes | Demandes passant par une idée | Écart au modèle complet | Le même, sans compter l’activité libre | Mondes où elle fait moins bien |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Modèle complet** | 3,256 | 2,074 | 0,058 | 0,029 | 1,095 | 1719 | 27,5 % | référence | référence | — |
| Sans création de notions | 5,159 | 4,068 | 0,048 | 0,022 | 1,021 | 1491 | 0,0 % | +58,3 % ± 6,7 | +59,7 % ± 6,8 | 6 sur 6 |
| Sans création en tâtonnant | 3,608 | 2,479 | 0,061 | 0,024 | 1,044 | 1569 | 22,5 % | +10,8 % ± 0,4 | +10,9 % ± 0,4 | 6 sur 6 |
| Sans divagation | 3,229 | 2,079 | 0,031 | 0,028 | 1,090 | 1708 | 27,8 % | −0,8 % ± 0,1 | −0,0 % ± 0,1 | 0 sur 6 |
| Sans exploration au hasard | 3,257 | 2,086 | 0,054 | 0,029 | 1,088 | 1707 | 27,7 % | +0,0 % ± 0,1 | +0,1 % ± 0,1 | 3 sur 6 |
| Sans tâtonnement | 4,038 | 2,856 | 0,196 | 0,010 | 0,976 | 1477 | 23,2 % | +24,0 % ± 0,7 | +20,1 % ± 0,5 | 6 sur 6 |
| Sans aucune activité libre | 12,880 | 12,028 | 0,000 | 0,000 | 0,852 | 1211 | 0,0 % | +295,3 % ± 26,0 | +302,4 % ± 26,4 | 6 sur 6 |
| Sans anticipation | 3,252 | 2,084 | 0,053 | 0,028 | 1,087 | 1700 | 27,3 % | −0,1 % ± 0,4 | +0,0 % ± 0,3 | 3 sur 6 |
| Sans réserve | 3,299 | 2,064 | 0,093 | 0,025 | 1,117 | 1827 | 28,3 % | +1,3 % ± 0,2 | +0,2 % ± 0,2 | 6 sur 6 |
| Sans projection ni chantiers | 3,758 | 2,809 | 0,035 | 0,000 | 0,914 | 1419 | 29,5 % | +15,4 % ± 0,8 | +16,4 % ± 0,8 | 6 sur 6 |
| Sans fermeture de routes | 3,361 | 2,131 | 0,060 | 0,023 | 1,147 | 2015 | 27,7 % | +3,2 % ± 0,2 | +3,2 % ± 0,2 | 6 sur 6 |
| Sans limite aux carrefours | 2,937 | 1,837 | 0,053 | 0,029 | 1,017 | 1447 | 22,2 % | −9,8 % ± 0,3 | −9,8 % ± 0,3 | 0 sur 6 |
| Sans consolidation | 3,244 | 2,074 | 0,060 | 0,030 | 1,081 | 1701 | 27,7 % | −0,4 % ± 0,2 | −0,4 % ± 0,2 | 0 sur 6 |
| Sans aucune régulation | 3,388 | 2,211 | 0,123 | 0,021 | 1,034 | 1623 | 26,1 % | +4,0 % ± 0,2 | +2,1 % ± 0,2 | 6 sur 6 |
| Sans dosage selon le contexte | 3,260 | 2,079 | 0,061 | 0,029 | 1,092 | 1714 | 27,6 % | +0,1 % ± 0,1 | +0,0 % ± 0,1 | 3 sur 6 |
| Sans méta-apprentissage | 3,325 | 2,111 | 0,111 | 0,022 | 1,081 | 1691 | 27,5 % | +2,1 % ± 0,2 | +0,5 % ± 0,2 | 6 sur 6 |
| Sans curiosité | 3,258 | 2,077 | 0,058 | 0,029 | 1,095 | 1720 | 27,9 % | +0,1 % ± 0,2 | +0,1 % ± 0,2 | 3 sur 6 |
| Sans métacognition | 3,309 | 2,170 | 0,065 | 0,026 | 1,047 | 1638 | 25,8 % | +1,6 % ± 0,2 | +1,4 % ± 0,2 | 6 sur 6 |
| Sans métaplasticité | 3,264 | 2,096 | 0,059 | 0,029 | 1,080 | 1694 | 27,6 % | +0,2 % ± 0,2 | +0,2 % ± 0,2 | 4 sur 6 |
| Entretien : érosion proportionnelle | 3,983 | 2,465 | 0,058 | 0,059 | 1,401 | 2526 | 25,4 % | +22,3 % ± 0,3 | +22,7 % ± 0,3 | 6 sur 6 |
| Entretien : priorité à l’usage | 3,755 | 2,364 | 0,061 | 0,035 | 1,294 | 2340 | 27,1 % | +15,3 % ± 0,7 | +15,5 % ± 0,7 | 6 sur 6 |
| Entretien : la même largeur pour toutes | 4,131 | 2,596 | 0,060 | 0,067 | 1,408 | 2562 | 25,2 % | +26,9 % ± 0,4 | +27,3 % ± 0,4 | 6 sur 6 |
| Entretien : élagage dur | 3,618 | 2,320 | 0,057 | 0,034 | 1,207 | 1735 | 27,1 % | +11,1 % ± 0,8 | +11,3 % ± 0,7 | 6 sur 6 |
| Réseau figé | 15,004 | 14,199 | 0,000 | 0,000 | 0,805 | 1839 | 0,0 % | +360,5 % ± 26,0 | +368,9 % ± 26,5 | 6 sur 6 |
<!-- /AUTO:VARIANTES -->

<!-- AUTO:DETAIL -->
Dans le modèle complet, un monde de 960 notions compte 766 pas par tour. Une demande réunit 3,8 notions en moyenne, soit 2,8 trajets. Par pas, le système dépense 2,074 sur les tâches (dont 0,155 dus à la charge des carrefours traversés), 0,058 en activité libre (0,027 à tâtonner, 0,004 à explorer au hasard, 0,026 à divaguer ; la création de notions compte pour 0,012 dans ces trois postes), 0,029 en chantiers et projections, et 1,095 en entretien (0,797 pour la largeur, 0,299 de forfaits). L’activité libre fait 1,8 % de la dépense, l’entretien 34 %. Il garde en moyenne 4589 de largeur (4,8 par notion) sur 1719 routes, ouvre 1747 chantiers et ferme 2353 routes. En moyenne, 1,4 notions sont chargées au-delà de leur capacité de traitement, et 62 ont atteint leur limite de largeur.
<!-- /AUTO:DETAIL -->

**La création de notions est le premier levier.** Sans elle, la dépense monte de 58 % (± 7). Entre domaines éloignés, aucune liaison directe n’est possible : seule une notion nouvelle peut raccourcir le trajet. Et sans idées pour les soulager, les carrefours de départ saturent : leur charge coûte alors 1,45 par pas, neuf fois plus que dans le modèle complet (0,16).

**Ce sont les idées nées d’un problème qui comptent.** Sans tâtonnement, +24,0 % ; en gardant le tâtonnement mais en lui interdisant de créer, +10,8 %. L’exploration au hasard ne change rien de mesurable (0,0 % ± 0,1). La divagation coûte un peu plus qu’elle ne rapporte : la retirer fait économiser 0,8 % (± 0,1), et ne change rien au reste de la dépense. Encore le système l’a-t-il réduite de lui-même à sa part réservée (section 5.3) ; sans ce réglage, elle coûterait davantage. Ce résultat contredit le modèle ; la section 7 dit ce qui, dans la maquette, peut l’expliquer.

**Sans aucune activité libre, le réseau s’engorge.** La dépense est multipliée par quatre (+295 % ± 26) : rien ne se construit, tout le trafic passe par les carrefours de départ, et leur charge coûte 8,8 par pas. Ce chiffre dit surtout qu’un réseau qui ne se restructure pas ne tient pas sous les limites des carrefours. Sa valeur exacte dépend de la forme que j’ai donnée au coût de saturation.

**Construire avant le trafic paie** : +15,4 % sans projection ni chantiers. La fermeture de routes vaut 3,2 %, la réserve 1,3 %. L’anticipation sur indices ne change rien de mesurable (−0,1 % ± 0,4).

**La consolidation ne rapporte rien ici.** Sans elle, la dépense baisse de 0,4 % (± 0,2) : c’est à la limite du mesurable, mais dans le même sens dans les six mondes. Elle ralentit l’érosion et la revue des routes qui ont beaucoup servi. Or, dans ce monde, un besoin qui disparaît ne revient pas : ces routes ne resserviront pas, et les garder plus longtemps ne fait que coûter. Le modèle attend l’inverse ; la raison tient au monde simulé.

**Les limites des carrefours** coûtent 10 % (section 5.4). **La régulation** est reprise en section 5.3, **les règles d’entretien** en section 5.8. Un réseau figé, sans plasticité, dépense 4,6 fois plus.

### 5.2 Les notions créées

<!-- AUTO:IDEES -->
Dans le modèle complet, 2211 notions nouvelles naissent par monde en 150 tours : 1182 en tâtonnant, 542 en explorant au hasard, 488 en divaguant. 292 reçoivent au moins une route (282 nées du tâtonnement, 8 de l’exploration, 2 de la divagation). En moyenne, 446 idées sont en mémoire, dont 153 reliées au réseau ; 411 fois, une notion de plus s’est révélée pouvoir s’y relier. 27,5 % des demandes passent par au moins une notion créée.
<!-- /AUTO:IDEES -->

Ce que chaque forme d’activité libre coûte, ce qu’elle trouve, et la part que le système lui a laissée :

<!-- AUTO:FORMES -->
| Forme d’activité libre | Dépense par pas | Essais par monde | Liaisons trouvées | Chantiers ouverts à cette occasion | Idées nées | Idées qui ont reçu une route | Part apprise, à la fin |
|---|---:|---:|---:|---:|---:|---:|---:|
| Tâtonner | 0,027 | 12162 | 576 | 1597 | 1182 | 282,2 | × 4,00 |
| Explorer au hasard | 0,004 | 722 | 8 | 16 | 542 | 7,7 | × 0,25 |
| Divaguer | 0,026 | 630 | 132 | 30 | 488 | 2,3 | × 0,25 |
<!-- /AUTO:FORMES -->

**Une idée sur huit reçoit une route.** Sur 2 211 idées nées par monde, 292 sont construites. Presque toutes viennent du tâtonnement (282) : elles naissent d’un trajet qui revient, entre les notions mêmes que ce trajet doit relier. L’exploration au hasard et la divagation en font naître 1 030 à elles deux, et 10 seulement reçoivent une route.

**Aucune ne devient un carrefour universel.** Dans trois mondes, après 150 tours, 124 à 146 idées ont au moins une vraie route. Elles touchent 2,2 domaines en moyenne : deux pour huit idées sur dix, trois pour presque toutes les autres, quatre au plus, sur 80 domaines. Elles ont 2,3 routes en moyenne, 7 au plus. C’est la conséquence directe des unités : une idée ne tient que six unités, prises aux notions dont elle est née.

**Il en faut donc beaucoup.** En moyenne, 153 idées sont reliées au réseau en même temps, et 27,5 % des demandes passent par l’une d’elles au moins. Chacune est un petit relais entre deux ou trois domaines ; 411 fois par monde, une notion de plus s’y raccorde.

**Ce que la création ne fait pas ici.** Une idée ne raccourcit que des trajets, et ne décharge que des carrefours. Elle ne dispense pas de parcourir les notions qu’elle réunit, et elle n’ouvre aucune question nouvelle (section 7).

### 5.3 La régulation

<!-- AUTO:REGULATION -->
Dans le modèle complet, la dose de la part libre vaut en moyenne 0,90 fois le réglage de départ. À la fin, le système a multiplié la part du tâtonnement par 4,00, celle de l’exploration au hasard par 0,25, celle de la divagation par 0,25 et la chance de créer par 3,85. Il a vérifié 1563 projections par monde : les routes construites donnent en moyenne 0,93 fois ce qu’il en attendait. Il a cessé de chercher une liaison directe entre 341 paires de domaines.
<!-- /AUTO:REGULATION -->

**Ce que le système règle de lui-même.** Il pousse au maximum les deux formes qui rapportent : le tâtonnement, à quatre fois son réglage de départ, et la création, à 3,85 fois. Il réduit les deux autres, l’exploration au hasard et la divagation, à leur part réservée, un quart du réglage de départ. Il retrouve ainsi ce que les mesures de la section 5.1 montrent de l’extérieur.

**Ce que la régulation rapporte.** Retirer les cinq régulateurs à la fois coûte 4,0 % (± 0,2). Deux d’entre eux comptent : sans méta-apprentissage, +2,1 % (± 0,2) ; sans métacognition, +1,6 % (± 0,2). Les trois autres ne changent rien de mesurable : dosage +0,1 % (± 0,1), curiosité +0,1 % (± 0,2), métaplasticité +0,2 % (± 0,2).

**D’où vient le gain.** Le méta-apprentissage économise surtout l’activité libre qui ne rapportait pas : sans lui, elle coûte 0,111 par pas au lieu de 0,058. La métacognition fait deux choses, que je n’ai pas séparées : elle corrige les projections (les routes construites donnent 0,93 fois ce que leur projection en attendait, les projections sont donc un peu optimistes), et elle fait cesser la recherche d’une liaison directe entre 341 paires de domaines par monde, où le système tournait en rond.

**Pourquoi trois régulateurs ne se voient pas.** Les raisons tiennent au monde simulé. Rien n’y presse jamais, alors que le dosage du modèle sert surtout à réduire l’exploration quand le temps manque. Une trouvaille n’y vaut que par les trajets qu’elle raccourcit : la curiosité ne peut pas y mener à une question nouvelle, et l’exploration qu’elle oriente est déjà réduite au minimum. Quant à la métaplasticité, elle change la vitesse à laquelle une route s’élargit, pas la largeur où elle se stabilise.

### 5.4 Les limites des carrefours

<!-- AUTO:CARREFOURS -->
| Réglage | Dépense par pas | dont charge des carrefours | Notions au-delà de leur capacité | Notions à leur limite de largeur | Routes | Idées qui ont reçu une route | Demandes passant par une idée | Écart |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Réglage de départ** | 3,269 | 0,164 | 1,5 | 64 | 1695 | 221 | 27,4 % | référence |
| Traitement deux fois plus limité | 3,367 | 0,248 | 4,9 | 58 | 1768 | 248 | 29,0 % | +3,0 % ± 0,2 |
| Traitement deux fois moins limité | 3,177 | 0,088 | 0,5 | 66 | 1653 | 209 | 26,2 % | −2,8 % ± 0,2 |
| Distribution plus limitée (20) | 3,288 | 0,082 | 0,9 | 86 | 1808 | 222 | 27,6 % | +0,6 % ± 0,3 |
| Distribution moins limitée (45) | 3,229 | 0,212 | 1,7 | 24 | 1582 | 212 | 27,0 % | −1,2 % ± 0,3 |
| Sans aucune limite | 2,943 | 0,000 | 0,0 | 0 | 1443 | 176 | 22,6 % | −10,0 % ± 0,5 |
| Réglage de départ, sans création | 5,884 | 2,043 | 17,9 | 47 | 1512 | 0 | 0,0 % | +79,8 % ± 16,1 |
| Sans aucune limite, sans création | 3,476 | 0,000 | 0,0 | 0 | 1154 | 0 | 0,0 % | +6,3 % ± 1,2 |
<!-- /AUTO:CARREFOURS -->

**Ces limites coûtent 10 %, et changent la forme du réseau.** Sans elles, le système garde moins de routes (1 443 contre 1 695), construit moins d’idées (176 contre 221), et laisse le trafic se concentrer. Dans le premier monde, au cent-cinquantième tour, le carrefour le plus chargé voit alors passer 769 trajets par tour, et le suivant 338. Avec les limites, aucune notion ne dépasse 62 passages par tour, et les dix plus chargées sont des idées, des notions ordinaires et des carrefours de départ mêlés.

**C’est sous ces limites que la création compte le plus.** Sans limites, se priver de création coûte 18 % (3,48 contre 2,94 par pas). Avec elles, 80 % : les carrefours de départ saturent (18 notions au-delà de leur capacité en moyenne, contre 1,5), et leur charge coûte 2,04 par pas. Une idée ne sert donc pas seulement à raccourcir un trajet : elle décharge un carrefour.

**La capacité de traitement pèse plus que la capacité de distribution.** Diviser par deux ce qu’une notion peut traiter coûte 3,0 % ; le doubler fait gagner 2,8 %. Réduire d’un tiers ce qu’elle peut distribuer ne coûte que 0,6 % (± 0,3) ; l’augmenter de moitié fait gagner 1,2 %. Une distribution plus serrée oblige même le trafic à mieux se répartir : la charge des carrefours coûte alors deux fois moins (0,08 par pas contre 0,16).

Le niveau de ces limites est un réglage de ma part, comme leur forme. Ce tableau dit ce qu’elles changent, pas où elles se situent dans un cerveau.

### 5.5 Selon le monde

Le même système, placé dans neuf mondes : un, deux ou trois ponts de départ par domaine ; des notions qui n’empruntent aucune unité aux domaines proches (aucune liaison directe possible entre domaines), ou 15 %, ou 30 % de leurs unités. Dans chaque monde, la référence est le modèle complet.

<!-- AUTO:MONDES -->
| Ponts de départ par domaine | Unités empruntées aux domaines proches | Dépense du modèle complet | Idées qui ont reçu une route | Demandes passant par une idée | Sans création | Sans aucune activité libre |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0 % | 3,361 | 241 | 31,0 % | +398,9 % ± 109,8 | +419,7 % ± 109,8 |
| **1** | **15 %** | 3,269 | 221 | 27,4 % | +79,8 % ± 16,1 | +307,7 % ± 36,9 |
| 1 | 30 % | 3,289 | 218 | 25,9 % | +43,0 % ± 8,3 | +294,8 % ± 24,8 |
| 2 | 0 % | 3,320 | 243 | 29,3 % | +47,1 % ± 6,1 | +65,9 % ± 9,3 |
| 2 | 15 % | 3,293 | 215 | 26,1 % | +26,2 % ± 3,3 | +62,2 % ± 6,1 |
| 2 | 30 % | 3,265 | 196 | 25,5 % | +21,4 % ± 1,0 | +69,4 % ± 3,1 |
| 3 | 0 % | 3,314 | 223 | 25,3 % | +28,2 % ± 2,8 | +41,9 % ± 2,9 |
| 3 | 15 % | 3,270 | 199 | 22,3 % | +11,2 % ± 0,4 | +41,0 % ± 2,8 |
| 3 | 30 % | 3,216 | 167 | 20,4 % | +11,7 % ± 0,1 | +39,2 % ± 4,3 |
<!-- /AUTO:MONDES -->

**Dans les neuf mondes, la création et l’activité libre rapportent.** Même avec trois ponts de départ par domaine, se priver de création coûte de 11 à 28 %, et se priver de toute activité libre environ 40 %. La version précédente, sans limites aux carrefours, concluait qu’un monde bien relié rendait l’activité libre inutile. Ce n’est plus le cas : un réseau de départ, même bien relié, s’engorge s’il ne se restructure pas.

**Moins le monde est relié au départ, plus elles comptent.** Sans activité libre : environ +40 % avec trois ponts, +60 à +70 % avec deux, et une dépense multipliée par quatre ou cinq avec un seul. Dans ce dernier cas, le réseau de départ est un arbre : tout le trafic passe par les mêmes carrefours.

**Moins les liaisons directes sont possibles, plus la création compte.** Avec un pont par domaine, se priver de création coûte 43 % quand les notions empruntent 30 % de leurs unités aux domaines proches, 80 % quand elles en empruntent 15 %, et multiplie la dépense par cinq quand elles n’en empruntent aucune : créer une notion est alors le seul moyen de relier deux domaines autrement que par les ponts de départ.

**Le modèle complet dépense à peu près la même chose partout**, de 3,22 à 3,36 par pas. Quel que soit le point de départ, il construit ce qu’il lui faut. Ce sont les systèmes privés d’un mécanisme qui souffrent d’un mauvais départ.

Ces lignes reposent sur 3 mondes et 100 tours chacune. Là où la dépense explose, l’erreur type est large : l’ordre de grandeur est sûr, le chiffre ne l’est pas.

### 5.6 La taille du monde

<!-- AUTO:TAILLE -->
| Notions | Pas par tour | Dépense par pas | dont charge des carrefours | Routes par notion | Idées reliées | Demandes passant par une idée | Sans création | Sans aucune activité libre | Sans limite aux carrefours |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 240 | 191 | 3,099 | 0,104 | 1,71 | 24 | 18,9 % | +7,5 % ± 2,9 | +34,2 % ± 3,9 | −10,5 % ± 0,4 |
| 480 | 383 | 3,152 | 0,113 | 1,76 | 64 | 27,3 % | +25,3 % ± 5,0 | +100,5 % ± 14,5 | −8,7 % ± 0,8 |
| **960** | 766 | 3,269 | 0,164 | 1,77 | 134 | 27,4 % | +79,8 % ± 16,1 | +307,7 % ± 36,9 | −10,0 % ± 0,5 |
| 1920 | 1532 | 3,287 | 0,190 | 1,75 | 292 | 31,5 % | +583,2 % ± 131,4 | +3155,3 % ± 526,8 | −9,8 % ± 1,0 |
<!-- /AUTO:TAILLE -->

**Le modèle complet dépense à peu près la même chose à toutes les tailles**, de 3,10 à 3,29 par pas, et garde le même nombre de routes par notion (1,7 à 1,8). Le nombre d’idées reliées suit la taille du monde : 24, 64, 134, puis 292 pour 1 920 notions, soit une idée pour sept à dix notions.

**Plus l’univers est vaste, plus la création et l’activité libre comptent.** Sans création : +7,5 % à 240 notions, +25 % à 480, +80 % à 960, et une dépense multipliée par sept à 1 920. Sans aucune activité libre : +34 %, puis une dépense doublée, quadruplée, et multipliée par plus de trente. Dans un univers vaste, les détours du réseau de départ s’allongent et tout le trafic se concentre sur les mêmes carrefours : un système qui ne construit rien s’y engorge de plus en plus.

**Les limites des carrefours coûtent environ 10 % à toutes les tailles** (de 8,7 à 10,5 %).

Les très gros écarts sont des ordres de grandeur. Ils reposent sur 2 ou 3 mondes par taille, et sur un coût de saturation qui croît comme le cube de la charge, ce qui est un choix de ma part.

### 5.7 Ce que coûte une liaison : le prix de la largeur, le forfait, le plafond

Avec la règle « au juste prix ». Le prix de la largeur :

<!-- AUTO:PRIX -->
| Prix de la largeur, par tour | Largeur gardée | par notion | Routes | Dépense par pas | dont tâches | dont entretien |
|---:|---:|---:|---:|---:|---:|---:|
| 0,000 | 5480 | 5,7 | 2467 | 2,256 | 1,711 | 0,428 |
| 0,067 | 5277 | 5,5 | 1895 | 2,766 | 1,888 | 0,787 |
| **0,133** | 4446 | 4,6 | 1695 | 3,269 | 2,117 | 1,066 |
| 0,266 | 3664 | 3,8 | 1531 | 4,028 | 2,406 | 1,538 |
<!-- /AUTO:PRIX -->

Le forfait par route :

<!-- AUTO:FORFAIT -->
| Forfait par route, par tour | Routes | Largeur gardée | Routes fermées par décision | Dépense par pas | dont tâches | dont entretien |
|---:|---:|---:|---:|---:|---:|---:|
| 0,000 | 1875 | 4726 | 1872 | 2,848 | 1,938 | 0,821 |
| **0,133** | 1695 | 4446 | 1801 | 3,269 | 2,117 | 1,066 |
| 0,399 | 1514 | 4215 | 1715 | 3,920 | 2,316 | 1,521 |
<!-- /AUTO:FORFAIT -->

Le plafond :

<!-- AUTO:PLAFOND -->
| Plafond, par notion | Largeur gardée | Dépense par pas | Écart |
|---:|---:|---:|---:|
| **6** | 4,6 par notion | 3,269 | référence |
| 4 | 3,9 par notion | 3,462 | +5,9 % ± 1,1 |
| 3 | 3,0 par notion | 4,055 | +24,0 % ± 0,6 |
<!-- /AUTO:PLAFOND -->

**Le prix de la largeur règle la largeur.** De zéro à deux fois le prix de départ, le système garde de 5,7 à 3,8 de largeur par notion, et de 2 467 à 1 531 routes. Les demandes coûtent alors plus cher (de 1,71 à 2,41 par pas), parce que les routes sont plus étroites. Personne ne fixe la taille du réseau : elle découle du prix.

**Le forfait règle le nombre de routes, moins nettement.** De zéro à trois fois le forfait de départ, le système garde de 1 875 à 1 514 routes, et l’entretien passe de 0,82 à 1,52 par pas.

**Le plafond est une limite de capacité.** Aux prix de départ, le système garde 4,6 de largeur par notion : un plafond de 6 ne joue pas. À 4, il commence à manquer de largeur (+5,9 % ± 1,1). À 3, la dépense monte de 24 %.

### 5.8 Les cinq règles d’entretien

Aux prix de départ, sous deux plafonds. À chaque plafond, la référence est la règle « au juste prix ».

<!-- AUTO:REGLES -->
| Règle d’entretien | Plafond 6 : dépense | routes | largeur par notion | écart à la règle « au juste prix » | Plafond 3 : dépense | routes | largeur par notion | écart à la règle « au juste prix » |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Au juste prix** | 3,269 | 1695 | 4,6 | référence | 4,055 | 1748 | 3,0 | référence |
| Érosion proportionnelle | 3,888 | 2416 | 5,7 | +18,9 % ± 0,4 | 4,195 | 1990 | 3,0 | +3,5 % ± 0,7 |
| Priorité à l’usage | 3,758 | 2337 | 5,2 | +14,9 % ± 1,6 | 4,084 | 1616 | 3,0 | +0,7 % ± 0,5 |
| La même largeur pour toutes | 3,977 | 2425 | 5,7 | +21,6 % ± 0,7 | 5,260 | 2547 | 3,0 | +29,7 % ± 0,6 |
| Élagage dur | 3,594 | 1753 | 5,2 | +9,9 % ± 0,6 | 5,186 | 1109 | 3,0 | +27,9 % ± 0,5 |
<!-- /AUTO:REGLES -->

**Sous le plafond de départ, que le système n’atteint pas avec la règle « au juste prix ».** Les quatre autres règles laissent le réseau grossir, puis reprennent de la largeur sans regarder ce que chaque route rapporte. L’érosion proportionnelle et la même largeur pour toutes gardent 2 400 routes au lieu de 1 700, et paient l’entretien de toutes : +18,9 % et +21,6 %. La priorité à l’usage fait à peine mieux (+14,9 % ± 1,6). L’élagage dur est le moins coûteux des quatre (+9,9 %) : il garde à peu près autant de routes (1 753), plus larges que nécessaire (5,2 de largeur par notion contre 4,6).

**Sous un plafond serré, le classement change.** À 3 de largeur par notion, la priorité à l’usage rejoint la règle « au juste prix » (+0,7 % ± 0,5) : quand il faut choisir, épargner ce qui sert revient à peu près au même que juger chaque route. L’érosion proportionnelle s’en approche (+3,5 %). L’élagage dur, lui, devient très coûteux (+27,9 %) : il supprime des routes entières dont le système a encore besoin. Il n’en garde que 1 109 contre 1 748, et l’effort des demandes passe de 3,04 à 4,30 par pas. La même largeur pour toutes est la pire dans les deux cas (+29,7 % à 3) : elle rabote les grandes routes, celles qui portent le trafic.

Deux politiques sont donc à écarter : donner la même largeur à toutes les routes, et supprimer d’un coup les moins utilisées quand la place manque. Le tableau de la section 5.1 donne les mêmes règles sur 6 mondes et 150 tours, sous le plafond de départ : +22 %, +15 %, +27 % et +11 %.

## 6. Ce que la maquette a changé dans le modèle

Programmer les règles a fait apparaître plusieurs défauts des rédactions successives. Tous sont corrigés dans `MODELE.md`.

1. **L’entretien.** D’abord une règle qui effaçait les sentiers, puis un budget qui ne faisait rien payer. La règle retenue fait payer chaque route, par sa largeur et par un forfait, et juge chacune sur ce qu’elle rapporte.
2. **La projection.** Il faut compter les chantiers déjà lancés ; chiffrer ce que la voie coûtera à garder ; et recalculer le coût actuel de chaque trajet au lieu de se fier au dernier coût constaté.
3. **La réserve.** Elle ne paie que si elle est rouverte au moment où un besoin se présente, et rouverte souvent. Avec un réexamen tous les six tours, réglage hérité du premier monde, la réserve coûtait 1 % de plus qu’elle ne rapportait : une idée jugée trop tôt attendait trop longtemps son second examen. Avec un réexamen à chaque tour, le système dépense 5,6 % de moins (essai sur 6 mondes de 480 notions), et se priver de la réserve coûte alors 1,5 %.
4. **L’activité libre.** Elle est une part permanente de l’activité, sous trois formes, et elle peut créer des notions (R6).
5. **La portée d’une notion créée.** Dans la version précédente, une idée pouvait se relier à n’importe quelle notion, une fois sur trois. Trois ou quatre idées devenaient alors des carrefours universels, reliées à la moitié des domaines. Une notion est maintenant portée par des unités, et ne se relie qu’à celles qui en partagent.
6. **Les limites des carrefours.** Rien ne bornait ce qu’une notion peut traiter ni distribuer. La règle R10 a été ajoutée au modèle.
7. **La création en tâtonnant.** Le modèle la décrivait déjà : « à force de relier » deux notions, une notion nouvelle se forme. Elle est maintenant en service au départ.

## 7. Ce que la maquette ne dit pas

- **Elle ne teste pas la découverte de problèmes.** Toute la valeur y est de l’effort économisé sur des demandes données. Une trouvaille qui ferait naître un but nouveau n’a pas de place dans ce monde.
- **Une idée n’y est qu’un relais.** Elle ne vaut que par les trajets qu’elle raccourcit ou qu’elle décharge. Penser une idée ne dispense pas de parcourir les notions qu’elle réunit, alors qu’un concept sert justement à cela dans un esprit.
- **Les unités ne sont qu’un critère.** Elles disent ce qui peut être relié ; elles ne calculent rien. Les routes relient des notions, pas des unités. Ce n’est pas un réseau de neurones.
- **Les notions ne fusionnent pas et ne se redécoupent pas**, alors que le modèle le prévoit.
- **La divagation suit les routes existantes.** Elle rapproche donc des notions déjà proches.
- **Rien ne presse jamais.** Le dosage du modèle sert surtout quand le temps manque ; ici, il ne réagit qu’au coût des trajets.
- **Les besoins qui disparaissent ne reviennent pas.** La consolidation, qui protège ce qui a fait ses preuves contre l’oubli, a donc peu de rôle à jouer.
- **Les limites des carrefours sont des réglages**, comme les prix de l’entretien. Leur forme (un coût qui croît comme le cube de la charge, une largeur totale bornée) est un choix de ma part.
- **La simultanéité est une convention.** Une seule demande avance par pas.
- **Une demande est une suite ordonnée.**
- **Les résultats dépendent du monde.** Les sections 5.4 à 5.6 le montrent.
- **Le monde et les règles ont été ajustés en cours de route**, par moi, en regardant les résultats. Les corrections étaient motivées par des défauts identifiés ou par des prémisses du modèle qui manquaient, mais le risque de circularité existe.
- **Le routage n’est pas une règle locale.** Le chemin le moins coûteux est calculé d’un coup, par un algorithme.

## 8. Refaire les mesures

```
node source/experiences.mjs                    toutes les expériences (trois quarts d’heure environ, sur plusieurs processus)
node source/experiences.mjs --rapide           mondes plus petits et moins nombreux, pour un essai
node source/experiences.mjs --partie=mondes    une seule partie : variantes, mondes, carrefours, prix, forfait, plafond, regles ou taille
node source/experiences.mjs --remplir          réécrit seulement les tableaux de ce document
node source/build.mjs                          régénère la page, avec les résultats de référence
```

Tout est déterministe : la même graine donne le même monde et la même histoire. Dans la page, l’onglet « Maquette » permet de changer en cours de route les parts de départ de l’activité libre, les régulateurs, les limites des carrefours, la règle d’entretien, les prix, le plafond, et le monde lui-même.
