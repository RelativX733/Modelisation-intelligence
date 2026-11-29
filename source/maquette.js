/* ============================================================================
   MAQUETTE EXÉCUTABLE — les règles du réseau de routes, dans un monde vaste.

   Un monde : des centaines de notions réparties en domaines ; des besoins qui
   sont des pensées entières. Une pensée réunit plusieurs notions (trois au
   moins, sept en moyenne, parfois seize, dans un à quatre domaines) et les
   articule entre elles : ce n'est pas un trait entre deux points, ni une file,
   mais une toile, où chaque notion tient à une ou plusieurs autres. Chaque
   besoin naît, monte, décline et disparaît à son propre rythme : rien ne
   change à heure fixe. À chaque instant, une région concentre une part de
   l'activité (le fil dominant), le reste se partage entre les autres besoins.
   Entre deux domaines, seules quelques liaisons sont possibles, et le système
   ne sait pas lesquelles.

   Qui pense ? Un généraliste, dont les besoins couvrent tous les domaines, ou
   un spécialiste, dont les besoins reviennent à sa spécialité. Un métier
   apprend aussi des notions que les autres n'ont pas : celui qui le pratique
   les acquiert une à une. Chacune tient à deux notions qu'il a déjà, et fait
   naître des besoins qui ne se voient que chez lui. Ensemble, elles forment
   un domaine nouveau.

   Un système : un réseau de voies de largeur variable. À chaque pas, il traite
   une pensée, et une part de son activité reste libre :

     R1 routage        chaque articulation de la pensée prend le chemin le moins
                       coûteux ; toutes ses notions sont tenues ensemble
     R2 plasticité     ce qui a servi s'élargit, si cela vaut son entretien
     R4 entretien      garder une voie se paie (largeur et forfait). Cinq règles
                       au choix : « au juste prix » (chaque voie garde la largeur
                       qui vaut son coût, et une voie qui coûte plus que le détour
                       qu'elle évite est fermée), ou une limite de largeur totale
                       tenue par érosion proportionnelle, priorité à l'usage,
                       même largeur pour toutes, ou élagage dur. Un plafond borne
                       la largeur totale dans tous les cas.
     R5 anticipation   projeter ce qu'une liaison vaudrait, investir avant le besoin
     R6 activité libre tâtonner autour d'une tâche pénible, explorer au hasard,
                       divaguer le long des routes à partir de ce qui est actif.
                       Un rapprochement qui ne peut pas se faire directement peut
                       donner naissance à une notion nouvelle : elle réunit les
                       notions rapprochées, fait le pont entre elles, et d'autres
                       notions peuvent ensuite s'y relier. Deux notions créées
                       et gardées entre les deux mêmes domaines forment à leur
                       tour un domaine nouveau.
     R8 réserve        se souvenir des liaisons trouvées, des voies fermées et des
                       idées qui n'ont pas encore servi
     R11 ébullition    une jauge de 0 à 100 lit l'activité qui cherche et qui
                       invente (cinq signes, pondérés) ; le système peut tenir
                       cette jauge à un niveau visé, en tempérant ou en relançant
                       sa part libre

   Le temps se compte en pas : une pensée par pas. Les durées et les prix sont
   donnés en « tours » : un tour est le nombre de pas qu'il faut pour que chaque
   besoin habituel revienne une fois en moyenne. Le nombre de besoins est fixé
   par le trafic voulu (tant d'articulations par notion et par tour) : à trafic
   égal, des pensées plus amples sont moins nombreuses. Les mêmes réglages
   valent ainsi pour un monde de 24 notions comme de 2 000, et pour des pensées
   de deux notions comme de douze.

   Le premier monde (24 notions, bascule toutes les 800 étapes, une tâche à la
   fois) et son étude sont archivés dans archives/petit-monde ; le monde vaste
   où une demande était une file de quatre notions, dans archives/monde-vaste-v5.

   Tout est déterministe pour une graine donnée. Aucune dépendance.
   S'utilise dans Node (require) comme dans la page (variable MAQUETTE).
   ========================================================================== */
(function (racine, fabrique) {
  if (typeof module === "object" && module.exports) module.exports = fabrique();
  else racine.MAQUETTE = fabrique();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const DEFAUTS = {
    monde: {
      domaines: 80,                // nombre de domaines de connaissances (quand une carte est donnée, c'est elle qui le fixe)
      parDomaine: 12,              // notions par domaine
      // ---- l'architecture du monde : elle vient d'une carte des liens entre domaines, pas de la géométrie ----
      carte: null,                 // la carte : { D, relations: [domaine a, domaine b, rang de la notion de a, rang de la notion de b, 1 si lien de base] }. Sans carte, le monde en tire une au hasard (carteAuHasard)
      ponts: "base",               // ce qui est construit au départ : "base" (tous les liens de base : ce que les notions supposent d'elles-mêmes), "arbre" (juste de quoi tout relier : un monde peu relié), "tous" (les rapprochements aussi : un monde très relié)
      depart: "centre",            // au départ, les routes d'un domaine partent de sa notion la plus centrale ("centre") ou d'une notion quelconque ("quelconque" : le réseau doit alors se réorganiser)
      liensBase: 5,                // carte tirée au hasard : nombre moyen de liens de base par domaine (5 dans la carte écrite)
      liensRapprochement: 3.5,     // carte tirée au hasard : nombre moyen de rapprochements par domaine (3,5 dans la carte écrite)
      liensLointains: 0.4,         // carte tirée au hasard : part des liens qui vont vers un domaine quelconque plutôt que vers un voisin (dans la carte écrite aussi, des domaines éloignés sont liés)
      // ---- couche 1, les représentations : chaque notion est portée par quelques unités ; deux notions ne peuvent être reliées que si elles en partagent ----
      unitesParDomaine: 16,        // unités propres à chaque domaine ; la première est commune à toutes ses notions
      unitesParNotion: 6,          // unités à elle qui portent une notion ; c'est aussi tout ce qu'une idée peut tenir ensemble
      echange: 1,                  // deux notions qu'un lien de la carte réunit portent chacune N unités de l'autre : c'est autour d'elles que des liaisons directes sont possibles entre leurs deux domaines (0 : aucune liaison directe possible, hors les routes de départ)
      // ---- les pensées : chaque demande réunit plusieurs notions et les articule entre elles ----
      trafic: 2.1,                 // articulations demandées par notion et par tour. C'est lui qui fixe le nombre de besoins habituels : à trafic égal, des pensées plus amples sont moins nombreuses
      partTransversale: 0.33,      // part des besoins habituels qui réunissent des notions de plusieurs domaines
      ampleurMin: 3,               // une pensée réunit au moins N notions (2 : une simple paire reste possible)
      ampleur: 7,                  // nombre moyen de notions qu'une pensée réunit
      ampleurMax: 16,              // nombre maximal de notions par pensée
      centralite: 1,               // dans chaque domaine les notions ont un rang, du plus central au moins central ; le poids d'une notion vaut 1 / rang^centralite (0 : toutes égales, aucune notion centrale). Une pensée prend ses notions, et s'articule autour d'elles, d'autant plus volontiers qu'elles sont centrales
      attrait: 3,                  // dans une pensée, une notion centrale attire les articulations plus fort encore qu'elle n'attire les pensées : le poids pour s'articuler à elle vaut 1 / rang^(centralite × attrait)
      fil: 0.25,                   // chaque notion d'une pensée s'articule avec une de celles qui la précèdent : la précédente avec cette chance (1 : une simple file), sinon une autre, de son domaine si possible, choisie selon sa centralité
      tissage: 0.4,                // articulations en plus, par notion ajoutée : 0 donne un arbre (une seule façon d'aller d'une notion à une autre), 1 double à peu près le nombre d'articulations
      domainesMax: 4,              // une pensée touche au plus N domaines
      domaineDePlus: 0.3,          // chance qu'une pensée entre domaines en touche un de plus : trois plutôt que deux, puis quatre plutôt que trois
      portee: 0.65,                // quand une pensée prend un domaine de plus : part des fois où il est apparenté au précédent (un lien de la carte les réunit)
      lointain: 0.25,              // part des fois où il est à deux pas (deux liens de base y mènent, aucun lien direct). Le reste du temps : n'importe quel domaine
      charniere: 0.8,              // quand une pensée réunit deux domaines qu'un lien de la carte réunit : chance qu'elle prenne les deux notions de ce lien, et s'articule par elles (la farine et le blé, entre boulangerie et agriculture)
      nouveaute: 0.06,             // part des demandes inédites (des notions de domaines pris au hasard)
      focus: 0.4,                  // part des demandes prise par le foyer du moment : le fil dominant
      dureeFocus: 2,               // durée moyenne d'un foyer, en tours
      vie: 84,                     // durée de vie moyenne d'un besoin entre domaines, en tours
      vieInterne: 336,             // durée de vie moyenne d'un besoin interne, en tours
      annonce: 8,                  // des indices précèdent la naissance d'un besoin pendant N tours
      indices: 6,                  // nombre moyen d'indices par besoin annoncé
      fiabilite: 0.7,              // part des indices qui annoncent un vrai besoin à venir
      // ---- qui pense : un généraliste, à qui l'on demande de tout, ou un spécialiste ----
      profil: null,                // null : un généraliste, dont les besoins se répartissent entre tous les domaines. Sinon { specialite: [domaines] } : les deux ou trois domaines où ses pensées reviennent le plus ; les domaines qu'un lien de la carte leur réunit forment ses alentours. Un profil peut porter un savoir ({ appuis }, tel que la carte le donne) : ce que ce métier apprend
      specialisation: 0.7,         // avec un profil : part des besoins qui tiennent à la spécialité ; les autres naissent n'importe où, comme chez un généraliste. À 0, il pense comme un généraliste, et le profil ne sert qu'à dire où l'on regarde
      partSpecialite: 0.55,        // parmi les besoins qui tiennent à la spécialité, part de ceux qui naissent dans ses domaines mêmes ; les autres naissent dans ses alentours
      // ---- ce qu'un métier apprend : des notions à lui, que les autres n'ont pas ----
      apprentissage: 1,            // avec un profil qui porte un savoir : ce qu'il faut de pratique, en tours, pour apprendre une notion de plus. La pratique est la part de chaque pensée qui tient à la spécialité : une pensée toute de la spécialité compte pour un pas, une pensée d'ailleurs pour rien. 0 : il n'apprend rien, et ses notions sont celles de tout le monde
      besoinsParCreation: 1,       // une notion créée qui entre dans un domaine nouveau y fait naître N besoins, que le système est seul à avoir (un domaine de deux notions ne pèse pas plus qu’un autre)
      besoinsParNotion: 3,         // une notion apprise fait naître N besoins : des pensées qui la réunissent à ses deux appuis et à d'autres notions du métier
    },
    systeme: {
      prixLargeur: 0.133,          // R4 : effort payé par tour pour une unité de largeur gardée
      forfait: 0.133,              // R4 : effort payé par tour pour chaque voie de la carte, quelle que soit sa largeur
      baseOuverte: true,           // R4 : un lien de base de la carte ne se ferme jamais. Faute d'usage, sa route rétrécit jusqu'à un sentier (largeur 1), et le reste : on la paie, mais ce qui va de soi reste relié. (false : elle se ferme comme une autre, et le lien reste seulement connu)
      entretien: "juste",          // R4 : la règle. "juste" | "proportionnel" | "selectif" | "egal" | "elagage"
      plafond: 6,                  // R4 : largeur totale maximale, par notion du monde, quels que soient les prix
      econome: true,               // R4 : avec une règle autre que « juste », le système règle lui-même la largeur totale qu'il vise, sous le plafond
      // ---- les limites des carrefours : toute notion par laquelle passent des trajets ----
      carrefours: true,            // une notion ne peut ni traiter un trafic illimité, ni entretenir une largeur illimitée de voies
      capTraitement: 60,           // passages par tour qu'une notion traite sans peine ; au-delà, elle ralentit tout ce qui passe par elle
      capDistribution: 30,         // largeur totale des voies qu'une même notion peut entretenir (de quoi garder une quinzaine de routes ordinaires, pas une quinzaine d'autoroutes)
      plasticite: true,            // R2
      fermeture: true,             // R4 : avec la règle « juste », fermer une voie qui coûte plus que le détour qu'elle évite
      tatonnement: 0.5,            // R6 : chance de chercher mieux quand une articulation qui revient a dû faire un détour
      exploration: 0.007,          // R6 : pour chaque articulation d'une pensée, chance d'essayer en plus une liaison au hasard (une quinzaine d'essais par tour dans le monde de départ)
      divagation: 0.03,            // R6 : pour chaque articulation d'une pensée, chance de partir en plus pour une marche libre le long des routes (une soixantaine par tour)
      creation: 0.3,               // R6 : chance qu'un rapprochement impossible à faire directement donne naissance à une notion nouvelle
      creationParTatonnement: true,    // le tâtonnement crée aussi : à force de buter sur une articulation qui revient, une notion se forme (faux : seules l'exploration et la divagation créent)
      articulation: true,          // une idée qui reçoit ses deux premières travées s'articule aussitôt, si cela vaut la peine, avec les autres notions dont elle est née (faux : elle naît simple pont entre deux notions)
      besoinsDomaines: true,       // des besoins naissent dans les domaines nouveaux : chaque notion créée qui entre dans un domaine en fait naître, comme une notion apprise. Le système est seul à les avoir : à certains pas, il pense à l'un d'eux plutôt qu'à la pensée que le monde présente
      domainesNouveaux: true,      // R6 : deux notions créées et gardées entre les deux mêmes domaines forment un domaine nouveau. Elles partagent alors une unité : elles peuvent être reliées entre elles, leurs liaisons mutuelles sont connues, et le système se demande une fois si elles vont ensemble (faux : chaque notion créée reste seule)
      // ---- couche 1 : stabiliser ce qui a fait ses preuves ----
      consolidation: true,         // R3 : une voie qui a beaucoup servi devient solide ; elle s'érode moins vite et passe moins souvent en revue
      // ---- couche 3 : la régulation ----
      metaplasticite: true,        // la plasticité se règle : forte sur une voie neuve, faible sur une voie solide
      dosage: true,                // la part libre suit le contexte : plus forte quand les chemins connus coûtent plus cher que d'habitude
      curiosite: true,             // l'exploration et la divagation vont de préférence là où du nouveau ou de l'inattendu vient d'apparaître
      metacognition: true,         // le système compare ses projections à ce qu'elles ont donné, et cesse d'essayer là où il tourne en rond
      metaapprentissage: true,     // R9 : il apprend quelle forme d'activité libre rapporte, et dose chacune en conséquence, sans jamais descendre sous une part réservée
      // ---- R11 : la jauge d'ébullition et sa pondération ----
      poidsEbullition: { agitation: 0.2, naissances: 0.25, trouvailles: 0.15, chantiers: 0.2, etonnement: 0.2 },   // ce que pèse chacun des cinq signes dans la jauge (leur somme est ramenée à 1)
      ponderation: true,           // le système tient lui-même sa jauge autour du niveau visé : il tempère sa part libre quand elle s'en écarte par le haut, la relance quand elle s'en écarte par le bas
      niveauEbullition: 50,        // le niveau visé, de 0 à 100 (50 : le niveau moyen du modèle complet dans le monde de départ)
      toleranceEbullition: 15,     // la pondération laisse faire tant que la jauge reste à moins de N points du niveau visé
      projection: true,            // R5 : évaluer une liaison trouvée et ouvrir un chantier
      reserve: true,               // R8 : se souvenir des liaisons trouvées et des voies fermées
      anticipation: true,          // R5 : chercher et construire dès les indices
    },
    regles: {
      vImpro: 0.25,                // vitesse sans voie : on improvise, lentement
      vPente: 1.1, vExp: 0.8,      // vitesse d'une voie de largeur w : vImpro + vPente · w^vExp
      eta: 0.2, wMax: 4,           // gain de largeur à chaque passage, largeur maximale
      wNeuf: 0.4,                  // largeur de la trace laissée par une liaison improvisée ou tout juste trouvée
      // ---- durées, en tours ----
      tauUsage: 8,                 // mémoire de l'usage
      tauLong: 32,                 // mémoire longue de l'usage, pour décider d'une fermeture
      tauValeur: 16,               // durée de protection d'une voie tout juste construite
      tauCroyance: 21,             // mémoire des demandes rencontrées
      delaiReglage: 8,             // le système observe son trafic avant de régler ce qu'il entretient
      horizon: 21,                 // horizon de la projection
      attente: 1,                  // délai avant de réévaluer une même liaison : au plus une fois par tour (à 6 tours, le système dépensait 5 à 6 % de plus)
      periodeRevue: 1.3,           // les voies sont passées en revue tous les N tours
      periodeAjust: 0.05,          // la largeur des voies est ajustée tous les N tours
      essaiVoie: 5,                // une voie qui vient d'apparaître a N tours pour faire ses preuves
      jeune: 10,                   // un besoin est dit « récent » pendant N tours après sa naissance
      memoireIdee: 42,             // une notion créée qui n'a aucune voie depuis N tours est oubliée (sans réserve : essaiVoie)
      tauMarge: 5,                 // lissage de ce que rapporte la dernière unité de largeur (règles autres que « juste »)
      // ---- rythmes, par tour ----
      rythmeJuste: 0.17,           // une voie qui ne rapporte rien perd 17 % de sa largeur par tour
      rythmeChantier: 0.57,        // largeur construite par tour : restructurer est lent
      frequenceType: 0.57,         // fréquence supposée d'un besoin annoncé par un indice, par tour
      rythmeVisee: 0.04,           // la largeur totale visée change au plus de 4 % par tour : régler est lent
      // ---- le reste ----
      seuilOubli: 0.05,            // sous cette largeur, la voie quitte la carte
      partRevue: 0.25,             // part des voies examinées à chaque revue
      tauxEntretien: 0.5,          // part d'un dépassement de la limite résorbée à chaque réglage
      selectivite: 1, beta: 2,     // priorité à l'usage : une voie cède en proportion de largeur / (1 + selectivite · (passages par tour + beta · protection))
      viseeMin: 0.2,               // largeur totale visée minimale, par notion
      coutExploration: 0.05,       // essayer une liaison coûte cette part de son improvisation
      coutCreation: 0.6,           // effort pour former une notion nouvelle (autant que trois essais)
      coutSature: 0.25,            // effort ajouté à chaque passage par une notion chargée à sa capacité : presque rien en dessous, huit fois plus au double (il croît comme le cube de la charge)
      tauCharge: 2,                // mémoire de la charge d'une notion, en tours
      // ---- consolidation et régulation ----
      tauSol: 64,                  // une voie qui ne sert plus perd sa solidité en N tours
      gainSol: 0.02,               // part de solidité gagnée à chaque passage (une cinquantaine de passages pour être solide)
      freinSol: 0.8,               // une voie solide s'érode jusqu'à cinq fois moins vite, et échappe à quatre revues sur cinq
      gainDose: 2, doseMin: 0.5, doseMax: 2,   // dosage : des trajets 10 % plus chers que d'habitude augmentent la part libre de 20 %, entre la moitié et le double
      partReservee: 0.25, multMax: 4,          // méta-apprentissage : une forme qui ne rapporte pas garde un quart de sa part ; une forme qui rapporte peut la quadrupler
      tauCuriosite: 4,             // la curiosité pour un domaine retombe en N tours
      gainCuriosite: 1,            // poids de la curiosité dans le choix du domaine où explorer
      seuilVain: 8,                // métacognition : après N essais manqués entre deux domaines, le système cesse d'y chercher une liaison directe
      tauxCalibrage: 0.1,          // métacognition : poids de chaque vérification dans la confiance accordée aux projections
      // ---- la jauge d'ébullition ----
      tauEbullition: 2,            // la jauge lisse ce qu'elle lit sur N tours
      refEbullition: { agitation: 0.014, naissances: 0.93, trouvailles: 0.28, chantiers: 0.43, etonnement: 0.046 },   // le niveau de chaque signe qui vaut 50 sur 100 : part de l'effort passée en activité libre ; notions nées, liaisons trouvées et chantiers ouverts par tour pour 100 notions ; part des articulations qui surprennent
      gainPonderation: 2,         // au-delà, un écart de 10 points change la part libre de 20 % par tour
      tempMin: 0.1, tempMax: 8,    // la pondération peut diviser la part libre par dix, ou la multiplier par huit
      partCreation: 0.5,           // place pour les notions créées, en part du nombre de notions du monde
      essaisParIndice: 3,          // nombre d'essais déclenchés par un indice
      marge: 0.25,                 // on n'investit, et on ne ferme, que si l'écart dépasse 25 %
      coutChantier: 0.5,           // effort pour construire une unité de largeur
      coutEvaluation: 0.02,        // effort d'une projection
      longueurMarche: 3,           // longueur moyenne d'une marche libre, en voies
      attirance: 1,                // une marche suit d'autant plus volontiers une voie qu'elle est large (0 : indifférent)
      memoireActive: 100,          // nombre de notions récemment actives d'où une marche peut partir
    },
  };

  /* ---- hasard reproductible (mulberry32) ---- */
  function hasard(graine) {
    let a = graine >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  /* Un nombre entre 0 et 1, fixé une fois pour toutes par trois entiers : sert à décider, sans table,
     si une liaison entre deux notions est possible. */
  function hachage(a, b, c) {
    let h = Math.imul(a + 0x9e3779b9, 0x85ebca6b) ^ Math.imul(b + 0x7f4a7c15, 0xc2b2ae35) ^ Math.imul(c + 0x165667b1, 0x27d4eb2f);
    h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
    return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
  }
  const vitesse = (w, g) => g.vImpro + (w > 0 ? g.vPente * Math.pow(w, g.vExp) : 0);

  /* ==========================================================================
     LE MONDE
     ========================================================================== */
  function creerMonde(graine, options) {
    const p = Object.assign({}, DEFAUTS.monde, options || {});
    const r = hasard(graine * 2654435761 + 97);
    // La carte dit quels domaines sont liés, et par quelles notions. Si l'on n'en donne pas, le monde en tire une au hasard.
    const carte = p.carte || carteAuHasard(p.domaines, p.parDomaine, graine, p);
    p.carte = null; p.domaines = carte.D;                              // la carte est gardée dans le monde (m.carte), pas dans ses réglages
    const DP = carte.D, P = p.parDomaine, nP = DP * P;                 // les domaines et les notions de la carte : ce que tout le monde a
    // Ce qu'un métier apprend. Un profil peut porter un savoir : des notions à lui, qui forment un domaine de plus. Personne
    // ne les a au départ ; celui qui pratique les apprend une à une. Ce domaine est rangé après ceux de la carte, et rien de
    // ce qui le concerne n'est tiré du hasard du monde (il a le sien, rs) : avec ou sans savoir, les notions de la carte
    // sont les mêmes, à la même place, portées par les mêmes unités.
    const spe = p.profil && Array.isArray(p.profil.specialite) ? [...new Set(p.profil.specialite)].filter((k) => Number.isInteger(k) && k >= 0 && k < DP) : [];
    const sv = p.profil && p.profil.savoir && Array.isArray(p.profil.savoir.appuis) && p.profil.savoir.appuis.length && spe.length && p.specialisation > 0 && p.apprentissage > 0 ? p.profil.savoir : null;
    const D = DP + (sv ? 1 : 0), n = D * P, rs = hasard(graine * 40503 + 131);
    const m = { graine, p, n, D, P, DP, nP, r, carte, t: 0, dom: new Int16Array(n), pos: [], centres: [], relations: [], ponts: [], voisins: [], apparentes: [], deuxPas: [], moyeu: new Int32Array(D), routesDepart: [], taches: [], actives: [], attente: [], foyer: 0,
      cumul: null, cumulFoyer: null, cumulT: -1, prochainId: 1, naissances: 0, morts: 0,
      tenue: new Uint8Array(n).fill(1),                                // les notions que celui qui pense a déjà : toutes celles de la carte ; celles d'un savoir, une fois apprises
      savoir: sv ? { domaine: DP, base: nP, total: 0, appuis: [], attaches: spe, apprises: 0, pratique: 0, seuil: Infinity, dates: [] } : null };
    // les domaines sont répartis sur une sphère ; les notions d'un domaine entourent son carrefour
    const R = 2.9 * Math.sqrt(DP), or = Math.PI * (3 - Math.sqrt(5));
    m.rayon = R;
    for (let k = 0; k < DP; k++) {
      const y = DP > 1 ? 1 - (2 * (k + 0.5)) / DP : 0, ray = Math.sqrt(1 - y * y), th = or * k;
      m.centres.push([Math.cos(th) * ray * R, y * R * 0.72, Math.sin(th) * ray * R]);
    }
    if (sv) {                                                          // le savoir se tient au-dessus des domaines de la spécialité, entre eux
      const c = [0, 0, 0];
      for (const k of spe) { c[0] += m.centres[k][0]; c[1] += m.centres[k][1] / 0.72; c[2] += m.centres[k][2]; }
      let norme = Math.hypot(c[0], c[1], c[2]);
      if (norme < 1e-6) { const q = m.centres[spe[0]]; c[0] = q[0]; c[1] = q[1] / 0.72; c[2] = q[2]; norme = Math.hypot(c[0], c[1], c[2]) || 1; }
      const alt = R + 4.6;
      m.centres.push([(c[0] / norme) * alt, (c[1] / norme) * alt * 0.72, (c[2] / norme) * alt]);
    }
    // La centralité : dans chaque domaine, les notions ont un rang, tiré au hasard, du plus central au moins central.
    // Le poids d'une notion vaut 1 / rang^centralite : les pensées la prennent d'autant plus volontiers ; et, dans une pensée,
    // les autres notions s'articulent à elle plus volontiers encore (1 / rang^(centralite × attrait)).
    m.cen = new Float64Array(n); m.att = new Float64Array(n); m.rang = new Int16Array(n); m.deRang = new Int32Array(n);   // deRang : la notion qui a tel rang dans tel domaine
    for (let k = 0; k < DP; k++) {
      const ordre = Array.from({ length: P }, (_, q) => q);
      for (let x = P - 1; x > 0; x--) { const y = Math.floor(r() * (x + 1)), t = ordre[x]; ordre[x] = ordre[y]; ordre[y] = t; }
      for (let x = 0; x < P; x++) { const i = k * P + ordre[x], c0 = Math.max(0, p.centralite); m.rang[i] = x + 1; m.deRang[k * P + x] = i; m.cen[i] = 1 / Math.pow(x + 1, c0); m.att[i] = 1 / Math.pow(x + 1, c0 * Math.max(0, p.attrait)); }
    }
    // Dans un savoir, le rang est l'ordre où les notions s'apprennent : les premières sont celles sur lesquelles les autres s'appuient.
    if (sv) for (let x = 0; x < P; x++) { const i = nP + x, c0 = Math.max(0, p.centralite); m.rang[i] = x + 1; m.deRang[i] = i; m.cen[i] = 1 / Math.pow(x + 1, c0); m.att[i] = 1 / Math.pow(x + 1, c0 * Math.max(0, p.attrait)); }
    for (let k = 0; k < D; k++) for (let q = 0; q < P; q++) {
      const i = k * P + q, c = m.centres[k], tir = k < DP ? r : rs;
      m.dom[i] = k;
      if (m.rang[i] === 1) m.pos[i] = c.slice();                      // la notion la plus centrale est au milieu de son domaine
      else {
        const u = 2 * tir() - 1, a = 2 * Math.PI * tir(), s = Math.sqrt(1 - u * u), rr = 1.25 + 0.75 * tir();
        m.pos[i] = [c[0] + rr * s * Math.cos(a), c[1] + rr * u * 0.8, c[2] + rr * s * Math.sin(a)];
      }
    }
    // Les liens de la carte, traduits en notions : un lien réunit la notion qui a tel rang dans un domaine et celle qui a
    // tel rang dans un autre. « base » : le lien va de soi (la molécule suppose l'atome) ; sinon c'est un rapprochement
    // possible, que le système ne connaît pas au départ.
    for (const q of carte.relations) {
      const a = q[0], b = q[1], i = m.deRang[a * P + Math.min(P, Math.max(1, q[2])) - 1], j = m.deRang[b * P + Math.min(P, Math.max(1, q[3])) - 1];
      m.relations.push({ a, b, i: Math.min(i, j), j: Math.max(i, j), base: !!q[4] });
    }
    // Les domaines apparentés : ceux qu'un lien de la carte réunit (un lien de base compte double quand une pensée choisit
    // un domaine de plus). Et les domaines « à deux pas » : ceux qu'on atteint par deux liens de base, sans qu'aucun lien
    // ne les réunisse directement à lui.
    for (let k = 0; k < D; k++) { m.apparentes.push([]); m.deuxPas.push([]); m.voisins.push([]); }
    m.lienDe = new Map();                                              // (domaine a, domaine b) → le lien de la carte qui les réunit
    for (const q of m.relations) { m.apparentes[q.a].push({ d: q.b, w: q.base ? 2 : 1 }); m.apparentes[q.b].push({ d: q.a, w: q.base ? 2 : 1 }); m.lienDe.set(q.a < q.b ? q.a * D + q.b : q.b * D + q.a, q); }
    for (let k = 0; k < D; k++) {
      const pres = new Set(m.apparentes[k].map((x) => x.d)), loin = new Set();
      for (const x of m.apparentes[k]) if (x.w > 1) for (const y of m.apparentes[x.d]) if (y.w > 1 && y.d !== k && !pres.has(y.d)) loin.add(y.d);
      m.deuxPas[k] = [...loin].sort((x, y) => x - y);
    }
    // Qui pense ? Un généraliste : ses besoins naissent dans n'importe quel domaine. Un spécialiste : le plus souvent dans sa
    // spécialité ou dans ses alentours. Les zones servent aussi aux relevés : ce que coûte une pensée, selon l'endroit.
    const zp = profilDe(m, p.profil, p.specialisation, p.partSpecialite);
    m.zone = zp.zone; m.profil = zp.profil;
    // Ce qui est construit au départ. « base » : tous les liens de base, parce qu'avoir les notions, c'est déjà avoir ces
    // liens. « arbre » : seulement de quoi tout relier, pour un monde peu relié. « tous » : les rapprochements aussi.
    const racineDe = Array.from({ length: D }, (_, k) => k);
    const trouver = (x) => { while (racineDe[x] !== x) { racineDe[x] = racineDe[racineDe[x]]; x = racineDe[x]; } return x; };
    const poser = (q) => { m.ponts.push([q.i, q.j, q.base ? 1 : 0]); m.voisins[q.a].push(q.b); m.voisins[q.b].push(q.a); racineDe[trouver(q.a)] = trouver(q.b); };
    for (const passe of [true, false]) for (const q of m.relations) {
      if (q.base !== passe) continue;
      if (p.ponts === "tous" || (p.ponts === "base" && q.base) || trouver(q.a) !== trouver(q.b)) poser(q);     // dans tous les cas, on pose ce qu'il faut pour que le monde soit d'un seul tenant
    }
    m.pontSet = new Set(m.ponts.map((q) => q[0] * n + q[1]));
    // Dans un domaine, les routes de départ forment une étoile autour d'un moyeu, et un anneau entre les autres notions.
    // Le moyeu est la notion la plus centrale du domaine : c'est autour d'elle que ce savoir est organisé. (Avec
    // depart = "quelconque", c'est une notion prise sans égard à la centralité : au système, alors, de se réorganiser.)
    for (let k = 0; k < DP; k++) {
      const moyeu = p.depart === "quelconque" ? k * P : m.deRang[k * P], autres = [], routes = [];
      for (let x = 0; x < P; x++) { const i = p.depart === "quelconque" ? k * P + x : m.deRang[k * P + x]; if (i !== moyeu) autres.push(i); }
      for (const i of autres) routes.push([moyeu, i]);
      for (let x = 0; x < autres.length && autres.length > 2; x++) routes.push([autres[x], autres[(x + 1) % autres.length]]);
      if (autres.length === 2) routes.push([autres[0], autres[1]]);
      m.moyeu[k] = moyeu; m.routesDepart.push(routes);
    }
    if (sv) { m.moyeu[DP] = nP; m.routesDepart.push([]); }             // un savoir n'a aucune route au départ : il n'est pas encore appris
    // Les représentations : chaque notion est portée par quelques unités à elle. La première est commune à tout son
    // domaine, les autres sont tirées parmi celles du domaine. Deux notions qu'un lien de la carte réunit portent en plus
    // une unité l'une de l'autre : elles ont quelque chose en commun. Deux notions qui partagent une unité peuvent être
    // reliées directement ; les autres, non. Entre deux domaines, les liaisons possibles se trouvent donc autour des
    // notions que la carte réunit : la notion d'en face, et celles de son domaine qui portent la même unité.
    const uD = Math.max(2, p.unitesParDomaine), kU = Math.max(2, Math.min(p.unitesParNotion, uD));
    m.uD = uD; m.kU = kU; m.unites = new Array(n);
    for (let i = 0; i < n; i++) {
      const d = m.dom[i], l = [d * uD], tir = i < nP ? r : rs;
      while (l.length < kU) { const u = d * uD + 1 + Math.floor(tir() * (uD - 1)); if (!l.includes(u)) l.push(u); }
      m.unites[i] = l;
    }
    const propres = (i) => m.unites[i].filter((u) => Math.floor(u / uD) === m.dom[i] && u % uD !== 0);      // ses unités à elle, hors celle que tout son domaine partage
    const emprunter = (i, j, tir) => { const src = propres(j); if (!src.length) return; const u = src[Math.floor((tir || r)() * src.length)]; if (!m.unites[i].includes(u)) m.unites[i].push(u); };
    for (const q of m.relations) for (let x = 0; x < p.echange; x++) { emprunter(q.i, q.j); emprunter(q.j, q.i); }
    // Le savoir : chaque notion y tient à ses deux appuis comme deux notions qu'un lien de base réunit. Elle porte une unité
    // de chacun, et chacun une des siennes : c'est autour d'eux que d'autres liaisons seront possibles, une fois la notion
    // apprise. Un appui est une notion de la spécialité, ou une notion du savoir apprise avant elle.
    if (sv) {
      const S = m.savoir, K = S.domaine;
      S.total = Math.min(P, sv.appuis.length);
      const resoudre = (a, x) => (a && a[0] >= 0 && a[0] < DP ? m.deRang[a[0] * P + Math.min(P, Math.max(1, a[1] | 0)) - 1] : a && a[1] >= 1 && a[1] <= x ? S.base + (a[1] | 0) - 1 : m.deRang[spe[0] * P]);
      for (let x = 0; x < S.total; x++) {
        const z = S.base + x, l = [...new Set((sv.appuis[x] || []).slice(0, 2).map((a) => resoudre(a, x)))];
        if (!l.length) l.push(m.deRang[spe[0] * P]);
        S.appuis.push(l);
        for (const a of l) { for (let y = 0; y < p.echange; y++) { emprunter(z, a, rs); emprunter(a, z, rs); } m.pontSet.add(a < z ? a * n + z : z * n + a); }
      }
      for (let i = nP; i < n; i++) m.tenue[i] = 0;                       // rien n'en est appris au départ
    }
    for (let i = 0; i < n; i++) m.unites[i].sort((a, b) => a - b);
    // Combien de besoins habituels ? Autant qu'il en faut pour demander le trafic voulu : des pensées plus amples sont donc
    // moins nombreuses. Un tour : le nombre de pas pour que chaque besoin habituel revienne une fois en moyenne.
    const pT = D > 1 ? p.partTransversale : 0;
    m.articulationsParBesoin = (1 - pT) * articulationsDe(p, ampleurMoyenne(p, P)) + pT * articulationsDe(p, ampleurMoyenne(p, 99));
    const total = Math.max(2, Math.round((nP * p.trafic) / m.articulationsParBesoin));      // le trafic voulu porte sur les notions de la carte : un savoir fera naître ses besoins en plus
    m.transversales = D > 1 ? Math.max(1, Math.round(total * pT)) : 0;
    m.internes = Math.max(1, total - m.transversales);
    m.habituelles = m.internes + m.transversales;
    m.tour = Math.max(1, m.habituelles / (1 - p.nouveaute));
    if (m.savoir) m.savoir.seuil = p.apprentissage * m.tour;
    // les besoins de départ, d'âges variés, répartis entre tous les domaines : les naissances et les disparitions s'étalent dès le début
    let saut = Math.max(1, Math.round(DP * 0.618));
    const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
    while (pgcd(saut, DP) !== 1) saut++;
    if (m.profil) {                                                    // un spécialiste : ses besoins naissent là où son profil les porte
      for (let x = 0; x < m.internes; x++) { const k = domaineAuHasard(m); naitre(m, k, true, -r()); }
      for (let x = 0; x < m.transversales; x++) { const k = domaineAuHasard(m); naitre(m, k, false, -r()); }
    } else {
      for (let x = 0; x < m.internes; x++) naitre(m, (x * saut) % DP, true, -r());
      for (let x = 0; x < m.transversales; x++) naitre(m, (x * saut + (DP >> 1)) % DP, false, -r());
    }
    majDemande(m);
    return m;
  }
  /* Les zones d'un profil, et la chance de chaque domaine de voir naître un besoin.
     zone : 2 pour un domaine de la spécialité, 1 pour ses alentours (un lien de la carte le réunit à la spécialité), 0 ailleurs.
     Un besoin tient à la spécialité avec la chance `specialisation` : il naît alors dans un de ses domaines (`partSpecialite`
     des fois) ou dans ses alentours, où un domaine lié par un lien de base est pris deux fois plus qu'un domaine lié par un
     rapprochement. Sinon il naît n'importe où. Sans profil, ou à spécialisation nulle, `profil` est vide : les tirages sont
     ceux d'un généraliste. */
  function profilDe(m, profil, specialisation, partSpecialite) {
    const D = m.DP, zone = new Uint8Array(m.D);
    const sp = profil && Array.isArray(profil.specialite) ? [...new Set(profil.specialite)].filter((k) => Number.isInteger(k) && k >= 0 && k < D) : [];
    if (!sp.length) return { zone, profil: null };
    const autour = new Float64Array(D);
    let totA = 0;
    for (const k of sp) zone[k] = 2;
    if (m.savoir) zone[m.savoir.domaine] = 2;                          // ce que son métier lui apprend est de sa spécialité
    for (const k of sp) for (const x of m.apparentes[k]) if (zone[x.d] !== 2) { zone[x.d] = 1; autour[x.d] += x.w; totA += x.w; }
    const s = Math.max(0, Math.min(1, specialisation == null ? 0 : specialisation)), c = totA > 0 ? Math.max(0, Math.min(1, partSpecialite == null ? 0.55 : partSpecialite)) : 1;
    if (!(s > 0)) return { zone, profil: null };
    const cumul = new Float64Array(D);
    let tot = 0;
    for (let k = 0; k < D; k++) { tot += (1 - s) / D + s * ((zone[k] === 2 ? c / sp.length : 0) + (totA > 0 ? ((1 - c) * autour[k]) / totA : 0)); cumul[k] = tot; }
    return { zone, profil: { specialite: sp, specialisation: s, cumul } };
  }
  /* Un domaine pris au hasard : n'importe lequel pour un généraliste ; pour un spécialiste, selon son profil. */
  function domaineAuHasard(m) {
    const x = m.r();
    if (!m.profil) return Math.floor(x * m.DP);
    const c = m.profil.cumul, cible = x * c[m.DP - 1];
    let lo = 0, hi = m.DP - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (c[mid] > cible) hi = mid; else lo = mid + 1; }
    return lo;
  }
  /* La zone d'une pensée : la moins spécialisée de celles de ses domaines. Une pensée « de la spécialité » n'en sort pas. */
  function zoneDe(m, domaines) { let z = 2; for (const k of domaines) if (m.zone[k] < z) z = m.zone[k]; return z; }
  /* Une carte tirée au hasard, pour un monde dont on n'a pas écrit la carte : elle sert de témoin (les résultats tiennent-ils
     à la carte écrite à la main ?) et permet des mondes plus grands. Les domaines sont posés aux mêmes places que dans
     creerMonde ; chacun est lié à ses plus proches voisins (et parfois à un domaine quelconque), d'abord par des liens de
     base, puis par des rapprochements, jusqu'à atteindre le nombre moyen de liens voulu. Les deux notions d'un lien sont tirées parmi les plus centrales
     d'abord, dans les mêmes proportions que dans la carte écrite (quatre fois sur dix un des trois premiers rangs). */
  function carteAuHasard(D, P, graine, p) {
    const r = hasard((graine || 1) * 40503 + 7), or = Math.PI * (3 - Math.sqrt(5)), pts = [], relations = [], pris = new Set();
    for (let k = 0; k < D; k++) { const y = D > 1 ? 1 - (2 * (k + 0.5)) / D : 0, ray = Math.sqrt(1 - y * y), th = or * k; pts.push([Math.cos(th) * ray, y, Math.sin(th) * ray]); }
    const d2 = (a, b) => (pts[a][0] - pts[b][0]) ** 2 + (pts[a][1] - pts[b][1]) ** 2 + (pts[a][2] - pts[b][2]) ** 2;
    const rang = () => { let tot = 0; for (let x = 1; x <= P; x++) tot += 1 / (x + 3); let tir = r() * tot; for (let x = 1; x <= P; x++) { tir -= 1 / (x + 3); if (tir <= 0) return x; } return P; };
    const proches = [];
    for (let a = 0; a < D; a++) { const l = []; for (let b = 0; b < D; b++) if (b !== a) l.push(b); l.sort((x, y) => d2(a, x) - d2(a, y) || x - y); proches.push(l); }
    const loin = p && p.liensLointains != null ? p.liensLointains : 0.4;
    const lier = (a, b, base) => { const k = a < b ? a * D + b : b * D + a; if (a === b || pris.has(k)) return false; pris.add(k); relations.push([a, b, rang(), rang(), base ? 1 : 0]); return true; };
    // on fait le tour des domaines, en liant chacun à son plus proche voisin pas encore lié, jusqu'au nombre voulu
    const viser = (nb, base) => { for (let tourDe = 0, faits = 0; faits < nb && tourDe < 12; tourDe++) for (let a = 0; a < D && faits < nb; a++) { const b = r() < loin ? Math.floor(r() * D) : proches[a].find((x) => !pris.has(a < x ? a * D + x : x * D + a)); if (b != null && lier(a, b, base)) faits++; } };
    viser(Math.round(((p && p.liensBase) || 5) * D / 2), true);
    viser(Math.round(((p && p.liensRapprochement) || 3.5) * D / 2), false);
    return { D, parDomaine: P, auHasard: true, relations };
  }
  /* Une liaison directe entre deux notions du monde est-elle possible ? Dans un domaine, toujours : toutes ses notions partagent une unité.
     Entre deux domaines, seulement si les deux notions partagent une unité, ce qui n'arrive qu'entre domaines proches. */
  function possible(m, i, j) {
    if (!m.tenue[i] || !m.tenue[j]) return false;                     // une notion d'un savoir pas encore apprise n'existe pas pour celui qui pense
    if (m.dom[i] === m.dom[j]) return true;
    const a = i < j ? i : j, b = i < j ? j : i;
    return m.pontSet.has(a * m.n + b) || communes(m.unites[a], m.unites[b]) > 0;
  }
  /* Combien d'unités deux représentations ont-elles en commun ? (listes triées) */
  function communes(a, b) {
    let x = 0, y = 0, nb = 0;
    while (x < a.length && y < b.length) { if (a[x] === b[y]) { nb++; x++; y++; } else if (a[x] < b[y]) x++; else y++; }
    return nb;
  }
  /* Combien de notions une pensée réunit-elle ? Au moins p.ampleurMin, p.ampleur en moyenne, parfois bien davantage.
     (Si l'on demande une ampleur moyenne plus petite que le minimum, c'est elle qui sert de minimum : ampleur 2 donne des paires.) */
  function bornesAmpleur(p, max) {
    const min = Math.max(2, Math.min(Math.round(p.ampleurMin), Math.floor(p.ampleur))), lim = Math.max(min, Math.min(p.ampleurMax, max)), moy = Math.max(0, p.ampleur - min);
    return { min, lim, q: moy / (1 + moy) };
  }
  function ampleurAuHasard(m, max) {
    const b = bornesAmpleur(m.p, max);
    let k = b.min;
    while (k < b.lim && m.r() < b.q) k++;
    return k;
  }
  function ampleurMoyenne(p, max) {
    const b = bornesAmpleur(p, max);
    let k = b.min, pr = 1;
    for (let x = b.min; x < b.lim; x++) { pr *= b.q; k += pr; }
    return k;
  }
  /* Combien d'articulations pour une pensée de k notions ? k − 1 pour la tenir d'un seul tenant, plus celles du tissage. */
  const articulationsDe = (p, k) => k - 1 + Math.min(p.tissage, (k - 1) / 2) * Math.max(0, k - 2);
  /* La toile d'une pensée : quelles notions s'articulent avec quelles autres. D'abord de quoi la tenir d'un seul tenant :
     chaque notion s'articule avec une de celles qui la précèdent : la précédente, ou une autre, de son domaine si possible,
     choisie d'autant plus volontiers qu'elle est centrale. Puis des articulations en plus, entre notions qui n'étaient pas
     encore articulées, de nouveau vers les plus centrales. Une notion centrale tient ainsi à beaucoup d'autres : la pensée
     y revient. Renvoie des paires de notions. */
  function tisser(m, notions, charnieres) {
    const p = m.p, r = m.r, k = notions.length, liens = [], pris = new Set(), cen = m.att;
    // les charnières : quand la pensée passe d'un domaine à un domaine lié, la première notion du nouveau domaine
    // s'articule avec la notion d'en face que la carte lui donne
    const impose = new Map();
    if (charnieres) for (const c of charnieres) { const x = notions.indexOf(c[1]), y = notions.indexOf(c[0]); if (x > 0 && y >= 0 && y < x) impose.set(x, y); }
    const ajouter = (x, y) => { pris.add(y * k + x); liens.push([notions[y], notions[x]]); };       // y < x : de la plus ancienne vers la nouvelle
    const choisir = (cands) => {                                       // une notion parmi les candidates, selon sa centralité
      let tot = 0;
      for (let q = 0; q < cands.length; q++) tot += cen[notions[cands[q]]];
      let tir = r() * tot;
      for (let q = 0; q < cands.length; q++) { tir -= cen[notions[cands[q]]]; if (tir <= 0) return cands[q]; }
      return cands[cands.length - 1];
    };
    for (let x = 1; x < k; x++) {
      let y = x - 1;
      if (impose.has(x)) y = impose.get(x);
      else if (x > 1 && p.fil < 1 && r() >= p.fil) {
        const d = m.dom[notions[x]], memes = [], toutes = [];
        for (let z = 0; z < x; z++) { toutes.push(z); if (m.dom[notions[z]] === d) memes.push(z); }
        y = choisir(memes.length ? memes : toutes);
      }
      ajouter(x, y);
    }
    if (p.tissage > 0) for (let x = 2; x < k; x++) {
      let nb = Math.floor(p.tissage) + (r() < p.tissage - Math.floor(p.tissage) ? 1 : 0);
      while (nb > 0) {
        const libres = [];
        for (let z = 0; z < x; z++) if (!pris.has(z * k + x)) libres.push(z);
        if (!libres.length) break;
        ajouter(x, choisir(libres)); nb--;
      }
    }
    return liens;
  }
  /* `nb` notions distinctes du domaine k, tirées selon leur centralité : les notions centrales reviennent dans beaucoup de
     pensées, et viennent en tête de liste. */
  function notionsDans(m, k, nb, d_abord) {
    const P = m.P, base = k * P, l = [], pris = new Uint8Array(P);
    let tot = 0;
    for (let q = 0; q < P; q++) tot += m.cen[base + q];
    // les notions imposées (celles des charnières) viennent en tête, dans l'ordre donné
    if (d_abord) for (const i of d_abord) if (!pris[i - base]) { pris[i - base] = 1; tot -= m.cen[i]; l.push(i); }
    nb = Math.min(Math.max(nb, l.length), P);
    while (l.length < nb) {
      let tir = m.r() * tot, q = 0, dernier = -1;
      for (; q < P; q++) { if (pris[q]) continue; dernier = q; tir -= m.cen[base + q]; if (tir <= 0) break; }
      if (q >= P) q = dernier;                                          // arrondis : on prend la dernière notion libre
      pris[q] = 1; tot -= m.cen[base + q]; l.push(base + q);
    }
    return l;
  }
  /* À combien d'autres notions tient la notion la plus articulée d'une pensée ? */
  function degreMax(liens) {
    const deg = new Map();
    let mx = 0;
    for (const l of liens) for (const x of l) { const d = (deg.get(x) || 0) + 1; deg.set(x, d); if (d > mx) mx = d; }
    return mx;
  }
  /* Un autre domaine que ceux déjà pris. Pour un besoin habituel (`proche`) : le plus souvent un domaine apparenté à k,
     qu'un lien de la carte réunit à lui ; parfois un domaine à deux pas ; rarement n'importe lequel. Pour une pensée
     inédite : n'importe lequel. */
  function autreDomaine(m, k, pris, proche) {
    for (let essai = 0; essai < 40; essai++) {
      let kb = -1;
      if (proche) {
        const x = m.r();
        if (x < m.p.portee) {
          const l = m.apparentes[k];
          let tot = 0;
          for (const q of l) tot += q.w;
          let tir = m.r() * tot;
          for (const q of l) { tir -= q.w; if (tir <= 0) { kb = q.d; break; } }
        } else if (x < m.p.portee + m.p.lointain) { const l = m.deuxPas[k]; if (l.length) kb = l[Math.floor(m.r() * l.length)]; }
      }
      if (kb < 0) kb = domaineAuHasard(m);
      if (!pris.includes(kb)) return kb;
    }
    return -1;
  }
  /* Les notions d'une demande entre domaines : chaque domaine en fournit au moins une, les autres se répartissent
     au hasard. Elles sont rangées domaine par domaine : la pensée parcourt un domaine, puis passe au suivant.
     `charnieres` : des paires [notion du domaine d'avant, notion du domaine d'après] que la pensée doit contenir ; la
     seconde vient en tête de son domaine, pour que ce soit par elle que la pensée y entre. */
  function reunir(m, domaines, nb, charnieres) {
    const parts = domaines.map(() => 1);
    for (let x = domaines.length; x < nb; x++) parts[Math.floor(m.r() * domaines.length)]++;
    let l = [];
    for (let x = 0; x < domaines.length; x++) {
      const tete = [];
      if (charnieres) { for (const c of charnieres) if (m.dom[c[1]] === domaines[x]) tete.push(c[1]); for (const c of charnieres) if (m.dom[c[0]] === domaines[x]) tete.push(c[0]); }
      l = l.concat(notionsDans(m, domaines[x], parts[x], tete));
    }
    return l;
  }
  /* Les domaines d'une pensée entre domaines : celui de départ, un autre, et parfois un de plus, puis encore un.
     Renvoie aussi les charnières : quand le domaine ajouté est lié au précédent par un lien de la carte, la pensée prend,
     le plus souvent, les deux notions de ce lien. */
  function domainesDe(m, k, nb, proche) {
    const domaines = [k], charnieres = [];
    while (domaines.length < Math.min(m.p.domainesMax, nb)) {
      if (domaines.length >= 2 && m.r() >= m.p.domaineDePlus) break;
      const avant = domaines[domaines.length - 1], kb = autreDomaine(m, avant, domaines, proche);
      if (kb < 0) break;
      domaines.push(kb);
      const q = m.lienDe.get(avant < kb ? avant * m.D + kb : kb * m.D + avant);
      if (q && proche && m.r() < m.p.charniere) charnieres.push(m.dom[q.i] === avant ? [q.i, q.j] : [q.j, q.i]);
    }
    return { domaines, charnieres };
  }
  /* Une demande inédite : une pensée dont les notions viennent de domaines pris au hasard. Elle ne reviendra pas. */
  function demandeInedite(m) {
    const nb = ampleurAuHasard(m, 99), domaines = domainesDe(m, domaineAuHasard(m), nb, false).domaines, notions = reunir(m, domaines, nb);
    const liens = tisser(m, notions);
    return { notions, liens, dmax: degreMax(liens), nd: domaines.length, a: notions[0], b: notions[notions.length - 1], type: "inedite", id: 0, focal: false, zone: zoneDe(m, domaines) };
  }
  /* Une pensée nouvelle, tirée comme le monde tire ses besoins habituels, mais qui n'en devient pas un : une question. */
  function penseeNouvelle(m) {
    const interne = m.D < 2 || m.r() >= m.p.partTransversale, k = domaineAuHasard(m);
    let notions, domaines = [k], charnieres = [];
    if (interne) notions = notionsDans(m, k, ampleurAuHasard(m, m.P));
    else {
      const nb = ampleurAuHasard(m, 99), d = domainesDe(m, k, nb, true);
      domaines = d.domaines; charnieres = d.charnieres;
      notions = reunir(m, domaines, nb, charnieres);
    }
    const liens = tisser(m, notions, charnieres);
    return { notions, liens, domaines, zone: zoneDe(m, domaines) };
  }
  /* Des questions : `nb` pensées nouvelles, tirées d'une graine à part, pour ne rien changer à l'histoire du monde.
     `profil` : rien pour des questions quelconques, celles qu'on poserait à un généraliste ; { specialite } pour des
     questions de cette spécialité (toutes y naissent, ou dans ses alentours). Deux mondes bâtis sur la même carte et la
     même graine ont les mêmes notions : on peut poser les mêmes questions à un généraliste et à un spécialiste. */
  function questions(m, nb, graine, profil) {
    const r0 = m.r, p0 = m.profil, z0 = m.zone, zp = profilDe(m, profil || null, 1, m.p.partSpecialite), l = [];
    m.r = hasard((graine || 1) * 7919 + 13); m.profil = zp.profil; m.zone = zp.zone;
    for (let x = 0; x < nb; x++) l.push(penseeNouvelle(m));
    m.r = r0; m.profil = p0; m.zone = z0;
    return l;
  }
  /* Faire naître un besoin dans le domaine k. `age` (négatif, en fraction de vie) : le besoin a déjà vécu.
     Sinon il est d'abord annoncé par des indices, puis il apparaît. */
  function naitre(m, k, interne, age) {
    const p = m.p, r = m.r, P = m.P, T = m.tour;
    let notions, domaines = [k], charnieres = [];
    if (interne) notions = notionsDans(m, k, ampleurAuHasard(m, P));
    else {
      const nb = ampleurAuHasard(m, 99), d = domainesDe(m, k, nb, true);
      domaines = d.domaines; charnieres = d.charnieres;
      notions = reunir(m, domaines, nb, charnieres);
    }
    const vie = (interne ? p.vieInterne : p.vie) * T * (0.5 + r()), poids = 0.5 + r();
    const liens = tisser(m, notions, charnieres);
    const q = { id: m.prochainId++, notions, liens, charnieres, dmax: degreMax(liens), a: notions[0], b: notions[notions.length - 1], domaines, interne, domaine: k, zone: zoneDe(m, domaines), poids, vie, naissance: 0, fin: 0, annonce: 0, relance: false };
    if (age != null) { q.naissance = m.t + age * vie; q.annonce = q.naissance; }
    else { q.annonce = m.t; q.naissance = m.t + (interne ? 0 : p.annonce * T); m.naissances++; }
    q.fin = q.naissance + vie;
    m.taches.push(q);
    return q;
  }
  /* Un besoin né d'une notion apprise : une pensée du métier, que seul celui qui a cette notion peut avoir. Elle réunit la
     notion, ses deux appuis, puis d'autres notions : celles de la spécialité, ou celles du savoir déjà apprises (qui pèsent
     selon ce qui en est appris). La notion apprise s'y articule avec ses deux appuis ; le reste se tisse comme dans toute
     pensée. À sa naissance la notion vient d'être apprise : le besoin apparaît aussitôt, et monte peu à peu. Son successeur,
     lui, s'annonce par des indices, comme tout besoin entre domaines. */
  function naitreSavoir(m, z, annonce) {
    const p = m.p, r = m.r, T = m.tour, S = m.savoir, P = m.P;
    const nb = ampleurAuHasard(m, 99), ap = S.appuis[z - S.base], notions = [z].concat(ap), pris = new Set(notions), autres = [];
    for (let vides = 0; notions.length + autres.length < nb && vides < 8; ) {
      let tir = r() * (S.attaches.length + S.apprises / P), k = S.domaine;
      for (const d of S.attaches) { tir -= 1; if (tir <= 0) { k = d; break; } }
      const base = k * P;
      let tot = 0;
      for (let q = 0; q < P; q++) if (m.tenue[base + q] && !pris.has(base + q)) tot += m.cen[base + q];
      if (!(tot > 0)) { vides++; continue; }
      let t2 = r() * tot, choisi = -1;
      for (let q = 0; q < P; q++) { const i = base + q; if (!m.tenue[i] || pris.has(i)) continue; choisi = i; t2 -= m.cen[i]; if (t2 <= 0) break; }
      pris.add(choisi); autres.push(choisi);
    }
    autres.sort((a, b) => m.dom[a] - m.dom[b]);                       // domaine par domaine, comme dans toute pensée
    for (const i of autres) notions.push(i);
    const charnieres = ap.map((a) => [z, a]), liens = tisser(m, notions, charnieres), domaines = [...new Set(notions.map((i) => m.dom[i]))];
    const vie = p.vie * T * (0.5 + r()), poids = 0.5 + r();
    const q = { id: m.prochainId++, notions, liens, charnieres, dmax: degreMax(liens), a: notions[0], b: notions[notions.length - 1], domaines, interne: false, domaine: S.domaine, savoir: z, zone: zoneDe(m, domaines), poids, vie, naissance: m.t, fin: 0, annonce: m.t, relance: false };
    if (annonce) q.naissance = m.t + p.annonce * T;
    q.fin = q.naissance + vie;
    m.naissances++;
    m.taches.push(q);
    return q;
  }
  /* La pratique. Chaque pensée demandée compte pour la part de ses notions qui tient à la spécialité (ses domaines, et ce
     qui est déjà appris du métier). Quand il s'en est accumulé assez, la notion suivante du savoir est apprise : le monde
     l'annonce (ev.apprises) et fait naître les besoins qui vont avec. Rien ici ne dépend du système : deux systèmes placés
     devant le même monde apprennent les mêmes notions, aux mêmes moments. */
  function pratiquer(m, ev) {
    const S = m.savoir, L = ev.tache.notions;
    let nb = 0;
    for (let x = 0; x < L.length; x++) if (m.zone[m.dom[L[x]]] === 2) nb++;
    S.pratique += nb / L.length;
    while (S.apprises < S.total && S.pratique >= S.seuil * (S.apprises + 1)) {
      const z = S.base + S.apprises++;
      m.tenue[z] = 1; S.dates.push(m.t);
      (ev.apprises || (ev.apprises = [])).push(z);
      for (let x = 0; x < Math.round(m.p.besoinsParNotion); x++) naitreSavoir(m, z, false);
      m.cumulT = -1;                                                  // la demande vient de changer
    }
  }
  /* Le poids d'un besoin à l'instant t : il monte pendant le premier dixième de sa vie, décline pendant le dernier. */
  function poidsDe(q, t) {
    if (t < q.naissance || t >= q.fin) return 0;
    const bord = q.vie * 0.1;
    return q.poids * Math.min(1, (t - q.naissance) / bord, (q.fin - t) / bord);
  }
  function tirerDans(liste, cumul, x) {
    let lo = 0, hi = cumul.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cumul[mid] >= x) hi = mid; else lo = mid + 1; }
    return liste[lo];
  }
  function majDemande(m) {
    const t = m.t;
    // successions : un besoin en fin de vie fait annoncer son remplaçant, pour qu'il naisse quand l'autre s'éteint
    for (const q of m.taches) if (!q.relance && t >= q.fin - (q.interne ? 0 : m.p.annonce * m.tour)) { q.relance = true; if (q.savoir != null) naitreSavoir(m, q.savoir, true); else naitre(m, q.domaine, q.interne, null); }
    for (let x = m.taches.length - 1; x >= 0; x--) if (t >= m.taches[x].fin) { m.taches.splice(x, 1); m.morts++; }
    m.actives = []; m.attente = []; m.cumul = [];
    let s = 0;
    for (const q of m.taches) {
      if (t < q.naissance) { m.attente.push(q); continue; }
      const w = poidsDe(q, t);
      if (w > 0) { s += w; m.actives.push(q); m.cumul.push(s); }
    }
    m.foyerListe = []; m.cumulFoyer = [];
    let sf = 0;
    for (const q of m.actives) if (q.domaines.includes(m.foyer)) { sf += poidsDe(q, t); m.foyerListe.push(q); m.cumulFoyer.push(sf); }
    m.cumulT = t;
  }
  /* Un pas du monde : une demande, parfois un indice. Le tirage ne dépend d'aucun système :
     deux systèmes peuvent vivre la même histoire. */
  function evenement(m) {
    const p = m.p, r = m.r, T = m.tour, ev = { t: m.t, tache: null, indice: null, foyer: m.foyer };
    if (r() < 1 / Math.max(1, p.dureeFocus * T)) { m.foyer = domaineAuHasard(m); m.cumulT = -1; }       // le foyer d'un spécialiste se pose le plus souvent dans sa spécialité
    if (m.cumulT < 0 || m.t - m.cumulT >= Math.max(1, T / 16)) majDemande(m);
    ev.foyer = m.foyer;
    // les indices : chaque besoin à naître en émet quelques-uns, vrais ou faux
    if (m.attente.length) {
      const taux = (m.attente.length * p.indices) / (p.annonce * T);
      if (r() < taux) {
        const q = m.attente[Math.floor(r() * m.attente.length)], vrai = r() < p.fiabilite;
        if (vrai) {                                                   // l'indice montre une articulation de la pensée à venir, entre deux domaines si elle en a
          const sauts = q.liens.filter((l) => m.dom[l[0]] !== m.dom[l[1]]), l = sauts.length ? sauts[Math.floor(r() * sauts.length)] : q.liens[0];
          ev.indice = { a: l[0], b: l[1], vrai: true };
        } else { const x = paireAuHasard(m); ev.indice = { a: x[0], b: x[1], vrai: false }; }
      }
    }
    const x = r();
    if (x < p.nouveaute) ev.tache = demandeInedite(m);
    else {
      const focal = x < p.nouveaute + p.focus && m.foyerListe.length > 0;
      const liste = focal ? m.foyerListe : m.actives, cumul = focal ? m.cumulFoyer : m.cumul;
      if (!liste.length) ev.tache = demandeInedite(m);
      else {
        const q = tirerDans(liste, cumul, r() * cumul[cumul.length - 1]);
        ev.tache = { notions: q.notions, liens: q.liens, dmax: q.dmax, nd: q.domaines.length, a: q.a, b: q.b, type: q.interne ? "interne" : m.t - q.naissance < DEFAUTS.regles.jeune * T ? "recente" : "transversale", id: q.id, focal, zone: q.zone, savoir: q.savoir == null ? -1 : q.savoir };
      }
    }
    if (m.savoir) pratiquer(m, ev);                                   // ce que cette pensée apprend du métier
    m.t++;
    return ev;
  }
  function paireAuHasard(m) {
    for (;;) { const a = Math.floor(m.r() * m.nP), b = Math.floor(m.r() * m.nP); if (m.dom[a] !== m.dom[b]) return a < b ? [a, b] : [b, a]; }
  }

  /* ==========================================================================
     LE SYSTÈME
     Les liaisons connues sont rangées dans des tableaux, une case par liaison.
     ========================================================================== */
  function nouvellesStats() {
    return { etapes: 0, effortTaches: 0, effortTatonnement: 0, effortExploration: 0, effortDivagation: 0, effortChantier: 0, effortEvaluation: 0, effortLargeur: 0, effortForfait: 0,
      largeur: 0, routes: 0, visee: 0,
      trajets: 0, notionsReunies: 0,               // articulations faites (une pensée de k notions en demande au moins k − 1), notions réunies
      domainesReunis: 0, voiesParcourues: 0, passages: 0, ideesTraversees: 0, traveesNaissance: 0,   // la complexité des pensées : domaines touchés, voies empruntées, notions de passage (hors de la pensée), idées traversées ; travées ouvertes en plus des deux premières à la naissance d'une idée
      surprises: 0,                                // articulations nouvelles, ou qui ont coûté tout autre chose que la dernière fois
      artInternes: [0, 0], artCroisees: [0, 0],    // effort et nombre des articulations dans un domaine, et entre deux domaines
      bouts: new Float64Array(65), degresMax: 0, artRang1: 0,   // la centralité : bouts d'articulation selon le rang de la notion ; à combien d'autres tient la notion la plus articulée de chaque pensée (cumul)
      ebullition: 0, ebMax: 0, ebHors: 0, temper: 0,                                                 // R11 : la jauge (cumul par pas), son plus haut niveau après les premiers tours, les pas passés loin du niveau visé, la pondération appliquée (cumul)
      eb: { agitation: 0, naissances: 0, trouvailles: 0, chantiers: 0, etonnement: 0 }, ebBrut: { agitation: 0, naissances: 0, trouvailles: 0, chantiers: 0, etonnement: 0 },   // chaque signe : sa note de 0 à 1, et sa valeur brute (cumuls par pas)
      parType: { interne: [0, 0], transversale: [0, 0], inedite: [0, 0], recente: [0, 0], propre: [0, 0] }, focal: [0, 0],
      parZone: [[0, 0, 0], [0, 0, 0], [0, 0, 0]],  // qui pense : par zone (0 ailleurs, 1 alentours, 2 spécialité), l'effort des pensées, leurs articulations, leur nombre
      essais: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0 }, trouvees: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0 },
      chantiersPar: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0, reserve: 0 },
      creations: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0 }, gardees: { tatonnement: 0, exploration: 0, divagation: 0, indice: 0 },   // notions créées, et parmi elles celles qui ont reçu des voies
      effaces: 0, idees: 0, ideesReliees: 0, parIdee: 0, effortCreation: 0, ponts: 0, articulations: 0,   // idées oubliées · idées en mémoire et idées reliées (cumul par pas) · demandes passées par une idée
      marches: 0, oublis: 0, reexamens: 0, chantiers: 0, chantiersTermines: 0, fermetures: 0, elaguees: 0, improvisations: 0, projections: 0,
      calibrations: 0, renoncements: 0, dose: 0, effortCarrefours: 0, satures: 0, pleins: 0,
      apprises: 0, effortApprentissage: 0, parSavoir: [0, 0, 0],   // ce qu'un métier apprend : notions apprises, effort pour les relier à leurs appuis ; l'effort, les articulations et le nombre des pensées nées d'une notion apprise
      domainesNes: 0, domainesDissous: 0, domaines: 0,
      parPropre: [0, 0, 0], propresNes: 0, propresMorts: 0, propres: 0 };   // les besoins nés dans ces domaines : l'effort, les articulations et le nombre des pensées qui en viennent ; besoins nés, éteints, et en vie (cumul par pas)           // les domaines nés des créations : formés, défaits, et présents (cumul par pas)   // … · effort dû à la charge des carrefours · notions chargées au-delà de leur capacité, et notions qui ne peuvent plus élargir leurs voies (cumuls par pas)              // vérifications de projections · paires de domaines où il a cessé de chercher · dose (cumul par pas)
  }
  function creerSysteme(monde, options, regles, graine) {
    const o = Object.assign({}, DEFAUTS.systeme, options || {}), g = Object.assign({}, DEFAUTS.regles, regles || {}), n = monde.n, T = monde.tour;
    const cap = 4096, N = n + Math.max(16, Math.round(n * g.partCreation));     // N : les notions du monde, plus la place pour celles que le système créera
    const s = { monde, o, g, n, N, T, t: 0, r: hasard((graine || monde.graine) * 7919 + 13),
      crees: [], cree: new Map(), places: [], nbNoeuds: n,    // les notions créées : leur liste, leur fiche, les places libérées
      pontDe: new Map(), reliees: [], selIdee: 0,             // (i, j) → l'idée née de ce rapprochement · les idées qui ont une voie
      noms: new Map(),                                        // (notion qui donne son nom, domaine d'en face) → l'idée qui porte ce nom
      groupes: new Map(), nbDomaines: 0, uniteLibre: monde.D * monde.uD, aPeser: [],   // les notions créées et gardées, par paire de domaines d'origine ; à deux, elles forment un domaine nouveau, qui a son unité · les liaisons à juger entre elles
      propres: [], rp: hasard((graine || monde.graine) * 2221 + 17), idPropre: 0,   // les besoins nés des domaines que le système a formés : lui seul les a ; leur hasard, à part de tout le reste ; leur numéro (négatif)
      appris: new Uint8Array(monde.savoir ? monde.P : 0), apprises: 0,    // ce que le système a appris du métier
      visee: o.plafond * (monde.savoir ? monde.nP : n), margeV: -1,                       // largeur totale visée (règles autres que « juste »), et ce que rapporte la dernière unité de largeur, lissé
      confirmees: new Map(),                                  // les demandes vues au moins deux fois : celles sur lesquelles on compte
      version: 0,                                             // augmente à chaque chantier ouvert : date les coûts projetés gardés en mémoire
      // ---- couche 3 : l'état des régulateurs ----
      dose: 1, effC: -1, effL: -1,                            // dosage : multiplicateur de la part libre ; effort d'un trajet, moyenne récente et moyenne longue
      mult: { tatonnement: 1, exploration: 1, divagation: 1, creation: 1 },   // méta-apprentissage : la part que chaque forme a méritée
      accV: { tatonnement: 0, exploration: 0, divagation: 0, creation: 0 }, accE: { tatonnement: 0, exploration: 0, divagation: 0, creation: 0 },   // valeur ouverte et effort dépensé, par forme, sur les derniers tours
      vuE: { tatonnement: 0, exploration: 0, divagation: 0, creation: 0 }, nvV: { tatonnement: 0, exploration: 0, divagation: 0, creation: 0 },    // dernier relevé de l'effort de chaque forme
      calib: 1,                                               // métacognition : ce que les voies construites ont donné, rapporté à ce que la projection attendait
      vains: new Map(),                                       // métacognition : essais manqués, par paire de domaines
      cur: new Float64Array(monde.D), curT: new Float64Array(monde.D),         // curiosité pour chaque domaine, et date de sa mise à jour
      // ---- R11 : la jauge d'ébullition ----
      ebullition: 0, temp: 1,                                 // la jauge, de 0 à 100 ; la pondération : ce par quoi elle multiplie la part libre
      ebL: { libre: 0, total: 0, naissances: 0, trouvailles: 0, chantiers: 0, surprises: 0, articulations: 0 },   // ce qu'elle lit à chaque pas, lissé sur quelques tours
      ebV: { libre: 0, total: 0, naissances: 0, trouvailles: 0, chantiers: 0 },                                  // dernier relevé des compteurs
      ebS: { agitation: 0, naissances: 0, trouvailles: 0, chantiers: 0, etonnement: 0 },                         // les cinq signes, notés de 0 à 1
      ebX: { agitation: 0, naissances: 0, trouvailles: 0, chantiers: 0, etonnement: 0 },                         // leur valeur brute
      _vu: new Int32Array(N), _genV: 0,                       // pour compter les notions distinctes qu'une pensée traverse
      // durées et rythmes, convertis en pas
      tauU: g.tauUsage * T, tauL: g.tauLong * T, tauV: g.tauValeur * T, tauC: g.tauCroyance * T, tauS: g.tauSol * T, tauQ: g.tauCuriosite * T, tauH: g.tauCharge * T,
      m: 0, cap,                                   // nombre de liaisons connues, capacité des tableaux
      index: new Map(),                            // (i, j) → case
      la: new Int32Array(cap), lb: new Int32Array(cap),
      w: new Float64Array(cap),                    // largeur durable de chaque voie
      cout: new Float64Array(cap),                 // coût d'une traversée
      coutP: new Float64Array(cap),                // le même, chantiers en cours comptés comme terminés
      u: new Float64Array(cap), uLong: new Float64Array(cap), uT: new Float64Array(cap),   // usage récent, usage long, date de mise à jour
      valeur: new Float64Array(cap), vT: new Float64Array(cap),                            // protection d'une voie tout juste construite
      cible: new Float64Array(cap), reste: new Float64Array(cap),                          // chantier : largeur visée, largeur restant à construire
      depuis: new Float64Array(cap).fill(-1e12),   // pas où la voie est apparue sur la carte
      evalT: new Float64Array(cap).fill(-1e12),    // dernière projection
      origine: new Uint8Array(cap),                // 0 réseau de départ · 2 trouvée · 3 construite par chantier · 4 apprise avec une notion du métier
      depart: new Uint8Array(cap),
      sol: new Float64Array(cap), solT: new Float64Array(cap),   // R3 : solidité d'une voie (0 à 1), et date de sa mise à jour
      prevu: new Float64Array(cap),                              // métacognition : ce que la projection attendait d'une voie construite, par pas
      interne: new Uint8Array(cap),
      adj: Array.from({ length: N }, () => []),    // pour chaque notion, les liaisons connues qui en partent
      so: new Float64Array(N),                     // par notion : les articulations récentes dont elle est un bout (combien de fois les pensées y reviennent)
      ch: new Float64Array(N), cn: new Float64Array(N), lw: new Float64Array(N), chT: 0,   // par notion : passages récents, effort ajouté à chaque passage, largeur totale de ses voies ; date du dernier relevé
      impossibles: new Set(),                      // liaisons essayées, impossibles
      routes: [], rang: new Int32Array(cap).fill(-1),   // les liaisons qui ont une voie
      chantiers: [],                               // les liaisons en chantier
      largeurTotale: 0,
      croyance: new Map(), indices: new Map(), aVerifier: [], pChapeau: 0.5, pPoids: 2,
      actifs: [], curseurRevue: 0,
      stats: nouvellesStats(), journal: [], dernier: null,
      _dist: new Float64Array(N), _di: new Float64Array(N), _dj: new Float64Array(N), _marque: new Int32Array(N), _fait: new Int32Array(N), _gen: 0, _pred: new Int32Array(N), _predL: new Int32Array(N), _tas: [], _tasD: [] };
    const P = monde.P;
    for (let k = 0; k < monde.DP; k++) {                               // les domaines de la carte ; un savoir se construit en l'apprenant
      const base = k * P;
      for (let x = 0; x < P; x++) for (let y = x + 1; y < P; y++) lien(s, base + x, base + y);      // dans un domaine, toutes les liaisons sont connues
      // au départ : une étoile autour du moyeu du domaine, et un anneau entre les autres notions
      for (const q of monde.routesDepart[k]) { const e = lien(s, q[0], q[1]); s.depart[e] = 1; regler(s, e, 1.5); }
    }
    for (const q of monde.ponts) { const e = lien(s, q[0], q[1]); s.depart[e] = q[2] ? 2 : 1; regler(s, e, 2); }      // 2 : la route d'un lien de base
    if (monde.savoir) for (let x = 0; x < monde.savoir.apprises; x++) apprendre(s, monde.savoir.base + x, true);   // un système placé devant un monde qui a déjà appris tient ces notions d'emblée
    return s;
  }
  function agrandir(s) {
    const cap = s.cap * 2, copie = (a, C, rempli) => { const b = new C(cap); if (rempli != null) b.fill(rempli); b.set(a); return b; };
    for (const k of ["la", "lb", "rang"]) s[k] = copie(s[k], Int32Array, k === "rang" ? -1 : null);
    for (const k of ["w", "cout", "coutP", "u", "uLong", "uT", "valeur", "vT", "cible", "reste", "sol", "solT", "prevu"]) s[k] = copie(s[k], Float64Array);
    for (const k of ["depuis", "evalT"]) s[k] = copie(s[k], Float64Array, -1e12);
    for (const k of ["origine", "depart", "interne"]) s[k] = copie(s[k], Uint8Array);
    s.cap = cap;
  }
  /* La case d'une liaison connue ; elle est créée au besoin, sans voie. */
  function lien(s, i, j) {
    const a = i < j ? i : j, b = i < j ? j : i, k = a * s.N + b;
    let e = s.index.get(k);
    if (e !== undefined) return e;
    if (s.m >= s.cap) agrandir(s);
    e = s.m++;
    s.index.set(k, e);
    s.la[e] = a; s.lb[e] = b; s.interne[e] = b < s.n && s.monde.dom[a] === s.monde.dom[b] ? 1 : 0;      // une notion créée n'appartient à aucun domaine
    s.cout[e] = s.coutP[e] = 1 / s.g.vImpro;
    s.adj[a].push(e); s.adj[b].push(e);
    return e;
  }
  const connue = (s, i, j) => s.index.get(i < j ? i * s.N + j : j * s.N + i);
  /* Le domaine d'une notion ; une notion créée est seule dans le sien. Et sa place dans l'espace. */
  const domDe = (s, i) => (i < s.n ? s.monde.dom[i] : -1 - i);
  const posDe = (s, i) => (i < s.n ? s.monde.pos[i] : s.cree.get(i).pos);
  /* Oublier une liaison : elle sort de la mémoire, il faudra la retrouver. */
  function oublier(s, e, silence) {
    const a = s.la[e], b = s.lb[e], dernier = s.m - 1, retirer = (l, x) => { const p = l.indexOf(x); if (p >= 0) { l[p] = l[l.length - 1]; l.pop(); } };
    regler(s, e, 0);
    retirer(s.adj[a], e); retirer(s.adj[b], e);
    s.index.delete(a * s.N + b);
    if (e !== dernier) {                                            // la dernière case prend la place libérée
      const a2 = s.la[dernier], b2 = s.lb[dernier];
      for (const k of ["la", "lb", "w", "cout", "coutP", "u", "uLong", "uT", "valeur", "vT", "cible", "reste", "depuis", "evalT", "origine", "depart", "interne", "sol", "solT", "prevu"]) s[k][e] = s[k][dernier];
      s.index.set(a2 * s.N + b2, e);
      const r2 = s.rang[dernier]; s.rang[e] = r2; if (r2 >= 0) s.routes[r2] = e;
      const remplacer = (l) => { const p = l.indexOf(dernier); if (p >= 0) l[p] = e; };
      remplacer(s.adj[a2]); remplacer(s.adj[b2]); remplacer(s.chantiers);
    }
    s.rang[dernier] = -1; s.w[dernier] = 0; s.u[dernier] = 0; s.uLong[dernier] = 0; s.valeur[dernier] = 0; s.cible[dernier] = 0; s.reste[dernier] = 0;
    s.depuis[dernier] = -1e12; s.evalT[dernier] = -1e12; s.origine[dernier] = 0; s.depart[dernier] = 0; s.sol[dernier] = 0; s.solT[dernier] = 0; s.prevu[dernier] = 0;
    s.m--;
    if (!silence) s.stats.oublis++;
  }
  /* Fixer la largeur d'une voie, et tenir à jour son coût, la liste des voies et la largeur totale.
     Sous le seuil d'oubli, la voie quitte la carte, sauf si elle est en chantier (`brut`). */
  function regler(s, e, w, brut) {
    const g = s.g, avant = s.w[e];
    if (w < g.seuilOubli && !brut) w = 0;
    if (s.o.baseOuverte && s.depart[e] === 2 && w < 1) w = 1;          // un lien de base reste au moins un sentier
    s.largeurTotale += w - avant; s.lw[s.la[e]] += w - avant; s.lw[s.lb[e]] += w - avant;
    s.w[e] = w;
    if (w > 0 && avant <= 0) { s.rang[e] = s.routes.length; s.routes.push(e); s.depuis[e] = s.t; }
    else if (w <= 0 && avant > 0) { const p = s.rang[e], f = s.routes.pop(); if (f !== e) { s.routes[p] = f; s.rang[f] = p; } s.rang[e] = -1; }
    s.cout[e] = 1 / vitesse(w, g);
    s.coutP[e] = s.cible[e] > w ? 1 / vitesse(s.cible[e], g) : s.cout[e];
  }
  /* L'usage s'estompe avec le temps. On ne le recalcule que quand on le lit. */
  function usage(s, e) {
    const dt = s.t - s.uT[e];
    if (dt > 0) { s.u[e] *= Math.exp(-dt / s.tauU); s.uLong[e] *= Math.exp(-dt / s.tauL); s.uT[e] = s.t; }
    return s.u[e];
  }
  function protection(s, e) {
    const dt = s.t - s.vT[e];
    if (dt > 0) { s.valeur[e] *= Math.exp(-dt / s.tauV); s.vT[e] = s.t; }
    return s.valeur[e];
  }
  const trafic = (s, e) => { usage(s, e); return Math.max(s.u[e] / s.tauU, s.uLong[e] / s.tauL); };
  /* R3 — la solidité d'une voie : elle monte à chaque passage, et retombe lentement quand la voie ne sert plus. */
  function solidite(s, e) {
    const dt = s.t - s.solT[e];
    if (dt > 0) { s.sol[e] *= Math.exp(-dt / s.tauS); s.solT[e] = s.t; }
    return s.sol[e];
  }
  /* Couche 3 — la curiosité pour un domaine : elle s'éveille quand du nouveau ou de l'inattendu y apparaît, et retombe d'elle-même. */
  function curiosite(s, d) {
    const dt = s.t - s.curT[d];
    if (dt > 0) { s.cur[d] *= Math.exp(-dt / s.tauQ); s.curT[d] = s.t; }
    return s.cur[d];
  }
  function eveiller(s, i, x) { if (i >= s.n || !s.o.curiosite) return; const d = s.monde.dom[i]; curiosite(s, d); s.cur[d] += x; }

  /* R1 — le chemin le moins coûteux de a vers b parmi les liaisons connues (une liaison sans voie s'improvise).
     `sans` : une liaison à ignorer. `eviter` : une notion à ne pas traverser. `projete` : les chantiers en cours comptent comme terminés.
     Sans cible (b < 0), calcule les distances de a vers toutes les notions, dans `sortie`. */
  function pousser(tas, tasD, x, d) {                                 // un tas : la notion la plus proche d'abord, à égalité la plus petite
    let i = tas.length; tas.push(x); tasD.push(d);
    while (i > 0) { const p = (i - 1) >> 1; if (tasD[p] < d || (tasD[p] === d && tas[p] < x)) break; tas[i] = tas[p]; tasD[i] = tasD[p]; i = p; }
    tas[i] = x; tasD[i] = d;
  }
  function tirer(tas, tasD) {
    const x = tas[0], fin = tas.pop(), fd = tasD.pop(), L = tas.length;
    if (L) {
      let i = 0;
      for (;;) {
        let c = 2 * i + 1; if (c >= L) break;
        if (c + 1 < L && (tasD[c + 1] < tasD[c] || (tasD[c + 1] === tasD[c] && tas[c + 1] < tas[c]))) c++;
        if (fd < tasD[c] || (fd === tasD[c] && fin < tas[c])) break;
        tas[i] = tas[c]; tasD[i] = tasD[c]; i = c;
      }
      tas[i] = fin; tasD[i] = fd;
    }
    return x;
  }
  function chemin(s, a, b, sans, projete, sortie, eviter) {
    const dist = sortie || s._dist, marque = s._marque, pred = s._pred, predL = s._predL, tas = s._tas, tasD = s._tasD, C = projete ? s.coutP : s.cout, cn = s.cn;
    if (eviter === undefined) eviter = -1;
    const gen = ++s._gen;
    if (sortie) sortie.fill(Infinity);
    tas.length = 0; tasD.length = 0;
    dist[a] = 0; marque[a] = gen; pred[a] = -1; predL[a] = -1;
    pousser(tas, tasD, a, 0);
    const fait = s._fait;
    while (tas.length) {
      const d0 = tasD[0], x = tirer(tas, tasD);
      if (fait[x] === gen) continue;
      fait[x] = gen;
      if (x === b) break;
      const l = s.adj[x];
      for (let q = 0; q < l.length; q++) {
        const e = l[q];
        if (e === sans) continue;
        const y = s.la[e] === x ? s.lb[e] : s.la[e];
        if (fait[y] === gen || y === eviter) continue;
        const d = d0 + C[e] + cn[y];                                    // la voie, plus la traversée de la notion où elle mène
        if (b >= 0 && marque[b] === gen && d >= dist[b]) continue;     // ne ferait pas mieux que ce qu'on a déjà trouvé pour la cible
        if (marque[y] !== gen || d < dist[y]) { dist[y] = d; marque[y] = gen; pred[y] = x; predL[y] = e; pousser(tas, tasD, y, d); }
      }
    }
    if (b < 0) return null;
    if (marque[b] !== gen || fait[b] !== gen) return { cout: Infinity, noeuds: [b], liens: [] };
    const noeuds = [], liens = [];
    for (let x = b; x !== -1; x = pred[x]) { noeuds.push(x); if (predL[x] >= 0) liens.push(predL[x]); }
    noeuds.reverse(); liens.reverse();
    return { cout: dist[b] - cn[b], noeuds, liens };                    // on ne traverse pas la notion d'arrivée : on s'y arrête
  }

  /* Ce qu'une voie rapporte, par pas, pour sa dernière unité de largeur : son trafic récent
     multiplié par l'effort que cette unité fait gagner à chaque passage. */
  function rapporte(s, e) {
    const g = s.g, w = s.w[e], v = vitesse(w, g), dv = g.vPente * g.vExp * Math.pow(w, g.vExp - 1);
    return ((usage(s, e) / s.tauU) * dv) / (v * v);
  }
  const prixPas = (s) => s.o.prixLargeur / s.T, forfaitPas = (s) => s.o.forfait / s.T;
  const payant = (s) => s.o.prixLargeur > 0 || s.o.forfait > 0;
  const auJustePrix = (s) => s.o.entretien === "juste";
  function recompter(s) { let tot = 0; for (const e of s.routes) tot += s.w[e]; s.largeurTotale = tot; }   // la somme est refaite à neuf, pour ne pas accumuler d'arrondis

  /* R4 — la largeur au juste prix : chaque voie est jugée seule. Si sa dernière unité de largeur
     rapporte moins qu'elle ne coûte, elle rétrécit. Une voie tout juste construite est épargnée. */
  function ajuster(s, pas) {
    const g = s.g, c = prixPas(s), taux = (g.rythmeJuste / s.T) * pas;
    for (let x = s.routes.length - 1; x >= 0; x--) {
      const e = s.routes[x];
      if (s.reste[e] > 0) continue;
      const couvert = Math.max(rapporte(s, e) / c, Math.min(1, protection(s, e)));
      if (couvert < 1) regler(s, e, s.w[e] * (1 - Math.min(0.5, taux * (s.o.consolidation ? 1 - g.freinSol * solidite(s, e) : 1) * (1 - couvert))));   // R3 : une voie solide s'érode moins vite
    }
    recompter(s);
  }

  /* R4 — la limite : la largeur totale que le système s'autorise. C'est le plafond. Avec une règle autre que
     « au juste prix », un système économe vise moins, tant que sa dernière unité de largeur rapporte moins qu'elle ne coûte. */
  /* Les notions du monde que le système tient : toutes, sauf celles d'un savoir qu'il n'a pas encore apprises. */
  const tenues = (s) => (s.monde.savoir ? s.monde.nP + s.apprises : s.n);
  const plafondDe = (s) => s.o.plafond * tenues(s);
  const limite = (s) => (s.o.econome && s.o.prixLargeur > 0 && !auJustePrix(s) ? Math.min(plafondDe(s), s.visee) : plafondDe(s));
  /* Ce qu'une voie pèse aux yeux des règles qui regardent l'usage : ses passages par tour, et sa protection si elle est neuve. */
  const utilite = (s, e) => (usage(s, e) / s.tauU) * s.T + s.g.beta * protection(s, e) + (s.o.consolidation ? 2 * s.g.beta * solidite(s, e) : 0);
  /* Ramener des voies sous une limite, selon la règle. `largeurs` et `utilites` vont de pair ; renvoie les nouvelles
     largeurs. Chaque appel résorbe une part du dépassement (g.tauxEntretien) ; l'élagage, lui, supprime d'un coup.
     Sert au moteur comme à la figure de la page. */
  function ceder(regle, largeurs, utilites, lim, g) {
    const nb = largeurs.length, w = Float64Array.from(largeurs);
    let total = 0;
    for (let x = 0; x < nb; x++) total += w[x];
    if (total <= lim) return w;
    const exces = total - lim;
    if (regle === "egal") {
      // la même largeur pour toutes : les plus larges sont rabotées vers un niveau commun
      const l = Array.from(w).filter((v) => v > 0).sort((a, b) => a - b);
      let reste = lim, niveau = 0;
      for (let x = 0; x < l.length; x++) { const part = reste / (l.length - x); if (l[x] <= part) { reste -= l[x]; niveau = l[x]; } else { niveau = part; break; } }
      for (let x = 0; x < nb; x++) if (w[x] > niveau) w[x] -= g.tauxEntretien * (w[x] - niveau);
    } else if (regle === "elagage") {
      // élagage dur : des voies entières sont supprimées, les moins utiles d'abord
      const ordre = [];
      for (let x = 0; x < nb; x++) if (w[x] > 0) ordre.push(x);
      ordre.sort((a, b) => utilites[a] - utilites[b] || w[a] - w[b] || a - b);
      for (const x of ordre) { if (total <= lim) break; total -= w[x]; w[x] = 0; }
    } else if (regle === "selectif") {
      // priorité à l'usage : chaque voie cède en proportion de sa largeur, mais d'autant moins qu'elle sert
      let somme = 0;
      for (let x = 0; x < nb; x++) if (w[x] > 0) somme += w[x] / (1 + g.selectivite * utilites[x]);
      const a = (g.tauxEntretien * exces) / somme;
      for (let x = 0; x < nb; x++) if (w[x] > 0) w[x] -= (a * w[x]) / (1 + g.selectivite * utilites[x]);
    } else {
      // proportionnel (et « au juste prix » quand il bute sur le plafond) : toutes perdent la même fraction
      const f = 1 - (g.tauxEntretien * exces) / total;
      for (let x = 0; x < nb; x++) w[x] *= f;
    }
    for (let x = 0; x < nb; x++) if (w[x] < g.seuilOubli) w[x] = 0;
    return w;
  }
  /* Ce que rapporte en moyenne une unité de largeur, là où la règle la reprendrait. */
  function valeurMarginale(s) {
    const g = s.g, regle = s.o.entretien, fin = regle === "selectif" || regle === "elagage";
    let num = 0, den = 0;
    for (const e of s.routes) {
      const w = s.w[e], poids = fin ? w / (1 + g.selectivite * utilite(s, e)) : w;
      num += poids * rapporte(s, e); den += poids;
    }
    return den > 0 ? num / den : 0;
  }
  /* R4 — régler la largeur visée (règles autres que « au juste prix »). Tant que la dernière unité de largeur rapporte
     moins qu'elle ne coûte, la visée baisse ; dans le cas contraire elle remonte, sans dépasser le plafond. */
  function viser(s, pas) {
    const g = s.g, mu = valeurMarginale(s), tot = s.largeurTotale;
    s.margeV = s.margeV < 0 ? mu : s.margeV + (mu - s.margeV) * Math.min(1, pas / (g.tauMarge * s.T));
    const r = Math.max(-1, Math.min(1, s.margeV / prixPas(s) - 1));
    const base = r < 0 ? Math.min(s.visee, tot) : Math.max(s.visee, tot);
    s.visee = Math.max(g.viseeMin * tenues(s), Math.min(plafondDe(s), base * (1 + (g.rythmeVisee / s.T) * pas * r)));
  }
  /* Les limites des carrefours. Traiter : chaque notion compte ses passages récents ; au-delà de sa capacité, chaque passage
     coûte un effort de plus, qui croît comme le cube de la charge. Distribuer : la largeur totale des voies d'une notion
     est bornée ; au-delà, toutes ses voies cèdent la même fraction. Relevé fait à chaque réglage. */
  function carrefours(s) {
    const o = s.o, g = s.g, f = Math.exp(-(s.t - s.chT) / s.tauH), parTour = s.T / s.tauH;
    s.chT = s.t;
    let satures = 0, pleins = 0;
    for (let i = 0; i < s.nbNoeuds; i++) {
      if (s.ch[i] > 0) s.ch[i] *= f;
      if (s.so[i] > 0) s.so[i] *= f;
      if (!o.carrefours) { s.cn[i] = 0; continue; }
      const x = (s.ch[i] * parTour) / o.capTraitement;                  // sa charge, en part de sa capacité
      s.cn[i] = g.coutSature * x * x * x;
      if (x > 1) satures++;
      if (s.lw[i] > o.capDistribution - 0.5) pleins++;
      if (s.lw[i] > o.capDistribution + 1e-9 && o.plasticite) {
        const k = 1 - (g.tauxEntretien * (s.lw[i] - o.capDistribution)) / s.lw[i], l = s.adj[i];
        for (let q = 0; q < l.length; q++) { const e = l[q]; if (s.w[e] > 0) regler(s, e, s.w[e] * k, s.reste[e] > 0); }
      }
    }
    s.satures = satures; s.pleins = pleins;
  }
  /* R4 — rester sous la limite, selon la règle choisie. */
  function contenir(s) {
    const lim = limite(s);
    if (s.largeurTotale <= lim) return;
    const R = s.routes.slice(), regle = s.o.entretien, fin = regle === "selectif" || regle === "elagage";
    const larg = new Float64Array(R.length), util = new Float64Array(R.length);
    for (let x = 0; x < R.length; x++) { larg[x] = s.w[R[x]]; if (fin) util[x] = utilite(s, R[x]); }
    const w = ceder(regle, larg, util, lim, s.g);
    for (let x = 0; x < R.length; x++) if (w[x] !== larg[x]) {
      const e = R[x];
      if (w[x] <= 0 && regle === "elagage") s.stats.elaguees++;
      regler(s, e, w[x], s.reste[e] > 0);
    }
    recompter(s);
  }

  /* Ce que vaut une voie, détour compris : son trafic, le coût du meilleur chemin sans elle (au pire,
     on improvisera la liaison), ce qu'elle fait gagner par pas et ce qu'elle coûte par pas. */
  function examiner(s, e) {
    const g = s.g, impro = 1 / g.vImpro, det = chemin(s, s.la[e], s.lb[e], e, false);
    const detour = Math.min(det.cout, impro), tr = trafic(s, e);
    return { e, cout: s.cout[e], impro, detour, liens: det.cout <= impro ? det.liens : null, trafic: tr, gain: tr * (detour - s.cout[e]), charge: prixPas(s) * s.w[e] + forfaitPas(s),
      protegee: s.reste[e] > 0 || protection(s, e) > 0.5 || s.t - s.depuis[e] < g.essaiVoie * s.T };
  }
  /* R4 — fermer une voie (règle « au juste prix »). À chaque revue, une partie des voies est examinée. Celle qui coûte
     nettement plus que le détour qu'elle évite est fermée ; son trafic est reporté sur le détour. La liaison reste connue. */
  function revue(s) {
    const g = s.g, nb = Math.max(1, Math.ceil(s.routes.length * g.partRevue));
    for (let x = 0; x < nb && s.routes.length; x++) {
      s.curseurRevue = (s.curseurRevue + 1) % s.routes.length;
      const e = s.routes[s.curseurRevue];
      if (s.reste[e] > 0 || protection(s, e) > 0.5 || s.t - s.depuis[e] < g.essaiVoie * s.T) continue;
      if (s.o.consolidation && s.r() < g.freinSol * solidite(s, e)) continue;        // R3 : une voie solide est plus rarement remise en question
      const ex = examiner(s, e);
      if (s.o.metacognition && s.prevu[e] > 0) {                                   // métacognition : ce que la voie donne, comparé à ce que la projection en attendait
        s.calib += (Math.max(0.1, Math.min(3, ex.gain / s.prevu[e])) - s.calib) * g.tauxCalibrage;
        s.prevu[e] = 0; s.stats.calibrations++;
      }
      if (ex.gain * (1 + g.marge) >= ex.charge) continue;
      if (s.o.baseOuverte && s.depart[e] === 2) continue;                          // un lien de base ne se ferme pas
      if (ex.liens) for (const f of ex.liens) { usage(s, f); s.u[f] += s.u[e]; s.uLong[f] += s.uLong[e]; }
      s.u[e] = 0; s.uLong[e] = 0;
      fermer(s, e);
      s.stats.fermetures++;
    }
  }
  /* Une voie quitte la carte. Avec une réserve, la liaison reste connue ; sinon elle est oubliée
     (sauf dans un domaine, où toute liaison reste possible et connue). */
  function fermer(s, e) {
    regler(s, e, 0);
    if (!s.o.reserve && !s.interne[e] && !s.depart[e] && s.reste[e] <= 0) oublier(s, e);
  }

  /* Ce que le système croit devoir faire : les trajets rencontrés, et ceux qu'annoncent les indices.
     Un trajet vu deux fois est « confirmé » : c'est sur ceux-là que comptent les projections. */
  function croire(s, a, b, cout) {
    const k = a < b ? a * s.N + b : b * s.N + a;
    let c = s.croyance.get(k);
    if (!c) { c = { a, b, f: 0, t: s.t, cout, vues: 0 }; s.croyance.set(k, c); }
    c.f = c.f * Math.exp(-(s.t - c.t) / s.tauC) + 1 / s.tauC; c.t = s.t; c.cout = cout; c.vues++;
    if (c.vues === 2) s.confirmees.set(k, c);
  }
  /* R5 — projection : que vaudrait une liaison entre i et j, une fois construite ? Elle est directe (une travée, de
     largeur actuelle w1) ou passe par une notion créée (deux travées, w1 et w2).
     V = bénéfice attendu − coût du chantier − ce que les voies coûteront à garder, forfait compris. */
  function projeter(s, i, j, sans, eviter, travees, w1, w2) {
    const g = s.g, n = s.n, H = g.horizon * s.T, di = s._di, dj = s._dj;
    chemin(s, i, -1, sans, true, di, eviter); chemin(s, j, -1, sans, true, dj, eviter);
    const prix = prixPas(s), fH = forfaitPas(s) * H, W = travees === 2 ? [w1, w2] : [w1];
    const gains = [0, 0, 0], cn = [1, 2, 3].map((wt) => W.reduce((a, w0) => a + 1 / vitesse(Math.max(wt, w0), g), 0));
    // Ce qu'un trajet gagnerait à passer par la nouvelle liaison. Le coût d'aujourd'hui est celui du réseau tel qu'il
    // sera (chantiers en cours compris) : le dernier coût constaté peut dater, et ferait surestimer le gain. Ce coût
    // vérifié est gardé en mémoire (dans `c`) tant qu'aucun chantier ne s'ouvre, et au plus deux tours ; la liaison
    // jugée, elle, est comptée à sa largeur du moment.
    let actuel = 0;
    for (const w0 of W) actuel += 1 / vitesse(w0, g);
    const enc = s.cn[i] + s.cn[j] + (eviter >= 0 ? s.cn[eviter] : 0), place = s.o.carrefours ? [s.o.capDistribution - s.lw[i], s.o.capDistribution - s.lw[j]] : [Infinity, Infinity];
    const compter = (c, a, b, f, connu) => {
      const p1 = di[a] + dj[b], p2 = dj[a] + di[b], par = (p1 < p2 ? p1 : p2) + enc - s.cn[a] - s.cn[b];   // les notions i et j seraient traversées ; a et b ne le sont pas
      if (par + cn[2] >= connu) return;
      if (c.ver !== s.version || s.t - c.verT > 2 * s.T) { c.coutV = chemin(s, a, b, -1, true).cout; c.ver = s.version; c.verT = s.t; }
      const old = Math.min(connu, c.coutV, par + actuel);
      for (let x = 0; x < 3; x++) { const neu = par + cn[x]; if (neu < old) gains[x] += f * (old - neu); }
    };
    for (const [k, c] of s.confirmees) {                              // un trajet vu une seule fois ne dit pas qu'il reviendra
      const f = c.f * Math.exp(-(s.t - c.t) / s.tauC);
      if (f < 1e-3 / s.tauC) { s.confirmees.delete(k); s.croyance.delete(k); continue; }
      compter(c, c.a, c.b, f, c.cout);
    }
    if (s.o.anticipation) for (const [k, ind] of s.indices) {
      if (s.confirmees.has(k)) continue;
      compter(ind, Math.floor(k / s.N), k % s.N, (1 - Math.pow(1 - s.pChapeau, ind.nb)) * (g.frequenceType / s.T), Infinity);
    }
    let best = null;
    for (let x = 0; x < 3; x++) {
      const wt = x + 1;
      let C = 0, R = 0;
      let trop = false;                                               // un carrefour saturé ne peut plus distribuer : la voie n'y tient pas
      for (let q = 0; q < W.length; q++) { const w0 = W[q]; if (wt > w0 + 0.25) { C += g.coutChantier * (wt - w0); R += prix * (wt - (w0 < 1 ? 0 : w0)) * H + (w0 < 1 ? fH : 0); if (wt - w0 > place[travees === 2 ? q : 0] || (travees === 1 && wt - w0 > place[1])) trop = true; } }
      if (C <= 0 || trop) continue;
      const B = gains[x] * H * (s.o.metacognition ? s.calib : 1), V = B - C - R, net = V - g.marge * (C + R);   // métacognition : le bénéfice attendu est corrigé de ce que les projections passées ont réellement donné
      if (!best || net > best.net) best = { V, net, w: wt, B, C, R };
    }
    s.stats.effortEvaluation += g.coutEvaluation; s.stats.projections++;
    return best || { V: -Infinity, net: -Infinity, w: 0, B: 0, C: 0, R: 0 };
  }
  function evaluer(s, e) { const ev = projeter(s, s.la[e], s.lb[e], e, -1, 1, s.w[e], 0); s.evalT[e] = s.t; return ev; }
  function noter(s, type, e, info) { s.journal.push({ t: s.t, type, i: s.la[e], j: s.lb[e], info: info || null }); if (s.journal.length > 80) s.journal.shift(); }
  /* Un chantier relie-t-il déjà ces deux domaines ? On n'ouvre pas deux ponts là où un suffit. */
  function chantierEntre(s, i, j) {
    const a = domDe(s, i), b = domDe(s, j);
    if (a === b) return false;
    for (const e of s.chantiers) { const x = domDe(s, s.la[e]), y = domDe(s, s.lb[e]); if ((x === a && y === b) || (x === b && y === a)) return true; }
    return false;
  }
  /* Ouvrir un chantier : la voie sera construite peu à peu, jusqu'à la largeur visée. */
  function ouvrir(s, e, w, source, ev, part) {
    s.cible[e] = w; s.reste[e] = w - s.w[e]; s.valeur[e] = 1; s.vT[e] = s.t; s.origine[e] = 3;
    s.coutP[e] = 1 / vitesse(w, s.g);
    s.chantiers.push(e); s.version++;                                 // le réseau projeté vient de changer : les coûts vérifiés sont à refaire
    s.stats.chantiers++; s.stats.chantiersPar[source] = (s.stats.chantiersPar[source] || 0) + 1;
    if (s.lb[e] >= s.n) { garder(s, s.lb[e]); if (s.la[e] >= s.n) garder(s, s.la[e]); }
    if (ev) {
      s.prevu[e] = ev.B / (s.g.horizon * s.T);                          // métacognition : ce que la projection en attend, par pas
      const forme = source === "reserve" || source === "indice" ? "tatonnement" : source;
      if (forme in s.nvV) s.nvV[forme] += ev.V * (part == null ? 1 : part);   // méta-apprentissage : la valeur de la trouvaille revient à la forme qui l'a faite
      if (source !== "indice") { eveiller(s, s.la[e], 1); eveiller(s, s.lb[e], 1); }   // curiosité : une découverte la relance
    }
    noter(s, "chantier", e, source);
  }
  function considerer(s, e, source, force) {
    if (s.reste[e] > 0 || s.w[e] >= 3) return false;
    if (!force && s.t - s.evalT[e] < s.g.attente * s.T) return false;
    if (chantierEntre(s, s.la[e], s.lb[e])) return false;
    const ev = evaluer(s, e);
    if (ev.net <= 0) return false;
    ouvrir(s, e, ev.w, source, ev);
    return true;
  }
  /* Une notion créée peut-elle servir de pont entre i et j ? Les deux travées sont jugées ensemble :
     l'une sans l'autre ne mène nulle part. */
  function considererPont(s, z, i, j, source) {
    const e1 = lien(s, i, z), e2 = lien(s, j, z);
    if (s.reste[e1] > 0 || s.reste[e2] > 0 || (s.w[e1] >= 3 && s.w[e2] >= 3)) return false;
    const ev = projeter(s, i, j, -1, z, 2, s.w[e1], s.w[e2]);
    s.evalT[e1] = s.t; s.evalT[e2] = s.t;
    if (ev.net <= 0) return false;
    let ouvert = false;
    const f = s.cree.get(z), origine = source === "reserve" || source === "indice" ? f.forme : source;   // la valeur du pont revient à la forme qui a fait naître l'idée
    for (const e of [e1, e2]) if (ev.w > s.w[e] + 0.25) { ouvrir(s, e, ev.w, origine, ev, 0.5); ouvert = true; }
    if (ouvert) { s.stats.ponts++; s.nvV.creation += ev.V; }
    return ouvert;
  }
  /* Une idée qui vient de recevoir ses deux premières travées s'articule aussi, si cela en vaut la peine, avec les autres
     notions dont elle est née : elle ne relie pas seulement deux notions, elle en tient plusieurs ensemble. Chaque travée de
     plus est jugée à son tour, les précédentes comptées comme construites ; au plus une par domaine tant qu'un chantier y mène. */
  function articuler(s, z, i, j, source) {
    const f = s.cree.get(z), origine = source === "reserve" || source === "indice" ? f.forme : source;
    let vues = 0;
    for (const p of f.parents.slice()) {
      if (p === i || p === j || (p >= s.n && !s.cree.has(p))) continue;
      const e = connue(s, p, z);
      if (e === undefined || s.reste[e] > 0 || s.w[e] >= 1) continue;
      if (++vues > s.monde.kU) break;
      if (considerer(s, e, origine, true)) s.stats.traveesNaissance++;
    }
  }

  /* ---- les notions apprises ---- */
  /* Une notion du métier est apprise : elle entre dans le réseau. Elle tient d'abord à ses deux appuis, par deux sentiers
     qui, comme les liens de base, ne se fermeront pas : avoir la notion, c'est avoir ces liens. Ils s'élargiront à l'usage.
     Ses liaisons avec les notions déjà apprises du même savoir sont connues, comme dans tout domaine ; aucune n'a encore de
     route. Apprendre coûte : il faut construire ces deux sentiers. Tous les systèmes apprennent, même un réseau figé :
     c'est le monde qui enseigne. */
  function apprendre(s, z, silence) {
    const S = s.monde.savoir, x = S ? z - S.base : -1;
    if (x < 0 || x >= S.total || s.appris[x]) return;
    s.appris[x] = 1; s.apprises++;
    for (let y = 0; y < S.total; y++) if (y !== x && s.appris[y]) lien(s, S.base + y, z);
    for (const a of S.appuis[x]) {
      const e = lien(s, a, z);
      s.depart[e] = 2; s.origine[e] = 4;                              // 4 : un lien né avec une notion apprise
      if (s.w[e] < 1) { if (!silence) s.stats.effortApprentissage += s.g.coutChantier * (1 - s.w[e]); regler(s, e, 1); }
      s.valeur[e] = 1; s.vT[e] = s.t;                                 // une voie tout juste construite est épargnée un moment
    }
    if (silence) return;
    s.stats.apprises++;
    eveiller(s, z, 1);                                                // du nouveau : la curiosité s'éveille pour ce domaine
    s.journal.push({ t: s.t, type: "apprise", i: z, j: -1, info: null }); if (s.journal.length > 80) s.journal.shift();
  }

  /* ---- les notions créées ---- */
  /* Une liaison entre deux notions est-elle possible ? Seulement si elles partagent au moins une unité. Une notion créée
     hérite de quelques unités de ses parents : elle peut donc être reliée à eux et à leurs voisines, et à rien d'autre. */
  const unitesDe = (s, i) => (i < s.n ? s.monde.unites[i] : s.cree.get(i).unites);
  function possibleS(s, a, b) { return b < s.n ? possible(s.monde, a, b) : (a >= s.n || s.monde.tenue[a] === 1) && communes(unitesDe(s, a), unitesDe(s, b)) > 0; }   // a < b
  const aDesVoies = (s, z) => { for (const e of s.adj[z]) if (s.w[e] > 0 || s.reste[e] > 0) return true; return false; };
  /* Une notion créée reçoit une voie : elle est « gardée ». */
  function garder(s, z) {
    const f = s.cree.get(z);
    if (!f) return;
    if (!f.gardee) { f.gardee = true; s.stats.gardees[f.forme]++; if (s.o.domainesNouveaux && s.o.projection) rejoindre(s, z); }      // sans projection, elle n’a encore que des traces : voir le ménage
    f.utile = s.t;
    if (!s.reliees.includes(z)) s.reliees.push(z);
  }
  /* D'où vient une notion créée, pour qu'on puisse la nommer et la ranger. Elle est née du rapprochement de deux notions.
     « tete » : celle des deux qui lui donne son nom, la moins centrale (c'est elle que le nom distingue le mieux). « face » :
     l'autre, dont le domaine complète le nom : née de la levure et du caillé, elle est la « levure de fromagerie ». Si une
     notion créée porte déjà ce nom, les rôles s'échangent ; si celui-là est pris aussi, « doublon » le signale, et le nom
     précisera l'autre notion. « cleD » : la paire de domaines entre lesquels elle est née ; c'est là qu'un domaine nouveau
     peut se former. Quand une des deux notions rapprochées est elle-même une notion créée, on remonte à celle qui lui a
     donné son nom. Le moteur ne connaît pas les noms : il dit seulement de quoi ils sont faits. */
  const souche = (s, x) => (x < s.n ? x : s.cree.has(x) ? s.cree.get(x).tete : -1);
  function baptiser(s, f) {
    const m = s.monde, D = m.D, ra = souche(s, f.i), rb = souche(s, f.j);
    f.tete = ra; f.face = rb; f.doublon = false; f.cleNom = -1; f.cleD = -1;
    if (ra < 0 || rb < 0) { f.tete = f.face = ra < 0 ? rb : ra; return; }
    if (m.rang[rb] > m.rang[ra]) { f.tete = rb; f.face = ra; }
    let k = f.tete * D + m.dom[f.face];
    if (s.noms.has(k)) { const t = f.tete; f.tete = f.face; f.face = t; k = f.tete * D + m.dom[f.face]; }
    if (s.noms.has(k)) { const t = f.tete; f.tete = f.face; f.face = t; f.doublon = true; }
    else { s.noms.set(k, f.z); f.cleNom = k; }
    const da = m.dom[ra], db = m.dom[rb];
    if (da !== db) f.cleD = da < db ? da * D + db : db * D + da;
  }
  /* Un domaine nouveau. Une notion créée qui reçoit sa première voie rejoint celles qui sont nées, comme elle, entre les deux
     mêmes domaines. Dès qu'elles sont deux, elles forment un domaine : elles portent une unité commune, comme les notions
     de tout domaine, et peuvent donc être reliées entre elles ; leurs liaisons mutuelles sont connues, et le système se
     demandera une fois, pour chacune, si elle vaut une route. Le domaine se défait quand il ne lui reste qu'une notion. */
  function rejoindre(s, z) {
    const f = s.cree.get(z);
    if (!f || f.cleD < 0) return;
    let G = s.groupes.get(f.cleD);
    if (!G) { const D = s.monde.D; G = { cle: f.cleD, a: Math.floor(f.cleD / D), b: f.cleD % D, membres: [], unite: s.uniteLibre++, ne: -1 }; s.groupes.set(f.cleD, G); }
    if (G.membres.includes(z)) return;
    G.membres.push(z);
    if (G.membres.length < 2) return;
    const neuf = G.ne < 0;
    if (G.ne < 0) { G.ne = s.t; s.nbDomaines++; s.stats.domainesNes++; s.journal.push({ t: s.t, type: "domaine", i: z, j: G.membres[0], info: G.cle }); if (s.journal.length > 80) s.journal.shift(); }
    for (const y of G.membres) { const u = s.cree.get(y).unites; if (!u.includes(G.unite)) { u.push(G.unite); u.sort((a, b) => a - b); } }
    for (const y of G.membres) if (y !== z && connue(s, y, z) === undefined) { const e = lien(s, y, z); s.origine[e] = 2; s.aPeser.push([y, z]); }
    // des besoins y naissent : chaque notion qui entre dans un domaine nouveau en fait naître, comme une notion apprise
    if (s.o.besoinsDomaines) { const nb = Math.round(s.monde.p.besoinsParCreation); for (const y of neuf ? G.membres.slice() : [z]) for (let x = 0; x < nb; x++) naitrePropre(s, G, y); }
  }
  function quitter(s, z, f) {
    const G = s.groupes.get(f.cleD);
    if (!G) return;
    const p = G.membres.indexOf(z);
    if (p < 0) return;
    G.membres.splice(p, 1);
    const defait = G.membres.length < 2 && G.ne >= 0;
    if (defait) { G.ne = -1; s.nbDomaines--; s.stats.domainesDissous++; }
    // les besoins qui réunissaient cette notion ne peuvent plus être pensés ; si le domaine se défait, tous les siens s'éteignent
    for (let x = s.propres.length - 1; x >= 0; x--) { const q = s.propres[x]; if (q.ne === G.cle && (defait || q.notions.includes(z))) { s.propres.splice(x, 1); s.stats.propresMorts++; } }
    if (!G.membres.length) s.groupes.delete(f.cleD);
  }
  /* Les domaines nés des créations, tels qu'ils sont : les deux domaines d'origine, les notions, le pas de leur formation. */
  function domainesNes(s) {
    const l = [];
    for (const G of s.groupes.values()) if (G.ne >= 0) l.push({ cle: G.cle, a: G.a, b: G.b, membres: G.membres.slice(), ne: G.ne });
    return l;
  }
  /* ---- les besoins nés d'un domaine nouveau ---- */
  /* Les deux notions du monde dont une notion créée est née : une dans chacun de ses deux domaines d'origine. */
  const racinesDe = (s, z) => { const f = s.cree.get(z); return f && f.cleD >= 0 ? [f.tete, f.face] : []; };
  /* Ce que le réseau a fait des domaines nouveaux : les paires de leurs notions, celles qu'une route réunit, leur largeur. */
  function entreMembres(s) {
    let paires = 0, routes = 0, largeur = 0;
    for (const G of s.groupes.values()) if (G.ne >= 0) for (let x = 0; x < G.membres.length; x++) for (let y = x + 1; y < G.membres.length; y++) {
      paires++;
      const e = connue(s, G.membres[x], G.membres[y]);
      if (e !== undefined && s.w[e] >= 0.5) { routes++; largeur += s.w[e]; }
    }
    return { paires, routes, largeur };
  }
  /* Un besoin naît dans un domaine nouveau : une pensée que seul ce système peut avoir, puisque seul il a ces notions. Elle
     réunit la notion créée z, une ou deux autres notions du même domaine, les notions dont chacune est née (une de chaque
     côté), puis d'autres notions des deux domaines d'origine, tirées selon leur centralité. Chaque notion créée s'y articule
     avec les deux notions dont elle est née, et avec une autre notion de son domaine : c'est par le domaine nouveau que la
     pensée passe d'un domaine d'origine à l'autre. De chaque côté, le reste se tisse comme dans toute pensée. Le besoin
     apparaît aussitôt, monte peu à peu, vit et s'éteint comme un autre. Tout est tiré dans un hasard à part : l'histoire du
     monde ne change pas. */
  function naitrePropre(s, G, z) {
    const m = s.monde, p = m.p, P = m.P, r = s.rp, r0 = m.r;
    m.r = r;                                                            // l'ampleur et la toile se tirent dans le hasard de ces besoins, pas dans celui du monde
    try {
      const nb = ampleurAuHasard(m, 99), autres = G.membres.filter((y) => y !== z), membres = [z];
      while (membres.length < 3 && autres.length) membres.push(autres.splice(Math.floor(r() * autres.length), 1)[0]);
      const completer = (d, l, combien) => {                            // d'autres notions du domaine d, selon leur centralité, parmi celles que le système tient
        const base = d * P;
        while (l.length < combien) {
          let tot = 0;
          for (let q = 0; q < P; q++) { const i = base + q; if (m.tenue[i] && !l.includes(i)) tot += m.cen[i]; }
          if (!(tot > 0)) break;
          let tir = r() * tot, choisi = -1;
          for (let q = 0; q < P; q++) { const i = base + q; if (!m.tenue[i] || l.includes(i)) continue; choisi = i; tir -= m.cen[i]; if (tir <= 0) break; }
          l.push(choisi);
        }
      };
      // La pensée prend la forme de celles du monde. Là où l'on ne demande que des paires, ou des files (chaque notion tient à la
      // précédente), c'est une file de nb notions : la notion créée et une autre de son domaine au milieu, de part et d'autre les
      // notions dont elles sont nées, puis d'autres. Là où les pensées sont des arbres, sans articulation en plus, c'en est un.
      // Ailleurs, c'est une toile : chaque notion créée s'y articule avec ses deux notions d'origine.
      const file = p.ampleurMax < 3 || (p.fil >= 1 && !(p.tissage > 0)), arbre = !(p.tissage > 0), liens = [];
      let notions;
      if (file) {
        const y = membres[1], ra = racinesDe(s, z).find((x) => m.dom[x] === G.a), rb = racinesDe(s, y).find((x) => m.dom[x] === G.b), A = [], B = [];
        membres.length = 2;
        let k = Math.max(2, nb) - 2;
        if (k > 0 && ra !== undefined) { A.push(ra); k--; }
        if (k > 0 && rb !== undefined) { B.push(rb); k--; }
        const vise = [A.length, B.length];
        for (; k > 0; k--) vise[vise[0] <= vise[1] ? 0 : 1]++;
        completer(G.a, A, vise[0]); completer(G.b, B, vise[1]);
        notions = A.slice().reverse().concat(membres, B);
        for (let x = 1; x < notions.length; x++) liens.push([notions[x - 1], notions[x]]);
      } else {
        const cotes = [[], []];
        for (const y of membres) for (const x of racinesDe(s, y)) { const l = cotes[m.dom[x] === G.a ? 0 : 1]; if (!l.includes(x)) l.push(x); }
        const vise = [cotes[0].length, cotes[1].length];
        for (let reste = nb - membres.length - vise[0] - vise[1]; reste > 0; reste--) vise[vise[0] <= vise[1] ? 0 : 1]++;
        completer(G.a, cotes[0], vise[0]); completer(G.b, cotes[1], vise[1]);
        for (const cote of cotes) if (cote.length > 1) for (const l of tisser(m, cote, null)) liens.push(l);
        if (arbre) {                                                          // d'un seul tenant, sans articulation en plus : les notions créées font la jonction entre les deux côtés
          const dernier = membres[membres.length - 1], ra = racinesDe(s, z).find((x) => m.dom[x] === G.a), rb = racinesDe(s, dernier).find((x) => m.dom[x] === G.b);
          if (ra !== undefined) liens.push([ra, z]);
          for (let x = 1; x < membres.length; x++) liens.push([membres[x - 1], membres[x]]);
          if (rb !== undefined) liens.push([dernier, rb]);
        } else for (let x = 0; x < membres.length; x++) {
          for (const i of racinesDe(s, membres[x])) liens.push([i, membres[x]]);      // la notion créée s'articule avec les deux notions dont elle est née
          if (x > 0) liens.push([membres[x - 1], membres[x]]);                         // et avec une autre notion de son domaine
        }
        notions = cotes[0].concat(membres, cotes[1]);
      }
      const vie = p.vie * s.T * (0.5 + r()), poids = 0.5 + r();
      const q = { id: --s.idPropre, notions, liens, charnieres: [], dmax: degreMax(liens), nd: 3, a: notions[0], b: notions[notions.length - 1], domaines: [G.a, G.b], interne: false, domaine: G.a,
        ne: G.cle, membre: z, membres, propre: true, zone: zoneDe(m, [G.a, G.b]), poids, vie, naissance: s.t, fin: s.t + vie, annonce: s.t, relance: false };
      for (const y of membres) s.cree.get(y).pensee = true;
      s.propres.push(q); s.stats.propresNes++;
      return q;
    } finally { m.r = r0; }
  }
  /* À ce pas, le système pense-t-il à un de ses besoins propres ? D'abord les successions : un besoin qui s'éteint laisse la
     place à un autre, tant que son domaine existe. Puis le tirage : ces besoins pèsent parmi tous ceux du système, ceux du
     monde compris ; si l'un d'eux sort, c'est lui qui est pensé à la place de la pensée que le monde présente. */
  function besoinPropre(s) {
    const m = s.monde, t = s.t;
    if (!s.o.besoinsDomaines) { s.stats.propresMorts += s.propres.length; s.propres.length = 0; return null; }      // le réglage vient d’être coupé : ces besoins s’éteignent
    for (let x = s.propres.length - 1; x >= 0; x--) {
      const q = s.propres[x];
      if (t < q.fin) continue;
      s.propres.splice(x, 1); s.stats.propresMorts++;
      const G = s.groupes.get(q.ne);
      if (G && G.ne >= 0) naitrePropre(s, G, G.membres.includes(q.membre) ? q.membre : G.membres[Math.floor(s.rp() * G.membres.length)]);
    }
    let W = 0;
    const poids = [];
    for (const q of s.propres) { const w = poidsDe(q, t); poids.push(w); W += w; }
    if (!(W > 0)) return null;
    const Wm = m.cumul && m.cumul.length ? m.cumul[m.cumul.length - 1] : 0;
    if (s.rp() >= W / (W + Wm)) return null;
    let tir = s.rp() * W, q = s.propres[s.propres.length - 1];
    for (let x = 0; x < poids.length; x++) { tir -= poids[x]; if (tir <= 0) { q = s.propres[x]; break; } }
    // Une notion créée qui a perdu toutes ses liaisons ne peut plus être articulée (cela arrive sans réserve, avant que le ménage ne
    // l’oublie) : le besoin qui la réunit ne peut plus être pensé. Il s’éteint, et le système pense à ce que le monde présente.
    for (const l of q.liens) if (!Number.isFinite(chemin(s, l[0], l[1], -1, false).cout)) { s.propres.splice(s.propres.indexOf(q), 1); s.stats.propresMorts++; return null; }
    return q;
  }
  /* Rendre leurs besoins aux domaines nouveaux qui n’en ont plus (le réglage vient d’être remis en service). */
  function besoinsDesDomaines(s) {
    if (!s.o.besoinsDomaines) return;
    const nb = Math.round(s.monde.p.besoinsParCreation);
    for (const G of s.groupes.values()) if (G.ne >= 0 && !s.propres.some((q) => q.ne === G.cle)) for (const y of G.membres.slice()) for (let x = 0; x < nb; x++) naitrePropre(s, G, y);
  }
  /* R6 — créer : un rapprochement qui ne peut pas se faire directement donne naissance à une notion nouvelle,
     née des notions que l'activité libre vient de réunir. Elle peut être reliée à chacune d'elles : c'est un pont
     possible entre i et j, et une notion à part entière, à laquelle d'autres pourront se relier. */
  function creer(s, parents, i, j, forme, idees) {
    const g = s.g, k = i < j ? i * s.N + j : j * s.N + i;
    if (s.pontDe.has(k)) return -1;                                   // une idée est déjà née de ce rapprochement
    const z = s.places.length ? s.places.pop() : s.nbNoeuds < s.N ? s.nbNoeuds++ : -1;
    if (z < 0) return -1;                                             // plus de place : le ménage en refera
    payerLibre(s, forme, g.coutCreation); s.stats.effortCreation += g.coutCreation; s.stats.creations[forme]++;
    // Ce qui la porte : quelques unités, prises tour à tour à chacune des notions qu'elle réunit, en commençant par les deux
    // notions rapprochées. Elle n'en tient pas plus qu'une notion ordinaire : plus elle réunit de choses, moins elle garde de chacune.
    const kU = s.monde.kU, ordre = [i, j].concat(parents.filter((p) => p !== i && p !== j)), unites = [], sources = [];
    for (let x = 0; unites.length < kU && x < 8 * kU; x++) {
      const p = ordre[x % ordre.length], src = unitesDe(s, p), u = src[Math.floor(s.r() * src.length)];
      if (!unites.includes(u)) { unites.push(u); if (!sources.includes(p)) sources.push(p); }
    }
    unites.sort((a, b) => a - b);
    // Sa place : à la surface du monde, entre les notions dont elle tient quelque chose, un peu au-dessus ; d'autant plus haut qu'elles sont éloignées.
    const ECR = 0.72, c = [0, 0, 0], R0 = s.monde.rayon;                // ECR : l'écrasement vertical du monde, comme dans creerMonde
    for (const p of sources) { const q = posDe(s, p); c[0] += q[0]; c[1] += q[1] / ECR; c[2] += q[2]; }
    let norme = Math.hypot(c[0], c[1], c[2]);
    if (norme < 1e-6) { const q = posDe(s, i); c[0] = q[0]; c[1] = q[1] / ECR; c[2] = q[2]; norme = Math.hypot(c[0], c[1], c[2]) || 1; }
    const alt = R0 * (1.07 + 0.3 * (1 - Math.min(1, norme / (sources.length * R0)))) + (s.r() - 0.5) * 0.8;
    const pos = [(c[0] / norme) * alt, (c[1] / norme) * alt * ECR, (c[2] / norme) * alt];
    const num = ++s.selIdee;                                          // son numéro : la n-ième idée née dans ce système
    const lies = ordre.filter((p) => communes(unitesDe(s, p), unites) > 0);   // celles de ses notions d'origine dont elle a gardé quelque chose
    const f = { z, num, unites, parents: lies.slice(), origine: ordre, sources, i, j, cle: k, ne: s.t, utile: s.t, pos, imp: [], forme, gardee: false };
    baptiser(s, f);
    s.cree.set(z, f); s.crees.push(z); s.pontDe.set(k, z);
    for (const p of lies) { const e = lien(s, p, z); s.origine[e] = 2; }
    s.journal.push({ t: s.t, type: "idee", i: z, j: -1, info: forme }); if (s.journal.length > 80) s.journal.shift();
    idees.push([z, i, j, forme]);
    return z;
  }
  /* Une notion créée s'efface : ses liaisons sont oubliées, sa place est libérée. */
  function effacer(s, z) {
    const f = s.cree.get(z);
    while (s.adj[z].length) {
      const e = s.adj[z][0], p = s.chantiers.indexOf(e);
      if (p >= 0) { s.chantiers[p] = s.chantiers[s.chantiers.length - 1]; s.chantiers.pop(); s.reste[e] = 0; s.cible[e] = 0; }
      oublier(s, e, true);
    }
    for (const k of f.imp) s.impossibles.delete(k);
    if (s.pontDe.get(f.cle) === z) s.pontDe.delete(f.cle);
    if (f.cleNom >= 0 && s.noms.get(f.cleNom) === z) s.noms.delete(f.cleNom);   // son nom est libre
    if (f.cleD >= 0) quitter(s, z, f);                                 // elle quitte le domaine qu'elle formait avec d'autres
    if (f.pensee) for (const [k, c] of s.croyance) if (c.a === z || c.b === z) { s.croyance.delete(k); s.confirmees.delete(k); }   // ce que le système croyait devoir articuler avec elle n'a plus d'objet
    s.cree.delete(z); s.crees.splice(s.crees.indexOf(z), 1); s.places.push(z);
    for (const y of s.crees) { const l = s.cree.get(y).parents, p = l.indexOf(z); if (p >= 0) l.splice(p, 1); }
    for (let x = s.actifs.length - 1; x >= 0; x--) if (s.actifs[x] === z) s.actifs.splice(x, 1);
    const q = s.reliees.indexOf(z); if (q >= 0) s.reliees.splice(q, 1);
    s.ch[z] = 0; s.cn[z] = 0; s.lw[z] = 0; s.so[z] = 0;
    s.stats.effaces++;
  }
  /* Le sort des notions créées : celle qui n'a aucune voie depuis longtemps est oubliée. */
  function menage(s) {
    const g = s.g, delai = (s.o.reserve ? g.memoireIdee : g.essaiVoie) * s.T;
    for (let x = s.crees.length - 1; x >= 0; x--) {
      const z = s.crees[x], f = s.cree.get(z);
      if (aDesVoies(s, z)) { f.utile = s.t; continue; }
      if (!s.adj[z].length || s.t - f.utile > delai) effacer(s, z);
    }
    // garder de la place : si la mémoire est pleine, les plus anciennes idées restées sans voie s'effacent
    let libres = s.places.length + (s.N - s.nbNoeuds);
    if (libres < 8) {
      const dormantes = s.crees.filter((z) => !aDesVoies(s, z)).sort((a, b) => s.cree.get(a).utile - s.cree.get(b).utile || a - b);
      for (const z of dormantes) { if (libres >= 8) break; effacer(s, z); libres++; }
    }
    s.reliees = s.crees.filter((z) => aDesVoies(s, z));
    // Sans projection, une notion créée ne reçoit que deux traces à sa naissance. Elle n’entre dans un domaine nouveau que
    // lorsque l’usage a fait de l’une d’elles une vraie route (largeur 1) : une notion à peine née n’a encore rien prouvé.
    if (!s.o.projection && s.o.domainesNouveaux) for (const z of s.reliees) { const f = s.cree.get(z); if (f.gardee && f.cleD >= 0 && s.adj[z].some((e) => s.w[e] >= 1)) rejoindre(s, z); }
  }
  /* La liaison connue qui mène le mieux de l'idée z vers le domaine d : vers la notion voulue si possible, par une voie si possible. */
  function versDomaine(s, z, d, voulue) {
    let best = -1, note = -1;
    for (const e of s.adj[z]) {
      const y = s.la[e] === z ? s.lb[e] : s.la[e];
      if (y >= s.n || s.monde.dom[y] !== d) continue;
      const v = (y === voulue ? 4 : 0) + (s.w[e] >= 1 ? 2 : 0) + (s.reste[e] > 0 ? 1 : 0);
      if (v > note) { note = v; best = e; }
    }
    return best;
  }
  /* Une idée, prise au hasard, qui a déjà une voie vers le domaine d. */
  function ideeVers(s, d) {
    const L = s.reliees, depart = Math.floor(s.r() * L.length);
    for (let x = 0; x < L.length; x++) {
      const z = L[(depart + x) % L.length];
      for (const e of s.adj[z]) { if (s.w[e] < 1) continue; const y = s.la[e] === z ? s.lb[e] : s.la[e]; if (y < s.n && s.monde.dom[y] === d) return z; }
    }
    return -1;
  }

  /* R6 — essayer une liaison entre deux notions. La plupart des essais ne donnent rien.
     Renvoie la case de la liaison si elle est possible, −1 sinon. */
  function payerLibre(s, forme, cout) {
    if (forme === "tatonnement" || forme === "indice") s.stats.effortTatonnement += cout;
    else if (forme === "divagation") s.stats.effortDivagation += cout;
    else s.stats.effortExploration += cout;
  }
  function essayer(s, i, j, forme) {
    const g = s.g, a = i < j ? i : j, b = i < j ? j : i, k = a * s.N + b;
    payerLibre(s, forme, g.coutExploration / g.vImpro);
    s.stats.essais[forme]++;
    if (!possibleS(s, a, b)) {
      s.impossibles.add(k);
      if (b >= s.n) { s.cree.get(b).imp.push(k); if (a >= s.n) s.cree.get(a).imp.push(k); }
      return -1;
    }
    const e = lien(s, a, b);
    s.origine[e] = 2;
    s.stats.trouvees[forme]++;
    if (b >= s.n) s.stats.articulations++;                           // une notion de plus s'articule avec une idée
    noter(s, "decouverte", e, forme);
    return e;
  }
  const jamaisEssayee = (s, i, j) => { const k = i < j ? i * s.N + j : j * s.N + i; return !s.index.has(k) && !s.impossibles.has(k); };

  /* R6 — tâtonner : chercher de quoi raccourcir une articulation pénible entre deux notions de domaines différents
     (`tache` : la pensée dont elle fait partie, s'il y en a une).
     Avec une réserve (R8), on réexamine d'abord ce qu'on connaît déjà : les liaisons trouvées entre les deux domaines,
     puis les idées qui pourraient faire le pont. Sinon on essaie du neuf : la liaison directe, puis, en gardant un
     des deux bouts, une notion de l'autre domaine ou une idée qui y mène déjà. */
  function chercher(s, a, b, forme, essais, trouvees, idees, tache) {
    const m = s.monde, P = m.P, da = m.dom[a], db = m.dom[b];
    if (da === db || chantierEntre(s, a, b)) return;
    const src = forme === "indice" ? "indice" : "reserve", mur = s.t - s.g.attente * s.T;   // on ne réexamine pas ce qui vient de l'être
    if (s.o.reserve) {
      let vus = 0;
      for (let x = da * P; x < (da + 1) * P; x++) for (const e of s.adj[x]) {       // les liaisons connues entre les deux domaines
        if (s.interne[e] || s.w[e] >= 1 || s.reste[e] > 0) continue;
        const y = s.la[e] === x ? s.lb[e] : s.la[e];
        if (y >= s.n || m.dom[y] !== db || s.evalT[e] > mur) continue;
        s.stats.reexamens++; vus++;
        trouvees.push([e, src]);
      }
      if (vus) return;
      for (const z of s.crees) {                                                    // les idées qui touchent les deux domaines
        const ea = versDomaine(s, z, da, a); if (ea < 0) continue;
        const eb = versDomaine(s, z, db, b); if (eb < 0) continue;
        const fa = s.w[ea] >= 1 || s.reste[ea] > 0, fb = s.w[eb] >= 1 || s.reste[eb] > 0;   // travée déjà construite, ou en chantier
        if ((fa && fb) || (!fa && s.evalT[ea] > mur) || (!fb && s.evalT[eb] > mur)) continue;
        s.stats.reexamens++; vus++;
        if (fa) trouvees.push([eb, src]); else if (fb) trouvees.push([ea, src]);
        else idees.push([z, s.la[ea] === z ? s.lb[ea] : s.la[ea], s.la[eb] === z ? s.lb[eb] : s.la[eb], src]);
        if (vus >= 3) break;
      }
      if (vus) return;
    }
    // Métacognition : après plusieurs essais manqués entre deux domaines, sans un seul réussi, le système cesse d'y chercher
    // une liaison directe. Il lui reste à se raccrocher à une idée qui mène déjà en face, ou à en former une.
    const kd = da < db ? da * m.D + db : db * m.D + da, renonce = s.o.metacognition && (s.vains.get(kd) || 0) >= s.g.seuilVain;
    for (let x = 0; x < essais; x++) {
      let i = a, j = b, ok = !renonce && jamaisEssayee(s, i, j);
      for (let k = 0; k < 12 && !ok; k++) {                             // la liaison directe a déjà été essayée : on garde un des deux bouts
        const cote = s.r() < 0.5, d = cote ? db : da;
        i = cote ? a : b; j = -1;
        if (s.reliees.length && (renonce || s.r() < 0.5)) j = ideeVers(s, d);
        if (j < 0) { if (renonce) continue; j = d * P + Math.floor(s.r() * P); }
        ok = (j >= s.n || m.tenue[j] === 1) && jamaisEssayee(s, i, j);   // une notion d'un savoir pas encore apprise n'existe pas pour lui
      }
      if (!ok) break;
      const e = essayer(s, i, j, forme);
      if (e >= 0) { if (j < s.n) s.vains.set(kd, -1e9); poser(s, e); trouvees.push([e, forme]); return; }
      if (j < s.n) { const v = (s.vains.get(kd) || 0) + 1; s.vains.set(kd, v); if (v === s.g.seuilVain) s.stats.renoncements++; }
    }
    // à force de buter sur une articulation qui ne peut pas se faire directement, former une notion qui tient ensemble
    // ce que la pensée articulait à cet endroit
    if (forme === "tatonnement" && s.o.creationParTatonnement && s.pCreer > 0 && tache && connue(s, a, b) === undefined && (renonce || !jamaisEssayee(s, a, b)) && s.r() < s.pCreer)
      creer(s, autour(tache, a, b), a, b, forme, idees);
  }
  /* Les notions d'une pensée, rangées autour d'une de ses articulations (a, b) : d'abord celles qui s'articulent avec a ou
     avec b, puis les autres. Une idée née de cette articulation tient d'abord de ce qui l'entoure. */
  function autour(tache, a, b) {
    const pres = [], loin = [];
    for (const l of tache.liens) {
      const x = l[0], y = l[1];
      if ((x === a || x === b) && y !== a && y !== b && !pres.includes(y)) pres.push(y);
      if ((y === a || y === b) && x !== a && x !== b && !pres.includes(x)) pres.push(x);
    }
    for (const x of tache.notions) if (x !== a && x !== b && !pres.includes(x) && !loin.includes(x)) loin.push(x);
    return pres.concat(loin);
  }
  /* Une liaison tout juste trouvée laisse une trace sur la carte : le trafic peut l'essayer. */
  function poser(s, e) { if (s.o.plasticite && s.w[e] < s.g.wNeuf) regler(s, e, s.g.wNeuf); }

  /* R6 — divaguer : partir d'une notion récemment active, se laisser porter le long des voies, puis se demander
     si les notions rencontrées iraient ensemble. D'abord la liaison directe entre le départ et l'arrivée ; si elle
     ne peut pas se faire, le rapprochement peut donner naissance à une notion nouvelle, née de tout le trajet. */
  function divaguer(s, trouvees, idees, sortie) {
    const g = s.g;
    if (!s.actifs.length) return;
    let depart = s.actifs[Math.floor(s.r() * s.actifs.length)];
    if (s.o.curiosite) for (let q = 0; q < 2; q++) {                    // curiosité : entre trois notions actives, celle dont le domaine intrigue le plus
      const autre = s.actifs[Math.floor(s.r() * s.actifs.length)];
      if (autre < s.n && (depart >= s.n || curiosite(s, s.monde.dom[autre]) > curiosite(s, s.monde.dom[depart]))) depart = autre;
    }
    let x = depart, precedent = -1, effort = 0;
    const pasMarche = [depart], p = 1 / Math.max(1, g.longueurMarche - 1);   // au moins deux voies, puis on s'arrête au hasard
    for (let k = 0; k < 12; k++) {
      // choisir une voie au départ de x, d'autant plus volontiers qu'elle est large, sans revenir sur ses pas
      let total = 0;
      const l = s.adj[x];
      for (let q = 0; q < l.length; q++) { const e = l[q]; if (s.w[e] > 0 && e !== precedent) total += g.attirance ? Math.pow(s.w[e], g.attirance) : 1; }
      if (total <= 0) break;
      let tir = s.r() * total, choisi = -1;
      for (let q = 0; q < l.length; q++) { const e = l[q]; if (s.w[e] > 0 && e !== precedent) { tir -= g.attirance ? Math.pow(s.w[e], g.attirance) : 1; if (tir <= 0) { choisi = e; break; } } }
      if (choisi < 0) break;
      effort += s.cout[choisi];
      x = s.la[choisi] === x ? s.lb[choisi] : s.la[choisi]; precedent = choisi; pasMarche.push(x);
      if (k >= 1 && s.r() < p) break;
    }
    s.stats.effortDivagation += effort; s.stats.marches++;
    sortie.marche = pasMarche;
    if (pasMarche.length < 3 || x === depart) return;                  // il faut s'être éloigné d'au moins deux voies
    const e0 = connue(s, depart, x);
    if (e0 !== undefined) {                                            // liaison déjà connue : si elle n'a pas de vraie voie, on refait le calcul
      if (s.w[e0] < 1 && s.reste[e0] <= 0 && s.t - s.evalT[e0] >= g.attente * s.T) trouvees.push([e0, "divagation"]);
      return;
    }
    if (jamaisEssayee(s, depart, x)) {
      const e = essayer(s, depart, x, "divagation");
      sortie.essai = [depart, x]; sortie.trouvee = e >= 0;
      if (e >= 0) { poser(s, e); trouvees.push([e, "divagation"]); return; }
    }
    if (s.pCreer > 0 && s.r() < s.pCreer) {
      const z = creer(s, Array.from(new Set(pasMarche)), depart, x, "divagation", idees);
      if (z >= 0) { sortie.essai = [depart, x]; sortie.idee = z; }
    }
  }

  /* R6 — explorer : un essai que personne ne demande, entre deux notions quelconques, idées comprises. */
  function explorer(s, trouvees, idees, sortie) {
    const o = s.o, g = s.g, m = s.monde, n = s.n, nb = n + s.crees.length, prise = (x) => (x < n ? x : s.crees[x - n]);
    for (let k = 0; k < 8; k++) {
      let i;
      if (o.curiosite) {                                              // curiosité : la première notion est prise dans un domaine d'autant plus volontiers qu'il intrigue
        let tot = 0, d = 0;
        for (let x = 0; x < m.D; x++) tot += 1 + g.gainCuriosite * curiosite(s, x);
        for (let tir = s.r() * tot; d < m.D - 1; d++) { tir -= 1 + g.gainCuriosite * s.cur[d]; if (tir <= 0) break; }
        i = d * m.P + Math.floor(s.r() * m.P);
      } else i = prise(Math.floor(s.r() * nb));
      const j = prise(Math.floor(s.r() * nb));
      if ((i < n && !m.tenue[i]) || (j < n && !m.tenue[j])) continue;   // une notion d'un savoir pas encore apprise n'existe pas pour lui
      if (domDe(s, i) === domDe(s, j) || !jamaisEssayee(s, i, j)) continue;
      const e = essayer(s, i, j, "exploration");
      sortie.essai = [i, j]; sortie.trouvee = e >= 0;
      if (e >= 0) { poser(s, e); trouvees.push([e, "exploration"]); }
      else if (s.pCreer > 0 && s.r() < s.pCreer) { const z = creer(s, [i, j], i, j, "exploration", idees); if (z >= 0) sortie.idee = z; }
      return;
    }
  }

  /* R11 — la jauge d'ébullition. Elle lit cinq signes de l'activité qui cherche et qui invente, lissés sur quelques tours :
       agitation    la part de l'effort passée en activité libre (tâtonner, explorer, divaguer, créer)
       naissances   les notions nouvelles, par tour et pour 100 notions
       trouvailles  les liaisons trouvées, par tour et pour 100 notions
       chantiers    les chantiers ouverts, par tour et pour 100 notions
       étonnement   la part des articulations nouvelles, ou qui coûtent tout autre chose que la dernière fois
     Chaque signe est noté de 0 à 1 : x / (x + sa référence), soit 0,5 quand il est à sa référence, 0,75 au triple, 0,25 au tiers.
     La jauge est la moyenne pondérée de ces notes, de 0 à 100. Elle ne change rien par elle-même : c'est une lecture.
     La pondération (si elle est en service) tient la jauge près du niveau visé : au-dessus, elle tempère toute la part libre ;
     en dessous, elle la relance. */
  const SIGNES = ["agitation", "naissances", "trouvailles", "chantiers", "etonnement"];
  function jauger(s, surprises, articulations) {
    const o = s.o, g = s.g, st = s.stats, L = s.ebL, V = s.ebV, T = s.T;
    const libre = st.effortTatonnement + st.effortExploration + st.effortDivagation, total = st.effortTaches + libre + st.effortChantier + st.effortEvaluation + st.effortLargeur + st.effortForfait;
    const nees = st.creations.tatonnement + st.creations.exploration + st.creations.divagation + st.creations.indice, trouvees = st.trouvees.tatonnement + st.trouvees.exploration + st.trouvees.divagation + st.trouvees.indice;
    const k = Math.max(1 / (g.tauEbullition * T), 1 / (s.t + 1));          // au tout début, une simple moyenne ; ensuite, un lissage sur quelques tours
    L.libre += (libre - V.libre - L.libre) * k; L.total += (total - V.total - L.total) * k;
    L.naissances += (nees - V.naissances - L.naissances) * k; L.trouvailles += (trouvees - V.trouvailles - L.trouvailles) * k; L.chantiers += (st.chantiers - V.chantiers - L.chantiers) * k;
    L.surprises += (surprises - L.surprises) * k; L.articulations += (articulations - L.articulations) * k;
    V.libre = libre; V.total = total; V.naissances = nees; V.trouvailles = trouvees; V.chantiers = st.chantiers;
    const X = s.ebX, parTour = (T * 100) / tenues(s);
    X.agitation = L.total > 1e-12 ? L.libre / L.total : 0; X.naissances = L.naissances * parTour; X.trouvailles = L.trouvailles * parTour; X.chantiers = L.chantiers * parTour;
    X.etonnement = L.articulations > 1e-12 ? L.surprises / L.articulations : 0;
    let somme = 0, poids = 0;
    for (const q of SIGNES) {
      const p = Math.max(0, +o.poidsEbullition[q] || 0), ref = g.refEbullition[q], x = Math.max(0, X[q]), note = x / (x + ref);
      s.ebS[q] = note; somme += p * note; poids += p;
      st.eb[q] += note; st.ebBrut[q] += x;
    }
    if (!(poids > 0)) { s.ebullition = 0; s.temp = 1; return; }          // aucun signe ne pèse : la jauge ne lit rien, et la pondération ne fait rien
    s.ebullition = (100 * somme) / poids;
    st.ebullition += s.ebullition;
    if (s.t > 10 * T && s.ebullition > st.ebMax) st.ebMax = s.ebullition;
    const ecart = o.niveauEbullition - s.ebullition, tol = Math.max(0, o.toleranceEbullition);
    if (Math.abs(ecart) > tol) st.ebHors++;
    // la pondération : au-delà de la tolérance, la part libre est tempérée ou relancée, d'autant plus vite que l'écart est grand
    if (!o.ponderation) s.temp = 1;
    else if (Math.abs(ecart) > tol) s.temp = Math.max(g.tempMin, Math.min(g.tempMax, s.temp * Math.exp((g.gainPonderation * (ecart - Math.sign(ecart) * tol)) / (100 * T))));
  }

  const UN = { tatonnement: 1, exploration: 1, divagation: 1, creation: 1 };
  /* Un pas du système, pour un événement du monde. */
  function pas(s, ev) {
    const o = s.o, g = s.g, n = s.n, m = s.monde, st = s.stats, T = s.T;
    // Les besoins nés des domaines que le système a formés : lui seul les a. À ce pas, il pense à l'un d'eux plutôt qu'à la pensée
    // que le monde présente, en proportion de leur poids parmi tous ses besoins. Le monde, lui, garde la même histoire pour tous.
    const qp = s.propres.length ? besoinPropre(s) : null;
    const t = qp ? { notions: qp.notions, liens: qp.liens, dmax: qp.dmax, nd: qp.nd, a: qp.a, b: qp.b, type: "propre", id: qp.id, focal: false, zone: qp.zone, savoir: -1, propre: qp.ne } : ev.tache;
    const L = t.notions, A = t.liens, trouvees = [], idees = [];
    // Couche 3 — la part libre du moment : le réglage de départ, multiplié par la dose du contexte (dosage), par ce que
    // le système a appris de chaque forme (méta-apprentissage) et, s'il tient sa jauge d'ébullition à un niveau, par la pondération.
    const dose0 = o.dosage ? s.dose : 1, temp = o.ponderation ? s.temp : 1, D0 = dose0 * temp, M = o.metaapprentissage ? s.mult : UN;
    const pTat = Math.min(1, o.tatonnement * D0 * M.tatonnement), pExp = Math.min(1, o.exploration * D0 * M.exploration), pDiv = Math.min(1, o.divagation * D0 * M.divagation);
    s.pCreer = Math.min(1, o.creation * M.creation * temp);
    // ce que le pas renvoie : la pensée (ses notions, ses articulations), le chemin pris par chaque articulation, et l'activité libre
    const sortie = { notions: L, articulations: A, trajets: [], chemin: [], liens: [], passages: 0, effort: 0, type: t.type, focal: t.focal, essai: null, trouvee: false, idee: -1, marche: null, detour: false, entretien: 0 };
    // ce que le métier vient d'apprendre entre dans le réseau avant la pensée du moment
    if (ev.apprises) { for (const z of ev.apprises) apprendre(s, z); sortie.apprises = ev.apprises; }
    sortie.savoir = t.savoir >= 0 ? t.savoir : -1;                     // la pensée est-elle née d'une notion apprise ?
    if (qp) { sortie.propre = qp.ne; sortie.tache = t; }               // ou d'un domaine nouveau ? Alors elle n'est pas celle que le monde présentait

    // un indice annonce un besoin (à tort ou à raison) : on cherche et on réexamine dès maintenant
    if (ev.indice && o.anticipation && o.projection) {
      const a = Math.min(ev.indice.a, ev.indice.b), b = Math.max(ev.indice.a, ev.indice.b), k = a * s.N + b;
      const ind = s.indices.get(k);
      if (ind) ind.nb++; else s.indices.set(k, { nb: 1, depuis: s.t, cout: null });
      chercher(s, a, b, "indice", g.essaisParIndice, trouvees, idees, null);
    }
    if (s.t % Math.max(1, Math.round(T)) === 0) {
      // plus tard, on vérifie si les indices disaient vrai : c'est ainsi que l'anticipation s'apprend
      let vrais = 0, juges = 0;
      for (const [k, ind] of s.indices) if (s.t - ind.depuis > (m.p.annonce + 12) * T) {
        const c = s.croyance.get(k);
        if (c && c.t > ind.depuis) vrais++;                           // le trajet annoncé s'est-il présenté depuis ?
        juges++; s.indices.delete(k);
      }
      if (juges) { s.pChapeau = (s.pChapeau * s.pPoids + vrais) / (s.pPoids + juges); s.pPoids = Math.min(60, s.pPoids + juges); }
      // un trajet vu une seule fois, il y a longtemps, est oublié
      for (const [k, c] of s.croyance) if (c.vues < 2 && s.t - c.t > 2 * s.tauC) s.croyance.delete(k);
      // R9 — méta-apprentissage : chaque forme d'activité libre est jugée sur ce qu'elle a rapporté (la valeur des chantiers
      // ouverts grâce à elle) et sur ce qu'elle a coûté, sur les derniers tours. Sa part monte ou descend de 10 %, sans jamais
      // passer sous la part réservée.
      if (o.metaapprentissage) {
        const E = { tatonnement: st.effortTatonnement, exploration: st.effortExploration, divagation: st.effortDivagation, creation: st.effortCreation };
        for (const k in s.mult) {
          s.accE[k] = 0.8 * s.accE[k] + (E[k] - s.vuE[k]); s.vuE[k] = E[k];
          s.accV[k] = 0.8 * s.accV[k] + s.nvV[k]; s.nvV[k] = 0;
          if (s.accE[k] > 1e-9) s.mult[k] = Math.max(g.partReservee, Math.min(g.multMax, s.mult[k] * (s.accV[k] > s.accE[k] ? 1.1 : 0.9)));
        }
      }
    }

    // R1 — la pensée : tenir ses notions ensemble, et faire chacune de ses articulations par le chemin le moins coûteux
    const pese = auJustePrix(s) && o.prixLargeur > 0 && s.t >= g.delaiReglage * T, c = prixPas(s);
    const vu = s._vu, genV = ++s._genV;                                 // les notions de la pensée, pour reconnaître celles qui ne font que passer
    for (let q = 0; q < L.length; q++) vu[L[q]] = genV;
    let parIdee = false, surprises = 0;
    for (let q = 0; q < A.length; q++) {
      const a = A[q][0], b = A[q][1], route = chemin(s, a, b, -1, false);
      sortie.effort += route.cout;
      const sorte = (a < n && b < n ? m.dom[a] === m.dom[b] : a >= n && b >= n) ? st.artInternes : st.artCroisees;   // deux notions créées d'une même pensée sont du même domaine nouveau
      sorte[0] += route.cout; sorte[1]++;
      s.so[a] += 1; s.so[b] += 1;                                       // les pensées reviennent à ces deux notions
      if (a < n) st.bouts[m.rang[a]]++;                                  // une notion créée n'a pas de rang
      if (b < n) st.bouts[m.rang[b]]++;
      if ((a < n && m.rang[a] === 1) || (b < n && m.rang[b] === 1)) st.artRang1++;
      sortie.trajets.push({ a, b, noeuds: route.noeuds, liens: route.liens, cout: route.cout });
      for (let x = 0; x < route.noeuds.length; x++) sortie.chemin.push(route.noeuds[x]);
      const cr = s.croyance.get(a < b ? a * s.N + b : b * s.N + a), dejaVu = !!cr;   // une articulation déjà rencontrée : elle revient
      // une articulation nouvelle, ou une articulation connue qui coûte tout autre chose que la dernière fois, surprend :
      // la jauge d'ébullition le compte, et la curiosité s'éveille pour ses domaines
      const inattendu = dejaVu && Math.abs(route.cout - cr.cout) > 0.2 * cr.cout;
      if (!dejaVu || inattendu) surprises++;
      if (o.curiosite) { if (!dejaVu) { eveiller(s, a, 1); eveiller(s, b, 1); } else if (inattendu) { eveiller(s, a, 0.5); eveiller(s, b, 0.5); } }
      croire(s, a, b, route.cout);
      // R2 — plasticité : ce qui a servi s'élargit, si sa largeur supplémentaire rapporte plus que son entretien
      for (let x = 0; x < route.liens.length; x++) {
        const e = route.liens[x];
        sortie.liens.push(e);
        if (x + 1 < route.liens.length) {                               // une notion traversée en chemin : elle traite ce passage
          const y = route.noeuds[x + 1]; s.ch[y] += 1; st.effortCarrefours += s.cn[y];
          if (vu[y] !== genV) { vu[y] = genV; st.passages++; sortie.passages++; if (y >= n) st.ideesTraversees++; }
        }
        usage(s, e); s.u[e] += 1; s.uLong[e] += 1;
        solidite(s, e); s.sol[e] += g.gainSol * (1 - s.sol[e]);          // R3 : une voie qui sert devient solide
        if (s.lb[e] >= n) parIdee = true;
        if (s.w[e] <= 0) st.improvisations++;
        if (!o.plasticite) continue;
        if (s.w[e] <= 0) regler(s, e, g.wNeuf);
        else if (!pese || rapporte(s, e) >= c) regler(s, e, s.w[e] + g.eta * (o.metaplasticite ? 1.5 - s.sol[e] : 1) * (1 - s.w[e] / g.wMax));   // métaplasticité : une voie neuve s'élargit vite, une voie solide lentement
      }
      // R6 — tâtonner : une articulation qui revient passe par d'autres notions, on cherche de quoi la raccourcir
      if (route.liens.length >= 2) {
        sortie.detour = true;
        if (pTat > 0 && dejaVu && s.r() < pTat) {
          if (a >= n || b >= n) { const e = connue(s, a, b); if (e !== undefined && s.w[e] < 1 && s.reste[e] <= 0 && s.t - s.evalT[e] >= g.attente * T) trouvees.push([e, "tatonnement"]); }   // un bout est une notion créée : si leur liaison est connue, on refait le calcul
          else if (m.dom[a] !== m.dom[b]) chercher(s, a, b, "tatonnement", 1, trouvees, idees, t);
          else { const e = lien(s, a, b); if (s.w[e] < 1 && s.reste[e] <= 0 && s.t - s.evalT[e] >= g.attente * T) trouvees.push([e, "tatonnement"]); }   // dans un domaine, la liaison directe est connue : on refait le calcul
        }
      }
    }
    const nbA = Math.max(1, A.length);
    st.effortTaches += sortie.effort; st.parType[t.type][0] += sortie.effort; st.parType[t.type][1]++;
    if (t.focal) { st.focal[0] += sortie.effort; st.focal[1]++; }
    { const z = st.parZone[t.zone || 0]; z[0] += sortie.effort; z[1] += A.length; z[2]++; }
    if (t.savoir >= 0) { const z = st.parSavoir; z[0] += sortie.effort; z[1] += A.length; z[2]++; }
    if (qp) { const z = st.parPropre; z[0] += sortie.effort; z[1] += A.length; z[2]++; }
    st.trajets += A.length; st.notionsReunies += L.length; st.domainesReunis += t.nd || 1; st.voiesParcourues += sortie.liens.length; st.surprises += surprises; st.degresMax += t.dmax || 0;
    // Couche 3 — dosage : quand les articulations coûtent plus cher que d'habitude, les chemins connus ne suffisent pas, et la part libre augmente
    const eff = sortie.effort / nbA;
    s.effC = s.effC < 0 ? eff : s.effC + (eff - s.effC) / T; s.effL = s.effL < 0 ? eff : s.effL + (eff - s.effL) / (16 * T);
    s.dose = o.dosage ? Math.max(g.doseMin, Math.min(g.doseMax, 1 + g.gainDose * (s.effC / s.effL - 1))) : 1;
    st.dose += dose0; st.temper += temp;
    if (parIdee) st.parIdee++;
    // les notions qui viennent de servir restent « actives » un moment : c'est d'elles que part la divagation
    for (const x of sortie.chemin) s.actifs.push(x);
    if (s.actifs.length > g.memoireActive) s.actifs.splice(0, s.actifs.length - g.memoireActive);

    // R6 — explorer et divaguer : la part libre est une part de l'activité. Pour chaque articulation de la pensée, une chance
    // d'essayer en plus une liaison que personne ne demande, et une chance de partir pour une marche libre le long des voies.
    for (let q = 0; q < A.length; q++) {
      if (pExp > 0 && s.r() < pExp) explorer(s, trouvees, idees, sortie);
      if (pDiv > 0 && s.r() < pDiv) divaguer(s, trouvees, idees, sortie);
    }

    // R5 — projection : chaque liaison trouvée ou réexaminée est évaluée ; si elle en vaut la peine, un chantier s'ouvre.
    // Une idée est jugée comme un pont : ses deux travées ensemble.
    if (o.projection) {
      for (const q of trouvees) considerer(s, q[0], q[1], true);
      for (const q of idees) if (s.cree.has(q[0]) && considererPont(s, q[0], q[1], q[2], q[3]) && o.articulation) articuler(s, q[0], q[1], q[2], q[3]);   // puis ses autres travées : une idée tient plus de deux notions
    } else for (const q of idees) if (s.cree.has(q[0])) {                // sans projection : l'idée laisse deux traces, le trafic dira si elles servent
      const e1 = lien(s, q[1], q[0]), e2 = lien(s, q[2], q[0]);
      poser(s, e1); poser(s, e2);
      if (s.w[e1] > 0 || s.w[e2] > 0) garder(s, q[0]);
    }
    // un domaine nouveau vient de se former, ou de recevoir une notion : ses notions iraient-elles ensemble ? Chaque liaison est jugée une fois
    if (s.aPeser.length) {
      const l = s.aPeser; s.aPeser = [];
      if (o.projection) for (const q of l) { const e = s.cree.has(q[0]) && s.cree.has(q[1]) ? connue(s, q[0], q[1]) : undefined; if (e !== undefined) considerer(s, e, s.cree.get(q[1]).forme, true); }
    }
    // les chantiers avancent, même sans trafic : c'est l'investissement anticipé
    if (s.chantiers.length) {
      const dwMax = g.rythmeChantier / T;
      for (let x = s.chantiers.length - 1; x >= 0; x--) {
        const e = s.chantiers[x], manque = s.cible[e] - s.w[e];
        if (manque < s.reste[e]) s.reste[e] = Math.max(0, manque);    // le trafic a déjà élargi la voie : il reste moins à construire
        const dw = Math.min(dwMax, s.reste[e]);
        s.reste[e] -= dw; st.effortChantier += g.coutChantier * dw;
        s.valeur[e] = 1; s.vT[e] = s.t;
        if (s.reste[e] <= 1e-9) { s.reste[e] = 0; s.cible[e] = 0; st.chantiersTermines++; s.chantiers[x] = s.chantiers[s.chantiers.length - 1]; s.chantiers.pop(); }
        regler(s, e, s.w[e] + dw, true);
      }
    }
    // les carrefours : relever la charge de chaque notion, et ce que coûte désormais sa traversée (même dans un réseau figé)
    if (s.t % Math.max(1, Math.round(g.periodeAjust * T)) === 0) carrefours(s);
    // R4 — entretien : régler ce qu'on garde, selon la règle choisie, rester sous le plafond, et payer pour ce qui reste
    if (o.plasticite) {
      const pa = Math.max(1, Math.round(g.periodeAjust * T)), pr = Math.max(1, Math.round(g.periodeRevue * T)), pret = s.t >= g.delaiReglage * T;
      if (s.t % pa === 0) {
        if (pret && o.prixLargeur > 0) { if (auJustePrix(s)) ajuster(s, pa); else if (o.econome) viser(s, pa); }
        contenir(s);
      }
      if (pret && o.fermeture && auJustePrix(s) && payant(s) && s.t % pr === 0) revue(s);
    }
    // sans réserve, une liaison trouvée qui n'a plus de voie est oubliée : il faudra la retrouver
    if (!o.reserve && s.t % 8 === 0) for (let e = s.m - 1; e >= 0; e--) if (!s.interne[e] && !s.depart[e] && s.w[e] <= 0 && s.reste[e] <= 0) oublier(s, e);
    // les notions créées qui ne servent à rien finissent par s'effacer
    if (s.crees.length && s.t % Math.max(1, Math.round(T / 2)) === 0) menage(s);
    const largeur = s.largeurTotale, routes = s.routes.length;
    sortie.entretien = prixPas(s) * largeur + forfaitPas(s) * routes;
    st.largeur += largeur; st.routes += routes; st.visee += limite(s); st.effortLargeur += prixPas(s) * largeur; st.effortForfait += forfaitPas(s) * routes;
    st.idees += s.crees.length; st.ideesReliees += s.reliees.length; st.satures += s.satures || 0; st.pleins += s.pleins || 0; st.domaines += s.nbDomaines; st.propres += s.propres.length;
    // R11 — la jauge d'ébullition lit ce pas, et la pondération règle la part libre du suivant
    jauger(s, surprises, A.length);
    sortie.ebullition = s.ebullition;
    st.etapes++; s.t++;
    s.dernier = sortie;
    return sortie;
  }

  /* Combien de routes partent des idées reliées au réseau ? Une idée à deux routes est un pont ; à trois ou plus, un nœud d'articulation. */
  function travees(s) {
    let somme = 0, max = 0, trois = 0, nb = 0;
    for (const z of s.crees) {
      let d = 0;
      for (const e of s.adj[z]) if (s.w[e] >= 1 || s.reste[e] > 0) d++;
      if (!d) continue;
      nb++; somme += d; if (d > max) max = d; if (d >= 3) trois++;
    }
    return { moyenne: nb ? somme / nb : 0, max, trois: nb ? trois / nb : 0, nb };
  }
  /* Ce que le réseau a fait des notions selon leur rang de centralité : combien de vraies routes elles gardent, quelle largeur,
     combien ont atteint leur limite de distribution. `rangs` : de…à, bornes comprises. */
  function parRang(s, de, a) {
    const m = s.monde;
    let nb = 0, routes = 0, largeur = 0, pleins = 0, max = 0;
    for (let i = 0; i < m.nP; i++) {                                  // les notions de la carte : dans un savoir, le rang est l'ordre où l'on apprend
      if (m.rang[i] < de || m.rang[i] > a) continue;
      let v = 0;
      for (const e of s.adj[i]) if (s.w[e] >= 1) v++;
      nb++; routes += v; largeur += s.lw[i]; if (v > max) max = v; if (s.lw[i] > s.o.capDistribution - 0.5) pleins++;
    }
    return { routes: nb ? routes / nb : 0, largeur: nb ? largeur / nb : 0, pleins: nb ? pleins / nb : 0, max };
  }
  /* Où sont les routes, selon le profil de celui qui pense ? Par zone (0 ailleurs, 1 alentours, 2 spécialité) : les routes
     (largeur 1 au moins) et leur largeur ; les notions, et celles qui ont atteint leur limite de distribution ; les paires de
     notions d'un même domaine qu'une route réunit. Une route compte dans la zone la moins spécialisée de ses deux bouts ;
     une route vers une idée, dans celle de la notion du monde qu'elle touche. `base` : les liens de base de la carte, et
     ceux qui ne sont plus que des sentiers. `appuis` : les liens d'une notion apprise à ses appuis, leur largeur, et ceux
     qui ne sont encore que des sentiers. Une notion d'un savoir pas encore apprise ne compte nulle part. */
  function parZone(s) {
    const m = s.monde, n = s.n, nP = m.nP, Z = [0, 1, 2].map(() => ({ routes: 0, largeur: 0, notions: 0, pleins: 0, internes: 0, domaines: 0, paires: 0 })), base = { nb: 0, sentiers: 0 }, appuis = { nb: 0, sentiers: 0, largeur: 0 };
    for (const e of s.routes) {
      const a = s.la[e], b = s.lb[e], w = s.w[e];
      if (s.depart[e] === 2) { if (b < nP) { base.nb++; if (w <= 1.05) base.sentiers++; } else { appuis.nb++; appuis.largeur += w; if (w <= 1.05) appuis.sentiers++; } }
      if (a >= n && b >= n) continue;
      const za = a < n ? m.zone[m.dom[a]] : 9, zb = b < n ? m.zone[m.dom[b]] : 9, z = Z[Math.min(za, zb)];
      z.largeur += w;
      if (w >= 1) { z.routes++; if (a < n && b < n && m.dom[a] === m.dom[b]) z.internes++; }
    }
    for (let i = 0; i < n; i++) { if (!m.tenue[i]) continue; const z = Z[m.zone[m.dom[i]]]; z.notions++; if (s.lw[i] > s.o.capDistribution - 0.5) z.pleins++; }
    for (let k = 0; k < m.D; k++) { let t = 0; for (let q = 0; q < m.P; q++) t += m.tenue[k * m.P + q]; if (!t) continue; const z = Z[m.zone[k]]; z.domaines++; z.paires += (t * (t - 1)) / 2; }
    // les idées reliées : la zone la moins spécialisée des notions du monde qu'une route leur réunit
    const idees = [0, 0, 0];
    for (const z of s.crees) {
      let zone = 9;
      for (const e of s.adj[z]) if (s.w[e] >= 1) { const y = s.la[e] === z ? s.lb[e] : s.la[e]; if (y < n && m.zone[m.dom[y]] < zone) zone = m.zone[m.dom[y]]; }
      if (zone <= 2) idees[zone]++;
    }
    return { zones: Z, base, appuis, idees };
  }
  /* Ce que le réseau a fait des notions apprises : combien de vraies routes chacune garde, quelle largeur, et combien de ces
     routes vont vers une notion du même savoir, vers la spécialité, ou plus loin. */
  function metier(s) {
    const m = s.monde, S = m.savoir, r = { notions: 0, routes: 0, largeur: 0, dedans: 0, specialite: 0, loin: 0 };
    if (!S) return r;
    for (let x = 0; x < S.total; x++) {
      if (!s.appris[x]) continue;
      const z = S.base + x;
      r.notions++; r.largeur += s.lw[z];
      for (const e of s.adj[z]) if (s.w[e] >= 1) { const y = s.la[e] === z ? s.lb[e] : s.la[e]; r.routes++; if (y < s.n && m.dom[y] === S.domaine) r.dedans++; else if (y < s.n && m.zone[m.dom[y]] === 2) r.specialite++; else r.loin++; }
    }
    return r;
  }
  /* Ce qu'une pensée coûterait au système, tel qu'il est : chacune de ses articulations par le chemin le moins coûteux.
     Rien n'est appris, rien n'est usé : c'est une question posée, pas un pas de plus. */
  function couter(s, pensee) {
    let e = 0;
    for (const l of pensee.liens) e += chemin(s, l[0], l[1], -1, false).cout;
    return e;
  }
  function interroger(s, liste) {
    let e = 0, a = 0;
    for (const q of liste) { e += couter(s, q); a += q.liens.length; }
    return { effort: e, articulations: a, parArticulation: a ? e / a : NaN, parQuestion: liste.length ? e / liste.length : NaN };
  }
  function bilan(s) {
    const st = s.stats, e = Math.max(1, st.etapes), moy = (x) => (x[1] ? x[0] / x[1] : NaN), tv = travees(s);
    const pz = parZone(s), largeurZ = Math.max(1e-9, pz.zones[0].largeur + pz.zones[1].largeur + pz.zones[2].largeur), mt = metier(s);
    let enDomaine = 0;
    for (const G of s.groupes.values()) if (G.ne >= 0) enDomaine += G.membres.length;
    const dn = entreMembres(s);
    const r1 = parRang(s, 1, 1), r23 = parRang(s, 2, 3), r4 = parRang(s, 4, 999), nbBouts = Math.max(1, 2 * st.trajets);
    const libre = (st.effortTatonnement + st.effortExploration + st.effortDivagation) / e, construction = (st.effortChantier + st.effortEvaluation + st.effortApprentissage) / e;      // apprendre une notion du métier, c'est construire ses deux premiers sentiers
    const entretien = (st.effortLargeur + st.effortForfait) / e, taches = st.effortTaches / e, total = taches + libre + construction + entretien;
    const somme = (o) => Object.values(o).reduce((a, b) => a + b, 0);
    return {
      // total : tout ce que le système dépense par pas
      total, taches, libre, construction, entretien, partLibre: libre / total,
      tatonnement: st.effortTatonnement / e, exploration: st.effortExploration / e, divagation: st.effortDivagation / e, creation: st.effortCreation / e,
      chantier: st.effortChantier / e, evaluation: st.effortEvaluation / e, largeurPayee: st.effortLargeur / e, forfait: st.effortForfait / e,
      interne: moy(st.parType.interne), transversale: moy(st.parType.transversale), inedite: moy(st.parType.inedite), recente: moy(st.parType.recente), focal: moy(st.focal),
      largeur: st.largeur / e, routes: st.routes / e, visee: st.visee / e,
      // la complexité des pensées : notions réunies, articulations, domaines touchés, notions de passage, voies par articulation, idées traversées
      notionsParDemande: st.notionsReunies / e, trajetsParDemande: st.trajets / e, domainesParDemande: st.domainesReunis / e, passagesParDemande: st.passages / e,
      voiesParArticulation: st.voiesParcourues / Math.max(1, st.trajets), ideesParDemande: st.ideesTraversees / e, effortParArticulation: st.effortTaches / Math.max(1, st.trajets),
      parArticulation: total / Math.max(1e-9, st.trajets / e),        // tout ce que le système dépense, rapporté à une articulation : la mesure qui se compare d'un monde à l'autre
      surprises: st.surprises / Math.max(1, st.trajets),
      // les notions centrales : à combien d'autres tient la notion la plus articulée d'une pensée, et quelle part des articulations passe par elle ;
      // la part des bouts d'articulation prise par la notion la plus centrale de chaque domaine, et par les trois premières ;
      // ce que le réseau en a fait, à la fin : routes gardées, largeur, part de celles qui ont atteint leur limite
      pivotParDemande: st.degresMax / e, partPivot: st.degresMax / Math.max(1, st.trajets), boutsRang1: st.bouts[1] / nbBouts, boutsRang3: (st.bouts[1] + st.bouts[2] + st.bouts[3]) / nbBouts, partRang1: st.artRang1 / Math.max(1, st.trajets),
      routesRang1: r1.routes, routesRang23: r23.routes, routesAutres: r4.routes, routesMaxRang1: r1.max, largeurRang1: r1.largeur, largeurAutres: r4.largeur, pleinsRang1: r1.pleins,
      coutInterne: moy(st.artInternes), coutCroisee: moy(st.artCroisees), partCroisees: st.artCroisees[1] / Math.max(1, st.trajets),   // ce que coûte une articulation dans un domaine, et entre deux domaines ; part de ces dernières
      // les idées comme articulations : travées ouvertes en plus des deux premières à la naissance, et nombre de routes des idées reliées, à la fin
      traveesNaissance: st.traveesNaissance, traveesParIdee: tv.moyenne, traveesMax: tv.max, ideesATrois: tv.trois,
      // R11 — la jauge d'ébullition : sa moyenne, son plus haut niveau, la part du temps passée loin du niveau visé, la pondération moyenne ; puis chaque signe (note sur 100, et valeur brute)
      ebullition: st.ebullition / e, ebMax: st.ebMax, ebHors: st.ebHors / e, temperance: st.temper / e,
      ebAgitation: (100 * st.eb.agitation) / e, ebNaissances: (100 * st.eb.naissances) / e, ebTrouvailles: (100 * st.eb.trouvailles) / e, ebChantiers: (100 * st.eb.chantiers) / e, ebEtonnement: (100 * st.eb.etonnement) / e,
      brutAgitation: st.ebBrut.agitation / e, brutNaissances: st.ebBrut.naissances / e, brutTrouvailles: st.ebBrut.trouvailles / e, brutChantiers: st.ebBrut.chantiers / e, brutEtonnement: st.ebBrut.etonnement / e,
      essais: somme(st.essais), trouvees: somme(st.trouvees),
      essaisTatonnement: st.essais.tatonnement + st.essais.indice, essaisExploration: st.essais.exploration, essaisDivagation: st.essais.divagation,
      trouveesTatonnement: st.trouvees.tatonnement + st.trouvees.indice, trouveesExploration: st.trouvees.exploration, trouveesDivagation: st.trouvees.divagation,
      chantiersTatonnement: st.chantiersPar.tatonnement, chantiersExploration: st.chantiersPar.exploration, chantiersDivagation: st.chantiersPar.divagation,
      chantiersIndice: st.chantiersPar.indice, chantiersReserve: st.chantiersPar.reserve,
      // les notions créées : combien sont nées, combien ont reçu une voie, combien vivent en moyenne, quelle part des demandes passe par l'une d'elles
      creations: somme(st.creations), creationsTatonnement: st.creations.tatonnement, creationsExploration: st.creations.exploration, creationsDivagation: st.creations.divagation,
      gardees: somme(st.gardees), gardeesTatonnement: st.gardees.tatonnement, gardeesExploration: st.gardees.exploration, gardeesDivagation: st.gardees.divagation,
      idees: st.idees / e, ideesReliees: st.ideesReliees / e, parIdee: st.parIdee / e, effaces: st.effaces, ponts: st.ponts, articulations: st.articulations,
      marches: st.marches, oublis: st.oublis, reexamens: st.reexamens, chantiers: st.chantiers, fermetures: st.fermetures, elaguees: st.elaguees, improvisations: st.improvisations, projections: st.projections,
      pChapeau: s.pChapeau,
      // la régulation : dose moyenne, parts apprises (à la fin), confiance dans ses projections
      dose: st.dose / e, multTatonnement: s.mult.tatonnement, multExploration: s.mult.exploration, multDivagation: s.mult.divagation, multCreation: s.mult.creation,
      calib: s.calib, calibrations: st.calibrations, renoncements: st.renoncements,
      // les carrefours : effort dû à leur charge, par pas ; nombre moyen de notions chargées au-delà de leur capacité
      encombrement: st.effortCarrefours / e, satures: st.satures / e, pleins: st.pleins / e,
      // qui pense : selon la zone de la pensée (spécialité, alentours, ailleurs), sa part des pensées et ce que coûte une de ses articulations ;
      // puis, à la fin, où sont les routes : part de la largeur dans chaque zone, largeur par notion, notions qui ont atteint leur limite,
      // part des paires de notions d'un même domaine qu'une route réunit ; et les liens de base qui ne sont plus que des sentiers
      partSpecialite: st.parZone[2][2] / e, partAlentours: st.parZone[1][2] / e, partAilleurs: st.parZone[0][2] / e,
      coutSpecialite: moy(st.parZone[2]), coutAlentours: moy(st.parZone[1]), coutAilleurs: moy(st.parZone[0]),
      largeurSpecialite: pz.zones[2].largeur / largeurZ, largeurAlentours: pz.zones[1].largeur / largeurZ, largeurAilleurs: pz.zones[0].largeur / largeurZ,
      largeurParNotionSpecialite: pz.zones[2].notions ? pz.zones[2].largeur / pz.zones[2].notions : NaN, largeurParNotionAilleurs: pz.zones[0].notions ? pz.zones[0].largeur / pz.zones[0].notions : NaN,
      pleinsSpecialite: pz.zones[2].notions ? pz.zones[2].pleins / pz.zones[2].notions : NaN,
      densiteSpecialite: pz.zones[2].paires ? pz.zones[2].internes / pz.zones[2].paires : NaN, densiteAilleurs: pz.zones[0].paires ? pz.zones[0].internes / pz.zones[0].paires : NaN,
      baseSentiers: pz.base.sentiers, baseRoutes: pz.base.nb,
      // les idées reliées, à la fin : la part de celles qui ne relient que des notions de la spécialité ou de ses alentours
      ideesTerritoire: pz.idees[0] + pz.idees[1] + pz.idees[2] ? (pz.idees[1] + pz.idees[2]) / (pz.idees[0] + pz.idees[1] + pz.idees[2]) : NaN,
      // ce qu'un métier apprend : les notions apprises, à la fin ; la part des pensées nées d'une notion apprise, et ce que coûte une de
      // leurs articulations ; l'effort d'apprendre, par pas ; puis ce que le réseau en a fait : routes et largeur par notion apprise,
      // part de ces routes qui restent dans le savoir, vont à la spécialité, ou plus loin ; et les appuis qui ne sont encore que des sentiers
      apprises: s.apprises, partMetier: st.parSavoir[2] / e, coutMetier: moy(st.parSavoir), apprentissage: st.effortApprentissage / e,
      routesMetier: mt.notions ? mt.routes / mt.notions : NaN, largeurMetier: mt.notions ? mt.largeur / mt.notions : NaN,
      routesMetierDedans: mt.routes ? mt.dedans / mt.routes : NaN, routesMetierSpecialite: mt.routes ? mt.specialite / mt.routes : NaN, routesMetierLoin: mt.routes ? mt.loin / mt.routes : NaN,
      appuis: pz.appuis.nb, appuisSentiers: pz.appuis.sentiers, appuisLargeur: pz.appuis.nb ? pz.appuis.largeur / pz.appuis.nb : NaN,
      // les domaines nés des créations : combien se sont formés, combien se sont défaits, combien sont là en moyenne et à la fin, et combien de notions ils réunissent alors
      domainesNes: st.domainesNes, domainesDissous: st.domainesDissous, domaines: st.domaines / e, domainesFin: s.nbDomaines, notionsEnDomaine: enDomaine,
      // les besoins nés dans ces domaines : combien sont nés, combien vivent en moyenne et à la fin ; la part des pensées qui en viennent et ce que coûte
      // une de leurs articulations ; puis ce que le réseau a fait de ces domaines, à la fin : les paires de leurs notions, celles qu'une route réunit, leur largeur
      besoinsPropresNes: st.propresNes, besoinsPropres: st.propres / e, besoinsPropresFin: s.propres.length, partPropre: st.parPropre[2] / e, coutPropre: moy(st.parPropre),
      coutMonde: (st.effortTaches - st.parPropre[0]) / Math.max(1, st.trajets - st.parPropre[1]),      // ce que coûte une articulation d’une pensée que le monde demande, celles-là mises à part
      pairesDomaines: dn.paires, routesDomaines: dn.routes, largeurDomaines: dn.routes ? dn.largeur / dn.routes : NaN,
    };
  }
  function classes(s) {
    const c = { trace: 0, sentier: 0, route: 0, renforcee: 0, autoroute: 0, largeur: s.largeurTotale, routes: s.routes.length, connues: 0, enReserve: 0, chantiers: s.chantiers.length, domaines: s.nbDomaines, apprises: s.apprises, propres: s.propres.length,
      idees: s.crees.length, ideesReliees: 0, limite: limite(s), plafond: plafondDe(s) };
    for (const e of s.routes) { const w = s.w[e]; if (w < 0.75) c.trace++; else if (w < 1.5) c.sentier++; else if (w < 2.5) c.route++; else if (w < 3.5) c.renforcee++; else c.autoroute++; }
    for (let e = 0; e < s.m; e++) if (!s.interne[e] && !s.depart[e]) { c.connues++; if (s.w[e] < 1 && s.reste[e] <= 0) c.enReserve++; }
    for (const z of s.crees) if (aDesVoies(s, z)) c.ideesReliees++;
    return c;
  }

  /* Les variantes que l'on compare : le modèle complet, puis le même, privé d'un mécanisme ou réglé autrement. */
  const SANS_LIBRE = { tatonnement: 0, exploration: 0, divagation: 0 };
  const SANS_REGULATION = { dosage: false, curiosite: false, metacognition: false, metaapprentissage: false, metaplasticite: false, ponderation: false };
  const VARIANTES = [
    { id: "complet", nom: "Modèle complet", o: {} },
    { id: "sans-creation", nom: "Sans création de notions", o: { creation: 0 } },
    { id: "creation-libre", nom: "Sans création en tâtonnant", o: { creationParTatonnement: false } },
    { id: "idees-ponts", nom: "Idées simples ponts à la naissance", o: { articulation: false } },
    { id: "sans-domaines", nom: "Sans domaines nés des créations", o: { domainesNouveaux: false } },
    { id: "sans-besoins-domaines", nom: "Sans besoins dans les domaines nouveaux", o: { besoinsDomaines: false } },
    { id: "sans-divagation", nom: "Sans divagation", o: { divagation: 0 } },
    { id: "sans-exploration", nom: "Sans exploration au hasard", o: { exploration: 0 } },
    { id: "sans-tatonnement", nom: "Sans tâtonnement", o: { tatonnement: 0 } },
    { id: "habitudes", nom: "Sans aucune activité libre", o: Object.assign({}, SANS_LIBRE, { anticipation: false }) },
    { id: "sans-anticipation", nom: "Sans anticipation", o: { anticipation: false } },
    { id: "sans-reserve", nom: "Sans réserve", o: { reserve: false } },
    { id: "sans-projection", nom: "Sans projection ni chantiers", o: { projection: false, reserve: false, anticipation: false } },
    { id: "sans-fermeture", nom: "Sans fermeture de routes", o: { fermeture: false } },
    { id: "base-fermable", nom: "Liens de base qui peuvent se fermer", o: { baseOuverte: false } },
    { id: "sans-carrefours", nom: "Sans limite aux carrefours", o: { carrefours: false } },
    { id: "sans-consolidation", nom: "Sans consolidation", o: { consolidation: false } },
    { id: "sans-regulation", nom: "Sans aucune régulation", o: SANS_REGULATION },
    { id: "sans-dosage", nom: "Sans dosage selon le contexte", o: { dosage: false } },
    { id: "sans-metaapprentissage", nom: "Sans méta-apprentissage", o: { metaapprentissage: false } },
    { id: "sans-curiosite", nom: "Sans curiosité", o: { curiosite: false } },
    { id: "sans-metacognition", nom: "Sans métacognition", o: { metacognition: false } },
    { id: "sans-metaplasticite", nom: "Sans métaplasticité", o: { metaplasticite: false } },
    { id: "sans-ponderation", nom: "Sans pondération de l’ébullition", o: { ponderation: false } },
    { id: "proportionnel", nom: "Entretien : érosion proportionnelle", o: { entretien: "proportionnel" } },
    { id: "selectif", nom: "Entretien : priorité à l’usage", o: { entretien: "selectif" } },
    { id: "egal", nom: "Entretien : la même largeur pour toutes", o: { entretien: "egal" } },
    { id: "elagage", nom: "Entretien : élagage dur", o: { entretien: "elagage" } },
    { id: "fige", nom: "Réseau figé", o: Object.assign({ plasticite: false, projection: false, reserve: false, anticipation: false }, SANS_LIBRE) },
  ];

  /* Une expérience complète : une graine, une variante, une durée en tours. */
  function experience(graine, optionsSysteme, optionsMonde, tours, regles, sondes) {
    const m = creerMonde(graine, optionsMonde), s = creerSysteme(m, optionsSysteme, regles, graine), duree = Math.round(tours * m.tour);
    // Des questions, posées avant et après : `sondes` = { nb, graine, listes: [{ id, profil }] }. Chaque liste est un jeu de pensées
    // nouvelles (quelconques, ou d'une spécialité) ; on relève ce que coûte une de leurs articulations, sans que le système apprenne.
    const jeux = sondes && sondes.listes ? sondes.listes.map((q) => ({ id: q.id, liste: questions(m, sondes.nb || 300, sondes.graine || graine, q.profil || null) })) : [];
    const avant = {};
    for (const j of jeux) avant[j.id] = interroger(s, j.liste).parArticulation;
    for (let t = 0; t < duree; t++) pas(s, evenement(m));
    const b = bilan(s);
    b.tour = m.tour; b.notions = m.savoir ? m.nP + m.savoir.apprises : m.n; b.naissances = m.naissances; b.besoins = m.habituelles;
    // ce que le métier a appris : quand la première et la dernière notion l'ont été (en tours), et les besoins qui vivent à la fin, dont ceux nés d'une notion apprise
    b.premiereApprise = m.savoir && m.savoir.dates.length ? m.savoir.dates[0] / m.tour : NaN; b.derniereApprise = m.savoir && m.savoir.apprises >= m.savoir.total && m.savoir.total ? m.savoir.dates[m.savoir.dates.length - 1] / m.tour : NaN;
    b.besoinsFin = m.taches.length; b.besoinsMetier = m.taches.filter((q) => q.savoir != null).length; b.pratique = m.savoir ? m.savoir.pratique / Math.max(1, m.t) : NaN;
    if (jeux.length) { b.questions = {}; b.questionsAvant = avant; for (const j of jeux) b.questions[j.id] = interroger(s, j.liste).parArticulation; }
    return b;
  }

  return { DEFAUTS, VARIANTES, SIGNES, creerMonde, carteAuHasard, evenement, possible, poidsDe, creerSysteme, pas, bilan, classes, nouvellesStats, experience, vitesse, hasard, chemin, examiner, rapporte, connue, usage, protection, trafic, prixPas, forfaitPas,
    ceder, limite, plafondDe, utilite, posDe, domDe, aDesVoies, unitesDe, communes, solidite, curiosite, travees, parRang, ampleurMoyenne, articulationsDe, tisser, degreMax, chargeDe: (s, i) => (s.ch[i] * s.T) / s.tauH, sollicitationsDe: (s, i) => (s.so[i] * s.T) / s.tauH,
    profilDe, zoneDe, parZone, penseeNouvelle, questions, couter, interroger, apprendre, tenues, metier, domainesNes, souche, racinesDe, entreMembres, besoinsDesDomaines };
});
