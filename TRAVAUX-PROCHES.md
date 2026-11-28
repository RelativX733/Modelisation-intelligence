# Travaux proches

Presque chaque idée du modèle a des parents : en neurosciences, en psychologie, en apprentissage automatique, et même chez un champignon. Ce document les rassemble, idée par idée, pour trois raisons : savoir ce qui est déjà connu, voir ce qui reste propre au modèle, et donner aux lecteurs des points d’appui pour le critiquer.

**Comment lire ce document.** Pour chaque idée : ce que dit le modèle, les travaux qui en sont proches (une ligne pour dire ce qu’ils apportent), puis ce qui diffère. Les références sont données par auteur, année, titre et revue ; elles sont en anglais, comme la plupart des originaux.

**Limites.** Cette liste a été établie par l’assistant qui a écrit la maquette, à partir de ses connaissances, sans revue systématique de la littérature. Elle n’est pas complète, et les travaux les plus récents y manquent sûrement. Relisez une référence avant de la citer. Si vous connaissez un travail qui devrait y être, ouvrez une discussion : c’est l’une des contributions les plus utiles (voir [`CONTRIBUTING.md`](CONTRIBUTING.md)).

## 1. Un réseau de routes qui s’élargit avec l’usage, et qui se paie

**Le modèle.** Ce qui sert s’élargit, ce qui ne sert plus rétrécit, et garder une route coûte un effort à chaque tour. La taille du réseau découle de ce prix au lieu d’être fixée d’avance (règles R1 à R4).

**Travaux proches.**

- *Le blob qui dessine un réseau de transport.* Tero, Kobayashi et Nakagaki (2007), « A mathematical model for adaptive transport network in path finding by true slime mold », *Journal of Theoretical Biology*. Puis Tero et al. (2010), « Rules for biologically inspired adaptive network design », *Science*. Un organisme unicellulaire, *Physarum polycephalum*, relie des sources de nourriture par des tubes : un tube parcouru par beaucoup de flux s’élargit, un tube délaissé s’amincit et disparaît. Placé sur une carte des villes autour de Tokyo, il dessine un réseau comparable au réseau ferré réel. **C’est sans doute le parent le plus direct de l’image des routes** : élargissement par l’usage, coût d’entretien, réseau qui s’organise sans plan d’ensemble.
- *Ce qui sert ensemble se renforce.* Hebb (1949), *The Organization of Behavior*. La règle fondatrice : deux neurones actifs ensemble renforcent leur connexion.
- *Le cerveau comme économie.* Bullmore et Sporns (2012), « The economy of brain network organization », *Nature Reviews Neuroscience*. Le câblage du cerveau est un compromis entre ce qu’il coûte (longueur, énergie) et ce qu’il permet (communication efficace). Attwell et Laughlin (2001), « An energy budget for signaling in the grey matter of the brain », *Journal of Cerebral Blood Flow and Metabolism*, chiffrent ce coût. Laughlin et Sejnowski (2003), « Communication in neuronal networks », *Science*, en tirent des principes d’organisation.
- *Faire payer chaque poids dans un réseau artificiel.* LeCun, Denker et Solla (1990), « Optimal Brain Damage », *NIPS*, et Han et al. (2015), « Learning both weights and connections for efficient neural networks », *NIPS* : retirer les connexions qui rapportent moins qu’elles ne coûtent. La régularisation L1, qui fait payer chaque poids, en est la forme la plus simple.
- *Recâbler en cours d’apprentissage.* Mocanu et al. (2018), « Scalable training of artificial neural networks with adaptive sparse connectivity inspired by network science », *Nature Communications* (méthode SET), et Evci et al. (2020), « Rigging the Lottery: Making All Tickets Winners », *ICML* (méthode RigL) : fermer des connexions faibles et en ouvrir de nouvelles pendant l’entraînement.
- *Réduire la nuit ce qui a grossi le jour.* Tononi et Cirelli (2006), « Sleep function and synaptic homeostasis », *Sleep Medicine Reviews* : l’éveil renforce les synapses, le sommeil les ramène à un niveau soutenable.

**Ce qui diffère.** Le blob et les réseaux artificiels élaguent : une connexion inutile disparaît. Le modèle distingue *déclasser* et *effacer* (garde-fou 2) : une route de base rétrécit jusqu’au sentier mais ne se ferme jamais. La maquette mesure d’ailleurs que les laisser se fermer ne change presque rien (−0,4 %), ce qui relativise ce garde-fou. Autre différence : le modèle sépare un prix à la largeur et un forfait par route, et la maquette compare cinq règles d’entretien (MAQUETTE.md, section 5).

## 2. Les carrefours ont des limites

**Le modèle.** Une notion ne peut traiter qu’un nombre limité de passages, ni entretenir plus d’une certaine largeur de voies (règle R10). Les notions centrales butent sur ces limites.

**Travaux proches.**

- *Des carrefours qui portent tout le trafic.* Van den Heuvel et Sporns (2011), « Rich-club organization of the human connectome », *Journal of Neuroscience* : quelques régions très reliées entre elles portent une grande part de la communication du cerveau, et coûtent cher.
- *Des experts qui ne peuvent pas tout prendre.* Shazeer et al. (2017), « Outrageously large neural networks: The sparsely-gated mixture-of-experts layer », *ICLR*, puis Fedus, Zoph et Shazeer (2022), « Switch Transformers », *Journal of Machine Learning Research*. Un aiguilleur envoie chaque élément vers quelques « experts » ; chaque expert a une capacité fixe, et ce qui dépasse est renvoyé ailleurs ou perdu. C’est presque littéralement un carrefour limité.

**Ce qui diffère.** Dans ces réseaux, la capacité est un réglage technique. Dans le modèle, elle est une contrainte qui façonne l’organisation : elle pousse à ouvrir d’autres routes autour d’une notion saturée.

## 3. Des notions centrales, autour desquelles tout s’organise

**Le modèle.** Dans chaque domaine, quelques notions sont centrales ; les pensées s’articulent autour d’elles et y reviennent sans cesse (règle R1, garde-fou 9).

**Travaux proches.**

- *La mémoire comme réseau de notions.* Collins et Quillian (1969), « Retrieval time from semantic memory », *Journal of Verbal Learning and Verbal Behavior*, puis Collins et Loftus (1975), « A spreading-activation theory of semantic processing », *Psychological Review* : les concepts forment un réseau, et l’activation se propage de proche en proche.
- *Des réseaux de mots où quelques mots portent tout.* Steyvers et Tenenbaum (2005), « The large-scale structure of semantic networks: Statistical analyses and a model of semantic growth », *Cognitive Science* : dans les réseaux d’associations entre mots, quelques mots sont reliés à énormément d’autres, et cette structure s’explique par la façon dont le vocabulaire s’acquiert.
- *Les mathématiques de ces réseaux.* Watts et Strogatz (1998), « Collective dynamics of “small-world” networks », *Nature* ; Barabási et Albert (1999), « Emergence of scaling in random networks », *Science*.
- *Le meilleur exemple d’une catégorie.* Rosch (1975), « Cognitive representations of semantic categories », *Journal of Experimental Psychology: General* : dans une catégorie, certains membres sont plus typiques que d’autres (le moineau est plus « oiseau » que le pingouin). Le rang des notions dans un domaine de la maquette en est une version simple.

**Ce qui diffère.** Ces travaux décrivent la structure. Le modèle en tire un coût : dans la maquette, une pensée coûte 12 % de moins dans un monde à notions centrales que dans un monde où toutes se valent.

## 4. Une pensée est une toile, pas un trait entre deux points

**Le modèle.** Une pensée tient plusieurs notions à la fois et les articule entre elles (fonction Assemblage). Combien peut-elle en tenir (question ouverte 7) ?

**Travaux proches.**

- *Combien d’éléments à la fois.* Cowan (2001), « The magical number 4 in short-term memory: A reconsideration of mental storage capacity », *Behavioral and Brain Sciences* : la mémoire de travail tient environ quatre éléments, davantage s’ils sont regroupés. Une piste directe pour la question 7.
- *Un espace où les notions se rencontrent.* Baars (1988), *A Cognitive Theory of Consciousness*, puis Dehaene et Naccache (2001), « Towards a cognitive neuroscience of consciousness », *Cognition* : la théorie de l’espace de travail global, où des contenus venus de régions spécialisées sont mis en commun.
- *Chaque élément regarde tous les autres.* Vaswani et al. (2017), « Attention is all you need », *NIPS* : l’auto-attention des Transformers met en relation tous les éléments d’un contexte, ce que fait la toile d’une pensée.

**Ce qui diffère.** Le modèle fait de la toile l’unité de la circulation sur un réseau qui a un coût : chaque articulation emprunte des routes et use des carrefours. Les travaux cités ne relient pas la taille d’une pensée au coût du réseau qui la porte.

## 5. Une part de l’activité reste libre : explorer, divaguer, tâtonner

**Le modèle.** Le système consacre une part de son activité à chercher sans qu’on le lui demande. La curiosité en est le moteur (fonctions Exploration libre, Curiosité, Dosage de l’exploration).

**Travaux proches.**

- *Le dilemme de base.* March (1991), « Exploration and exploitation in organizational learning », *Organization Science* : exploiter ce qu’on sait ou chercher autre chose, et le danger de trop faire l’un ou l’autre.
- *Deux façons d’explorer.* Wilson et al. (2014), « Humans use directed and random exploration to solve the explore–exploit dilemma », *Journal of Experimental Psychology: General* : les humains explorent au hasard, mais aussi de façon dirigée, vers ce qu’ils connaissent mal. **Ce travail éclaire une mesure de la maquette qui contredit le modèle** : l’exploration au hasard n’y rapporte rien de mesurable, alors que tâtonner autour d’un problème qui revient est ce qui rapporte le plus. Dans un grand monde, une exploration sans direction a peu de chances de tomber juste.
- *La curiosité comme récompense.* Schmidhuber (1991), « A possibility for implementing curiosity and boredom in model-building neural controllers », *Proceedings of SAB* ; Oudeyer, Kaplan et Hafner (2007), « Intrinsic motivation systems for autonomous mental development », *IEEE Transactions on Evolutionary Computation* (la curiosité comme attrait pour ce qu’on est en train d’apprendre) ; Pathak et al. (2017), « Curiosity-driven exploration by self-supervised prediction », *ICML*.
- *Le cerveau au repos ne se repose pas.* Raichle et al. (2001), « A default mode of brain function », *PNAS* ; Christoff et al. (2016), « Mind-wandering as spontaneous thought: a dynamic framework », *Nature Reviews Neuroscience* : une activité spontanée, sans tâche, occupe une part importante du cerveau, et la divagation a sa propre dynamique.
- *Garder des pistes variées.* Mouret et Clune (2015), « Illuminating search spaces by mapping elites », *arXiv* (MAP-Elites) ; Ecoffet et al. (2021), « First return, then explore », *Nature* (Go-Explore) : garder une archive de solutions différentes plutôt que la seule meilleure, ce qui rejoint les pistes en réserve.

**Ce qui diffère.** Dans ces travaux, l’exploration sert un agent qui cherche une récompense. Dans le modèle, elle travaille sur le réseau lui-même : elle ouvre des routes, en prépare, et crée des notions.

## 6. Créer des notions, rapprocher ce qui est loin, trouver des problèmes

**Le modèle.** Quand un rapprochement direct est impossible, le système peut former une notion nouvelle qui fait le pont. L’exploration fait apparaître des questions que personne n’avait posées (fonctions Découverte et (Re)formulation).

**Travaux proches.**

- *La créativité comme association lointaine.* Mednick (1962), « The associative basis of the creative process », *Psychological Review* : être créatif, c’est relier des idées éloignées. Koestler (1964), *The Act of Creation*, parle de « bisociation » : la rencontre de deux cadres de pensée sans rapport. Fauconnier et Turner (2002), *The Way We Think*, décrivent comment deux concepts se fondent en un troisième.
- *Le réseau des esprits créatifs.* Kenett, Anaki et Faust (2014), « Investigating the structure of semantic networks in low and high creative persons », *Frontiers in Human Neuroscience* : le réseau de mots des personnes plus créatives est plus relié et moins découpé en blocs.
- *Ajouter un nœud là où ça manque.* Fritzke (1995), « A growing neural gas network learns topologies », *NIPS* : un réseau qui insère de nouvelles unités là où il commet le plus d’erreurs.
- *Trouver le problème avant de le résoudre.* Getzels et Csikszentmihalyi (1976), *The Creative Vision: A Longitudinal Study of Problem Finding in Art* : chez des étudiants en art, le temps passé à chercher quoi faire prédit mieux la qualité de l’œuvre que l’habileté à le faire.

**Ce qui diffère.** Dans la maquette, une notion créée a un prix et une portée limitée, et l’on mesure ce qu’elle rapporte : 5 % dans le monde de départ, beaucoup plus quand les domaines sont mal reliés.

## 7. Préparer d’avance, rejouer, consolider

**Le modèle.** Le système prépare des voies avant d’en avoir besoin, sur la foi d’indices, et protège ce qui a fait ses preuves (fonctions Anticipation et Consolidation).

**Travaux proches.**

- *Apprendre de ce qu’on imagine.* Sutton (1991), « Dyna, an integrated architecture for learning, planning, and reacting », *SIGART Bulletin* : un agent qui s’entraîne aussi sur des expériences simulées.
- *Rejouer ce qui servira.* Mattar et Daw (2018), « Prioritized memory access explains planning and hippocampal replay », *Nature Neuroscience* : le cerveau semble rejouer en priorité les souvenirs les plus utiles pour les choix à venir. **C’est très proche de l’anticipation du modèle**, qui prépare d’après l’utilité future attendue.
- *Deux mémoires, l’une rapide, l’autre lente.* McClelland, McNaughton et O’Reilly (1995), « Why there are complementary learning systems in the hippocampus and neocortex », *Psychological Review* : une mémoire apprend vite, l’autre intègre lentement, ce qui évite qu’un apprentissage écrase les précédents.
- *Protéger les acquis d’un réseau artificiel.* Kirkpatrick et al. (2017), « Overcoming catastrophic forgetting in neural networks », *PNAS* (méthode EWC).
- *Un cerveau qui prédit.* Friston (2010), « The free-energy principle: a unified brain theory? », *Nature Reviews Neuroscience* ; Clark (2013), « Whatever next? Predictive brains, situated agents, and the future of cognitive science », *Behavioral and Brain Sciences*.

**Ce qui diffère.** Ces travaux anticipent des actions ou des perceptions. Le modèle anticipe des *travaux sur le réseau* : il construit une route avant le trafic. La maquette mesure que cela paie (+10,5 % de dépense sans projection ni chantiers).

## 8. Une jauge d’ébullition, et un système qui règle lui-même son exploration

**Le modèle.** Le système mesure sa propre effervescence et la tient près d’un niveau visé : assez pour inventer, pas au point de tout disperser (fonction Jauge d’ébullition, règle R11).

**Travaux proches.**

- *Un thermostat d’exploration dans un réseau artificiel.* Haarnoja et al. (2018), « Soft Actor-Critic Algorithms and Applications », *arXiv* : la « température » d’exploration est réglée automatiquement pour tenir un niveau d’aléa visé. Le mécanisme est presque le même que la pondération.
- *Un régulateur chimique de l’exploration.* Aston-Jones et Cohen (2005), « An integrative theory of locus coeruleus–norepinephrine function: Adaptive gain and optimal performance », *Annual Review of Neuroscience* : un petit noyau du tronc cérébral ferait basculer le cerveau entre se concentrer sur la tâche et chercher ailleurs.
- *Un cerveau au bord du basculement.* Beggs et Plenz (2003), « Neuronal avalanches in neocortical circuits », *Journal of Neuroscience* : l’activité du cortex semble se tenir à un point critique, entre le calme et l’emballement.
- *Penser coûte, et il faut choisir quoi penser.* Russell et Wefald (1991), *Do the Right Thing: Studies in Limited Rationality* ; Lieder et Griffiths (2020), « Resource-rational analysis: Understanding human cognition as the optimal use of limited computational resources », *Behavioral and Brain Sciences*.

**Ce qui diffère.** La jauge réunit cinq signes (agitation, naissances, trouvailles, chantiers, étonnement) en une seule mesure. Les travaux cités règlent une seule quantité, ou décrivent un mécanisme biologique sans en faire une mesure. La maquette trouve que la pondération rapporte peu au bon réglage (0,5 %), mais beaucoup quand la part libre est réglée dix fois trop haut (6 %).

## 9. Se juger, apprendre à apprendre, régler sa propre plasticité

**Le modèle.** La couche de régulation : métacognition, méta-apprentissage, métaplasticité.

**Travaux proches.**

- *La métacognition.* Flavell (1979), « Metacognition and cognitive monitoring », *American Psychologist* ; Fleming et Dolan (2012), « The neural basis of metacognitive ability », *Philosophical Transactions of the Royal Society B*.
- *Apprendre à apprendre.* Finn, Abbeel et Levine (2017), « Model-agnostic meta-learning for fast adaptation of deep networks », *ICML* ; Wang et al. (2018), « Prefrontal cortex as a meta-reinforcement learning system », *Nature Neuroscience*.
- *La plasticité de la plasticité.* Bienenstock, Cooper et Munro (1982), « Theory for the development of neuron selectivity », *Journal of Neuroscience* ; Abraham et Bear (1996), « Metaplasticity: the plasticity of synaptic plasticity », *Trends in Neurosciences*. Le mot « métaplasticité » du modèle vient de là.

**Ce qui diffère.** Ces fonctions sont bien étudiées séparément ; MODELE.md le dit (section 12). Le modèle les place dans le même budget que tout le reste.

## 10. Spécialistes et généralistes

**Le modèle.** La maquette donne le même monde à un généraliste et à dix spécialistes (MAQUETTE.md, section 5.12).

**Travaux proches.**

- *Ce que voit un expert.* Chase et Simon (1973), « Perception in chess », *Cognitive Psychology* : un maître d’échecs voit des blocs de pièces là où un débutant voit des pièces isolées.
- *Experts et novices ne rangent pas les problèmes pareil.* Chi, Feltovich et Glaser (1981), « Categorization and representation of physics problems by experts and novices », *Cognitive Science* : l’expert classe par principe physique, le novice par ressemblance de surface.

**Ce qui diffère.** Ces travaux décrivent ce que sait l’expert. La maquette mesure ce que lui coûte son réseau : un spécialiste dépense de 10 à 14 % de moins qu’un généraliste dans le même monde, et laisse deux fois plus de liens de base se réduire à un sentier.

## Ce qui semble propre à ce travail

Pris un à un, presque tous les mécanismes du modèle ont des précédents, et ce document le montre. Ce qui paraît plus propre au modèle :

1. **Les mettre ensemble dans une seule économie.** Entretien, exploration, anticipation, création de notions et régulation puisent dans le même budget, et l’on mesure ce que chacun rapporte en le retirant, dans le même monde et avec les mêmes pensées. C’est aussi la question ouverte 6 : l’ensemble fait-il mieux que la somme des parties ?
2. **Faire travailler l’exploration et l’anticipation sur le réseau lui-même** : ouvrir des routes, en préparer, créer des notions, et pas seulement choisir des actions.
3. **Une jauge unique de l’ébullition, et sa pondération.**
4. **Une maquette où le monde a des noms** (Boulangerie, Physique, Calendrier) et une carte écrite à la main. Le défaut est connu : un autre l’aurait écrite autrement.

Ce qu’un lecteur averti pourra objecter : l’image des routes est très proche du modèle de Tero et al. ; plusieurs mécanismes « propres » ont des équivalents techniques (la pondération ressemble au réglage de température de Soft Actor-Critic) ; et la maquette ne contient ni neurones ni apprentissage de représentations. Elle teste des règles, pas une architecture.

## Ce qui manque à cette liste

Sûrement beaucoup. En particulier :

- les travaux récents (après 2023) sur la croissance et le recâblage des réseaux artificiels ;
- les modèles de la créativité en sciences cognitives computationnelles ;
- la géographie des transports et l’économie des réseaux, d’où vient l’image des routes ;
- tout travail qui aurait déjà réuni ces mécanismes dans un même modèle.

Si vous en connaissez un, ouvrez une discussion sur le dépôt.
