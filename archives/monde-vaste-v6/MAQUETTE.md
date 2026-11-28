# Maquette exécutable — les règles du réseau, dans un univers vaste

Le modèle décrit des règles : une pensée tient plusieurs notions ensemble et les articule, chaque articulation prend le chemin le moins coûteux, ce qui sert s’élargit, garder une route se paie, un carrefour a ses limites, et une part de l’activité reste libre pour chercher des liaisons, en préparer d’avance, former des notions nouvelles et se régler elle-même. Cette maquette programme ces règles dans un monde simulé, pour deux usages :

- **voir** le réseau se transformer (onglet « Maquette » de la page) ;
- **mesurer** ce que chaque mécanisme apporte, en le retirant et en comparant.

C’est un jouet. Il ne dit pas si le modèle est vrai du cerveau. Il dit si ses règles tiennent debout une fois programmées, et dans quelles conditions chacune paie.

**Ce que cette version représente du modèle, et ce qu’elle n’en représente pas.** Elle a été refaite plusieurs fois, chaque fois parce qu’une prémisse du modèle manquait.

| Prémisse du modèle | Dans la maquette |
|---|---|
| Garder une liaison coûte, selon sa largeur et par sa seule existence | Oui : un prix par unité de largeur, un forfait par route, un plafond, et cinq règles d’entretien au choix, dont l’élagage |
| Beaucoup de notions, rien qui change à heure fixe | Oui : 960 notions par défaut, jusqu’à 1 920 ; chaque besoin naît et s’éteint à son rythme |
| Le système ne consacre jamais tout à une tâche : une part tâtonne, explore, divague | Oui : trois formes d’activité libre, permanentes |
| Une pensée ne relie pas deux notions : elle en articule beaucoup entre elles | Oui : une pensée tient de 3 à 16 notions, d’un à quatre domaines, par une toile d’articulations où chaque notion tient à une ou plusieurs autres. Toutes sont traitées dans le même pas. Deux limites : la toile est donnée par le monde, et tenir beaucoup de notions à la fois ne coûte rien en soi |
| L’activité libre forme des notions nouvelles, qui font le pont et s’articulent avec les autres | Oui. Une idée naît de plusieurs notions d’une pensée, et plusieurs s’y relient. Elle ne vaut pourtant ici que par les articulations qu’elle raccourcit ou qu’elle décharge |
| Les notions sont séparées : une seule notion ne peut pas les relier toutes | Oui : chaque notion est portée par quelques unités, et ne se relie qu’à celles qui en partagent |
| Un carrefour a des limites pour traiter l’information et pour la distribuer | Oui : une capacité de traitement et une capacité de distribution, pour toute notion |
| Le système mesure son ébullition intellectuelle, et la pondère | Oui : une jauge de 0 à 100, faite de cinq signes pondérés, et une pondération qui tempère ou relance la part libre |
| Couche 1 : représentations, connexions, plasticité, restructuration, consolidation, entretien, réserve | Oui, sauf la fusion et le redécoupage des notions |
| Couche 3 : curiosité, dosage, jauge d’ébullition, métacognition, méta-apprentissage, métaplasticité, ressources limitées | Oui, chacune sous une forme simple (section 3) |
| Couche 2 : assemblage, routage, exploration ; projection en arbre, évaluation, tri des pistes, action, test, retour d’expérience | En partie : l’assemblage, le routage, l’exploration, une projection chiffrée et l’anticipation. Pas l’arbre des idées, ni le tri, ni l’action et son retour |
| Une trouvaille fait naître des questions nouvelles | Non. C’est la limite principale (section 7) |

Les versions précédentes sont archivées : `archives/petit-monde` (24 notions), `archives/monde-vaste-v4` (480 notions, sans unités ni régulation ni limites aux carrefours) et `archives/monde-vaste-v5` (960 notions, où une demande était une file de quatre notions parcourues l’une après l’autre).

Pour une explication pas à pas, avec des schémas : onglet « Maquette » de la page, bloc « Comprendre la maquette ».

## Les mots de la maquette

| Mot | Sens |
|---|---|
| Notion | Un point du schéma : une connaissance. Le monde en compte 960 par défaut. |
| Unité | Ce qui porte une notion. Chaque notion en a 6. Deux notions qui partagent une unité peuvent être reliées directement ; les autres, non. |
| Domaine | Douze notions qui vont ensemble : elles partagent une unité. Il y en a 80, répartis sur une sphère. |
| Pensée | Plusieurs notions à tenir ensemble, et les articulations qu’il faut faire entre elles. De 3 à 16 notions, d’un à quatre domaines. |
| Articulation | Deux notions d’une pensée qui doivent se tenir. Une pensée de sept notions en demande huit en moyenne. |
| Toile | L’ensemble des articulations d’une pensée. Une notion y tient à une ou plusieurs autres : 2,3 en moyenne, parfois sept. |
| Besoin | Une pensée que le monde demande régulièrement. Il naît, dure, décline et disparaît. |
| Demande | Ce qui arrive à un pas donné : une pensée à faire, celle d’un besoin ou une pensée inédite. |
| Notion de passage | Une notion par laquelle une articulation passe, sans faire partie de la pensée. |
| Carrefour | Toute notion par laquelle des articulations passent sans s’y arrêter. Au départ, c’est la première notion de chaque domaine. |
| Route, voie, liaison | Une association entre deux notions. |
| Largeur | L’état d’une route, de 0 à 4. Plus elle est large, moins elle coûte à traverser, et plus elle coûte à garder. |
| Solidité | Ce qu’une route a gagné à force de servir, de 0 à 1. Une route solide s’érode moins vite. |
| Pas | L’instant élémentaire de la simulation : une pensée entière, avec toutes ses articulations, et l’activité libre qui l’accompagne. |
| Tour | Le nombre de pas qu’il faut pour que chaque besoin habituel revienne une fois en moyenne : 290 pas dans le monde de départ. Les durées et les prix sont donnés en tours. |
| Trafic | Le nombre d’articulations que le monde demande, par notion et par tour : 2,1. C’est lui qui fixe le nombre de besoins : à trafic égal, des pensées plus amples sont moins nombreuses. |
| Foyer | Le domaine qui concentre une part des pensées à un moment donné : le fil dominant. Il se déplace. |
| Effort | Ce que coûte une pensée : pour chacune de ses articulations, les routes traversées, plus la traversée des carrefours chargés. C’est l’unité de mesure de toute la maquette. |
| Dépense | Tout ce que le système dépense à un pas, en unités d’effort : la pensée, l’activité libre, les chantiers et l’entretien. |
| Charge | Le nombre de passages qu’une notion traite par tour. |
| Capacité de traitement | La charge qu’une notion supporte sans peine. Au-delà, elle ralentit tout ce qui passe par elle. |
| Capacité de distribution | La largeur totale des routes qu’une même notion peut entretenir. |
| Activité libre | La part de l’activité qui ne répond pas à la pensée du moment. Elle prend trois formes. |
| Tâtonner | Chercher de quoi raccourcir une articulation qui revient et qui passe par un détour. |
| Explorer | Essayer une liaison entre deux notions quelconques, sans raison. |
| Divaguer | Partir d’une notion qui vient de servir, suivre ses routes, puis se demander si le départ et l’arrivée iraient ensemble. |
| Notion créée, idée | Une notion que le système forme lui-même, avec quelques unités prises aux notions d’une pensée qu’il n’arrivait pas à articuler. |
| Pont, travée, nœud | Une idée reliée à deux notions fait un pont entre elles ; chacune de ses routes est une travée. Avec trois routes ou plus, c’est un nœud où plusieurs notions s’articulent. |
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
| Jauge d’ébullition | Une lecture, de 0 à 100, de l’activité qui cherche et qui invente. |
| Signe | Une des cinq mesures que la jauge réunit : agitation, naissances, trouvailles, chantiers, étonnement. Chacun a un poids. |
| Pondération | Le régulateur qui tient la jauge autour d’un niveau visé : il tempère toute la part libre quand elle le dépasse, la relance quand elle est en dessous. |
| Indice | Un signal qui annonce un besoin à naître, à tort ou à raison. |
| Témoin | Dans la page, un système jumeau sans aucune activité libre : il consacre tout aux pensées demandées. |
| Monde | Un tirage au hasard : quelles unités, quels besoins. |
| Variante | Le modèle complet privé d’un mécanisme, ou réglé autrement, pour mesurer ce que cela change. |

## 1. Ce que la maquette dit, en bref

Dans le monde de départ : 960 notions en 80 domaines, peu reliés au début ; des notions portées par des unités ; des carrefours limités ; des pensées de 6,6 notions en moyenne, tenues par 7,4 articulations.

- **Une pensée est une toile, et elle tient.** En moyenne, une pensée réunit 6,6 notions de 1,6 domaine et en traverse 2,3 autres. Une articulation coûte 0,58 dans un domaine et 1,46 entre deux domaines. À trafic égal, des pensées complexes ne coûtent pas plus cher par articulation que des pensées simples (section 5.2).
- **Plus les pensées sont complexes, plus les idées deviennent des nœuds.** Dans un monde de paires, 9 % des idées reliées ont trois routes ou plus. Dans un monde de files de quatre notions, 19 %. Dans le monde de départ, 37 % ; dans un monde de toiles serrées, 46 %. Une idée n’y est plus un pont entre deux notions : plusieurs s’y tiennent.
- **Créer des notions est le premier levier.** Sans création, la dépense monte de 76 % (± 6). Entre domaines éloignés, rien d’autre ne peut raccourcir une articulation ni décharger un carrefour.
- **Les idées utiles naissent d’un problème qui revient.** Sans tâtonnement, +26 %. L’exploration au hasard ne change rien de mesurable ; la divagation, telle qu’elle est programmée, coûte un peu plus qu’elle ne rapporte (0,8 % ± 0,3). Ces deux résultats contredisent le modèle ; la section 7 dit ce qui, dans la maquette, peut les expliquer.
- **Aucune idée ne relie tout.** Une idée reliée touche 2,3 domaines en moyenne, 4 au plus, sur 80. Il en faut environ 90 en même temps, et près d’une pensée sur trois passe par l’une d’elles.
- **Sans aucune activité libre, le réseau s’engorge** : la dépense est multipliée par quatre.
- **La jauge d’ébullition se lit à 50 quand le système se règle seul, et ce niveau est le moins coûteux.** Le forcer vers le calme coûte de 1 à 2 %, vers le bouillonnement de 3 à 5,5 %. La pondération ne change rien de mesurable au réglage de départ ; elle fait gagner 7 % quand la part libre est réglée dix fois trop haut (section 5.5).
- **Les limites des carrefours coûtent 10 % et répartissent le trafic.** C’est sous ces limites que la création compte le plus : sur une mesure plus courte, s’en priver coûte 88 % avec elles, 22 % sans.
- **La régulation rapporte 3,5 %.** Le réglage appris des parts libres en fait l’essentiel (2,2 %), la métacognition 0,9 %. Le dosage selon le contexte, la curiosité, la métaplasticité et la pondération ne changent rien de mesurable ici, pas plus que la consolidation.
- **Construire avant le trafic paie** (+15 % sans projection ni chantiers), fermer les routes inutiles aussi (2,5 %). L’anticipation sur indices ne change rien de mesurable. La réserve non plus, tant que la pondération est en service (section 5.4).
- **Juger chaque route sur ce qu’elle rapporte reste la meilleure règle d’entretien.** Les quatre autres coûtent de 9 à 27 % de plus. Sous un plafond serré, l’élagage dur coûte 19 % de plus et la même largeur pour toutes 30 %.
- **Plus l’univers est vaste, plus tout cela compte.** Le modèle complet dépense à peu près la même chose de 240 à 1 920 notions. Sans création, il dépense 10 % de plus à 240 notions, et sept fois plus à 1 920.

Ces résultats tiennent dans les neuf mondes essayés (section 5.7). Ils dépendent en revanche des limites données aux carrefours, qui sont un réglage de ma part : sans elles, la création vaut quatre fois moins.

## 2. Le monde

- **960 notions en 80 domaines** de douze, répartis sur une sphère. La taille se règle : les mesures vont de 240 à 1 920 notions.
- **Les unités.** Chaque domaine a 16 unités à lui. Chaque notion est portée par 6 unités : la première de son domaine, commune à toutes ses notions, et cinq autres tirées au hasard dans son domaine ou, une fois sur sept environ, empruntées à l’un des quatre domaines les plus proches.
- **Ce qui peut être relié.** Deux notions peuvent être reliées directement si elles partagent au moins une unité, et seulement dans ce cas. Dans un domaine, c’est toujours possible, et connu. Entre deux domaines proches, c’est possible pour une paire de notions sur neuf environ. Entre deux domaines éloignés, jamais. Sur l’ensemble des paires de notions de domaines différents, 0,7 % sont reliables. Le système ne sait pas lesquelles : il doit les rapprocher pour le découvrir. Un essai coûte 0,2.
- **Une pensée** a trois choses.
  - *Ses notions* : 3 au moins, 7 en moyenne au réglage, 16 au plus (6,6 en moyenne dans les mesures, parce qu’un domaine n’en compte que douze).
  - *Ses domaines* : un seul pour deux besoins sur trois ; sinon deux, parfois trois, rarement quatre (trois chances sur dix d’en ajouter un, à chaque fois). La moitié des domaines ajoutés sont voisins du précédent, les autres sont quelconques, parfois très éloignés.
  - *Sa toile* : quelles notions s’articulent avec quelles autres. Chaque notion s’articule d’abord avec une de celles qui la précèdent : la précédente une fois sur deux, sinon une autre, de son domaine si possible. Cela tient la pensée d’un seul tenant : c’est un arbre. Puis des articulations s’ajoutent entre notions qui n’étaient pas encore articulées, quatre pour dix notions en moyenne. Une notion tient ainsi à 2,3 autres en moyenne, à sept au plus.
- **Une demande** présente une pensée. Le système fait chacune de ses articulations par le chemin le moins coûteux parmi les liaisons qu’il connaît, toutes dans le même pas.
- **L’effort** d’une pensée additionne, pour chaque articulation, les liaisons traversées et la traversée des carrefours chargés (voir plus bas). Une liaison de largeur `w` se parcourt à la vitesse `0,25 + 1,1 × w^0,8` et coûte l’inverse. Une autoroute (largeur 4) coûte 0,28 ; un sentier (largeur 1) 0,74 ; une liaison connue mais sans route, qu’il faut improviser, coûte 4.
- **Au départ**, dans chaque domaine, la première notion est reliée à toutes les autres et les autres forment un anneau : 22 routes de largeur 1,5. Entre domaines, un pont de largeur 2 relie chaque carrefour à celui du domaine le plus proche, et quelques ponts de plus assurent que tout se tienne : 79 ponts pour 80 domaines. C’est un arbre : entre deux domaines, il n’y a qu’un chemin, souvent long. Presque tout reste à construire. On peut aussi partir de deux ou de trois ponts par domaine.
- **Les besoins.** Le monde demande 2,1 articulations par notion et par tour. Avec des pensées de cette ampleur, cela fait 273 besoins : 183 dans un seul domaine, 90 entre plusieurs. Chacun a un poids tiré entre 0,5 et 1,5.
- **Rien ne change à heure fixe.** Chaque besoin a sa durée de vie : 84 tours en moyenne entre domaines (de 42 à 126), quatre fois plus dans un domaine. Il monte pendant le premier dixième de sa vie, décline pendant le dernier, et un successeur naît dans le même domaine quand il s’éteint.
- **Les indices.** Pendant les 8 tours qui précèdent la naissance d’un besoin entre domaines, le monde émet 6 indices en moyenne. Sept sur dix désignent une articulation de la pensée à naître, entre deux domaines ; les autres une paire quelconque.
- **Le foyer.** À chaque instant, un domaine est le foyer de l’activité. Il change en moyenne tous les 2 tours, pour un domaine tiré au hasard.
- **Les demandes.** À chaque pas : 40 fois sur 100, un besoin qui touche le foyer ; 6 fois sur 100, une pensée inédite, dont les notions viennent de domaines pris au hasard ; sinon, un besoin quelconque. Les tirages ne tiennent pas compte de ce que fait le système.
- **L’entretien.** Garder une route coûte 0,133 d’effort par tour et par unité de largeur, plus un forfait de 0,133 par tour. La largeur totale est plafonnée à 6 par notion.
- **Les carrefours.** Une notion traite 60 passages par tour sans peine, et ne peut entretenir plus de 30 de largeur de routes en tout.

Trois conventions sont à connaître.

**Le pas et le tour.** Un pas traite une pensée entière : toutes ses notions, toutes ses articulations. Ce qui se passe « en même temps » dans un cerveau devient ici la succession rapide de pensées entières. En un tour, le monde de départ présente 290 pensées, soit environ 1 900 notions réunies et 2 150 articulations. Compter en tours garde les mêmes prix et les mêmes durées quelle que soit la taille du monde, et quelle que soit l’ampleur des pensées.

**Le trafic est fixé, pas le nombre de besoins.** Si l’on demande des pensées plus amples, le monde en compte moins, pour que le nombre d’articulations par tour reste le même. C’est ce qui permet de comparer des mondes de pensées simples et de pensées complexes (section 5.2). Avec des pensées de deux notions, le même monde compte 2 016 besoins ; avec des files de quatre notions, 714, ce qui redonne à peu près le monde de la version précédente.

**Ce sont des choix de ma part, pas des mesures.** La forme du réseau de départ, le nombre d’unités et la part d’unités empruntées, l’ampleur des pensées et la densité de leur toile, la part des besoins lointains, les capacités des carrefours, les prix, les poids et les références de la jauge. Plusieurs de ces choix décident du résultat ; les sections 5.2 et 5.5 à 5.8 les font varier.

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

**R8 — Réserve.** Une liaison trouvée mais non construite reste connue, comme une route fermée, comme une idée dont le pont ne valait pas son entretien. Quand une articulation pénible revient, le système réexamine ce qu’il a en réserve entre les deux domaines concernés, au plus une fois par tour pour une même liaison. Sans réserve, tout cela est oublié. Se souvenir ne coûte rien dans la maquette.

### Couche 2 — la circulation

**R1 — Assemblage et routage.** Une pensée arrive : ses notions, et sa toile d’articulations. Le système tient toutes les notions ensemble et fait chaque articulation par le chemin le moins coûteux : les liaisons traversées, plus la traversée des carrefours chargés (R10). Toutes les articulations sont faites dans le même pas.

**R6 — Activité libre.** Trois formes.

*Tâtonner.* Quand une articulation déjà rencontrée a dû emprunter au moins deux liaisons, le système cherche mieux, une fois sur deux au départ. Entre deux domaines : il réexamine d’abord ce qu’il a en réserve (les liaisons connues entre ces deux domaines, puis les idées qui touchent les deux) ; à défaut, il essaie la liaison directe entre les deux bouts ; si elle a déjà été essayée, une liaison qui garde l’un des deux bouts, vers une autre notion du domaine d’en face ou vers une idée qui y mène déjà. Si rien n’est possible, il peut former une notion nouvelle. Dans un domaine, la liaison directe est connue : il refait seulement le calcul de la projection.

*Explorer.* Pour chaque articulation d’une pensée, il a 0,7 % de chances, au départ, d’essayer en plus une liaison entre deux notions quelconques, idées comprises : une quinzaine d’essais par tour.

*Divaguer.* Pour chaque articulation, il a 3 % de chances, au départ, de partir en plus pour une marche libre : une soixantaine par tour. Il part d’une des cent dernières notions traversées, et suit ses routes : à chaque notion, il prend une route au hasard, d’autant plus volontiers qu’elle est large, sans revenir sur ses pas. La marche compte au moins deux routes, trois en moyenne, et coûte l’effort de ses traversées. À l’arrivée, il se demande si le départ et l’arrivée iraient ensemble.

*Créer.* Quand un rapprochement échoue parce que les deux notions n’ont aucune unité en commun, il donne naissance, trois fois sur dix au départ, à une notion nouvelle. Elle coûte 0,6 d’effort.

- Elle est portée par 6 unités, comme toute notion, prises une à une, tour à tour, aux notions réunies. Pour un tâtonnement : d’abord les deux notions qu’il fallait articuler, puis celles qui s’articulent avec elles dans la pensée, puis les autres. Pour un essai au hasard : ses deux notions. Pour une marche : toutes celles qu’elle a traversées.
- Elle peut être reliée aux notions qui partagent ses unités : celles dont elle est née, et leurs voisines. À rien d’autre. Plus elle réunit de choses, moins elle garde de chacune : née de deux notions, elle tient trois unités de chacune ; née de six, une seule.
- Elle fait d’abord le pont entre les deux notions rapprochées, en deux travées. Dès que ces deux travées sont en chantier, le système juge une à une les travées vers les autres notions dont elle est née (au plus une par domaine tant qu’un chantier y mène). Plus tard, d’autres notions s’y relient en tâtonnant.
- Elle devient une notion à part entière : les pensées passent par elle, les marches aussi, et elle peut entrer dans une idée nouvelle.
- Elle ne coûte rien tant qu’elle n’a pas de route. Une idée restée 42 tours sans aucune route est oubliée (5 tours sans la réserve). La mémoire des idées a une taille : une idée pour deux notions du monde, soit 480.

**R5 — Projection et chantier.** Une liaison trouvée ou réexaminée est évaluée :

```
V = B − C − R
B : effort économisé sur les articulations rencontrées au moins deux fois et sur les besoins annoncés, sur 21 tours, charge des carrefours comprise
C : coût du chantier (0,5 par unité de largeur construite)
R : ce que la voie coûtera à garder sur 21 tours : sa largeur et son forfait
```

Si `V` dépasse de 25 % la somme `C + R`, un chantier s’ouvre et la voie se construit à raison de 0,57 de largeur par tour, sans attendre le trafic. Une voie ne se construit pas si l’un de ses bouts a atteint sa capacité de distribution. Une idée est d’abord jugée comme un pont : ses deux travées ensemble, avec deux largeurs à payer et deux forfaits.

**R5 — Anticipation.** À chaque indice, le système tâtonne entre les deux notions désignées et évalue ce qu’il trouve, en comptant le besoin annoncé parmi ses articulations. Il apprend la fiabilité de ses indices.

### Couche 3 — la régulation

**Dosage.** La part libre suit le contexte. Le système compare l’effort d’une articulation sur le dernier tour à sa moyenne sur seize tours. Des articulations 10 % plus chères que d’habitude augmentent de 20 % toute la part libre ; des articulations moins chères la réduisent. Elle reste entre la moitié et le double.

**Méta-apprentissage (R9).** À chaque tour, chaque forme d’activité libre est jugée sur ce qu’elle a rapporté et sur ce qu’elle a coûté pendant les derniers tours. Ce qu’elle a rapporté : la valeur `V` des chantiers ouverts grâce à elle. Sa part monte de 10 % si elle a rapporté plus qu’elle n’a coûté, descend de 10 % sinon. Elle ne passe jamais sous un quart du réglage de départ, la part réservée, ni au-dessus de quatre fois ce réglage. La chance de créer est réglée de la même façon.

**Curiosité.** Chaque domaine a un niveau de curiosité. Il monte quand une articulation jamais vue le concerne, quand une articulation connue coûte tout autre chose que la dernière fois, et quand une trouvaille y ouvre un chantier ; il retombe en 4 tours. L’exploration tire sa première notion dans un domaine d’autant plus volontiers qu’il intrigue, et la divagation part, entre trois notions actives, de celle dont le domaine intrigue le plus.

**Métacognition.** Deux jugements sur ses propres jugements. Quand une voie construite passe pour la première fois en revue, le système compare ce qu’elle fait gagner à ce que sa projection en attendait, et corrige d’autant le bénéfice de ses projections suivantes. Et après 8 essais manqués entre deux domaines, sans un seul réussi, il cesse d’y chercher une liaison directe.

**Métaplasticité.** Une voie neuve s’élargit une fois et demie plus vite que la plasticité de base, une voie solide deux fois moins vite.

**R11 — Jauge d’ébullition.** À chaque pas, le système lit cinq signes, lissés sur 2 tours :

| Signe | Ce qu’il mesure | Poids | Vaut 50 sur 100 à |
|---|---|---:|---:|
| Agitation | La part de l’effort passée en activité libre | 20 % | 1,4 % de l’effort |
| Naissances | Les notions nouvelles | 25 % | 1,2 par tour pour 100 notions |
| Trouvailles | Les liaisons trouvées | 15 % | 0,25 par tour pour 100 notions |
| Chantiers | Les routes mises en construction | 20 % | 0,9 par tour pour 100 notions |
| Étonnement | Les articulations nouvelles, ou qui coûtent tout autre chose que la dernière fois (20 % d’écart) | 20 % | 6 % des articulations |

```
note d’un signe = x / (x + référence)        0,5 à la référence, 0,75 au triple, 0,25 au tiers
jauge           = 100 × moyenne des notes, pondérée par les poids
```

Les références ont été calibrées pour que le modèle complet, sans pondération, se lise à 50 en moyenne dans le monde de départ. 50 n’est donc pas « le bon niveau » : c’est celui où ce système se place de lui-même dans ce monde. La jauge ne change rien par elle-même.

**R11 — Pondération.** Elle tient la jauge autour d’un niveau visé : 50, à 15 points près. Tant que la jauge reste dans cette zone, elle ne touche à rien. Au-dessus, elle réduit toute la part libre (tâtonner, explorer, divaguer, créer) d’un même facteur ; en dessous, elle l’augmente. Un écart de 10 points au-delà de la zone change ce facteur de 20 % par tour. Il reste entre un dixième et huit.

**R10 — Limites des carrefours (ressources limitées).** Elles valent pour toute notion, créée ou non.

```
traiter :     effort ajouté à chaque passage par une notion = 0,25 × (charge / 60)³
distribuer :  largeur totale de ses voies ≤ 30
```

La charge d’une notion est le nombre de passages par tour qui la traversent sans s’y arrêter, mesuré sur deux tours. À la moitié de sa capacité, un passage coûte 0,03 de plus ; à sa capacité, 0,25 ; au double, 2. Quand la largeur totale des voies d’une notion dépasse sa limite, toutes ses voies cèdent la même fraction, et aucune voie nouvelle ne peut s’y raccorder.

**Non simulé.** L’arbre des idées et le tri des pistes (R7), l’action, le test et le retour d’expérience, la fusion et le redécoupage des notions. Une limite à ce qu’une pensée peut tenir à la fois (la mémoire de travail), que le modèle prévoit : ici, tenir seize notions ne coûte rien de plus que la somme de leurs articulations.

## 4. Protocole

<!-- AUTO:PROTOCOLE -->
Tous les mondes ont 960 notions en 80 domaines, sauf dans le tableau des tailles. Tableau des variantes : 6 mondes, 150 tours par monde. Autres tableaux : 3 mondes, 100 tours. Tous les tours sont comptés, y compris ceux du début, où le réseau se construit. Monde de départ : 1 pont par domaine au départ ; chaque notion est portée par 6 unités, dont 15 % empruntées en moyenne à un domaine proche ; une pensée réunit de 3 à 16 notions (7 en moyenne au réglage, un peu moins en pratique parce qu’un domaine n’en compte que 12), d’un à 4 domaines, tenues par une toile d’articulations ; le monde demande 2,1 articulations par notion et par tour ; le foyer prend 40 % des demandes. Système de départ : pour chaque articulation, il a 3,0 % de chances de partir en plus pour une marche libre et 0,7 % d’essayer une liaison au hasard ; il tâtonne une fois sur deux quand une articulation qui revient fait un détour, et un rapprochement impossible donne naissance à une notion 30 % du temps ; ces quatre parts sont ensuite réglées par le système lui-même, et la pondération tient sa jauge d’ébullition à 50 ± 15. Une unité de largeur coûte 0,133 d’effort par tour, chaque route un forfait de 0,133, et la largeur totale est plafonnée à 6 par notion. Une notion traite 60 passages par tour sans peine, et ne peut entretenir plus de 30 de largeur de voies. Dans un même monde, toutes les variantes vivent exactement la même suite de pensées et d’indices. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type. Dans chaque tableau, la ligne en gras est le réglage de départ.
<!-- /AUTO:PROTOCOLE -->

La dépense par pas additionne quatre postes : l’effort de la pensée demandée, l’activité libre (essais, marches, notions créées), les chantiers (construction et projections) et l’entretien. Moins, c’est mieux. Un pas étant une pensée entière, la dépense par pas vaut à peu près 2,5 fois celle de la version précédente, où une demande comptait 2,8 trajets : rapportée à une articulation, elle est du même ordre (1,11 contre 1,16).

**Lire un écart.** `+5 %` : la variante dépense 5 % de plus que le modèle complet, donc le mécanisme retiré rapportait. `−5 %` : elle dépense moins, donc il coûtait plus qu’il ne rapportait, ou bien c’est une contrainte qu’on a levée. Un écart plus petit que deux fois son erreur type n’est pas un résultat.

**Deux façons de compter l’activité libre.** Comme une dépense en plus, ou comme une part d’activité qui existe de toute façon : dans ce second cas, on compare les dépenses sans le poste « activité libre ». Le tableau des variantes donne les deux.

## 5. Résultats

### 5.1 Retirer un mécanisme à la fois

<!-- AUTO:VARIANTES -->
| Variante | Dépense par pas | dont tâches | dont activité libre | dont chantiers | dont entretien | Routes | Pensées passant par une idée | Écart au modèle complet | Le même, sans compter l’activité libre | Mondes où elle fait moins bien |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Modèle complet** | 8,212 | 5,317 | 0,103 | 0,075 | 2,717 | 1582 | 31,4 % | référence | référence | — |
| Sans création de notions | 14,463 | 11,445 | 0,291 | 0,062 | 2,666 | 1485 | 0,0 % | +75,9 % ± 6,1 | +74,5 % ± 6,1 | 6 sur 6 |
| Sans création en tâtonnant | 9,320 | 6,400 | 0,150 | 0,061 | 2,708 | 1534 | 26,1 % | +13,5 % ± 0,7 | +13,1 % ± 0,8 | 6 sur 6 |
| Idées simples ponts à la naissance | 8,236 | 5,342 | 0,102 | 0,074 | 2,718 | 1586 | 31,7 % | +0,3 % ± 0,3 | +0,3 % ± 0,3 | 3 sur 6 |
| Sans divagation | 8,143 | 5,296 | 0,054 | 0,073 | 2,721 | 1580 | 31,6 % | −0,8 % ± 0,3 | −0,2 % ± 0,3 | 0 sur 6 |
| Sans exploration au hasard | 8,225 | 5,319 | 0,102 | 0,075 | 2,729 | 1584 | 31,3 % | +0,2 % ± 0,2 | +0,2 % ± 0,2 | 3 sur 6 |
| Sans tâtonnement | 10,328 | 7,268 | 0,481 | 0,024 | 2,554 | 1454 | 27,8 % | +25,8 % ± 0,8 | +21,5 % ± 0,9 | 6 sur 6 |
| Sans aucune activité libre | 32,071 | 29,816 | 0,000 | 0,000 | 2,255 | 1221 | 0,0 % | +291,3 % ± 25,1 | +296,3 % ± 25,4 | 6 sur 6 |
| Sans anticipation | 8,216 | 5,327 | 0,104 | 0,073 | 2,712 | 1576 | 31,4 % | +0,0 % ± 0,3 | +0,0 % ± 0,3 | 3 sur 6 |
| Sans réserve | 8,245 | 5,339 | 0,110 | 0,049 | 2,746 | 1645 | 32,4 % | +0,4 % ± 0,3 | +0,3 % ± 0,3 | 3 sur 6 |
| Sans projection ni chantiers | 9,426 | 6,816 | 0,157 | 0,000 | 2,453 | 1500 | 40,5 % | +14,8 % ± 0,7 | +14,3 % ± 0,6 | 6 sur 6 |
| Sans fermeture de routes | 8,415 | 5,331 | 0,108 | 0,062 | 2,914 | 1918 | 30,9 % | +2,5 % ± 0,5 | +2,5 % ± 0,5 | 6 sur 6 |
| Sans limite aux carrefours | 7,415 | 4,726 | 0,102 | 0,078 | 2,509 | 1344 | 26,0 % | −9,7 % ± 0,3 | −9,8 % ± 0,3 | 0 sur 6 |
| Sans consolidation | 8,186 | 5,326 | 0,102 | 0,076 | 2,682 | 1571 | 31,4 % | −0,3 % ± 0,2 | −0,3 % ± 0,2 | 2 sur 6 |
| Sans aucune régulation | 8,502 | 5,522 | 0,297 | 0,054 | 2,629 | 1535 | 31,2 % | +3,5 % ± 0,3 | +1,2 % ± 0,3 | 6 sur 6 |
| Sans dosage selon le contexte | 8,218 | 5,321 | 0,109 | 0,075 | 2,713 | 1580 | 31,3 % | +0,1 % ± 0,2 | +0,0 % ± 0,2 | 4 sur 6 |
| Sans méta-apprentissage | 8,390 | 5,453 | 0,204 | 0,049 | 2,684 | 1562 | 32,2 % | +2,2 % ± 0,4 | +1,0 % ± 0,4 | 6 sur 6 |
| Sans curiosité | 8,221 | 5,332 | 0,098 | 0,073 | 2,717 | 1581 | 32,2 % | +0,1 % ± 0,3 | +0,2 % ± 0,3 | 3 sur 6 |
| Sans métacognition | 8,288 | 5,454 | 0,114 | 0,068 | 2,653 | 1541 | 30,1 % | +0,9 % ± 0,3 | +0,8 % ± 0,3 | 5 sur 6 |
| Sans métaplasticité | 8,229 | 5,353 | 0,100 | 0,075 | 2,701 | 1576 | 30,9 % | +0,2 % ± 0,3 | +0,2 % ± 0,2 | 3 sur 6 |
| Sans pondération de l’ébullition | 8,210 | 5,299 | 0,120 | 0,076 | 2,716 | 1582 | 31,6 % | −0,0 % ± 0,2 | −0,2 % ± 0,2 | 2 sur 6 |
| Entretien : érosion proportionnelle | 10,153 | 6,294 | 0,101 | 0,139 | 3,620 | 2372 | 29,3 % | +23,7 % ± 0,7 | +24,0 % ± 0,7 | 6 sur 6 |
| Entretien : priorité à l’usage | 9,344 | 5,913 | 0,106 | 0,091 | 3,233 | 2183 | 30,6 % | +13,8 % ± 0,8 | +14,0 % ± 0,8 | 6 sur 6 |
| Entretien : la même largeur pour toutes | 10,454 | 6,566 | 0,102 | 0,154 | 3,632 | 2395 | 29,0 % | +27,3 % ± 0,6 | +27,7 % ± 0,6 | 6 sur 6 |
| Entretien : élagage dur | 8,965 | 5,798 | 0,100 | 0,082 | 2,984 | 1589 | 30,2 % | +9,2 % ± 0,5 | +9,4 % ± 0,6 | 6 sur 6 |
| Réseau figé | 37,571 | 35,447 | 0,000 | 0,000 | 2,124 | 1839 | 0,0 % | +358,4 % ± 26,3 | +364,2 % ± 26,7 | 6 sur 6 |
<!-- /AUTO:VARIANTES -->

<!-- AUTO:DETAIL -->
Dans le modèle complet, un monde de 960 notions compte 273 besoins habituels et 290 pas par tour. Une pensée réunit 6,6 notions en moyenne, de 1,63 domaines, et les articule par 7,4 articulations, dont 16 % entre deux domaines. Pour les faire, elle emprunte 1,98 voies par articulation et traverse 2,3 notions qui ne sont pas les siennes. Une articulation coûte 0,58 dans un domaine et 1,46 entre deux domaines. Par pas (une pensée), le système dépense 5,317 sur les tâches (dont 0,451 dus à la charge des carrefours traversés), 0,103 en activité libre (0,038 à tâtonner, 0,008 à explorer au hasard, 0,058 à divaguer ; la création de notions compte pour 0,020 dans ces trois postes), 0,075 en chantiers et projections, et 2,717 en entretien (1,992 pour la largeur, 0,725 de forfaits). L’activité libre fait 1,3 % de la dépense, l’entretien 33 %. Il garde en moyenne 4351 de largeur (4,5 par notion) sur 1582 routes, ouvre 1517 chantiers et ferme 2072 routes. En moyenne, 1,6 notions sont chargées au-delà de leur capacité de traitement, et 52 ont atteint leur limite de largeur. Toute la dépense, rapportée à une articulation : 1,105.
<!-- /AUTO:DETAIL -->

**La création de notions est le premier levier.** Sans elle, la dépense monte de 76 % (± 6). Entre domaines éloignés, aucune liaison directe n’est possible : seule une notion nouvelle peut raccourcir l’articulation. Et sans idées pour les soulager, les carrefours de départ saturent : leur charge coûte alors 4,8 par pas, dix fois plus que dans le modèle complet (0,45).

**Ce sont les idées nées d’un problème qui comptent.** Sans tâtonnement, +25,8 % ; en gardant le tâtonnement mais en lui interdisant de créer, +13,5 %. L’exploration au hasard ne change rien de mesurable (+0,2 % ± 0,2). La divagation coûte un peu plus qu’elle ne rapporte : la retirer fait économiser 0,8 % (± 0,3), et ne change rien de mesurable au reste de la dépense. Encore le système l’a-t-il réduite de lui-même à sa part réservée (section 5.4). Ce résultat contredit le modèle ; la section 7 dit ce qui, dans la maquette, peut l’expliquer.

**Faire naître les idées simples ponts ne change rien de mesurable** (+0,3 % ± 0,3). Une idée qui reçoit ses deux premières travées se relie aussitôt, si cela vaut la peine, aux autres notions dont elle est née ; mais cela n’arrive que 31 fois par monde, pour 178 idées construites. Ce sont les notions qui viennent s’y relier plus tard, en tâtonnant, qui en font des nœuds (section 5.3).

**Sans aucune activité libre, le réseau s’engorge.** La dépense est multipliée par quatre (+291 % ± 25) : rien ne se construit, tout le trafic passe par les carrefours de départ, et leur charge coûte 22 par pas. Ce chiffre dit surtout qu’un réseau qui ne se restructure pas ne tient pas sous les limites des carrefours. Sa valeur exacte dépend de la forme que j’ai donnée au coût de saturation.

**Construire avant le trafic paie** : +14,8 % sans projection ni chantiers. La fermeture de routes vaut 2,5 %. L’anticipation sur indices ne change rien de mesurable (0,0 % ± 0,3). La réserve non plus dans ce tableau (+0,4 % ± 0,3) : la section 5.4 dit pourquoi.

**La consolidation ne change rien de mesurable ici** (−0,3 % ± 0,2 sans elle). Elle ralentit l’érosion et la revue des routes qui ont beaucoup servi. Or, dans ce monde, un besoin qui disparaît ne revient pas : ces routes ne resserviront pas. Le modèle attend qu’elle rapporte ; la raison de l’écart tient au monde simulé.

**Les limites des carrefours** coûtent 10 % (section 5.6). **La régulation** est reprise en section 5.4, **la jauge d’ébullition** en section 5.5, **les règles d’entretien** en section 5.10. Un réseau figé, sans plasticité, dépense 4,6 fois plus.

### 5.2 La complexité des pensées

Six mondes, qui demandent tous le même trafic : 2,1 articulations par notion et par tour. Seule change la façon dont ces articulations sont regroupées en pensées. La part des besoins entre domaines a été réglée, monde par monde, pour que la part des articulations entre domaines reste voisine de 15 %. Dans chaque monde, la référence est le modèle complet.

<!-- AUTO:PENSEES -->
| Monde | Notions par pensée | Articulations par pensée | Domaines par pensée | Articulations entre domaines | Besoins habituels | Dépense par articulation | dans un domaine | entre deux domaines | Notions de passage par pensée | Sans création | Sans aucune activité libre |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Paires : deux notions, une articulation | 2,0 | 1,0 | 1,16 | 15,6 % | 2016 | 1,184 ± 0,013 | 0,58 | 2,01 | 1,2 | +59,7 % ± 11,0 | +326,8 % ± 8,3 |
| Files de quatre notions (la version précédente) | 3,8 | 2,8 | 1,45 | 16,0 % | 714 | 1,143 ± 0,015 | 0,60 | 1,57 | 1,9 | +44,8 % ± 6,7 | +207,8 % ± 28,0 |
| Arbres de sept notions (sans articulation en plus) | 6,8 | 5,8 | 1,86 | 15,0 % | 359 | 1,096 ± 0,009 | 0,58 | 1,43 | 2,7 | +58,3 % ± 7,4 | +225,2 % ± 47,6 |
| **Toiles de sept notions** | 6,5 | 7,3 | 1,61 | 15,6 % | 273 | 1,120 ± 0,007 | 0,60 | 1,52 | 2,3 | +88,1 % ± 16,3 | +275,9 % ± 59,3 |
| Toiles serrées de sept notions | 6,6 | 10,3 | 1,47 | 15,2 % | 200 | 1,117 ± 0,021 | 0,59 | 1,63 | 2,2 | +241,6 % ± 91,3 | +521,2 % ± 38,3 |
| Toiles amples (jusqu’à 24 notions) | 11,1 | 13,9 | 1,74 | 14,4 % | 149 | 1,114 ± 0,012 | 0,60 | 1,50 | 2,5 | +94,1 % ± 29,0 | +338,5 % ± 92,4 |
<!-- /AUTO:PENSEES -->

<!-- AUTO:PENSEES_IDEES -->
| Monde | Idées qui ont reçu une route | Routes par idée reliée | Idées à trois routes ou plus | Pensées passant par une idée | Idées traversées par pensée | Jauge d’ébullition |
|---|---:|---:|---:|---:|---:|---:|
| Paires : deux notions, une articulation | 136 | 2,11 ± 0,02 | 9 % ± 1 | 10,1 % | 0,11 | 50 |
| Files de quatre notions (la version précédente) | 188 | 2,26 ± 0,01 | 19 % ± 1 | 24,6 % | 0,29 | 51 |
| Arbres de sept notions (sans articulation en plus) | 179 | 2,42 ± 0,05 | 31 % ± 1 | 42,3 % | 0,53 | 49 |
| **Toiles de sept notions** | 128 | 2,52 ± 0,02 | 37 % ± 1 | 29,7 % | 0,41 | 47 |
| Toiles serrées de sept notions | 110 | 2,82 ± 0,06 | 46 % ± 3 | 25,7 % | 0,42 | 48 |
| Toiles amples (jusqu’à 24 notions) | 125 | 2,70 ± 0,02 | 41 % ± 1 | 37,7 % | 0,64 | 48 |
<!-- /AUTO:PENSEES_IDEES -->

**Des pensées complexes ne coûtent pas plus cher par articulation.** La dépense par articulation va de 1,10 à 1,18 dans les six mondes. Les arbres, les toiles, les toiles serrées et les toiles amples se tiennent entre 1,10 et 1,12 ; les files de quatre notions sont à 1,14 (± 0,02), ce qui n’est pas distinguable ; les paires sont à 1,18 (± 0,01), un peu au-dessus. Le réseau que le système construit sert donc aussi bien des pensées de onze notions tenues par quatorze articulations que des paires.

**Dans un domaine, une articulation coûte partout la même chose** : de 0,58 à 0,60. C’est entre deux domaines que les mondes diffèrent : de 1,43 (arbres) à 1,64 (toiles serrées), et 2,01 dans le monde de paires. Explication probable de ce dernier chiffre, que je n’ai pas isolée : dans un monde de paires, une pensée inédite est tout entière une liaison entre deux domaines pris au hasard, la plus coûteuse qui soit, alors que dans une pensée complexe la nouveauté est diluée parmi des articulations ordinaires. Je ne peux donc pas dire que la complexité, en elle-même, fait économiser de l’effort.

**Plus les pensées sont complexes, plus les idées deviennent des nœuds.** C’est le résultat net de ce tableau. Une idée reliée a 2,11 routes en moyenne dans le monde de paires, 2,26 dans celui des files, 2,42 dans celui des arbres, 2,52 dans le monde de départ, 2,70 dans celui des toiles amples et 2,82 dans celui des toiles serrées (erreurs types de 0,01 à 0,06). La part des idées qui ont trois routes ou plus passe de 9 % à 19 %, 31 %, 37 %, 41 % et 46 %. L’ordre est celui du nombre d’articulations qu’une notion a dans une pensée : plus une notion tient à d’autres, plus l’idée née autour d’elle sert à plusieurs.

**La création compte dans tous ces mondes** : s’en priver coûte de 45 à 94 % dans cinq d’entre eux, davantage encore dans le monde des toiles serrées (une dépense multipliée par trois environ, avec une erreur type très large). Se priver de toute activité libre multiplie la dépense par trois à six. Je ne vois pas de tendance nette avec la complexité : les erreurs types sont larges, parce que ces chiffres dépendent de la saturation de quelques carrefours.

Ces lignes reposent sur 3 mondes et 100 tours chacune. La ligne « files de quatre notions » correspond à la version précédente de la maquette.

### 5.3 Les notions créées

<!-- AUTO:IDEES -->
Dans le modèle complet, 1485 notions nouvelles naissent par monde en 150 tours : 730 en tâtonnant, 383 en explorant au hasard, 371 en divaguant. 178 reçoivent au moins une route (171 nées du tâtonnement, 2 de l’exploration, 4 de la divagation). En moyenne, 386 idées sont en mémoire, dont 90 reliées au réseau ; 159 fois, une notion de plus s’est révélée pouvoir s’y relier. À la fin, une idée reliée a 2,58 routes en moyenne (la plus reliée en a 6, en moyenne d’un monde à l’autre), et 40 % en ont trois ou plus : ce ne sont plus des ponts entre deux notions, mais des nœuds où plusieurs s’articulent. 31 travées de plus que les deux premières ont été ouvertes dès la naissance. 31,4 % des pensées passent par au moins une notion créée.
<!-- /AUTO:IDEES -->

Ce que chaque forme d’activité libre coûte, ce qu’elle trouve, et la part que le système lui a laissée :

<!-- AUTO:FORMES -->
| Forme d’activité libre | Dépense par pas | Essais par monde | Liaisons trouvées | Chantiers ouverts à cette occasion | Idées nées | Idées qui ont reçu une route | Part apprise, à la fin |
|---|---:|---:|---:|---:|---:|---:|---:|
| Tâtonner | 0,038 | 6079 | 314 | 1383 | 730 | 171,0 | × 4,00 |
| Explorer au hasard | 0,008 | 503 | 4 | 5 | 383 | 2,3 | × 0,25 |
| Divaguer | 0,058 | 442 | 72 | 29 | 371 | 4,2 | × 0,27 |
<!-- /AUTO:FORMES -->

**Une idée sur huit reçoit une route.** Sur 1 485 idées nées par monde, 178 sont construites. Presque toutes viennent du tâtonnement (171) : elles naissent d’une articulation qui revient, entre les notions mêmes qu’elle doit relier. L’exploration au hasard et la divagation en font naître 754 à elles deux, et 6 ou 7 seulement reçoivent une route.

**Une idée est un nœud, pas seulement un pont.** À la fin, une idée reliée a 2,6 routes en moyenne, 6 au plus, et quatre sur dix en ont trois ou plus. 159 fois par monde, une notion de plus s’est révélée pouvoir s’y relier. Dans un monde de files de quatre notions, comme celui de la version précédente, deux idées sur dix seulement ont trois routes (section 5.2).

**Aucune ne devient un carrefour universel.** Dans trois mondes, après 150 tours, 81 à 100 idées ont au moins une vraie route. Elles touchent 2,3 domaines en moyenne : deux pour deux idées sur trois, trois pour presque toutes les autres, quatre au plus, sur 80 domaines. C’est la conséquence directe des unités : une idée ne tient que six unités, prises aux notions dont elle est née. Une idée traite 2 à 3 passages par tour en moyenne, 72 au plus.

**Il en faut donc beaucoup.** En moyenne, 90 idées sont reliées au réseau en même temps, et 31,4 % des pensées passent par l’une d’elles au moins.

**Ce que la création ne fait pas ici.** Une idée ne raccourcit que des articulations, et ne décharge que des carrefours. Elle ne dispense pas de parcourir les notions qu’elle réunit, et elle n’ouvre aucune question nouvelle (section 7).

### 5.4 La régulation

<!-- AUTO:REGULATION -->
Dans le modèle complet, la dose de la part libre vaut en moyenne 0,91 fois le réglage de départ. À la fin, le système a multiplié la part du tâtonnement par 4,00, celle de l’exploration au hasard par 0,25, celle de la divagation par 0,27 et la chance de créer par 4,00. Il a vérifié 1329 projections par monde : les routes construites donnent en moyenne 0,98 fois ce qu’il en attendait. Il a cessé de chercher une liaison directe entre 193 paires de domaines. Sa jauge d’ébullition vaut 48 en moyenne ; la pondération a multiplié la part libre par 0,81 en moyenne, et la jauge a passé 6 % du temps à plus de 15 points du niveau visé.
<!-- /AUTO:REGULATION -->

**Ce que le système règle de lui-même.** Il pousse au maximum les deux formes qui rapportent : le tâtonnement et la création, toutes deux à quatre fois leur réglage de départ. Il réduit les deux autres, l’exploration au hasard et la divagation, à leur part réservée, un quart du réglage de départ. Il retrouve ainsi ce que les mesures de la section 5.1 montrent de l’extérieur.

**Ce que la régulation rapporte.** Retirer les six régulateurs à la fois coûte 3,5 % (± 0,3). Deux d’entre eux comptent : sans méta-apprentissage, +2,2 % (± 0,4) ; sans métacognition, +0,9 % (± 0,3). Les quatre autres ne changent rien de mesurable : dosage +0,1 % (± 0,2), curiosité +0,1 % (± 0,3), métaplasticité +0,2 % (± 0,3), pondération de l’ébullition 0,0 % (± 0,2).

**D’où vient le gain.** Le méta-apprentissage économise surtout l’activité libre qui ne rapportait pas : sans lui, elle coûte 0,204 par pas au lieu de 0,103. La métacognition fait deux choses, que je n’ai pas séparées : elle corrige les projections (les routes construites donnent 0,98 fois ce que leur projection en attendait : les projections sont à peu près justes), et elle fait cesser la recherche d’une liaison directe entre 193 paires de domaines par monde, où le système tournait en rond.

**La réserve et la pondération.** Dans le tableau des variantes, se priver de la réserve ne coûte que 0,4 % (± 0,3), ce qui n’est pas mesurable. Dans la version précédente, elle valait 1,3 %. Une mesure à part (6 mondes, 100 tours) montre ce qui a changé. Sans réserve, le système oublie ce qu’il a trouvé et le retrouve sans cesse : sa jauge d’ébullition monte de 51 à 65. Quand la pondération est coupée, cet oubli coûte 1,5 % (± 0,4). Quand elle est en service, elle tempère la part libre (× 0,36 en moyenne), la jauge redescend à 59, et l’oubli ne coûte plus que 0,6 % (± 0,4). L’écart entre ces deux chiffres n’est pas lui-même établi (0,9 ± 0,6) ; il va dans le sens attendu.

**Pourquoi quatre régulateurs ne se voient pas.** Les raisons tiennent au monde simulé. Rien n’y presse jamais, alors que le dosage du modèle sert surtout à réduire l’exploration quand le temps manque. Une trouvaille n’y vaut que par les articulations qu’elle raccourcit : la curiosité ne peut pas y mener à une question nouvelle, et l’exploration qu’elle oriente est déjà réduite au minimum. La métaplasticité change la vitesse à laquelle une route s’élargit, pas la largeur où elle se stabilise. Et la pondération n’a rien à corriger quand la part libre est déjà bien réglée (section 5.5).

### 5.5 La jauge d’ébullition

Les cinq signes, dans le modèle complet :

<!-- AUTO:SIGNES -->
| Signe | Poids dans la jauge | Référence (vaut 50 sur 100) | Valeur moyenne, modèle complet | Note moyenne sur 100 |
|---|---:|---:|---:|---:|
| Agitation | 0,20 | 1,40 % de l’effort | 1,27 % de l’effort | 46 |
| Naissances | 0,25 | 1,20 par tour pour 100 notions | 1,04 par tour pour 100 notions | 45 |
| Trouvailles | 0,15 | 0,25 par tour pour 100 notions | 0,28 par tour pour 100 notions | 49 |
| Chantiers | 0,20 | 0,90 par tour pour 100 notions | 1,05 par tour pour 100 notions | 49 |
| Étonnement | 0,20 | 6,0 % des articulations | 7,1 % des articulations | 51 |
<!-- /AUTO:SIGNES -->

La jauge, variante par variante :

<!-- AUTO:EBULLITION -->
| Variante | Jauge moyenne | Agitation | Naissances | Trouvailles | Chantiers | Étonnement | Pondération moyenne de la part libre | Dépense : écart au modèle complet |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Modèle complet** | 48 | 46 | 45 | 49 | 49 | 51 | × 0,81 | référence |
| Sans création de notions | 39 | 56 | 0 | 53 | 45 | 54 | × 3,90 | +75,9 % ± 6,1 |
| Sans création en tâtonnant | 50 | 51 | 51 | 54 | 45 | 51 | × 0,97 | +13,5 % ± 0,7 |
| Idées simples ponts à la naissance | 47 | 46 | 45 | 48 | 49 | 51 | × 0,83 | +0,3 % ± 0,3 |
| Sans divagation | 44 | 31 | 46 | 45 | 48 | 50 | × 1,58 | −0,8 % ± 0,3 |
| Sans exploration au hasard | 46 | 46 | 39 | 48 | 49 | 51 | × 0,93 | +0,2 % ± 0,2 |
| Sans tâtonnement | 55 | 75 | 52 | 60 | 39 | 53 | × 0,80 | +25,8 % ± 0,8 |
| Sans aucune activité libre | 12 | 0 | 0 | 0 | 0 | 59 | × 7,82 | +291,3 % ± 25,1 |
| Sans anticipation | 48 | 46 | 46 | 48 | 48 | 51 | × 0,90 | +0,0 % ± 0,3 |
| Sans réserve | 57 | 47 | 62 | 83 | 48 | 50 | × 0,34 | +0,4 % ± 0,3 |
| Sans projection ni chantiers | 41 | 53 | 35 | 76 | 0 | 52 | × 1,87 | +14,8 % ± 0,7 |
| Sans fermeture de routes | 46 | 47 | 45 | 48 | 43 | 49 | × 0,83 | +2,5 % ± 0,5 |
| Sans limite aux carrefours | 45 | 48 | 45 | 47 | 40 | 45 | × 1,00 | −9,7 % ± 0,3 |
| Sans consolidation | 48 | 46 | 45 | 48 | 49 | 51 | × 0,84 | −0,3 % ± 0,2 |
| Sans aucune régulation | 56 | 71 | 51 | 64 | 47 | 51 | × 1,00 | +3,5 % ± 0,3 |
| Sans dosage selon le contexte | 48 | 48 | 47 | 49 | 49 | 51 | × 0,81 | +0,1 % ± 0,2 |
| Sans méta-apprentissage | 50 | 62 | 38 | 54 | 48 | 51 | × 0,76 | +2,2 % ± 0,4 |
| Sans curiosité | 47 | 45 | 44 | 50 | 49 | 51 | × 0,78 | +0,1 % ± 0,3 |
| Sans métacognition | 48 | 48 | 44 | 52 | 47 | 51 | × 0,77 | +0,9 % ± 0,3 |
| Sans métaplasticité | 47 | 45 | 44 | 49 | 49 | 51 | × 0,79 | +0,2 % ± 0,3 |
| Sans pondération de l’ébullition | 50 | 50 | 49 | 50 | 49 | 50 | × 1,00 | −0,0 % ± 0,2 |
| Entretien : érosion proportionnelle | 48 | 40 | 44 | 45 | 68 | 45 | × 0,75 | +23,7 % ± 0,7 |
| Entretien : priorité à l’usage | 48 | 44 | 44 | 47 | 59 | 49 | × 0,77 | +13,8 % ± 0,8 |
| Entretien : la même largeur pour toutes | 48 | 40 | 43 | 45 | 69 | 44 | × 0,75 | +27,3 % ± 0,6 |
| Entretien : élagage dur | 48 | 43 | 44 | 47 | 57 | 50 | × 0,76 | +9,2 % ± 0,5 |
| Réseau figé | 11 | 0 | 0 | 0 | 0 | 55 | × 7,82 | +358,4 % ± 26,3 |
<!-- /AUTO:EBULLITION -->

**Ce que la jauge lit.** Dans le modèle complet, elle vaut 48 en moyenne (50 quand la pondération est coupée : c’est ainsi qu’elle a été calibrée), et monte jusqu’à 60 après les premiers tours. Elle est plus haute au début, quand tout est à construire, puis redescend. Sans aucune activité libre, elle tombe à 12 : il ne reste que l’étonnement, qui vient du monde. Sans création, 39. Sans réserve, 57 : le système retrouve sans cesse ce qu’il a oublié. Sans aucune régulation, 56. Sans tâtonnement, 55 : privé de sa meilleure forme de recherche, le système pousse les autres.

**Une ébullition plus haute n’est pas une meilleure ébullition.** Les variantes qui dépensent le plus ne sont ni les plus calmes ni les plus agitées. La jauge mesure une quantité d’activité, pas ce qu’elle vaut.

Que se passe-t-il si l’on force le niveau ? Ici la pondération tient la jauge à un niveau visé, à 5 points près. La référence est le système sans pondération, qui trouve son niveau tout seul.

<!-- AUTO:NIVEAUX -->
| Pondération | Jauge obtenue | Pondération moyenne de la part libre | Dépense par pas | dont activité libre | Idées nées | Idées qui ont reçu une route | Écart à « sans pondération » |
|---|---:|---:|---:|---:|---:|---:|---:|
| Sans pondération | 51 | × 1,00 | 8,142 | 0,132 | 1197 | 127 | référence |
| **Réglage de départ (50 ± 15)** | 47 | × 0,68 | 8,153 | 0,100 | 853 | 128 | +0,1 % ± 0,2 |
| Niveau visé 20 (± 5) | 33 | × 0,11 | 8,320 | 0,036 | 194 | 92 | +2,2 % ± 0,8 |
| Niveau visé 35 (± 5) | 36 | × 0,17 | 8,236 | 0,045 | 296 | 109 | +1,1 % ± 0,4 |
| Niveau visé 50 (± 5) | 48 | × 0,92 | 8,155 | 0,109 | 972 | 121 | +0,1 % ± 0,2 |
| Niveau visé 65 (± 5) | 59 | × 5,20 | 8,406 | 0,366 | 1611 | 123 | +3,2 % ± 0,1 |
| Niveau visé 80 (± 5) | 62 | × 7,21 | 8,593 | 0,496 | 1864 | 127 | +5,5 % ± 0,3 |
<!-- /AUTO:NIVEAUX -->

**Le niveau où le système se place de lui-même est le moins coûteux.** Le forcer vers le calme coûte 1,1 % (± 0,4) à 35 et 2,2 % (± 0,8) à 20. Le forcer vers le bouillonnement coûte 3,2 % (± 0,1) à 65 et 5,5 % (± 0,3) à 80. Le viser tel qu’il est (50) ne change rien de mesurable. Le dosage et le méta-apprentissage placent donc déjà le système près du niveau qui lui convient, dans ce monde.

**La pondération ne peut pas tout.** Visée à 20, la jauge ne descend pas sous 33, alors que la part libre est divisée par neuf : l’étonnement et les chantiers ne dépendent pas d’elle. Visée à 80, elle ne dépasse pas 62, avec une part libre multipliée par sept : les idées naissent alors en masse (1 864 par monde au lieu de 1 197), mais il n’y en a pas plus qui reçoivent une route (127 dans les deux cas). Bouillonner davantage ne produit pas plus d’idées utiles.

À quoi sert alors la pondération ? À rattraper une part libre mal réglée :

<!-- AUTO:GARDEFOU -->
| Réglage de la part libre | Sans pondération : dépense | jauge | Avec pondération : dépense | jauge | pondération moyenne | Ce que la pondération change |
|---|---:|---:|---:|---:|---:|---:|
| Part libre au réglage de départ | 8,142 | 51 | 8,153 | 47 | × 0,68 | +0,1 % ± 0,2 |
| Part libre réglée dix fois trop haut | 8,934 | 64 | 8,294 | 49 | × 0,15 | −7,2 % ± 0,2 |
| Part libre réglée dix fois trop bas | 8,766 | 31 | 8,558 | 38 | × 2,57 | −2,3 % ± 1,9 |
<!-- /AUTO:GARDEFOU -->

**Elle rattrape un excès.** Avec une part libre réglée dix fois trop haut, la jauge se lit à 64 et la dépense monte de 10 %. La pondération ramène la jauge à 49, en divisant la part libre par sept, et fait gagner 7,2 % (± 0,2). Le méta-apprentissage seul n’y suffit pas : il ne peut diviser une part que par quatre.

**Pour un défaut, le gain n’est pas établi.** Avec une part libre réglée dix fois trop bas, la jauge se lit à 31. La pondération la remonte à 38 et la dépense baisse de 2,3 %, mais avec une erreur type de 1,9 : ce n’est pas un résultat. Un essai antérieur, sur 4 mondes de 480 notions, donnait 5,8 % (± 1,9).

**Au réglage de départ, elle ne change rien de mesurable** (+0,1 % ± 0,2). Elle agit pourtant : la jauge est au-dessus de la zone pendant les premiers tours, la pondération réduit alors la part libre, et la laisse ensuite à ce niveau (× 0,7 à × 0,8 en moyenne) tant que la jauge reste dans la zone.

Ces lignes reposent sur 3 mondes et 100 tours chacune. Les poids et les références de la jauge sont des choix de ma part ; la page permet de changer les poids, le niveau visé et la tolérance.

### 5.6 Les limites des carrefours

<!-- AUTO:CARREFOURS -->
| Réglage | Dépense par pas | dont charge des carrefours | Notions au-delà de leur capacité | Notions à leur limite de largeur | Routes | Idées qui ont reçu une route | Pensées passant par une idée | Écart |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Réglage de départ** | 8,153 | 0,478 | 1,7 | 57 | 1535 | 128 | 29,7 % | référence |
| Traitement deux fois plus limité | 8,446 | 0,720 | 5,4 | 52 | 1618 | 148 | 30,1 % | +3,6 % ± 0,8 |
| Traitement deux fois moins limité | 7,933 | 0,284 | 0,6 | 61 | 1497 | 114 | 28,4 % | −2,7 % ± 0,6 |
| Distribution plus limitée (20) | 8,170 | 0,281 | 1,2 | 86 | 1647 | 123 | 30,2 % | +0,2 % ± 0,9 |
| Distribution moins limitée (45) | 8,042 | 0,588 | 1,9 | 19 | 1455 | 119 | 28,7 % | −1,4 % ± 0,2 |
| Sans aucune limite | 7,326 | 0,000 | 0,0 | 0 | 1316 | 87 | 24,2 % | −10,1 % ± 1,0 |
| Réglage de départ, sans création | 15,360 | 5,792 | 15,7 | 41 | 1478 | 0 | 0,0 % | +88,1 % ± 16,3 |
| Sans aucune limite, sans création | 8,967 | 0,000 | 0,0 | 0 | 1152 | 0 | 0,0 % | +10,0 % ± 0,6 |
<!-- /AUTO:CARREFOURS -->

**Ces limites coûtent 10 %, et changent la forme du réseau.** Sans elles, le système garde moins de routes (1 316 contre 1 535), construit moins d’idées (87 contre 128), et laisse le trafic se concentrer. Dans le premier monde, au cent-cinquantième tour, le carrefour le plus chargé voit alors passer 293 articulations par tour, et les trois suivants de 72 à 122 ; ce sont tous des carrefours de départ. Avec les limites, le plus chargé en voit passer 132, le suivant 65, et les dix plus chargés sont des carrefours de départ, des notions ordinaires et une idée mêlés. Les limites ne suffisent donc pas à empêcher toute saturation : dans ce monde, un carrefour reste à plus de deux fois sa capacité. Dans un autre, aucun ne dépasse 40.

**C’est sous ces limites que la création compte le plus.** Sans limites, se priver de création coûte 22 % (8,97 contre 7,33 par pas). Avec elles, 88 % (± 16) : les carrefours de départ saturent (16 notions au-delà de leur capacité en moyenne, contre 1,7), et leur charge coûte 5,8 par pas. Une idée ne sert donc pas seulement à raccourcir une articulation : elle décharge un carrefour.

**La capacité de traitement pèse plus que la capacité de distribution.** Diviser par deux ce qu’une notion peut traiter coûte 3,6 % (± 0,8) ; le doubler fait gagner 2,7 % (± 0,6). Réduire d’un tiers ce qu’elle peut distribuer ne change rien de mesurable (+0,2 % ± 0,9) ; l’augmenter de moitié fait gagner 1,4 % (± 0,2). Une distribution plus serrée oblige le trafic à mieux se répartir : la charge des carrefours coûte alors 0,28 par pas contre 0,48.

Le niveau de ces limites est un réglage de ma part, comme leur forme. Ce tableau dit ce qu’elles changent, pas où elles se situent dans un cerveau.

### 5.7 Selon le monde

Le même système, placé dans neuf mondes : un, deux ou trois ponts de départ par domaine ; des notions qui n’empruntent aucune unité aux domaines proches (aucune liaison directe possible entre domaines), ou 15 %, ou 30 % de leurs unités. Dans chaque monde, la référence est le modèle complet.

<!-- AUTO:MONDES -->
| Ponts de départ par domaine | Unités empruntées aux domaines proches | Dépense du modèle complet | Idées qui ont reçu une route | Pensées passant par une idée | Sans création | Sans aucune activité libre |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0 % | 8,487 | 151 | 32,2 % | +393,0 % ± 61,1 | +409,2 % ± 59,7 |
| **1** | **15 %** | 8,153 | 128 | 29,7 % | +88,1 % ± 16,3 | +275,9 % ± 59,3 |
| 1 | 30 % | 8,272 | 124 | 30,0 % | +114,6 % ± 31,7 | +425,8 % ± 120,3 |
| 2 | 0 % | 8,513 | 140 | 31,5 % | +46,8 % ± 3,0 | +63,0 % ± 1,8 |
| 2 | 15 % | 8,231 | 130 | 30,5 % | +30,7 % ± 2,9 | +63,2 % ± 3,0 |
| 2 | 30 % | 8,433 | 118 | 27,6 % | +30,1 % ± 3,8 | +84,5 % ± 8,1 |
| 3 | 0 % | 8,526 | 131 | 27,2 % | +44,9 % ± 19,4 | +55,4 % ± 19,5 |
| 3 | 15 % | 8,361 | 120 | 25,6 % | +15,5 % ± 0,2 | +43,1 % ± 1,6 |
| 3 | 30 % | 8,407 | 112 | 24,3 % | +13,2 % ± 0,9 | +41,6 % ± 4,9 |
<!-- /AUTO:MONDES -->

**Dans les neuf mondes, la création et l’activité libre rapportent.** Même avec trois ponts de départ par domaine, se priver de création coûte de 13 à 45 %, et se priver de toute activité libre de 42 à 55 %. Un réseau de départ, même bien relié, s’engorge s’il ne se restructure pas.

**Moins le monde est relié au départ, plus elles comptent.** Sans activité libre : de +42 à +55 % avec trois ponts, de +63 à +85 % avec deux, et une dépense multipliée par quatre à cinq avec un seul. Dans ce dernier cas, le réseau de départ est un arbre : tout le trafic passe par les mêmes carrefours.

**Quand aucune liaison directe n’est possible entre domaines, la création compte le plus.** Avec un pont par domaine, se priver de création multiplie la dépense par cinq quand les notions n’empruntent aucune unité : créer une notion est alors le seul moyen de relier deux domaines autrement que par les ponts de départ. Avec 15 % ou 30 % d’unités empruntées, cela coûte autour du double (+88 % ± 16 et +115 % ± 32, que leurs erreurs types ne permettent pas de départager).

**Le modèle complet dépense à peu près la même chose partout**, de 8,15 à 8,53 par pas. Quel que soit le point de départ, il construit ce qu’il lui faut. Ce sont les systèmes privés d’un mécanisme qui souffrent d’un mauvais départ.

Ces lignes reposent sur 3 mondes et 100 tours chacune. Là où la dépense explose, l’erreur type est large : l’ordre de grandeur est sûr, le chiffre ne l’est pas.

### 5.8 La taille du monde

<!-- AUTO:TAILLE -->
| Notions | Pas par tour | Dépense par pas | dont charge des carrefours | Routes par notion | Idées reliées | Pensées passant par une idée | Sans création | Sans aucune activité libre | Sans limite aux carrefours |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 240 | 72 | 8,106 | 0,228 | 1,64 | 14 | 22,9 % | +9,9 % ± 1,9 | +35,1 % ± 3,7 | −7,7 % ± 0,5 |
| 480 | 145 | 8,185 | 0,377 | 1,65 | 35 | 28,0 % | +17,6 % ± 1,4 | +68,3 % ± 11,4 | −9,8 % ± 0,4 |
| **960** | 290 | 8,153 | 0,478 | 1,60 | 74 | 29,7 % | +88,1 % ± 16,3 | +275,9 % ± 59,3 | −10,1 % ± 1,0 |
| 1920 | 580 | 8,259 | 0,581 | 1,60 | 168 | 32,5 % | +612,9 % ± 181,1 | +2785,7 % ± 608,1 | −10,7 % ± 0,4 |
<!-- /AUTO:TAILLE -->

**Le modèle complet dépense à peu près la même chose à toutes les tailles**, de 8,11 à 8,26 par pas, et garde le même nombre de routes par notion (1,6). Le nombre d’idées reliées suit la taille du monde : 14, 35, 74, puis 168 pour 1 920 notions, soit une idée pour onze à dix-sept notions.

**Plus l’univers est vaste, plus la création et l’activité libre comptent.** Sans création : +10 % à 240 notions, +18 % à 480, +88 % à 960, et une dépense multipliée par sept à 1 920. Sans aucune activité libre : +35 %, +68 %, une dépense presque quadruplée, puis multipliée par près de trente. Dans un univers vaste, les détours du réseau de départ s’allongent et tout le trafic se concentre sur les mêmes carrefours : un système qui ne construit rien s’y engorge de plus en plus.

**Les limites des carrefours coûtent de 8 à 11 % à toutes les tailles.**

Les très gros écarts sont des ordres de grandeur. Ils reposent sur 2 ou 3 mondes par taille, et sur un coût de saturation qui croît comme le cube de la charge, ce qui est un choix de ma part.

### 5.9 Ce que coûte une liaison : le prix de la largeur, le forfait, le plafond

Avec la règle « au juste prix ». Le prix de la largeur :

<!-- AUTO:PRIX -->
| Prix de la largeur, par tour | Largeur gardée | par notion | Routes | Dépense par pas | dont tâches | dont entretien |
|---:|---:|---:|---:|---:|---:|---:|
| 0,000 | 5449 | 5,7 | 2221 | 5,472 | 4,255 | 1,017 |
| 0,067 | 4984 | 5,2 | 1707 | 6,909 | 4,811 | 1,923 |
| **0,133** | 4126 | 4,3 | 1535 | 8,153 | 5,390 | 2,592 |
| 0,266 | 3467 | 3,6 | 1423 | 9,954 | 5,955 | 3,827 |
<!-- /AUTO:PRIX -->

Le forfait par route :

<!-- AUTO:FORFAIT -->
| Forfait par route, par tour | Routes | Largeur gardée | Routes fermées par décision | Dépense par pas | dont tâches | dont entretien |
|---:|---:|---:|---:|---:|---:|---:|
| 0,000 | 1690 | 4362 | 1635 | 7,224 | 5,056 | 1,998 |
| **0,133** | 1535 | 4126 | 1595 | 8,153 | 5,390 | 2,592 |
| 0,399 | 1409 | 3985 | 1593 | 9,659 | 5,724 | 3,760 |
<!-- /AUTO:FORFAIT -->

Le plafond :

<!-- AUTO:PLAFOND -->
| Plafond, par notion | Largeur gardée | Dépense par pas | Écart |
|---:|---:|---:|---:|
| **6** | 4,3 par notion | 8,153 | référence |
| 4 | 3,9 par notion | 8,461 | +3,8 % ± 0,7 |
| 3 | 3,0 par notion | 9,535 | +17,0 % ± 1,7 |
<!-- /AUTO:PLAFOND -->

**Le prix de la largeur règle la largeur.** De zéro à deux fois le prix de départ, le système garde de 5,7 à 3,6 de largeur par notion, et de 2 221 à 1 423 routes. Les pensées coûtent alors plus cher (de 4,26 à 5,96 par pas), parce que les routes sont plus étroites. Personne ne fixe la taille du réseau : elle découle du prix.

**Le forfait règle le nombre de routes, moins nettement.** De zéro à trois fois le forfait de départ, le système garde de 1 690 à 1 409 routes, et l’entretien passe de 2,00 à 3,76 par pas.

**Le plafond est une limite de capacité.** Aux prix de départ, le système garde 4,3 de largeur par notion : un plafond de 6 ne joue pas. À 4, il commence à manquer de largeur (+3,8 % ± 0,7). À 3, la dépense monte de 17 % (± 1,7).

### 5.10 Les cinq règles d’entretien

Aux prix de départ, sous deux plafonds. À chaque plafond, la référence est la règle « au juste prix ».

<!-- AUTO:REGLES -->
| Règle d’entretien | Plafond 6 : dépense | routes | largeur par notion | écart à la règle « au juste prix » | Plafond 3 : dépense | routes | largeur par notion | écart à la règle « au juste prix » |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Au juste prix** | 8,153 | 1535 | 4,3 | référence | 9,535 | 1570 | 3,0 | référence |
| Érosion proportionnelle | 9,645 | 2291 | 5,6 | +18,3 % ± 0,3 | 10,096 | 1910 | 3,0 | +5,9 % ± 1,5 |
| Priorité à l’usage | 9,323 | 2190 | 4,8 | +14,4 % ± 1,6 | 9,802 | 1567 | 3,0 | +2,8 % ± 1,8 |
| La même largeur pour toutes | 9,767 | 2295 | 5,6 | +19,8 % ± 0,2 | 12,403 | 2325 | 3,0 | +30,1 % ± 1,7 |
| Élagage dur | 8,806 | 1603 | 4,9 | +8,1 % ± 1,5 | 11,389 | 1030 | 3,0 | +19,4 % ± 1,2 |
<!-- /AUTO:REGLES -->

**Sous le plafond de départ, que le système n’atteint pas avec la règle « au juste prix ».** Les quatre autres règles laissent le réseau grossir, puis reprennent de la largeur sans regarder ce que chaque route rapporte. L’érosion proportionnelle et la même largeur pour toutes gardent 2 300 routes au lieu de 1 500, et paient l’entretien de toutes : +18,3 % et +19,8 %. La priorité à l’usage fait à peine mieux (+14,4 % ± 1,6). L’élagage dur est le moins coûteux des quatre (+8,1 % ± 1,5) : il garde à peu près autant de routes (1 603), plus larges que nécessaire (4,9 de largeur par notion contre 4,3).

**Sous un plafond serré, le classement change.** À 3 de largeur par notion, la priorité à l’usage n’est plus distinguable de la règle « au juste prix » (+2,8 % ± 1,8) : quand il faut choisir, épargner ce qui sert revient à peu près au même que juger chaque route. L’érosion proportionnelle s’en approche (+5,9 % ± 1,5). L’élagage dur, lui, devient coûteux (+19,4 % ± 1,2) : il supprime des routes entières dont le système a encore besoin. Il n’en garde que 1 030 contre 1 570, et l’effort des pensées passe de 7,15 à 9,26 par pas. La même largeur pour toutes est la pire dans les deux cas (+30,1 % à 3) : elle rabote les grandes routes, celles qui portent le trafic.

Deux politiques sont donc à écarter : donner la même largeur à toutes les routes, et supprimer d’un coup les moins utilisées quand la place manque. Le tableau de la section 5.1 donne les mêmes règles sur 6 mondes et 150 tours, sous le plafond de départ : +24 %, +14 %, +27 % et +9 %.

## 6. Ce que la maquette a changé dans le modèle

Programmer les règles a fait apparaître plusieurs défauts des rédactions successives. Tous sont corrigés dans `MODELE.md`.

1. **L’entretien.** D’abord une règle qui effaçait les sentiers, puis un budget qui ne faisait rien payer. La règle retenue fait payer chaque route, par sa largeur et par un forfait, et juge chacune sur ce qu’elle rapporte.
2. **La projection.** Il faut compter les chantiers déjà lancés ; chiffrer ce que la voie coûtera à garder ; et recalculer le coût actuel de chaque articulation au lieu de se fier au dernier coût constaté.
3. **La réserve.** Elle ne paie que si elle est rouverte au moment où un besoin se présente, et rouverte souvent.
4. **L’activité libre.** Elle est une part permanente de l’activité, sous trois formes, et elle peut créer des notions (R6).
5. **La portée d’une notion créée.** Dans une version précédente, une idée pouvait se relier à n’importe quelle notion, une fois sur trois. Trois ou quatre idées devenaient alors des carrefours universels, reliées à la moitié des domaines. Une notion est maintenant portée par des unités, et ne se relie qu’à celles qui en partagent.
6. **Les limites des carrefours.** Rien ne bornait ce qu’une notion peut traiter ni distribuer. La règle R10 a été ajoutée au modèle.
7. **La création en tâtonnant.** Le modèle la décrivait déjà : « à force de relier » deux notions, une notion nouvelle se forme. Elle est maintenant en service au départ.

Deux ajouts sont venus dans l’autre sens : de l’auteur du modèle vers la maquette.

8. **Une pensée articule bien plus que deux notions.** Les versions précédentes traitaient une demande comme une paire, puis comme une file de notions parcourues l’une après l’autre, ce qui restait une suite de paires. La fonction **Assemblage** et la règle R1 du modèle disent maintenant qu’une pensée tient plusieurs notions à la fois et les articule en toile. La maquette a été refaite sur cette base, et ses mesures aussi.
9. **L’ébullition intellectuelle se mesure et se pondère.** La fonction **Jauge d’ébullition** et la règle R11 ont été ajoutées au modèle, puis programmées.

## 7. Ce que la maquette ne dit pas

- **Elle ne teste pas la découverte de problèmes.** Toute la valeur y est de l’effort économisé sur des pensées données. Une trouvaille qui ferait naître un but nouveau n’a pas de place dans ce monde.
- **Une idée n’y est qu’un relais.** Elle ne vaut que par les articulations qu’elle raccourcit ou qu’elle décharge. Penser une idée ne dispense pas de parcourir les notions qu’elle réunit, alors qu’un concept sert justement à cela dans un esprit.
- **La toile d’une pensée est donnée par le monde.** Le système ne choisit ni les notions à tenir ensemble ni lesquelles articuler : il choisit seulement par où passer. Dans un esprit, trouver quelles notions vont ensemble est une part du travail.
- **Tenir beaucoup de notions à la fois ne coûte rien en soi.** Il n’y a pas de limite de mémoire de travail : une pensée de seize notions ne coûte que la somme de ses articulations. Le modèle prévoit cette limite, et c’est elle qui donnerait aux idées leur rôle de regroupement.
- **Les unités ne sont qu’un critère.** Elles disent ce qui peut être relié ; elles ne calculent rien. Les routes relient des notions, pas des unités. Ce n’est pas un réseau de neurones.
- **Les notions ne fusionnent pas et ne se redécoupent pas**, alors que le modèle le prévoit.
- **La divagation suit les routes existantes.** Elle rapproche donc des notions déjà proches.
- **Rien ne presse jamais.** Le dosage du modèle sert surtout quand le temps manque ; ici, il ne réagit qu’au coût des articulations.
- **Les besoins qui disparaissent ne reviennent pas.** La consolidation, qui protège ce qui a fait ses preuves contre l’oubli, a donc peu de rôle à jouer.
- **La jauge d’ébullition mesure une quantité, pas une valeur.** Ses poids et ses références sont des choix de ma part, calibrés sur le modèle complet. Elle ne dit pas si une ébullition est féconde.
- **Les limites des carrefours sont des réglages**, comme les prix de l’entretien. Leur forme (un coût qui croît comme le cube de la charge, une largeur totale bornée) est un choix de ma part.
- **La simultanéité est une convention.** Une pensée entière est traitée par pas, mais une seule : deux pensées ne se font jamais en même temps.
- **Les résultats dépendent du monde.** Les sections 5.2 et 5.6 à 5.8 le montrent.
- **Le monde et les règles ont été ajustés en cours de route**, par moi, en regardant les résultats. Les corrections étaient motivées par des défauts identifiés ou par des prémisses du modèle qui manquaient, mais le risque de circularité existe.
- **Le routage n’est pas une règle locale.** Le chemin le moins coûteux est calculé d’un coup, par un algorithme.

## 8. Refaire les mesures

```
node source/experiences.mjs                    toutes les expériences (quarante minutes environ, sur plusieurs processus)
node source/experiences.mjs --rapide           mondes plus petits et moins nombreux, pour un essai
node source/experiences.mjs --partie=pensees   une seule partie : variantes, pensees, ebullition, mondes, carrefours, prix, forfait, plafond, regles ou taille
node source/experiences.mjs --remplir          réécrit seulement les tableaux de ce document
node source/build.mjs                          régénère la page, avec les résultats de référence
```

Tout est déterministe : la même graine donne le même monde et la même histoire. Dans la page, l’onglet « Maquette » permet de changer en cours de route les parts de départ de l’activité libre, les régulateurs, le niveau d’ébullition visé et les poids de la jauge, les limites des carrefours, la règle d’entretien, les prix, le plafond, et le monde lui-même, y compris l’ampleur des pensées et la densité de leur toile.
