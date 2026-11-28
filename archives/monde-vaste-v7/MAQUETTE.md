# Maquette exécutable — les règles du réseau, dans un univers vaste

Le modèle décrit des règles : une pensée tient plusieurs notions ensemble et les articule autour de quelques notions centrales, chaque articulation prend le chemin le moins coûteux, ce qui sert s’élargit, garder une route se paie, un carrefour a ses limites, et une part de l’activité reste libre pour chercher des liaisons, en préparer d’avance, former des notions nouvelles et se régler elle-même. Cette maquette programme ces règles dans un monde simulé, pour deux usages :

- **voir** le réseau se transformer (onglet « Maquette » de la page) ;
- **mesurer** ce que chaque mécanisme apporte, en le retirant et en comparant.

C’est un jouet. Il ne dit pas si le modèle est vrai du cerveau. Il dit si ses règles tiennent debout une fois programmées, et dans quelles conditions chacune paie.

**Ce que cette version représente du modèle, et ce qu’elle n’en représente pas.** Elle a été refaite plusieurs fois, chaque fois parce qu’une prémisse du modèle manquait.

| Prémisse du modèle | Dans la maquette |
|---|---|
| Garder une liaison coûte, selon sa largeur et par sa seule existence | Oui : un prix par unité de largeur, un forfait par route, un plafond, et cinq règles d’entretien au choix, dont l’élagage |
| Beaucoup de notions, rien qui change à heure fixe | Oui : 960 notions par défaut (240, 480 ou 960 dans la page ; jusqu’à 1 920 dans les mesures) ; chaque besoin naît et s’éteint à son rythme |
| Le système ne consacre jamais tout à une tâche : une part tâtonne, explore, divague | Oui : trois formes d’activité libre, permanentes |
| Une pensée ne relie pas deux notions : elle en articule beaucoup entre elles | Oui : une pensée tient de 3 à 16 notions, d’un à quatre domaines, par une toile d’articulations. Toutes sont traitées dans le même pas. Deux limites : la toile est donnée par le monde, et tenir beaucoup de notions à la fois ne coûte rien en soi |
| Certaines notions sont centrales : les pensées s’articulent autour d’elles et y reviennent souvent | Oui : dans chaque domaine les notions ont un rang. Une pensée prend plus volontiers les plus centrales, et tisse sa toile autour d’elles. Le réseau de départ n’en tient pas compte : il doit se réorganiser. Une limite : le rang d’une notion est donné par le monde, et ne change pas |
| L’activité libre forme des notions nouvelles, qui font le pont et s’articulent avec les autres | Oui. Une idée naît de plusieurs notions d’une pensée, et plusieurs s’y relient. Elle ne vaut pourtant ici que par les articulations qu’elle raccourcit ou qu’elle décharge |
| Les notions sont séparées : une seule notion ne peut pas les relier toutes | Oui : chaque notion est portée par quelques unités, et ne se relie qu’à celles qui en partagent |
| Un carrefour a des limites pour traiter l’information et pour la distribuer | Oui : une capacité de traitement et une capacité de distribution, pour toute notion. Les notions centrales butent sur la seconde |
| Le système mesure son ébullition intellectuelle, et la pondère | Oui : une jauge de 0 à 100, faite de cinq signes pondérés, et une pondération qui tempère ou relance la part libre |
| Couche 1 : représentations, connexions, plasticité, restructuration, consolidation, entretien, réserve | Oui, sauf la fusion et le redécoupage des notions |
| Couche 3 : curiosité, dosage, jauge d’ébullition, métacognition, méta-apprentissage, métaplasticité, ressources limitées | Oui, chacune sous une forme simple (section 3) |
| Couche 2 : assemblage, routage, exploration ; projection en arbre, évaluation, tri des pistes, action, test, retour d’expérience | En partie : l’assemblage, le routage, l’exploration, une projection chiffrée et l’anticipation. Pas l’arbre des idées, ni le tri, ni l’action et son retour |
| Une trouvaille fait naître des questions nouvelles | Non. C’est la limite principale (section 7) |

Les versions précédentes sont archivées : `archives/petit-monde` (24 notions), `archives/monde-vaste-v4` (480 notions, sans unités ni régulation ni limites aux carrefours), `archives/monde-vaste-v5` (960 notions, où une demande était une file de quatre notions) et `archives/monde-vaste-v6` (des pensées en toile, mais sans notion centrale : chaque notion y tenait à une, deux ou trois autres). `archives/monde-vaste-v7-noms-abstraits` garde la page d’avant les noms concrets, où une notion s’appelait « A2 » et une idée « idée 18 ».

**Les noms.** Dans la page, chaque notion, chaque domaine et chaque idée porte un nom concret : « pain », Boulangerie, « levain × marée ». C’est un habillage, ajouté pour qu’on puisse lire ce qui se passe. Le moteur ne connaît que des numéros, et aucune mesure de ce document n’en dépend (section 2, « Les noms »).

Pour une explication pas à pas, avec des schémas : onglet « Maquette » de la page, bloc « Comprendre la maquette ».

## Les mots de la maquette

| Mot | Sens |
|---|---|
| Notion | Un point du schéma : une connaissance. Le monde en compte 960 par défaut. Dans la page, elle porte un nom concret : « pain », « marée ». |
| Unité | Ce qui porte une notion. Chaque notion en a 6. Deux notions qui partagent une unité peuvent être reliées directement ; les autres, non. |
| Domaine | Douze notions qui vont ensemble : elles partagent une unité. Il y en a 80, répartis sur une sphère. Dans la page, chacun porte un nom : Boulangerie, Océan, Astronomie. |
| Famille | Huit domaines apparentés, voisins sur la sphère : « Cuisine et maison », « Terre et climat ». Il y en a dix. Elle ne sert qu’à nommer et à placer les domaines dans la page : le moteur ne la connaît pas. |
| Pensée | Plusieurs notions à tenir ensemble, et les articulations qu’il faut faire entre elles. De 3 à 16 notions, d’un à quatre domaines. |
| Articulation | Deux notions d’une pensée qui doivent se tenir. Une pensée de sept notions en demande huit en moyenne. |
| Toile | L’ensemble des articulations d’une pensée. |
| Notion centrale | Une notion que les pensées prennent souvent, et autour de laquelle les autres s’articulent. Dans une pensée, elle tient à quatre autres en moyenne, parfois à onze ; les autres tiennent le plus souvent à une ou deux. |
| Rang | La place d’une notion dans son domaine, de la plus centrale (rang 1) à la moins centrale (rang 12). Son poids vaut 1 divisé par son rang. |
| Besoin | Une pensée que le monde demande régulièrement. Il naît, dure, décline et disparaît. |
| Demande | Ce qui arrive à un pas donné : une pensée à faire, celle d’un besoin ou une pensée inédite. |
| Notion de passage | Une notion par laquelle une articulation passe, sans faire partie de la pensée. |
| Carrefour | Toute notion par laquelle des articulations passent sans s’y arrêter. Au départ, c’est la première notion de chaque domaine, d’où partent ses routes et ses ponts. |
| Route, voie, liaison | Une association entre deux notions. |
| Largeur | L’état d’une route, de 0 à 4. Plus elle est large, moins elle coûte à traverser, et plus elle coûte à garder. |
| Solidité | Ce qu’une route a gagné à force de servir, de 0 à 1. Une route solide s’érode moins vite. |
| Pas | L’instant élémentaire de la simulation : une pensée entière, avec toutes ses articulations, et l’activité libre qui l’accompagne. |
| Tour | Le nombre de pas qu’il faut pour que chaque besoin habituel revienne une fois en moyenne : 290 pas dans le monde de départ. Les durées et les prix sont donnés en tours. |
| Trafic | Le nombre d’articulations que le monde demande, par notion et par tour : 2,1. C’est lui qui fixe le nombre de besoins : à trafic égal, des pensées plus amples sont moins nombreuses. |
| Foyer | Le domaine qui concentre une part des pensées à un moment donné : le fil dominant. Il se déplace. |
| Effort | Ce que coûte une pensée : pour chacune de ses articulations, les routes traversées, plus la traversée des carrefours chargés. C’est l’unité de mesure de toute la maquette. |
| Dépense | Tout ce que le système dépense à un pas, en unités d’effort : la pensée, l’activité libre, les chantiers et l’entretien. |
| Charge | Le nombre de passages qu’une notion traite par tour, quand elle sert de passage. |
| Capacité de traitement | La charge qu’une notion supporte sans peine. Au-delà, elle ralentit tout ce qui passe par elle. |
| Capacité de distribution | La largeur totale des routes qu’une même notion peut entretenir. |
| Activité libre | La part de l’activité qui ne répond pas à la pensée du moment. Elle prend trois formes. |
| Tâtonner | Chercher de quoi raccourcir une articulation qui revient et qui passe par un détour. |
| Explorer | Essayer une liaison entre deux notions quelconques, sans raison. |
| Divaguer | Partir d’une notion qui vient de servir, suivre ses routes, puis se demander si le départ et l’arrivée iraient ensemble. |
| Notion créée, idée | Une notion que le système forme lui-même, avec quelques unités prises aux notions d’une pensée qu’il n’arrivait pas à articuler. Dans la page, elle porte le nom des deux notions dont le rapprochement l’a fait naître : « levain × marée ». |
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
| Monde | Un tirage au hasard : quelles unités, quels rangs, quels besoins. |
| Variante | Le modèle complet privé d’un mécanisme, ou réglé autrement, pour mesurer ce que cela change. |

## 1. Ce que la maquette dit, en bref

Dans le monde de départ : 960 notions en 80 domaines, peu reliés au début ; des notions portées par des unités ; des carrefours limités ; des pensées de 6,6 notions en moyenne, tenues par 7,5 articulations, autour de quelques notions centrales.

- **Une pensée s’organise autour d’une notion centrale.** La notion la plus articulée d’une pensée tient à 4,2 autres en moyenne, et 56 % des articulations de la pensée passent par elle. Les autres notions tiennent le plus souvent à une ou deux autres.
- **On revient toujours aux mêmes notions, et le réseau se réorganise autour d’elles.** La notion la plus centrale de chaque domaine figure dans 58 % des articulations. À la fin, elle garde 7 routes en moyenne, jusqu’à 11, contre 1,8 pour une notion ordinaire. Une sur quatre a atteint ce qu’un carrefour peut distribuer.
- **Des notions centrales rendent la pensée moins coûteuse.** À trafic égal, une articulation coûte 9 % de moins que dans un monde où toutes les notions se valent : on repasse par les mêmes routes, qui s’élargissent (section 5.2).
- **Plus les pensées sont complexes, plus les idées deviennent des nœuds.** Dans un monde de paires, 6 % des idées reliées ont trois routes ou plus. Dans un monde de files de quatre notions, 19 %. Dans le monde de départ, 39 %.
- **Créer des notions est le premier levier.** Sans création, la dépense double (+100 % ± 17). Entre domaines éloignés, rien d’autre ne peut raccourcir une articulation ni décharger un carrefour.
- **Les idées utiles naissent d’un problème qui revient.** Sans tâtonnement, +31 %. L’exploration au hasard ne change rien de mesurable ; la divagation, telle qu’elle est programmée, coûte un peu plus qu’elle ne rapporte (0,9 % ± 0,3). Ces deux résultats contredisent le modèle ; la section 7 dit ce qui, dans la maquette, peut les expliquer.
- **Aucune idée ne relie tout.** Une idée reliée touche 2,4 domaines en moyenne, 5 au plus, sur 80. Il en faut environ 80 en même temps, et une pensée sur trois passe par l’une d’elles.
- **Sans aucune activité libre, le réseau s’engorge** : la dépense est multipliée par six ou sept.
- **La jauge d’ébullition se lit à 50 quand le système se règle seul, et ce niveau est le moins coûteux.** Le forcer vers le calme coûte de 2 à 3 %, vers le bouillonnement de 3 à 5 %. La pondération ne change rien de mesurable au réglage de départ ; elle fait gagner 7 % quand la part libre est réglée dix fois trop haut, et 2 % quand elle est réglée dix fois trop bas (section 5.5).
- **Les limites des carrefours coûtent 6 % et répartissent le trafic.** C’est sous ces limites que la création compte le plus : sur une mesure plus courte, s’en priver coûte 121 % avec elles, 21 % sans.
- **La régulation rapporte 5 %.** Le réglage appris des parts libres (2,5 %) et la métacognition (2,1 %) en font l’essentiel. Le dosage selon le contexte, la curiosité, la métaplasticité et la pondération ne changent rien de mesurable ici, pas plus que la consolidation.
- **Construire avant le trafic paie** (+19 % sans projection ni chantiers), fermer les routes inutiles aussi (4,3 %). L’anticipation sur indices ne change rien de mesurable. La réserve non plus, tant que la pondération est en service (section 5.4).
- **Juger chaque route sur ce qu’elle rapporte reste la meilleure règle d’entretien.** Les quatre autres coûtent de 12 à 32 % de plus. Sous un plafond serré, l’élagage dur coûte 22 % de plus et la même largeur pour toutes 47 %.
- **Plus l’univers est vaste, plus tout cela compte.** Le modèle complet dépense à peu près la même chose de 240 à 1 920 notions. Sans création, il dépense 5 % de plus à 240 notions, et plus de dix fois plus à 1 920.

Ces résultats tiennent dans les neuf mondes essayés (section 5.7). Ils dépendent en revanche des limites données aux carrefours, qui sont un réglage de ma part : sans elles, la création vaut cinq à six fois moins.

## 2. Le monde

- **960 notions en 80 domaines** de douze, répartis sur une sphère. La taille se règle : les mesures vont de 240 à 1 920 notions. La page propose 240, 480 ou 960 notions : ce sont les tailles que le vocabulaire sait nommer (voir « Les noms », plus bas).
- **Les unités.** Chaque domaine a 16 unités à lui. Chaque notion est portée par 6 unités : la première de son domaine, commune à toutes ses notions, et cinq autres tirées au hasard dans son domaine ou, une fois sur sept environ, empruntées à l’un des quatre domaines les plus proches.
- **Ce qui peut être relié.** Deux notions peuvent être reliées directement si elles partagent au moins une unité, et seulement dans ce cas. Dans un domaine, c’est toujours possible, et connu. Entre deux domaines proches, c’est possible pour une paire de notions sur neuf environ. Entre deux domaines éloignés, jamais. Sur l’ensemble des paires de notions de domaines différents, 0,7 % sont reliables. Le système ne sait pas lesquelles : il doit les rapprocher pour le découvrir. Un essai coûte 0,2.
- **Les notions centrales.** Dans chaque domaine, les douze notions ont un rang, tiré au hasard. La notion de rang 1 pèse 1, celle de rang 2 pèse 1/2, celle de rang 3 pèse 1/3, et ainsi de suite jusqu’à 1/12. Ce poids sert deux fois : pour entrer dans une pensée, et, plus fortement encore (le poids est alors porté au cube), pour que les autres notions de la pensée viennent s’articuler à elle. Sur le schéma, la notion la plus centrale est au milieu de son domaine, et la taille d’un point dit son rang.
- **Une pensée** a trois choses.
  - *Ses notions* : 3 au moins, 7 en moyenne au réglage, 16 au plus (6,6 en moyenne dans les mesures, parce qu’un domaine n’en compte que douze). Elles sont tirées selon leur centralité.
  - *Ses domaines* : un seul pour deux besoins sur trois ; sinon deux, parfois trois, rarement quatre (trois chances sur dix d’en ajouter un, à chaque fois). La moitié des domaines ajoutés sont voisins du précédent, les autres sont quelconques, parfois très éloignés.
  - *Sa toile* : quelles notions s’articulent avec quelles autres. Chaque notion s’articule d’abord avec une de celles qui la précèdent : la précédente une fois sur quatre, sinon une autre, de son domaine si possible, choisie d’autant plus volontiers qu’elle est centrale. Cela tient la pensée d’un seul tenant : c’est un arbre. Puis des articulations s’ajoutent entre notions qui n’étaient pas encore articulées, quatre pour dix notions en moyenne, de nouveau vers les plus centrales. Résultat : un tiers des notions d’une pensée tiennent à une seule autre, quatre sur dix à deux, une sur sept à trois, et une sur huit à quatre ou davantage. La plus articulée tient à 4,2 autres en moyenne, à onze au plus.
- **Une demande** présente une pensée. Le système fait chacune de ses articulations par le chemin le moins coûteux parmi les liaisons qu’il connaît, toutes dans le même pas.
- **L’effort** d’une pensée additionne, pour chaque articulation, les liaisons traversées et la traversée des carrefours chargés (voir plus bas). Une liaison de largeur `w` se parcourt à la vitesse `0,25 + 1,1 × w^0,8` et coûte l’inverse. Une autoroute (largeur 4) coûte 0,28 ; un sentier (largeur 1) 0,74 ; une liaison connue mais sans route, qu’il faut improviser, coûte 4.
- **Au départ**, dans chaque domaine, la première notion est reliée à toutes les autres et les autres forment un anneau : 22 routes de largeur 1,5. Entre domaines, un pont de largeur 2 relie chaque première notion à celle du domaine le plus proche, et quelques ponts de plus assurent que tout se tienne : 79 ponts pour 80 domaines. C’est un arbre : entre deux domaines, il n’y a qu’un chemin, souvent long. Ce réseau de départ ne suit pas la centralité : la première notion d’un domaine n’est sa notion la plus centrale qu’une fois sur douze. Presque tout reste à construire, et à réorganiser. On peut aussi partir de deux ou de trois ponts par domaine.
- **Les besoins.** Le monde demande 2,1 articulations par notion et par tour. Avec des pensées de cette ampleur, cela fait 273 besoins : 183 dans un seul domaine, 90 entre plusieurs. Chacun a un poids tiré entre 0,5 et 1,5.
- **Rien ne change à heure fixe.** Chaque besoin a sa durée de vie : 84 tours en moyenne entre domaines (de 42 à 126), quatre fois plus dans un domaine. Il monte pendant le premier dixième de sa vie, décline pendant le dernier, et un successeur naît dans le même domaine quand il s’éteint.
- **Les indices.** Pendant les 8 tours qui précèdent la naissance d’un besoin entre domaines, le monde émet 6 indices en moyenne. Sept sur dix désignent une articulation de la pensée à naître, entre deux domaines ; les autres une paire quelconque.
- **Le foyer.** À chaque instant, un domaine est le foyer de l’activité. Il change en moyenne tous les 2 tours, pour un domaine tiré au hasard.
- **Les demandes.** À chaque pas : 40 fois sur 100, un besoin qui touche le foyer ; 6 fois sur 100, une pensée inédite, dont les notions viennent de domaines pris au hasard ; sinon, un besoin quelconque. Les tirages ne tiennent pas compte de ce que fait le système.
- **L’entretien.** Garder une route coûte 0,133 d’effort par tour et par unité de largeur, plus un forfait de 0,133 par tour. La largeur totale est plafonnée à 6 par notion.
- **Les carrefours.** Une notion traite 60 passages par tour sans peine, et ne peut entretenir plus de 30 de largeur de routes en tout.

Trois conventions sont à connaître.

**Le pas et le tour.** Un pas traite une pensée entière : toutes ses notions, toutes ses articulations. Ce qui se passe « en même temps » dans un cerveau devient ici la succession rapide de pensées entières. En un tour, le monde de départ présente 290 pensées, soit environ 1 900 notions réunies et 2 200 articulations. Compter en tours garde les mêmes prix et les mêmes durées quelle que soit la taille du monde, et quelle que soit l’ampleur des pensées.

**Le trafic est fixé, pas le nombre de besoins.** Si l’on demande des pensées plus amples, le monde en compte moins, pour que le nombre d’articulations par tour reste le même. C’est ce qui permet de comparer des mondes de pensées simples et de pensées complexes (section 5.2). Avec des pensées de deux notions, le même monde compte 2 016 besoins ; avec des files de quatre notions, 714.

**Les noms.** Dans la page, rien n’est plus désigné par un numéro. Le vocabulaire (`source/vocabulaire.js`) compte dix familles de huit domaines, et douze notions par domaine : 80 domaines, 960 notions, toutes de nom différent.

| Famille | Domaines |
|---|---|
| Ciel et matière | Astronomie, Physique, Chimie, Électricité, Optique, Matière, Chaleur, Calendrier |
| Nature vivante | Forêt, Faune, Élevage, Vie marine, Oiseaux, Insectes, Jardinage, Agriculture |
| Terre et climat | Météo, Océan, Montagne, Géologie, Cours d’eau, Climats, Géographie, Cycle de l’eau |
| Nombres et machines | Calcul, Géométrie, Programmation, Internet, Algèbre, Robotique, Jeux, Télécoms |
| Techniques et transports | Bâtiment, Automobile, Navigation, Énergie, Rail, Aviation, Menuiserie, Métaux |
| Corps et santé | Anatomie, Médecine, Sport, Nutrition, Cinq sens, Génétique, Pharmacie, Âges de la vie |
| Histoire et cultures | Antiquité, Moyen Âge, Mythes, Écriture, Préhistoire, Découvertes, Conflits, Traditions |
| Société | Finance, Justice, École, Commerce, Politique, Travail, Ville, Presse |
| Cuisine et maison | Boulangerie, Cuisine, Maison, Potager, Vignoble, Fromagerie, Pâtisserie, Couture |
| Arts et langage | Musique, Peinture, Littérature, Langue, Théâtre, Cinéma, Danse, Photographie |

- *Une notion* reçoit, dans la liste de son domaine, le nom qui correspond à son rang de centralité. En boulangerie, la notion de rang 1 s’appelle « pain », la suivante « farine », puis « pâte », « four », « levain », et ainsi de suite jusqu’à « boulanger ». La notion à laquelle les pensées reviennent sans cesse porte donc toujours le nom le plus central de son domaine.
- *Un domaine* reçoit sa place selon sa famille. Deux familles occupent les calottes de la sphère (« Ciel et matière » au nord, « Arts et langage » au sud), les huit autres un secteur chacune, quatre par hémisphère, rangées pour que deux familles voisines soient apparentées. À l’intérieur d’une famille, les domaines sont échangés deux à deux tant que cela rapproche des domaines qui se ressemblent : la cuisine se retrouve reliée à la boulangerie, à la fromagerie et au vignoble, l’élevage à la fromagerie, l’océan à la vie marine. La place d’un domaine ne dépend que de la taille du monde.
- *Un monde plus petit* prend les premiers domaines de chaque famille : deux sur huit à 240 notions, quatre sur huit à 480.
- *Une idée* porte le nom des deux notions que le système n’arrivait pas à articuler quand elle est née : « miroir × équation ». Elle garde ce nom même si d’autres notions s’y relient ensuite ; sa fiche les donne toutes.

Ce que ce placement donne, mesuré sur la géométrie du monde : à 960 notions, les quatre plus proches voisins d’un domaine sont de sa famille dans 58 % des cas, d’une famille voisine dans 42 %, jamais d’une famille éloignée ; 57 des 79 ponts de départ relient deux domaines qui ont un thème en commun. Les 22 autres relient des domaines de familles voisines sans rien de particulier en commun : la boulangerie et la photographie, la fromagerie et la médecine. À 480 notions, 22 ponts sur 39 relient des domaines qui se ressemblent. À 240 notions, avec deux domaines par famille, un domaine a surtout des voisins d’autres familles : 4 ponts sur 19 seulement.

Trois choses à savoir pour lire ces noms sans se tromper.

- Le moteur ignore le sens des mots. Dans la maquette, « pain » et « farine » vont ensemble parce qu’elles sont du même domaine et que les mêmes pensées les réunissent, pas parce que l’une sert à faire l’autre. J’ai choisi les mots, leur ordre dans chaque domaine et la place des familles.
- Une pensée à plusieurs domaines prend une fois sur deux un domaine voisin, et une fois sur deux un domaine quelconque. On voit donc passer des pensées qui se comprennent, quand la boulangerie rencontre la cuisine, et d’autres qui tiennent ensemble des choses sans rapport : « miroir, équation, inconnue, pain », relevée dans un essai. Les secondes ne sont pas une erreur d’habillage : c’est ce que le monde demande, et c’est là que naissent la plupart des idées.
- Le nom d’une idée dit d’où elle vient, pas ce qu’elle est. « miroir × équation » n’est pas un concept que le système aurait compris : c’est une notion nouvelle qui tient quelques unités de chacune des deux, et par laquelle les pensées peuvent passer.

**Ce sont des choix de ma part, pas des mesures.** La forme du réseau de départ, le nombre d’unités et la part d’unités empruntées, l’ampleur des pensées, la densité de leur toile et le poids des notions centrales, la part des besoins lointains, les capacités des carrefours, les prix, les poids et les références de la jauge. Plusieurs de ces choix décident du résultat ; les sections 5.2 et 5.5 à 5.8 les font varier.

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

**R1 — Assemblage et routage.** Une pensée arrive : ses notions, et sa toile d’articulations, resserrée autour de ses notions centrales. Le système tient toutes les notions ensemble et fait chaque articulation par le chemin le moins coûteux : les liaisons traversées, plus la traversée des carrefours chargés (R10). Toutes les articulations sont faites dans le même pas. Le système ne connaît pas le rang des notions : il constate seulement que certaines reviennent sans cesse, et les routes qui y mènent s’élargissent (R2) ou se construisent (R5).

**R6 — Activité libre.** Trois formes.

*Tâtonner.* Quand une articulation déjà rencontrée a dû emprunter au moins deux liaisons, le système cherche mieux, une fois sur deux au départ. Entre deux domaines : il réexamine d’abord ce qu’il a en réserve (les liaisons connues entre ces deux domaines, puis les idées qui touchent les deux) ; à défaut, il essaie la liaison directe entre les deux bouts ; si elle a déjà été essayée, une liaison qui garde l’un des deux bouts, vers une autre notion du domaine d’en face ou vers une idée qui y mène déjà. Si rien n’est possible, il peut former une notion nouvelle. Dans un domaine, la liaison directe est connue : il refait seulement le calcul de la projection. C’est ainsi que des routes directes se construisent autour des notions centrales.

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
| Agitation | La part de l’effort passée en activité libre | 20 % | 1,5 % de l’effort |
| Naissances | Les notions nouvelles | 25 % | 1,25 par tour pour 100 notions |
| Trouvailles | Les liaisons trouvées | 15 % | 0,21 par tour pour 100 notions |
| Chantiers | Les routes mises en construction | 20 % | 0,75 par tour pour 100 notions |
| Étonnement | Les articulations nouvelles, ou qui coûtent tout autre chose que la dernière fois (20 % d’écart) | 20 % | 5 % des articulations |

```
note d’un signe = x / (x + référence)        0,5 à la référence, 0,75 au triple, 0,25 au tiers
jauge           = 100 × moyenne des notes, pondérée par les poids
```

Les références ont été calibrées pour que le modèle complet, sans pondération, se lise à 50 en moyenne dans le monde de départ. 50 n’est donc pas « le bon niveau » : c’est celui où ce système se place de lui-même dans ce monde. Elles ont été recalibrées pour cette version, parce que le monde a changé. La jauge ne change rien par elle-même.

**R11 — Pondération.** Elle tient la jauge autour d’un niveau visé : 50, à 15 points près. Tant que la jauge reste dans cette zone, elle ne touche à rien. Au-dessus, elle réduit toute la part libre (tâtonner, explorer, divaguer, créer) d’un même facteur ; en dessous, elle l’augmente. Un écart de 10 points au-delà de la zone change ce facteur de 20 % par tour. Il reste entre un dixième et huit.

**R10 — Limites des carrefours (ressources limitées).** Elles valent pour toute notion, créée ou non.

```
traiter :     effort ajouté à chaque passage par une notion = 0,25 × (charge / 60)³
distribuer :  largeur totale de ses voies ≤ 30
```

La charge d’une notion est le nombre de passages par tour qui la traversent sans s’y arrêter, mesuré sur deux tours. À la moitié de sa capacité, un passage coûte 0,03 de plus ; à sa capacité, 0,25 ; au double, 2. Quand la largeur totale des voies d’une notion dépasse sa limite, toutes ses voies cèdent la même fraction, et aucune voie nouvelle ne peut s’y raccorder. Une notion centrale où une pensée s’arrête n’est pas comptée dans la charge : seule compte une notion qu’on traverse. C’est la seconde limite, celle de la distribution, qui arrête les notions centrales.

**Non simulé.** L’arbre des idées et le tri des pistes (R7), l’action, le test et le retour d’expérience, la fusion et le redécoupage des notions. Une limite à ce qu’une pensée peut tenir à la fois (la mémoire de travail), que le modèle prévoit : ici, tenir seize notions ne coûte rien de plus que la somme de leurs articulations.

## 4. Protocole

<!-- AUTO:PROTOCOLE -->
Tous les mondes ont 960 notions en 80 domaines, sauf dans le tableau des tailles. Tableau des variantes : 6 mondes, 150 tours par monde. Autres tableaux : 3 mondes, 100 tours. Tous les tours sont comptés, y compris ceux du début, où le réseau se construit. Monde de départ : 1 pont par domaine au départ ; chaque notion est portée par 6 unités, dont 15 % empruntées en moyenne à un domaine proche ; une pensée réunit de 3 à 16 notions (7 en moyenne au réglage, un peu moins en pratique parce qu’un domaine n’en compte que 12), d’un à 4 domaines, tenues par une toile d’articulations ; dans chaque domaine les notions ont un rang, et une pensée prend ses notions et tisse sa toile d’autant plus volontiers autour d’une notion qu’elle est centrale (poids 1 / rang) ; le monde demande 2,1 articulations par notion et par tour ; le foyer prend 40 % des demandes. Système de départ : pour chaque articulation, il a 3,0 % de chances de partir en plus pour une marche libre et 0,7 % d’essayer une liaison au hasard ; il tâtonne une fois sur deux quand une articulation qui revient fait un détour, et un rapprochement impossible donne naissance à une notion 30 % du temps ; ces quatre parts sont ensuite réglées par le système lui-même, et la pondération tient sa jauge d’ébullition à 50 ± 15. Une unité de largeur coûte 0,133 d’effort par tour, chaque route un forfait de 0,133, et la largeur totale est plafonnée à 6 par notion. Une notion traite 60 passages par tour sans peine, et ne peut entretenir plus de 30 de largeur de voies. Dans un même monde, toutes les variantes vivent exactement la même suite de pensées et d’indices. Les écarts sont des moyennes de différences appariées, suivies de leur erreur type. Dans chaque tableau, la ligne en gras est le réglage de départ.
<!-- /AUTO:PROTOCOLE -->

La dépense par pas additionne quatre postes : l’effort de la pensée demandée, l’activité libre (essais, marches, notions créées), les chantiers (construction et projections) et l’entretien. Moins, c’est mieux. Un pas étant une pensée entière, c’est la dépense rapportée à une articulation qui se compare d’une version à l’autre : 1,16 quand une demande était une file de quatre notions, 1,11 avec des toiles sans notion centrale, 1,01 maintenant.

**Lire un écart.** `+5 %` : la variante dépense 5 % de plus que le modèle complet, donc le mécanisme retiré rapportait. `−5 %` : elle dépense moins, donc il coûtait plus qu’il ne rapportait, ou bien c’est une contrainte qu’on a levée. Un écart plus petit que deux fois son erreur type n’est pas un résultat.

**Deux façons de compter l’activité libre.** Comme une dépense en plus, ou comme une part d’activité qui existe de toute façon : dans ce second cas, on compare les dépenses sans le poste « activité libre ». Le tableau des variantes donne les deux.

## 5. Résultats

### 5.1 Retirer un mécanisme à la fois

<!-- AUTO:VARIANTES -->
| Variante | Dépense par pas | dont tâches | dont activité libre | dont chantiers | dont entretien | Routes | Pensées passant par une idée | Écart au modèle complet | Le même, sans compter l’activité libre | Mondes où elle fait moins bien |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Modèle complet** | 7,591 | 4,927 | 0,101 | 0,064 | 2,498 | 1453 | 32,7 % | référence | référence | — |
| Sans création de notions | 15,231 | 12,517 | 0,301 | 0,051 | 2,362 | 1338 | 0,0 % | +100,1 % ± 17,0 | +98,8 % ± 17,2 | 6 sur 6 |
| Sans création en tâtonnant | 8,811 | 6,135 | 0,148 | 0,053 | 2,476 | 1406 | 27,1 % | +16,1 % ± 0,8 | +15,7 % ± 0,9 | 6 sur 6 |
| Idées simples ponts à la naissance | 7,599 | 4,939 | 0,101 | 0,064 | 2,495 | 1454 | 32,3 % | +0,1 % ± 0,2 | +0,1 % ± 0,3 | 3 sur 6 |
| Sans divagation | 7,521 | 4,917 | 0,053 | 0,064 | 2,487 | 1446 | 32,7 % | −0,9 % ± 0,3 | −0,3 % ± 0,3 | 1 sur 6 |
| Sans exploration au hasard | 7,589 | 4,930 | 0,104 | 0,065 | 2,490 | 1447 | 32,4 % | −0,0 % ± 0,2 | −0,1 % ± 0,3 | 3 sur 6 |
| Sans tâtonnement | 9,917 | 7,048 | 0,439 | 0,022 | 2,408 | 1375 | 29,0 % | +30,6 % ± 1,4 | +26,5 % ± 1,6 | 6 sur 6 |
| Sans aucune activité libre | 49,550 | 47,425 | 0,000 | 0,000 | 2,125 | 1158 | 0,0 % | +550,2 % ± 93,0 | +558,8 % ± 94,1 | 6 sur 6 |
| Sans anticipation | 7,583 | 4,937 | 0,098 | 0,063 | 2,484 | 1443 | 32,1 % | −0,1 % ± 0,3 | −0,1 % ± 0,3 | 2 sur 6 |
| Sans réserve | 7,630 | 4,967 | 0,110 | 0,042 | 2,512 | 1502 | 33,0 % | +0,5 % ± 0,5 | +0,4 % ± 0,5 | 4 sur 6 |
| Sans projection ni chantiers | 9,034 | 6,520 | 0,166 | 0,000 | 2,348 | 1447 | 42,7 % | +19,1 % ± 1,6 | +18,5 % ± 1,5 | 6 sur 6 |
| Sans fermeture de routes | 7,920 | 5,072 | 0,112 | 0,055 | 2,681 | 1763 | 32,7 % | +4,3 % ± 0,3 | +4,3 % ± 0,3 | 6 sur 6 |
| Sans limite aux carrefours | 7,110 | 4,517 | 0,105 | 0,071 | 2,417 | 1351 | 28,2 % | −6,3 % ± 0,5 | −6,4 % ± 0,4 | 0 sur 6 |
| Sans consolidation | 7,537 | 4,917 | 0,100 | 0,066 | 2,453 | 1438 | 32,1 % | −0,7 % ± 0,4 | −0,7 % ± 0,4 | 1 sur 6 |
| Sans aucune régulation | 7,969 | 5,183 | 0,294 | 0,047 | 2,445 | 1429 | 31,7 % | +5,0 % ± 0,4 | +2,5 % ± 0,4 | 6 sur 6 |
| Sans dosage selon le contexte | 7,606 | 4,935 | 0,108 | 0,066 | 2,497 | 1454 | 32,4 % | +0,2 % ± 0,2 | +0,1 % ± 0,2 | 4 sur 6 |
| Sans méta-apprentissage | 7,778 | 5,052 | 0,202 | 0,043 | 2,481 | 1443 | 32,1 % | +2,5 % ± 0,3 | +1,2 % ± 0,3 | 6 sur 6 |
| Sans curiosité | 7,604 | 4,946 | 0,097 | 0,064 | 2,496 | 1454 | 31,6 % | +0,2 % ± 0,3 | +0,2 % ± 0,4 | 3 sur 6 |
| Sans métacognition | 7,753 | 5,131 | 0,119 | 0,060 | 2,442 | 1420 | 31,6 % | +2,1 % ± 0,2 | +1,9 % ± 0,2 | 6 sur 6 |
| Sans métaplasticité | 7,601 | 4,954 | 0,101 | 0,065 | 2,481 | 1447 | 32,3 % | +0,1 % ± 0,2 | +0,1 % ± 0,2 | 4 sur 6 |
| Sans pondération de l’ébullition | 7,595 | 4,909 | 0,117 | 0,067 | 2,502 | 1457 | 31,8 % | +0,0 % ± 0,3 | −0,2 % ± 0,3 | 4 sur 6 |
| Entretien : érosion proportionnelle | 9,724 | 5,915 | 0,108 | 0,114 | 3,587 | 2356 | 32,4 % | +28,1 % ± 1,2 | +28,4 % ± 1,2 | 6 sur 6 |
| Entretien : priorité à l’usage | 8,929 | 5,784 | 0,113 | 0,083 | 2,949 | 2027 | 32,0 % | +17,6 % ± 0,6 | +17,7 % ± 0,7 | 6 sur 6 |
| Entretien : la même largeur pour toutes | 9,999 | 6,162 | 0,110 | 0,128 | 3,599 | 2379 | 32,0 % | +31,7 % ± 1,2 | +32,0 % ± 1,2 | 6 sur 6 |
| Entretien : élagage dur | 8,524 | 5,656 | 0,106 | 0,073 | 2,689 | 1422 | 32,3 % | +12,3 % ± 0,6 | +12,4 % ± 0,6 | 6 sur 6 |
| Réseau figé | 56,324 | 54,201 | 0,000 | 0,000 | 2,124 | 1839 | 0,0 % | +639,5 % ± 93,5 | +649,3 % ± 94,6 | 6 sur 6 |
<!-- /AUTO:VARIANTES -->

<!-- AUTO:DETAIL -->
Dans le modèle complet, un monde de 960 notions compte 273 besoins habituels et 290 pas par tour. Une pensée réunit 6,6 notions en moyenne, de 1,66 domaines, et les articule par 7,5 articulations, dont 17 % entre deux domaines. Pour les faire, elle emprunte 1,89 voies par articulation et traverse 2,2 notions qui ne sont pas les siennes. Une articulation coûte 0,51 dans un domaine et 1,38 entre deux domaines. Par pas (une pensée), le système dépense 4,927 sur les tâches (dont 0,395 dus à la charge des carrefours traversés), 0,101 en activité libre (0,039 à tâtonner, 0,007 à explorer au hasard, 0,055 à divaguer ; la création de notions compte pour 0,022 dans ces trois postes), 0,064 en chantiers et projections, et 2,498 en entretien (1,833 pour la largeur, 0,665 de forfaits). L’activité libre fait 1,3 % de la dépense, l’entretien 33 %. Il garde en moyenne 4002 de largeur (4,2 par notion) sur 1453 routes, ouvre 1243 chantiers et ferme 2113 routes. En moyenne, 1,6 notions sont chargées au-delà de leur capacité de traitement, et 42 ont atteint leur limite de largeur. Toute la dépense, rapportée à une articulation : 1,013.
<!-- /AUTO:DETAIL -->

**La création de notions est le premier levier.** Sans elle, la dépense double (+100 % ± 17). Entre domaines éloignés, aucune liaison directe n’est possible : seule une notion nouvelle peut raccourcir l’articulation. Et sans idées pour les soulager, les carrefours de départ saturent : leur charge coûte alors 6,1 par pas, quinze fois plus que dans le modèle complet (0,39).

**Ce sont les idées nées d’un problème qui comptent.** Sans tâtonnement, +30,6 % ; en gardant le tâtonnement mais en lui interdisant de créer, +16,1 %. L’exploration au hasard ne change rien de mesurable (0,0 % ± 0,2). La divagation coûte un peu plus qu’elle ne rapporte : la retirer fait économiser 0,9 % (± 0,3), et ne change rien de mesurable au reste de la dépense. Encore le système l’a-t-il réduite de lui-même à sa part réservée (section 5.4). Ce résultat contredit le modèle ; la section 7 dit ce qui, dans la maquette, peut l’expliquer.

**Faire naître les idées simples ponts ne change rien de mesurable** (+0,1 % ± 0,2). Une idée qui reçoit ses deux premières travées se relie aussitôt, si cela vaut la peine, aux autres notions dont elle est née ; mais cela n’arrive que 34 fois par monde, pour 154 idées construites. Ce sont les notions qui viennent s’y relier plus tard, en tâtonnant, qui en font des nœuds (section 5.3).

**Sans aucune activité libre, le réseau s’engorge.** La dépense est multipliée par six ou sept (+550 % ± 93) : rien ne se construit, tout le trafic passe par les carrefours de départ, et leur charge coûte 39 par pas. Ce chiffre dit surtout qu’un réseau qui ne se restructure pas ne tient pas sous les limites des carrefours. Sa valeur exacte dépend de la forme que j’ai donnée au coût de saturation. Il est plus élevé que dans la version précédente (où la dépense était multipliée par quatre) : le réseau de départ n’est pas organisé autour des notions centrales, et un système qui ne construit rien ne peut pas s’y adapter.

**Construire avant le trafic paie** : +19,1 % sans projection ni chantiers. La fermeture de routes vaut 4,3 %. L’anticipation sur indices ne change rien de mesurable (−0,1 % ± 0,3). La réserve non plus dans ce tableau (+0,5 % ± 0,5) : la section 5.4 y revient.

**La consolidation ne change rien de mesurable ici** (−0,7 % ± 0,4 sans elle). Elle ralentit l’érosion et la revue des routes qui ont beaucoup servi. Or, dans ce monde, un besoin qui disparaît ne revient pas : ces routes ne resserviront pas. Le modèle attend qu’elle rapporte ; la raison de l’écart tient au monde simulé.

**Les limites des carrefours** coûtent 6 % (section 5.6). **La régulation** est reprise en section 5.4, **la jauge d’ébullition** en section 5.5, **les règles d’entretien** en section 5.10. Un réseau figé, sans plasticité, dépense sept fois plus.

### 5.2 La complexité des pensées, et leurs notions centrales

<!-- AUTO:CENTRALITE -->
Dans le modèle complet, la notion la plus articulée d’une pensée tient à 4,2 autres en moyenne : 56 % des articulations de la pensée passent par elle. D’une pensée à l’autre, la notion la plus centrale de chaque domaine figure dans 58 % des articulations ; les trois plus centrales prennent 55 % des bouts d’articulation, alors qu’elles ne sont que trois sur douze. À la fin, une notion de rang 1 garde 7,0 routes en moyenne (11 pour la mieux reliée, en moyenne d’un monde à l’autre), pour 23,1 de largeur en tout, et 24 % d’entre elles ont atteint leur limite de distribution (30). Une notion de rang 2 ou 3 garde 3,3 routes, une notion ordinaire (rangs 4 à 12) 1,8.
<!-- /AUTO:CENTRALITE -->

Huit mondes, qui demandent tous le même trafic : 2,1 articulations par notion et par tour. Seule change la façon dont ces articulations sont regroupées en pensées, et le poids des notions centrales. La part des besoins entre domaines a été réglée, monde par monde, pour que la part des articulations entre domaines reste voisine de 16 %. Trois lignes ne diffèrent que par la centralité : sans notion centrale (c’était la version précédente), avec des notions centrales (le monde de départ), avec des notions très centrales. Dans chaque monde, la référence est le modèle complet.

<!-- AUTO:PENSEES -->
| Monde | Notions par pensée | Articulations par pensée | La notion la plus articulée tient à | Articulations entre domaines | Besoins habituels | Dépense par articulation | dans un domaine | entre deux domaines | Sans création | Sans aucune activité libre |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Paires : deux notions, une articulation | 2,0 | 1,0 | 1,0 autres | 15,7 % | 2016 | 1,082 ± 0,005 | 0,51 | 1,89 | +66,9 % ± 8,9 | +305,0 % ± 63,4 |
| Files de quatre notions | 3,8 | 2,8 | 1,7 autres | 16,3 % | 714 | 1,106 ± 0,011 | 0,56 | 1,53 | +79,4 % ± 14,2 | +218,4 % ± 12,2 |
| Arbres de sept notions (sans articulation en plus) | 6,8 | 5,8 | 3,5 autres | 14,5 % | 359 | 0,987 ± 0,024 | 0,50 | 1,39 | +58,4 % ± 17,8 | +241,5 % ± 54,3 |
| Toiles de sept notions, sans notion centrale (la version précédente) | 6,5 | 7,2 | 3,2 autres | 15,9 % | 273 | 1,129 ± 0,021 | 0,60 | 1,49 | +137,5 % ± 69,9 | +269,7 % ± 94,0 |
| **Toiles de sept notions, à notions centrales** | 6,7 | 7,6 | 4,2 autres | 16,5 % | 273 | 1,022 ± 0,004 | 0,53 | 1,41 | +120,6 % ± 44,3 | +364,7 % ± 18,4 |
| Toiles de sept notions, à notions très centrales | 6,7 | 7,6 | 4,5 autres | 16,8 % | 273 | 0,982 ± 0,002 | 0,51 | 1,36 | +153,6 % ± 48,6 | +390,8 % ± 28,5 |
| Toiles serrées de sept notions | 6,3 | 9,6 | 5,0 autres | 17,4 % | 200 | 1,068 ± 0,015 | 0,56 | 1,45 | +250,4 % ± 81,7 | +581,7 % ± 146,8 |
| Toiles amples (jusqu’à 24 notions) | 11,2 | 14,0 | 6,6 autres | 15,1 % | 149 | 1,010 ± 0,011 | 0,54 | 1,43 | +285,9 % ± 96,3 | +647,2 % ± 258,2 |
<!-- /AUTO:PENSEES -->

Ce que le réseau fait des notions centrales :

<!-- AUTO:CENTRALES -->
| Monde | Articulations où figure la notion la plus centrale d’un domaine | Routes qu’elle garde, à la fin | dont la mieux reliée | Sa largeur de routes | Celles qui ont atteint leur limite | Routes d’une notion de rang 2 ou 3 | Routes d’une notion ordinaire (rangs 4 et plus) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Paires : deux notions, une articulation | 56 % | 6,0 ± 0,0 | 12 | 20,0 | 17 % | 3,4 | 1,9 ± 0,0 |
| Files de quatre notions | 40 % | 5,5 ± 0,1 | 12 | 17,9 | 13 % | 3,7 | 2,2 ± 0,1 |
| Arbres de sept notions (sans articulation en plus) | 64 % | 7,7 ± 0,1 | 13 | 24,6 | 37 % | 3,2 | 1,8 ± 0,0 |
| Toiles de sept notions, sans notion centrale (la version précédente) | 17 % | 3,3 ± 0,1 | 12 | 10,2 | 6 % | 3,0 | 2,8 ± 0,0 |
| **Toiles de sept notions, à notions centrales** | 57 % | 6,7 ± 0,2 | 11 | 22,1 | 27 % | 3,4 | 1,8 ± 0,0 |
| Toiles de sept notions, à notions très centrales | 68 % | 7,6 ± 0,0 | 13 | 25,2 | 37 % | 3,1 | 1,5 ± 0,0 |
| Toiles serrées de sept notions | 54 % | 5,8 ± 0,1 | 12 | 19,4 | 18 % | 3,2 | 1,7 ± 0,0 |
| Toiles amples (jusqu’à 24 notions) | 61 % | 7,1 ± 0,3 | 13 | 22,7 | 33 % | 3,3 | 1,9 ± 0,0 |
<!-- /AUTO:CENTRALES -->

Et ce que deviennent les idées :

<!-- AUTO:PENSEES_IDEES -->
| Monde | Idées qui ont reçu une route | Routes par idée reliée | Idées à trois routes ou plus | Pensées passant par une idée | Idées traversées par pensée | Jauge d’ébullition |
|---|---:|---:|---:|---:|---:|---:|
| Paires : deux notions, une articulation | 133 | 2,06 ± 0,00 | 6 % ± 1 | 9,5 % | 0,11 | 52 |
| Files de quatre notions | 188 | 2,23 ± 0,02 | 19 % ± 2 | 24,7 % | 0,29 | 52 |
| Arbres de sept notions (sans articulation en plus) | 152 | 2,43 ± 0,04 | 31 % ± 2 | 38,0 % | 0,49 | 50 |
| Toiles de sept notions, sans notion centrale (la version précédente) | 133 | 2,57 ± 0,01 | 38 % ± 1 | 31,1 % | 0,44 | 50 |
| **Toiles de sept notions, à notions centrales** | 119 | 2,53 ± 0,09 | 39 % ± 5 | 32,3 % | 0,47 | 49 |
| Toiles de sept notions, à notions très centrales | 114 | 2,57 ± 0,05 | 40 % ± 2 | 30,9 % | 0,44 | 48 |
| Toiles serrées de sept notions | 91 | 2,60 ± 0,03 | 42 % ± 0 | 25,4 % | 0,41 | 48 |
| Toiles amples (jusqu’à 24 notions) | 114 | 2,57 ± 0,07 | 37 % ± 3 | 37,2 % | 0,63 | 48 |
<!-- /AUTO:PENSEES_IDEES -->

**Sans notion centrale, aucune notion ne ressort.** Dans le monde où toutes les notions se valent, la notion la plus articulée d’une pensée tient à 3,2 autres, et la notion de rang 1 d’un domaine ne figure que dans 17 % des articulations, pas plus qu’une autre. À la fin, toutes gardent à peu près trois routes (3,3 pour le rang 1, 2,8 pour les rangs 4 à 12). C’est ce que vous aviez relevé : chaque notion n’y communique qu’avec une, deux ou trois autres.

**Avec des notions centrales, le réseau se réorganise autour d’elles.** Dans le monde de départ, la notion la plus articulée d’une pensée tient à 4,2 autres, et la notion de rang 1 d’un domaine figure dans 57 % des articulations. Le système ne connaît pas ce rang, et son réseau de départ n’en tient pas compte. À l’usage, il construit des routes vers elle : à la fin, une notion de rang 1 en garde 6,7 (± 0,2), la mieux reliée 11, alors qu’une notion ordinaire n’en garde plus que 1,8. Avec des notions très centrales : 68 % des articulations, 7,6 routes, et 1,5 pour une notion ordinaire.

**Elles butent sur ce qu’un carrefour peut distribuer.** Une notion de rang 1 entretient 22 de largeur de routes en moyenne, pour une limite de 30, et 27 % d’entre elles l’ont atteinte (37 % quand les notions sont très centrales). Au-delà, plus aucune route ne peut s’y raccorder : c’est la règle R10 qui empêche une notion centrale de tout relier.

**Des notions centrales rendent la pensée moins coûteuse.** À trafic égal, la dépense par articulation passe de 1,129 (± 0,021) sans notion centrale à 1,022 (± 0,004) avec, et à 0,982 (± 0,002) quand elles sont très centrales : 9 % et 13 % de moins. Explication probable, que je n’ai pas isolée : les mêmes articulations reviennent plus souvent, donc moins de routes différentes suffisent (1 458 contre 1 544), et elles sont plus larges.

**Des pensées complexes ne coûtent pas plus cher par articulation.** Avec des notions centrales, la dépense par articulation va de 0,99 à 1,11 dans les six mondes qui ne diffèrent que par la forme des pensées : 1,08 pour des paires, 1,11 pour des files, puis de 0,99 à 1,07 pour des arbres, des toiles, des toiles serrées et des toiles amples. Le réseau que le système construit sert donc aussi bien des pensées de onze notions tenues par quatorze articulations que des paires. Dans un domaine, une articulation coûte de 0,51 à 0,56 ; entre deux domaines, de 1,39 à 1,53, et 1,89 dans le monde de paires. Explication probable de ce dernier chiffre, que je n’ai pas isolée : dans un monde de paires, une pensée inédite est tout entière une liaison entre deux domaines pris au hasard, la plus coûteuse qui soit, alors que dans une pensée complexe la nouveauté est diluée parmi des articulations ordinaires.

**Plus les pensées sont complexes, plus les idées deviennent des nœuds.** La part des idées qui ont trois routes ou plus passe de 6 % dans le monde de paires à 19 % dans celui des files, 31 % dans celui des arbres, et de 37 à 42 % dans les mondes de toiles. La centralité, elle, n’y change rien de mesurable (38 %, 39 % et 40 % dans les trois mondes qui ne diffèrent que par là).

**La création compte dans tous ces mondes** : s’en priver coûte de 58 à 154 % dans six d’entre eux, et multiplie la dépense par trois ou quatre dans les mondes de toiles serrées et de toiles amples, avec des erreurs types très larges. Se priver de toute activité libre multiplie la dépense par trois à sept. Je ne vois pas de tendance nette : ces chiffres dépendent de la saturation de quelques carrefours.

Ces lignes reposent sur 3 mondes et 100 tours chacune.

### 5.3 Les notions créées

<!-- AUTO:IDEES -->
Dans le modèle complet, 1598 notions nouvelles naissent par monde en 150 tours : 862 en tâtonnant, 374 en explorant au hasard, 363 en divaguant. 154 reçoivent au moins une route (150 nées du tâtonnement, 2 de l’exploration, 3 de la divagation). En moyenne, 396 idées sont en mémoire, dont 83 reliées au réseau ; 134 fois, une notion de plus s’est révélée pouvoir s’y relier. À la fin, une idée reliée a 2,62 routes en moyenne (la plus reliée en a 6, en moyenne d’un monde à l’autre), et 43 % en ont trois ou plus : ce ne sont plus des ponts entre deux notions, mais des nœuds où plusieurs s’articulent. 34 travées de plus que les deux premières ont été ouvertes dès la naissance. 32,7 % des pensées passent par au moins une notion créée.
<!-- /AUTO:IDEES -->

Ce que chaque forme d’activité libre coûte, ce qu’elle trouve, et la part que le système lui a laissée :

<!-- AUTO:FORMES -->
| Forme d’activité libre | Dépense par pas | Essais par monde | Liaisons trouvées | Chantiers ouverts à cette occasion | Idées nées | Idées qui ont reçu une route | Part apprise, à la fin |
|---|---:|---:|---:|---:|---:|---:|---:|
| Tâtonner | 0,039 | 5809 | 266 | 1111 | 862 | 149,5 | × 4,00 |
| Explorer au hasard | 0,007 | 507 | 7 | 3 | 374 | 1,7 | × 0,25 |
| Divaguer | 0,055 | 455 | 71 | 20 | 363 | 3,0 | × 0,25 |
<!-- /AUTO:FORMES -->

**Une idée sur dix reçoit une route.** Sur 1 598 idées nées par monde, 154 sont construites. Presque toutes viennent du tâtonnement (150) : elles naissent d’une articulation qui revient, entre les notions mêmes qu’elle doit relier. L’exploration au hasard et la divagation en font naître 736 à elles deux, et 4 ou 5 seulement reçoivent une route.

**Une idée est un nœud, pas seulement un pont.** À la fin, une idée reliée a 2,6 routes en moyenne, 6 au plus, et quatre sur dix en ont trois ou plus. 134 fois par monde, une notion de plus s’est révélée pouvoir s’y relier.

**Aucune ne devient un carrefour universel.** Dans trois mondes, après 150 tours, 78 à 87 idées ont au moins une vraie route. Elles touchent 2,4 domaines en moyenne : deux pour deux idées sur trois, trois pour une sur quatre, quatre ou cinq pour les autres, sur 80 domaines. C’est la conséquence directe des unités : une idée ne tient que six unités, prises aux notions dont elle est née. Une idée traite 3 passages par tour en moyenne. Mais quelques-unes sont très chargées : dans un des trois mondes, une idée en traite 84, au-delà de sa capacité.

**Il en faut donc beaucoup.** En moyenne, 83 idées sont reliées au réseau en même temps, et 32,7 % des pensées passent par l’une d’elles au moins.

**Ce que la création ne fait pas ici.** Une idée ne raccourcit que des articulations, et ne décharge que des carrefours. Elle ne dispense pas de parcourir les notions qu’elle réunit, et elle n’ouvre aucune question nouvelle (section 7).

### 5.4 La régulation

<!-- AUTO:REGULATION -->
Dans le modèle complet, la dose de la part libre vaut en moyenne 0,92 fois le réglage de départ. À la fin, le système a multiplié la part du tâtonnement par 4,00, celle de l’exploration au hasard par 0,25, celle de la divagation par 0,25 et la chance de créer par 3,93. Il a vérifié 1116 projections par monde : les routes construites donnent en moyenne 1,14 fois ce qu’il en attendait. Il a cessé de chercher une liaison directe entre 205 paires de domaines. Sa jauge d’ébullition vaut 48 en moyenne ; la pondération a multiplié la part libre par 0,81 en moyenne, et la jauge a passé 5 % du temps à plus de 15 points du niveau visé.
<!-- /AUTO:REGULATION -->

**Ce que le système règle de lui-même.** Il pousse au maximum les deux formes qui rapportent : le tâtonnement et la création, à quatre fois leur réglage de départ ou presque. Il réduit les deux autres, l’exploration au hasard et la divagation, à leur part réservée, un quart du réglage de départ. Il retrouve ainsi ce que les mesures de la section 5.1 montrent de l’extérieur.

**Ce que la régulation rapporte.** Retirer les six régulateurs à la fois coûte 5,0 % (± 0,4). Deux d’entre eux comptent : sans méta-apprentissage, +2,5 % (± 0,3) ; sans métacognition, +2,1 % (± 0,2). Les quatre autres ne changent rien de mesurable : dosage +0,2 % (± 0,2), curiosité +0,2 % (± 0,3), métaplasticité +0,1 % (± 0,2), pondération de l’ébullition 0,0 % (± 0,3).

**D’où vient le gain.** Le méta-apprentissage économise surtout l’activité libre qui ne rapportait pas : sans lui, elle coûte 0,202 par pas au lieu de 0,101. La métacognition fait deux choses, que je n’ai pas séparées : elle corrige les projections (les routes construites donnent 1,14 fois ce que leur projection en attendait : les projections sont un peu prudentes), et elle fait cesser la recherche d’une liaison directe entre 205 paires de domaines par monde, où le système tournait en rond.

**La réserve et la pondération.** Dans le tableau des variantes, se priver de la réserve ne coûte que 0,5 % (± 0,5), ce qui n’est pas mesurable. Une mesure à part (6 mondes, 100 tours) regarde pourquoi. Sans réserve, le système oublie ce qu’il a trouvé et le retrouve sans cesse : sa jauge d’ébullition monte de 51 à 65. Quand la pondération est coupée, cet oubli coûte 1,2 % (± 0,4). Quand elle est en service, elle tempère la part libre (× 0,36 en moyenne), la jauge redescend à 59, et l’oubli coûte 0,7 % (± 0,4), ce qui n’est plus mesurable. L’écart entre ces deux chiffres n’est pas établi (0,5 ± 0,6) : je ne peux pas affirmer que la pondération compense l’absence de réserve.

**Pourquoi quatre régulateurs ne se voient pas.** Les raisons tiennent au monde simulé. Rien n’y presse jamais, alors que le dosage du modèle sert surtout à réduire l’exploration quand le temps manque. Une trouvaille n’y vaut que par les articulations qu’elle raccourcit : la curiosité ne peut pas y mener à une question nouvelle, et l’exploration qu’elle oriente est déjà réduite au minimum. La métaplasticité change la vitesse à laquelle une route s’élargit, pas la largeur où elle se stabilise. Et la pondération n’a rien à corriger quand la part libre est déjà bien réglée (section 5.5).

### 5.5 La jauge d’ébullition

Les cinq signes, dans le modèle complet :

<!-- AUTO:SIGNES -->
| Signe | Poids dans la jauge | Référence (vaut 50 sur 100) | Valeur moyenne, modèle complet | Note moyenne sur 100 |
|---|---:|---:|---:|---:|
| Agitation | 0,20 | 1,50 % de l’effort | 1,34 % de l’effort | 46 |
| Naissances | 0,25 | 1,25 par tour pour 100 notions | 1,12 par tour pour 100 notions | 46 |
| Trouvailles | 0,15 | 0,21 par tour pour 100 notions | 0,24 par tour pour 100 notions | 49 |
| Chantiers | 0,20 | 0,75 par tour pour 100 notions | 0,86 par tour pour 100 notions | 48 |
| Étonnement | 0,20 | 5,0 % des articulations | 5,8 % des articulations | 50 |
<!-- /AUTO:SIGNES -->

La jauge, variante par variante :

<!-- AUTO:EBULLITION -->
| Variante | Jauge moyenne | Agitation | Naissances | Trouvailles | Chantiers | Étonnement | Pondération moyenne de la part libre | Dépense : écart au modèle complet |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Modèle complet** | 48 | 46 | 46 | 49 | 48 | 50 | × 0,81 | référence |
| Sans création de notions | 39 | 55 | 0 | 54 | 45 | 54 | × 3,73 | +100,1 % ± 17,0 |
| Sans création en tâtonnant | 51 | 51 | 51 | 56 | 45 | 51 | × 0,85 | +16,1 % ± 0,8 |
| Idées simples ponts à la naissance | 48 | 46 | 46 | 49 | 49 | 50 | × 0,79 | +0,1 % ± 0,2 |
| Sans divagation | 44 | 32 | 46 | 44 | 48 | 50 | × 1,34 | −0,9 % ± 0,3 |
| Sans exploration au hasard | 47 | 46 | 42 | 49 | 49 | 50 | × 0,95 | −0,0 % ± 0,2 |
| Sans tâtonnement | 56 | 73 | 53 | 61 | 41 | 53 | × 0,63 | +30,6 % ± 1,4 |
| Sans aucune activité libre | 12 | 0 | 0 | 0 | 0 | 60 | × 7,82 | +550,2 % ± 93,0 |
| Sans anticipation | 47 | 45 | 47 | 48 | 48 | 50 | × 0,84 | −0,1 % ± 0,3 |
| Sans réserve | 57 | 48 | 62 | 85 | 47 | 50 | × 0,34 | +0,5 % ± 0,5 |
| Sans projection ni chantiers | 42 | 53 | 37 | 79 | 0 | 52 | × 1,99 | +19,1 % ± 1,6 |
| Sans fermeture de routes | 47 | 47 | 47 | 49 | 44 | 49 | × 0,86 | +4,3 % ± 0,3 |
| Sans limite aux carrefours | 47 | 49 | 47 | 48 | 46 | 46 | × 0,98 | −6,3 % ± 0,5 |
| Sans consolidation | 48 | 46 | 46 | 49 | 50 | 50 | × 0,79 | −0,7 % ± 0,4 |
| Sans aucune régulation | 56 | 71 | 51 | 66 | 47 | 50 | × 1,00 | +5,0 % ± 0,4 |
| Sans dosage selon le contexte | 49 | 47 | 48 | 50 | 49 | 50 | × 0,80 | +0,2 % ± 0,2 |
| Sans méta-apprentissage | 50 | 63 | 38 | 55 | 48 | 50 | × 0,75 | +2,5 % ± 0,3 |
| Sans curiosité | 48 | 45 | 45 | 51 | 49 | 50 | × 0,77 | +0,2 % ± 0,3 |
| Sans métacognition | 49 | 49 | 46 | 52 | 47 | 50 | × 0,83 | +2,1 % ± 0,2 |
| Sans métaplasticité | 47 | 46 | 46 | 48 | 49 | 50 | × 0,79 | +0,1 % ± 0,2 |
| Sans pondération de l’ébullition | 50 | 49 | 50 | 50 | 50 | 50 | × 1,00 | +0,0 % ± 0,3 |
| Entretien : érosion proportionnelle | 49 | 42 | 46 | 46 | 66 | 45 | × 0,80 | +28,1 % ± 1,2 |
| Entretien : priorité à l’usage | 49 | 45 | 47 | 47 | 59 | 49 | × 0,82 | +17,6 % ± 0,6 |
| Entretien : la même largeur pour toutes | 49 | 41 | 46 | 46 | 68 | 45 | × 0,80 | +31,7 % ± 1,2 |
| Entretien : élagage dur | 49 | 44 | 47 | 47 | 57 | 50 | × 0,82 | +12,3 % ± 0,6 |
| Réseau figé | 11 | 0 | 0 | 0 | 0 | 57 | × 7,82 | +639,5 % ± 93,5 |
<!-- /AUTO:EBULLITION -->

**Ce que la jauge lit.** Dans le modèle complet, elle vaut 48 en moyenne (50 quand la pondération est coupée : c’est ainsi qu’elle a été calibrée), et monte jusqu’à 60 après les premiers tours. Elle est plus haute au début, quand tout est à construire, puis redescend. Sans aucune activité libre, elle tombe à 12 : il ne reste que l’étonnement, qui vient du monde. Sans création, 39. Sans réserve, 57 : le système retrouve sans cesse ce qu’il a oublié. Sans aucune régulation, 56. Sans tâtonnement, 56 : privé de sa meilleure forme de recherche, le système pousse les autres.

**Une ébullition plus haute n’est pas une meilleure ébullition.** Les variantes qui dépensent le plus ne sont ni les plus calmes ni les plus agitées. La jauge mesure une quantité d’activité, pas ce qu’elle vaut.

Que se passe-t-il si l’on force le niveau ? Ici la pondération tient la jauge à un niveau visé, à 5 points près. La référence est le système sans pondération, qui trouve son niveau tout seul.

<!-- AUTO:NIVEAUX -->
| Pondération | Jauge obtenue | Pondération moyenne de la part libre | Dépense par pas | dont activité libre | Idées nées | Idées qui ont reçu une route | Écart à « sans pondération » |
|---|---:|---:|---:|---:|---:|---:|---:|
| Sans pondération | 51 | × 1,00 | 7,798 | 0,130 | 1270 | 122 | référence |
| **Réglage de départ (50 ± 15)** | 49 | × 0,80 | 7,768 | 0,111 | 1085 | 119 | −0,4 % ± 0,4 |
| Niveau visé 20 (± 5) | 33 | × 0,11 | 8,056 | 0,037 | 211 | 90 | +3,3 % ± 0,7 |
| Niveau visé 35 (± 5) | 36 | × 0,17 | 7,943 | 0,047 | 328 | 105 | +1,9 % ± 0,3 |
| Niveau visé 50 (± 5) | 50 | × 1,03 | 7,826 | 0,121 | 1124 | 128 | +0,4 % ± 0,1 |
| Niveau visé 65 (± 5) | 60 | × 5,25 | 8,038 | 0,375 | 1667 | 120 | +3,1 % ± 0,4 |
| Niveau visé 80 (± 5) | 62 | × 7,13 | 8,159 | 0,484 | 1850 | 124 | +4,6 % ± 0,4 |
<!-- /AUTO:NIVEAUX -->

**Le niveau où le système se place de lui-même est le moins coûteux.** Le forcer vers le calme coûte 1,9 % (± 0,3) à 35 et 3,3 % (± 0,7) à 20. Le forcer vers le bouillonnement coûte 3,1 % (± 0,4) à 65 et 4,6 % (± 0,4) à 80. Même le tenir serré à son niveau naturel, à 5 points près, coûte un peu (0,4 % ± 0,1) : la jauge monte et descend d’elle-même, et l’en empêcher ne rapporte rien. Le dosage et le méta-apprentissage placent donc déjà le système près du niveau qui lui convient, dans ce monde.

**La pondération ne peut pas tout.** Visée à 20, la jauge ne descend pas sous 33, alors que la part libre est divisée par neuf : l’étonnement et les chantiers ne dépendent pas d’elle. Visée à 80, elle ne dépasse pas 62, avec une part libre multipliée par sept : les idées naissent alors en masse (1 850 par monde au lieu de 1 270), mais il n’y en a pas plus qui reçoivent une route (124 contre 122). Bouillonner davantage ne produit pas plus d’idées utiles.

À quoi sert alors la pondération ? À rattraper une part libre mal réglée :

<!-- AUTO:GARDEFOU -->
| Réglage de la part libre | Sans pondération : dépense | jauge | Avec pondération : dépense | jauge | pondération moyenne | Ce que la pondération change |
|---|---:|---:|---:|---:|---:|---:|
| Part libre au réglage de départ | 7,798 | 51 | 7,768 | 49 | × 0,80 | −0,4 % ± 0,4 |
| Part libre réglée dix fois trop haut | 8,575 | 64 | 7,948 | 52 | × 0,16 | −7,3 % ± 0,3 |
| Part libre réglée dix fois trop bas | 8,216 | 33 | 8,037 | 40 | × 3,02 | −2,2 % ± 0,7 |
<!-- /AUTO:GARDEFOU -->

**Elle rattrape un excès.** Avec une part libre réglée dix fois trop haut, la jauge se lit à 64 et la dépense monte de 10 %. La pondération ramène la jauge à 52, en divisant la part libre par six, et fait gagner 7,3 % (± 0,3). Le méta-apprentissage seul n’y suffit pas : il ne peut diviser une part que par quatre.

**Elle rattrape aussi un défaut, moins nettement.** Avec une part libre réglée dix fois trop bas, la jauge se lit à 33. La pondération la remonte à 40, en triplant la part libre, et fait gagner 2,2 % (± 0,7).

**Au réglage de départ, elle ne change rien de mesurable** (−0,4 % ± 0,4). Elle agit pourtant : la jauge est au-dessus de la zone pendant les premiers tours, la pondération réduit alors la part libre, et la laisse ensuite à ce niveau (× 0,8 en moyenne) tant que la jauge reste dans la zone.

Ces lignes reposent sur 3 mondes et 100 tours chacune. Les poids et les références de la jauge sont des choix de ma part ; la page permet de changer les poids, le niveau visé et la tolérance.

### 5.6 Les limites des carrefours

<!-- AUTO:CARREFOURS -->
| Réglage | Dépense par pas | dont charge des carrefours | Notions au-delà de leur capacité | Notions à leur limite de largeur | Routes | Idées qui ont reçu une route | Pensées passant par une idée | Écart |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Réglage de départ** | 7,768 | 0,431 | 1,8 | 46 | 1458 | 119 | 32,3 % | référence |
| Traitement deux fois plus limité | 8,114 | 0,722 | 5,7 | 42 | 1524 | 148 | 33,3 % | +4,4 % ± 0,6 |
| Traitement deux fois moins limité | 7,561 | 0,247 | 0,5 | 47 | 1434 | 109 | 31,0 % | −2,7 % ± 0,7 |
| Distribution plus limitée (20) | 8,062 | 0,417 | 2,0 | 95 | 1496 | 112 | 31,8 % | +3,8 % ± 0,7 |
| Distribution moins limitée (45) | 7,765 | 0,509 | 1,9 | 6 | 1427 | 124 | 31,5 % | −0,0 % ± 0,6 |
| Sans aucune limite | 7,246 | 0,000 | 0,0 | 0 | 1346 | 96 | 26,6 % | −6,7 % ± 0,5 |
| Réglage de départ, sans création | 17,179 | 7,987 | 15,0 | 36 | 1362 | 0 | 0,0 % | +120,6 % ± 44,3 |
| Sans aucune limite, sans création | 8,781 | 0,000 | 0,0 | 0 | 1156 | 0 | 0,0 % | +13,0 % ± 0,2 |
<!-- /AUTO:CARREFOURS -->

**Ces limites coûtent 6 à 7 %, et changent la forme du réseau.** Sans elles, le système garde moins de routes (1 346 contre 1 458), construit moins d’idées (96 contre 119), et laisse le trafic se concentrer. Dans le premier monde, au cent-cinquantième tour, le carrefour de départ le plus chargé voit alors passer 366 articulations par tour ; les suivants, un carrefour et une idée, en voient 84. Avec les limites, le plus chargé en voit passer 112, puis viennent une idée (84) et trois notions ordinaires (de 58 à 79). Les limites ne suffisent donc pas à empêcher toute saturation : dans ce monde, cinq notions restent au-delà de leur capacité ou tout près. Dans un autre, aucune ne dépasse 34.

**C’est sous ces limites que la création compte le plus.** Sans limites, se priver de création coûte 21 % (8,78 contre 7,25 par pas). Avec elles, 121 % (± 44) : les carrefours de départ saturent (15 notions au-delà de leur capacité en moyenne, contre 1,8), et leur charge coûte 8,0 par pas. Une idée ne sert donc pas seulement à raccourcir une articulation : elle décharge un carrefour.

**Les deux capacités comptent, chacune à sa façon.** Diviser par deux ce qu’une notion peut traiter coûte 4,4 % (± 0,6) ; le doubler fait gagner 2,7 % (± 0,7). Réduire d’un tiers ce qu’elle peut distribuer coûte 3,8 % (± 0,7) : deux fois plus de notions butent alors sur leur limite (95 contre 46), à commencer par les notions centrales, qui ont besoin de beaucoup de routes. L’augmenter de moitié ne change rien de mesurable (0,0 % ± 0,6). Dans la version précédente, sans notion centrale, resserrer la distribution ne coûtait rien de mesurable.

Le niveau de ces limites est un réglage de ma part, comme leur forme. Ce tableau dit ce qu’elles changent, pas où elles se situent dans un cerveau.

### 5.7 Selon le monde

Le même système, placé dans neuf mondes : un, deux ou trois ponts de départ par domaine ; des notions qui n’empruntent aucune unité aux domaines proches (aucune liaison directe possible entre domaines), ou 15 %, ou 30 % de leurs unités. Dans chaque monde, la référence est le modèle complet.

<!-- AUTO:MONDES -->
| Ponts de départ par domaine | Unités empruntées aux domaines proches | Dépense du modèle complet | Idées qui ont reçu une route | Pensées passant par une idée | Sans création | Sans aucune activité libre |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 0 % | 7,789 | 137 | 32,7 % | +409,5 % ± 94,4 | +425,0 % ± 91,4 |
| **1** | **15 %** | 7,768 | 119 | 32,3 % | +120,6 % ± 44,3 | +364,7 % ± 18,4 |
| 1 | 30 % | 7,666 | 117 | 29,7 % | +68,8 % ± 25,5 | +431,1 % ± 56,4 |
| 2 | 0 % | 7,729 | 127 | 30,9 % | +57,0 % ± 11,3 | +78,0 % ± 13,6 |
| 2 | 15 % | 7,423 | 119 | 30,2 % | +28,5 % ± 5,3 | +89,8 % ± 30,4 |
| 2 | 30 % | 7,612 | 115 | 29,8 % | +29,6 % ± 5,9 | +88,3 % ± 21,7 |
| 3 | 0 % | 7,785 | 119 | 25,2 % | +50,6 % ± 8,3 | +65,7 % ± 8,5 |
| 3 | 15 % | 7,633 | 104 | 26,1 % | +17,4 % ± 2,1 | +53,6 % ± 15,0 |
| 3 | 30 % | 7,697 | 104 | 25,6 % | +13,4 % ± 0,7 | +50,9 % ± 6,1 |
<!-- /AUTO:MONDES -->

**Dans les neuf mondes, la création et l’activité libre rapportent.** Même avec trois ponts de départ par domaine, se priver de création coûte de 13 à 51 %, et se priver de toute activité libre de 51 à 66 %. Un réseau de départ, même bien relié, s’engorge s’il ne se restructure pas.

**Moins le monde est relié au départ, plus elles comptent.** Sans activité libre : de +51 à +66 % avec trois ponts, de +78 à +90 % avec deux, et une dépense multipliée par cinq avec un seul. Dans ce dernier cas, le réseau de départ est un arbre : tout le trafic passe par les mêmes carrefours.

**Moins les liaisons directes sont possibles, plus la création compte.** Avec un pont par domaine, se priver de création coûte 69 % (± 26) quand les notions empruntent 30 % de leurs unités aux domaines proches, 121 % (± 44) quand elles en empruntent 15 %, et multiplie la dépense par cinq quand elles n’en empruntent aucune : créer une notion est alors le seul moyen de relier deux domaines autrement que par les ponts de départ.

**Le modèle complet dépense à peu près la même chose partout**, de 7,42 à 7,79 par pas. Quel que soit le point de départ, il construit ce qu’il lui faut. Ce sont les systèmes privés d’un mécanisme qui souffrent d’un mauvais départ.

Ces lignes reposent sur 3 mondes et 100 tours chacune. Là où la dépense explose, l’erreur type est large : l’ordre de grandeur est sûr, le chiffre ne l’est pas.

### 5.8 La taille du monde

<!-- AUTO:TAILLE -->
| Notions | Pas par tour | Dépense par pas | dont charge des carrefours | Routes par notion | Idées reliées | Pensées passant par une idée | Sans création | Sans aucune activité libre | Sans limite aux carrefours |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 240 | 72 | 7,390 | 0,238 | 1,49 | 11 | 17,7 % | +4,6 % ± 1,2 | +30,2 % ± 2,2 | −4,2 % ± 0,5 |
| 480 | 145 | 7,243 | 0,271 | 1,49 | 30 | 26,0 % | +24,2 % ± 1,1 | +71,8 % ± 6,9 | −5,4 % ± 0,6 |
| **960** | 290 | 7,768 | 0,431 | 1,52 | 72 | 32,3 % | +120,6 % ± 44,3 | +364,7 % ± 18,4 | −6,7 % ± 0,5 |
| 1920 | 580 | 7,949 | 0,603 | 1,52 | 154 | 34,5 % | +1273,4 % ± 716,6 | +6023,2 % ± 2313,5 | −9,8 % ± 0,0 |
<!-- /AUTO:TAILLE -->

**Le modèle complet dépense à peu près la même chose à toutes les tailles**, de 7,24 à 7,95 par pas, et garde le même nombre de routes par notion (1,5). Le nombre d’idées reliées suit la taille du monde : 11, 30, 72, puis 154 pour 1 920 notions, soit une idée pour douze à vingt-deux notions.

**Plus l’univers est vaste, plus la création et l’activité libre comptent.** Sans création : +5 % à 240 notions, +24 % à 480, +121 % à 960, et une dépense multipliée par plus de dix à 1 920. Sans aucune activité libre : +30 %, +72 %, puis une dépense multipliée par cinq, et par plusieurs dizaines. Dans un univers vaste, les détours du réseau de départ s’allongent et tout le trafic se concentre sur les mêmes carrefours : un système qui ne construit rien s’y engorge de plus en plus.

**Les limites des carrefours coûtent de 4 à 10 % selon la taille**, davantage dans un monde plus vaste.

Les très gros écarts sont des ordres de grandeur. Ils reposent sur 2 ou 3 mondes par taille, avec des erreurs types très larges à 1 920 notions, et sur un coût de saturation qui croît comme le cube de la charge, ce qui est un choix de ma part.

### 5.9 Ce que coûte une liaison : le prix de la largeur, le forfait, le plafond

Avec la règle « au juste prix ». Le prix de la largeur :

<!-- AUTO:PRIX -->
| Prix de la largeur, par tour | Largeur gardée | par notion | Routes | Dépense par pas | dont tâches | dont entretien |
|---:|---:|---:|---:|---:|---:|---:|
| 0,000 | 5389 | 5,6 | 1902 | 5,223 | 4,183 | 0,871 |
| 0,067 | 4550 | 4,7 | 1568 | 6,620 | 4,693 | 1,760 |
| **0,133** | 3931 | 4,1 | 1458 | 7,768 | 5,122 | 2,468 |
| 0,266 | 3266 | 3,4 | 1365 | 9,591 | 5,768 | 3,616 |
<!-- /AUTO:PRIX -->

Le forfait par route :

<!-- AUTO:FORFAIT -->
| Forfait par route, par tour | Routes | Largeur gardée | Routes fermées par décision | Dépense par pas | dont tâches | dont entretien |
|---:|---:|---:|---:|---:|---:|---:|
| 0,000 | 1569 | 4071 | 1699 | 6,855 | 4,826 | 1,864 |
| **0,133** | 1458 | 3931 | 1727 | 7,768 | 5,122 | 2,468 |
| 0,399 | 1342 | 3768 | 1840 | 9,307 | 5,554 | 3,569 |
<!-- /AUTO:FORFAIT -->

Le plafond :

<!-- AUTO:PLAFOND -->
| Plafond, par notion | Largeur gardée | Dépense par pas | Écart |
|---:|---:|---:|---:|
| **6** | 4,1 par notion | 7,768 | référence |
| 4 | 3,9 par notion | 7,950 | +2,3 % ± 0,9 |
| 3 | 3,0 par notion | 8,970 | +15,4 % ± 3,1 |
<!-- /AUTO:PLAFOND -->

**Le prix de la largeur règle la largeur.** De zéro à deux fois le prix de départ, le système garde de 5,6 à 3,4 de largeur par notion, et de 1 902 à 1 365 routes. Les pensées coûtent alors plus cher (de 4,18 à 5,77 par pas), parce que les routes sont plus étroites. Personne ne fixe la taille du réseau : elle découle du prix.

**Le forfait règle le nombre de routes, moins nettement.** De zéro à trois fois le forfait de départ, le système garde de 1 569 à 1 342 routes, et l’entretien passe de 1,86 à 3,57 par pas.

**Le plafond est une limite de capacité.** Aux prix de départ, le système garde 4,1 de largeur par notion : un plafond de 6 ne joue pas. À 4, il commence à manquer de largeur (+2,3 % ± 0,9). À 3, la dépense monte de 15 % (± 3).

### 5.10 Les cinq règles d’entretien

Aux prix de départ, sous deux plafonds. À chaque plafond, la référence est la règle « au juste prix ».

<!-- AUTO:REGLES -->
| Règle d’entretien | Plafond 6 : dépense | routes | largeur par notion | écart à la règle « au juste prix » | Plafond 3 : dépense | routes | largeur par notion | écart à la règle « au juste prix » |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Au juste prix** | 7,768 | 1458 | 4,1 | référence | 8,970 | 1515 | 3,0 | référence |
| Érosion proportionnelle | 9,622 | 2296 | 5,6 | +23,9 % ± 1,3 | 10,197 | 1931 | 3,0 | +13,9 % ± 3,0 |
| Priorité à l’usage | 9,262 | 2077 | 4,5 | +19,3 % ± 1,3 | 9,689 | 1533 | 3,0 | +8,3 % ± 4,0 |
| La même largeur pour toutes | 9,738 | 2304 | 5,6 | +25,4 % ± 1,2 | 13,136 | 2343 | 3,0 | +46,9 % ± 5,1 |
| Élagage dur | 8,639 | 1474 | 4,5 | +11,2 % ± 0,7 | 10,912 | 985 | 3,0 | +21,9 % ± 3,0 |
<!-- /AUTO:REGLES -->

**Sous le plafond de départ, que le système n’atteint pas avec la règle « au juste prix ».** Les quatre autres règles laissent le réseau grossir, puis reprennent de la largeur sans regarder ce que chaque route rapporte. L’érosion proportionnelle et la même largeur pour toutes gardent 2 300 routes au lieu de 1 460, et paient l’entretien de toutes : +23,9 % et +25,4 %. La priorité à l’usage fait un peu mieux (+19,3 % ± 1,3). L’élagage dur est le moins coûteux des quatre (+11,2 % ± 0,7) : il garde à peu près autant de routes (1 474), plus larges que nécessaire (4,6 de largeur par notion contre 4,1).

**Sous un plafond serré, le classement change.** À 3 de largeur par notion, la priorité à l’usage est la moins mauvaise (+8,3 % ± 4,0, à la limite du mesurable) : quand il faut choisir, épargner ce qui sert revient à peu près au même que juger chaque route. L’érosion proportionnelle coûte 13,9 % (± 3,0). L’élagage dur devient coûteux (+21,9 % ± 3,0) : il supprime des routes entières dont le système a encore besoin. Il n’en garde que 985 contre 1 515, et l’effort des pensées passe de 6,67 à 8,86 par pas. La même largeur pour toutes est la pire dans les deux cas (+46,9 % à 3) : elle rabote les grandes routes, celles qui portent le trafic, et d’abord celles des notions centrales.

Deux politiques sont donc à écarter : donner la même largeur à toutes les routes, et supprimer d’un coup les moins utilisées quand la place manque. Le tableau de la section 5.1 donne les mêmes règles sur 6 mondes et 150 tours, sous le plafond de départ : +28 %, +18 %, +32 % et +12 %.

## 6. Ce que la maquette a changé dans le modèle

Programmer les règles a fait apparaître plusieurs défauts des rédactions successives. Tous sont corrigés dans `MODELE.md`.

1. **L’entretien.** D’abord une règle qui effaçait les sentiers, puis un budget qui ne faisait rien payer. La règle retenue fait payer chaque route, par sa largeur et par un forfait, et juge chacune sur ce qu’elle rapporte.
2. **La projection.** Il faut compter les chantiers déjà lancés ; chiffrer ce que la voie coûtera à garder ; et recalculer le coût actuel de chaque articulation au lieu de se fier au dernier coût constaté.
3. **La réserve.** Elle ne paie que si elle est rouverte au moment où un besoin se présente, et rouverte souvent.
4. **L’activité libre.** Elle est une part permanente de l’activité, sous trois formes, et elle peut créer des notions (R6).
5. **La portée d’une notion créée.** Dans une version précédente, une idée pouvait se relier à n’importe quelle notion, une fois sur trois. Trois ou quatre idées devenaient alors des carrefours universels, reliées à la moitié des domaines. Une notion est maintenant portée par des unités, et ne se relie qu’à celles qui en partagent.
6. **Les limites des carrefours.** Rien ne bornait ce qu’une notion peut traiter ni distribuer. La règle R10 a été ajoutée au modèle.
7. **La création en tâtonnant.** Le modèle la décrivait déjà : « à force de relier » deux notions, une notion nouvelle se forme. Elle est maintenant en service au départ.

Trois ajouts sont venus dans l’autre sens : de l’auteur du modèle vers la maquette.

8. **Une pensée articule bien plus que deux notions.** Les versions précédentes traitaient une demande comme une paire, puis comme une file de notions parcourues l’une après l’autre, ce qui restait une suite de paires. La fonction **Assemblage** et la règle R1 du modèle disent maintenant qu’une pensée tient plusieurs notions à la fois et les articule en toile.
9. **L’ébullition intellectuelle se mesure et se pondère.** La fonction **Jauge d’ébullition** et la règle R11 ont été ajoutées au modèle, puis programmées.
10. **Certaines notions sont centrales.** Dans la version précédente, une toile était régulière : neuf notions sur dix n’y tenaient qu’à une, deux ou trois autres, et toutes revenaient aussi souvent. La règle R1 dit maintenant que les pensées s’organisent autour de quelques notions centrales, auxquelles on revient sans cesse. La maquette a été refaite sur cette base, et ses mesures aussi.

## 7. Ce que la maquette ne dit pas

- **Elle ne teste pas la découverte de problèmes.** Toute la valeur y est de l’effort économisé sur des pensées données. Une trouvaille qui ferait naître un but nouveau n’a pas de place dans ce monde.
- **Une idée n’y est qu’un relais.** Elle ne vaut que par les articulations qu’elle raccourcit ou qu’elle décharge. Penser une idée ne dispense pas de parcourir les notions qu’elle réunit, alors qu’un concept sert justement à cela dans un esprit.
- **La toile d’une pensée est donnée par le monde.** Le système ne choisit ni les notions à tenir ensemble ni lesquelles articuler : il choisit seulement par où passer. Dans un esprit, trouver quelles notions vont ensemble est une part du travail.
- **La centralité est donnée par le monde, et ne change pas.** Le rang de chaque notion est tiré au hasard une fois pour toutes. Dans un esprit, une notion devient centrale, ou cesse de l’être. Et une notion créée par le système n’a pas de rang : elle ne devient jamais le centre d’une pensée demandée.
- **Tenir beaucoup de notions à la fois ne coûte rien en soi.** Il n’y a pas de limite de mémoire de travail : une pensée de seize notions ne coûte que la somme de ses articulations. Le modèle prévoit cette limite, et c’est elle qui donnerait aux idées leur rôle de regroupement.
- **Revenir à une notion ne la charge pas.** Seule une notion qu’on traverse compte dans la charge d’un carrefour. Une notion centrale où mille pensées s’arrêtent n’est limitée que par le nombre de routes qu’elle peut entretenir.
- **Les noms sont un habillage.** Le moteur ne connaît que des numéros. Deux notions qui se ressemblent par leur nom n’ont, pour lui, rien de plus en commun que deux autres du même domaine ; et deux domaines voisins sur la sphère ne sont apparentés que parce que je les ai placés ainsi. Le nom d’une idée (« miroir × équation ») dit d’où elle vient, pas ce qu’elle signifie.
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

```
node source/check-vocabulaire.mjs               vérifie le vocabulaire : 960 noms différents, aucun mot que la page emploie déjà
```

Tout est déterministe : la même graine donne le même monde et la même histoire. Dans la page, l’onglet « Maquette » permet de changer en cours de route les parts de départ de l’activité libre, les régulateurs, le niveau d’ébullition visé et les poids de la jauge, les limites des carrefours, la règle d’entretien, les prix, le plafond, et le monde lui-même, y compris l’ampleur des pensées, la densité de leur toile et le poids des notions centrales.
