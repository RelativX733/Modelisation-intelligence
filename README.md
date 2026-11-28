# Intelligence exploratoire

Un modèle conceptuel de l’intelligence, sa représentation navigable en trois dimensions, et une maquette qui programme ses règles pour voir si elles tiennent debout.

Le modèle part d’une image : les connaissances forment un réseau de routes. Une pensée réunit plusieurs notions et les articule entre elles. Ce qui sert s’élargit, garder une route se paie, un carrefour a ses limites, et une part de l’activité reste libre pour chercher des liaisons, en préparer d’avance et former des notions nouvelles. Le but déclaré de ce travail est de réfléchir à ce que pourrait être un réseau de neurones artificiel bâti sur ces principes.

## Ce que contient ce dépôt

| Fichier | Contenu |
|---|---|
| [`intelligence-exploratoire-v2.html`](intelligence-exploratoire-v2.html) | La page. Quatre vues : le système (28 fonctions en trois couches), le réseau de routes, l’arbre d’une idée, et la maquette qui tourne en direct. À télécharger puis à ouvrir dans un navigateur. |
| [`MODELE.md`](MODELE.md) | Le modèle, en texte : définition, fonctions, boucles, liens, règles, questions ouvertes. |
| [`MAQUETTE.md`](MAQUETTE.md) | Ce que la maquette programme, ce qu’elle mesure, et ce qu’elle ne dit pas. |
| [`source/`](source) | Les sources. `modele.js` est la seule source de vérité du modèle ; `vocabulaire.js` est la carte du monde simulé ; `maquette.js` est le moteur ; `experiences.mjs` est le protocole de mesure. |
| [`archives/`](archives) | Les versions précédentes de la maquette, gardées avec leurs mesures. |

## La maquette, en deux mots

Un monde simulé de 960 notions, rangées en 80 domaines qui portent des noms : Boulangerie, Physique, Calendrier. Une carte écrite à la main dit quels domaines sont liés, et par quelles notions : la chimie tient à la physique par « molécule » et « masse ». Le monde demande des pensées ; le système les articule par le chemin le moins coûteux, entretient ses routes, et consacre une part de son activité à tâtonner, explorer, divaguer et créer des notions.

On retire ensuite un mécanisme à la fois, et on compare la dépense. La section 1 de [`MAQUETTE.md`](MAQUETTE.md) résume ce que cela donne.

**C’est un jouet.** Il ne dit pas si le modèle est vrai du cerveau. Il dit si ses règles tiennent debout une fois programmées, et dans quelles conditions chacune paie. Plusieurs mesures contredisent d’ailleurs le modèle, et le document le dit (sections 1 et 7). La carte du monde est écrite à la main : un autre la ferait autrement.

## Refaire la page et les mesures

Il faut Node.js (testé avec la version 24). Aucune dépendance à installer.

```
node source/build.mjs            régénère la page et les tableaux de MODELE.md
node source/serve.mjs            sert la page sur http://localhost:8765
node source/experiences.mjs      refait toutes les mesures (une demi-heure environ, sur douze processus)
```

Tout est déterministe : la même graine donne le même monde et la même histoire. La section 8 de [`MAQUETTE.md`](MAQUETTE.md) détaille les autres commandes, dont celles qui réécrivent les phrases chiffrées des documents à partir des mesures.

## Qui a fait quoi

Le modèle conceptuel est celui de l’auteur de ce dépôt. La page, la maquette, la carte du monde simulé et les mesures ont été écrites à sa demande par Claude, un assistant d’intelligence artificielle d’Anthropic.

Dans `MAQUETTE.md`, « je » désigne donc l’assistant, et « l’auteur du modèle » l’auteur du dépôt. Les choix de l’assistant y sont signalés comme tels : la carte, les réglages, les simplifications.
