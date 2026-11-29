/* ============================================================================
   LA CARTE DU MONDE DE LA MAQUETTE — les domaines, leurs notions, et ce qui les relie.

   Dix familles de huit domaines, douze notions par domaine : 80 domaines, 960 notions.
   Dans chaque domaine, les notions sont rangées de la plus centrale à la moins centrale :
   la première est celle à laquelle les pensées reviennent sans cesse (le pain, en
   boulangerie), les dernières sont celles qu'on croise rarement (le boulanger).

   L'architecture du monde vient de cette carte, pas de la géométrie. Un lien entre deux
   domaines est porté par deux notions précises, une de chaque côté :

     - `base` : les liens de base. Avoir ces notions, c'est déjà avoir le lien : la molécule
       suppose l'atome, la farine suppose le blé. Ils existent dès le départ, sous forme de
       routes.
     - `rapprochements` : des liens possibles, que rien n'impose : le renard et la fable,
       l'aile et l'avion. Le système ne les connaît pas au départ ; il peut les trouver.

   Dans les deux cas, les deux notions partagent quelque chose (le moteur leur fait
   échanger une unité) : c'est autour d'elles que des liaisons directes sont possibles
   entre les deux domaines. Entre deux domaines que rien ne relie ici, aucune liaison
   directe n'est possible : il faut passer par d'autres domaines, ou former une idée.

   Un monde plus petit prend les premières familles de la liste (3, 5 ou 10) : elles sont
   rangées pour que chaque début de liste forme un monde qui se tient.

   `carte(n)` donne le monde des n premières familles tel que le moteur l'attend : les
   domaines, rangés dans l'ordre de leur place sur la sphère (deux domaines reliés sont
   placés près l'un de l'autre), et les liens, sous forme de numéros.

   `profils` dit qui peut penser dans ce monde : un boulanger, un bûcheron, un physicien.
   Un profil nomme les domaines d'une spécialité ; le moteur y fait naître plus de besoins.
   Il dit aussi ce que ce métier apprend : douze notions à lui, que les autres n'ont pas
   (le pétrissage, le pointage), chacune appuyée sur deux notions déjà acquises. Elles
   forment un domaine nouveau, qui n'existe que chez lui.

   `complements` sert à nommer ce que le système crée lui-même : une notion née du
   rapprochement de « levure » et d'une notion de la fromagerie s'appelle « levure de
   fromagerie ».
   ============================================================================ */
const VOCABULAIRE = (() => {
  const F = (id, nom, domaines) => ({ id, nom, domaines: domaines.map((d) => ({ nom: d[0], notions: d[1].split(" ") })) });
  const V = {
    parDomaine: 12,
    tailles: [3, 5, 10],             // les mondes proposés, en nombre de familles : 288, 480 ou 960 notions
    familles: [
      F("maison", "Cuisine et maison", [
        ["Boulangerie", "pain farine pâte four levain levure croûte mie pétrin baguette brioche boulanger"],
        ["Cuisine", "recette cuisson casserole sauce sel épice poêle couteau bouillon assiette omelette ragoût"],
        ["Maison", "chambre porte salon fenêtre escalier toit grenier cheminée meuble lampe tapis couloir"],
        ["Potager", "légume tomate carotte salade courgette haricot potiron radis poireau oignon ail tuteur"],
        ["Vignoble", "vin vigne raisin vendange tonneau cave cépage bouchon bouteille grappe cuvée vigneron"],
        ["Fromagerie", "fromage lait beurre caillé affinage présure meule yaourt laiterie camembert moisissure faisselle"],
        ["Pâtisserie", "gâteau sucre chocolat crème tarte caramel vanille biscuit meringue glaçage moule fouet"],
        ["Couture", "tissu fil aiguille bouton ourlet ciseaux épingle bobine robe doublure manche couturière"],
      ]),
      F("vivant", "Nature vivante", [
        ["Forêt", "arbre feuille racine tronc branche écorce sève champignon mousse clairière lisière fougère"],
        ["Faune", "animal loup proie renard cerf ours meute tanière terrier griffe fourrure sanglier"],
        ["Élevage", "troupeau vache mouton cheval poule cochon étable foin berger pré clôture ferme"],
        ["Vie marine", "poisson baleine corail algue requin dauphin crabe méduse coquillage plancton nageoire écaille"],
        ["Oiseaux", "oiseau nid plume aile bec œuf migration hirondelle moineau aigle hibou couvée"],
        ["Insectes", "insecte abeille fourmi papillon ruche miel pollen essaim chenille larve cocon libellule"],
        ["Jardinage", "fleur graine jardin terreau semis arrosoir bêche bouture compost haie rosier tulipe"],
        ["Agriculture", "récolte blé champ moisson tracteur charrue sillon épi paille grange jachère engrais"],
      ]),
      F("terre", "Terre et climat", [
        ["Météo", "pluie nuage vent orage neige tempête brouillard éclair grêle averse gel baromètre"],
        ["Océan", "vague marée plage falaise île sable houle écume phare récif dune estuaire"],
        ["Montagne", "sommet vallée glacier pente col rocher avalanche refuge alpage crête névé cordée"],
        ["Géologie", "roche volcan séisme magma lave cratère fossile faille plaque minerai granit sédiment"],
        ["Cours d’eau", "rivière source fleuve rive crue delta cascade méandre affluent berge écluse torrent"],
        ["Climats", "saison désert banquise sécheresse canicule mousson équateur tropique toundra savane humidité réchauffement"],
        ["Géographie", "carte continent pays frontière relief méridien latitude longitude atlas région capitale échelle"],
        ["Cycle de l’eau", "eau goutte vapeur glace nappe puits rosée givre buée flaque évaporation condensation"],
      ]),
      F("corps", "Corps et santé", [
        ["Anatomie", "corps cœur sang poumon muscle squelette peau estomac foie veine rein artère"],
        ["Médecine", "maladie médecin symptôme diagnostic fièvre virus vaccin remède hôpital ordonnance infection guérison"],
        ["Sport", "équipe match ballon entraînement athlète stade arbitre record médaille sprint championnat vestiaire"],
        ["Nutrition", "digestion appétit vitamine protéine calorie régime graisse faim soif féculent jeûne glucide"],
        ["Cinq sens", "regard œil oreille odeur saveur parfum ouïe nez toucher lunettes vertige frisson"],
        ["Génétique", "gène cellule ADN chromosome hérédité mutation embryon bactérie enzyme membrane organe microscope"],
        ["Pharmacie", "médicament pharmacien comprimé sirop pommade pansement seringue piqûre antibiotique gélule notice flacon"],
        ["Âges de la vie", "enfance bébé croissance jeunesse vieillesse grossesse berceau puberté adolescence maturité retraite deuil"],
      ]),
      F("ciel", "Ciel et matière", [
        ["Astronomie", "étoile planète soleil lune orbite galaxie comète satellite éclipse télescope météorite constellation"],
        ["Physique", "force masse gravité inertie frottement pression levier pendule chute accélération équilibre trajectoire"],
        ["Chimie", "molécule réaction acide oxygène carbone hydrogène mélange éprouvette combustion solvant soufre catalyseur"],
        ["Électricité", "courant circuit tension pile ampoule câble aimant étincelle interrupteur résistance volt fusible"],
        ["Optique", "lumière faisceau ombre miroir reflet lentille prisme spectre laser photon loupe éclat"],
        ["Matière", "atome noyau électron proton neutron particule radioactivité fission fusion isotope quark rayonnement"],
        ["Chaleur", "feu flamme température braise fumée cendre thermomètre isolant étuve brûlure tiédeur incendie"],
        ["Calendrier", "heure année minute seconde semaine siècle horloge montre sablier cadran minuit date"],
      ]),
      F("techniques", "Techniques et transports", [
        ["Bâtiment", "mur brique béton ciment fondation charpente poutre tuile maçon grue truelle échafaudage"],
        ["Automobile", "moteur roue piston engrenage frein volant boulon courroie embrayage cylindre carburant garage"],
        ["Navigation", "bateau voile port ancre coque mât gouvernail quille capitaine matelot cordage proue"],
        ["Énergie", "turbine pétrole charbon gaz barrage éolienne uranium générateur raffinerie kilowatt pipeline combustible"],
        ["Rail", "train gare wagon locomotive quai billet tunnel aiguillage horaire contrôleur traverse caténaire"],
        ["Aviation", "avion pilote vol piste aéroport hélice réacteur cockpit décollage atterrissage altitude turbulence"],
        ["Menuiserie", "bois planche scie marteau clou rabot vis établi copeau tenon vernis menuisier"],
        ["Métaux", "fer acier cuivre forge enclume forgeron alliage fonte bronze étain soudure rouille"],
      ]),
      F("nombres", "Nombres et machines", [
        ["Calcul", "nombre chiffre addition soustraction division fraction somme zéro dizaine multiple quotient décimale"],
        ["Géométrie", "angle triangle cercle carré droite surface périmètre diagonale compas sphère cube parallèle"],
        ["Programmation", "code programme algorithme variable donnée fichier logiciel bogue clavier processeur compilateur octet"],
        ["Internet", "serveur site courriel onglet wifi pixel écran hébergeur modem blog identifiant antivirus"],
        ["Algèbre", "équation inconnue formule puissance exposant parenthèse égalité courbe graphique polynôme coefficient identité"],
        ["Robotique", "robot automate capteur puce batterie drone pince télécommande androïde servomoteur balise prototype"],
        ["Jeux", "joueur pion dé plateau atout stratégie échecs damier pari gagnant revanche tricheur"],
        ["Télécoms", "téléphone appel portable signal sonnerie texto numéro répondeur opérateur combiné cabine abonnement"],
      ]),
      F("societe", "Société", [
        ["Finance", "argent monnaie banque salaire impôt épargne dette crédit intérêt inflation bourse richesse"],
        ["Justice", "loi juge tribunal procès avocat contrat verdict amende jury preuve plainte délit"],
        ["École", "élève leçon classe maître cahier examen devoir diplôme cartable dictée récréation ardoise"],
        ["Commerce", "client boutique vendeur marchandise caisse étal panier facture stock vitrine soldes magasin"],
        ["Politique", "élection vote citoyen député ministre président parlement gouvernement maire débat république constitution"],
        ["Travail", "métier emploi entreprise bureau patron salarié réunion usine embauche chômage syndicat grève"],
        ["Ville", "rue quartier immeuble mairie avenue trottoir métro banlieue square boulevard habitant fontaine"],
        ["Presse", "journal article journaliste radio télévision reportage rédaction interview rumeur publicité audience kiosque"],
      ]),
      F("histoire", "Histoire et cultures", [
        ["Antiquité", "empire pharaon pyramide temple légion sénat gladiateur aqueduc papyrus esclave toge colisée"],
        ["Moyen Âge", "château chevalier roi seigneur donjon épée armure rempart blason croisade cathédrale troubadour"],
        ["Mythes", "dieu héros mythe fable déesse oracle monstre prière sacrifice prophète miracle dragon"],
        ["Écriture", "lettre alphabet encre scribe parchemin manuscrit imprimerie tablette hiéroglyphe copiste rouleau calligraphie"],
        ["Préhistoire", "grotte silex mammouth chasseur tribu outil cueillette nomade menhir ossement biface torche"],
        ["Découvertes", "expédition navigateur caravelle escale trésor pirate caravane colonie horizon comptoir cargaison sextant"],
        ["Conflits", "guerre paix armée soldat bataille traité général tranchée armistice canon victoire défaite"],
        ["Traditions", "fête carnaval mariage cadeau bougie défilé coutume banquet cérémonie anniversaire lampion guirlande"],
      ]),
      F("arts", "Arts et langage", [
        ["Musique", "mélodie rythme accord gamme piano violon chanson orchestre partition refrain chœur tambour"],
        ["Peinture", "tableau couleur pinceau palette portrait paysage esquisse aquarelle pigment chevalet fresque cadre"],
        ["Littérature", "livre roman auteur lecteur chapitre récit intrigue narrateur conte éditeur bibliothèque préface"],
        ["Langue", "mot phrase verbe adjectif syllabe voyelle consonne pluriel conjugaison orthographe dictionnaire synonyme"],
        ["Théâtre", "scène acteur personnage rideau décor public réplique coulisse comédie tragédie costume tirade"],
        ["Cinéma", "film caméra scénario montage réalisateur tournage pellicule vedette générique studio doublage cascadeur"],
        ["Danse", "danseur ballet chorégraphie valse tango cadence saut tutu ronde cavalier farandole pirouette"],
        ["Photographie", "cliché objectif cadrage flash négatif pose zoom tirage trépied album diaphragme photographe"],
      ]),
    ],

    /* Les liens de base : « Domaine:notion ~ Domaine:notion ». Un seul lien par paire de domaines. */
    base: [
      // ---- Cuisine et maison ----
      "Boulangerie:pâte ~ Pâtisserie:tarte", "Boulangerie:four ~ Cuisine:cuisson", "Cuisine:sauce ~ Potager:tomate", "Fromagerie:beurre ~ Cuisine:poêle",
      "Pâtisserie:crème ~ Fromagerie:lait", "Maison:tapis ~ Couture:tissu", "Pâtisserie:fouet ~ Cuisine:omelette", "Vignoble:vin ~ Cuisine:sauce",
      // ---- Nature vivante ----
      "Faune:cerf ~ Forêt:clairière", "Oiseaux:nid ~ Forêt:branche", "Oiseaux:aigle ~ Faune:proie", "Insectes:abeille ~ Jardinage:fleur", "Insectes:chenille ~ Forêt:feuille",
      "Oiseaux:hirondelle ~ Insectes:insecte", "Élevage:pré ~ Agriculture:champ", "Agriculture:engrais ~ Jardinage:compost", "Élevage:poule ~ Oiseaux:œuf",
      "Faune:loup ~ Élevage:mouton", "Faune:animal ~ Vie marine:poisson", "Jardinage:graine ~ Forêt:arbre", "Faune:animal ~ Insectes:insecte",
      // ---- Terre et climat ----
      "Météo:nuage ~ Cycle de l’eau:condensation", "Météo:pluie ~ Cours d’eau:crue", "Météo:neige ~ Montagne:avalanche", "Météo:vent ~ Océan:vague",
      "Montagne:glacier ~ Cours d’eau:torrent", "Montagne:rocher ~ Géologie:roche", "Cours d’eau:fleuve ~ Océan:estuaire", "Géologie:plaque ~ Géographie:continent",
      "Géographie:latitude ~ Climats:tropique", "Climats:mousson ~ Météo:averse", "Cycle de l’eau:nappe ~ Cours d’eau:source", "Cycle de l’eau:glace ~ Climats:banquise",
      "Océan:sable ~ Géologie:sédiment", "Montagne:sommet ~ Géographie:relief", "Montagne:glacier ~ Cycle de l’eau:glace",
      // ---- entre ces trois familles ----
      "Agriculture:blé ~ Boulangerie:farine", "Élevage:vache ~ Fromagerie:lait", "Jardinage:graine ~ Potager:légume", "Agriculture:récolte ~ Vignoble:vendange", "Insectes:cocon ~ Couture:fil",
      "Vie marine:corail ~ Océan:récif", "Vie marine:poisson ~ Cours d’eau:rivière", "Oiseaux:migration ~ Climats:saison", "Agriculture:récolte ~ Climats:sécheresse", "Élevage:berger ~ Montagne:alpage",
      "Météo:pluie ~ Maison:toit",
      // ---- Corps et santé ----
      "Médecine:maladie ~ Anatomie:corps", "Médecine:ordonnance ~ Pharmacie:médicament", "Médecine:infection ~ Génétique:bactérie", "Anatomie:muscle ~ Sport:athlète",
      "Anatomie:estomac ~ Nutrition:digestion", "Cinq sens:toucher ~ Anatomie:peau", "Cinq sens:saveur ~ Nutrition:appétit", "Génétique:cellule ~ Anatomie:sang",
      "Génétique:embryon ~ Âges de la vie:grossesse", "Âges de la vie:croissance ~ Nutrition:vitamine", "Pharmacie:antibiotique ~ Génétique:bactérie", "Nutrition:régime ~ Sport:entraînement",
      "Nutrition:féculent ~ Boulangerie:pain", "Nutrition:glucide ~ Pâtisserie:sucre", "Nutrition:appétit ~ Cuisine:recette", "Cinq sens:saveur ~ Cuisine:épice",
      "Faune:animal ~ Génétique:gène", "Cycle de l’eau:eau ~ Nutrition:soif",
      // ---- Ciel et matière ----
      "Physique:gravité ~ Astronomie:orbite", "Physique:masse ~ Matière:atome", "Chimie:molécule ~ Matière:atome", "Physique:masse ~ Chimie:molécule",
      "Chimie:combustion ~ Chaleur:flamme", "Électricité:courant ~ Matière:électron", "Astronomie:télescope ~ Optique:lentille", "Optique:photon ~ Matière:rayonnement",
      "Chaleur:température ~ Physique:pression", "Calendrier:année ~ Astronomie:soleil", "Calendrier:horloge ~ Physique:pendule", "Électricité:ampoule ~ Optique:lumière",
      "Électricité:aimant ~ Physique:force", "Matière:fusion ~ Astronomie:étoile", "Physique:trajectoire ~ Optique:faisceau",
      "Astronomie:lune ~ Océan:marée", "Climats:canicule ~ Chaleur:température", "Cycle de l’eau:eau ~ Chimie:hydrogène", "Météo:éclair ~ Électricité:étincelle",
      "Climats:saison ~ Calendrier:année", "Astronomie:météorite ~ Géologie:cratère", "Géographie:méridien ~ Calendrier:heure", "Météo:baromètre ~ Physique:pression",
      "Cinq sens:œil ~ Optique:lumière", "Chimie:oxygène ~ Anatomie:poumon", "Chimie:molécule ~ Pharmacie:médicament", "Chaleur:thermomètre ~ Médecine:fièvre",
      "Chaleur:feu ~ Maison:cheminée", "Électricité:ampoule ~ Maison:lampe", "Génétique:enzyme ~ Chimie:catalyseur", "Génétique:microscope ~ Optique:lentille",
      // ---- Techniques et transports ----
      "Bâtiment:charpente ~ Menuiserie:bois", "Bâtiment:béton ~ Métaux:acier", "Automobile:carburant ~ Énergie:pétrole", "Automobile:boulon ~ Métaux:fer",
      "Rail:locomotive ~ Énergie:charbon", "Aviation:réacteur ~ Énergie:turbine", "Navigation:ancre ~ Métaux:fonte", "Navigation:coque ~ Menuiserie:planche",
      "Métaux:forge ~ Énergie:charbon", "Menuiserie:scie ~ Métaux:acier",
      "Électricité:courant ~ Énergie:générateur", "Matière:fission ~ Énergie:uranium", "Chaleur:braise ~ Métaux:forge", "Physique:frottement ~ Automobile:frein",
      "Chimie:carbone ~ Énergie:charbon", "Chaleur:isolant ~ Bâtiment:mur", "Rail:horaire ~ Calendrier:minute", "Rail:caténaire ~ Électricité:courant",
      "Forêt:tronc ~ Menuiserie:scie", "Agriculture:tracteur ~ Automobile:moteur",
      "Géologie:minerai ~ Métaux:fer", "Océan:phare ~ Navigation:bateau", "Cours d’eau:écluse ~ Navigation:bateau", "Cours d’eau:fleuve ~ Énergie:barrage",
      "Météo:orage ~ Aviation:turbulence", "Météo:vent ~ Énergie:éolienne",
      "Menuiserie:bois ~ Maison:meuble", "Bâtiment:tuile ~ Maison:toit",
      // ---- Nombres et machines ----
      "Calcul:nombre ~ Algèbre:équation", "Géométrie:périmètre ~ Calcul:somme", "Géométrie:droite ~ Algèbre:courbe", "Programmation:variable ~ Algèbre:inconnue",
      "Programmation:octet ~ Calcul:chiffre", "Programmation:fichier ~ Internet:serveur", "Internet:modem ~ Télécoms:signal", "Robotique:automate ~ Programmation:programme",
      "Jeux:dé ~ Calcul:nombre",
      "Physique:accélération ~ Algèbre:formule", "Électricité:pile ~ Robotique:batterie", "Électricité:circuit ~ Programmation:processeur", "Optique:miroir ~ Géométrie:angle",
      "Électricité:câble ~ Télécoms:téléphone",
      "Robotique:servomoteur ~ Automobile:moteur", "Robotique:drone ~ Aviation:hélice", "Jeux:joueur ~ Sport:match",
      // ---- Société ----
      "Finance:salaire ~ Travail:salarié", "Finance:monnaie ~ Commerce:caisse", "Finance:impôt ~ Politique:gouvernement", "Justice:loi ~ Politique:parlement",
      "Justice:contrat ~ Travail:embauche", "École:diplôme ~ Travail:métier", "Commerce:boutique ~ Ville:rue", "Presse:publicité ~ Commerce:client",
      "Politique:maire ~ Ville:mairie", "Travail:bureau ~ Ville:immeuble",
      "Calendrier:semaine ~ Travail:réunion", "Géographie:capitale ~ Politique:gouvernement",
      "Calcul:addition ~ Commerce:facture", "Calcul:somme ~ Finance:argent", "Calcul:division ~ École:leçon", "Presse:radio ~ Télécoms:signal", "Robotique:automate ~ Travail:usine",
      "Bâtiment:mur ~ Ville:immeuble", "Rail:train ~ Ville:métro",
      "Âges de la vie:enfance ~ École:élève", "Âges de la vie:retraite ~ Travail:emploi",
      "Boulangerie:boulanger ~ Commerce:boutique", "Maison:porte ~ Ville:rue",
      // ---- Histoire et cultures ----
      "Antiquité:temple ~ Mythes:dieu", "Antiquité:pharaon ~ Écriture:hiéroglyphe", "Antiquité:légion ~ Conflits:armée", "Moyen Âge:croisade ~ Conflits:guerre",
      "Moyen Âge:cathédrale ~ Mythes:prière", "Antiquité:empire ~ Moyen Âge:roi", "Préhistoire:tribu ~ Traditions:coutume", "Traditions:cérémonie ~ Mythes:sacrifice",
      "Calendrier:date ~ Traditions:anniversaire", "Découvertes:sextant ~ Astronomie:étoile", "Préhistoire:torche ~ Chaleur:flamme",
      "Faune:proie ~ Préhistoire:chasseur", "Élevage:cheval ~ Moyen Âge:chevalier",
      "Géologie:fossile ~ Préhistoire:ossement", "Géographie:carte ~ Découvertes:navigateur", "Géographie:frontière ~ Conflits:traité",
      "Navigation:bateau ~ Découvertes:caravelle", "Métaux:enclume ~ Moyen Âge:épée", "Anatomie:squelette ~ Préhistoire:ossement",
      "Politique:république ~ Antiquité:sénat", "Commerce:marchandise ~ Découvertes:cargaison", "École:cahier ~ Écriture:encre", "Presse:journal ~ Écriture:imprimerie",
      // ---- Arts et langage ----
      "Musique:rythme ~ Danse:cadence", "Peinture:portrait ~ Photographie:pose", "Peinture:fresque ~ Théâtre:décor", "Littérature:roman ~ Cinéma:scénario",
      "Langue:phrase ~ Littérature:récit", "Théâtre:acteur ~ Cinéma:vedette", "Théâtre:tragédie ~ Littérature:intrigue", "Cinéma:caméra ~ Photographie:objectif",
      "Danse:ballet ~ Théâtre:scène",
      "Optique:spectre ~ Peinture:couleur", "Photographie:objectif ~ Optique:lentille", "Musique:accord ~ Cinq sens:oreille", "Peinture:tableau ~ Cinq sens:regard",
      "Théâtre:costume ~ Couture:couturière", "École:dictée ~ Langue:orthographe",
      "Écriture:alphabet ~ Langue:voyelle", "Écriture:manuscrit ~ Littérature:auteur", "Mythes:mythe ~ Littérature:conte", "Moyen Âge:troubadour ~ Musique:chanson",
      "Traditions:carnaval ~ Danse:farandole",
    ],

    /* Les rapprochements : des liens possibles, que le système ne connaît pas au départ. */
    rapprochements: [
      // ---- Cuisine et maison, Nature vivante, Terre et climat ----
      "Vignoble:cave ~ Fromagerie:affinage", "Vignoble:vigne ~ Potager:tuteur", "Boulangerie:pain ~ Fromagerie:fromage",
      "Insectes:miel ~ Pâtisserie:sucre", "Élevage:poule ~ Cuisine:omelette", "Forêt:champignon ~ Cuisine:poêle",
      "Forêt:mousse ~ Climats:humidité", "Faune:ours ~ Climats:banquise", "Jardinage:semis ~ Météo:gel", "Agriculture:moisson ~ Météo:orage", "Insectes:libellule ~ Cours d’eau:berge",
      "Jardinage:arrosoir ~ Cycle de l’eau:puits", "Météo:grêle ~ Vignoble:vigne", "Cuisine:sel ~ Océan:marée",
      // ---- Corps et santé ----
      "Âges de la vie:bébé ~ Médecine:vaccin",
      "Oiseaux:œuf ~ Nutrition:protéine", "Génétique:hérédité ~ Élevage:troupeau", "Insectes:abeille ~ Pharmacie:piqûre", "Montagne:cordée ~ Sport:équipe",
      "Nutrition:vitamine ~ Potager:carotte", "Nutrition:graisse ~ Fromagerie:beurre", "Cinq sens:parfum ~ Pâtisserie:vanille", "Cinq sens:odeur ~ Fromagerie:camembert",
      "Cinq sens:nez ~ Vignoble:cépage", "Âges de la vie:berceau ~ Maison:chambre",
      // ---- Ciel et matière ----
      "Géologie:lave ~ Chaleur:feu", "Cycle de l’eau:vapeur ~ Chaleur:étuve", "Chimie:oxygène ~ Forêt:feuille", "Chaleur:incendie ~ Forêt:arbre",
      "Chaleur:brûlure ~ Pharmacie:pommade", "Matière:radioactivité ~ Génétique:mutation", "Chimie:acide ~ Nutrition:digestion",
      "Chaleur:braise ~ Boulangerie:four", "Chaleur:flamme ~ Cuisine:poêle", "Chimie:mélange ~ Cuisine:recette",
      // ---- Techniques et transports ----
      "Rail:traverse ~ Menuiserie:planche", "Aviation:pilote ~ Navigation:capitaine", "Automobile:roue ~ Rail:wagon", "Bâtiment:grue ~ Navigation:port",
      "Physique:pression ~ Aviation:altitude", "Physique:levier ~ Bâtiment:grue", "Chimie:combustion ~ Automobile:piston",
      "Oiseaux:aile ~ Aviation:avion", "Vie marine:poisson ~ Navigation:port",
      "Montagne:col ~ Rail:tunnel", "Géologie:séisme ~ Bâtiment:fondation", "Géologie:sédiment ~ Énergie:pétrole", "Climats:réchauffement ~ Énergie:gaz", "Météo:tempête ~ Navigation:voile",
      "Métaux:cuivre ~ Cuisine:casserole", "Énergie:gaz ~ Cuisine:cuisson", "Navigation:voile ~ Couture:tissu",
      "Aviation:altitude ~ Cinq sens:vertige", "Énergie:combustible ~ Nutrition:calorie",
      // ---- Nombres et machines ----
      "Jeux:damier ~ Géométrie:carré", "Jeux:stratégie ~ Programmation:algorithme",
      "Géométrie:sphère ~ Astronomie:planète", "Optique:laser ~ Robotique:capteur", "Astronomie:satellite ~ Télécoms:signal",
      "Géographie:échelle ~ Calcul:fraction", "Géographie:longitude ~ Géométrie:angle",
      "Géométrie:cube ~ Bâtiment:brique", "Calcul:multiple ~ Énergie:kilowatt", "Robotique:pince ~ Métaux:soudure",
      "Télécoms:sonnerie ~ Cinq sens:ouïe", "Robotique:androïde ~ Anatomie:corps", "Programmation:code ~ Génétique:ADN",
      // ---- Société ----
      "Politique:débat ~ Presse:interview",
      "Calendrier:date ~ École:examen", "Agriculture:grange ~ Commerce:stock", "Jardinage:rosier ~ Ville:square",
      "Algèbre:graphique ~ Finance:bourse", "Internet:blog ~ Presse:article", "Internet:site ~ Commerce:vitrine", "Jeux:pari ~ Finance:bourse", "Jeux:tricheur ~ Justice:délit",
      "Programmation:clavier ~ Travail:bureau",
      "Automobile:volant ~ Ville:boulevard", "Énergie:kilowatt ~ Commerce:facture", "Métaux:forgeron ~ Travail:métier", "Rail:contrôleur ~ Justice:amende",
      "Sport:arbitre ~ Justice:juge", "Sport:match ~ Presse:reportage", "Pharmacie:pharmacien ~ Commerce:vendeur", "Sport:stade ~ Ville:banlieue",
      "Potager:salade ~ Commerce:panier", "Couture:robe ~ Commerce:vitrine", "Vignoble:bouteille ~ Commerce:magasin",
      // ---- Histoire et cultures ----
      "Préhistoire:menhir ~ Antiquité:pyramide", "Découvertes:colonie ~ Conflits:traité", "Mythes:héros ~ Conflits:victoire",
      "Astronomie:constellation ~ Mythes:héros",
      "Agriculture:moisson ~ Traditions:fête", "Faune:renard ~ Mythes:fable", "Oiseaux:plume ~ Écriture:encre", "Agriculture:récolte ~ Préhistoire:cueillette",
      "Océan:île ~ Découvertes:escale", "Cours d’eau:source ~ Antiquité:aqueduc", "Climats:désert ~ Découvertes:caravane",
      "Jeux:stratégie ~ Conflits:général", "Calcul:chiffre ~ Écriture:lettre",
      "Métaux:bronze ~ Préhistoire:outil", "Bâtiment:maçon ~ Moyen Âge:cathédrale", "Conflits:canon ~ Métaux:fonte", "Bâtiment:ciment ~ Antiquité:aqueduc",
      "Âges de la vie:deuil ~ Traditions:cérémonie", "Médecine:guérison ~ Mythes:miracle", "Sport:stade ~ Antiquité:colisée",
      "Traditions:mariage ~ Couture:robe", "Traditions:bougie ~ Pâtisserie:gâteau", "Traditions:banquet ~ Vignoble:vin", "Préhistoire:cueillette ~ Potager:légume",
      "Conflits:soldat ~ Politique:citoyen", "Finance:richesse ~ Découvertes:trésor", "Finance:impôt ~ Moyen Âge:seigneur", "Ville:mairie ~ Traditions:mariage",
      // ---- Arts et langage ----
      "Musique:orchestre ~ Théâtre:scène",
      "Physique:équilibre ~ Danse:pirouette", "Physique:pendule ~ Musique:rythme",
      "Oiseaux:oiseau ~ Musique:mélodie", "Forêt:clairière ~ Peinture:paysage", "Montagne:vallée ~ Peinture:paysage",
      "Internet:pixel ~ Photographie:cliché", "Internet:écran ~ Cinéma:film", "Programmation:code ~ Langue:mot",
      "Menuiserie:vernis ~ Musique:violon", "Métaux:cuivre ~ Musique:orchestre",
      "Danse:danseur ~ Sport:athlète", "Langue:mot ~ Âges de la vie:bébé",
      "Peinture:cadre ~ Maison:salon", "Musique:piano ~ Maison:salon", "Cuisine:recette ~ Littérature:livre",
      "Presse:journaliste ~ Photographie:photographe", "Presse:télévision ~ Cinéma:studio", "Presse:rédaction ~ Littérature:éditeur", "École:cartable ~ Littérature:livre",
      "Justice:avocat ~ Théâtre:tirade",
      "Écriture:calligraphie ~ Peinture:pinceau", "Mythes:héros ~ Théâtre:personnage", "Préhistoire:grotte ~ Peinture:fresque", "Découvertes:expédition ~ Littérature:récit",
      "Traditions:défilé ~ Musique:tambour",
    ],

    // Les mots que la page emploie pour décrire la maquette : aucune notion ne doit s'appeler ainsi, pour qu'on ne confonde
    // pas ce que le système pense (le pain, la marée) avec la façon dont la page en parle (une route, un carrefour, une idée).
    reserves: ("pensée idée notion domaine famille route réseau carrefour pont voie chantier foyer trafic sentier trace autoroute largeur unité monde tour pas besoin jauge ébullition toile articulation liaison signe poids budget réserve plafond prix forfait effort charge limite rang " +
      "projection exploration curiosité consolidation entretien plasticité anticipation dosage dose pondération création divagation tâtonnement régulation représentation connexion assemblage routage témoin système maquette modèle mesure travée indice usage élagage érosion capacité traitement distribution " +
      "agitation naissance trouvaille étonnement rapprochement pivot centre centrale règle relais partie part légende strate boucle fonction lien tempo vitesse essai marche marché dépense note hasard " +
      "profil spécialité spécialiste généraliste spécialisation alentours question savoir appui origine apprentissage pratique").split(" "),

    /* Qui pense ? Un généraliste, à qui l'on demande de tout, ou un spécialiste. Une spécialité, ce sont deux ou trois
       domaines où ses pensées reviennent bien plus qu'ailleurs. Le reste vient de la carte : les domaines qu'un lien réunit
       à ceux de la spécialité forment ses alentours. Un profil n'est proposé que dans un monde qui contient tous ses domaines.

       `savoir` : ce qu'on apprend en pratiquant ce métier. Ce sont des notions que personne n'a au départ, et que les
       autres n'auront pas : le pétrissage, le pointage, l'apprêt. Elles s'apprennent dans l'ordre de la liste : les
       premières sont les plus centrales du savoir, les suivantes s'appuient sur elles. Chacune repose sur deux notions que
       l'on a déjà, ses appuis : une notion de la spécialité, ou une notion du savoir apprise avant elle.
       « pointage < Boulangerie:pâte + Boulangerie:levain » : le pointage s'appuie sur la pâte et sur le levain.
       Ensemble, elles forment un domaine nouveau, qui porte le nom du savoir et n'existe que chez celui qui apprend.
       `complement` : ce qu'on ajoute au nom d'une notion pour dire qu'elle tient à ce savoir (« caillé du fournil »).

       Ces listes sont écrites à la main, comme la carte. */
    profils: [
      { id: "boulanger", nom: "Boulanger", un: "un boulanger", specialite: ["Boulangerie", "Pâtisserie"],
        savoir: { nom: "Fournil", complement: "du fournil", notions: [
          "pétrissage < Boulangerie:pâte + Boulangerie:pétrin", "pointage < Boulangerie:pâte + Boulangerie:levain", "façonnage < Boulangerie:pâte + Boulangerie:baguette",
          "apprêt < façonnage + Boulangerie:levure", "grigne < façonnage + Boulangerie:croûte", "enfournement < apprêt + Boulangerie:four",
          "autolyse < pétrissage + Boulangerie:farine", "poolish < Boulangerie:levure + Boulangerie:farine", "tourage < façonnage + Boulangerie:brioche",
          "feuilletage < tourage + Pâtisserie:tarte", "dorure < Pâtisserie:glaçage + Boulangerie:brioche", "ressuage < enfournement + Boulangerie:mie"] } },
      { id: "bucheron", nom: "Bûcheron", un: "un bûcheron", specialite: ["Forêt", "Menuiserie"],
        savoir: { nom: "Bûcheronnage", complement: "de bûcheronnage", notions: [
          "abattage < Forêt:arbre + Menuiserie:scie", "grume < abattage + Forêt:tronc", "ébranchage < abattage + Forêt:branche",
          "entaille < Forêt:tronc + Menuiserie:scie", "tronçonnage < grume + Menuiserie:scie", "billon < tronçonnage + Menuiserie:planche",
          "stère < tronçonnage + Menuiserie:bois", "débardage < grume + Forêt:lisière", "cubage < grume + stère",
          "martelage < Forêt:arbre + Menuiserie:marteau", "éclaircie < martelage + Forêt:clairière", "layon < éclaircie + Forêt:lisière"] } },
      { id: "physicien", nom: "Physicien", un: "un physicien", specialite: ["Physique", "Matière", "Algèbre"],
        savoir: { nom: "Théorie", complement: "théorique", notions: [
          "potentiel < Physique:force + Algèbre:formule", "relativité < Physique:gravité + Physique:masse", "quanta < Matière:atome + Matière:rayonnement",
          "entropie < Physique:équilibre + Matière:particule", "spin < quanta + Matière:électron", "symétrie < potentiel + Algèbre:égalité",
          "hamiltonien < quanta + Algèbre:équation", "incertitude < quanta + Physique:trajectoire", "lagrangien < potentiel + Physique:inertie",
          "tenseur < relativité + Algèbre:coefficient", "invariance < symétrie + lagrangien", "boson < spin + symétrie"] } },
      { id: "agriculteur", nom: "Agriculteur", un: "un agriculteur", specialite: ["Agriculture", "Élevage"],
        savoir: { nom: "Exploitation", complement: "de l’exploitation", notions: [
          "labour < Agriculture:champ + Agriculture:charrue", "semailles < labour + Agriculture:blé", "assolement < Agriculture:champ + Agriculture:jachère",
          "fenaison < Élevage:foin + Élevage:pré", "lactation < Élevage:vache + Élevage:étable", "fumure < Agriculture:engrais + Élevage:étable",
          "hersage < labour + Agriculture:sillon", "vêlage < Élevage:vache + Élevage:troupeau", "rendement < assolement + Agriculture:récolte",
          "irrigation < semailles + Agriculture:champ", "désherbage < semailles + hersage", "ensilage < fenaison + Agriculture:grange"] } },
      { id: "marin", nom: "Marin", un: "un marin", specialite: ["Navigation", "Océan"],
        savoir: { nom: "Manœuvre", complement: "de manœuvre", notions: [
          "cap < Navigation:gouvernail + Navigation:proue", "amure < cap + Navigation:voile", "drisse < Navigation:mât + Navigation:cordage",
          "écoute < Navigation:voile + Navigation:cordage", "virement < amure + Navigation:gouvernail", "ris < Navigation:voile + Océan:houle",
          "mouillage < Navigation:ancre + Océan:île", "amer < Océan:phare + Océan:falaise", "louvoyage < virement + cap",
          "empannage < amure + écoute", "estime < cap + amer", "accostage < mouillage + Navigation:port"] } },
      { id: "medecin", nom: "Médecin", un: "un médecin", specialite: ["Médecine", "Anatomie", "Pharmacie"],
        savoir: { nom: "Clinique", complement: "clinique", notions: [
          "anamnèse < Médecine:symptôme + Médecine:médecin", "auscultation < Anatomie:cœur + Anatomie:poumon", "palpation < Anatomie:corps + Médecine:symptôme",
          "posologie < Pharmacie:médicament + Médecine:ordonnance", "pronostic < Médecine:diagnostic + Médecine:maladie", "perfusion < Anatomie:veine + Pharmacie:seringue",
          "suture < Anatomie:peau + Pharmacie:pansement", "antécédent < anamnèse + Médecine:maladie", "dépistage < auscultation + Médecine:diagnostic",
          "biopsie < palpation + dépistage", "prescription < posologie + pronostic", "rechute < pronostic + Médecine:guérison"] } },
      { id: "programmeur", nom: "Programmeur", un: "un programmeur", specialite: ["Programmation", "Internet"],
        savoir: { nom: "Génie logiciel", complement: "de génie logiciel", notions: [
          "itération < Programmation:algorithme + Programmation:variable", "débogage < Programmation:bogue + Programmation:code", "module < Programmation:code + Programmation:fichier",
          "pointeur < Programmation:variable + Programmation:octet", "requête < Internet:serveur + Programmation:donnée", "récursion < itération + Programmation:algorithme",
          "dépendance < module + Programmation:logiciel", "assertion < débogage + Programmation:programme", "traçage < débogage + Programmation:fichier",
          "verrou < requête + Programmation:donnée", "héritage < module + Programmation:code", "déploiement < dépendance + Internet:hébergeur"] } },
      { id: "commercant", nom: "Commerçant", un: "un commerçant", specialite: ["Commerce", "Finance"],
        savoir: { nom: "Négoce", complement: "de négoce", notions: [
          "marge < Commerce:marchandise + Finance:argent", "inventaire < Commerce:stock + Commerce:magasin", "remise < Commerce:client + Commerce:soldes",
          "devis < Commerce:client + Commerce:facture", "fournisseur < Commerce:marchandise + Commerce:facture", "enseigne < Commerce:boutique + Commerce:vitrine",
          "étiquette < marge + Commerce:vitrine", "acompte < devis + Finance:monnaie", "créance < Commerce:facture + Finance:dette",
          "rayon < inventaire + Commerce:étal", "chaland < enseigne + Commerce:client", "invendu < inventaire + remise"] } },
      { id: "historien", nom: "Historien", un: "un historien", specialite: ["Antiquité", "Moyen Âge", "Écriture"],
        savoir: { nom: "Archives", complement: "d’archives", notions: [
          "chronique < Écriture:manuscrit + Moyen Âge:roi", "charte < Écriture:parchemin + Moyen Âge:seigneur", "vestige < Antiquité:temple + Moyen Âge:rempart",
          "chronologie < Antiquité:empire + Moyen Âge:roi", "registre < Écriture:scribe + Antiquité:empire", "sceau < charte + Moyen Âge:blason",
          "fouille < vestige + Antiquité:pyramide", "annales < chronique + chronologie", "datation < fouille + chronologie",
          "généalogie < registre + Moyen Âge:roi", "inscription < vestige + Écriture:alphabet", "paléographie < charte + Écriture:calligraphie"] } },
      { id: "musicien", nom: "Musicien", un: "un musicien", specialite: ["Musique", "Danse"],
        savoir: { nom: "Harmonie", complement: "d’harmonie", notions: [
          "solfège < Musique:partition + Musique:gamme", "tonalité < Musique:gamme + Musique:accord", "octave < Musique:gamme + Musique:piano",
          "arpège < Musique:accord + Musique:piano", "nuance < Musique:mélodie + Musique:orchestre", "métronome < Musique:rythme + Danse:cadence",
          "timbre < Musique:violon + Musique:orchestre", "dièse < solfège + octave", "legato < nuance + Musique:mélodie",
          "modulation < tonalité + arpège", "contrepoint < tonalité + Musique:mélodie", "transposition < modulation + Musique:gamme"] } },
      { id: "professeur", nom: "Professeur", un: "un professeur", specialite: ["École", "Langue"],
        savoir: { nom: "Pédagogie", complement: "pédagogique", notions: [
          "consigne < École:leçon + Langue:phrase", "exercice < École:devoir + École:leçon", "notation < École:examen + École:élève",
          "séquence < École:leçon + École:classe", "correction < exercice + École:cahier", "exposé < École:élève + Langue:phrase",
          "barème < notation + correction", "progression < séquence + notation", "lacune < notation + Langue:orthographe",
          "remédiation < lacune + exercice", "tutorat < lacune + École:maître", "bulletin < barème + École:classe"] } },
    ],

    /* Le complément de chaque domaine. Il sert à nommer une notion que le système crée lui-même : née du rapprochement de
       « levure » et d'une notion de la fromagerie, elle s'appelle « levure de fromagerie ». Le nom dit ainsi d'où elle vient. */
    complements: {
      "Boulangerie": "de boulangerie", "Cuisine": "de cuisine", "Maison": "de maison", "Potager": "du potager", "Vignoble": "du vignoble", "Fromagerie": "de fromagerie", "Pâtisserie": "de pâtisserie", "Couture": "de couture",
      "Forêt": "de forêt", "Faune": "de la faune", "Élevage": "d’élevage", "Vie marine": "de la vie marine", "Oiseaux": "des oiseaux", "Insectes": "des insectes", "Jardinage": "de jardinage", "Agriculture": "d’agriculture",
      "Météo": "de météo", "Océan": "de l’océan", "Montagne": "de montagne", "Géologie": "de géologie", "Cours d’eau": "des cours d’eau", "Climats": "des climats", "Géographie": "de géographie", "Cycle de l’eau": "du cycle de l’eau",
      "Anatomie": "d’anatomie", "Médecine": "de médecine", "Sport": "de sport", "Nutrition": "de nutrition", "Cinq sens": "des cinq sens", "Génétique": "de génétique", "Pharmacie": "de pharmacie", "Âges de la vie": "des âges de la vie",
      "Astronomie": "d’astronomie", "Physique": "de physique", "Chimie": "de chimie", "Électricité": "d’électricité", "Optique": "d’optique", "Matière": "de la matière", "Chaleur": "de chaleur", "Calendrier": "du calendrier",
      "Bâtiment": "du bâtiment", "Automobile": "d’automobile", "Navigation": "de navigation", "Énergie": "d’énergie", "Rail": "du rail", "Aviation": "d’aviation", "Menuiserie": "de menuiserie", "Métaux": "des métaux",
      "Calcul": "de calcul", "Géométrie": "de géométrie", "Programmation": "de programmation", "Internet": "d’internet", "Algèbre": "d’algèbre", "Robotique": "de robotique", "Jeux": "de jeu", "Télécoms": "des télécoms",
      "Finance": "de finance", "Justice": "de justice", "École": "d’école", "Commerce": "de commerce", "Politique": "de politique", "Travail": "de travail", "Ville": "de ville", "Presse": "de presse",
      "Antiquité": "de l’Antiquité", "Moyen Âge": "du Moyen Âge", "Mythes": "des mythes", "Écriture": "d’écriture", "Préhistoire": "de la préhistoire", "Découvertes": "des découvertes", "Conflits": "des conflits", "Traditions": "des traditions",
      "Musique": "de musique", "Peinture": "de peinture", "Littérature": "de littérature", "Langue": "de la langue", "Théâtre": "de théâtre", "Cinéma": "de cinéma", "Danse": "de danse", "Photographie": "de photographie",
    },
    // les noms de domaine qui gardent leur majuscule au milieu d'un nom : « Bâtiment et Moyen Âge »
    nomsPropres: ["Moyen Âge", "Antiquité"],
  };

  /* Lire un lien « Domaine:notion ~ Domaine:notion ». */
  V.lire = (texte) => { const c = texte.split(" ~ ").map((x) => x.split(":")); return c.length === 2 && c[0].length === 2 && c[1].length === 2 ? { da: c[0][0], na: c[0][1], db: c[1][0], nb: c[1][1] } : null; };

  /* Lire une notion de savoir : « pointage < Boulangerie:pâte + Boulangerie:levain » → son nom et ses deux appuis.
     Un appui écrit sans domaine est une notion du même savoir, apprise avant elle. */
  V.lireSavoir = (texte) => {
    const c = String(texte).split(" < ");
    if (c.length !== 2) return null;
    const appuis = c[1].split(" + ").map((x) => { const q = x.split(":"); return q.length === 2 ? { domaine: q[0], notion: q[1] } : q.length === 1 ? { domaine: null, notion: q[0] } : null; });
    return appuis.length === 2 && appuis.every(Boolean) ? { nom: c[0], appuis } : null;
  };
  /* Le complément d'un domaine : celui de la carte, ou celui d'un savoir. */
  V.complementDe = (domaine) => { if (V.complements[domaine]) return V.complements[domaine]; const p = V.profils.find((x) => x.savoir && x.savoir.nom === domaine); return p ? p.savoir.complement : "de " + String(domaine).toLowerCase(); };
  /* Le nom d'une notion que le système a créée : une des deux notions rapprochées, et le domaine de l'autre.
     « levure », rapprochée d'une notion de la fromagerie : « levure de fromagerie ». */
  V.nomIdee = (notion, domaineEnFace) => notion + " " + V.complementDe(domaineEnFace);
  /* Le nom d'un domaine né de notions créées entre deux domaines, dans l'ordre alphabétique : « École et ville ». */
  V.nomDomaineNe = (a, b) => { const l = [a, b].sort((x, y) => x.localeCompare(y, "fr")); return l[0] + " et " + (V.nomsPropres.includes(l[1]) ? l[1] : l[1].charAt(0).toLowerCase() + l[1].slice(1)); };

  /* Le monde des `nb` premières familles, tel que le moteur l'attend :
       domaines  : les domaines, dans l'ordre de leur place sur la sphère ;
       relations : [domaine a, domaine b, rang de la notion de a, rang de la notion de b, 1 pour un lien de base ou 0 pour un rapprochement] ;
       profils   : qui peut penser dans ce monde. `specialite` : les numéros de ses domaines. `savoir` : ce que ce métier
                   apprend : son nom, ses notions dans l'ordre où elles s'apprennent, et pour chacune ses deux appuis,
                   sous la forme [domaine, rang] (domaine −1 : une notion du savoir lui-même, de ce rang dans sa liste).
     Les places sont celles du moteur (des points répartis régulièrement sur une sphère). On y range les domaines pour que
     deux domaines reliés soient aussi proches que possible, un lien de base comptant double, et que les domaines d'une
     même famille restent groupés. La recherche part d'un tirage qui ne dépend que de la taille du monde : la même carte
     donne toujours le même placement. */
  const cartes = new Map();
  V.carte = (nb) => {
    nb = Math.max(1, Math.min(V.familles.length, nb || V.familles.length));
    if (cartes.has(nb)) return cartes.get(nb);
    const doms = [];
    for (const f of V.familles.slice(0, nb)) for (const d of f.domaines) doms.push({ nom: d.nom, famille: f, notions: d.notions });
    const D = doms.length, parNom = new Map(doms.map((d, x) => [d.nom, x])), liens = [];
    for (const [liste, base] of [[V.base, 1], [V.rapprochements, 0]]) for (const t of liste) {
      const l = V.lire(t);
      if (!l || !parNom.has(l.da) || !parNom.has(l.db)) continue;        // un des deux domaines n'est pas dans ce monde
      const a = parNom.get(l.da), b = parNom.get(l.db);
      liens.push({ a, b, ra: doms[a].notions.indexOf(l.na) + 1, rb: doms[b].notions.indexOf(l.nb) + 1, base });
    }
    // les places : les mêmes points que le moteur, sur une sphère de rayon 1
    const or = Math.PI * (3 - Math.sqrt(5)), pts = [];
    for (let k = 0; k < D; k++) { const y = D > 1 ? 1 - (2 * (k + 0.5)) / D : 0, ray = Math.sqrt(1 - y * y), th = or * k; pts.push([Math.cos(th) * ray, y, Math.sin(th) * ray]); }
    const dist = new Float64Array(D * D);
    for (let a = 0; a < D; a++) for (let b = 0; b < D; b++) dist[a * D + b] = Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1], pts[a][2] - pts[b][2]);
    // ce qui attire deux domaines l'un vers l'autre
    const poids = Array.from({ length: D }, () => new Map()), attirer = (a, b, w) => { poids[a].set(b, (poids[a].get(b) || 0) + w); poids[b].set(a, (poids[b].get(a) || 0) + w); };
    for (const l of liens) attirer(l.a, l.b, l.base ? 2 : 0.5);
    for (let a = 0; a < D; a++) for (let b = a + 1; b < D; b++) if (doms[a].famille === doms[b].famille) attirer(a, b, 0.5);
    const voisins = poids.map((p) => [...p]);
    const place = Array.from({ length: D }, (_, x) => x);                 // la place de chaque domaine
    const cout = () => { let s = 0; for (let a = 0; a < D; a++) for (const [b, w] of voisins[a]) if (a < b) s += w * dist[place[a] * D + place[b]]; return s; };
    const gain = (x, y) => {                                              // ce que change l'échange des places de x et de y
      const px = place[x], py = place[y];
      let d = 0;
      for (const [z, w] of voisins[x]) if (z !== y) d += w * (dist[py * D + place[z]] - dist[px * D + place[z]]);
      for (const [z, w] of voisins[y]) if (z !== x) d += w * (dist[px * D + place[z]] - dist[py * D + place[z]]);
      return d;
    };
    let graine = 7919 * D + 101;
    const tirer = () => { graine = (graine + 0x6d2b79f5) | 0; let t = Math.imul(graine ^ (graine >>> 15), 1 | graine); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    // un recuit : on accepte d'abord des échanges qui éloignent un peu, puis de moins en moins
    let actuel = cout(), meilleur = actuel, garde = place.slice();
    const essais = 4000 * D, chaud = 1.2, froid = 0.004;
    for (let e = 0; e < essais && D > 2; e++) {
      const x = Math.floor(tirer() * D);
      let y = Math.floor(tirer() * (D - 1));
      if (y >= x) y++;
      const d = gain(x, y), temp = chaud * Math.pow(froid / chaud, e / essais);
      if (d < 0 || tirer() < Math.exp(-d / temp)) {
        const t = place[x]; place[x] = place[y]; place[y] = t; actuel += d;
        if (actuel < meilleur - 1e-9) { meilleur = actuel; garde = place.slice(); }
      }
    }
    // les domaines, rangés par place ; les liens, renumérotés de même
    const occupant = new Array(D);
    garde.forEach((p, x) => { occupant[p] = x; });
    const carte = { D, parDomaine: V.parDomaine, familles: nb,
      domaines: occupant.map((x) => doms[x]),
      relations: liens.map((l) => [garde[l.a], garde[l.b], l.ra, l.rb, l.base]),
      // les profils dont tous les domaines sont dans ce monde ; `specialite` : les numéros de ces domaines, tels que le moteur les attend
      profils: (V.profils || []).filter((p) => p.specialite.every((d) => parNom.has(d))).map((p) => {
        const profil = { id: p.id, nom: p.nom, un: p.un, specialite: p.specialite.map((d) => garde[parNom.get(d)]), savoir: null };
        if (p.savoir) {
          const lus = p.savoir.notions.map(V.lireSavoir), noms = lus.map((x) => x.nom);
          const numero = (a) => (a.domaine ? [garde[parNom.get(a.domaine)], doms[parNom.get(a.domaine)].notions.indexOf(a.notion) + 1] : [-1, noms.indexOf(a.notion) + 1]);
          profil.savoir = { nom: p.savoir.nom, complement: p.savoir.complement, famille: doms[parNom.get(p.specialite[0])].famille, notions: noms, appuis: lus.map((x) => x.appuis.map(numero)) };
        }
        return profil;
      }) };
    cartes.set(nb, carte);
    return carte;
  };
  return V;
})();
if (typeof module !== "undefined" && module.exports) module.exports = VOCABULAIRE;
