# Contribuer

Merci de vous arrêter ici. Ce travail est un modèle conceptuel de l’intelligence et une maquette qui met ses règles à l’épreuve. Il a besoin de regards extérieurs pour s’améliorer : une critique argumentée vaut autant qu’une ligne de code.

*English speakers are welcome: write in English, you will get an answer.*

## Ce qui serait le plus utile

1. **Des critiques du modèle.** Une fonction qui manque, une règle qui ne tient pas, une boucle qui tourne à vide. Le modèle est dans [`MODELE.md`](MODELE.md) ; ses points faibles reconnus sont dans les sections 11 (« Questions ouvertes ») et 12 (« Ce qui est solide, ce qui ne l’est pas »).
2. **Des mesures qui contredisent le modèle.** Plusieurs mesures de la maquette ne vont pas dans le sens du modèle ([`MAQUETTE.md`](MAQUETTE.md), sections 1 et 7). Est-ce le modèle qui a tort, ou la façon dont la maquette le programme ?
3. **Des travaux proches.** Si une idée d’ici vous rappelle un article, une théorie ou un modèle existant (en neurosciences, en psychologie, en apprentissage automatique), dites-le, avec une référence. [`TRAVAUX-PROCHES.md`](TRAVAUX-PROCHES.md) rassemble ceux qu’on connaît déjà. C’est le meilleur moyen de voir ce qui est déjà connu et ce qui est neuf.
4. **Une autre carte du monde.** La carte du monde simulé (`source/vocabulaire.js`) est écrite à la main, et un autre l’aurait faite autrement. Une carte différente, ou une critique de celle-ci, aide à savoir si les résultats tiennent à la carte.
5. **Des erreurs dans la page.** Un texte peu clair, un affichage cassé, une vue qui ne se charge pas.

## Où écrire

- **Discussions** (onglet *Discussions* du dépôt) : pour le fond, les idées, les questions, les travaux proches. Rien n’y est trop vague.
- **Issues** : pour une erreur précise (dans la page, dans le code, dans un chiffre) ou une proposition précise.
- **Pull requests** : pour une correction ou un ajout que vous avez déjà fait. Pour un changement important, ouvrez d’abord une discussion, pour qu’on en parle avant que vous y passiez du temps.

## Modifier le code

Il faut Node.js (testé avec la version 24). Aucune dépendance à installer.

Quelques règles, parce qu’une partie des fichiers est générée :

- **`source/modele.js` est la seule source du modèle.** Ne modifiez pas à la main `intelligence-exploratoire-v2.html`, `modele.json`, ni les blocs `<!-- AUTO:... -->` de `MODELE.md` et `MAQUETTE.md` : ils sont réécrits par `node source/build.mjs`.
- **`source/vocabulaire.js` est la carte du monde.** `node source/check-vocabulaire.mjs` vérifie qu’elle est valide. Toute retouche de la carte change le monde simulé, donc toutes les mesures.
- **Les phrases chiffrées des documents** (entre les tableaux de `MAQUETTE.md`, et les passages « Dans la maquette » de `MODELE.md`) sortent des scripts de `source/lectures/`. Pour en changer une, modifiez le script, pas le document.
- **Les mesures complètes** (`node source/experiences.mjs`) prennent une demi-heure environ. `--rapide` fait un essai de quelques secondes. La section 8 de `MAQUETTE.md` détaille l’ordre des commandes après de nouvelles mesures.
- **Avant de proposer un changement**, lancez `node source/build.mjs` : il vérifie le modèle et la carte, puis refait la page. Ouvrez-la avec `node source/serve.mjs` (<http://localhost:8765>).
- **Tout est déterministe** : la même graine donne le même monde. Si un changement du moteur modifie un résultat, dites-le dans la pull request, avec l’ancien et le nouveau chiffre.

## Le ton

Les documents sont écrits en français simple, avec des exemples concrets plutôt que du vocabulaire technique. Le modèle raisonne par images (un réseau de routes, un carrefour, un arbre d’idées) : une critique qui part de ces images sera mieux comprise qu’une critique qui les remplace par du jargon.

En contribuant, vous acceptez que votre contribution soit publiée sous les licences du dépôt : MIT pour le code ([`LICENSE`](LICENSE)), CC BY 4.0 pour les textes ([`LICENSE-TEXTES.md`](LICENSE-TEXTES.md)).
