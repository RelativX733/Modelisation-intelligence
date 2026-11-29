# Exploratory intelligence

*Version française : [README.md](README.md)*

A conceptual model of intelligence, a navigable 3D view of it, and a toy simulation that programs its rules to see whether they hold up.

The model starts from one image: knowledge forms a road network. A thought brings several concepts together and links them to one another. Roads that get used grow wider, keeping a road costs effort, a crossroads can only handle so much, and part of the system's activity stays free to look for new connections, prepare them in advance and form new concepts. The stated aim of this work is to think about what an artificial neural network built on these principles could look like.

**[Open the page online](https://relativx733.github.io/Modelisation-intelligence/)**: nothing to install, it runs in the browser.

**Feedback is welcome**, criticism above all. See [Contributing](#contributing) below.

> **Language note.** The page and the documents (`MODELE.md`, `MAQUETTE.md`, `CONTRIBUTING.md`) are in French. This README is the only English text for now. Questions, discussions and issues in English are welcome and will be answered in English.

## What this repository contains

| File | Contents |
|---|---|
| [`intelligence-exploratoire-v2.html`](intelligence-exploratoire-v2.html) | The page. Four views: the system (28 functions in three layers), the road network, the tree of an idea, and the simulation running live. [Online here](https://relativx733.github.io/Modelisation-intelligence/), or download it and open it in a browser. |
| [`MODELE.md`](MODELE.md) | The model, in text: definition, functions, loops, links, rules, open questions. |
| [`MAQUETTE.md`](MAQUETTE.md) | What the simulation programs, what it measures, and what it does not tell. |
| [`TRAVAUX-PROCHES.md`](TRAVAUX-PROCHES.md) | Related work for each idea of the model, and how it differs (in French; the references are in English). |
| [`source/`](source) | The sources. `modele.js` is the single source of truth for the model; `vocabulaire.js` is the map of the simulated world; `maquette.js` is the engine; `experiences.mjs` is the measurement protocol. |
| [`archives/`](archives) | Earlier versions of the simulation, kept with their measurements. |

## The simulation in brief

A simulated world of 960 concepts, grouped into 80 named domains: Bakery, Physics, Calendar (the names are in French in the code and the page). A hand-written map says which domains are related, and through which concepts: chemistry connects to physics through "molecule" and "mass". The world asks for thoughts; the system links their concepts along the cheapest path, maintains its roads, and spends part of its activity on trial and error, exploring, wandering and creating new concepts.

You can also choose who is thinking: a generalist, who gets asked about everything, or a specialist, such as a baker, a teacher or a physicist, whose thoughts keep coming back to the same domains. One specialist does not hold the same concepts as another: through practice, each learns twelve concepts nobody else has (kneading, proofing and shaping for the baker), and these give rise to needs that only this specialist has.

The concepts the system creates carry a name that tells where they come from: "city lesson", born from "lesson" and a concept of the City domain. Several of them can form a new domain, which gives rise to needs that only this system has.

Then one mechanism at a time is removed, and the cost is compared. Section 1 of [`MAQUETTE.md`](MAQUETTE.md) sums up the results.

**It is a toy.** It does not say whether the model is true of the brain. It says whether its rules hold up once programmed, and under which conditions each one pays off. Several measurements actually contradict the model, and the document says so (sections 1 and 7). The world map is written by hand: someone else would have drawn it differently.

## Rebuilding the page and the measurements

You need Node.js (tested with version 24). No dependencies to install.

```
node source/build.mjs            rebuilds the page and the tables of MODELE.md
node source/serve.mjs            serves the page on http://localhost:8765
node source/experiences.mjs      reruns all measurements (about half an hour, on twelve processes)
```

Everything is deterministic: the same seed gives the same world and the same history. Section 8 of [`MAQUETTE.md`](MAQUETTE.md) details the other commands, including the ones that rewrite the documents' figures from the measurements.

## Who did what

The conceptual model is the work of the author of this repository. The page, the simulation, the map of the simulated world and the measurements were written at the author's request by Claude, an AI assistant made by Anthropic.

In `MAQUETTE.md`, "I" therefore refers to the assistant, and "the author of the model" to the author of the repository. The assistant's own choices are flagged as such: the map, the settings, the simplifications.

## Contributing

This work is looking for outside eyes. The most useful feedback:

- a critique of the model: a rule that does not hold, a missing function;
- a view on the measurements that contradict the model (sections 1 and 7 of [`MAQUETTE.md`](MAQUETTE.md)): is the model wrong, or the simulation?
- existing work that resembles these ideas, with a reference; [`TRAVAUX-PROCHES.md`](TRAVAUX-PROCHES.md) lists what is already known (for instance, the slime-mold transport networks of Tero et al., 2010, are very close to the road image);
- a different map of the simulated world, to see whether the results depend on this one.

For ideas and questions of substance, open a **discussion** (*Discussions* tab). For a specific error, open an **issue**. For a ready-made fix, open a **pull request**. The guide [`CONTRIBUTING.md`](CONTRIBUTING.md) (in French) explains how the repository is organized and which files are generated; in short, edit `source/modele.js` and `source/vocabulaire.js`, never the generated page or the `<!-- AUTO:... -->` blocks, and run `node source/build.mjs` before proposing a change.

## License

The code is under the [MIT](LICENSE) license. The texts (the model, the description of the simulation, the texts of the page) are under [CC BY 4.0](LICENSE-TEXTES.md): you may reuse and adapt them, crediting the author and this repository.
