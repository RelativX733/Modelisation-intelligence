/* ============================================================================
   INTELLIGENCE EXPLORATOIRE — moteur 3D et interface
   Lit MODELE (source/modele.js). Aucune donnée du modèle n'est écrite ici.
   ========================================================================== */
(function () {
  "use strict";
  const M = MODELE;

  /* ------------------------------------------------------------ outils */
  const NBSP = " ";
  const typo = (s) => String(s).replace(/ ([:;?!»])/g, NBSP + "$1").replace(/« /g, "«" + NBSP);
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const $ = (s, r) => (r || document).querySelector(s);
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function h(tag, attrs) {
    const e = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = typo(v);
      else if (k === "raw") e.textContent = v;
      else if (k === "style") e.style.cssText = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    for (let i = 2; i < arguments.length; i++) append(e, arguments[i]);
    return e;
  }
  function append(e, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach((k) => append(e, k)); return; }
    e.append(kid.nodeType ? kid : document.createTextNode(typo(kid)));
  }
  function sv(tag, attrs) {
    const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    for (let i = 2; i < arguments.length; i++) if (arguments[i]) e.append(arguments[i]);
    return e;
  }

  /* ------------------------------------------------------------ index du modèle */
  const F = new Map(M.fonctions.map((f) => [f.id, f]));
  const L = new Map(M.liens.map((l) => [l.id, l]));
  const B = new Map(M.boucles.map((b) => [b.id, b]));
  const S = new Map(M.strates.map((s) => [s.id, s]));
  const R = M.routes, A = M.arbre;
  const VILLE = new Map(R.villes.map((v) => [v.id, v]));
  const VOIE = new Map(R.voies.map((v) => [v.id, v]));
  const NOEUD = new Map(A.noeuds.map((n) => [n.id, n]));
  const SEG = new Map(A.segments.map((s) => [s.id, s]));
  const SEG_IN = new Map(A.segments.filter((s) => !s.critere && !s.apport && !s.pont).map((s) => [s.b, s]));
  const SCENES = { systeme: "Système", routes: "Réseau de routes", arbre: "Arbre d’une idée", maquette: "Maquette" };
  const N_ETAPES = { routes: R.etapes.length, arbre: A.etapes.length };
  const coutRoutes = R.etapes.map((_, i) => R.voies.reduce((s, v) => s + (v.l[i] === "e" ? 0.3 : v.l[i]), 0));
  const classeVoie = (w) => (w === "e" ? { nom: "Ébauche", texte: "Préparée en pensée, pas encore construite : un pari sur un besoin à venir." } : R.classes.find((c) => w <= c.max));
  const voieEntre = (a, b) => R.voies.find((v) => (v.a === a && v.b === b) || (v.a === b && v.b === a));
  const nomVille = (v, i) => (v.nomEtape && Object.keys(v.nomEtape).filter((k) => +k <= i).map((k) => v.nomEtape[k]).pop()) || v.nom;

  /* ------------------------------------------------------------ état */
  const reduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const st = { scene: "systeme", sel: null, boucle: null, tempo: "", etiq: "concepts", etape: { routes: 0, arbre: 0 }, tour: -1, anim: !reduced };

  const elStage = $("#stage"), elCanvas = $("#gl"), elLabels = $("#labels"), elTip = $("#tip");
  const elLegend = $("#legend"), elTools = $("#tools"), elPanel = $("#panel"), elHint = $("#hint");

  /* ==========================================================================
     MOTEUR 3D
     ========================================================================== */
  let THREE = null, renderer, scene3, camera, world, pMesh, ringSel, raycaster;
  const G = { ready: false, nodes: [], edges: [], labels: [], emitters: [], pulses: [], rings: [], extras: [], snap: true };
  const T = {};
  const cam = { theta: 0.36, phi: 1.22, r: 29, t: [0, 0, 0] };
  const CAMS = {
    systeme: { theta: 0.32, phi: 1.345, r: 33, t: [0.1, -0.4, 0] },
    routes: { theta: 0.2, phi: 1.12, r: 22.5, t: [0.4, -0.3, 1.0] },
    arbre: { theta: 0.3, phi: 1.36, r: 19.5, t: [-0.4, -0.3, 0.6] },
    maquette: { theta: 0.3, phi: 1.2, r: 84, t: [0, 0, 0] },
  };
  let camAnim = null, raf = 0, lastT = 0, clock = 0, stageW = 1, stageH = 1;
  const RAD = 7;

  function cssVar(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function readTheme() {
    for (const k of ["bg", "ink", "ink-2", "ink-3", "line-2", "a", "b", "c"]) T[k] = new THREE.Color(cssVar("--" + k) || "#888888");
    T.n = T["ink"];
  }
  const teinte = (k) => T[k] || T["ink-3"];

  /* ---- tubes à rayon variable, pleins ou en tirets ---- */
  function frames(curve, u0, u1, n) {
    const P = [], Tn = [], N = [], Bn = [];
    for (let i = 0; i <= n; i++) {
      const u = u0 + (u1 - u0) * (i / n);
      P.push(curve.getPointAt(u));
      Tn.push(curve.getTangentAt(u).normalize());
    }
    const t0 = Tn[0], ax = Math.abs(t0.x), ay = Math.abs(t0.y), az = Math.abs(t0.z);
    const ref = ax <= ay && ax <= az ? new THREE.Vector3(1, 0, 0) : ay <= az ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
    N[0] = new THREE.Vector3().crossVectors(t0, ref).normalize();
    Bn[0] = new THREE.Vector3().crossVectors(t0, N[0]).normalize();
    const v = new THREE.Vector3();
    for (let i = 1; i <= n; i++) {
      N[i] = N[i - 1].clone();
      v.crossVectors(Tn[i - 1], Tn[i]);
      if (v.length() > 1e-6) { v.normalize(); N[i].applyAxisAngle(v, Math.acos(clamp(Tn[i - 1].dot(Tn[i]), -1, 1))); }
      Bn[i] = new THREE.Vector3().crossVectors(Tn[i], N[i]).normalize();
    }
    return { P, N, B: Bn };
  }
  function makeTube(e) {
    const n = e.seg;
    if (!e.frames) e.frames = frames(e.curve, e.u0, e.u1, n);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array((n + 1) * RAD * 3), 3));
    const idx = [], segLen = e.len / n;
    for (let i = 0; i < n; i++) {
      if (e.dash) { const per = e.dash[0] + e.dash[1]; if ((((i + 0.5) * segLen) % per) > e.dash[0]) continue; }
      for (let j = 0; j < RAD; j++) {
        const a = i * RAD + j, b = i * RAD + ((j + 1) % RAD), c = (i + 1) * RAD + j, d = (i + 1) * RAD + ((j + 1) % RAD);
        idx.push(a, c, b, b, c, d);
      }
    }
    geo.setIndex(idx);
    e.idxCount = idx.length;
    if (e.geo) e.geo.dispose();
    e.geo = geo;
    if (e.mesh) e.mesh.geometry = geo;
    fillTube(e);
  }
  function fillTube(e) {
    const n = e.seg, fr = e.frames, pos = e.geo.attributes.position.array;
    for (let i = 0; i <= n; i++) {
      const r = e.r0 + (e.r1 - e.r0) * (i / n), P = fr.P[i], N = fr.N[i], Bn = fr.B[i];
      for (let j = 0; j < RAD; j++) {
        const a = (j / RAD) * Math.PI * 2, c = Math.cos(a) * r, s = Math.sin(a) * r, k = (i * RAD + j) * 3;
        pos[k] = P.x + c * N.x + s * Bn.x; pos[k + 1] = P.y + c * N.y + s * Bn.y; pos[k + 2] = P.z + c * N.z + s * Bn.z;
      }
    }
    e.geo.attributes.position.needsUpdate = true;
    e.geo.setDrawRange(0, Math.floor((e.draw * e.idxCount) / (RAD * 6)) * RAD * 6);
  }
  function trim(curve, ra, rb) {
    let u0 = 0, u1 = 1;
    const a = curve.getPointAt(0), b = curve.getPointAt(1);
    for (let i = 1; i < 70; i++) { const u = i / 140; if (curve.getPointAt(u).distanceTo(a) >= ra) { u0 = u; break; } }
    for (let i = 1; i < 70; i++) { const u = 1 - i / 140; if (curve.getPointAt(u).distanceTo(b) >= rb) { u1 = u; break; } }
    return [u0, u1];
  }

  /* ---- éléments ---- */
  function addNode(o) {
    const geo = o.shape === "cube" ? new THREE.BoxGeometry(1.5, 1.5, 1.5) : o.shape === "octa" ? new THREE.OctahedronGeometry(1.28, 0) : new THREE.SphereGeometry(1, 30, 20);
    const mat = new THREE.MeshLambertMaterial({ color: o.color.clone() });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(o.pos[0], o.pos[1], o.pos[2]);
    const n = { id: o.id, kind: o.kind, mesh, pos: mesh.position, r: o.r, s: o.r, sTo: o.r, op: 1, opTo: 1, color: o.color.clone(), data: o.data, label: null, pick: o.pick !== false, level: "n" };
    mesh.scale.setScalar(o.r);
    mesh.userData.node = n;
    world.add(mesh);
    G.nodes.push(n);
    if (o.label != null) n.label = addLabel({ text: o.label, node: n, prio: o.prio || 2, order: o.order });
    return n;
  }
  function addEdge(o) {
    const e = {
      id: o.id, kind: o.kind, data: o.data, curve: o.curve, u0: o.u0 || 0, u1: o.u1 == null ? 1 : o.u1,
      r0: o.r0, r1: o.r1 == null ? o.r0 : o.r1, dash: o.dash || null, draw: o.draw == null ? 1 : o.draw,
      op: o.op == null ? 1 : o.op, color: o.color.clone(), arrowKind: o.arrow || null, pick: o.pick !== false, level: "n", lit: false,
    };
    e.r0To = e.r0; e.r1To = e.r1; e.drawTo = e.draw; e.opTo = e.op; e.colorTo = e.color.clone();
    e.len = o.curve.getLength() * (e.u1 - e.u0);
    e.seg = e.dash ? clamp(Math.round(e.len / 0.055), 16, 420) : clamp(Math.round(e.len / 0.22), 10, 72);
    e.mat = new THREE.MeshBasicMaterial({ color: e.color.clone(), transparent: true, opacity: e.op, depthWrite: false });
    makeTube(e);
    e.mesh = new THREE.Mesh(e.geo, e.mat);
    e.mesh.frustumCulled = false;
    world.add(e.mesh);
    if (e.arrowKind) {
      const g = e.arrowKind === "dot" ? new THREE.SphereGeometry(0.62, 14, 10) : new THREE.ConeGeometry(0.55, 1.7, 12);
      e.arrow = new THREE.Mesh(g, e.mat);
      const p = o.curve.getPointAt(e.u1), tg = o.curve.getTangentAt(e.u1).normalize();
      e.arrowBase = p; e.arrowDir = tg;
      e.arrow.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tg);
      world.add(e.arrow);
      placeArrow(e);
    }
    e.samples = [];
    for (let i = 0; i <= 18; i++) e.samples.push(o.curve.getPointAt(e.u0 + (e.u1 - e.u0) * (i / 18)));
    G.edges.push(e);
    return e;
  }
  function placeArrow(e) {
    if (!e.arrow) return;
    const k = Math.max(0.105, e.r1 * 3.1);
    e.arrow.scale.setScalar(k);
    e.arrow.position.copy(e.arrowBase).addScaledVector(e.arrowDir, e.arrowKind === "dot" ? k * 0.5 : k * 0.8);
  }
  function setDash(e, dash) {
    const same = (!dash && !e.dash) || (dash && e.dash && dash[0] === e.dash[0] && dash[1] === e.dash[1]);
    if (same) return;
    e.dash = dash || null;
    e.seg = e.dash ? clamp(Math.round(e.len / 0.055), 16, 420) : clamp(Math.round(e.len / 0.22), 10, 72);
    e.frames = null;
    makeTube(e);
  }
  function addLabel(o) {
    const el = h("span", { class: "lab off " + (o.cls || "") });
    if (o.zone) { const i = h("i"); i.style.setProperty("--t", "var(--" + o.zone + ")"); el.append(i); }
    el.append(document.createTextNode(typo(o.text)));
    elLabels.append(el);
    // pour une étiquette posée en un point (sans nœud) : `pr` son rang de priorité, `rayon` la taille de ce qu'elle nomme (elle se place à côté),
    // `si` un test qui dit si elle doit se montrer ; `masque` la cache, `attenue` l'estompe
    const lab = { el, node: o.node || null, pos: o.pos || null, prio: o.prio || 2, fixed: !!o.zone, order: o.order || "b", w: el.offsetWidth, h: el.offsetHeight, text: o.text, cls: "off", shown: true, rect: null,
      pr: o.pr != null ? o.pr : null, rayon: o.rayon || 0, si: o.si || null, marge: o.marge || 0, masque: false, attenue: false };
    G.labels.push(lab);
    return lab;
  }
  function setLabelText(lab, text) {
    if (lab.text === text) return;
    lab.text = text;
    if (lab.el.lastChild) lab.el.lastChild.nodeValue = typo(text); else lab.el.append(document.createTextNode(typo(text)));
    lab.w = lab.el.offsetWidth; lab.h = lab.el.offsetHeight;
  }
  function addRing(node, inner, outer, opacity) {
    const m = new THREE.Mesh(new THREE.RingGeometry(inner, outer, 56), new THREE.MeshBasicMaterial({ color: T["ink-3"].clone(), transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false }));
    m.position.copy(node.pos);
    world.add(m);
    G.rings.push({ mesh: m, node, base: opacity });
    return m;
  }
  function addFlat(shape, y, color, fillOp, lineOp) {
    const geo = new THREE.ShapeGeometry(shape, 40);
    geo.rotateX(-Math.PI / 2);
    const fill = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: color.clone(), transparent: true, opacity: fillOp, depthWrite: false, side: THREE.DoubleSide }));
    fill.position.y = y; fill.renderOrder = -2;
    world.add(fill);
    const pts = shape.getPoints(40).map((p) => new THREE.Vector3(p.x, 0, -p.y));
    const line = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: color.clone(), transparent: true, opacity: lineOp, depthWrite: false }));
    line.position.y = y; line.renderOrder = -1;
    world.add(line);
    G.extras.push(fill, line);
  }
  function roundRect(x0, z0, x1, z1, r) {
    const s = new THREE.Shape(), y0 = -z1, y1 = -z0;
    s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r);
    s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r);
    s.quadraticCurveTo(x0, y0, x0 + r, y0);
    return s;
  }
  function disc(cx, cz, r) { const s = new THREE.Shape(); s.absarc(cx, -cz, r, 0, Math.PI * 2, false); return s; }

  function clearWorld() {
    if (world) {
      world.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
      scene3.remove(world);
    }
    world = new THREE.Group();
    scene3.add(world);
    elLabels.replaceChildren();
    G.nodes = []; G.edges = []; G.labels = []; G.emitters = []; G.pulses = []; G.rings = []; G.extras = [];
    ringSel = new THREE.Mesh(new THREE.RingGeometry(1.45, 1.66, 64), new THREE.MeshBasicMaterial({ color: T.ink.clone(), transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false }));
    ringSel.visible = false;
    world.add(ringSel);
    const MAXP = 520;
    pMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), MAXP);
    const c = new THREE.Color(1, 1, 1);
    for (let i = 0; i < MAXP; i++) pMesh.setColorAt(i, c);
    pMesh.count = 0; pMesh.frustumCulled = false; pMesh.userData.max = MAXP;
    world.add(pMesh);
  }

  /* ---- particules : ce qui circule ---- */
  const tmpP = { v: null, m: null, q: null, s: null };
  function emit(segs, o) {
    let total = 0;
    const list = segs.map((s) => { const len = s.e.len; const it = { e: s.e, rev: !!s.rev, len, at: total }; total += len; return it; });
    G.emitters.push({ segs: list, total, count: Math.max(1, Math.round(total / (o.gap || 2.4))), speed: o.speed || 1.7, color: o.color, radius: o.radius || 0.09, phase: Math.random() * total });
  }
  function stepParticles() {
    if (!pMesh) return;
    let i = 0;
    const max = pMesh.userData.max;
    if (st.anim) {
      for (const em of G.emitters) {
        for (let k = 0; k < em.count && i < max; k++) {
          let d = (clock * em.speed + (k * em.total) / em.count + em.phase) % em.total;
          let sg = em.segs[em.segs.length - 1];
          for (const s of em.segs) if (d < s.at + s.len) { sg = s; break; }
          let f = clamp((d - sg.at) / sg.len, 0, 1);
          if (sg.rev) f = 1 - f;
          if (f > sg.e.draw) continue;
          sg.e.curve.getPointAt(sg.e.u0 + (sg.e.u1 - sg.e.u0) * f, tmpP.v);
          tmpP.s.setScalar(em.radius);
          tmpP.m.compose(tmpP.v, tmpP.q, tmpP.s);
          pMesh.setMatrixAt(i, tmpP.m);
          pMesh.setColorAt(i, em.color);
          i++;
        }
      }
    }
    for (let x = G.pulses.length - 1; x >= 0; x--) {
      const p = G.pulses[x], f0 = (clock - p.t0) / p.dur;
      if (f0 >= 1.2) { G.pulses.splice(x, 1); continue; }
      if (!st.anim) continue;
      for (let k = 0; k < 3 && i < max; k++) {
        const f1 = f0 - k * 0.07;
        if (f1 < 0 || f1 > 1) continue;
        const d = f1 * p.total;
        let sg = p.segs[p.segs.length - 1];
        for (const s of p.segs) if (d < s.at + s.len) { sg = s; break; }
        let f2 = clamp((d - sg.at) / sg.len, 0, 1);
        if (sg.rev) f2 = 1 - f2;
        sg.e.curve.getPointAt(sg.e.u0 + (sg.e.u1 - sg.e.u0) * f2, tmpP.v);
        tmpP.s.setScalar(p.radius * (1 - k * 0.24));
        tmpP.m.compose(tmpP.v, tmpP.q, tmpP.s);
        pMesh.setMatrixAt(i, tmpP.m);
        pMesh.setColorAt(i, p.color);
        i++;
      }
    }
    if (st.scene === "maquette") i = mqParticules(i, max);
    pMesh.count = i;
    pMesh.instanceMatrix.needsUpdate = true;
    if (pMesh.instanceColor) pMesh.instanceColor.needsUpdate = true;
  }

  /* ---- transitions ---- */
  function stepTweens(dt) {
    let busy = false;
    const a = G.snap ? 1 : 1 - Math.exp(-dt / 0.16);
    for (const n of G.nodes) {
      if (n.s !== n.sTo) { n.s += (n.sTo - n.s) * a; if (Math.abs(n.s - n.sTo) < 0.002) n.s = n.sTo; else busy = true; n.mesh.scale.setScalar(Math.max(n.s, 0.0001)); n.mesh.visible = n.s > 0.004; }
      if (n.op !== n.opTo) { n.op += (n.opTo - n.op) * a; if (Math.abs(n.op - n.opTo) < 0.01) n.op = n.opTo; else busy = true; n.mesh.material.opacity = n.op; const tr = n.op < 0.995; if (n.mesh.material.transparent !== tr) { n.mesh.material.transparent = tr; n.mesh.material.depthWrite = !tr; n.mesh.material.needsUpdate = true; } }
      if (n.colorTo && !n.mesh.material.color.equals(n.colorTo)) { if (G.snap) n.mesh.material.color.copy(n.colorTo); else { n.mesh.material.color.lerp(n.colorTo, a); busy = true; if (Math.abs(n.mesh.material.color.r - n.colorTo.r) + Math.abs(n.mesh.material.color.g - n.colorTo.g) + Math.abs(n.mesh.material.color.b - n.colorTo.b) < 0.01) n.mesh.material.color.copy(n.colorTo); } }
    }
    for (const e of G.edges) {
      let geom = false;
      if (e.r0 !== e.r0To || e.r1 !== e.r1To) {
        e.r0 += (e.r0To - e.r0) * a; e.r1 += (e.r1To - e.r1) * a;
        if (Math.abs(e.r0 - e.r0To) < 0.0008 && Math.abs(e.r1 - e.r1To) < 0.0008) { e.r0 = e.r0To; e.r1 = e.r1To; } else busy = true;
        geom = true;
      }
      if (e.draw !== e.drawTo) {
        if (G.snap) e.draw = e.drawTo;
        else { const stp = dt / 0.85; e.draw = e.draw < e.drawTo ? Math.min(e.drawTo, e.draw + stp) : Math.max(e.drawTo, e.draw - stp * 2); if (e.draw !== e.drawTo) busy = true; }
        geom = true;
      }
      if (geom) { fillTube(e); placeArrow(e); }
      if (e.op !== e.opTo) { e.op += (e.opTo - e.op) * a; if (Math.abs(e.op - e.opTo) < 0.008) e.op = e.opTo; else busy = true; e.mat.opacity = e.op; }
      if (!e.mat.color.equals(e.colorTo)) { if (G.snap) e.mat.color.copy(e.colorTo); else { e.mat.color.lerp(e.colorTo, a); busy = true; if (Math.abs(e.mat.color.r - e.colorTo.r) + Math.abs(e.mat.color.g - e.colorTo.g) + Math.abs(e.mat.color.b - e.colorTo.b) < 0.01) e.mat.color.copy(e.colorTo); } }
      const vis = e.op > 0.012 && e.draw > 0.001;
      e.mesh.visible = vis;
      if (e.arrow) e.arrow.visible = vis && e.draw > 0.98;
    }
    G.snap = false;
    return busy;
  }
  function edgeTo(e, o) {
    if (o.r0 != null) { e.r0To = o.r0; e.r1To = o.r1 == null ? o.r0 : o.r1; }
    if (o.op != null) e.opTo = o.op;
    if (o.color) e.colorTo.copy(o.color);
    if (o.draw != null) e.drawTo = o.draw;
    if ("dash" in o) setDash(e, o.dash);
  }

  /* ---- caméra ---- */
  function applyCamera() {
    const k = Math.max(1, 1.3 / (stageW / stageH));
    const d = cam.r * k;
    camera.position.set(cam.t[0] + d * Math.sin(cam.phi) * Math.sin(cam.theta), cam.t[1] + d * Math.cos(cam.phi), cam.t[2] + d * Math.sin(cam.phi) * Math.cos(cam.theta));
    camera.lookAt(cam.t[0], cam.t[1], cam.t[2]);
    camera.updateMatrixWorld();
    scene3.fog.near = d * 0.86; scene3.fog.far = d * 2.3;
  }
  function camTo(target, animate) {
    if (!animate || reduced) { Object.assign(cam, { theta: target.theta, phi: target.phi, r: target.r, t: target.t.slice() }); camAnim = null; request(); return; }
    let dth = target.theta - cam.theta;
    dth = ((dth + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    camAnim = { t: 0, d: 0.9, from: { theta: cam.theta, phi: cam.phi, r: cam.r, t: cam.t.slice() }, to: { theta: cam.theta + dth, phi: target.phi, r: target.r, t: target.t.slice() } };
    request();
  }
  function stepCamera(dt) {
    if (!camAnim) return false;
    camAnim.t += dt / camAnim.d;
    const x = clamp(camAnim.t, 0, 1), e = x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, a = camAnim.from, b = camAnim.to;
    cam.theta = a.theta + (b.theta - a.theta) * e; cam.phi = a.phi + (b.phi - a.phi) * e; cam.r = a.r + (b.r - a.r) * e;
    cam.t = [0, 1, 2].map((i) => a.t[i] + (b.t[i] - a.t[i]) * e);
    if (x >= 1) { camAnim = null; return false; }
    return true;
  }

  /* ---- rendu ---- */
  function request() { if (!raf && G.ready) raf = requestAnimationFrame(frame); }
  function frame(t) {
    raf = 0;
    const dt = Math.min(0.05, lastT ? (t - lastT) / 1000 : 0.016);
    lastT = t; clock += dt;
    let busy = stepCamera(dt);
    if (st.scene === "maquette") busy = tickMaquette(dt) || busy;
    busy = stepTweens(dt) || busy;
    stepParticles();
    applyCamera();
    for (const r of G.rings) { r.mesh.quaternion.copy(camera.quaternion); r.mesh.scale.setScalar(Math.max(r.node.s, 0.0001)); r.mesh.visible = r.node.s > 0.01; r.mesh.material.opacity = r.base * r.node.op; }
    if (ringSel.visible) ringSel.quaternion.copy(camera.quaternion);
    renderer.render(scene3, camera);
    layoutLabels();
    if ((busy || G.pulses.length || (st.scene === "maquette" && mq.traits.length) || (st.anim && G.emitters.length)) && !document.hidden) request(); else lastT = 0;
  }
  const vProj = { v: null };
  function toScreen(p) { vProj.v.copy(p).project(camera); return { x: (vProj.v.x * 0.5 + 0.5) * stageW, y: (-vProj.v.y * 0.5 + 0.5) * stageH, z: vProj.v.z }; }
  function layoutLabels() {
    const fov = (camera.fov * Math.PI) / 180, used = [];
    const items = [];
    for (const l of G.labels) {
      const p = l.node ? l.node.pos : l.pos, s = toScreen(p);
      const hidden = l.masque || (l.node && (l.node.s < 0.02)) || s.z < -1 || s.z > 1 || (l.si && !l.si(p));
      if (hidden) { setLab(l, "off"); l.rect = null; continue; }
      const dist = camera.position.distanceTo(p);
      const off = l.node ? (l.node.s * stageH) / (2 * Math.tan(fov / 2) * dist) + 4 : l.rayon ? (l.rayon * stageH) / (2 * Math.tan(fov / 2) * dist) + 3 : 0;
      items.push({ l, s, off, dist, pr: l.node ? (l.node.level === "s" ? 0 : l.node.level === "d" ? 3 : l.prio) : l.pr != null ? l.pr : -1 });
    }
    items.sort((a, b) => a.pr - b.pr || a.dist - b.dist);
    for (const it of items) {
      const l = it.l, w = l.w, hh = l.h;
      let x, y, ok = false;
      if (l.fixed) { x = clamp(it.s.x, 2, Math.max(2, stageW - w - 2)); y = it.s.y - hh / 2; ok = y > 24 && y < stageH - hh - 2; if (ok) used.push({ l: x - 2, r: x + w + 2, t: y - 1, b: y + hh + 1 }); }
      else {
        const below = [0, it.off + hh / 2 + 1], above = [0, -it.off - hh / 2 - 1], right = [it.off + w / 2 + 5, 0], left = [-it.off - w / 2 - 5, 0];
        const cands = l.order === "r" ? [right, below, above, left] : l.order === "a" ? [above, right, below, left] : [below, above, right, left];
        // une étiquette posée en un point, dans un amas serré : elle peut aussi se mettre en biais, ou un cran plus loin
        if (!l.node && l.rayon && l.pr != null && l.pr < 2) { const dx = it.off + w / 2 + 3, dy = it.off + hh / 2 + 1; cands.push([dx, dy], [-dx, dy], [dx, -dy], [-dx, -dy], [0, dy + hh], [0, -dy - hh], [dx, dy + hh], [-dx, dy + hh], [dx, -dy - hh], [-dx, -dy - hh]); }
        for (const c of cands) {
          const cx = it.s.x + c[0], cy = it.s.y + c[1];
          const mg = l.marge || 0;                                    // de l'air autour d'une étiquette secondaire : il s'en montre moins, elles se lisent mieux
          const box = { l: cx - w / 2 - 2 - mg, r: cx + w / 2 + 2 + mg, t: cy - hh / 2 - 1 - mg / 2, b: cy + hh / 2 + 1 + mg / 2 };
          if (box.l < 2 || box.r > stageW - 2 || box.t < 26 || box.b > stageH - 2) continue;
          if (used.some((u) => box.l < u.r && box.r > u.l && box.t < u.b && box.b > u.t)) continue;
          x = cx - w / 2; y = cy - hh / 2; used.push(box); ok = true; break;
        }
        if (!ok && it.pr === 0) { x = clamp(it.s.x - w / 2, 2, stageW - w - 2); y = clamp(it.s.y + it.off + 1, 2, stageH - hh - 2); ok = true; }
      }
      if (!ok) { setLab(l, "off"); l.rect = null; continue; }
      l.el.style.transform = "translate3d(" + Math.round(x) + "px," + Math.round(y) + "px,0)";
      l.rect = { x, y, w, h: hh };
      setLab(l, l.node ? (l.node.level === "s" ? "on" : l.node.level === "d" ? "dim" : "") : l.attenue ? "dim" : "");
    }
  }
  function setLab(l, cls) { if (l.cls !== cls) { l.el.classList.remove("on", "dim", "off"); if (cls) l.el.classList.add(cls); l.cls = cls; } }

  /* ---- sélection à la souris ---- */
  function pickAt(cx, cy, touch) {
    const b = elCanvas.getBoundingClientRect(), x = cx - b.left, y = cy - b.top;
    if (st.scene === "maquette") return mqPickAt(x, y, touch);       // des centaines de points : la maquette a sa propre recherche
    raycaster.setFromCamera(new THREE.Vector2((x / b.width) * 2 - 1, -(y / b.height) * 2 + 1), camera);
    const meshes = G.nodes.filter((n) => n.pick && n.s > 0.02 && n.opTo > 0.05).map((n) => n.mesh);
    const hit = raycaster.intersectObjects(meshes, false)[0];
    if (hit) return { node: hit.object.userData.node };
    for (const l of G.labels) if (l.node && l.node.pick && l.rect && l.cls !== "off" && x >= l.rect.x - 2 && x <= l.rect.x + l.rect.w + 2 && y >= l.rect.y - 2 && y <= l.rect.y + l.rect.h + 2) return { node: l.node };
    let best = null, bd = touch ? 24 : 15;
    for (const n of G.nodes) { if (!n.pick || n.s < 0.02 || n.opTo < 0.05) continue; const s = toScreen(n.pos); if (s.z < -1 || s.z > 1) continue; const d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = n; } }
    if (best) return { node: best };
    let be = null, ed = touch ? 14 : 8;
    for (const e of G.edges) {
      if (!e.pick || e.opTo < 0.2 || e.drawTo < 0.5) continue;
      let prev = null;
      for (const p of e.samples) {
        const s = toScreen(p);
        if (prev && s.z > -1 && s.z < 1) {
          const dx = s.x - prev.x, dy = s.y - prev.y, l2 = dx * dx + dy * dy || 1, tt = clamp(((x - prev.x) * dx + (y - prev.y) * dy) / l2, 0, 1);
          const d = Math.hypot(prev.x + tt * dx - x, prev.y + tt * dy - y) - (e.lit ? 2 : 0);
          if (d < ed) { ed = d; be = e; }
        }
        prev = s;
      }
    }
    return be ? { edge: be } : null;
  }

  function initInput() {
    const ptrs = new Map();
    let down = null, pinch = 0, dragged = false;
    elCanvas.addEventListener("contextmenu", (e) => e.preventDefault());
    elCanvas.addEventListener("pointerdown", (e) => {
      if (!G.ready) return;
      try { elCanvas.setPointerCapture(e.pointerId); } catch (_) {}
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 1) { down = { x: e.clientX, y: e.clientY }; dragged = false; }
      if (ptrs.size === 2) { const p = [...ptrs.values()]; pinch = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); dragged = true; }
      hideTip();
    });
    elCanvas.addEventListener("pointermove", (e) => {
      const last = ptrs.get(e.pointerId);
      if (!last) { if (e.pointerType === "mouse" && G.ready) hover(e); return; }
      const dx = e.clientX - last.x, dy = e.clientY - last.y;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 2) {
        const p = [...ptrs.values()], dist = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
        if (pinch > 0 && dist > 0) cam.r = clamp((cam.r * pinch) / dist, 6, 175);
        pinch = dist;
      } else if (e.shiftKey || e.buttons === 2) {
        const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion), up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
        const k = cam.r * 0.0016;
        cam.t = [cam.t[0] - right.x * dx * k + up.x * dy * k, cam.t[1] - right.y * dx * k + up.y * dy * k, cam.t[2] - right.z * dx * k + up.z * dy * k];
      } else { cam.theta -= dx * 0.0062; cam.phi = clamp(cam.phi - dy * 0.0062, 0.12, 3.0); }
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) dragged = true;
      camAnim = null;
      request();
    });
    const end = (e) => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId); pinch = 0;
      if (!dragged && G.ready && e.type === "pointerup") {
        const hit = pickAt(e.clientX, e.clientY, e.pointerType === "touch");
        if (hit && hit.node) select({ t: hit.node.kind, id: hit.node.id });
        else if (hit && hit.edge) select({ t: hit.edge.kind, id: hit.edge.id });
        else select(null);
      }
    };
    elCanvas.addEventListener("pointerup", end);
    elCanvas.addEventListener("pointercancel", end);
    elCanvas.addEventListener("pointerleave", hideTip);
    elCanvas.addEventListener("wheel", (e) => {
      const stacked = matchMedia("(max-width: 900px)").matches;
      if (stacked && !e.ctrlKey) return;
      e.preventDefault();
      cam.r = clamp(cam.r * Math.exp(clamp(e.deltaY, -240, 240) * 0.0011), 6, 175);
      camAnim = null; request();
    }, { passive: false });
    elStage.addEventListener("keydown", (e) => {
      if (e.target !== elStage) return;
      const k = e.key; let used = true;
      if (k === "ArrowLeft") cam.theta -= 0.14; else if (k === "ArrowRight") cam.theta += 0.14;
      else if (k === "ArrowUp") cam.phi = clamp(cam.phi - 0.1, 0.12, 3.0); else if (k === "ArrowDown") cam.phi = clamp(cam.phi + 0.1, 0.12, 3.0);
      else if (k === "+" || k === "=") cam.r = clamp(cam.r * 0.88, 6, 175); else if (k === "-") cam.r = clamp(cam.r / 0.88, 6, 175);
      else if (k === "Escape") select(null); else used = false;
      if (used) { e.preventDefault(); camAnim = null; request(); }
    });
  }
  let tipFor = null;
  function hover(e) {
    const hit = pickAt(e.clientX, e.clientY, false);
    const key = hit ? (hit.node ? "n" + hit.node.id : "e" + hit.edge.id) : null;
    elCanvas.style.cursor = hit ? "pointer" : "grab";
    if (!hit) { hideTip(); return; }
    if (key !== tipFor) {
      tipFor = key;
      const d = describe(hit.node ? { t: hit.node.kind, id: hit.node.id } : { t: hit.edge.kind, id: hit.edge.id });
      if (!d) { hideTip(); return; }
      elTip.replaceChildren(h("b", { text: d[0] }), document.createTextNode(typo(d[1] || "")));
      elTip.hidden = false;
    }
    const b = elStage.getBoundingClientRect(), tw = elTip.offsetWidth, th = elTip.offsetHeight;
    let x = e.clientX - b.left + 14, y = e.clientY - b.top + 16;
    if (x + tw > b.width - 6) x = e.clientX - b.left - tw - 12;
    if (y + th > b.height - 6) y = e.clientY - b.top - th - 12;
    elTip.style.transform = "translate(" + Math.max(4, x) + "px," + Math.max(4, y) + "px)";
  }
  function hideTip() { tipFor = null; elTip.hidden = true; }
  function describe(sel) {
    const i = st.etape[st.scene];
    if (sel.t === "f") { const f = F.get(sel.id); return [st.etiq === "ia" ? f.nom + " · " + f.ia.court : f.nom, f.bref]; }
    if (sel.t === "l") { const l = L.get(sel.id); return [F.get(l.de).nom + " → " + F.get(l.vers).nom, cap(l.verbe)]; }
    if (sel.t === "ville") { const v = VILLE.get(sel.id); return [nomVille(v, i), R.domaines[v.domaine].nom]; }
    if (sel.t === "voie") { const v = VOIE.get(sel.id); return [nomVille(VILLE.get(v.a), i) + " — " + nomVille(VILLE.get(v.b), i), classeVoie(v.l[i]).nom]; }
    if (sel.t === "notion" || sel.t === "voie-mq" || sel.t === "domaine") return mqDecrire(sel);
    if (sel.t === "noeud") { const n = NOEUD.get(sel.id); if (!n.nom) { const br = A.branches[n.branche]; return [br.nom, "Une ramification de plus."]; } return [n.nom, n.branche ? A.branches[n.branche].nom : ""]; }
    return null;
  }

  /* ==========================================================================
     SCÈNE 1 — LE SYSTÈME
     ========================================================================== */
  const BEND = {
    "retour>contexte": { k: 5.2, lift: 5.4 },
    "reformulation>contexte": { k: 4.6, s: -1, lift: 3.4 },
    "allocation>exploration": { lift: 3.0, k: 0.4 },
    "exploration>anticipation": { lift: 3.2, k: 0.5 },
    "allocation>projection": { lift: 1.9, s: -1 },
    "projection>decouverte": { s: -1 },
    "representations>reserve": { k: 0.3, lift: 1.7 },
    "anticipation>routage": { k: 1.8, s: -1, lift: 0.9 },
    "consolidation>connexions": { k: 2.6, lift: 1.4 },
    "plasticite>connexions": { k: 0.6, lift: 1.8 },
    "metaapprentissage>curiosite": { lift: 1.9, k: 0.8 },
    "budget>dosage": { lift: 1.2 },
  };
  function curveSys(l) {
    const A0 = F.get(l.de).pos, B0 = F.get(l.vers).pos, o = BEND[l.id] || {};
    const a = new THREE.Vector3(A0[0], A0[1], A0[2]), b = new THREE.Vector3(B0[0], B0[1], B0[2]);
    const mid = a.clone().lerp(b, 0.5), d = b.clone().sub(a), len = d.length();
    const hd = new THREE.Vector3(d.x, 0, d.z), same = Math.abs(d.y) < 0.01;
    let side;
    if (hd.length() < 1.5) { side = new THREE.Vector3(mid.x, 0, mid.z); if (side.lengthSq() < 0.04) side.set(1, 0, 0); side.normalize(); }
    else { hd.normalize(); side = new THREE.Vector3(-hd.z, 0, hd.x); }
    const bulge = (o.k != null ? o.k : Math.min(2.2, len * (same ? 0.18 : 0.11))) * (o.s || 1);
    mid.addScaledVector(side, bulge);
    mid.y += o.lift != null ? o.lift : same ? Math.min(1.5, len * 0.1) : 0;
    return new THREE.QuadraticBezierCurve3(a, mid, b);
  }
  const SHAPE = { processus: "sphere", memoire: "cube", regulateur: "octa" };
  const DASH = { regulation: [0.2, 0.15], preparation: [0.06, 0.13] };

  function buildSysteme() {
    for (const s of M.strates) {
      addFlat(roundRect(-10.6, -6.6, 10.4, 6.5, 1.1), s.y - 0.62, teinte(s.teinte), 0.06, 0.5);
      addLabel({ text: s.nom, pos: new THREE.Vector3(-10.3, s.y - 0.62, 6.5), zone: s.teinte, cls: "zone" });
    }
    for (const f of M.fonctions) {
      const n = addNode({ id: f.id, kind: "f", pos: f.pos, shape: SHAPE[f.nature], r: f.nature === "memoire" ? 0.31 : 0.36, color: teinte(S.get(f.strate).teinte), label: st.etiq === "ia" ? f.ia.court : f.nom, data: f });
      if (f.nouveau) addRing(n, 1.52, 1.6, 0.75);
    }
    for (const l of M.liens) {
      const curve = curveSys(l), tr = trim(curve, 0.5, 0.74);
      addEdge({ id: l.id, kind: "l", data: l, curve, u0: tr[0], u1: tr[1], r0: 0.026, dash: DASH[l.type], color: T["ink-3"], op: 0.5, arrow: l.type === "regulation" ? "dot" : "cone" });
    }
  }
  function styleSysteme() {
    const selF = st.sel && st.sel.t === "f" ? st.sel.id : null, selL = st.sel && st.sel.t === "l" ? st.sel.id : null;
    const strong = new Set(), medium = new Set(), tempo = st.tempo;
    if (selL) strong.add(selL);
    else if (selF) M.liens.forEach((l) => { if (l.de === selF || l.vers === selF) strong.add(l.id); });
    if (st.boucle) M.liens.forEach((l) => { if (l.boucles.includes(st.boucle) && !strong.has(l.id)) (selF || selL ? medium : strong).add(l.id); });
    if (tempo && !strong.size && !medium.size) M.liens.forEach((l) => { if (l.tempo === tempo) strong.add(l.id); });
    const focus = strong.size + medium.size > 0;
    const nS = new Set(), nM = new Set();
    G.emitters = [];
    for (const e of G.edges) {
      const l = e.data, off = tempo && l.tempo !== tempo;
      const lv = off ? "x" : strong.has(l.id) ? "s" : medium.has(l.id) ? "m" : focus ? "d" : "n";
      e.level = lv; e.lit = lv === "s"; e.pick = lv !== "x" && lv !== "d";
      if (lv === "s") { nS.add(l.de); nS.add(l.vers); edgeTo(e, { r0: 0.047, op: 0.95, color: T.ink }); emit([{ e }], { color: teinte(S.get(F.get(l.de).strate).teinte), radius: 0.105, gap: 2.2, speed: l.tempo === "rapide" ? 2.1 : l.tempo === "lent" ? 1.3 : 0.75 }); }
      else if (lv === "m") { nM.add(l.de); nM.add(l.vers); edgeTo(e, { r0: 0.03, op: 0.42, color: T["ink-2"] }); }
      else if (lv === "n") edgeTo(e, { r0: 0.026, op: 0.5, color: T["ink-3"] });
      else edgeTo(e, { r0: 0.022, op: lv === "x" ? 0.03 : 0.07, color: T["ink-3"] });
    }
    if (selF) nS.add(selF);
    ringSel.visible = false;
    for (const n of G.nodes) {
      const lv = !focus ? "n" : nS.has(n.id) ? "s" : nM.has(n.id) ? "n" : "d";
      n.level = n.id === selF ? "s" : lv === "s" && (selF || selL) ? "s" : lv === "d" ? "d" : "n";
      n.opTo = lv === "d" ? 0.13 : 1;
      n.sTo = n.r * (n.id === selF ? 1.32 : 1);
      if (n.id === selF) { ringSel.visible = true; ringSel.position.copy(n.pos); ringSel.scale.setScalar(n.r * 1.32); }
      if (n.label) setLabelText(n.label, st.etiq === "ia" ? n.data.ia.court : n.data.nom);
    }
  }

  /* ==========================================================================
     SCÈNE 2 — LE RÉSEAU DE ROUTES
     ========================================================================== */
  const rayonVoie = (w) => (w === "e" ? 0.032 : 0.018 + 0.03 * w);
  function buildRoutes() {
    const centres = {};
    for (const v of R.villes) { if (v.domaine === "neuf") continue; (centres[v.domaine] = centres[v.domaine] || []).push(v.pos); }
    for (const d in centres) {
      const c = centres[d].reduce((s, p) => [s[0] + p[0] / centres[d].length, s[1] + p[2] / centres[d].length], [0, 0]);
      addFlat(disc(c[0], c[1], 3.5), -2.1, teinte(R.domaines[d].teinte), 0.075, 0.5);
      const far = centres[d].reduce((m, p) => Math.max(m, p[2]), -99);
      addLabel({ text: R.domaines[d].nom, pos: new THREE.Vector3(c[0] - 2.6, -2.1, Math.min(c[1] + 3.4, far + 2.2)), zone: R.domaines[d].teinte, cls: "zone" });
    }
    for (const v of R.villes) addNode({ id: v.id, kind: "ville", pos: v.pos, shape: "sphere", r: v.carrefour ? 0.4 : 0.29, color: teinte(R.domaines[v.domaine].teinte), label: v.nom, data: v, order: "a" });
    for (const v of R.voies) {
      const a = new THREE.Vector3().fromArray(VILLE.get(v.a).pos), b = new THREE.Vector3().fromArray(VILLE.get(v.b).pos);
      const mid = a.clone().lerp(b, 0.5), d = b.clone().sub(a), len = d.length();
      const side = new THREE.Vector3(-d.z, 0, d.x).normalize();
      mid.addScaledVector(side, len * 0.07); mid.y += len * (v.trans ? 0.16 : 0.08);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b), tr = trim(curve, 0.36, 0.36);
      addEdge({ id: v.id, kind: "voie", data: v, curve, u0: tr[0], u1: tr[1], r0: 0.05, color: T["ink-3"], op: 0, draw: 0 });
    }
  }
  function styleRoutes() {
    const i = st.etape.routes, et = R.etapes[i];
    const selV = st.sel && st.sel.t === "ville" ? st.sel.id : null, selE = st.sel && st.sel.t === "voie" ? st.sel.id : null;
    const actif = new Set();
    G.emitters = [];
    const byId = new Map(G.edges.map((e) => [e.id, e]));
    for (const chemin of et.trafic) {
      const segs = [];
      for (let k = 0; k < chemin.length - 1; k++) { const v = voieEntre(chemin[k], chemin[k + 1]); actif.add(v.id); segs.push({ e: byId.get(v.id), rev: v.a !== chemin[k] }); }
      emit(segs, { color: T.ink, radius: 0.13, gap: et.leger ? 2.6 : 1.15, speed: et.leger ? 1.3 : 2.5 });
    }
    const focus = selV || selE;
    for (const e of G.edges) {
      const v = e.data, w = v.l[i], there = w !== 0;
      const inc = selE ? v.id === selE : selV ? v.a === selV || v.b === selV : false;
      e.pick = there && (!focus || inc);
      e.lit = actif.has(v.id) || inc;
      e.level = e.lit ? "s" : "n";
      if (!there) { edgeTo(e, { op: 0, draw: 0 }); continue; }
      const r = rayonVoie(w), eb = w === "e";
      let op = eb ? 0.85 : 0.42 + Math.min(4, w) * 0.09;
      if (focus) op = inc ? 0.98 : 0.07; else if (actif.has(v.id)) op = 0.98;
      edgeTo(e, { r0: r, op, draw: 1, dash: eb ? [0.17, 0.15] : null, color: e.lit && !eb ? T["ink-2"] : T["ink-3"] });
    }
    ringSel.visible = false;
    for (const n of G.nodes) {
      const v = n.data, there = (v.de || 0) <= i;
      const hub = v.carrefour || (v.carrefourDe != null && i >= v.carrefourDe);
      const near = selV ? n.id === selV || !!R.voies.find((x) => x.l[i] !== 0 && ((x.a === selV && x.b === n.id) || (x.b === selV && x.a === n.id))) : selE ? VOIE.get(selE).a === n.id || VOIE.get(selE).b === n.id : true;
      n.pick = there;
      n.sTo = there ? (hub ? 0.42 : 0.29) * (n.id === selV ? 1.25 : 1) : 0;
      n.opTo = near ? 1 : 0.16;
      n.level = n.id === selV ? "s" : near ? "n" : "d";
      if (n.id === selV && there) { ringSel.visible = true; ringSel.position.copy(n.pos); ringSel.scale.setScalar(n.sTo); }
      if (n.label) setLabelText(n.label, nomVille(v, i));
    }
  }

  /* ==========================================================================
     SCÈNE 3 — L'ARBRE D'UNE IDÉE
     ========================================================================== */
  function buildArbre() {
    addFlat(disc(0, 0.6, 3.4), -4.75, T["ink-3"], 0.07, 0.4);
    for (const n of A.noeuds) {
      const big = n.id === "idee" ? 0.34 : n.id === "implications" ? 0.24 : n.regulateur ? 0.3 : n.externe ? 0.24 : n.nom ? 0.17 : 0.07;
      addNode({ id: n.id, kind: "noeud", pos: n.pos, shape: n.regulateur ? "octa" : n.externe ? "cube" : "sphere", r: big, color: T["ink-2"], label: n.nom || null, data: n, order: n.id === "idee" ? "r" : n.branche === "A" || n.branche === "C" ? "a" : "a", pick: true });
    }
    for (const s of A.segments) {
      const a = new THREE.Vector3().fromArray(NOEUD.get(s.a).pos), b = new THREE.Vector3().fromArray(NOEUD.get(s.b).pos);
      let curve;
      if (s.critere || s.apport || s.pont) { const mid = a.clone().lerp(b, 0.5); mid.y += s.pont ? 0.9 : s.critere ? -0.5 : 0.3; curve = new THREE.QuadraticBezierCurve3(a, mid, b); }
      else { const c1 = a.clone().lerp(b, 0.3); c1.x = a.x + (b.x - a.x) * 0.06; c1.z = a.z + (b.z - a.z) * 0.06; const c2 = a.clone().lerp(b, 0.74); c2.y += (b.y - a.y) * 0.08; curve = new THREE.CubicBezierCurve3(a, c1, c2, b); }
      const ra = NOEUD.get(s.a).nom ? 0.12 : 0.02, tr = s.critere || s.apport ? trim(curve, 0.42, 0.28) : trim(curve, ra, 0.02);
      addEdge({ id: s.id, kind: "seg", data: s, curve, u0: tr[0], u1: tr[1], r0: s.r[0], r1: s.r[1], color: T["ink-2"], op: 0, draw: 0, arrow: s.critere ? "dot" : s.apport ? "cone" : null, pick: false });
    }
  }
  function brancheDe(s) { const n = NOEUD.get(s.b); return (n && n.branche) || (NOEUD.get(s.a) && NOEUD.get(s.a).branche) || null; }
  function styleSeg(s, i) {
    const k = s.k[i], m = s.m.charAt(i), bid = brancheDe(s), br = bid ? A.branches[bid] : null, decide = br && i >= br.decide;
    let color = T["ink-2"], op = 0.94, dash = null;
    if (s.critere) { color = T["ink-3"]; op = 0.6; dash = [0.05, 0.13]; }
    else if (s.apport) { color = T.ink; op = 0.9; dash = [0.08, 0.1]; }
    else if (s.destin === "tronc") color = T.ink;
    else if (m === "r") { color = T["ink-3"]; op = 0.85; dash = [0.16, 0.14]; }
    else if (m === "x") { color = T["ink-3"]; op = 0.5; }
    else if (m === "f") { color = T["ink-3"]; op = 0.6; dash = [0.09, 0.16]; }
    else if (decide) { const t = A.destins[s.destin].teinte; color = s.destin === "reserver" ? T.a : t === "n" ? T["ink-3"] : teinte(t); op = m === "v" ? 1 : 0.94; }
    return { k, color, op, dash };
  }
  function styleArbre() {
    const i = st.etape.arbre, sel = st.sel && st.sel.t === "noeud" ? NOEUD.get(st.sel.id) : null;
    const selBr = sel ? sel.branche : null;
    G.emitters = [];
    for (const e of G.edges) {
      const s = e.data, z = styleSeg(s, i), bid = brancheDe(s);
      if (!z.k) { edgeTo(e, { op: 0, draw: 0 }); continue; }
      const dimmed = sel && !(s.critere ? false : (selBr && bid === selBr) || (!selBr && (s.a === sel.id || s.b === sel.id)) || s.destin === "tronc");
      edgeTo(e, { r0: s.r[0] * z.k, r1: s.r[1] * z.k, op: dimmed ? 0.1 : z.op, draw: 1, dash: z.dash, color: z.color });
      if (s.apport && !dimmed) emit([{ e }], { color: T.ink, radius: 0.085, gap: 1.2, speed: 1.4 });
    }
    ringSel.visible = false;
    for (const n of G.nodes) {
      const d = n.data, there = d.de <= i, sIn = SEG_IN.get(d.id), z = sIn ? styleSeg(sIn, i) : null;
      const near = !sel || d.id === sel.id || (selBr && d.branche === selBr) || d.id === "idee" || d.id === "implications";
      n.pick = there;
      n.sTo = there ? n.r * (d.id === (sel && sel.id) ? 1.3 : 1) * (z && d.nom ? clamp(0.75 + z.k * 0.25, 0.8, 1.25) : 1) : 0;
      n.colorTo = d.regulateur ? T["ink-3"] : d.externe ? T.ink : z ? z.color : T.ink;
      n.opTo = near ? 1 : 0.14;
      n.level = sel && d.id === sel.id ? "s" : near ? "n" : "d";
      if (sel && d.id === sel.id && there) { ringSel.visible = true; ringSel.position.copy(n.pos); ringSel.scale.setScalar(Math.max(n.sTo, 0.12)); }
    }
  }

  const BUILD = { systeme: buildSysteme, routes: buildRoutes, arbre: buildArbre, maquette: buildMaquette };
  const STYLE = { systeme: styleSysteme, routes: styleRoutes, arbre: styleArbre, maquette: styleMaquette };
  function buildScene() {
    if (!G.ready) return;
    clearWorld();
    BUILD[st.scene]();
    G.snap = true;
    if (st.scene !== "systeme") {
      // Les éléments déjà présents à l'étape courante apparaissent sans animation ; les suivants pousseront.
      STYLE[st.scene]();
      for (const e of G.edges) { e.draw = e.drawTo; e.op = e.opTo; e.r0 = e.r0To; e.r1 = e.r1To; e.mat.opacity = e.op; fillTube(e); placeArrow(e); }
      for (const n of G.nodes) { n.s = n.sTo; n.mesh.scale.setScalar(Math.max(n.s, 0.0001)); n.mesh.visible = n.s > 0.004; }
    }
  }
  function applyStyle() { if (G.ready) { STYLE[st.scene](); request(); } }

  /* ==========================================================================
     ACTIONS
     ========================================================================== */
  function select(sel) {
    st.sel = sel && sel.t !== "seg" ? sel : null;
    applyStyle(); renderPanel();
    if (sel && matchMedia("(max-width: 900px)").matches) elPanel.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
  }
  function setBoucle(id) { st.boucle = id || null; st.sel = null; refresh(); }
  function setScene(name, o) {
    o = o || {};
    const changed = st.scene !== name;
    st.scene = name;
    if (name !== "maquette") mq.joue = false;
    st.sel = o.sel || null;
    st.boucle = name === "systeme" ? o.boucle || null : null;
    if (o.etape != null && name !== "systeme") st.etape[name] = o.etape;
    if (o.etiq) st.etiq = o.etiq;
    if (changed) { buildScene(); if (G.ready) camTo(CAMS[name], false); try { history.replaceState(null, "", "#" + name); } catch (_) {} }
    else if (o.recadrer && G.ready) camTo(CAMS[name], true);
    refresh();
  }
  function setEtape(i) { const n = N_ETAPES[st.scene]; if (!n) return; st.etape[st.scene] = clamp(i, 0, n - 1); st.sel = null; refresh(); }
  function tourGo(i) {
    if (i < 0 || i >= M.parcours.length) { st.tour = -1; if (st.etiq === "ia") st.etiq = "concepts"; refresh(); return; }
    st.tour = i;
    const p = M.parcours[i];
    st.tempo = "";
    setScene(p.scene, { etape: p.etape, boucle: p.boucle, etiq: p.etiquettes || "concepts", recadrer: true });
    elPanel.scrollTop = 0;
  }
  function refresh() { applyStyle(); renderBar(); renderTools(); renderLegend(); renderPanel(); }

  /* ==========================================================================
     INTERFACE
     ========================================================================== */
  function dotF(f) { const d = h("span", { class: "dot" + (f.nature === "memoire" ? " sq" : f.nature === "regulateur" ? " dia" : "") }); d.style.setProperty("--t", "var(--" + S.get(f.strate).teinte + ")"); return d; }
  function dotT(t) { const d = h("span", { class: "dot" }); d.style.setProperty("--t", t === "n" ? "var(--ink)" : "var(--" + t + ")"); return d; }
  function pillF(id) { const f = F.get(id); return h("button", { class: "pill", type: "button", onclick: () => setScene("systeme", { sel: { t: "f", id } }) }, dotF(f), f.nom); }
  function bloc(titre, texte, cls) { return texte ? h("div", { class: "bloc " + (cls || "") }, h("h3", { text: titre }), h("p", { text: texte })) : null; }
  function back(label, fn) { return h("button", { class: "back", type: "button", onclick: fn }, label); }

  function renderBar() {
    document.querySelectorAll("#scenes button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.scene === st.scene)));
    $("#tour-btn").textContent = st.tour >= 0 ? "Quitter le parcours" : "Parcours guidé";
    const a = $('#cam [data-cam="anim"]');
    a.setAttribute("aria-pressed", String(!st.anim)); a.textContent = st.anim ? "❚❚" : "▶";
    a.title = st.anim ? "Mettre l’animation en pause" : "Relancer l’animation"; a.setAttribute("aria-label", a.title);
    elHint.textContent = G.ready ? "Glisser pour tourner · molette pour zoomer · clic sur un point ou un lien pour ouvrir sa fiche" : "";
  }

  function renderTools() {
    elTools.replaceChildren();
    if (st.scene === "systeme") {
      const chips = h("div", { class: "chips", role: "group", "aria-label": "Boucles" },
        h("span", { class: "label", text: "Boucles" }),
        h("button", { class: "chip plain", type: "button", "aria-pressed": String(!st.boucle), onclick: () => setBoucle(null) }, "Toutes"),
        M.boucles.map((b) => h("button", { class: "chip", type: "button", "aria-pressed": String(st.boucle === b.id), title: b.sous, onclick: () => setBoucle(st.boucle === b.id ? null : b.id) }, h("span", { class: "pastille", raw: String(b.num) }), b.nom)));
      const tempo = h("select", { id: "sel-tempo", "aria-label": "Tempo des liens", onchange: (e) => { st.tempo = e.target.value; refresh(); } },
        h("option", { value: "" }, "Tous"),
        Object.keys(M.tempos).map((k) => h("option", { value: k }, M.tempos[k].nom + " · " + M.tempos[k].duree)));
      tempo.value = st.tempo;
      const etiq = h("select", { id: "sel-etiq", "aria-label": "Étiquettes du schéma", onchange: (e) => { st.etiq = e.target.value; refresh(); } },
        h("option", { value: "concepts" }, "Concepts"), h("option", { value: "ia" }, "Réseau artificiel"));
      etiq.value = st.etiq;
      elTools.append(chips, h("span", { class: "spacer" }),
        h("label", { class: "field", for: "sel-tempo" }, h("span", { class: "label", text: "Tempo" }), tempo),
        h("label", { class: "field", for: "sel-etiq" }, h("span", { class: "label", text: "Étiquettes" }), etiq));
      return;
    }
    if (st.scene === "maquette") { toolsMaquette(); return; }
    const D = st.scene === "routes" ? R : A, i = st.etape[st.scene], n = D.etapes.length;
    const step = h("div", { class: "stepper" },
      h("button", { class: "btn small", type: "button", disabled: i === 0, "aria-label": "Étape précédente", onclick: () => setEtape(i - 1) }, "◀"),
      h("button", { class: "btn small", type: "button", disabled: i === n - 1, "aria-label": "Étape suivante", onclick: () => setEtape(i + 1) }, "▶"),
      h("span", { class: "count", raw: i + 1 + " / " + n }),
      h("div", { class: "dots", role: "group", "aria-label": "Étapes" }, D.etapes.map((e, k) => h("button", { type: "button", "aria-current": k === i ? "step" : null, title: e.titre, onclick: () => setEtape(k) }, e.court))));
    elTools.append(step);
    const dots = $(".dots", step), cur = $('[aria-current="step"]', step);
    if (dots && cur) dots.scrollLeft = cur.offsetLeft - dots.offsetLeft - dots.clientWidth / 2 + cur.offsetWidth / 2;
    if (st.scene === "routes") {
      const max = R.budget * 1.25, c = coutRoutes[i], g = h("div", { class: "gauge" + (c > R.budget ? " over" : ""), title: "Somme des largeurs de voies à entretenir, comparée au budget." },
        h("span", { class: "label", text: "Entretien" }),
        h("span", { class: "track" }, h("span", { class: "fill", style: "width:" + clamp((c / max) * 100, 0, 100).toFixed(1) + "%" }), h("span", { class: "mark", style: "left:" + ((R.budget / max) * 100).toFixed(1) + "%" })),
        h("span", { class: "val", raw: Math.round((c / R.budget) * 100) + " % du budget" }));
      elTools.append(h("span", { class: "spacer" }), g);
    }
  }

  /* ---- légende ---- */
  function glyph(kind, t) {
    const s = sv("svg", { width: kind === "line" || kind === "dash" || kind === "dots" || kind === "w1" || kind === "w4" || kind === "taper" ? 26 : 12, height: 12, viewBox: kind === "dot" || kind === "sq" || kind === "dia" || kind === "ring" ? "0 0 12 12" : "0 0 26 12", "aria-hidden": "true" });
    const col = t ? (t === "n" ? "var(--ink)" : "var(--" + t + ")") : "var(--ink-2)";
    if (kind === "dot") s.append(sv("circle", { cx: 6, cy: 6, r: 4.6, style: "fill:" + col }));
    else if (kind === "sq") s.append(sv("rect", { x: 1.8, y: 1.8, width: 8.4, height: 8.4, rx: 1.2, style: "fill:" + col }));
    else if (kind === "dia") s.append(sv("path", { d: "M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z", style: "fill:" + col }));
    else if (kind === "ring") { s.append(sv("circle", { cx: 6, cy: 6, r: 5.1, style: "fill:none;stroke:var(--ink-3);stroke-width:1" })); s.append(sv("circle", { cx: 6, cy: 6, r: 2.6, style: "fill:var(--ink-3)" })); }
    else if (kind === "line") { s.append(sv("path", { d: "M1 6 H20", style: "stroke:" + col + ";stroke-width:1.8;fill:none" })); s.append(sv("path", { d: "M19 2.6 L25 6 L19 9.4 Z", style: "fill:" + col })); }
    else if (kind === "dash") { s.append(sv("path", { d: "M1 6 H20", style: "stroke:" + col + ";stroke-width:1.8;stroke-dasharray:4 3;fill:none" })); s.append(sv("circle", { cx: 22, cy: 6, r: 3, style: "fill:" + col })); }
    else if (kind === "dots") { s.append(sv("path", { d: "M1 6 H20", style: "stroke:" + col + ";stroke-width:2;stroke-dasharray:1.2 3.2;stroke-linecap:round;fill:none" })); s.append(sv("path", { d: "M19 2.6 L25 6 L19 9.4 Z", style: "fill:" + col })); }
    else if (kind === "w1") s.append(sv("path", { d: "M1 6 H25", style: "stroke:" + col + ";stroke-width:1.2;fill:none" }));
    else if (kind === "w4") s.append(sv("path", { d: "M1 6 H25", style: "stroke:" + col + ";stroke-width:5.5;stroke-linecap:round;fill:none" }));
    else if (kind === "taper") s.append(sv("path", { d: "M1 3.4 L25 6 L1 8.6 Z", style: "fill:" + col }));
    return s;
  }
  const it = (g, text) => h("span", { class: "it" }, g, text);
  function renderLegend() {
    elLegend.replaceChildren();
    if (st.legende == null) st.legende = elStage.getBoundingClientRect().width >= 600;
    elLegend.classList.toggle("closed", !st.legende);
    elLegend.append(h("button", { class: "tgl", type: "button", "aria-expanded": String(st.legende), onclick: () => { st.legende = !st.legende; renderLegend(); } }, st.legende ? "Légende ×" : "Légende"));
    if (!st.legende) return;
    const grp = (...k) => h("div", { class: "grp" }, k);
    const sep = () => h("span", { class: "sep" });
    if (st.scene === "systeme") {
      elLegend.append(
        grp(it(glyph("dot"), "processus"), it(glyph("sq"), "mémoire"), it(glyph("dia"), "régulateur"), it(glyph("ring"), "ajout v2")), sep(),
        grp(it(glyph("line"), "transmet"), it(glyph("dash"), "règle"), it(glyph("dots"), "prépare")));
    } else if (st.scene === "routes") {
      elLegend.append(
        grp(it(glyph("w1"), "sentier"), it(glyph("w4"), "autoroute"), it(glyph("dash"), "ébauche")), sep(),
        grp(it(glyph("dot", "n"), "trafic, notion nouvelle")));
    } else if (st.scene === "maquette") {
      legendeMaquette();
    } else {
      elLegend.append(
        grp(it(glyph("w4", "a"), "développée"), it(glyph("w4", "b"), "connectée"), it(glyph("w4", "c"), "foisonnante")), sep(),
        grp(it(glyph("dash"), "en réserve"), it(glyph("taper"), "élaguée"), it(glyph("dots"), "critères")));
    }
  }

  /* ---- mini-plan d'une boucle ---- */
  const p2 = (p) => [p[0] + p[2] * 0.3, -p[1] * 0.92 + p[2] * 0.24];
  const MINI = (() => { let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const f of M.fonctions) { const q = p2(f.pos); a = Math.min(a, q[0]); b = Math.max(b, q[0]); c = Math.min(c, q[1]); d = Math.max(d, q[1]); } return { a, b, c, d }; })();
  function miniLoop(bc, W, H) {
    W = W || 96; H = H || 52;
    const pad = 4, sx = (W - 2 * pad) / (MINI.b - MINI.a), sy = (H - 2 * pad) / (MINI.d - MINI.c);
    const P = (id) => { const q = p2(F.get(id).pos); return [pad + (q[0] - MINI.a) * sx, pad + (q[1] - MINI.c) * sy]; };
    const s = sv("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, "aria-hidden": "true" });
    const inLoop = new Set();
    for (const id of bc.chemin) { const l = L.get(id); inLoop.add(l.de); inLoop.add(l.vers); const a = P(l.de), b = P(l.vers); s.append(sv("path", { d: "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " L" + b[0].toFixed(1) + " " + b[1].toFixed(1), style: "stroke:var(--ink-2);stroke-width:1;fill:none;opacity:.8" })); }
    for (const f of M.fonctions) { const q = P(f.id), on = inLoop.has(f.id); s.append(sv("circle", { cx: q[0].toFixed(1), cy: q[1].toFixed(1), r: on ? 2.4 : 1, style: on ? "fill:var(--" + S.get(f.strate).teinte + ")" : "fill:var(--ink-3);opacity:.45" })); }
    return s;
  }

  /* ---- panneau de lecture ---- */
  let panelKey = "";
  function renderPanel() {
    const s0 = st.sel, key = [st.scene, st.tour, st.boucle, s0 ? s0.t + s0.id : "", st.scene === "systeme" ? "" : st.etape[st.scene]].join("|");
    if (st.scene === "maquette" && !s0 && key === panelKey && mq.refs && mq.refs.racine.isConnected) { mqLive(true); return; }
    const keep = key === panelKey ? elPanel.scrollTop : 0;
    panelKey = key;
    elPanel.replaceChildren();
    if (st.tour >= 0) elPanel.append(tourCard());
    let body;
    const s = st.sel;
    if (s && s.t === "f") body = ficheFonction(F.get(s.id));
    else if (s && s.t === "l") body = ficheLien(L.get(s.id));
    else if (s && s.t === "ville") body = ficheVille(VILLE.get(s.id));
    else if (s && s.t === "voie") body = ficheVoie(VOIE.get(s.id));
    else if (s && s.t === "noeud") body = ficheNoeud(NOEUD.get(s.id));
    else if (s && s.t === "notion") body = ficheNotion(+s.id);
    else if (s && s.t === "voie-mq") body = ficheVoieMq(+s.id);
    else if (s && s.t === "tache") body = ficheTache(s.id);
    else if (s && s.t === "domaine") body = ficheDomaine(+s.id);
    else if (st.scene === "systeme" && st.boucle) body = ficheBoucle(B.get(st.boucle));
    else body = st.scene === "systeme" ? introSysteme() : st.scene === "routes" ? introRoutes() : st.scene === "maquette" ? introMaquette() : introArbre();
    elPanel.append(body);
    elPanel.scrollTop = keep;
    if (st.scene === "maquette" && !s) mqLive(true);       // les chiffres en direct, une fois le panneau en place
  }
  function tourCard() {
    const i = st.tour, p = M.parcours[i], n = M.parcours.length;
    return h("section", { class: "tour", "aria-label": "Parcours guidé" },
      h("div", { class: "top" }, h("span", { class: "n", raw: "Parcours · " + (i + 1) + " / " + n }), h("button", { class: "x", type: "button", onclick: () => tourGo(-1) }, "Quitter")),
      h("h2", { text: p.titre }), h("p", { text: p.texte }),
      h("div", { class: "nav" },
        h("button", { class: "btn small", type: "button", disabled: i === 0, onclick: () => tourGo(i - 1) }, "Précédent"),
        h("span", { class: "bar2" }, h("i", { style: "width:" + (((i + 1) / n) * 100).toFixed(1) + "%" })),
        i === n - 1 ? h("button", { class: "btn small primary", type: "button", onclick: () => tourGo(-1) }, "Terminer") : h("button", { class: "btn small primary", type: "button", onclick: () => tourGo(i + 1) }, "Suivant")));
  }
  function details(titre, n, kids, open) { return h("details", open ? { open: true } : null, h("summary", null, titre, n != null ? h("span", { class: "n", raw: "· " + n }) : null), h("div", { class: "in" }, kids)); }

  function introSysteme() {
    const loops = h("div", { class: "loops" }, M.boucles.map((b) => h("button", { class: "loop", type: "button", "aria-pressed": "false", onclick: () => setBoucle(b.id) },
      h("span", { class: "pastille", raw: String(b.num) }), h("span", { class: "nm", text: b.nom }), miniLoop(b), h("span", { class: "sb", text: b.sous }))));
    const index = h("div", { class: "idx" }, M.strates.slice().reverse().map((s) => h("div", { class: "grp" }, h("h3", { text: s.nom }), M.fonctions.filter((f) => f.strate === s.id).map((f) => h("button", { class: "pill", type: "button", onclick: () => select({ t: "f", id: f.id }) }, dotF(f), f.nom)))));
    return h("article", { class: "fiche" },
      h("div", { class: "eyebrow" }, "Modèle conceptuel · version " + M.meta.version),
      h("h2", { text: M.meta.accroche }),
      h("p", { class: "lead", text: M.meta.definition }),
      st.tour < 0 ? h("div", { class: "row" }, h("button", { class: "btn primary", type: "button", onclick: () => tourGo(0) }, "Suivre le parcours guidé"), h("span", { class: "muted", raw: M.parcours.length + " étapes" })) : null,
      h("div", { class: "bloc" }, h("h3", { text: "Lire le schéma" }),
        h("p", { text: "En bas, le réseau de connaissances et ses chantiers. Au milieu, la circulation des idées. En haut, ce qui règle l’ensemble. " + M.meta.lecture }),
        h("p", { class: "muted", text: "Cliquez un point ou un lien pour ouvrir sa fiche. Les billes montrent ce qui circule ; leur vitesse suit le tempo du lien." })),
      h("div", { class: "bloc" }, h("h3", { text: "Six boucles" }), loops),
      details("Ce que la v2 change", M.nouveautes.length, M.nouveautes.map((x) => h("p", null, h("b", { text: x.titre + ". " }), x.texte))),
      details("Garde-fous du modèle", M.principes.length, M.principes.map((x) => h("p", null, h("b", { text: x.titre + ". " }), x.texte))),
      details("Questions ouvertes", M.questions.length, M.questions.map((x) => h("p", { text: x }))),
      h("div", { class: "bloc note" }, h("h3", { text: "Les " + M.fonctions.length + " fonctions" }), index),
      h("p", { class: "muted", text: M.meta.reserve }));
  }

  function statut(f) {
    const s = M.statuts[f.statut], k = f.statut === "etudie" ? 3 : f.statut === "plausible" ? 2 : 1;
    return h("div", { class: "status-line" }, h("span", { class: "pips", "aria-hidden": "true" }, [1, 2, 3].map((i) => h("i", { class: i <= k ? "f" : "" }))), h("span", null, h("b", { text: s.nom + ". " }), f.statutNote || s.texte));
  }
  function formule() {
    return h("div", { class: "bloc" }, h("div", { class: "formula", raw: "V = P × B − C − R" }), h("p", { class: "muted", text: "V : valeur du pari. P : probabilité que la voie serve. B : bénéfice attendu. C : coût d’entretien. R : risque de brouiller l’existant. Formule illustrative, pas une loi." }));
  }
  function relRow(l, other) {
    return h("button", { class: "rel", type: "button", onclick: () => select({ t: "l", id: l.id }) }, dotF(other), h("span", { class: "nm", text: other.nom }), h("span", { class: "vb" }, h("span", { class: "sg", raw: M.types[l.type].signe + " " }), l.verbe));
  }
  function ficheFonction(f) {
    const s = S.get(f.strate), ins = M.liens.filter((l) => l.vers === f.id), outs = M.liens.filter((l) => l.de === f.id);
    const loops = M.boucles.filter((b) => M.liens.some((l) => (l.de === f.id || l.vers === f.id) && l.boucles.includes(b.id)));
    return h("article", { class: "fiche" },
      back(st.boucle ? "← Boucle " + B.get(st.boucle).nom : "← Vue d’ensemble", () => select(null)),
      h("div", { class: "eyebrow" }, dotF(f), s.nom + " · " + M.natures[f.nature].nom, f.nouveau ? h("span", { class: "badge", text: "Ajout v2" }) : null),
      h("h2", { text: f.nom }),
      h("p", { class: "lead", text: f.bref }),
      h("p", { text: f.role }),
      f.id === "anticipation" ? formule() : null,
      bloc("Exemple", f.exemple, "ex"),
      bloc("À ne pas confondre", f.garde),
      h("div", { class: "bloc" }, h("h3", { text: "Dans un réseau de neurones artificiel" }), h("p", null, h("b", { text: f.ia.court + ". " }), f.ia.texte)),
      bloc("Ce que la recherche étudie de proche", f.cerveau),
      statut(f),
      bloc("Pourquoi cet ajout", f.nouveau),
      ins.length ? h("div", { class: "bloc note" }, h("h3", { raw: "Reçoit de · " + ins.length }), h("div", { class: "rels" }, ins.map((l) => relRow(l, F.get(l.de))))) : null,
      outs.length ? h("div", { class: "bloc" }, h("h3", { raw: "Agit sur · " + outs.length }), h("div", { class: "rels" }, outs.map((l) => relRow(l, F.get(l.vers))))) : null,
      h("div", { class: "bloc" }, h("h3", { text: "Boucles" }), h("div", { class: "row" }, loops.map((b) => h("button", { class: "chip", type: "button", "aria-pressed": String(st.boucle === b.id), onclick: () => { st.boucle = b.id; st.sel = null; refresh(); } }, h("span", { class: "pastille", raw: String(b.num) }), b.nom)))),
      blocMaquette(f),
      h("div", { class: "row" },
        f.voir ? h("button", { class: "btn", type: "button", onclick: () => setScene(f.voir.scene, { etape: f.voir.etape }) }, f.voir.scene === "routes" ? "Voir sur le réseau de routes →" : "Voir sur l’arbre d’une idée →") : null,
        MQ && MQ_FONCTIONS[f.id] ? h("button", { class: "btn", type: "button", onclick: () => setScene("maquette", { recadrer: true }) }, "Voir tourner dans la maquette →") : null));
  }
  function ficheLien(l) {
    const a = F.get(l.de), b = F.get(l.vers), ty = M.types[l.type], te = M.tempos[l.tempo];
    return h("article", { class: "fiche" },
      back(st.boucle ? "← Boucle " + B.get(st.boucle).nom : "← Vue d’ensemble", () => select(null)),
      h("div", { class: "eyebrow" }, "Lien · " + ty.nom + " · " + te.nom),
      h("h2", null, a.nom, h("span", { class: "arrow", raw: " → " }), b.nom),
      h("p", { class: "lead", text: cap(l.verbe) + "." }),
      h("p", { text: l.texte }),
      l.id === "evaluation>anticipation" ? formule() : null,
      h("div", { class: "bloc note" }, h("h3", { text: "Nature du lien" }), h("p", null, h("b", { raw: ty.signe + " " + ty.nom + ". " }), ty.texte)),
      h("div", { class: "bloc" }, h("h3", { text: "Tempo" }), h("p", null, h("b", { text: te.nom + " (" + te.duree + "). " }), te.texte)),
      h("div", { class: "bloc" }, h("h3", { text: "Boucles" }), h("div", { class: "row" }, l.boucles.map((id) => { const bc = B.get(id); return h("button", { class: "chip", type: "button", "aria-pressed": String(st.boucle === id), onclick: () => { st.boucle = id; st.sel = null; refresh(); } }, h("span", { class: "pastille", raw: String(bc.num) }), bc.nom); }))),
      h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: () => select({ t: "f", id: a.id }) }, "← " + a.nom), h("button", { class: "btn", type: "button", onclick: () => select({ t: "f", id: b.id }) }, b.nom + " →")));
  }
  function ficheBoucle(b) {
    return h("article", { class: "fiche" },
      back("← Toutes les boucles", () => setBoucle(null)),
      h("div", { class: "eyebrow" }, h("span", { class: "pastille", raw: String(b.num) }), "Boucle " + b.num + " sur " + M.boucles.length),
      h("h2", { text: b.nom }),
      h("p", { class: "lead", text: b.sous + "." }),
      h("p", { text: b.phrase }),
      bloc("Ce qu’elle apporte", b.apporte),
      bloc("Sans elle", b.sans),
      bloc("Dans un réseau de neurones artificiel", b.ia),
      h("div", { class: "bloc note" }, h("h3", { raw: "Les " + b.chemin.length + " liens de la boucle" }),
        h("div", { class: "steps" }, b.chemin.map((id) => { const l = L.get(id); return h("button", { class: "rel", type: "button", onclick: () => select({ t: "l", id }) }, h("span", { class: "nm" }, F.get(l.de).nom, h("span", { class: "sg", raw: " → " }), F.get(l.vers).nom), h("span", { class: "vb", text: l.verbe })); }))));
  }

  /* ---- zooms ---- */
  function etapeBloc(D, scene) {
    const i = st.etape[scene], e = D.etapes[i], n = D.etapes.length;
    return [
      h("div", { class: "tour" },
        h("div", { class: "top" }, h("span", { class: "n", raw: "Étape " + (i + 1) + " / " + n })),
        h("h2", { text: e.titre }), h("p", { text: e.texte }),
        h("div", { class: "nav" },
          h("button", { class: "btn small", type: "button", disabled: i === 0, onclick: () => setEtape(i - 1) }, "Précédente"),
          h("span", { class: "bar2" }, h("i", { style: "width:" + (((i + 1) / n) * 100).toFixed(1) + "%" })),
          h("button", { class: "btn small primary", type: "button", disabled: i === n - 1, onclick: () => setEtape(i + 1) }, "Suivante"))),
      h("div", { class: "bloc" }, h("h3", { text: "Fonctions du système à l’œuvre" }), h("div", { class: "row" }, e.fonctions.map(pillF))),
    ];
  }
  function introRoutes() {
    const i = st.etape.routes;
    return h("article", { class: "fiche" },
      h("div", { class: "eyebrow" }, "Zoom sur la strate du bas"),
      h("h2", { text: "Le réseau de routes" }),
      h("p", { class: "lead", text: "Les connaissances comme un réseau de transport : des autoroutes entre les notions qu’on associe sans cesse, des sentiers entre celles qu’on ne rapproche presque jamais." }),
      st.tour < 0 ? etapeBloc(R, "routes") : h("div", { class: "bloc" }, h("h3", { text: "Fonctions du système à l’œuvre" }), h("div", { class: "row" }, R.etapes[i].fonctions.map(pillF))),
      details("Lire la carte", null, [
        h("p", { text: "La largeur d’une voie dit l’investissement qu’elle a reçu. Les billes montrent le trafic du moment : il passe, puis s’arrête, sans rien changer aux routes." }),
        R.classes.map((c) => h("p", null, h("b", { text: c.nom + ". " }), c.texte)),
        h("p", null, h("b", { text: "Ébauche. " }), "En pointillés : préparée en pensée, pas encore construite."),
        h("p", { text: "La jauge « Entretien » additionne les largeurs à entretenir et les compare au budget. L’exemple et ses chiffres sont illustratifs." }),
      ]),
      h("div", { class: "bloc note" }, h("h3", { text: "Les villes" }), h("div", { class: "idx" }, Object.keys(R.domaines).map((d) => {
        const vs = R.villes.filter((v) => v.domaine === d && (v.de || 0) <= i);
        return vs.length ? h("div", { class: "grp" }, h("h3", { text: R.domaines[d].nom }), vs.map((v) => h("button", { class: "pill", type: "button", onclick: () => select({ t: "ville", id: v.id }) }, dotT(R.domaines[d].teinte), nomVille(v, i)))) : null;
      }))));
  }
  function ficheVille(v) {
    const i = st.etape.routes, voies = R.voies.filter((x) => x.l[i] !== 0 && (x.a === v.id || x.b === v.id));
    return h("article", { class: "fiche" },
      back("← Le réseau de routes", () => select(null)),
      h("div", { class: "eyebrow" }, dotT(R.domaines[v.domaine].teinte), R.domaines[v.domaine].nom, v.carrefour || (v.carrefourDe != null && i >= v.carrefourDe) ? h("span", { class: "badge", text: "Carrefour" }) : null),
      h("h2", { text: nomVille(v, i) }),
      h("p", { class: "lead", text: v.texte }),
      h("div", { class: "bloc note" }, h("h3", { raw: "Voies à cette étape · " + voies.length }), h("div", { class: "rels" }, voies.map((x) => {
        const o = VILLE.get(x.a === v.id ? x.b : x.a);
        return h("button", { class: "rel", type: "button", onclick: () => select({ t: "voie", id: x.id }) }, dotT(R.domaines[o.domaine].teinte), h("span", { class: "nm", text: nomVille(o, i) }), h("span", { class: "vb", text: classeVoie(x.l[i]).nom + (x.trans ? " · entre deux domaines" : "") }));
      }))));
  }
  function ficheVoie(v) {
    const i = st.etape.routes, a = VILLE.get(v.a), b = VILLE.get(v.b), c = classeVoie(v.l[i]);
    return h("article", { class: "fiche" },
      back("← Le réseau de routes", () => select(null)),
      h("div", { class: "eyebrow" }, "Voie · " + c.nom),
      h("h2", null, nomVille(a, i), h("span", { class: "arrow", raw: " — " }), nomVille(b, i)),
      h("p", { class: "lead", text: c.texte }),
      v.trans ? h("p", { text: "Cette voie relie deux domaines. C’est par ces liaisons, rares et peu coûteuses, que passent les rapprochements inattendus." }) : h("p", { text: "Voie intérieure à un domaine : elle sert aux raisonnements habituels." }),
      h("div", { class: "bloc note" }, h("h3", { text: "Largeur au fil des étapes" }),
        h("div", { class: "scores" }, R.etapes.map((e, k) => [h("span", { style: k === i ? "font-weight:600;color:var(--ink)" : "", text: e.court }), h("span", { class: "muted", style: k === i ? "color:var(--ink)" : "", text: v.l[k] === 0 ? "—" : classeVoie(v.l[k]).nom })]))),
      h("div", { class: "row" }, h("button", { class: "btn", type: "button", onclick: () => select({ t: "ville", id: a.id }) }, "← " + nomVille(a, i)), h("button", { class: "btn", type: "button", onclick: () => select({ t: "ville", id: b.id }) }, nomVille(b, i) + " →")));
  }
  function profil(br) {
    return h("div", { class: "scores" },
      A.criteres.map((c, k) => [h("span", { title: c.question, text: c.nom }), h("span", { class: "bar3", role: "img", "aria-label": br.scores[k] + " sur 4" }, [1, 2, 3, 4].map((x) => h("i", { class: x <= br.scores[k] ? "f" : "" })))]),
      h("span", { text: "Incertitude du jugement" }), h("span", { text: br.incertitude }),
      h("span", { text: "Coût d’aller plus loin" }), h("span", { text: br.cout }));
  }
  function introArbre() {
    const i = st.etape.arbre;
    return h("article", { class: "fiche" },
      h("div", { class: "eyebrow" }, "Zoom sur la boucle « Trier »"),
      h("h2", { text: "L’arbre d’une idée" }),
      h("p", { class: "lead", text: "« " + A.idee + " » Une idée féconde se ramifie : un tronc, de grosses branches, puis de petites. Une idée stérile s’amincit à chaque pas." }),
      st.tour < 0 ? etapeBloc(A, "arbre") : h("div", { class: "bloc" }, h("h3", { text: "Fonctions du système à l’œuvre" }), h("div", { class: "row" }, A.etapes[i].fonctions.map(pillF))),
      i >= 1 ? h("div", { class: "bloc note" }, h("h3", { text: "Les cinq pistes" }), h("div", { class: "rels" }, Object.keys(A.branches).map((id) => {
        const br = A.branches[id], d = A.destins[br.destin], first = A.noeuds.find((n) => n.branche === id), su = i >= br.decide;
        return h("button", { class: "rel", type: "button", onclick: () => select({ t: "noeud", id: first.id }) }, dotT(su ? d.teinte === "n" ? "n" : d.teinte : "n"), h("span", { class: "nm", text: br.nom }), h("span", { class: "vb", text: su ? d.nom + " · " + br.verdict : "Pas encore tranché." }));
      }))) : null,
      details("La règle de tri", null, [
        Object.keys(A.destins).filter((k) => k !== "tronc").map((k) => h("p", null, h("b", { text: A.destins[k].nom + ". " }), A.destins[k].regle)),
        h("p", { text: "L’épaisseur d’une branche représente l’investissement qu’elle reçoit, pas la taille de connexions réelles. L’exemple est illustratif." }),
      ]));
  }
  function ficheNoeud(n) {
    const i = st.etape.arbre, br = n.branche ? A.branches[n.branche] : null, d = br ? A.destins[br.destin] : null, su = br && i >= br.decide;
    return h("article", { class: "fiche" },
      back("← L’arbre d’une idée", () => select(null)),
      h("div", { class: "eyebrow" }, br ? [dotT(su && d.teinte !== "n" ? d.teinte : "n"), "Piste · " + (su ? d.nom : "pas encore tranché")] : n.regulateur ? "Régulation" : "Tronc"),
      h("h2", { text: n.nom || br.nom }),
      h("p", { class: "lead", text: n.texte || "Une ramification de plus : l’idée produit des conséquences, sans qu’aucune se laisse vérifier." }),
      br && i >= 2 ? h("div", { class: "bloc note" }, h("h3", { text: "Profil de la piste « " + br.nom + " »" }), profil(br), h("p", { style: "margin-top:8px", text: su ? br.verdict : "L’allocation n’a pas encore tranché." }), su ? h("p", { class: "muted", text: d.regle }) : null) : null,
      n.regulateur ? h("div", { class: "bloc note" }, h("h3", { text: "Les critères" }), A.criteres.map((c) => h("p", null, h("b", { text: c.nom + ". " }), c.question)), h("p", { class: "muted", text: "S’y ajoutent l’incertitude du jugement et le coût d’aller plus loin." })) : null,
      h("div", { class: "row" }, pillF(n.regulateur ? "evaluation" : n.externe ? "representations" : "projection"), pillF("allocation")));
  }

/*__MAQUETTE_UI__*/

  /* ==========================================================================
     DÉMARRAGE
     ========================================================================== */
  document.querySelectorAll("#scenes button").forEach((b) => b.addEventListener("click", () => setScene(b.dataset.scene, { recadrer: true })));
  $("#tour-btn").addEventListener("click", () => tourGo(st.tour >= 0 ? -1 : 0));
  $("#cam").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const k = b.dataset.cam;
    if (k === "anim") { st.anim = !st.anim; renderBar(); lastT = 0; request(); return; }
    if (!G.ready) return;
    if (k === "in") cam.r = clamp(cam.r * 0.84, 6, 175); else if (k === "out") cam.r = clamp(cam.r / 0.84, 6, 175); else if (k === "reset") { camTo(CAMS[st.scene], true); return; }
    camAnim = null; request();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && st.sel && document.activeElement !== elStage) select(null); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { lastT = 0; request(); } });

  const start = (location.hash || "").replace("#", "");
  if (SCENES[start]) st.scene = start;
  window.addEventListener("hashchange", () => { const s = (location.hash || "").replace("#", ""); if (SCENES[s] && s !== st.scene) setScene(s, { recadrer: true }); });
  refresh();

  function resize() {
    const b = elStage.getBoundingClientRect();
    if (!b.width || !b.height) return;
    stageW = b.width; stageH = b.height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(b.width, b.height, false);
    camera.aspect = b.width / b.height;
    camera.updateProjectionMatrix();
    request();
  }
  function init3D(three) {
    THREE = three;
    renderer = new THREE.WebGLRenderer({ canvas: elCanvas, antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0);
    scene3 = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 400);
    raycaster = new THREE.Raycaster();
    tmpP.v = new THREE.Vector3(); tmpP.m = new THREE.Matrix4(); tmpP.q = new THREE.Quaternion(); tmpP.s = new THREE.Vector3(); vProj.v = new THREE.Vector3();
    readTheme();
    scene3.fog = new THREE.Fog(T.bg.clone(), 20, 80);
    const amb = new THREE.AmbientLight(0xffffff, 2.5), dir = new THREE.DirectionalLight(0xffffff, 1.0);
    dir.position.set(-6, 14, 12);
    scene3.add(amb, dir);
    G.ready = true;
    Object.assign(cam, { theta: CAMS[st.scene].theta, phi: CAMS[st.scene].phi, r: CAMS[st.scene].r, t: CAMS[st.scene].t.slice() });
    resize();
    buildScene();
    refresh();
    initInput();
    new ResizeObserver(resize).observe(elStage);
    const retheme = () => { readTheme(); scene3.fog.color.copy(T.bg); buildScene(); refresh(); };
    let tm; const later = () => { clearTimeout(tm); tm = setTimeout(retheme, 60); };
    if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", later);
    new MutationObserver(later).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { for (const l of G.labels) { l.w = l.el.offsetWidth; l.h = l.el.offsetHeight; } request(); });
    elCanvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); G.ready = false; });
    elCanvas.addEventListener("webglcontextrestored", () => { G.ready = true; buildScene(); refresh(); });
  }
  function fallback(err) {
    elStage.append(h("div", { class: "fallback" }, h("p", { text: "La vue 3D n’a pas pu se charger (connexion ou navigateur). Tout le contenu du modèle reste consultable dans le panneau de lecture." })));
    if (window.console) console.error("Vue 3D indisponible", err);
  }
  const SOURCES = ["https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.min.js", "https://unpkg.com/three@0.160.1/build/three.module.min.js"];
  (function load(i) {
    import(SOURCES[i]).then((m) => { try { init3D(m); } catch (e) { fallback(e); } }, (e) => { if (i + 1 < SOURCES.length) load(i + 1); else fallback(e); });
  })(0);

  window.__atlas = { st, G, cam, setScene, select, setEtape, setBoucle, tourGo, camTo };
})();
