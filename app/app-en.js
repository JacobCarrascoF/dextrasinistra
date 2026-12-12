window.DS_LANG = "en"; document.documentElement.lang = "en";
window.DS_BUILD = "12/12/2026";
/* ======================= ENCLOSURES (generador compartido por Dextra, Sinistra y Ambas) =======================
   Cada nota objetivo de una tríada, cuatriada o escala se rodea por arriba y por abajo y cae en el tiempo.
   Trastes reales en Do: tríada mayor y Maj7 con Do mayor, tríada menor y m7 con Do dórico, 7 con Do mixolidio,
   m7♭5 con Do locrio. Todo dentro de 5 trastes; una aproximación puede ir hasta dos cuerdas lejos del objetivo.
   Numeración 4000–6999, compartida por las tres manos. El orden de generación fija los números:
   los contextos y tipos nuevos se añaden SIEMPRE al final de CTX_DEF y de TYPES. */
/* ======================= v2.11 · RAÍZ =======================
   Escalas, arpegios, frases y enclosures empiezan y terminan en la raíz (Do; La en las escalas menores, la pentatónica,
   la escala 3 nps y las frases). Se recorre la posición entera: raíz → nota más aguda → nota más grave → raíz
   (al revés en «bajada y subida»; las secuencias solo descendentes bajan desde la raíz aguda y resuelven en la grave).
   La numeración no cambia: qué ejercicios existen se sigue decidiendo con las secuencias originales. */
const RP = (function(){
  const pc = m => ((m % 12) + 12) % 12;
  const up = (a, b) => { const o = []; for(let i = a; i <= b; i++) o.push(i); return o; };
  const dn = (a, b) => { const o = []; for(let i = a; i >= b; i--) o.push(i); return o; };
  const grp = k => L => { const o = []; for(let i = 0; i <= L.length - k; i++) for(let j = 0; j < k; j++) o.push(L[i+j]); return o; };
  const thr = L => { const o = []; for(let i = 0; i <= L.length - 3; i++) o.push(L[i], L[i+2]); return o; };
  const lin = (...segs) => { const o = []; segs.forEach(sg => sg.forEach(x => { if(o.length && o[o.length-1] === x) return; o.push(x); })); return o; };
  const seg = (L, f, k, first) => L.length >= k ? f(L) : (first ? L : L.slice(1));
  const ROOT9 = ["Pentatónica","Menor armónica","Menor melódica","3 notas por cuerda","Frases combinadas"];
  function order(ms, seq, root){
    const R = ms.map((m, i) => pc(m) === root ? i : -1).filter(i => i >= 0);
    if(!R.length) return null;
    const T = ms.length - 1, r0 = R[0], r1 = R[R.length-1];
    switch(seq){
      case "updown": return lin(up(r0,T), dn(T,0), up(0,r0));
      case "downup": return lin(dn(r1,0), up(0,T), dn(T,r1));
      case "dn": return lin(dn(r1,0), up(0,r0));
      case "g3": case "g4": { const k = seq === "g3" ? 3 : 4, g = grp(k); return [...seg(up(r0,T), g, k, true), ...g(dn(T,0)), ...seg(up(0,r0), g, k, false)]; }
      case "th": return [...seg(up(r0,T), thr, 3, true), ...thr(dn(T,0)), ...seg(up(0,r0), thr, 3, false)];
      case "d3": case "d4": { const k = seq === "d3" ? 3 : 4, g = grp(k); return [...seg(dn(r1,0), g, k, true), ...seg(up(0,r0), g, k, false)]; }
      case "dth": return [...seg(dn(r1,0), thr, 3, true), ...seg(up(0,r0), thr, 3, false)];
    }
    return null;
  }
  const root = cat => ROOT9.includes(cat) ? 9 : 0;
  const EN = typeof window !== "undefined" && window.DS_LANG === "en";
  function tip(seq, r){
    const n = EN ? (r === 9 ? "A" : "C") : (r === 9 ? "La" : "Do");
    if(["dn","d3","d4","dth"].includes(seq)) return EN ? `Starts on the highest ${n} of the position, goes down to the lowest note and resolves up to the low ${n}, the root.` : `Empieza en el ${n} más agudo de la posición, baja hasta la nota más grave y resuelve subiendo al ${n} grave, la raíz.`;
    if(seq === "downup") return EN ? `Starts and ends on the high ${n}, the root: down to the lowest note of the position, up to the highest and back to that ${n}.` : `Empieza y termina en el ${n} agudo, la raíz: baja hasta la nota más grave de la posición, sube hasta la más aguda y vuelve a ese ${n}.`;
    return EN ? `Starts and ends on ${n}, the root: up to the highest note of the position, down to the lowest and back up to ${n}.` : `Empieza y termina en ${n}, la raíz: sube hasta la nota más aguda de la posición, baja hasta la más grave y vuelve a ${n}.`;
  }
  /* alturas de las frases de La menor (mismo cálculo que Sinistra) para que Dextra recorra el mismo camino */
const RUN = {6:[5,7,8,10],5:[5,7,8,10],4:[5,7,9,10],3:[5,7,9,10],2:[5,6,8,10],1:[5,7,8,10]};
const CT = {6:[5,1],5:[7,3],4:[7,3],3:[5,1],2:[5,1],1:[5,1]};
/* Escala de La menor natural. Cuando un grupo de 3 o más notas en una cuerda sigue a otro grupo en la cuerda grave
   de al lado, continúa la escala desde la última nota (antes usaba la caja fija y, al pasar de la cuerda 3 a la 2,
   afinada a distancia de tercera mayor, repetía nota). */
const OPEN_P = {6:40,5:45,4:50,3:55,2:59,1:64}, AMIN = [9,11,0,2,4,5,7];
const nextInScale = p => { let q = p + 1; while(!AMIN.includes(((q % 12) + 12) % 12)) q++; return q; };
function phraseNotes(strs){
  const out = []; let i = 0, prevRun = null;
  while(i < strs.length){
    let j = i; while(j < strs.length && strs[j] === strs[i]) j++;
    const s = strs[i], k = j - i;
    const cont = prevRun && prevRun.s === s + 1 && (k >= 3 || prevRun.k >= 3);
    if(k === 1){ out.push({s, f:CT[s][0], d:CT[s][1]}); prevRun = null; }
    else if(cont){
      let p = OPEN_P[prevRun.s] + out[out.length-1].f; const fr = [];
      for(let q = 0; q < k; q++){ p = nextInScale(p); fr.push(p - OPEN_P[s]); }
      const span = fr[fr.length-1] - fr[0];
      const ds = span <= 3 ? fr.map(f => f - fr[0] + 1) : ({2:[1,4],3:[1,2,4],4:[1,2,3,4]})[k];
      fr.forEach((f,q) => out.push({s, f, d:ds[q]}));
      prevRun = {s, k};
    }
    else {
      prevRun = {s, k};
      const fr = RUN[s].slice(0, k), span = fr[fr.length-1] - fr[0];
      const ds = span <= 3 ? fr.map(f => f - fr[0] + 1) : ({2:[1,4],3:[1,2,4],4:[1,2,3,4]})[k];
      fr.forEach((f,q) => out.push({s, f, d:ds[q]}));
    }
    i = j;
  }
  return out;
}
  const phraseM = strs => phraseNotes(strs).map(n => OPEN_P[n.s] + n.f);
  return {order, root, tip, phraseM};
})();
const ENC = (function(){
  const TUNE = {6:40,5:45,4:50,3:55,2:59,1:64};
  const MAJ = [0,2,4,5,7,9,11], DOR = [0,2,3,5,7,9,10], MIX = [0,2,4,5,7,9,10], LOC = [0,1,3,5,6,8,10];
  const TYPES = [
    {k:"SD-IC", n:"SD→IC", d:"superior diatónica y luego inferior cromática", seq:["SD","IC"]},
    {k:"IC-SD", n:"IC→SD", d:"inferior cromática y luego superior diatónica", seq:["IC","SD"]},
    {k:"SC-IC", n:"SC→IC", d:"superior cromática y luego inferior cromática", seq:["SC","IC"]},
    {k:"IC-SC", n:"IC→SC", d:"inferior cromática y luego superior cromática", seq:["IC","SC"]},
    {k:"SD-ID", n:"SD→ID", d:"superior diatónica y luego inferior diatónica", seq:["SD","ID"]},
    {k:"ID-SD", n:"ID→SD", d:"inferior diatónica y luego superior diatónica", seq:["ID","SD"]},
    {k:"SD-2IC", n:"SD→2IC", d:"superior diatónica y luego doble cromática inferior", seq:["SD","IC2","IC"]},
    {k:"ID-2SC", n:"ID→2SC", d:"inferior diatónica y luego doble cromática superior", seq:["ID","SC2","SC"]},
    {k:"ALT-AB", n:"alterna SD→IC / IC→SD", d:"alternando: un objetivo por arriba (SD→IC) y el siguiente por abajo (IC→SD)", alt:["SD-IC","IC-SD"]},
    {k:"ALT-BA", n:"alterna IC→SD / SD→IC", d:"alternando: un objetivo por abajo (IC→SD) y el siguiente por arriba (SD→IC)", alt:["IC-SD","SD-IC"]},
    {k:"ALT-CR", n:"alterna SC→IC / IC→SC", d:"alternando cromáticas: SC→IC en un objetivo e IC→SC en el siguiente", alt:["SC-IC","IC-SC"]}
  ];
  const TBY = Object.fromEntries(TYPES.map(t => [t.k, t]));
  const CTX_DEF = [
    {cat:"Enclosures en tríadas", n:"Tríada mayor", pcs:[0,4,7], sc:MAJ, scn:"Do mayor", w:5},
    {cat:"Enclosures en tríadas", n:"Tríada menor", pcs:[0,3,7], sc:DOR, scn:"Do dórico", w:5},
    {cat:"Enclosures en cuatriadas", n:"Maj7", pcs:[0,4,7,11], sc:MAJ, scn:"Do mayor", w:5},
    {cat:"Enclosures en cuatriadas", n:"m7", pcs:[0,3,7,10], sc:DOR, scn:"Do dórico", w:5},
    {cat:"Enclosures en cuatriadas", n:"7", pcs:[0,4,7,10], sc:MIX, scn:"Do mixolidio", w:5},
    {cat:"Enclosures en cuatriadas", n:"m7♭5", pcs:[0,3,6,10], sc:LOC, scn:"Do locrio", w:5},
    {cat:"Enclosures en escala mayor", n:"Mayor", pcs:MAJ, sc:MAJ, scn:"Do mayor", w:4, scale:true}
  ];
  function posMap(pcs, f0, w){
    const n = [];
    for(const s of [6,5,4,3,2,1]) for(let f=f0; f<f0+w; f++){ const m = TUNE[s]+f; if(pcs.includes(m%12) && !n.some(x => x.m === m)) n.push({s,f,m}); }
    return n.sort((a,b) => a.m - b.m);
  }
  const distOf = map => [6,5,4,3,2,1].map(s => map.filter(x => x.s === s).length).join("·");
  /* Rellena los huecos de una posición: si entre dos notas seguidas del mapa falta una nota de la escala (o del acorde),
     se añade en la cuerda de la nota grave estirando un traste por encima de la ventana, o en la de la aguda un traste por debajo.
     La selección de posiciones (y por tanto la numeración) no cambia: solo se completa el contenido. */
  function fillGaps(notes, pcs, f0, w){
    const out = notes.slice(), pc = m => ((m % 12) + 12) % 12;
    const off = c => c.f < f0 ? f0 - c.f : c.f > f0 + w - 1 ? c.f - (f0 + w - 1) : 0;
    for(let i = 0; i < out.length - 1; i++){
      const a = out[i], b = out[i+1];
      let q = a.m + 1; while(q < b.m && !pcs.includes(pc(q))) q++;
      if(q >= b.m) continue;
      const c = [a.s, b.s].map(s => ({s, f: q - TUNE[s], m: q})).filter(x => x.f >= Math.max(0, f0 - 1) && x.f <= f0 + w).sort((x, y) => off(x) - off(y))[0];
      if(c) out.splice(i + 1, 0, c);
    }
    return out;
  }
  
  function uniqueMaps(pcs, w, ok = () => true){
    const seen = new Set(), out = [];
    for(let f0=1; f0<=12; f0++){ const map = posMap(pcs, f0, w), d = distOf(map); if(seen.has(d) || !ok(map)) continue; seen.add(d); out.push({f0, map}); }
    return out;
  }
  const mod = (a, n) => ((a % n) + n) % n;
  function neigh(m, sc, up){ let k = m + (up ? 1 : -1); while(!sc.includes(mod(k,12))) k += up ? 1 : -1; return k; }
  const pitch = (r, m, sc) => ({SD:neigh(m,sc,true), ID:neigh(m,sc,false), SC:m+1, IC:m-1, SC2:m+2, IC2:m-2})[r];
  function place(p, ts, prevS, x){
    let best = null;
    for(const s of [6,5,4,3,2,1]){
      const f = p - TUNE[s];
      if(f < Math.max(0, x) || f > x + 4 || Math.abs(s - ts) > 2) continue;
      const cost = 3*Math.abs(s - ts) + Math.abs(s - (prevS ?? ts));
      if(!best || cost < best.c) best = {c:cost, s, f};
    }
    return best;
  }
  function build1(targets, ctx, type, dir, x, full){
    const codes = type.alt || [type.k];
    const need = new Set(codes.flatMap(c => TBY[c].seq));
    const ok = targets.filter(t => [...need].every(r => place(pitch(r, t.m, ctx.sc), t.s, null, x)));
    if(ok.length < 3) return null;
    /* v2.11: de la primera raíz a la última (empieza y termina en Do) */
    let okr = ok;
    if(full){ const R = ok.map((t, i) => mod(t.m, 12) === 0 ? i : -1).filter(i => i >= 0);
      if(R.length >= 2 && R[R.length-1] - R[0] >= 2) okr = ok.slice(R[0], R[R.length-1] + 1); }
    const tg = dir === "asc" ? okr : okr.slice().reverse();
    const cells = []; let prev = null, last = null;
    for(let i=0;i<tg.length;i++){
      const t = tg[i], tc = TBY[codes[i % codes.length]], cell = [];
      for(const r of tc.seq){
        const p = pitch(r, t.m, ctx.sc);
        /* si la aproximación es la misma nota que la anterior (p. ej. el objetivo previo), se toca en la misma cuerda y traste */
        const b = last && last.m === p ? {s:last.s, f:last.f} : place(p, t.s, prev, x); if(!b) return null;
        cell.push({s:b.s, f:b.f, m:p, r}); prev = b.s; last = {s:b.s, f:b.f, m:p}; }
      cell.push({s:t.s, f:t.f, m:t.m, r:"T"}); prev = t.s; last = {s:t.s, f:t.f, m:t.m};
      cells.push(cell);
    }
    return {cells, skipped: targets.length - ok.length, trimmed: ok.length - okr.length};
  }
  function build(targets, ctx, type, dir, full){
    const lo = Math.min(...targets.map(t => t.f)), hi = Math.max(...targets.map(t => t.f));
    let best = null;
    for(let x = hi - 4; x <= lo; x++){
      const r = build1(targets, ctx, type, dir, x, full); if(!r) continue;
      const jumps = r.cells.reduce((a,c) => a + c.slice(1).reduce((b,n,i) => b + Math.abs(n.s - c[i].s), 0), 0);
      if(!best || r.cells.length > best.r.cells.length || (r.cells.length === best.r.cells.length && jumps < best.j)) best = {r, j:jumps, x};
    }
    return best;
  }
  /* digitación: caja de 4 trastes con más notas; la nota de fuera se toca extendiendo el 1 o el 4 */
  function fingers(notes){
    const lo = Math.min(...notes.map(n => n.f)), hi = Math.max(...notes.map(n => n.f));
    let b = lo;
    if(hi - lo >= 4){ const cnt = x => notes.filter(n => n.f >= x && n.f <= x + 3).length; b = cnt(lo + 1) > cnt(lo) ? lo + 1 : lo; }
    notes.forEach(n => { n.d = n.f === 0 ? 0 : Math.max(1, Math.min(4, n.f - b + 1)); });
    return hi - lo >= 4 ? (b === lo ? 4 : 1) : 0;
  }
  /* Las especificaciones se generan dos veces: con las posiciones originales (deciden qué ejercicios existen,
     su número y los alias de Dextra, para que la numeración no cambie) y con las posiciones completas
     (sin huecos de escala: dan las notas que se tocan). */
  function genSpecs(full){
  const specs = [];
  CTX_DEF.forEach(c => {
    const forms0 = c.scale ? uniqueMaps(c.pcs, c.w, m => m.length >= 14) : uniqueMaps(c.pcs, c.w);
    const forms = full ? forms0.map(f => ({f0: f.f0, map: fillGaps(f.map, c.pcs, f.f0, c.w)})) : forms0;
    forms.forEach((fm, i) => {
      const ctxName = c.scale ? `${c.n} · posición ${i+1}` : `${c.n} · forma ${i+1}`;
      TYPES.forEach(t => ["asc","desc"].forEach(dir => {
        const best = build(fm.map, c, t, dir, full);
        if(!best) return;
        const cells = best.r.cells, sub = cells[0].length === 3 ? 3 : 4;
        const notes = cells.flat(), ext = fingers(notes);
        /* rejilla: la primera aproximación es anacrusa; el objetivo cae en el tiempo; el último tiempo deja silencio */
        const grid = [null]; let k = 0;
        cells[0].slice(0, -1).forEach(() => grid.push(k++));
        cells.forEach((cell, ci) => {
          grid.push(k++);
          if(ci + 1 < cells.length) cells[ci+1].slice(0, -1).forEach(() => grid.push(k++));
          else for(let q=1;q<sub;q++) grid.push(null);
        });
        const lvl = 5;
        specs.push({ctx:c, ctxName, cat:c.cat, t, dir, notes, grid, sub, lvl, ext, skipped:best.r.skipped,
          span:[Math.min(...notes.map(n => n.f)), Math.max(...notes.map(n => n.f))], form:fm});
      }));
    });
  });
  return specs;
  }
  const specs = genSpecs(false), keyOf = sp => sp.ctxName + "|" + sp.t.k + "|" + sp.dir;
  const fullBy = new Map(genSpecs(true).map(sp => [keyOf(sp), sp]));
  let num = 4000;
  const DIRN = {asc:"ascendente", desc:"descendente"};
  /* púa: mismo cálculo que los mapas de la app */
  function pickDirs(strs, mode){
    let prev = null, ps = null;
    return strs.map((s,i) => {
      let d;
      if(i === 0) d = "D";
      else if(mode === "econ" && s !== ps && Math.abs(s - ps) === 1){ const toward = s < ps ? "D" : "U"; d = prev === toward ? toward : (prev === "D" ? "U" : "D"); }
      else d = prev === "D" ? "U" : "D";
      prev = d; ps = s; return s + d;
    });
  }
  /* cada especificación da alternate y, si cambia algún golpe, economy; un número por variante */
  const items = [];
  const toksOf = (sp, mode) => { const it = pickDirs(sp.notes.map(n => n.s), mode)[Symbol.iterator](); return sp.grid.map(g => g == null ? "-" : it.next().value); };
  specs.forEach(sp0 => ["alt","econ"].forEach(mode => {
    const strs = sp0.notes.map(n => n.s);
    if(mode === "econ" && pickDirs(strs, "econ").join() === pickDirs(strs, "alt").join()) return;
    const sp = fullBy.get(keyOf(sp0)) || sp0;
    items.push(Object.assign({}, sp, {mode, toks: toksOf(sp, mode), toks0: toksOf(sp0, mode), num: num++, base:`${sp.ctxName} · enclosure ${sp.t.n} · ${DIRN[sp.dir]}`}));
  }));
  /* Dextra: mismo patrón de púa = mismo ejercicio; se muestra el primero y se indica para qué más sirve */
  const firstBy = new Map(), alias = {}, also = {};
  items.forEach(it => {
    const key = it.toks0.join(" ");
    if(firstBy.has(key)){ const r = firstBy.get(key); alias[it.num] = r.num; (also[r.num] = also[r.num] || []).push(it); }
    else firstBy.set(key, it);
  });
  const EN = typeof window !== "undefined" && window.DS_LANG === "en";
  const TEN = {"SD-IC":"upper diatonic, then lower chromatic","IC-SD":"lower chromatic, then upper diatonic","SC-IC":"upper chromatic, then lower chromatic",
    "IC-SC":"lower chromatic, then upper chromatic","SD-ID":"upper diatonic, then lower diatonic","ID-SD":"lower diatonic, then upper diatonic",
    "SD-2IC":"upper diatonic, then double chromatic from below","ID-2SC":"lower diatonic, then double chromatic from above",
    "ALT-AB":"alternating: one target from above (UD→LC) and the next from below (LC→UD)","ALT-BA":"alternating: one target from below (LC→UD) and the next from above (UD→LC)",
    "ALT-CR":"alternating chromatics: UC→LC on one target and LC→UC on the next"};
  const CEN = {"Tríada mayor":"the C major triad","Tríada menor":"the C minor triad","Maj7":"the CMaj7 arpeggio","m7":"the Cm7 arpeggio","7":"the C7 arpeggio","m7♭5":"the Cm7♭5 arpeggio","Mayor":"the C major scale"};
  const SEN = {"Do mayor":"C major","Do dórico":"C Dorian","Do mixolidio":"C Mixolydian","Do locrio":"C Locrian"};
  const codeEn = s => s.replace(/S([DC])/g, "U$1").replace(/I([DC])/g, "L$1").replace(/alterna/g, "alternating");
  const nameEn = s => codeEn(s.replace("Tríada mayor", "Major triad").replace("Tríada menor", "Minor triad").replace("forma", "shape").replace("posición", "position").replace(/^Mayor/, "Major"));
  const alsoNow = it => (also[it.num] || []).filter(a => a.toks.join() === it.toks.join());
  const rootEnds = it => { const tg = it.notes.filter(n => n.r === "T"); return tg.length > 1 && mod(tg[0].m, 12) === 0 && mod(tg[tg.length-1].m, 12) === 0; };
  const tip = (it, hand) => {
    const s = [];
    if(EN){
      s.push(`Enclosure ${TEN[it.t.k]}, on ${CEN[it.ctx.n]}; the diatonic neighbours come from ${SEN[it.ctx.scn]}.`);
      s.push("Every target lands on the beat: the first approach note is a pickup and the last beat leaves a rest to start again.");
      if(rootEnds(it)) s.push("The first and last targets are C, the root: the exercise starts on the tonic and resolves on it.");
      s.push(`Everything between frets ${it.span[0]} and ${it.span[1]}.`);
      if(it.ext === 4) s.push("The highest fret needs a finger 4 stretch.");
      if(it.ext === 1) s.push("The lowest fret needs a finger 1 stretch.");
      if(it.skipped === 1) s.push("One outer note of the shape is left out because it can't be enclosed without leaving the position.");
      if(it.skipped > 1) s.push(`${it.skipped} outer notes of the shape are left out because they can't be enclosed without leaving the position.`);
      if(hand === "D" && alsoNow(it).length){ const ns = [...new Set(alsoNow(it).map(a => nameEn(a.ctxName + " · " + a.t.n)))]; s.push(`For the right hand it also covers: ${ns.join("; ")}.`); }
      return s.join(" ");
    }
    s.push(`Enclosure ${it.t.d}, sobre ${it.ctx.n === "Mayor" ? "la escala de Do mayor" : (it.ctx.n.startsWith("Tríada") ? "la " + it.ctx.n.toLowerCase() + " de Do" : "el arpegio " + it.ctx.n + " de Do")}; las notas diatónicas salen de ${it.ctx.scn}.`);
    s.push("Cada objetivo cae en el tiempo: la primera aproximación entra como anacrusa y el último tiempo deja silencio para volver.");
    if(rootEnds(it)) s.push("El primer y el último objetivo son Do, la raíz: el ejercicio arranca en la tónica y resuelve en ella.");
    s.push(`Todo entre los trastes ${it.span[0]} y ${it.span[1]}.`);
    if(it.ext === 4) s.push("El traste más alto pide extender el 4.");
    if(it.ext === 1) s.push("El traste más bajo pide extender el 1.");
    if(it.skipped === 1) s.push("Se omite 1 nota extrema de la forma porque no se puede rodear sin salir de posición.");
    if(it.skipped > 1) s.push(`Se omiten ${it.skipped} notas extremas de la forma porque no se pueden rodear sin salir de posición.`);
    if(hand === "D" && alsoNow(it).length){ const ns = [...new Set(alsoNow(it).map(a => a.ctxName + " · " + a.t.n))]; s.push(`Para la mano derecha sirve también para: ${ns.join("; ")}.`); }
    return s.join(" ");
  };
  return {items, alias, also, tip, DIRN, PICK:{alt:"alternate", econ:"economy"}};
})();
/* ======================= VOICINGS (generador compartido por Dextra, Sinistra y Ambas) =======================
   Cuatriadas en Do (Maj7, m7, 7, m7♭5): drop 2, drop 3, abiertos (drop 2 y 4), shells y combinados (ii–V–I).
   Sinistra: la digitación del acorde. Dextra: el patrón de mano derecha sobre el grupo de cuerdas.
   Ambas: los dos a la vez. Numeración 7000–7999 compartida; Dextra y Sinistra muestran una sola vez
   lo que para esa mano es idéntico. El orden de generación fija los números: lo nuevo se añade al final. */
const VOI = (function(){
  const TUNE = {6:40,5:45,4:50,3:55,2:59,1:64};
  const EN = typeof window !== "undefined" && window.DS_LANG === "en";
  const NOTE = ["C","D♭","D","E♭","E","F","G♭","G","A♭","A","B♭","B"];
  const Q = {
    "Maj7":{pcs:[0,4,7,11], sym:"maj7"}, "m7":{pcs:[0,3,7,10], sym:"m7"},
    "7":{pcs:[0,4,7,10], sym:"7"}, "m7♭5":{pcs:[0,3,6,10], sym:"m7♭5"}
  };
  const QN = ["Maj7","m7","7","m7♭5"];
  const FAM = {
    d2:{n:"Drop 2", cat:"Drop 2", drop:[2], sets:[[4,3,2,1],[5,4,3,2],[6,5,4,3]]},
    d3:{n:"Drop 3", cat:"Drop 3", drop:[3], sets:[[6,4,3,2],[5,3,2,1]]},
    d24:{n:"Abierto (drop 2 y 4)", cat:"Voicings abiertos", drop:[2,4], sets:[[6,5,3,2],[5,4,2,1]]}
  };
  const setName = s => s.join("-");
  /* voicing de 4 notas: posición cerrada desde la inversión, luego se bajan una octava las voces indicadas (desde arriba) */
  function dropVoicing(pcs, root, inv, drop){
    const tones = [0,1,2,3].map(i => pcs[(i + inv) % 4]);
    const close = []; let last = -1;
    tones.forEach(pc => { let m = 48 + ((pc + root) % 12); while(m <= last) m += 12; close.push(m); last = m; });
    const v = close.slice();
    drop.forEach(k => { v[4 - k] -= 12; });
    return v.sort((a,b) => a - b);
  }
  /* coloca las voces (grave→aguda) en las cuerdas del grupo (grave→aguda); elige la octava más baja jugable */
  function placeOn(pitches, set, minF){
    for(let oct=-24; oct<=24; oct+=12){
      const fr = pitches.map((p,i) => p + oct - TUNE[set[i]]);
      if(fr.every(f => f >= minF && f <= 17) && Math.max(...fr) - Math.min(...fr) <= 5) return set.map((s,i) => ({s, f:fr[i], m:pitches[i] + oct}));
    }
    return null;
  }
  function fingers(notes){
    const minF = Math.min(...notes.map(n => n.f));
    const order = notes.slice().sort((a,b) => a.f - b.f || b.s - a.s);
    let prev = 0, ok = true;
    order.forEach(n => { n.d = Math.max(prev + 1, n.f - minF + 1); prev = n.d; if(n.d > 4) ok = false; });
    if(!ok) order.forEach(n => { n.d = Math.min(4, n.f - minF + 1); }); /* un dedo por traste; las notas del mismo traste, en cejilla */
    return notes;
  }
  const label = (q, root, bassPc) => NOTE[root % 12] + Q[q].sym + (bassPc !== root % 12 ? "/" + NOTE[bassPc] : "");
  function chord(q, root, notes){ fingers(notes); return {q, root, notes, label: label(q, root, notes[0].m % 12)}; }
  /* todas las inversiones de una cuatriada en un grupo de cuerdas, ordenadas mástil arriba */
  function inversions(q, root, fam, set){
    const out = [];
    for(let inv=0; inv<4; inv++){ const p = placeOn(dropVoicing(Q[q].pcs, root, inv, fam.drop), set, 1); if(p) out.push(chord(q, root, p)); }
    return out.sort((a,b) => a.notes[0].f - b.notes[0].f);
  }
  /* todas las colocaciones posibles (para conducir voces) */
  function allPlacements(q, root, fam, set){
    const out = [];
    for(let inv=0; inv<4; inv++){
      const pv = dropVoicing(Q[q].pcs, root, inv, fam.drop);
      for(let oct=-24; oct<=24; oct+=12){
        const fr = pv.map((p,i) => p + oct - TUNE[set[i]]);
        if(fr.every(f => f >= 1 && f <= 15) && Math.max(...fr) - Math.min(...fr) <= 5) out.push(chord(q, root, set.map((s,i) => ({s, f:fr[i], m:pv[i] + oct}))));
      }
    }
    return out;
  }
  /* shells: fundamental + 3.ª + 7.ª (R-3-7 o R-7-3), fundamental en 6.ª o 5.ª */
  const SHELL = [{n:"R-3-7", set6:[6,5,4], set5:[5,4,3], ord:[0,1,3]}, {n:"R-7-3", set6:[6,4,3], set5:[5,3,2], ord:[0,3,1]}];
  function shellPlacements(q, root){
    const pcs = Q[q].pcs, out = [];
    SHELL.forEach(sh => [6,5].forEach(b => {
      const set = sh["set" + b];
      const pcsOrd = sh.ord.map(i => (pcs[i] + root) % 12);
      for(let rf=1; rf<=12; rf++){
        const bm = TUNE[set[0]] + rf; if(bm % 12 !== pcsOrd[0]) continue;
        const ms = [bm]; for(let i=1;i<3;i++){ let m = ms[i-1] + 1; while(m % 12 !== pcsOrd[i]) m++; ms.push(m); }
        const fr = ms.map((m,i) => m - TUNE[set[i]]);
        if(fr.every(f => f >= 1 && f <= 15) && Math.max(...fr) - Math.min(...fr) <= 4){
          const c = chord(q, root, set.map((s,i) => ({s, f:fr[i], m:ms[i]}))); c.shell = sh.n; c.bass = b; out.push(c);
        }
      }
    }));
    return out;
  }
  const dist = (a, b) => { const x = a.notes.map(n => n.m).sort((p,q) => p - q), y = b.notes.map(n => n.m).sort((p,q) => p - q);
    let d = 0; for(let i=0;i<Math.max(x.length,y.length);i++) d += Math.abs((x[i] ?? x[x.length-1]) - (y[i] ?? y[y.length-1])); return d; };
  const posOf = c => c.notes.reduce((a,n) => a + n.f, 0) / c.notes.length;
  /* conducción de voces: cada acorde elige la colocación más cercana al anterior */
  /* v2.8.3 · conducción de voces: notas cercanas, pero sin saltos de más de 4 trastes si hay un acorde en la zona */
  const cost = (a, b, f) => dist(a, b) + (Math.abs(posOf(a) - posOf(b)) > 4 || Math.abs(posOf(f) - posOf(b)) > 4 ? 1000 : 0);
  function lead(first, options){ const seq = [first]; options.forEach(opts => { const prev = seq[seq.length-1]; seq.push(opts.slice().sort((a,b) => cost(prev,a,first) - cost(prev,b,first) || Math.abs(posOf(prev) - posOf(a)) - Math.abs(posOf(prev) - posOf(b)))[0]); }); return seq; }
  const II_V_I = {may:{n:"ii–V–I mayor", ch:[["m7",2],["7",7],["Maj7",0],["Maj7",0]], lab:"Dm7 · G7 · Cmaj7"},
                  men:{n:"ii–V–i menor", ch:[["m7♭5",2],["7",7],["m7",0],["m7",0]], lab:"Dm7♭5 · G7 · Cm7"}};
  const SEQS = [];
  /* 1 · inversiones mástil arriba y abajo, por familia, grupo y calidad */
  Object.entries(FAM).forEach(([fk, fam]) => fam.sets.forEach(set => QN.forEach(q => {
    const inv = inversions(q, 0, fam, set); if(inv.length < 4) return;
    [["sube", inv], ["baja", inv.slice().reverse()]].forEach(([dn, chs]) =>
      SEQS.push({cat:fam.cat, fam:fk, name:`C${Q[q].sym === "maj7" ? "maj7" : Q[q].sym} · ${fam.n} · cuerdas ${setName(set)} · inversiones ${dn === "sube" ? "subiendo" : "bajando"}`, chords:chs, kind:"inv", set}));
  })));
  /* 2 · shells: las cuatro formas de cada calidad */
  QN.forEach(q => {
    const pl = shellPlacements(q, 0);
    const pick = [["R-3-7",6],["R-7-3",6],["R-3-7",5],["R-7-3",5]].map(([n,b]) => pl.filter(c => c.shell === n && c.bass === b).sort((a,c) => posOf(a) - posOf(c))[0]).filter(Boolean);
    if(pick.length === 4) SEQS.push({cat:"Shells", fam:"sh", name:`C${Q[q].sym} · shells · las 4 formas`, chords:pick, kind:"shell"});
  });
  /* 3 · combinados: ii–V–I con conducción de voces */
  Object.entries(II_V_I).forEach(([mk, pr]) => {
    Object.entries(FAM).forEach(([fk, fam]) => fam.sets.forEach(set => {
      const firsts = allPlacements(pr.ch[0][0], pr.ch[0][1], fam, set).sort((a,b) => posOf(a) - posOf(b));
      const seen = new Set();
      firsts.forEach(f0 => {
        const k = f0.label; if(seen.has(k)) return; seen.add(k);
        const seq = lead(f0, pr.ch.slice(1).map(([q,r]) => allPlacements(q, r, fam, set)));
        seq[3] = seq[2];
        SEQS.push({cat:"Combinados", fam:fk, name:`${pr.n} · ${fam.n} · cuerdas ${setName(set)} · desde ${f0.label}`, chords:seq, kind:"251", set});
      });
    }));
    [6,5].forEach(b => {
      const f0 = shellPlacements(pr.ch[0][0], pr.ch[0][1]).filter(c => c.bass === b).sort((a,c) => posOf(a) - posOf(c))[0]; if(!f0) return;
      const seq = lead(f0, pr.ch.slice(1).map(([q,r], i) => shellPlacements(q, r).filter(c => c.bass === (i % 2 === 0 ? (b === 6 ? 5 : 6) : b))));
      seq[3] = seq[2];
      SEQS.push({cat:"Combinados", fam:"sh", name:`${pr.n} · shells · desde la ${b}.ª cuerda`, chords:seq, kind:"251"});
    });
    /* familias mezcladas */
    [["sh","sh","d2","d2"],["d3","d3","d2","d2"],["sh","d3","d2","d2"]].forEach(mix => {
      const opts = (q, r, f) => f === "sh" ? shellPlacements(q, r) : FAM[f].sets.flatMap(set => allPlacements(q, r, FAM[f], set));
      const f0s = opts(pr.ch[0][0], pr.ch[0][1], mix[0]).sort((a,b) => posOf(a) - posOf(b));
      [f0s.find(c => posOf(c) >= 3), f0s.find(c => posOf(c) >= 8)].filter(Boolean).forEach((f0, zi) => {
        const seq = lead(f0, pr.ch.slice(1).map(([q,r], i) => opts(q, r, mix[i+1])));
        seq[3] = seq[2];
        const nm = mix.slice(0, 3).map(f => f === "sh" ? "shell" : FAM[f].n.replace(" (drop 2 y 4)", "")).join(" → ");
        SEQS.push({cat:"Combinados", fam:"mix", name:`${pr.n} · ${nm} · ${zi ? "zona aguda" : "zona grave"}`, chords:seq, kind:"mix"});
      });
    });
  });
  /* patrones de mano derecha */
  const FING = ["p","i","m","a"];
  const PAT = [
    {k:"pinza", n:"pinza p i m a", sub:1, per: c => { const t = c.notes.map((n,i) => n.s + FING[i]).join("+"); return [t, t]; }},
    {k:"hib", n:"híbrido púa + m a c", sub:1, per: c => { const t = c.notes.map((n,i) => n.s + (i === 0 ? "D" : ["m","a","c"][i-1])).join("+"); return [t, t]; }},
    {k:"arp", n:"arpegio p i m a", sub:0, per: c => { const t = c.notes.map((n,i) => n.s + FING[i]); return t.concat(t); }},
    {k:"iyv", n:"arpegio ida y vuelta", sub:0, per: c => { const t = c.notes.map((n,i) => n.s + FING[i]); const r = t.concat(t.slice(1,-1).reverse()); return c.notes.length === 4 ? r : r.concat(r); }},
    {k:"ras", n:"rasgueo del grupo ⊓V", sub:2, per: c => { const ss = c.notes.map(n => n.s), r = `:${Math.max(...ss)}-${Math.min(...ss)}`; return ["D"+r, "U"+r, "D"+r, "U"+r]; }}
  ];
  const subOf = (p, chs) => p.sub || (p.k === "arp" ? chs[0].notes.length : (chs[0].notes.length === 4 ? 3 : 4));
  const DIRN = {"inversiones subiendo":"inversions going up","inversiones bajando":"inversions going down"};
  const items = []; let num = 7000;
  SEQS.forEach((sq, si) => PAT.forEach(p => {
    const sizes = new Set(sq.chords.map(c => c.notes.length));
    if(sizes.size > 1 && (p.k === "arp" || p.k === "iyv")) { /* tamaños mezclados: el arpegio se adapta a cada acorde */ }
    const sub = p.k === "arp" ? (sizes.size > 1 ? 0 : sq.chords[0].notes.length) : (p.k === "iyv" ? (sizes.size > 1 ? 0 : subOf(p, sq.chords)) : p.sub);
    if(sub === 0) return;
    const toks = [], seg = [];
    sq.chords.forEach((c, ci) => { const t = p.per(c); t.forEach(x => { toks.push(x); seg.push(ci); }); });
    if(toks.length % sub) return;
    const t = Math.min(300, Math.round(6 * 60 / sub)), bpm = p.k === "pinza" || p.k === "hib" ? [50,100] : p.k === "ras" ? [60,120] : [Math.max(40, Math.round(t*0.6/2)*2), t];
    const sets = new Set(sq.chords.map(c => c.notes.map(n => n.s).join("-")));
    const dname = sets.size === 1 && sq.fam !== "mix" && sq.fam !== "sh" ? `${FAM[sq.fam].n} · cuerdas ${[...sets][0]} · ${p.n}` : `${sq.name} · ${p.n}`;
    items.push({num: num++, sq, si, p, sub, toks, seg, bpm, dname, aname:`${sq.name} · ${p.n}`});
  }));
  /* alias: Sinistra (mismo acorde, mismo ritmo de cambio) y Dextra (misma púa/dedos) */
  const aliasS = {}, aliasD = {}, alsoD = {}, firstS = new Map(), firstD = new Map();
  items.forEach(it => {
    if(firstS.has(it.si)) aliasS[it.num] = firstS.get(it.si).num; else firstS.set(it.si, it);
    const kd = it.toks.join(" ");
    if(firstD.has(kd)){ const r = firstD.get(kd); aliasD[it.num] = r.num; (alsoD[r.num] = alsoD[r.num] || []).push(it); } else firstD.set(kd, it);
  });
  const famTip = {d2:["En drop 2 la segunda voz desde arriba baja una octava: cuatro cuerdas seguidas.","In drop 2 the second voice from the top drops an octave: four adjacent strings."],
    d3:["En drop 3 baja la tercera voz desde arriba: el bajo queda separado por una cuerda.","In drop 3 the third voice from the top drops an octave: the bass sits one string apart."],
    d24:["Abierto (drop 2 y 4): bajan la segunda y la cuarta voz; dos grupos de dos cuerdas con un salto en medio.","Open voicing (drop 2 and 4): the second and fourth voices drop; two pairs of strings with a skip in between."],
    sh:["Shell: fundamental, 3.ª y 7.ª, lo esencial del acorde. La 5.ª no está.","Shell: root, 3rd and 7th, the essential chord tones. No 5th."],
    mix:["Familias mezcladas: cada acorde elige el voicing más cercano al anterior.","Mixed families: each chord takes the voicing closest to the previous one."]};
  const patTip = {pinza:["Pinza: las notas a la vez con p i m a, sin rozar las cuerdas que no son del acorde.","Pinch: all notes together with p i m a, without touching strings outside the chord."],
    hib:["Híbrido: púa ⊓ en el bajo y m a c en las voces altas, todo en el mismo instante.","Hybrid: pick ⊓ on the bass and m a c on the upper voices, all at the same instant."],
    arp:["Arpegio p i m a: cada dedo en su cuerda, el acorde pisado entero.","Arpeggio p i m a: each finger on its own string, the whole chord held down."],
    iyv:["Arpegio de ida y vuelta: sube y baja sin repetir la nota aguda.","Up-and-down arpeggio: up and back without repeating the top note."],
    ras:["Rasgueo solo del grupo de cuerdas: si hay una cuerda en medio que no es del acorde, la apaga la izquierda.","Strum only the string group: if a string in the middle isn't part of the chord, the left hand mutes it."]};
  const L = EN ? 1 : 0;
  function tip(it, hand){
    const s = [];
    const labs = it.sq.chords.map(c => c.label).join(" · ");
    s.push((EN ? "Chords: " : "Acordes: ") + labs + ".");
    s.push(famTip[it.sq.fam][L]);
    if(hand !== "S") s.push(patTip[it.p.k][L]);
    if(hand === "S") s.push(EN ? "Suggested fingering; each chord is held for two beats and the change starts during the second beat." : "Digitación sugerida; cada acorde dura dos tiempos y el cambio empieza durante el segundo.");
    if(it.sq.kind !== "inv" && hand !== "D") s.push(EN ? "Voice leading: notes shared between chords stay put; the rest move to the nearest note." : "Conducción de voces: las notas comunes se quedan y el resto se mueve a la nota más cercana.");
    if(hand === "D" && alsoD[it.num]) s.push(EN ? `The right hand plays exactly the same on ${alsoD[it.num].length} other voicing exercises of this family.` : `La mano derecha toca exactamente lo mismo en otros ${alsoD[it.num].length} ejercicios de voicings.`);
    return s.join(" ");
  }
  const TR = [["inversiones subiendo","inversions going up"],["inversiones bajando","inversions going down"],["Abierto (drop 2 y 4)","Open (drop 2 and 4)"],
    ["las 4 formas","the 4 shapes"],["desde la 6.ª cuerda","from the 6th string"],["desde la 5.ª cuerda","from the 5th string"],["ii–V–I mayor","major ii–V–I"],["ii–V–i menor","minor ii–V–i"],
    ["zona grave","low register"],["zona aguda","high register"],["pinza p i m a","pinch p i m a"],["híbrido púa + m a c","hybrid pick + m a c"],["arpegio p i m a","arpeggio p i m a"],
    ["arpegio ida y vuelta","up-and-down arpeggio"],["rasgueo del grupo ⊓V","string-group strum ⊓V"],["cuerdas ","strings "],["desde ","from "]];
  const nm = s => EN ? TR.reduce((a,[x,y]) => a.split(x).join(y), s) : s;
  return {items, aliasS, aliasD, tip, PAT, SEQS, nm, EN};
})();
const DEX = (function(){
/* ============ Datos: ramas ============ */
const BRANCHES = {
  alt:{n:"Alternate picking", c:"var(--frost)"},
  hyb:{n:"Hybrid picking", c:"var(--teal)"},
  swp:{n:"Sweep y economy", c:"var(--purple)"},
  map:{n:"Escalas y arpegios", c:"var(--yellow)"},
  ras:{n:"Rasgado", c:"var(--orange)"},
  rit:{n:"Rítmica", c:"var(--green)"},
  enc:{n:"Enclosures", c:"var(--red)"},
  voi:{n:"Voicings", c:"var(--acc-s)"}
};
const SUBN = {1:"negras",2:"corcheas",3:"tresillos",4:"semicorcheas",5:"quintillos",6:"seisillos",7:"septillos",8:"fusas"};
const ROMAN = ["","I","II","III","IV","V"];
const clampB = v => Math.max(40, Math.min(300, Math.round(v)));
const range = (target, f=0.6) => [clampB(Math.round(target*f/2)*2), clampB(target)];
const byNps = (sub, nps) => range(nps*60/sub);

/* Tokens:
   "5D" púa abajo en cuerda 5 · "5U" arriba · "3m" dedo · "5D+2m" simultáneo · ">" acento · "-" silencio
   Rasgado: "D"/"U" (rango del ejercicio) · "d"/"u" sin sonar · "XD"/"XU" apagado · "D:4-1" rango propio · "De" rasgueo con dedo e
*/
function parse(tok, ex){
  if(tok === "-") return {rest:true};
  let acc = false; if(tok[0] === ">"){acc = true; tok = tok.slice(1);}
  let m;
  if((m = tok.match(/^(X?)([DUdu])([eamip]?)(?::(\d)-(\d))?$/))){
    const ghost = m[2] === "d" || m[2] === "u";
    const r = m[4] ? [+m[4], +m[5]] : (ex.range || [6,1]);
    return {strum:true, dir:m[2].toUpperCase(), ghost, mute:!!m[1], finger:m[3]||"", lo:r[0], hi:r[1], acc};
  }
  const notes = tok.split("+").map(p => {const q = p.match(/^(\d)([DUpimac])$/); return q ? {s:+q[1], k:q[2]} : null;});
  if(notes.some(n => !n)) throw new Error("token " + tok);
  return {notes, acc};
}

/* Generadores con dirección por paridad (movimiento continuo) */
function alt(strings, sub, start="D"){
  let seq = strings.slice();
  while(seq.length % sub || seq.length % 2) seq = seq.concat(strings);
  const other = start === "D" ? "U" : "D";
  return seq.map((s,i) => s + (i%2 ? other : start));
}
function mask(m, sub, opts={}){ // m: o sonido, O acento, . sin sonar, x apagado, - silencio (solo púa)
  return m.split("").map((c,i) => {
    const dir = opts.force || (i%2 ? "U" : "D");
    if(opts.string){
      if(c === "-" || c === ".") return "-";
      return (c === "O" ? ">" : "") + opts.string + dir;
    }
    if(c === ".") return dir.toLowerCase() + (opts.r ? ":" + opts.r : "");
    const r = opts.r ? ":" + opts.r : "";
    if(c === "x") return "X" + dir + r;
    return (c === "O" ? ">" : "") + dir + r;
  });
}
const POS = ["1","e","&","a"];
function hitsLabel(m){ // posiciones de golpes acentuados en una rejilla de semicorcheas
  const out = [];
  m.split("").forEach((c,i) => { if(c === "O") out.push((Math.floor(i/4)+1) + (i%4 ? POS[i%4] : "")); });
  return out.join(" · ");
}

const EX = [];
let uid = 0;
function add(b, cat, name, sub, steps, o={}){
  const ex = {id: b + "-" + (++uid), b, cat, name, sub, steps: Array.isArray(steps) ? steps : steps.split(" "),
    bpm: o.bpm || byNps(sub, o.nps || 10), lvl: o.lvl || 1, tip: o.tip || "", range: o.range, mute: o.mute, pm: o.pm, tags: o.tags || []};
  ex.parsed = ex.steps.map(t => parse(t, ex));
  ex.beats = o.beats || [sub];
  ex.mixed = ex.beats.some(b => b !== ex.beats[0]);
  ex.info = []; let bi = 0;
  while(ex.info.length < ex.steps.length){ const sb = ex.beats[bi % ex.beats.length]; for(let k=0;k<sb;k++) ex.info.push({b:bi, k, sub:sb}); bi++; }
  ex.nBeats = bi;
  ex.subLabel = ex.mixed ? "modulación " + ex.beats.join("·") : SUBN[sub];
  if(ex.info.length !== ex.steps.length) console.warn("compás incompleto", name);
  EX.push(ex);
}

/* ---------- ALTERNATE PICKING ---------- */
const npsSingle = {2:8, 3:10, 4:11, 5:11.5, 6:12, 8:12};
const lvlSub = {2:1,3:1,4:2,5:3,6:2,8:3};
[6,3,1].forEach(s => [2,3,4,5,6,8].forEach(sub => add("alt","Cuerda única", `Cuerda ${s} · ${SUBN[sub]}`, sub, alt([s], sub), {
  nps: npsSingle[sub], lvl: lvlSub[sub],
  tip: sub % 2 ? "Agrupación impar: el primer tiempo cae en ⊓ y el siguiente en V. Mantén el acento en el tiempo, no en la púa abajo." :
    (s === 1 ? "Cuerda aguda: ataque mínimo, la púa apenas atraviesa la cuerda. Muñeca suelta, el antebrazo no participa." :
     s === 6 ? "Cuerda grave: más masa, misma amplitud. Que ⊓ y V suenen iguales en volumen y color." :
     "Busca simetría: mismo recorrido y misma dinámica en ⊓ y V. Graba y escucha si el V se hunde.")})));

[0,1,2,3].forEach(p => {const m = "oooo".split("").map((c,i) => i===p ? "O" : "o").join("").repeat(4);
  add("alt","Acentos desplazados", `Acento en “${POS[p]}” · semicorcheas`, 4, mask(m,4,{string:4}), {nps:9, lvl:2,
    tip: p%2 ? "Acento en golpe V: el reto es dar peso al V sin rigidizar. Las no acentuadas, casi ghost." : "Acento en ⊓: diferencia clara de dinámica, sin cambiar el tempo de la mano."});});
[0,1,2].forEach(p => {const m = "ooo".split("").map((c,i) => i===p ? "O" : "o").join("").repeat(4);
  add("alt","Acentos desplazados", `Acento ${p+1}/3 · tresillos`, 3, mask(m,3,{string:4}), {nps:8.5, lvl:2,
    tip:"En tresillos el acento alterna dirección cada tiempo (⊓ en el 1, V en el 2). Es el ejercicio clave para independizar acento y dirección."});});
add("alt","Acentos desplazados", "Acento de 4 en 3 · tresillos (polirritmo)", 3, mask("Ooo".repeat(0)+"OoooOoooOooo",3,{string:4}), {nps:8.5, lvl:3,
  tip:"Acentos cada 4 notas sobre tresillos: ciclo de 3 tiempos. Cuenta el pulso, no los acentos."});
add("alt","Acentos desplazados", "Acento de 3 en 4 · semicorcheas (polirritmo)", 4, mask("OooOooOooOooOooo",4,{string:4}), {nps:9, lvl:3,
  tip:"Agrupación de 3 sobre semicorcheas (3+3+3+3+4 para cerrar compás). El acento recorre ⊓ y V."});

add("alt","Inicio en V", "Inicio en púa arriba · semicorcheas", 4, alt([5],4,"U"), {nps:10, lvl:2, tip:"Empieza cada tiempo en V. Si tu mecanismo es de escape descendente, este ejercicio lo pone a prueba."});
add("alt","Inicio en V", "Inicio en púa arriba · seisillos", 6, alt([5],6,"U"), {nps:11, lvl:3, tip:"V en el tiempo fuerte a velocidad: comprueba que el pulso no se adelanta."});

[[5,4],[3,2],[2,1]].forEach(([l,h]) => {
  add("alt","Cruce de cuerdas", `Outside ${l}–${h} · 1 nota por cuerda`, 4, [l+"D", h+"U", l+"D", h+"U"], {nps:9, lvl:2,
    tip:"Outside picking: ⊓ en la grave, V en la aguda; la púa rodea el par. Requiere trayectoria de escape hacia fuera en ambos golpes."});
  add("alt","Cruce de cuerdas", `Inside ${l}–${h} · 1 nota por cuerda`, 4, [l+"U", h+"D", l+"U", h+"D"], {nps:9, lvl:3,
    tip:"Inside picking: la púa ataca desde dentro del par. Es el cruce más exigente: evita el enganche saliendo del plano de las cuerdas."});
});
[[4,3],[2,1]].forEach(([l,h]) => [2,3,4].forEach(n => {
  const sub = n === 3 ? 6 : 4;
  add("alt","Cruce de cuerdas", `${n} notas por cuerda · ${l}–${h}`, sub, alt(Array(n).fill(l).concat(Array(n).fill(h)), sub), {nps:n===3?11:10, lvl:n===3?3:2,
    tip: n === 3 ? "3 notas por cuerda ida y vuelta: ambos cruces son outside (⊓ en la grave, V en la aguda). Prepara el salto durante la tercera nota." :
      "Número par de notas: al subir el cruce es inside (V en la grave → ⊓ en la aguda); al bajar, outside."});
}));
[[6,4],[5,3],[4,2],[3,1],[5,2],[6,1]].forEach(([l,h]) => add("alt","Salto de cuerda", `Salto ${l}–${h} · 1 nota por cuerda`, 4, [l+"D",h+"U",l+"D",h+"U"], {nps:8.5, lvl: (l-h)>2 ? 3 : 2,
  tip:"Mueve el brazo como un todo para el salto; la muñeca conserva el mismo gesto que en cuerda única."}));
[[4,2],[3,1]].forEach(([l,h]) => add("alt","Salto de cuerda", `Salto ${l}–${h} · 2 notas por cuerda`, 4, alt([l,l,h,h],4), {nps:9.5, lvl:2, tip:"El salto ocurre tras V: anticipa el desplazamiento durante el golpe, no después."}));

add("alt","Barrido de cuerdas", "6→1→6 · 1 nota por cuerda", 5, alt([6,5,4,3,2,1,2,3,4,5],5), {nps:10, lvl:3, tip:"Quintillos: diez notas en dos tiempos. La dirección del primer golpe de cada tiempo cambia."});
add("alt","Barrido de cuerdas", "6→1→6 · 2 notas por cuerda", 4, alt([6,6,5,5,4,4,3,3,2,2,1,1,1,1,2,2,3,3,4,4,5,5,6,6],4), {nps:10, lvl:2, tip:"Seis tiempos. Subiendo, todos los cruces son inside; bajando, outside. Compara qué dirección te limpia antes."});
add("alt","Barrido de cuerdas", "6→1→6 · 3 notas por cuerda", 6, alt([6,6,6,5,5,5,4,4,4,3,3,3,2,2,2,1,1,1,1,1,1,2,2,2,3,3,3,4,4,4,5,5,5,6,6,6],6), {nps:11, lvl:3, tip:"El ejercicio de referencia para escalas 3nps: alterna cruces inside y outside en cada cuerda."});
add("alt","Barrido de cuerdas", "6→1→6 · 4 notas por cuerda", 4, alt([6,6,6,6,5,5,5,5,4,4,4,4,3,3,3,3,2,2,2,2,1,1,1,1,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,6,6,6,6],4), {nps:11, lvl:2, tip:"Cuatro por cuerda: cada cruce coincide con el tiempo; inside al subir, outside al bajar. Útil para medir sincronía antes de 3nps."});

[["Pedal 3–2–3–1",[3,2,3,1],4],["Arpegio 3–2–1–2",[3,2,1,2],4],["Arpegio 4–3–2–3",[4,3,2,3],4],["Pedal 1–2–1–3",[1,2,1,3],4],
 ["Tresillo 3–2–1",[3,2,1],3],["Tresillo 4–3–2",[4,3,2],3],["Seisillo 4–3–2–1–2–3",[4,3,2,1,2,3],6],["Grave 6–5–4–5",[6,5,4,5],4]].forEach(([n,s,sub]) =>
  add("alt","Patrones de 3–4 cuerdas", n, sub, alt(s,sub), {nps:9.5, lvl: sub===3 ? 3 : 2,
    tip: sub === 3 ? "Grupo impar en tresillos: el mismo dibujo cambia de dirección en cada tiempo y alterna cruces inside/outside." : "Varios cruces por tiempo: mantén la muñeca como motor y el antebrazo solo para el desplazamiento."}));

add("alt","Galope y ráfagas", "Galope · cuerda 6", 4, mask("o.oo".repeat(4),4,{string:6}), {nps:9, lvl:1, tip:"Corchea + dos semicorcheas. La mano no se detiene en el silencio: el V vacío mantiene el ciclo."});
add("alt","Galope y ráfagas", "Galope invertido · cuerda 6", 4, mask("ooo.".repeat(4),4,{string:6}), {nps:9, lvl:1, tip:"Dos semicorcheas + corchea. El V fantasma tras la corchea mantiene la alternancia."});
add("alt","Galope y ráfagas", "Ráfaga de 4 · semicorcheas", 4, mask("oooo....",4,{string:3}), {nps:12, lvl:2, tip:"Método de ráfagas: un tiempo a máxima velocidad limpia y un tiempo de reposo. Suelta tensión en el silencio."});
add("alt","Galope y ráfagas", "Ráfaga de 6 · seisillos", 6, mask("oooooo......",6,{string:3}), {nps:13, lvl:3, tip:"Ráfaga corta por encima de tu velocidad sostenible. Prioridad: sincronía y relajación."});
add("alt","Galope y ráfagas", "Ráfaga de 8 · fusas", 8, mask("oooooooo........",8,{string:2}), {nps:14, lvl:3, tip:"Fusas en ráfaga: si la mano se bloquea, baja el tempo hasta que el reposo sea real."});
add("alt","Galope y ráfagas", "Arranque y parada · seisillos", 6, mask("oooooo......oooooo......".slice(0,12),6,{string:1}).concat(alt([1],6)), {nps:12, lvl:3, tip:"Un tiempo de ráfaga, un silencio, un tiempo de ráfaga continua. Entrena arrancar y parar en el pulso."});

/* ---------- HYBRID PICKING ---------- */
const H = (cat, n, sub, s, o) => add("hyb", cat, n, sub, s, Object.assign({nps:8, lvl:2}, o));
[[5,3],[4,2],[6,3]].forEach(([l,h]) => H("Púa + dedos", `Púa ${l} + m ${h}`, 4, `${l}D ${h}m ${l}D ${h}m`, {lvl:1, tip:"Púa abajo en la grave, m en la aguda. El m tira hacia la palma, no hacia arriba: sin rebote de cuerda."}));
[[4,1],[5,2]].forEach(([l,h]) => H("Púa + dedos", `Púa ${l} + a ${h}`, 4, `${l}D ${h}a ${l}D ${h}a`, {lvl:1, tip:"El anular trabaja desde el nudillo. Mantén el meñique y el medio relajados, sin acompañar el gesto."}));
[[4,3,2],[5,3,2],[6,2,1]].forEach(([a,b,c]) => H("Tríadas", `Púa ${a} · m ${b} · a ${c}`, 3, `${a}D ${b}m ${c}a`, {tip:"Tres planos independientes. Igualdad de volumen entre púa y carne/uña: ajusta el ataque de los dedos, no el de la púa."}));
H("Rolls","Roll hacia delante 3-3-2", 4, "3D 2m 1a 3D 2m 1a 3D 2m", {nps:9, tip:"Agrupación 3+3+2 sobre ocho semicorcheas: el acento natural del roll se desplaza contra el pulso."});
H("Rolls","Roll inverso 3-3-2", 4, "1a 2m 3D 1a 2m 3D 1a 2m", {nps:9, tip:"Empieza en el anular. Comprueba que la púa entra a tiempo tras el medio."});
H("Rolls","Roll ida y vuelta", 4, "3D 2m 1a 2m", {nps:9, lvl:1, tip:"Patrón simétrico. Útil como calentamiento de independencia púa-dedos."});
H("Rolls","Roll en seisillos", 6, "4D 3m 2a 1c 2a 3m", {nps:10, lvl:3, tip:"Incluye meñique (c). Si aún no lo usas, sustitúyelo mentalmente por a y practica la versión de 3 dedos."});
H("Travis", "Travis · bajo alternado", 2, "5D 2m 4D 1a 5D 2m 4D 1a", {bpm:[80,160], lvl:1, tip:"Bajo siempre ⊓ en los tiempos, dedos en los contratiempos. El bajo es el metrónomo: que no varíe nunca."});
H("Travis", "Travis con pinza", 2, "5D+1a 2m 4D 3m 5D+1a 2m 4D 3m", {bpm:[70,150], tip:"Pinza: púa y anular simultáneos. Deben sonar como un solo ataque, sin flam."});
H("Travis", "Pinza y bajo · semicorcheas", 4, "6D+1a - 4D 3m", {nps:7, tip:"Pinza en el tiempo, bajo y dedo después. El silencio mide la duración de la pinza."});
H("Combinados", "Púa ⊓V + m a", 4, "4D 4U 2m 1a", {nps:9, tip:"Dos golpes de púa y dos dedos: el V debe volver a tiempo para que el m no se adelante."});
H("Combinados", "Púa ⊓ en 5, V en 4 + m a", 4, "5D 4U 3m 2a", {nps:9, lvl:3, tip:"El V en la cuerda 4 tras ⊓ en la 5 es un cruce outside. Cuatro cuerdas consecutivas, un plano limpio."});
H("Combinados", "Snap con m (chicken picking)", 4, "5D >3m 4D >3m", {nps:8, tip:"El m engancha y suelta la cuerda con chasquido. Acento claro sin subir el volumen de la púa."});
H("Combinados", "Púa + m + a + c", 4, "4D 3m 2a 1c", {nps:8, lvl:3, tip:"Cuatro voces, cuatro ataques iguales. Ideal para arpegios de cuerdas consecutivas a velocidad."});
H("Saltos", "Salto 6–2 / 5–1", 4, "6D 2m 5D 1a", {nps:8, tip:"Los dedos cubren el salto: la púa solo viaja entre graves. Ventaja sobre el alternate en saltos amplios."});
H("Saltos", "Salto 6–3 / 4–1", 4, "6D 3m 4D 1a", {nps:8, tip:"Dibujo en décimas. Mantén la púa cerca de las cuerdas graves."});
H("Arpegios", "Arpegio 6–4–3–2", 4, "6D 4D 3m 2a", {nps:9, tip:"Dos ⊓ en barrido corto y dos dedos. Sin ruido de cuerda 5 en el salto."});
H("Arpegios", "Arpegio ida y vuelta 5–2", 6, "5D 4D 3m 2a 3m 4U", {nps:10, lvl:3, tip:"La púa sube en la 4 para volver a la 5. Seisillos: cuida el reparto exacto."});

/* ---------- SWEEP Y ECONOMY ---------- */
const S = (cat, n, sub, s, o) => add("swp", cat, n, sub, s, Object.assign({nps:12, lvl:2, mute:true}, o));
const tip3 = "Un solo movimiento por dirección; cada nota con su espacio. Mano izquierda apagando para que no se solapen las cuerdas.";
[[3,2,1],[4,3,2],[5,4,3]].forEach(([a,b,c]) => S("3 cuerdas", `3 cuerdas ${a}-${b}-${c} · seisillos`, 6, `${a}D ${b}D ${c}D ${c}U ${b}U ${a}U`, {lvl: a===3?1:2, tip:tip3}));
S("3 cuerdas","3 cuerdas 3-2-1 · tresillos", 3, "3D 2D 1D 1U 2U 3U", {nps:9, lvl:1, tip:"Versión lenta: un barrido por tiempo. Escucha que las tres notas suenan equidistantes, no en rasgueo."});
S("3 cuerdas","3 cuerdas sobre semicorcheas (6 en 4)", 4, "3D 2D 1D 1U 2U 3U 3D 2D 1D 1U 2U 3U", {nps:11, lvl:3, tip:"El ciclo de 6 se desplaza contra el pulso de 4. Marca el tiempo con el pie, no con el barrido."});
S("3 cuerdas","Descendente primero 1-2-3", 6, "1U 2U 3U 3D 2D 1D", {lvl:2, tip:"Empieza con barrido V. Suele ser la dirección débil: igual peso que el ⊓."});
[[3,2],[2,1]].forEach(([a,b]) => S("2 cuerdas", `2 cuerdas ${a}-${b}`, 4, `${a}D ${b}D ${b}U ${a}U`, {nps:11, lvl:1, tip:"El barrido más pequeño. Base de la economía de púa en cruces de dos notas."}));
S("4 y 5 cuerdas","4 cuerdas 4-1 · semicorcheas", 4, "4D 3D 2D 1D 1U 2U 3U 4U", {lvl:2, tip:"Ocho notas, dos tiempos. La cuerda aguda y la grave se repiten en el giro."});
S("4 y 5 cuerdas","4 cuerdas 4-1 · fusas", 8, "4D 3D 2D 1D 1U 2U 3U 4U", {nps:14, lvl:3, tip:"Velocidad de arpegio real. Si se convierte en rasgueo, vuelve a semicorcheas."});
S("4 y 5 cuerdas","5 cuerdas 5-1 · quintillos", 5, "5D 4D 3D 2D 1D 1U 2U 3U 4U 5U", {lvl:3, tip:"Diez notas en dos tiempos. Cada tiempo empieza en un extremo: el pulso coincide con el giro."});
S("6 cuerdas","6 cuerdas ida y vuelta · seisillos", 6, "6D 5D 4D 3D 2D 1D 1U 2U 3U 4U 5U 6U", {lvl:3, tip:"Barrido completo. Que la cuerda 6 y la 1 tengan la misma definición que las centrales."});
S("6 cuerdas","Rastrillo 4-3-2 → 1", 8, "4D 3D 2D >1D - - - -", {nps:12, lvl:2, tip:"Rake: las tres primeras apagadas como impulso, la nota objetivo acentuada y a tiempo."});
S("6 cuerdas","Rastrillo 5-4-3 → 2", 8, "5D 4D 3D >2D - - - -", {nps:12, lvl:2, tip:"El acento cae en el tiempo; el rastrillo es anticipación, no retraso."});
S("Economy","Economy 3 nps ascendente 6→1", 6, "6D 6U 6D 5D 5U 5D 4D 4U 4D 3D 3U 3D 2D 2U 2D 1D 1U 1D - - - - - -", {nps:11, lvl:2, tip:"⊓ V ⊓ por cuerda y el cambio de cuerda en barrido ⊓. El tiempo de silencio sirve para volver a la 6."});
S("Economy","Economy 3 nps descendente 1→6", 6, "1U 1D 1U 2U 2D 2U 3U 3D 3U 4U 4D 4U 5U 5D 5U 6U 6D 6U - - - - - -", {nps:11, lvl:2, tip:"V ⊓ V por cuerda, cambio en barrido V. Comprueba que el barrido no adelanta la nota."});
S("Economy","Economy ida y vuelta 5–4", 6, "5D 5U 5D 4D 4U 4D 4U 4D 4U 5U 5D 5U", {nps:11, lvl:3, tip:"Subida con barrido ⊓ y bajada con barrido V. Precisión rítmica en el cambio, no solo velocidad."});
S("Economy","Economy ida y vuelta 3–2", 6, "3D 3U 3D 2D 2U 2D 2U 2D 2U 3U 3D 3U", {nps:11, lvl:3, tip:"Mismo mecanismo en cuerdas agudas, donde el roce de la púa se nota más."});

/* ---------- RASGADO ---------- */
const R = (cat, n, sub, s, o) => add("ras", cat, n, sub, s, Object.assign({lvl:1, range:[6,1]}, o));
const ghostTip = "Movimiento continuo: la mano baja en el tiempo y sube en el contratiempo siempre. Los golpes que no suenan pasan por encima de las cuerdas.";
R("Corcheas","Corcheas continuas", 2, mask("oooooooo",2), {bpm:[70,170], tip:"Pendular desde el antebrazo, muñeca libre. ⊓ y V con el mismo volumen."});
R("Corcheas","Negras con movimiento", 2, mask("o.o.o.o.",2), {bpm:[60,160], tip:ghostTip});
R("Corcheas","⊓ ⊓V V⊓V", 2, mask("o.oo.ooo",2), {bpm:[70,150], tip:ghostTip});
R("Corcheas","Backbeat apagado en 2 y 4", 2, mask("ooxoooxo",2), {bpm:[70,150], tip:"El apagado se hace con el canto de la mano derecha o soltando presión izquierda: golpe seco, sin altura."});
R("Corcheas","Síncopa ⊓ · · V ⊓ · ⊓ ·", 2, mask("o..oo.o.",2), {bpm:[70,150], lvl:2, tip:ghostTip});
R("Semicorcheas","Semicorcheas continuas", 4, mask("o".repeat(16),4), {bpm:[60,120], lvl:2, tip:"Amplitud corta: abarca solo las cuerdas necesarias a medida que sube el tempo."});
R("Semicorcheas","Corcheas en rejilla de semicorcheas", 4, mask("o.o.o.o.o.o.o.o.",4), {bpm:[60,120], tip:ghostTip});
R("Semicorcheas","Tresillo cubano 3-3-2", 4, mask("o..o..o.o..o..o.",4), {bpm:[60,120], lvl:2, tip:"3+3+2 en semicorcheas: golpes en ⊓, V, ⊓. La mano no deja de moverse."});
[0,1,2,3].forEach(p => R("Semicorcheas", `Acento en “${POS[p]}”`, 4, mask("oooo".split("").map((c,i)=>i===p?"O":"o").join("").repeat(4),4), {bpm:[60,116], lvl:2,
  tip:"Acento con más velocidad de mano, no con más recorrido. Las no acentuadas, ligeras y parejas."}));
R("Semicorcheas","Síncopa ⊓·⊓V ·V⊓V", 4, mask("o.oo.ooo".repeat(2),4), {bpm:[60,110], lvl:2, tip:ghostTip});
R("Tresillos","Tresillos continuos (12/8)", 3, "D U D U D U D U D U D U", {bpm:[50,120], lvl:1, tip:"Alternancia pura en tresillos: el tiempo cae en ⊓ y en V alternativamente. Acentúa el tiempo, sea cual sea la dirección."});
R("Tresillos","Shuffle · ⊓ en el tiempo, V en la tercera", 3, "D d U D d U D d U D d U", {bpm:[60,160], lvl:1, tip:"El swing nace de la mano: baja en el tiempo, recorre el segundo tresillo sin sonar y sube en el tercero."});
R("Tresillos","Shuffle acentuado en 2 y 4", 3, "D d U >D d U D d U >D d U", {bpm:[60,160], lvl:2, tip:"Backbeat con peso en ⊓: el acento no debe acortar el V siguiente."});
R("Dedos","Rasgueo e-a-m-i continuo", 4, "De Da Dm Di", {bpm:[60,120], lvl:2, range:[6,1], tip:"Cada dedo se abre desde el puño cerrado, uno tras otro, de meñique a índice. Que suenen cuatro ataques separados y regulares."});
R("Dedos","Índice ⊓V en semicorcheas", 4, "Di Ui Di Ui", {bpm:[60,130], lvl:1, tip:"Uña en ⊓, yema en V. Movimiento de dedo, no de muñeca, para controlar el volumen."});
R("Dedos","e-a-m-i + i arriba · quintillos", 5, "De Da Dm Di Ui", {bpm:[50,110], lvl:3, tip:"Cinco golpes por tiempo: el V del índice cierra el ciclo y el siguiente meñique cae en el tiempo."});

/* ---------- RÍTMICA ---------- */
const F = (cat, n, sub, s, o) => add("rit", cat, n, sub, s, Object.assign({lvl:2}, o));
const funkTip = "Semicorcheas continuas desde la muñeca. Los × se tocan con la izquierda apoyada sin presionar; los acentos, soltando presión el instante justo.";
["xxxxOxxxxxxxOxxx","xxOxxxOxxxOxxxOx","x.xOx.xOx.xOx.xO","O..xO..xO..xO..x","xxxOxxOxxxxOxxOx","OxOxxOxOxxOxOxxO","Ox.xxOx.Ox.xxOx.","..O..O.xO..O..Ox"].forEach((m,i) =>
  F("Funk", `Funk ${i+1} · ${hitsLabel(m)}`, 4, mask(m,4,{r:"4-1"}), {bpm:[70,112], lvl: i<2 ? 1 : (i<5 ? 2 : 3), tags:["acordes 4–1"], tip:funkTip}));
F("Funk","Funk de nota única · cuerda 3", 4, mask("OxxOxxOxOxxOxxOx",4,{r:"3-3"}), {bpm:[70,110], tags:["nota única"], tip:"3+3+2 en una sola cuerda: la nota suena en los acentos, el resto apagado. Mismo movimiento continuo."});
F("Funk","Funk de octavas · cuerdas 4 y 2", 4, mask("Oxx.xOx.Oxx.xOx.",4,{r:"4-2"}), {bpm:[70,110], lvl:3, tags:["octavas"], tip:"Octavas con la 3 apagada por el dedo izquierdo. El rasgueo cubre tres cuerdas; solo suenan dos."});
F("Reggae y ska","Ska · V en cada contratiempo", 2, mask(".o.o.o.o",2,{r:"4-1"}), {bpm:[100,180], lvl:1, tip:"Golpe V corto y seco en el &. El ⊓ vacío mantiene el tiempo."});
F("Reggae y ska","Reggae · skank en 2 y 4", 2, mask("..O...O.",2,{r:"3-1"}), {bpm:[60,90], lvl:1, tip:"Golpe corto en tres cuerdas agudas, cortado al instante. Más importante el silencio que el golpe."});
F("Reggae y ska","Reggae · doble skank", 4, mask("....OO......OO..",4,{r:"3-1"}), {bpm:[60,85], lvl:2, tip:"⊓V en el 2 y el 4: dos golpes casi pegados. El V no se adelanta."});
F("Shuffle y blues","Shuffle de nota única · cuerda 5", 3, "5D - 5U 5D - 5U 5D - 5U 5D - 5U", {bpm:[70,170], lvl:1, tip:"Alternate en swing: ⊓ en el tiempo, V en el tercer tresillo. La mano cruza el silencio sin parar."});
F("Shuffle y blues","Boogie · cuerdas 6–5", 3, "D:6-5 d:6-5 U:6-5 D:6-5 d:6-5 U:6-5 D:6-5 d:6-5 U:6-5 D:6-5 d:6-5 U:6-5", {bpm:[80,180], lvl:1, pm:true, tip:"Palm mute ligero. Dos cuerdas exactas, sin rozar la 4."});
F("Country","Boom-chick", 1, "6D D:3-1 5D D:3-1", {bpm:[90,220], lvl:1, tip:"Bajo alternado a tiempo y rasgueo corto en las agudas. La púa apunta: bajo y acorde son golpes distintos."});
F("Country","Boom-chick con V", 2, "6D - D:3-1 U:3-1 5D - D:3-1 U:3-1", {bpm:[80,180], lvl:2, tip:"El V cierra el tiempo y prepara el bajo siguiente."});
F("Metal","Down-picking en corcheas · cuerda 6", 2, mask("oooooooo",2,{string:6,force:"D"}), {bpm:[120,220], lvl:2, pm:true, tip:"Todo ⊓: el retorno pasa por encima de la cuerda. Muñeca y antebrazo, nunca solo el codo."});
F("Metal","Down-picking en semicorcheas · cuerda 6", 4, mask("o".repeat(16),4,{string:6,force:"D"}), {bpm:[90,160], lvl:3, pm:true, tip:"Resistencia: dos minutos sin perder volumen ni tempo. Si aparece tensión, para y respira."});
F("Metal","Galope en down-picking", 4, mask("o.oo".repeat(4),4,{string:6,force:"D"}), {bpm:[100,180], lvl:2, pm:true, tip:"Tres ⊓ con dos velocidades de retorno distintas. Mantén el galope sin aceleración en la corchea."});
F("Metal","Galope invertido en down-picking", 4, mask("ooo.".repeat(4),4,{string:6,force:"D"}), {bpm:[100,180], lvl:2, pm:true, tip:"Dos semicorcheas ⊓ ⊓: el retorno más rápido está al principio."});
F("Metal","Chug acentuado · alternate", 4, mask("OoooOoOoooOoOooo",4,{string:6}), {bpm:[90,160], lvl:2, pm:true, tip:"Palm mute constante; los acentos suben dinámica sin abrir el apagado."});
F("Metal","Tremolo en cuerda 6 · seisillos", 6, alt([6],6), {nps:12, lvl:3, pm:true, tip:"Tremolo picking: muñeca relajada, pequeña amplitud. Sostén 30 s sin variar."});
F("Bossa","Bossa · batida 3-3-4-3-3", 2, "5p+3i+2m+1a - - 3i+2m+1a 6p - 3i+2m+1a - 5p - 3i+2m+1a - 6p 3i+2m+1a - -", {bpm:[70,140], lvl:2, tags:["dedos"], tip:"Pulgar en 1 y 3 alternando 5 y 6; acordes de i-m-a en 3+3+4+3+3 corcheas sobre dos compases. Pulgar y dedos, independientes."});
F("Bossa","Bossa · pulgar continuo", 2, "5p - 6p - 5p - 6p -", {bpm:[70,160], lvl:1, tags:["dedos"], tip:"Prepara la batida: pulgar estable y sin acentos. Debe sonar como un contrabajo."});

/* ======================= AMPLIACIÓN · AVANZADO ======================= */
const altN = (seq, start="D") => seq.map((s,i) => s + ((i%2===0) === (start==="D") ? "D" : "U"));
const gcd = (a,b) => b ? gcd(b, a%b) : a, lcm = (a,b) => a*b/gcd(a,b);
const fill = (n, v) => Array(n).fill(v);

/* --- Alternate avanzado --- */
[6,4,2,1].forEach(s => add("alt","Cuerda única", `Cuerda ${s} · septillos`, 7, alt([s],7), {nps:12, lvl:4,
  tip:"Siete por tiempo: el primer golpe alterna ⊓ y V en cada tiempo. Cuenta el pulso con el pie y deja que la púa reparta."}));
const MODS = [[4,5,6,7],[3,4,5,6],[5,6,7,8],[8,7,6,5],[4,6,4,6],[3,5,7],[6,7],[2,3,4,6,8,6,4,3]];
[5,2].forEach(s => MODS.forEach(bt => {
  const beats = bt.reduce((a,b)=>a+b,0) % 2 ? bt.concat(bt) : bt, n = beats.reduce((a,b)=>a+b,0);
  add("alt","Modulación rítmica", `${bt.join("·")} · cuerda ${s}`, beats[0], altN(fill(n, s)), {beats, bpm: range(11*60/Math.max(...bt)), lvl: Math.max(...bt) >= 7 ? 4 : 3,
    tip:"Cada tiempo cambia de subdivisión sin cambiar el pulso. La mano reajusta la velocidad en el tiempo exacto: el primer golpe de cada grupo cae con el click."});
}));
[[5,4],[7,4],[5,6],[7,6],[4,6],[5,3],[7,3],[3,2],[5,8]].forEach(([c,sub]) => {
  const len = lcm(lcm(c,sub),2), m = Array.from({length:len}, (_,i) => i % c === 0 ? "O" : "o").join("");
  add("alt","Polirritmos de acento", `${c} contra ${SUBN[sub]}`, sub, mask(m, sub, {string:4}), {nps:10, lvl: c >= 5 ? 4 : 3,
    tip:`Acento cada ${c} notas sobre ${SUBN[sub]}: el ciclo dura ${len/sub} tiempos. El acento recorre ⊓ y V y todas las posiciones del tiempo.`});
});
[[2,1],[3,2],[4,3],[1,2],[2,3],[3,4]].forEach(([a,b]) => [[4,3],[2,1]].forEach(([l,h]) => {
  const sub = a + b;
  add("alt","Agrupaciones impares", `${a}+${b} en ${l}–${h} · ${SUBN[sub]}`, sub, alt(fill(a,l).concat(fill(b,h)), sub), {nps:10, lvl: sub >= 5 ? 4 : 3,
    tip:"Grupo impar: cada vuelta invierte la dirección de púa, así que el mismo cruce se toca una vez inside y otra outside."});
}));
function perms6(set){
  const out = [], seen = new Set();
  const rec = arr => {
    if(arr.length === 6){
      if(arr[5] === arr[0] || new Set(arr).size < 3) return;
      const rots = [0,2,4].map(r => arr.slice(r).concat(arr.slice(0,r)).join("-"));
      if(rots.some(k => seen.has(k))) return; seen.add(rots[0]); out.push(arr.slice()); return;
    }
    for(const s of set){ if(arr.length && arr[arr.length-1] === s) continue; arr.push(s); rec(arr); arr.pop(); }
  };
  rec([]); return out;
}
[[3,2,1],[4,3,2]].forEach(set => perms6(set).forEach(p => {
  const skips = p.some((s,i) => Math.abs(s - p[(i+1)%6]) > 1);
  add("alt","Permutaciones de 3 cuerdas", `Permutación ${p.join("-")}`, 6, altN(p), {nps:10, lvl: skips ? 4 : 3,
    tip: skips ? "Cruce en cada nota con saltos de cuerda: la púa nunca repite cuerda. Precisión antes que velocidad." : "Cruce en cada nota entre cuerdas vecinas. Identifica qué cruces son inside y trabájalos aislados si se ensucian."});
}));
[[6,3],[6,2],[5,1],[6,1]].forEach(([l,h]) => {
  add("alt","Salto de cuerda", `Salto ${l}–${h} · inside`, 4, [l+"U",h+"D",l+"U",h+"D"], {nps:9, lvl:4, tip:"Salto amplio atacando desde dentro: el brazo traslada, la muñeca escapa."});
  add("alt","Salto de cuerda", `Salto ${l}–${h} · 3+3 seisillos`, 6, alt([l,l,l,h,h,h],6), {nps:10.5, lvl:4, tip:"Tres y tres: el salto llega siempre tras ⊓ y sale tras V (outside)."});
  add("alt","Salto de cuerda", `Salto ${l}–${h} · 2+1 tresillos`, 3, alt([l,l,h],3), {nps:10, lvl:4, tip:"Grupo impar con salto: cada tiempo invierte la dirección del salto."});
});
add("alt","Secuencias", "Grupos de 6 descendentes · 3 nps", 6, alt([1,2,3,4,5].flatMap(k => [k,k,k,k+1,k+1,k+1]),6), {nps:11, lvl:4, tip:"Mapa de una secuencia de seis descendente en 3 nps: cada grupo cruza una cuerda y el siguiente vuelve atrás."});
add("alt","Secuencias", "Grupos de 6 ascendentes · 3 nps", 6, alt([6,5,4,3,2].flatMap(k => [k,k,k,k-1,k-1,k-1]),6), {nps:11, lvl:4, tip:"Versión ascendente: el retroceso de cuerda entre grupos es el punto crítico."});
add("alt","Secuencias", "Grupos de 4 descendentes · 2 nps", 4, alt([1,2,3,4,5].flatMap(k => [k,k,k+1,k+1]),4), {nps:10, lvl:3, tip:"Cada grupo empieza un tiempo y una cuerda más abajo."});
add("alt","Secuencias", "Grupos de 4 ascendentes · 2 nps", 4, alt([6,5,4,3,2].flatMap(k => [k,k,k-1,k-1]),4), {nps:10, lvl:3, tip:"Grupos de dos cuerdas que avanzan: cruce inside dentro del grupo, outside entre grupos."});
[[3,2,1],[4,3,2]].forEach(([a,b,c]) => {
  add("alt","Crosspicking", `Crosspicking 3 sobre 4 · ${a}-${b}-${c}`, 4, alt([a,b,c],4), {nps:9.5, lvl:3, tip:"Ciclo de tres cuerdas en semicorcheas alternadas: el dibujo y el pulso no coinciden hasta el tercer tiempo."});
  add("alt","Crosspicking", `Crosspicking 3-3-2 · ${a}-${b}-${c}`, 4, alt([a,b,c,a,b,c,a,b],4), {nps:9.5, lvl:3, tip:"Roll de bluegrass con púa sola: agrupación 3+3+2. Que suene legato, como un arpegio dejado sonar."});
});
add("alt","Galope y ráfagas", "Ráfaga de 7 · septillos", 7, mask("ooooooo.......",7,{string:3}), {nps:13, lvl:4, tip:"Siete notas exactas y reposo. Que la última nota no se precipite."});
add("alt","Galope y ráfagas", "Ráfaga de 2 tiempos · seisillos", 6, mask("o".repeat(12)+".".repeat(12),6,{string:2}), {nps:13, lvl:4, tip:"Doce notas por encima de tu tempo sostenible y dos tiempos de descanso real."});
add("alt","Galope y ráfagas", "Ráfaga de 2 tiempos · fusas", 8, mask("o".repeat(16)+".".repeat(16),8,{string:1}), {nps:14, lvl:4, tip:"Máxima velocidad limpia. Si la mano se agarrota, la ráfaga es demasiado larga o el tempo demasiado alto."});
add("alt","Galope y ráfagas", "Ráfaga cruzada 3-2-1-2-3-2", 6, alt([3,2,1,2,3,2],6).concat(fill(6,"-")), {nps:12, lvl:4, tip:"Ráfaga con cruces en cada nota y un tiempo de silencio."});
[[".ooo","e-&-a"],[".o.o","solo e y a (V aisladas)"],["..oo","& y a"],["o..o","1 y a"],[".oo.","e y &"]].forEach(([m,n]) =>
  add("alt","Desplazamientos", `Frase en ${n}`, 4, mask(m.repeat(4),4,{string:3}), {nps:9, lvl:3, tip:"La frase no empieza en el tiempo. La mano sigue en movimiento continuo y los golpes sin sonar mantienen la dirección."}));

/* --- Hybrid avanzado --- */
/* v2.4 · púa en cuerdas contiguas hacia el mismo lado = sweep, como se toca en hybrid picking */
H("Grupos impares","Quintillo 5-4-3-2-1", 5, "5D 4D 3m 2a 1c", {nps:10, lvl:4, tip:"Sweep ⊓⊓ de la 5 a la 4 y tres dedos. Cinco ataques iguales por tiempo."});
H("Grupos impares","Quintillo 6-5-4-3-2", 5, "6D 5D 4D 3m 2a", {nps:10, lvl:4, tip:"Sweep ⊓⊓⊓ de la 6 a la 4 y dos dedos: un solo movimiento de púa hacia el suelo, sin cruces."});
H("Grupos impares","Septillo 5→1→3", 7, "5D 4D 3m 2a 1c 2a 3m", {nps:11, lvl:4, tip:"Sweep ⊓⊓ en la 5 y la 4, subida m a c y bajada a m. La púa vuelve a la 5 mientras tocan los dedos."});
H("Seisillos","Seisillo 6-5-4 púa + 3 dedos", 6, "6D 5D 4D 3m 2a 1c", {nps:11, lvl:4, tip:"Seis cuerdas consecutivas: sweep ⊓⊓⊓ en las tres graves y m a c en las agudas."});
H("Travis","Pinza doble sincopada", 4, "5D+2m+1a - 4D 3m 6D+2m+1a - 4D 3m", {nps:7, lvl:3, tip:"Tres voces simultáneas: púa, medio y anular sin flam."});
[[4,3,2],[5,3,1],[6,4,2]].forEach(([a,b,c]) => {
  H("Rolls", `Roll hacia delante 3-3-2 · ${a}-${b}-${c}`, 4, `${a}D ${b}m ${c}a ${a}D ${b}m ${c}a ${a}D ${b}m`, {nps:9, lvl:3, tip:"Roll en cuerdas separadas: la púa salta sola y los dedos no se mueven de su cuerda."});
  H("Rolls", `Roll inverso 3-3-2 · ${a}-${b}-${c}`, 4, `${c}a ${b}m ${a}D ${c}a ${b}m ${a}D ${c}a ${b}m`, {nps:9, lvl:3, tip:"Inverso con saltos: el anular marca el inicio del grupo."});
});
H("Rolls","Roll de 3 sobre semicorcheas · 3-2-1", 4, "3D 2m 1a 3D 2m 1a 3D 2m 1a 3D 2m 1a", {nps:9, lvl:3, tip:"Ciclo de 3 sobre rejilla de 4: el inicio del roll cae en un lugar distinto del tiempo cada vez."});
H("Rolls","Roll de 3 sobre semicorcheas · 4-2-1", 4, "4D 2m 1a 4D 2m 1a 4D 2m 1a 4D 2m 1a", {nps:9, lvl:3, tip:"Con salto de la púa a la 4: misma idea polirrítmica."});
H("Barrido híbrido","Barrido híbrido 5→1 · tresillos", 3, "5D 4D 3D 2m 1a 2m 3U 4U 5U", {nps:9, lvl:4, tip:"Barrido ⊓ en tres cuerdas, dedos arriba y barrido V de vuelta. Sin hueco entre púa y dedos."});
H("Barrido híbrido","Barrido híbrido 4→1 · septillos", 7, "4D 3D 2m 1a 2m 3U 4U", {nps:11, lvl:4, tip:"Siete notas por tiempo: dos barridos cortos y tres dedos."});
H("Combinados","Snaps desplazados", 4, "5D 3m 4D >3m 5D >3m 4D 3m", {nps:8, lvl:3, tip:"El chasquido cambia de lugar: acento en la e y luego en el &."});
H("Travis","Travis sincopado", 4, "6D+2m - 1a - 4D - 2m 1a 5D - 3m 2m 4D - 1a -", {nps:6, lvl:3, tip:"Bajo en cada tiempo, melodía a contratiempo. Escucha que el bajo no se desplaza hacia los dedos."});
H("Travis","Travis en semicorcheas", 4, "6D 2m 4D 1a 5D 2m 4D 1a", {nps:9, lvl:3, tip:"El patrón Travis al doble: el bajo pasa a caer en cada corchea."});

/* --- Sweep avanzado --- */
function sweepCycle(strs, top, bottom){
  const b = strs[0], t = strs[strs.length-1], mid = strs.slice(1,-1), out = [];
  if(bottom === 4) out.push(b+"D", b+"U");
  out.push(b+"D"); mid.forEach(s => out.push(s+"D"));
  for(let i=0;i<top;i++) out.push(t + (i%2 ? "U" : "D"));
  mid.slice().reverse().forEach(s => out.push(s+"U")); out.push(b+"U");
  return out;
}
[[3,2,1],[4,3,2,1],[5,4,3,2,1],[6,5,4,3,2,1]].forEach(strs => {
  const a = sweepCycle(strs,4,2), b = sweepCycle(strs,4,4), lab = strs[0]+"→"+strs[strs.length-1];
  S("Giros", `${strs.length} cuerdas ${lab} · doble giro arriba`, a.length/2, a, {lvl: strs.length > 4 ? 4 : 3, tip:"Dos notas extra en la cuerda aguda con ⊓V antes del barrido de vuelta. El giro no debe frenar el barrido."});
  S("Giros", `${strs.length} cuerdas ${lab} · doble giro arriba y abajo`, b.length/2, b, {lvl:4, tip:"Giro alternado en ambos extremos. Ritmo exacto: los giros suelen adelantarse."});
});
S("4 y 5 cuerdas","4 cuerdas descendente primero", 4, "1U 2U 3U 4U 4D 3D 2D 1D", {lvl:3, tip:"Empieza con el barrido V largo."});
S("4 y 5 cuerdas","5 cuerdas descendente primero", 5, "1U 2U 3U 4U 5U 5D 4D 3D 2D 1D", {lvl:4, tip:"Quintillos empezando en V: el giro inferior cae en el segundo tiempo."});
const econ = (strs, per, start) => strs.flatMap(s => Array.from({length:per}, (_,i) => s + ((i%2===0) === (start==="D") ? "D" : "U")));
S("Economy","Economy 3 nps ida y vuelta 6 cuerdas", 6, econ([6,5,4,3,2,1],3,"D").concat(econ([1,2,3,4,5,6],3,"U")), {nps:11, lvl:4, tip:"Subida con barridos ⊓ y bajada con barridos V; el giro en la cuerda 1 encadena ⊓V⊓ y V⊓V."});
S("Economy","Economy 3 nps ida y vuelta 4-3-2", 6, econ([4,3,2],3,"D").concat(econ([2,3,4],3,"U")), {nps:11, lvl:3, tip:"Versión corta para aislar el giro."});
S("Economy","Economy 5 nps ascendente", 5, econ([6,5,4,3,2,1],5,"D").concat(fill(10,"-")), {nps:11, lvl:4, tip:"Cinco por cuerda en quintillos: cada cambio de cuerda coincide con el tiempo y se hace en barrido ⊓."});
S("Economy","Economy 5 nps descendente", 5, econ([1,2,3,4,5,6],5,"U").concat(fill(10,"-")), {nps:11, lvl:4, tip:"Barrido V en cada cambio de cuerda."});
S("Economy","Economy 7 nps ascendente", 7, econ([6,5,4,3,2,1],7,"D").concat(fill(14,"-")), {nps:12, lvl:4, tip:"Siete por cuerda en septillos: el cambio de cuerda cae en el tiempo."});
S("6 cuerdas","Rastrillo 6→1", 8, "6D 5D 4D 3D 2D >1D - -", {nps:13, lvl:3, tip:"Rastrillo largo hacia la nota acentuada en el tiempo."});
S("6 cuerdas","Rastrillo ascendente V 1→4", 8, "1U 2U 3U >4U - - - -", {nps:12, lvl:3, tip:"Rake en V: la dirección menos trabajada."});

/* --- Rasgado avanzado --- */
R("Subdivisiones rápidas","Fusas continuas", 8, mask("o".repeat(8),8,{r:"4-1"}), {bpm:[50,90], lvl:3, tip:"Amplitud mínima en cuatro cuerdas: el gesto se reduce, no se acelera el brazo."});
R("Subdivisiones rápidas","Fusas con acento en 1 y &", 8, mask("OoooOooo",8,{r:"4-1"}), {bpm:[50,88], lvl:3, tip:"Ambos acentos caen en ⊓."});
R("Subdivisiones rápidas","Fusas con acento cada 3", 8, mask(Array.from({length:24},(_,i)=>i%3?"o":"O").join(""),8,{r:"4-1"}), {bpm:[50,84], lvl:4, tip:"Polirritmo de 3 en fusas: el acento recorre ⊓ y V."});
[[5,"quintillos"],[6,"seisillos"],[7,"septillos"]].forEach(([sub,n]) => {
  const m = ("O" + "o".repeat(sub-1)).repeat(sub % 2 ? 2 : 1);
  R("Subdivisiones rápidas", `Rasgado en ${n}`, sub, mask(m,sub), {bpm: byNps(sub, 9), lvl: sub === 6 ? 3 : 4, tip: sub % 2 ? "Agrupación impar rasgada: el tiempo cae en ⊓ y en V de forma alterna. Acentúa el tiempo." : "Seis por tiempo: el tiempo siempre en ⊓."});
});
[[3,4],[5,4],[3,2],[7,4],[5,6],[4,6]].forEach(([c,sub]) => {
  const len = lcm(lcm(c,sub),2), m = Array.from({length:len},(_,i)=>i%c?"o":"O").join("");
  R("Polirritmos", `${c} contra ${SUBN[sub]} · rasgado`, sub, mask(m,sub), {bpm: sub===2 ? [70,160] : byNps(sub,8), lvl: c >= 5 ? 4 : 3, tip:`Acento cada ${c} golpes con movimiento continuo. El ciclo dura ${len/sub} tiempos.`});
});
R("Rasgado dirigido","Graves ⊓ / agudas V", 4, "D:6-4 U:3-1 ".repeat(8).trim().split(" "), {bpm:[60,110], lvl:3, tip:"Apunta: el ⊓ solo cubre 6-4 y el V solo 3-1. Precisión de amplitud a velocidad."});
R("Rasgado dirigido","Abanico de rangos", 4, "D:6-1 U:3-1 D:4-1 U:2-1 ".repeat(4).trim().split(" "), {bpm:[60,110], lvl:3, tip:"Cuatro amplitudes distintas por tiempo."});
R("Rasgado dirigido","Rangos cruzados", 4, "D:6-4 U:2-1 D:5-3 U:3-1 ".repeat(4).trim().split(" "), {bpm:[56,100], lvl:4, tip:"El golpe V salta a cuerdas que el ⊓ no tocó: control fino de entrada y salida."});
["o.oo.o.oo.o.o.oo","o..o.o.o..o.o..o",".o.o.oo..o.o.oo.","oo.o.oo.oo.o.oo.","o..oo..oo..oo..o",".oo.o..o.oo.o..o"].forEach((m,i) =>
  R("Síncopas complejas", `Síncopa compleja ${i+1}`, 4, mask(m,4), {bpm:[60,112], lvl: i < 3 ? 3 : 4, tags:[m.replace(/(.{4})/g,"$1 ").replace(/\./g,"·").trim()], tip:ghostTip}));
R("Dedos","Rasgueo a-m-i en tresillos", 3, "Da Dm Di", {bpm:[60,140], lvl:3, tip:"Tres dedos, tres ataques: el índice no debe sonar más fuerte."});
R("Dedos","e-a-m-i en seisillos (4 sobre 6)", 6, "De Da Dm Di De Da Dm Di De Da Dm Di", {bpm:[50,100], lvl:4, tip:"Ciclo de 4 dedos sobre 6 por tiempo: el meñique cae en un lugar distinto cada tiempo."});
R("Dedos","Pulgar ⊓V", 4, "Dp Up Dp Up", {bpm:[60,120], lvl:2, tip:"⊓ con uña, V con yema. Peso desde el antebrazo."});
R("Dedos","Índice ⊓V en seisillos", 6, "Di Ui Di Ui Di Ui", {bpm:[50,110], lvl:3, tip:"Movimiento de dedo puro a velocidad."});
R("Dedos","e-a-m-i + i⊓V en septillos", 7, "De Da Dm Di Ui Di Ui", {bpm:[50,96], lvl:4, tip:"Cuatro dedos hacia abajo y tres golpes de índice en septillos."});
R("Tresillos","Shuffle doble · seisillos", 6, "D d U D d U", {bpm:[50,110], lvl:3, tip:"Swing a doble tiempo: misma mecánica, mitad de recorrido."});

/* --- Rítmica avanzada --- */
["x.xO.xOx.Ox.xO.x","O.xOx.Ox.xO.xOx.",".xO.xO.xOx.O.xOx","Ox.O.xOx.xO.Ox.O","x.O.Ox.xO.x.Ox.O",".Ox.O.xO.xO.x.Ox","OxxO.xOxxO.xOx.O","x.OxO.x.Ox.xO.xO"].forEach((m,i) =>
  F("Funk", `Funk ${i+9} · ${hitsLabel(m)}`, 4, mask(m,4,{r:"4-1"}), {bpm:[70,112], lvl: i < 4 ? 3 : 4, tags:["acordes 4–1"], tip:funkTip}));
function swing16(m, r){
  const out = [];
  for(let b=0; b<m.length/4; b++){
    const beat = fill(6,"-");
    [0,2,3,5].forEach((p,j) => { const c = m[b*4+j], d = j%2 ? "U" : "D";
      beat[p] = c === "." ? d.toLowerCase()+":"+r : c === "x" ? "X"+d+":"+r : (c === "O" ? ">" : "")+d+":"+r; });
    out.push(...beat);
  }
  return out;
}
["xxOxxxOxxxOxxxOx","Ox.xxOx.Ox.xxOx.","x.xOx.xOx.xOx.xO","O..xO..xO..xO..x"].forEach((m,i) =>
  F("Funk swing", `Funk swing ${i+1} · ${hitsLabel(m)}`, 6, swing16(m,"4-1"), {bpm:[66,104], lvl: i < 2 ? 3 : 4, tags:["semicorcheas swing"],
    tip:"Semicorcheas en swing sobre rejilla de seisillos: cada corchea se divide en larga y corta. La mano mantiene ⊓V continuo pero desigual."}));
["Oxx.Oxx.OxOxOx.x","xOx.xOxOxOx.xOxO","OxOx.xOxOx.xOxOx"].forEach((m,i) =>
  F("Ostinatos apagados", `Ostinato apagado ${i+1} · cuerda 2`, 4, mask(m,4,{r:"2-2"}), {bpm:[80,120], lvl:3, tags:["nota única"], tip:"Línea de una cuerda con notas apagadas en semicorcheas continuas. Escucha la diferencia de timbre entre nota y ×."}));
F("Metal","Down-picking en tresillos · cuerda 6", 3, mask("o".repeat(12),3,{string:6,force:"D"}), {bpm:[100,180], lvl:3, pm:true, tip:"Todo ⊓ en tresillos: retorno rápido y bajo."});
[["O.oo.",5],["O.oo.o.",7],["O.o.oo.o.",9]].forEach(([c,n]) =>
  F("Metal", `Polimetría ${n}/16 · cuerda 6`, 4, mask(c.repeat(lcm(n,4)/n),4,{string:6}), {bpm:[80,140], lvl:4, pm:true, tip:`Célula de ${n} semicorcheas contra compás de 4/4: el acento vuelve al tiempo 1 tras ${lcm(n,4)/4} tiempos. Alternate estricto incluso en los silencios.`}));
F("Metal","Tremolo en fusas · cuerda 6", 8, alt([6],8), {nps:13, lvl:4, pm:true, tip:"Fusas sostenidas: amplitud mínima, tensión mínima."});
F("Metal","Down-picking 3-3-2", 4, mask("OooOooOo".repeat(2),4,{string:6,force:"D"}), {bpm:[90,160], lvl:4, pm:true, tip:"Semicorcheas todo ⊓ con acentos 3+3+2."});
F("Metal","Corcheas ⊓ + semicorcheas alternas", 2, fill(8,"6D").concat(alt([6],4)), {beats:[2,2,2,2,4,4,4,4], bpm:[100,170], lvl:3, pm:true, tip:"Un compás en down-picking y otro en alternate a doble velocidad: el cambio de mecanismo no debe mover el tempo."});
F("Shuffle y blues","Shuffle doble · cuerda 5", 6, "5D - 5U 5D - 5U", {bpm:[50,110], lvl:3, tip:"Swing en semicorcheas: ⊓ en la larga, V en la corta."});
F("Shuffle y blues","Shuffle con acentos desplazados", 3, "5D - 5U 5D - >5U 5D - 5U >5D - 5U", {bpm:[70,160], lvl:3, tip:"Acento en el V antes del 3 y en el ⊓ del 4."});
F("Country","Boom-chick con bajo caminante", 1, "6D D:3-1 5D D:3-1 4D D:3-1 5D D:3-1", {bpm:[90,220], lvl:2, tip:"Bajo que recorre 6-5-4-5 sin perder el golpe agudo."});
const C3 = "3i+2m+1a";
F("Bossa","Bossa · batida invertida", 2, ["5p","-",C3,"-","6p",C3,"-","-","5p+"+C3,"-","-",C3,"6p","-",C3,"-"], {bpm:[70,140], lvl:3, tags:["dedos"], tip:"La misma batida 3-3-4-3-3 empezando en el segundo compás: acordes en 2, 5, 8, 11 y 14."});

/* ======================= VERSIONES DESCENDENTES EN TODAS LAS RAMAS ======================= */
(function(){
  const canon = st => { let best = null; for(let r=0;r<st.length;r++){ const k = st.slice(r).concat(st.slice(0,r)).join(" "); if(best === null || k < best) best = k; } return best; };
  const CANON = new Set(EX.map(e => e.b + "|" + canon(e.steps)));
  const swap = {D:"U",U:"D",d:"u",u:"d"};
  const flip = t => /^>?\d/.test(t) ? t.replace(/(\d)([DU])/g, (m,s,d) => s + swap[d]) : t.replace(/^(>?X?)([DUdu])/, (m,a,d) => a + swap[d]);
  const stringsOf = ex => [...new Set(ex.parsed.flatMap(p => p.notes ? p.notes.map(n => n.s) : []))];
  const mirror = (t, lo, hi) => t.replace(/(\d)([DUpimac])/g, (m,s,k) => (lo + hi - s) + k);
  const derive = (ex, steps, suffix, tip, dl, extraTag) => {
    if(steps.join(" ") === ex.steps.join(" ")) return;
    const key = ex.b + "|" + canon(steps); if(CANON.has(key)) return; CANON.add(key);
    add(ex.b, ex.cat, ex.name + suffix, ex.sub, steps, {bpm: ex.bpm, lvl: Math.min(4, ex.lvl + dl), tip, range: ex.range, mute: ex.mute, pm: ex.pm, beats: ex.beats, tags: ex.tags.concat([extraTag])});
  };
  const base = EX.filter(e => e.b !== "map" && !/descend|bajada|desc\.|inverso|invertid|retrógrad/i.test(e.name));
  base.forEach(ex => {
    if(ex.b === "alt"){
      const ss = stringsOf(ex); if(ss.length < 2) return;
      const lo = Math.min(...ss), hi = Math.max(...ss);
      derive(ex, ex.steps.map(t => mirror(t, lo, hi)), " · descendente",
        `Versión descendente de «${ex.name}»: mismo ritmo y misma alternancia, con el orden de cuerdas invertido (de aguda a grave). Los cruces que eran outside pasan a ser inside y viceversa.`, 0, "descendente");
    }
    if(ex.b === "swp"){
      const ss = stringsOf(ex); if(ss.length < 2) return;
      const lo = Math.min(...ss), hi = Math.max(...ss);
      derive(ex, ex.steps.map(t => flip(mirror(t, lo, hi))), " · descendente",
        `Espejo de «${ex.name}»: el mismo barrido empezando por las cuerdas agudas. Todas las direcciones se invierten: lo que era barrido ⊓ pasa a ser V.`, 0, "descendente");
    }
    if(ex.b === "hyb"){
      if(ex.steps.includes("-") || ex.cat === "Travis") return;
      /* v2.4 · si la púa hace sweep (⊓ seguidos en cuerdas contiguas), al revés es sweep V hacia el techo */
      const sweep = ex.steps.some((t, i) => /^\d+D$/.test(t) && /^\d+D$/.test(ex.steps[i + 1] || "") && Math.abs(parseInt(t) - parseInt(ex.steps[i + 1])) === 1);
      derive(ex, ex.steps.slice().reverse().map(flip), " · descendente",
        `«${ex.name}» al revés: los dedos inician desde las agudas y la púa cierra en las graves. ` + (sweep ? `La púa cierra con sweep V hacia el techo, en un solo movimiento.` : `Cada golpe de púa invierte su dirección para que el movimiento siga siendo continuo.`), 1, "descendente");
    }
    if(ex.b === "ras" || ex.b === "rit"){
      if(ex.cat === "Country" || ex.cat === "Bossa") return;
      if(ex.parsed.some(p => p.strum && /[eam]/.test(p.finger))) return;
      derive(ex, ex.steps.map(flip), " · V en el tiempo",
        `«${ex.name}» con la dirección invertida: los golpes del tiempo pasan a V, que recorre las cuerdas de aguda a grave (rasgueo descendente). Entrena el V como golpe principal.`, 1, "V en el tiempo");
    }
  });
})();

/* ======================= ESCALAS Y ARPEGIOS (mapas reales del mástil) ======================= */
const TUNE = {6:40,5:45,4:50,3:55,2:59,1:64}; // MIDI, afinación estándar
/* Rellena los huecos de una posición: si entre dos notas seguidas del mapa falta una nota de la escala (o del acorde),
   se añade en la cuerda de la nota grave estirando un traste por encima de la ventana, o en la de la aguda un traste por debajo.
   La selección de posiciones (y por tanto la numeración) no cambia: solo se completa el contenido. */
function fillGaps(notes, pcs, f0, w){
  const out = notes.slice(), pc = m => ((m % 12) + 12) % 12;
  const off = c => c.f < f0 ? f0 - c.f : c.f > f0 + w - 1 ? c.f - (f0 + w - 1) : 0;
  for(let i = 0; i < out.length - 1; i++){
    const a = out[i], b = out[i+1];
    let q = a.m + 1; while(q < b.m && !pcs.includes(pc(q))) q++;
    if(q >= b.m) continue;
    const c = [a.s, b.s].map(s => ({s, f: q - TUNE[s], m: q})).filter(x => x.f >= Math.max(0, f0 - 1) && x.f <= f0 + w).sort((x, y) => off(x) - off(y))[0];
    if(c) out.splice(i + 1, 0, c);
  }
  return out;
}
function posNotes(pcs, f0, w){
  const n = [];
  for(const s of [6,5,4,3,2,1]) for(let f=f0; f<f0+w; f++){ const m = TUNE[s]+f; if(pcs.includes(m%12) && !n.some(x => x.m === m)) n.push({s,f,m}); }
  return n.sort((a,b) => a.m - b.m);
}
function posMap(pcs, f0, w){ return posNotes(pcs, f0, w).map(x => x.s); }
const distOf = map => [6,5,4,3,2,1].map(s => map.filter(x => x === s).length).join("·");
function uniqueMaps(pcs, w, ok = () => true){
  const seen = new Set(), out = [];
  for(let f0=1; f0<=12; f0++){ const map = posMap(pcs, f0, w), d = distOf(map); if(seen.has(d) || !ok(map)) continue; seen.add(d);
    const fn = fillGaps(posNotes(pcs, f0, w), pcs, f0, w), full = fn.map(x => x.s); full.m = fn.map(x => x.m); full.orig = map; out.push({map: full, d: distOf(full)}); }
  return out;
}
function pickDirs(strs, mode){
  let prev = null, ps = null;
  return strs.map((s,i) => {
    let d;
    if(i === 0) d = "D";
    else if(mode === "econ" && s !== ps && Math.abs(s - ps) === 1){ const toward = s < ps ? "D" : "U"; d = prev === toward ? toward : (prev === "D" ? "U" : "D"); }
    else d = prev === "D" ? "U" : "D";
    prev = d; ps = s; return s + d;
  });
}
const SEQS = {
  updown: {n:"subida y bajada", f: a => a.concat(a.slice(1,-1).reverse())},
  g3: {n:"grupos de 3", f: a => { const o=[]; for(let i=0;i<=a.length-3;i++) o.push(a[i],a[i+1],a[i+2]); for(let i=a.length-1;i>=2;i--) o.push(a[i],a[i-1],a[i-2]); return o; }},
  g4: {n:"grupos de 4", f: a => { const o=[]; for(let i=0;i<=a.length-4;i++) o.push(a[i],a[i+1],a[i+2],a[i+3]); for(let i=a.length-1;i>=3;i--) o.push(a[i],a[i-1],a[i-2],a[i-3]); return o; }},
  th: {n:"terceras", f: a => { const o=[]; for(let i=0;i<=a.length-3;i++) o.push(a[i],a[i+2]); for(let i=a.length-1;i>=2;i--) o.push(a[i],a[i-2]); return o; }},
  downup: {n:"bajada y subida", f: a => { const r = a.slice().reverse(); return r.concat(r.slice(1,-1).reverse()); }},
  dn: {n:"solo bajada", rest:true, f: a => a.slice().reverse()},
  d3: {n:"grupos de 3 descendentes", rest:true, f: a => { const o=[]; for(let i=a.length-1;i>=2;i--) o.push(a[i],a[i-1],a[i-2]); return o; }},
  d4: {n:"grupos de 4 descendentes", rest:true, f: a => { const o=[]; for(let i=a.length-1;i>=3;i--) o.push(a[i],a[i-1],a[i-2],a[i-3]); return o; }},
  dth: {n:"terceras descendentes", rest:true, f: a => { const o=[]; for(let i=a.length-1;i>=2;i--) o.push(a[i],a[i-2]); return o; }}
};
const SEQ_SUB = {updown:[6,4], g3:[6,3], g4:[4,8], th:[4,8], downup:[6,4], dn:[6,4], d3:[6,3], d4:[4,8], dth:[4,8]};
const SEQ_TIP = {
  updown: "Mapa de cuerdas real de la posición, de grave a agudo y vuelta. La mano derecha memoriza dónde cambia de cuerda.",
  g3: "Secuencia de tres: cada grupo retrocede una nota, así que los cruces cambian de sentido continuamente.",
  g4: "Secuencia de cuatro: grupos que coinciden con el tiempo en semicorcheas.",
  th: "Terceras: cruce casi en cada nota y saltos dentro de la escala. Es la secuencia más exigente para la púa.",
  downup: "Empieza en la nota más aguda con ⊓ y baja: los cruces que eran inside pasan a ser outside y viceversa, y en economy los barridos de bajada son en V.",
  dn: "Solo bajada, empezando con ⊓ arriba. El silencio final sirve para volver a la nota aguda sin sonar.",
  d3: "Grupos de tres solo descendentes desde la nota más aguda. El silencio final es el retorno.",
  d4: "Grupos de cuatro solo descendentes: cada grupo empieza una nota más abajo y en el tiempo.",
  dth: "Terceras descendentes: salto dentro de la escala en cada par, bajando. Muy exigente en cruces."
};
const PICK = {alt:"alternate", econ:"economy"};
function addMap(cat, name, map, seq, mode, lvl, d, extraTip){
  const ix = RP.order(map.m || RP.phraseM(map), seq, RP.root(cat));
  const strs = ix ? ix.map(i => map[i]) : SEQS[seq].f(map);
  let toks = pickDirs(strs, mode);
  /* la decisión de omitir el economy se toma con el mapa original para que la numeración no cambie */
  const strs0 = SEQS[seq].f(map.orig || map);
  if(mode === "econ" && pickDirs(strs0, "econ").join() === pickDirs(strs0, "alt").join()) return; // sin barridos posibles: idéntico al alternate
  const subs = SEQ_SUB[seq]; let sub = subs.find(x => toks.length % x === 0) || subs[0];
  while(toks.length % sub) toks.push("-");
  if(SEQS[seq].rest) toks = toks.concat(fill(sub, "-"));
  add("map", cat, `${name} · ${SEQS[seq].n} · ${PICK[mode]}`, sub, toks, {nps: mode === "econ" ? 11 : 10, lvl, mute:true, tags:[d + " notas por cuerda", PICK[mode]],
    tip: SEQ_TIP[seq] + (mode === "econ" ? " Economy: barrido en el cambio de cuerda cuando la dirección coincide." : " Alternate estricto: identifica los cruces inside.") + (extraTip ? " " + extraTip : "") + (ix ? " " + RP.tip(seq, RP.root(cat)) : "")});
}
const SCALES = [
  {cat:"Escala mayor", n:"Mayor", pcs:[0,2,4,5,7,9,11], seqs:["updown","g3","g4","th","downup","dn","d3","d4","dth"], modes:["alt","econ"], ok: m => m.length >= 14},
  {cat:"Pentatónica", n:"Pentatónica", pcs:[9,0,2,4,7], seqs:["updown","g3","g4","th","downup","dn","d3","d4","dth"], modes:["alt","econ"], ok: m => [6,5,4,3,2,1].every(s => m.filter(x=>x===s).length === 2)},
  {cat:"Menor armónica", n:"Menor armónica", pcs:[9,11,0,2,4,5,8], seqs:["updown","g3","downup","d3"], modes:["alt","econ"], ok: m => m.length >= 14},
  {cat:"Menor melódica", n:"Menor melódica", pcs:[9,11,0,2,4,6,8], seqs:["updown","g3","downup","d3"], modes:["alt","econ"], ok: m => m.length >= 14}
];
SCALES.forEach(sc => { const maps = uniqueMaps(sc.pcs, 4, sc.ok); maps.forEach((p,i) => sc.seqs.forEach(seq => sc.modes.forEach(mode =>
  addMap(sc.cat, maps.length === 1 ? `${sc.n} · las 5 cajas` : `${sc.n} · posición ${i+1}`, p.map, seq, mode, (seq === "th" || seq === "dth") ? 4 : (seq === "updown" && mode === "alt" ? 2 : 3), p.d,
  maps.length === 1 ? "Las cinco cajas pentatónicas comparten el mismo mapa de cuerdas (2 por cuerda): para la mano derecha son un solo ejercicio." : "Posición de cuatro trastes, un dedo por traste.")))); });
const NPS3 = [6,5,4,3,2,1].flatMap(s => [s,s,s]);
["updown","g3","g4","th","downup","dn","d3","d4","dth"].forEach(seq => ["alt","econ"].forEach(mode => addMap("3 notas por cuerda", "Escala 3 nps", NPS3, seq, mode, seq === "updown" ? 3 : 4, "3·3·3·3·3·3")));
const ARPS = [
  {cat:"Arpegios de tríada", n:"Tríada mayor", pcs:[0,4,7]}, {cat:"Arpegios de tríada", n:"Tríada menor", pcs:[0,3,7]},
  {cat:"Arpegios de tríada", n:"Tríada disminuida", pcs:[0,3,6]},
  {cat:"Arpegios de cuatriada", n:"Maj7", pcs:[0,4,7,11]}, {cat:"Arpegios de cuatriada", n:"m7", pcs:[0,3,7,10]},
  {cat:"Arpegios de cuatriada", n:"7", pcs:[0,4,7,10]}, {cat:"Arpegios de cuatriada", n:"m7♭5", pcs:[0,3,6,10]}
];
ARPS.forEach(ar => uniqueMaps(ar.pcs, 5).forEach((p,i) => ["updown","downup","dn"].forEach(seq => ["econ","alt"].forEach(mode =>
  addMap(ar.cat, `${ar.n} · forma ${i+1}`, p.map, seq, mode, mode === "alt" ? 4 : 3, p.d,
    mode === "econ" ? "En arpegios, economy equivale a barrido en las cuerdas con una nota." : "Arpegio en alternate estricto: casi todos los cruces son de una nota, máxima exigencia de escape.")))));
const SEG_LO = [{n:"3 nps en 6-5", s:[6,6,6,5,5,5]}, {n:"2 nps en 6-5-4", s:[6,6,5,5,4,4]}, {n:"arpegio 6-5-4", s:[6,5,4]}, {n:"4 nps en 6-5", s:[6,6,6,6,5,5,5,5]}];
const SEG_HI = [{n:"3 nps en 3-2", s:[3,3,3,2,2,2]}, {n:"2 nps en 2-1", s:[2,2,1,1]}, {n:"arpegio 3-2-1", s:[3,2,1]}, {n:"3 nps en 2-1", s:[2,2,2,1,1,1]}];
SEG_LO.forEach(lo => SEG_HI.forEach(hi => {
  if(lo.s[lo.s.length-1] - hi.s[0] < 2) return;
  ["updown","downup"].forEach(seq => ["alt","econ"].forEach(mode => addMap("Frases combinadas", `${lo.n} + salto + ${hi.n}`, lo.s.concat(hi.s), seq, mode, 4, distOf(lo.s.concat(hi.s)),
    "Frase con salto de cuerda en medio: el brazo traslada sin que la muñeca pierda el gesto.")));
}));
[{n:"3 nps 6-5-4 + arpegio 3-2-1", s:[6,6,6,5,5,5,4,4,4,3,2,1]}, {n:"arpegio 5-4-3 + 3 nps 2-1", s:[5,4,3,2,2,2,1,1,1]},
 {n:"arpegio de 6 cuerdas + 3 notas en la 1", s:[6,5,4,3,2,1,1,1]}, {n:"3 nps 4-3 + salto + 3 notas en la 1", s:[4,4,4,3,3,3,1,1,1]},
 {n:"pentatónica 6-5-4 + arpegio 3-2-1", s:[6,6,5,5,4,4,3,2,1]}, {n:"arpegio 6-5-4 + 2 nps 3-2-1", s:[6,5,4,3,3,2,2,1,1]}].forEach(fr =>
  ["updown","downup"].forEach(seq => ["alt","econ"].forEach(mode => addMap("Frases combinadas", fr.n, fr.s, seq, mode, 4, distOf(fr.s), "Escala y arpegio encadenados: cambia de mecanismo sin cambiar el pulso."))));


/* ======================= ENCLOSURES · púa (mismo número en Sinistra y Ambas) ======================= */
ENC.items.forEach(it => {
  if(ENC.alias[it.num]) return;
  add("enc", it.cat, `${it.base} · ${ENC.PICK[it.mode]}`, it.sub, it.toks.slice(), {nps: it.mode === "econ" ? 10 : 9, lvl: it.lvl, mute:true,
    tags:["enclosure", ENC.PICK[it.mode]], tip: ENC.tip(it, "D")});
  EX[EX.length-1].num0 = it.num;
});


/* ======================= VOICINGS · mano derecha (mismo número en Sinistra y Ambas) ======================= */
VOI.items.forEach(it => {
  if(VOI.aliasD[it.num]) return;
  add("voi", it.sq.cat, VOI.nm(it.dname), it.sub, it.toks.slice(), {bpm: it.bpm, lvl: 5, tags:["voicing", VOI.nm(it.p.n)], tip: VOI.tip(it, "D")});
  const e = EX[EX.length-1]; e.num0 = it.num; if(VOI.EN) e.name_es = it.dname;
});

/* ======================= PLANES GUIADOS ======================= */
const PLANS = {
  ini: {n:"Inicial", weeks:8, days:5, min:25, deload:[],
    who:"Tocas, pero nunca has trabajado la mano derecha de forma aislada.",
    goal:"Semicorcheas limpias en una cuerda por encima de 100 BPM, primeros cruces de cuerda y rasgado con movimiento continuo.",
    phases:[
      {n:"Fundamentos", w:[1,3], focus:"Alternancia simétrica en cuerda única, primer cruce outside y rasgado con movimiento continuo.", s:{
        A:[["Cuerda 3 · corcheas",3,"lento"],["Cuerda 3 · semicorcheas",5,"trabajo"],["Outside 5–4 · 1 nota por cuerda",4,"trabajo"],["Corcheas continuas",4,"trabajo"],["Negras con movimiento",4,"trabajo"],["Pentatónica · las 5 cajas · subida y bajada · alternate",3,"lento"],["Ráfaga de 4 · semicorcheas",2,"rafaga"]],
        B:[["Cuerda 6 · corcheas",3,"lento"],["Cuerda 6 · tresillos",4,"trabajo"],["Acento en “1” · semicorcheas",4,"trabajo"],["Púa 5 + m 3",4,"trabajo"],["⊓ ⊓V V⊓V",4,"trabajo"],["Galope · cuerda 6",3,"trabajo"],["Shuffle · ⊓ en el tiempo, V en la tercera",3,"trabajo"]],
        C:[["Cuerda 1 · corcheas",3,"lento"],["Cuerda 1 · semicorcheas",4,"trabajo"],["2 notas por cuerda · 4–3",4,"trabajo"],["2 cuerdas 3-2",4,"lento"],["Backbeat apagado en 2 y 4",4,"trabajo"],["Ska · V en cada contratiempo",3,"trabajo"],["Ráfaga de 4 · semicorcheas",3,"rafaga"]]}},
      {n:"Cruces y subdivisiones", w:[4,6], focus:"Inside picking, seisillos, primeros dedos en hybrid y el primer patrón de funk.", s:{
        A:[["Cuerda 3 · semicorcheas",3,"lento"],["Cuerda 3 · seisillos",4,"trabajo"],["Inside 5–4 · 1 nota por cuerda",4,"trabajo"],["Arpegio 3–2–1–2",4,"trabajo"],["Semicorcheas continuas",4,"trabajo"],["Mayor · posición 1 · subida y bajada · alternate",4,"trabajo"],["Ráfaga de 6 · seisillos",2,"rafaga"]],
        B:[["Cuerda 6 · tresillos",3,"lento"],["Acento en “e” · semicorcheas",4,"trabajo"],["Púa 4 · m 3 · a 2",4,"trabajo"],["Roll ida y vuelta",4,"trabajo"],["Corcheas en rejilla de semicorcheas",4,"trabajo"],["Funk 1 ·",4,"trabajo"],["Galope invertido · cuerda 6",2,"trabajo"]],
        C:[["Cuerda 1 · semicorcheas",3,"lento"],["Salto 6–4 · 1 nota por cuerda",4,"trabajo"],["3 cuerdas 3-2-1 · tresillos",4,"trabajo"],["Tresillo cubano 3-3-2",4,"trabajo"],["Reggae · skank en 2 y 4",3,"trabajo"],["Tríada mayor · forma 1 · subida y bajada · economy",4,"lento"],["Ráfaga de 4 · semicorcheas",3,"rafaga"]]}},
      {n:"Integración", w:[7,8], focus:"Llevar los mecanismos a escalas, arpegios y estilos: pentatónica en grupos, Travis, funk y economy.", s:{
        A:[["Cuerda 3 · seisillos",3,"lento"],["6→1→6 · 2 notas por cuerda",5,"trabajo"],["Pentatónica · las 5 cajas · grupos de 3 · alternate",5,"trabajo"],["Semicorcheas continuas",4,"trabajo"],["Funk 2 ·",4,"trabajo"],["Ráfaga de 6 · seisillos",4,"rafaga"]],
        B:[["Cuerda 6 · semicorcheas",3,"lento"],["Travis · bajo alternado",5,"trabajo"],["Snap con m (chicken picking)",4,"trabajo"],["Shuffle de nota única · cuerda 5",4,"trabajo"],["Boom-chick",4,"trabajo"],["Mayor · posición 1 · bajada y subida · alternate",5,"trabajo"]],
        C:[["Cuerda 1 · tresillos",3,"lento"],["Pedal 3–2–3–1",4,"trabajo"],["3 cuerdas 3-2-1 · seisillos",4,"trabajo"],["Economy 3 nps ascendente 6→1",4,"lento"],["Síncopa ⊓ · · V ⊓ · ⊓ ·",4,"trabajo"],["Down-picking en corcheas · cuerda 6",3,"trabajo"],["Tríada menor · forma 1 · subida y bajada · economy",3,"trabajo"]]}}
    ]},
  int: {n:"Intermedio", weeks:10, days:5, min:40, deload:[6],
    who:"Ya tienes alternate fluido en una cuerda y quieres velocidad en cruces y mecanismos mixtos.",
    goal:"Seisillos limpios en cruces de cuerda, sweep de 3 a 6 cuerdas, hybrid con tres y cuatro dedos y funk en semicorcheas y en swing.",
    phases:[
      {n:"Sincronía a velocidad", w:[1,4], focus:"3 notas por cuerda, inside picking, primeros barridos de 3 y 4 cuerdas y economy en las dos direcciones.", s:{
        A:[["Cuerda 3 · semicorcheas",4,"lento"],["Cuerda 3 · seisillos",6,"trabajo"],["Inside 3–2 · 1 nota por cuerda",5,"trabajo"],["3 notas por cuerda · 4–3",5,"trabajo"],["6→1→6 · 3 notas por cuerda",5,"trabajo"],["Mayor · posición 2 · grupos de 3 · alternate",6,"trabajo"],["Semicorcheas continuas",5,"trabajo"],["Ráfaga de 6 · seisillos",4,"rafaga"]],
        B:[["Cuerda 6 · tresillos",4,"lento"],["Acento 2/3 · tresillos",5,"trabajo"],["Púa ⊓V + m a",5,"trabajo"],["Roll hacia delante 3-3-2",5,"trabajo"],["Travis con pinza",6,"trabajo"],["Funk 3 ·",5,"trabajo"],["Funk de nota única · cuerda 3",5,"trabajo"],["Galope en down-picking",5,"trabajo"]],
        C:[["Cuerda 1 · quintillos",4,"lento"],["3 cuerdas 3-2-1 · seisillos",6,"trabajo"],["4 cuerdas 4-1 · semicorcheas",6,"trabajo"],["Economy 3 nps ascendente 6→1",5,"trabajo"],["Economy 3 nps descendente 1→6",5,"trabajo"],["Maj7 · forma 1 · subida y bajada · economy",5,"trabajo"],["Acento en “a”",5,"trabajo"],["Ráfaga de 8 · fusas",4,"rafaga"]]}},
      {n:"Mecanismos mixtos", w:[5,8], focus:"Grupos impares, 3 nps en secuencias, hybrid de cuatro dedos, arpegios de cuatriada y funk en swing.", s:{
        A:[["Cuerda 3 · quintillos",4,"lento"],["3+2 en 4–3 · quintillos",6,"trabajo"],["Tresillo 3–2–1",5,"trabajo"],["Salto 4–2 · 2 notas por cuerda",5,"trabajo"],["Escala 3 nps · grupos de 4 · alternate",6,"trabajo"],["Escala 3 nps · bajada y subida · alternate",6,"trabajo"],["Rasgado en seisillos",4,"trabajo"],["Ráfaga cruzada 3-2-1-2-3-2",4,"rafaga"]],
        B:[["Cuerda 6 · semicorcheas",4,"lento"],["Púa + m + a + c",5,"trabajo"],["Roll en seisillos",5,"trabajo"],["Salto 6–2 / 5–1",5,"trabajo"],["Snaps desplazados",5,"trabajo"],["Funk swing 1 ·",6,"trabajo"],["Reggae · doble skank",5,"trabajo"],["Down-picking en semicorcheas · cuerda 6",5,"trabajo"]],
        C:[["Cuerda 1 · seisillos",4,"lento"],["5 cuerdas 5-1 · quintillos",6,"trabajo"],["Economy ida y vuelta 5–4",5,"trabajo"],["Rastrillo 4-3-2 → 1",4,"trabajo"],["m7 · forma 1 · subida y bajada · economy",6,"trabajo"],["7 · forma 1 · bajada y subida · economy",5,"trabajo"],["Síncopa compleja 1",5,"trabajo"],["Ráfaga de 6 · seisillos",5,"rafaga"]]}},
      {n:"Aplicación", w:[9,10], focus:"Frases con salto de cuerda, menor armónica, barrido híbrido, bossa y polimetría.", s:{
        A:[["Cuerda 3 · seisillos",4,"lento"],["3 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · alternate",7,"trabajo"],["Mayor · posición 3 · grupos de 4 · alternate",7,"trabajo"],["Menor armónica · posición 1 · subida y bajada · alternate",6,"trabajo"],["Funk 4 ·",6,"trabajo"],["Corcheas en rejilla de semicorcheas · V en el tiempo",5,"trabajo"],["Ráfaga de 2 tiempos · seisillos",5,"rafaga"]],
        B:[["Cuerda 6 · seisillos",4,"lento"],["Quintillo 5-4-3-2-1",6,"trabajo"],["Barrido híbrido 5→1 · tresillos",6,"trabajo"],["Travis sincopado",6,"trabajo"],["Bossa · batida 3-3-4-3-3",6,"trabajo"],["Shuffle con acentos desplazados",6,"trabajo"],["Polimetría 5/16 · cuerda 6",6,"trabajo"]],
        C:[["Cuerda 1 · seisillos",4,"lento"],["6 cuerdas ida y vuelta · seisillos",6,"trabajo"],["4 cuerdas 4→1 · doble giro arriba",6,"trabajo"],["3 nps 6-5-4 + arpegio 3-2-1 · subida y bajada · economy",6,"trabajo"],["Tríada disminuida · forma 1 · solo bajada · economy",5,"trabajo"],["Graves ⊓ / agudas V",5,"trabajo"],["Tresillos continuos (12/8)",4,"trabajo"],["Ráfaga de 8 · fusas",4,"rafaga"]]}}
    ]},
  adv: {n:"Avanzado", weeks:12, days:5, min:60, deload:[4,8],
    who:"Ya tienes velocidad y buscas precisión extrema y vocabulario rítmico complejo.",
    goal:"Septillos y fusas limpios, modulación rítmica, polirritmos, terceras y arpegios de cuatriada en alternate estricto y economy en ambas direcciones.",
    phases:[
      {n:"Velocidad sostenida", w:[1,4], focus:"Septillos, inside en cuerdas agudas, terceras en 3 nps, dobles giros de sweep y economy de 5 nps.", s:{
        A:[["Cuerda 3 · seisillos",5,"lento"],["Cuerda 4 · septillos",6,"trabajo"],["Inside 2–1 · 1 nota por cuerda",6,"trabajo"],["6→1→6 · 3 notas por cuerda",7,"trabajo"],["Escala 3 nps · terceras · alternate",7,"trabajo"],["Mayor · posición 4 · terceras · alternate",7,"trabajo"],["Grupos de 6 descendentes · 3 nps",7,"trabajo"],["Fusas continuas",5,"trabajo"],["Ráfaga de 2 tiempos · fusas",5,"rafaga"],["Ráfaga de 7 · septillos",5,"rafaga"]],
        B:[["Cuerda 6 · seisillos",5,"lento"],["Quintillo 6-5-4-3-2",7,"trabajo"],["Septillo 5→1→3",7,"trabajo"],["Seisillo 6-5-4 púa + 3 dedos",7,"trabajo"],["Roll de 3 sobre semicorcheas · 3-2-1",6,"trabajo"],["Funk 9 ·",7,"trabajo"],["Funk swing 3 ·",7,"trabajo"],["Polimetría 7/16 · cuerda 6",7,"trabajo"],["Tremolo en fusas · cuerda 6",7,"rafaga"]],
        C:[["Cuerda 1 · septillos",5,"lento"],["6 cuerdas 6→1 · doble giro arriba y abajo",8,"trabajo"],["5 cuerdas 5→1 · doble giro arriba",7,"trabajo"],["Economy 5 nps ascendente",7,"trabajo"],["Economy 3 nps ida y vuelta 6 cuerdas",7,"trabajo"],["m7♭5 · forma 1 · subida y bajada · alternate",7,"trabajo"],["Maj7 · forma 2 · bajada y subida · alternate",7,"trabajo"],["5 contra semicorcheas · rasgado",6,"trabajo"],["Ráfaga de 8 · fusas",6,"rafaga"]]}},
      {n:"Modulación y polirritmo", w:[5,8], focus:"Cambiar de subdivisión en cada tiempo, acentos en ciclos impares, saltos inside amplios y economy de 7 nps.", s:{
        A:[["Cuerda 3 · quintillos",5,"lento"],["4·5·6·7 · cuerda 5",7,"trabajo"],["8·7·6·5 · cuerda 2",7,"trabajo"],["5 contra semicorcheas",6,"trabajo"],["7 contra seisillos",6,"trabajo"],["4+3 en 2–1 · septillos",7,"trabajo"],["Salto 6–1 · inside",6,"trabajo"],["Mayor · posición 5 · grupos de 4 descendentes · alternate",7,"trabajo"],["Ráfaga de 2 tiempos · seisillos",4,"rafaga"],["Ráfaga cruzada 3-2-1-2-3-2",5,"rafaga"]],
        B:[["Cuerda 6 · septillos",5,"lento"],["Barrido híbrido 4→1 · septillos",7,"trabajo"],["Roll hacia delante 3-3-2 · 6-4-2",6,"trabajo"],["Pinza doble sincopada",6,"trabajo"],["Púa ⊓ en 5, V en 4 + m a · descendente",6,"trabajo"],["Funk 13 ·",7,"trabajo"],["Polimetría 9/16 · cuerda 6",7,"trabajo"],["Corcheas ⊓ + semicorcheas alternas",6,"trabajo"],["Down-picking 3-3-2",6,"trabajo"],["Ostinato apagado 2 · cuerda 2",4,"trabajo"]],
        C:[["Cuerda 2 · septillos",5,"lento"],["Economy 7 nps ascendente",7,"trabajo"],["4 cuerdas descendente primero",7,"trabajo"],["Rastrillo 6→1",5,"trabajo"],["Menor melódica · posición 2 · grupos de 3 · economy",7,"trabajo"],["Escala 3 nps · grupos de 3 descendentes · economy",7,"trabajo"],["2 nps en 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · alternate",7,"trabajo"],["e-a-m-i en seisillos (4 sobre 6)",6,"trabajo"],["Rangos cruzados",5,"trabajo"],["Ráfaga de 7 · septillos",4,"rafaga"]]}},
      {n:"Integración", w:[9,12], focus:"Terceras descendentes, frases escala-arpegio, cuatriadas en alternate estricto y estilos rítmicos complejos.", s:{
        A:[["Cuerda 4 · septillos",5,"lento"],["3·5·7 · cuerda 5",6,"trabajo"],["Mayor · posición 6 · terceras descendentes · alternate",7,"trabajo"],["Escala 3 nps · terceras descendentes · alternate",7,"trabajo"],["4 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · economy",7,"trabajo"],["Menor armónica · posición 3 · grupos de 3 descendentes · alternate",7,"trabajo"],["Crosspicking 3 sobre 4 · 4-3-2",6,"trabajo"],["Síncopa compleja 6",5,"trabajo"],["Ráfaga de 2 tiempos · fusas",5,"rafaga"],["Ráfaga de 8 · fusas",5,"rafaga"]],
        B:[["Cuerda 6 · fusas",5,"lento"],["Quintillo 5-4-3-2-1 · descendente",6,"trabajo"],["Septillo 5→1→3 · descendente",6,"trabajo"],["Travis en semicorcheas",6,"trabajo"],["Funk swing 4 ·",7,"trabajo"],["Funk 16 ·",7,"trabajo"],["Down-picking 3-3-2 · V en el tiempo",6,"trabajo"],["Bossa · batida invertida",6,"trabajo"],["Down-picking en semicorcheas · cuerda 6",6,"trabajo"],["Tremolo en fusas · cuerda 6",5,"rafaga"]],
        C:[["Cuerda 1 · fusas",5,"lento"],["6 cuerdas 6→1 · doble giro arriba",7,"trabajo"],["Economy 7 nps ascendente",6,"trabajo"],["m7 · forma 3 · solo bajada · alternate",6,"trabajo"],["Maj7 · forma 3 · subida y bajada · alternate",6,"trabajo"],["7 · forma 2 · bajada y subida · alternate",6,"trabajo"],["arpegio de 6 cuerdas + 3 notas en la 1 · bajada y subida · economy",7,"trabajo"],["Rasgado en septillos",6,"trabajo"],["e-a-m-i + i⊓V en septillos",6,"trabajo"],["Ráfaga de 7 · septillos",5,"rafaga"]]}}
    ]},
  exp: {n:"Experto", weeks:12, days:5, min:60, deload:[4,8],
    who:"Dominas la técnica de nivel IV y quieres vocabulario de jazz en la mano derecha.",
    goal:"Enclosures sobre tríadas, cuatriadas y escala mayor en alternate y economy, y voicings drop 2, drop 3, abiertos y shells con pinza, híbrido, arpegio y rasgueo.",
    phases:[
      {n:"Enclosures", w:[1, 4], focus:"Enclosures sobre tríadas y cuatriadas en las dos direcciones, con aproximaciones diatónicas, cromáticas y alternadas.", s:{
        A:[["Cuerda 3 · seisillos",5,"lento"],["Tríada mayor · forma 1 · enclosure SD→IC · ascendente · alternate",7,"trabajo"],["Tríada mayor · forma 1 · enclosure SD→IC · ascendente · economy",7,"trabajo"],["Tríada mayor · forma 1 · enclosure IC→SD · descendente · alternate",7,"trabajo"],["Tríada mayor · forma 1 · enclosure IC→SD · descendente · economy",7,"trabajo"],["Maj7 · forma 2 · enclosure SD→IC · ascendente · alternate",7,"trabajo"],["m7 · forma 2 · enclosure IC→SD · ascendente · alternate",7,"trabajo"],["Ráfaga de 6 · seisillos",5,"rafaga"]],
        B:[["Cuerda 6 · seisillos",5,"lento"],["Tríada menor · forma 2 · enclosure SD→IC · ascendente · alternate",7,"trabajo"],["Tríada menor · forma 2 · enclosure SD→IC · ascendente · economy",7,"trabajo"],["Tríada menor · forma 3 · enclosure SC→IC · ascendente · alternate",7,"trabajo"],["Tríada menor · forma 3 · enclosure SC→IC · ascendente · economy",7,"trabajo"],["7 · forma 2 · enclosure SD→ID · ascendente · alternate",7,"trabajo"],["m7♭5 · forma 3 · enclosure ID→SD · ascendente · alternate",7,"trabajo"],["Ráfaga de 2 tiempos · seisillos",5,"rafaga"]],
        C:[["Cuerda 1 · seisillos",5,"lento"],["Tríada mayor · forma 3 · enclosure alterna SD→IC / IC→SD · ascendente · alternate",7,"trabajo"],["Tríada mayor · forma 3 · enclosure alterna SD→IC / IC→SD · ascendente · economy",7,"trabajo"],["Tríada mayor · forma 4 · enclosure alterna IC→SD / SD→IC · ascendente · alternate",7,"trabajo"],["Tríada mayor · forma 4 · enclosure alterna IC→SD / SD→IC · ascendente · economy",7,"trabajo"],["Maj7 · forma 3 · enclosure SD→2IC · ascendente · alternate",7,"trabajo"],["m7 · forma 2 · enclosure ID→2SC · ascendente · alternate",7,"trabajo"],["Ráfaga de 8 · fusas",5,"rafaga"]]}},
      {n:"Voicings", w:[5, 8], focus:"Grupos de cuerdas de drop 2, drop 3, abiertos y shells: pinza, híbrido, arpegio y rasgueo sin tocar cuerdas ajenas.", s:{
        A:[["Cuerda 3 · quintillos",5,"lento"],["Drop 2 · cuerdas 4-3-2-1 · pinza p i m a",7,"trabajo"],["Drop 2 · cuerdas 4-3-2-1 · híbrido púa + m a c",7,"trabajo"],["Drop 2 · cuerdas 4-3-2-1 · arpegio p i m a",7,"trabajo"],["Drop 2 · cuerdas 4-3-2-1 · arpegio ida y vuelta",7,"trabajo"],["Drop 2 · cuerdas 5-4-3-2 · arpegio p i m a",7,"trabajo"],["Maj7 · forma 4 · enclosure SD→IC · ascendente · alternate",7,"trabajo"],["7 · forma 2 · enclosure IC→SC · ascendente · alternate",7,"trabajo"]],
        B:[["Cuerda 6 · quintillos",5,"lento"],["Drop 3 · cuerdas 6-4-3-2 · pinza p i m a",7,"trabajo"],["Drop 3 · cuerdas 6-4-3-2 · híbrido púa + m a c",7,"trabajo"],["Drop 3 · cuerdas 6-4-3-2 · arpegio p i m a",7,"trabajo"],["Drop 3 · cuerdas 5-3-2-1 · arpegio p i m a",7,"trabajo"],["Drop 3 · cuerdas 5-3-2-1 · arpegio ida y vuelta",7,"trabajo"],["Abierto (drop 2 y 4) · cuerdas 6-5-3-2 · pinza p i m a",7,"trabajo"],["Abierto (drop 2 y 4) · cuerdas 6-5-3-2 · híbrido púa + m a c",7,"trabajo"]],
        C:[["Cuerda 1 · quintillos",5,"lento"],["Cmaj7 · shells · las 4 formas · pinza p i m a",7,"trabajo"],["Cmaj7 · shells · las 4 formas · híbrido púa + m a c",7,"trabajo"],["Cmaj7 · shells · las 4 formas · arpegio p i m a",7,"trabajo"],["Drop 2 · cuerdas 6-5-4-3 · pinza p i m a",7,"trabajo"],["Drop 2 · cuerdas 6-5-4-3 · híbrido púa + m a c",7,"trabajo"],["Abierto (drop 2 y 4) · cuerdas 5-4-2-1 · pinza p i m a",7,"trabajo"],["Abierto (drop 2 y 4) · cuerdas 5-4-2-1 · híbrido púa + m a c",7,"trabajo"]]}},
      {n:"Integración", w:[9, 12], focus:"Enclosures sobre la escala, ii–V–I con familias de voicings mezcladas y ráfagas de mantenimiento.", s:{
        A:[["Cuerda 4 · septillos",5,"lento"],["Mayor · posición 1 · enclosure SD→IC · ascendente · alternate",7,"trabajo"],["Mayor · posición 1 · enclosure SD→IC · ascendente · economy",7,"trabajo"],["Mayor · posición 3 · enclosure alterna SD→IC / IC→SD · ascendente · alternate",7,"trabajo"],["Mayor · posición 3 · enclosure alterna SD→IC / IC→SD · ascendente · economy",7,"trabajo"],["ii–V–I mayor · shell → Drop 3 → Drop 2 · zona grave · pinza p i m a",7,"trabajo"],["ii–V–I mayor · shell → Drop 3 → Drop 2 · zona grave · híbrido púa + m a c",7,"trabajo"],["Ráfaga de 7 · septillos",5,"rafaga"]],
        B:[["Cuerda 6 · septillos",5,"lento"],["ii–V–I mayor · shells · desde la 6.ª cuerda · pinza p i m a",7,"trabajo"],["ii–V–I mayor · shells · desde la 6.ª cuerda · híbrido púa + m a c",7,"trabajo"],["ii–V–I mayor · shells · desde la 5.ª cuerda · pinza p i m a",7,"trabajo"],["ii–V–I mayor · shells · desde la 5.ª cuerda · híbrido púa + m a c",7,"trabajo"],["m7♭5 · forma 3 · enclosure SD→2IC · ascendente · alternate",7,"trabajo"],["m7♭5 · forma 3 · enclosure SD→2IC · ascendente · economy",7,"trabajo"],["Tremolo en fusas · cuerda 6",5,"rafaga"]],
        C:[["Cuerda 1 · septillos",5,"lento"],["Mayor · posición 5 · enclosure alterna SC→IC / IC→SC · ascendente · alternate",7,"trabajo"],["Mayor · posición 5 · enclosure alterna SC→IC / IC→SC · ascendente · economy",7,"trabajo"],["ii–V–I mayor · Drop 3 → Drop 3 → Drop 2 · zona grave · pinza p i m a",7,"trabajo"],["ii–V–I mayor · Drop 3 → Drop 3 → Drop 2 · zona grave · híbrido púa + m a c",7,"trabajo"],["Maj7 · forma 5 · enclosure ID→SD · ascendente · alternate",7,"trabajo"],["Maj7 · forma 5 · enclosure ID→SD · ascendente · economy",7,"trabajo"],["Ráfaga de 2 tiempos · fusas",5,"rafaga"]]}}
    ]}
};
const exByName = n => EX.find(e => e.name === n) || (n.endsWith("·") ? EX.find(e => e.name.startsWith(n + " ")) : null);

/* ======================= NUMERACIÓN FIJA =======================
   1000–1999: mapas del mástil compartidos con Sinistra y Ambidextra (mismo número).
   2000–2999: ejercicios propios de Dextra. Un número nunca se reutiliza ni se cambia:
   los ejercicios nuevos se añaden al final de esta tabla con el siguiente número libre de su rango. */
const NUM = {"Cuerda 6 · corcheas":2000,"Cuerda 6 · tresillos":2001,"Cuerda 6 · semicorcheas":2002,"Cuerda 6 · quintillos":2003,"Cuerda 6 · seisillos":2004,"Cuerda 6 · fusas":2005,"Cuerda 3 · corcheas":2006,"Cuerda 3 · tresillos":2007,"Cuerda 3 · semicorcheas":2008,"Cuerda 3 · quintillos":2009,"Cuerda 3 · seisillos":2010,"Cuerda 3 · fusas":2011,"Cuerda 1 · corcheas":2012,"Cuerda 1 · tresillos":2013,"Cuerda 1 · semicorcheas":2014,"Cuerda 1 · quintillos":2015,"Cuerda 1 · seisillos":2016,"Cuerda 1 · fusas":2017,"Acento en “1” · semicorcheas":2018,"Acento en “e” · semicorcheas":2019,"Acento en “&” · semicorcheas":2020,"Acento en “a” · semicorcheas":2021,"Acento 1/3 · tresillos":2022,"Acento 2/3 · tresillos":2023,"Acento 3/3 · tresillos":2024,"Acento de 4 en 3 · tresillos (polirritmo)":2025,"Acento de 3 en 4 · semicorcheas (polirritmo)":2026,"Inicio en púa arriba · semicorcheas":2027,"Inicio en púa arriba · seisillos":2028,"Outside 5–4 · 1 nota por cuerda":2029,"Inside 5–4 · 1 nota por cuerda":2030,"Outside 3–2 · 1 nota por cuerda":2031,"Inside 3–2 · 1 nota por cuerda":2032,"Outside 2–1 · 1 nota por cuerda":2033,"Inside 2–1 · 1 nota por cuerda":2034,"2 notas por cuerda · 4–3":2035,"3 notas por cuerda · 4–3":2036,"4 notas por cuerda · 4–3":2037,"2 notas por cuerda · 2–1":2038,"3 notas por cuerda · 2–1":2039,"4 notas por cuerda · 2–1":2040,"Salto 6–4 · 1 nota por cuerda":2041,"Salto 5–3 · 1 nota por cuerda":2042,"Salto 4–2 · 1 nota por cuerda":2043,"Salto 3–1 · 1 nota por cuerda":2044,"Salto 5–2 · 1 nota por cuerda":2045,"Salto 6–1 · 1 nota por cuerda":2046,"Salto 4–2 · 2 notas por cuerda":2047,"Salto 3–1 · 2 notas por cuerda":2048,"6→1→6 · 1 nota por cuerda":2049,"6→1→6 · 2 notas por cuerda":2050,"6→1→6 · 3 notas por cuerda":2051,"6→1→6 · 4 notas por cuerda":2052,"Pedal 3–2–3–1":2053,"Arpegio 3–2–1–2":2054,"Arpegio 4–3–2–3":2055,"Pedal 1–2–1–3":2056,"Tresillo 3–2–1":2057,"Tresillo 4–3–2":2058,"Seisillo 4–3–2–1–2–3":2059,"Grave 6–5–4–5":2060,"Galope · cuerda 6":2061,"Galope invertido · cuerda 6":2062,"Ráfaga de 4 · semicorcheas":2063,"Ráfaga de 6 · seisillos":2064,"Ráfaga de 8 · fusas":2065,"Arranque y parada · seisillos":2066,"Púa 5 + m 3":2067,"Púa 4 + m 2":2068,"Púa 6 + m 3":2069,"Púa 4 + a 1":2070,"Púa 5 + a 2":2071,"Púa 4 · m 3 · a 2":2072,"Púa 5 · m 3 · a 2":2073,"Púa 6 · m 2 · a 1":2074,"Roll hacia delante 3-3-2":2075,"Roll inverso 3-3-2":2076,"Roll ida y vuelta":2077,"Roll en seisillos":2078,"Travis · bajo alternado":2079,"Travis con pinza":2080,"Pinza y bajo · semicorcheas":2081,"Púa ⊓V + m a":2082,"Púa ⊓ en 5, V en 4 + m a":2083,"Snap con m (chicken picking)":2084,"Púa + m + a + c":2085,"Salto 6–2 / 5–1":2086,"Salto 6–3 / 4–1":2087,"Arpegio 6–4–3–2":2088,"Arpegio ida y vuelta 5–2":2089,"3 cuerdas 3-2-1 · seisillos":2090,"3 cuerdas 4-3-2 · seisillos":2091,"3 cuerdas 5-4-3 · seisillos":2092,"3 cuerdas 3-2-1 · tresillos":2093,"3 cuerdas sobre semicorcheas (6 en 4)":2094,"Descendente primero 1-2-3":2095,"2 cuerdas 3-2":2096,"2 cuerdas 2-1":2097,"4 cuerdas 4-1 · semicorcheas":2098,"4 cuerdas 4-1 · fusas":2099,"5 cuerdas 5-1 · quintillos":2100,"6 cuerdas ida y vuelta · seisillos":2101,"Rastrillo 4-3-2 → 1":2102,"Rastrillo 5-4-3 → 2":2103,"Economy 3 nps ascendente 6→1":2104,"Economy 3 nps descendente 1→6":2105,"Economy ida y vuelta 5–4":2106,"Economy ida y vuelta 3–2":2107,"Corcheas continuas":2108,"Negras con movimiento":2109,"⊓ ⊓V V⊓V":2110,"Backbeat apagado en 2 y 4":2111,"Síncopa ⊓ · · V ⊓ · ⊓ ·":2112,"Semicorcheas continuas":2113,"Corcheas en rejilla de semicorcheas":2114,"Tresillo cubano 3-3-2":2115,"Acento en “1”":2116,"Acento en “e”":2117,"Acento en “&”":2118,"Acento en “a”":2119,"Síncopa ⊓·⊓V ·V⊓V":2120,"Tresillos continuos (12/8)":2121,"Shuffle · ⊓ en el tiempo, V en la tercera":2122,"Shuffle acentuado en 2 y 4":2123,"Rasgueo e-a-m-i continuo":2124,"Índice ⊓V en semicorcheas":2125,"e-a-m-i + i arriba · quintillos":2126,"Funk 1 · 2 · 4":2127,"Funk 2 · 1& · 2& · 3& · 4&":2128,"Funk 3 · 1a · 2a · 3a · 4a":2129,"Funk 4 · 1 · 2 · 3 · 4":2130,"Funk 5 · 1a · 2& · 3a · 4&":2131,"Funk 6 · 1 · 1& · 2e · 2a · 3& · 4 · 4a":2132,"Funk 7 · 1 · 2e · 3 · 4e":2133,"Funk 8 · 1& · 2e · 3 · 3a · 4&":2134,"Funk de nota única · cuerda 3":2135,"Funk de octavas · cuerdas 4 y 2":2136,"Ska · V en cada contratiempo":2137,"Reggae · skank en 2 y 4":2138,"Reggae · doble skank":2139,"Shuffle de nota única · cuerda 5":2140,"Boogie · cuerdas 6–5":2141,"Boom-chick":2142,"Boom-chick con V":2143,"Down-picking en corcheas · cuerda 6":2144,"Down-picking en semicorcheas · cuerda 6":2145,"Galope en down-picking":2146,"Galope invertido en down-picking":2147,"Chug acentuado · alternate":2148,"Tremolo en cuerda 6 · seisillos":2149,"Bossa · batida 3-3-4-3-3":2150,"Bossa · pulgar continuo":2151,"Cuerda 6 · septillos":2152,"Cuerda 4 · septillos":2153,"Cuerda 2 · septillos":2154,"Cuerda 1 · septillos":2155,"4·5·6·7 · cuerda 5":2156,"3·4·5·6 · cuerda 5":2157,"5·6·7·8 · cuerda 5":2158,"8·7·6·5 · cuerda 5":2159,"4·6·4·6 · cuerda 5":2160,"3·5·7 · cuerda 5":2161,"6·7 · cuerda 5":2162,"2·3·4·6·8·6·4·3 · cuerda 5":2163,"4·5·6·7 · cuerda 2":2164,"3·4·5·6 · cuerda 2":2165,"5·6·7·8 · cuerda 2":2166,"8·7·6·5 · cuerda 2":2167,"4·6·4·6 · cuerda 2":2168,"3·5·7 · cuerda 2":2169,"6·7 · cuerda 2":2170,"2·3·4·6·8·6·4·3 · cuerda 2":2171,"5 contra semicorcheas":2172,"7 contra semicorcheas":2173,"5 contra seisillos":2174,"7 contra seisillos":2175,"4 contra seisillos":2176,"5 contra tresillos":2177,"7 contra tresillos":2178,"3 contra corcheas":2179,"5 contra fusas":2180,"2+1 en 4–3 · tresillos":2181,"2+1 en 2–1 · tresillos":2182,"3+2 en 4–3 · quintillos":2183,"3+2 en 2–1 · quintillos":2184,"4+3 en 4–3 · septillos":2185,"4+3 en 2–1 · septillos":2186,"1+2 en 4–3 · tresillos":2187,"1+2 en 2–1 · tresillos":2188,"2+3 en 4–3 · quintillos":2189,"2+3 en 2–1 · quintillos":2190,"3+4 en 4–3 · septillos":2191,"3+4 en 2–1 · septillos":2192,"Permutación 3-2-3-2-3-1":2193,"Permutación 3-2-3-2-1-2":2194,"Permutación 3-2-3-1-3-1":2195,"Permutación 3-2-3-1-2-1":2196,"Permutación 3-2-1-3-2-1":2197,"Permutación 3-2-1-3-1-2":2198,"Permutación 3-2-1-2-3-1":2199,"Permutación 3-2-1-2-1-2":2200,"Permutación 3-1-3-1-2-1":2201,"Permutación 3-1-2-3-2-1":2202,"Permutación 3-1-2-3-1-2":2203,"Permutación 3-1-2-1-2-1":2204,"Permutación 2-3-2-3-2-1":2205,"Permutación 2-3-2-3-1-3":2206,"Permutación 2-3-2-1-2-1":2207,"Permutación 2-3-1-3-2-1":2208,"Permutación 2-3-1-3-1-3":2209,"Permutación 2-3-1-2-1-3":2210,"Permutación 1-3-1-3-1-2":2211,"Permutación 1-3-1-2-1-2":2212,"Permutación 4-3-4-3-4-2":2213,"Permutación 4-3-4-3-2-3":2214,"Permutación 4-3-4-2-4-2":2215,"Permutación 4-3-4-2-3-2":2216,"Permutación 4-3-2-4-3-2":2217,"Permutación 4-3-2-4-2-3":2218,"Permutación 4-3-2-3-4-2":2219,"Permutación 4-3-2-3-2-3":2220,"Permutación 4-2-4-2-3-2":2221,"Permutación 4-2-3-4-3-2":2222,"Permutación 4-2-3-4-2-3":2223,"Permutación 4-2-3-2-3-2":2224,"Permutación 3-4-3-4-3-2":2225,"Permutación 3-4-3-4-2-4":2226,"Permutación 3-4-3-2-3-2":2227,"Permutación 3-4-2-4-3-2":2228,"Permutación 3-4-2-4-2-4":2229,"Permutación 3-4-2-3-2-4":2230,"Permutación 2-4-2-4-2-3":2231,"Permutación 2-4-2-3-2-3":2232,"Salto 6–3 · inside":2233,"Salto 6–3 · 3+3 seisillos":2234,"Salto 6–3 · 2+1 tresillos":2235,"Salto 6–2 · inside":2236,"Salto 6–2 · 3+3 seisillos":2237,"Salto 6–2 · 2+1 tresillos":2238,"Salto 5–1 · inside":2239,"Salto 5–1 · 3+3 seisillos":2240,"Salto 5–1 · 2+1 tresillos":2241,"Salto 6–1 · inside":2242,"Salto 6–1 · 3+3 seisillos":2243,"Salto 6–1 · 2+1 tresillos":2244,"Grupos de 6 descendentes · 3 nps":2245,"Grupos de 6 ascendentes · 3 nps":2246,"Grupos de 4 descendentes · 2 nps":2247,"Grupos de 4 ascendentes · 2 nps":2248,"Crosspicking 3 sobre 4 · 3-2-1":2249,"Crosspicking 3-3-2 · 3-2-1":2250,"Crosspicking 3 sobre 4 · 4-3-2":2251,"Crosspicking 3-3-2 · 4-3-2":2252,"Ráfaga de 7 · septillos":2253,"Ráfaga de 2 tiempos · seisillos":2254,"Ráfaga de 2 tiempos · fusas":2255,"Ráfaga cruzada 3-2-1-2-3-2":2256,"Frase en e-&-a":2257,"Frase en solo e y a (V aisladas)":2258,"Frase en & y a":2259,"Frase en 1 y a":2260,"Frase en e y &":2261,"Quintillo 5-4-3-2-1":2262,"Quintillo 6-5-4-3-2":2263,"Septillo 5→1→3":2264,"Seisillo 6-5-4 púa + 3 dedos":2265,"Pinza doble sincopada":2266,"Roll hacia delante 3-3-2 · 4-3-2":2267,"Roll inverso 3-3-2 · 4-3-2":2268,"Roll hacia delante 3-3-2 · 5-3-1":2269,"Roll inverso 3-3-2 · 5-3-1":2270,"Roll hacia delante 3-3-2 · 6-4-2":2271,"Roll inverso 3-3-2 · 6-4-2":2272,"Roll de 3 sobre semicorcheas · 3-2-1":2273,"Roll de 3 sobre semicorcheas · 4-2-1":2274,"Barrido híbrido 5→1 · tresillos":2275,"Barrido híbrido 4→1 · septillos":2276,"Snaps desplazados":2277,"Travis sincopado":2278,"Travis en semicorcheas":2279,"3 cuerdas 3→1 · doble giro arriba":2280,"3 cuerdas 3→1 · doble giro arriba y abajo":2281,"4 cuerdas 4→1 · doble giro arriba":2282,"4 cuerdas 4→1 · doble giro arriba y abajo":2283,"5 cuerdas 5→1 · doble giro arriba":2284,"5 cuerdas 5→1 · doble giro arriba y abajo":2285,"6 cuerdas 6→1 · doble giro arriba":2286,"6 cuerdas 6→1 · doble giro arriba y abajo":2287,"4 cuerdas descendente primero":2288,"5 cuerdas descendente primero":2289,"Economy 3 nps ida y vuelta 6 cuerdas":2290,"Economy 3 nps ida y vuelta 4-3-2":2291,"Economy 5 nps ascendente":2292,"Economy 5 nps descendente":2293,"Economy 7 nps ascendente":2294,"Rastrillo 6→1":2295,"Rastrillo ascendente V 1→4":2296,"Fusas continuas":2297,"Fusas con acento en 1 y &":2298,"Fusas con acento cada 3":2299,"Rasgado en quintillos":2300,"Rasgado en seisillos":2301,"Rasgado en septillos":2302,"3 contra semicorcheas · rasgado":2303,"5 contra semicorcheas · rasgado":2304,"3 contra corcheas · rasgado":2305,"7 contra semicorcheas · rasgado":2306,"5 contra seisillos · rasgado":2307,"4 contra seisillos · rasgado":2308,"Graves ⊓ / agudas V":2309,"Abanico de rangos":2310,"Rangos cruzados":2311,"Síncopa compleja 1":2312,"Síncopa compleja 2":2313,"Síncopa compleja 3":2314,"Síncopa compleja 4":2315,"Síncopa compleja 5":2316,"Síncopa compleja 6":2317,"Rasgueo a-m-i en tresillos":2318,"e-a-m-i en seisillos (4 sobre 6)":2319,"Pulgar ⊓V":2320,"Índice ⊓V en seisillos":2321,"e-a-m-i + i⊓V en septillos":2322,"Shuffle doble · seisillos":2323,"Funk 9 · 1a · 2& · 3e · 4e":2324,"Funk 10 · 1 · 1a · 2& · 3& · 4e":2325,"Funk 11 · 1& · 2e · 3 · 3a · 4&":2326,"Funk 12 · 1 · 1a · 2& · 3& · 4 · 4a":2327,"Funk 13 · 1& · 2 · 3 · 4 · 4a":2328,"Funk 14 · 1e · 2 · 2a · 3& · 4&":2329,"Funk 15 · 1 · 1a · 2& · 3e · 4 · 4a":2330,"Funk 16 · 1& · 2 · 3 · 4 · 4a":2331,"Funk swing 1 · 1& · 2& · 3& · 4&":2332,"Funk swing 2 · 1 · 2e · 3 · 4e":2333,"Funk swing 3 · 1a · 2a · 3a · 4a":2334,"Funk swing 4 · 1 · 2 · 3 · 4":2335,"Ostinato apagado 1 · cuerda 2":2336,"Ostinato apagado 2 · cuerda 2":2337,"Ostinato apagado 3 · cuerda 2":2338,"Down-picking en tresillos · cuerda 6":2339,"Polimetría 5/16 · cuerda 6":2340,"Polimetría 7/16 · cuerda 6":2341,"Polimetría 9/16 · cuerda 6":2342,"Tremolo en fusas · cuerda 6":2343,"Down-picking 3-3-2":2344,"Corcheas ⊓ + semicorcheas alternas":2345,"Shuffle doble · cuerda 5":2346,"Shuffle con acentos desplazados":2347,"Boom-chick con bajo caminante":2348,"Bossa · batida invertida":2349,"3 notas por cuerda · 4–3 · descendente":2350,"3 notas por cuerda · 2–1 · descendente":2351,"Salto 6–4 · 1 nota por cuerda · descendente":2352,"Salto 5–3 · 1 nota por cuerda · descendente":2353,"Salto 4–2 · 1 nota por cuerda · descendente":2354,"Salto 3–1 · 1 nota por cuerda · descendente":2355,"Salto 5–2 · 1 nota por cuerda · descendente":2356,"6→1→6 · 1 nota por cuerda · descendente":2357,"Seisillo 4–3–2–1–2–3 · descendente":2358,"Púa 5 + m 3 · descendente":2359,"Púa 4 + m 2 · descendente":2360,"Púa 6 + m 3 · descendente":2361,"Púa 4 + a 1 · descendente":2362,"Púa 5 + a 2 · descendente":2363,"Púa 4 · m 3 · a 2 · descendente":2364,"Púa 5 · m 3 · a 2 · descendente":2365,"Púa 6 · m 2 · a 1 · descendente":2366,"Roll hacia delante 3-3-2 · descendente":2367,"Roll ida y vuelta · descendente":2368,"Roll en seisillos · descendente":2369,"Púa ⊓V + m a · descendente":2370,"Púa ⊓ en 5, V en 4 + m a · descendente":2371,"Snap con m (chicken picking) · descendente":2372,"Púa + m + a + c · descendente":2373,"Salto 6–2 / 5–1 · descendente":2374,"Salto 6–3 / 4–1 · descendente":2375,"Arpegio 6–4–3–2 · descendente":2376,"Arpegio ida y vuelta 5–2 · descendente":2377,"Rastrillo 5-4-3 → 2 · descendente":2378,"Negras con movimiento · V en el tiempo":2379,"⊓ ⊓V V⊓V · V en el tiempo":2380,"Backbeat apagado en 2 y 4 · V en el tiempo":2381,"Síncopa ⊓ · · V ⊓ · ⊓ · · V en el tiempo":2382,"Corcheas en rejilla de semicorcheas · V en el tiempo":2383,"Tresillo cubano 3-3-2 · V en el tiempo":2384,"Síncopa ⊓·⊓V ·V⊓V · V en el tiempo":2385,"Shuffle · ⊓ en el tiempo, V en la tercera · V en el tiempo":2386,"Shuffle acentuado en 2 y 4 · V en el tiempo":2387,"Funk 1 · 2 · 4 · V en el tiempo":2388,"Funk 2 · 1& · 2& · 3& · 4& · V en el tiempo":2389,"Funk 3 · 1a · 2a · 3a · 4a · V en el tiempo":2390,"Funk 4 · 1 · 2 · 3 · 4 · V en el tiempo":2391,"Funk 5 · 1a · 2& · 3a · 4& · V en el tiempo":2392,"Funk 6 · 1 · 1& · 2e · 2a · 3& · 4 · 4a · V en el tiempo":2393,"Funk 7 · 1 · 2e · 3 · 4e · V en el tiempo":2394,"Funk 8 · 1& · 2e · 3 · 3a · 4& · V en el tiempo":2395,"Funk de nota única · cuerda 3 · V en el tiempo":2396,"Funk de octavas · cuerdas 4 y 2 · V en el tiempo":2397,"Ska · V en cada contratiempo · V en el tiempo":2398,"Reggae · skank en 2 y 4 · V en el tiempo":2399,"Reggae · doble skank · V en el tiempo":2400,"Shuffle de nota única · cuerda 5 · V en el tiempo":2401,"Boogie · cuerdas 6–5 · V en el tiempo":2402,"Down-picking en corcheas · cuerda 6 · V en el tiempo":2403,"Down-picking en semicorcheas · cuerda 6 · V en el tiempo":2404,"Galope en down-picking · V en el tiempo":2405,"Chug acentuado · alternate · V en el tiempo":2406,"Salto 6–3 · inside · descendente":2407,"Salto 6–3 · 3+3 seisillos · descendente":2408,"Salto 6–3 · 2+1 tresillos · descendente":2409,"Salto 6–2 · inside · descendente":2410,"Salto 6–2 · 3+3 seisillos · descendente":2411,"Salto 6–2 · 2+1 tresillos · descendente":2412,"Salto 5–1 · inside · descendente":2413,"Salto 5–1 · 3+3 seisillos · descendente":2414,"Salto 5–1 · 2+1 tresillos · descendente":2415,"Salto 6–1 · 3+3 seisillos · descendente":2416,"Salto 6–1 · 2+1 tresillos · descendente":2417,"Crosspicking 3 sobre 4 · 3-2-1 · descendente":2418,"Crosspicking 3-3-2 · 3-2-1 · descendente":2419,"Crosspicking 3 sobre 4 · 4-3-2 · descendente":2420,"Crosspicking 3-3-2 · 4-3-2 · descendente":2421,"Ráfaga cruzada 3-2-1-2-3-2 · descendente":2422,"Quintillo 5-4-3-2-1 · descendente":2423,"Quintillo 6-5-4-3-2 · descendente":2424,"Septillo 5→1→3 · descendente":2425,"Seisillo 6-5-4 púa + 3 dedos · descendente":2426,"Roll hacia delante 3-3-2 · 4-3-2 · descendente":2427,"Roll hacia delante 3-3-2 · 5-3-1 · descendente":2428,"Roll hacia delante 3-3-2 · 6-4-2 · descendente":2429,"Roll de 3 sobre semicorcheas · 3-2-1 · descendente":2430,"Roll de 3 sobre semicorcheas · 4-2-1 · descendente":2431,"Snaps desplazados · descendente":2432,"3 cuerdas 3→1 · doble giro arriba · descendente":2433,"4 cuerdas 4→1 · doble giro arriba · descendente":2434,"5 cuerdas 5→1 · doble giro arriba · descendente":2435,"6 cuerdas 6→1 · doble giro arriba · descendente":2436,"Economy 7 nps ascendente · descendente":2437,"Rastrillo 6→1 · descendente":2438,"Fusas con acento en 1 y & · V en el tiempo":2439,"Rasgado en seisillos · V en el tiempo":2440,"4 contra seisillos · rasgado · V en el tiempo":2441,"Graves ⊓ / agudas V · V en el tiempo":2442,"Abanico de rangos · V en el tiempo":2443,"Rangos cruzados · V en el tiempo":2444,"Síncopa compleja 1 · V en el tiempo":2445,"Síncopa compleja 2 · V en el tiempo":2446,"Síncopa compleja 3 · V en el tiempo":2447,"Síncopa compleja 4 · V en el tiempo":2448,"Síncopa compleja 5 · V en el tiempo":2449,"Síncopa compleja 6 · V en el tiempo":2450,"Shuffle doble · seisillos · V en el tiempo":2451,"Funk 9 · 1a · 2& · 3e · 4e · V en el tiempo":2452,"Funk 10 · 1 · 1a · 2& · 3& · 4e · V en el tiempo":2453,"Funk 11 · 1& · 2e · 3 · 3a · 4& · V en el tiempo":2454,"Funk 12 · 1 · 1a · 2& · 3& · 4 · 4a · V en el tiempo":2455,"Funk 13 · 1& · 2 · 3 · 4 · 4a · V en el tiempo":2456,"Funk 14 · 1e · 2 · 2a · 3& · 4& · V en el tiempo":2457,"Funk 15 · 1 · 1a · 2& · 3e · 4 · 4a · V en el tiempo":2458,"Funk 16 · 1& · 2 · 3 · 4 · 4a · V en el tiempo":2459,"Funk swing 1 · 1& · 2& · 3& · 4& · V en el tiempo":2460,"Funk swing 2 · 1 · 2e · 3 · 4e · V en el tiempo":2461,"Funk swing 3 · 1a · 2a · 3a · 4a · V en el tiempo":2462,"Funk swing 4 · 1 · 2 · 3 · 4 · V en el tiempo":2463,"Ostinato apagado 1 · cuerda 2 · V en el tiempo":2464,"Ostinato apagado 2 · cuerda 2 · V en el tiempo":2465,"Ostinato apagado 3 · cuerda 2 · V en el tiempo":2466,"Down-picking en tresillos · cuerda 6 · V en el tiempo":2467,"Down-picking 3-3-2 · V en el tiempo":2468,"Corcheas ⊓ + semicorcheas alternas · V en el tiempo":2469,"Shuffle doble · cuerda 5 · V en el tiempo":2470,"Shuffle con acentos desplazados · V en el tiempo":2471,"Mayor · posición 1 · subida y bajada · alternate":1000,"Mayor · posición 1 · subida y bajada · economy":1001,"Mayor · posición 1 · grupos de 3 · alternate":1002,"Mayor · posición 1 · grupos de 3 · economy":1003,"Mayor · posición 1 · grupos de 4 · alternate":1004,"Mayor · posición 1 · grupos de 4 · economy":1005,"Mayor · posición 1 · terceras · alternate":1006,"Mayor · posición 1 · terceras · economy":1007,"Mayor · posición 1 · bajada y subida · alternate":1008,"Mayor · posición 1 · bajada y subida · economy":1009,"Mayor · posición 1 · solo bajada · alternate":1010,"Mayor · posición 1 · solo bajada · economy":1011,"Mayor · posición 1 · grupos de 3 descendentes · alternate":1012,"Mayor · posición 1 · grupos de 3 descendentes · economy":1013,"Mayor · posición 1 · grupos de 4 descendentes · alternate":1014,"Mayor · posición 1 · grupos de 4 descendentes · economy":1015,"Mayor · posición 1 · terceras descendentes · alternate":1016,"Mayor · posición 2 · subida y bajada · alternate":1017,"Mayor · posición 2 · subida y bajada · economy":1018,"Mayor · posición 2 · grupos de 3 · alternate":1019,"Mayor · posición 2 · grupos de 3 · economy":1020,"Mayor · posición 2 · grupos de 4 · alternate":1021,"Mayor · posición 2 · grupos de 4 · economy":1022,"Mayor · posición 2 · terceras · alternate":1023,"Mayor · posición 2 · terceras · economy":1024,"Mayor · posición 2 · bajada y subida · alternate":1025,"Mayor · posición 2 · bajada y subida · economy":1026,"Mayor · posición 2 · solo bajada · alternate":1027,"Mayor · posición 2 · solo bajada · economy":1028,"Mayor · posición 2 · grupos de 3 descendentes · alternate":1029,"Mayor · posición 2 · grupos de 3 descendentes · economy":1030,"Mayor · posición 2 · grupos de 4 descendentes · alternate":1031,"Mayor · posición 2 · grupos de 4 descendentes · economy":1032,"Mayor · posición 2 · terceras descendentes · alternate":1033,"Mayor · posición 3 · subida y bajada · alternate":1034,"Mayor · posición 3 · subida y bajada · economy":1035,"Mayor · posición 3 · grupos de 3 · alternate":1036,"Mayor · posición 3 · grupos de 3 · economy":1037,"Mayor · posición 3 · grupos de 4 · alternate":1038,"Mayor · posición 3 · grupos de 4 · economy":1039,"Mayor · posición 3 · terceras · alternate":1040,"Mayor · posición 3 · terceras · economy":1041,"Mayor · posición 3 · bajada y subida · alternate":1042,"Mayor · posición 3 · bajada y subida · economy":1043,"Mayor · posición 3 · solo bajada · alternate":1044,"Mayor · posición 3 · solo bajada · economy":1045,"Mayor · posición 3 · grupos de 3 descendentes · alternate":1046,"Mayor · posición 3 · grupos de 3 descendentes · economy":1047,"Mayor · posición 3 · grupos de 4 descendentes · alternate":1048,"Mayor · posición 3 · grupos de 4 descendentes · economy":1049,"Mayor · posición 3 · terceras descendentes · alternate":1050,"Mayor · posición 4 · subida y bajada · alternate":1051,"Mayor · posición 4 · subida y bajada · economy":1052,"Mayor · posición 4 · grupos de 3 · alternate":1053,"Mayor · posición 4 · grupos de 3 · economy":1054,"Mayor · posición 4 · grupos de 4 · alternate":1055,"Mayor · posición 4 · grupos de 4 · economy":1056,"Mayor · posición 4 · terceras · alternate":1057,"Mayor · posición 4 · terceras · economy":1058,"Mayor · posición 4 · bajada y subida · alternate":1059,"Mayor · posición 4 · bajada y subida · economy":1060,"Mayor · posición 4 · solo bajada · alternate":1061,"Mayor · posición 4 · solo bajada · economy":1062,"Mayor · posición 4 · grupos de 3 descendentes · alternate":1063,"Mayor · posición 4 · grupos de 3 descendentes · economy":1064,"Mayor · posición 4 · grupos de 4 descendentes · alternate":1065,"Mayor · posición 4 · grupos de 4 descendentes · economy":1066,"Mayor · posición 4 · terceras descendentes · alternate":1067,"Mayor · posición 5 · subida y bajada · alternate":1068,"Mayor · posición 5 · subida y bajada · economy":1069,"Mayor · posición 5 · grupos de 3 · alternate":1070,"Mayor · posición 5 · grupos de 3 · economy":1071,"Mayor · posición 5 · grupos de 4 · alternate":1072,"Mayor · posición 5 · grupos de 4 · economy":1073,"Mayor · posición 5 · terceras · alternate":1074,"Mayor · posición 5 · terceras · economy":1075,"Mayor · posición 5 · bajada y subida · alternate":1076,"Mayor · posición 5 · bajada y subida · economy":1077,"Mayor · posición 5 · solo bajada · alternate":1078,"Mayor · posición 5 · solo bajada · economy":1079,"Mayor · posición 5 · grupos de 3 descendentes · alternate":1080,"Mayor · posición 5 · grupos de 3 descendentes · economy":1081,"Mayor · posición 5 · grupos de 4 descendentes · alternate":1082,"Mayor · posición 5 · grupos de 4 descendentes · economy":1083,"Mayor · posición 5 · terceras descendentes · alternate":1084,"Mayor · posición 6 · subida y bajada · alternate":1085,"Mayor · posición 6 · subida y bajada · economy":1086,"Mayor · posición 6 · grupos de 3 · alternate":1087,"Mayor · posición 6 · grupos de 3 · economy":1088,"Mayor · posición 6 · grupos de 4 · alternate":1089,"Mayor · posición 6 · grupos de 4 · economy":1090,"Mayor · posición 6 · terceras · alternate":1091,"Mayor · posición 6 · terceras · economy":1092,"Mayor · posición 6 · bajada y subida · alternate":1093,"Mayor · posición 6 · bajada y subida · economy":1094,"Mayor · posición 6 · solo bajada · alternate":1095,"Mayor · posición 6 · solo bajada · economy":1096,"Mayor · posición 6 · grupos de 3 descendentes · alternate":1097,"Mayor · posición 6 · grupos de 3 descendentes · economy":1098,"Mayor · posición 6 · grupos de 4 descendentes · alternate":1099,"Mayor · posición 6 · grupos de 4 descendentes · economy":1100,"Mayor · posición 6 · terceras descendentes · alternate":1101,"Pentatónica · las 5 cajas · subida y bajada · alternate":1102,"Pentatónica · las 5 cajas · grupos de 3 · alternate":1103,"Pentatónica · las 5 cajas · grupos de 3 · economy":1104,"Pentatónica · las 5 cajas · grupos de 4 · alternate":1105,"Pentatónica · las 5 cajas · grupos de 4 · economy":1106,"Pentatónica · las 5 cajas · terceras · alternate":1107,"Pentatónica · las 5 cajas · terceras · economy":1108,"Pentatónica · las 5 cajas · bajada y subida · alternate":1109,"Pentatónica · las 5 cajas · bajada y subida · economy":1110,"Pentatónica · las 5 cajas · solo bajada · alternate":1111,"Pentatónica · las 5 cajas · solo bajada · economy":1112,"Pentatónica · las 5 cajas · grupos de 3 descendentes · alternate":1113,"Pentatónica · las 5 cajas · grupos de 3 descendentes · economy":1114,"Pentatónica · las 5 cajas · grupos de 4 descendentes · alternate":1115,"Pentatónica · las 5 cajas · grupos de 4 descendentes · economy":1116,"Pentatónica · las 5 cajas · terceras descendentes · alternate":1117,"Menor armónica · posición 1 · subida y bajada · alternate":1118,"Menor armónica · posición 1 · subida y bajada · economy":1119,"Menor armónica · posición 1 · grupos de 3 · alternate":1120,"Menor armónica · posición 1 · grupos de 3 · economy":1121,"Menor armónica · posición 1 · bajada y subida · alternate":1122,"Menor armónica · posición 1 · bajada y subida · economy":1123,"Menor armónica · posición 1 · grupos de 3 descendentes · alternate":1124,"Menor armónica · posición 1 · grupos de 3 descendentes · economy":1125,"Menor armónica · posición 2 · subida y bajada · alternate":1126,"Menor armónica · posición 2 · subida y bajada · economy":1127,"Menor armónica · posición 2 · grupos de 3 · alternate":1128,"Menor armónica · posición 2 · grupos de 3 · economy":1129,"Menor armónica · posición 2 · bajada y subida · alternate":1130,"Menor armónica · posición 2 · bajada y subida · economy":1131,"Menor armónica · posición 2 · grupos de 3 descendentes · alternate":1132,"Menor armónica · posición 2 · grupos de 3 descendentes · economy":1133,"Menor armónica · posición 3 · subida y bajada · alternate":1134,"Menor armónica · posición 3 · subida y bajada · economy":1135,"Menor armónica · posición 3 · grupos de 3 · alternate":1136,"Menor armónica · posición 3 · grupos de 3 · economy":1137,"Menor armónica · posición 3 · bajada y subida · alternate":1138,"Menor armónica · posición 3 · bajada y subida · economy":1139,"Menor armónica · posición 3 · grupos de 3 descendentes · alternate":1140,"Menor armónica · posición 3 · grupos de 3 descendentes · economy":1141,"Menor armónica · posición 4 · subida y bajada · alternate":1142,"Menor armónica · posición 4 · subida y bajada · economy":1143,"Menor armónica · posición 4 · grupos de 3 · alternate":1144,"Menor armónica · posición 4 · grupos de 3 · economy":1145,"Menor armónica · posición 4 · bajada y subida · alternate":1146,"Menor armónica · posición 4 · bajada y subida · economy":1147,"Menor armónica · posición 4 · grupos de 3 descendentes · alternate":1148,"Menor armónica · posición 4 · grupos de 3 descendentes · economy":1149,"Menor armónica · posición 5 · subida y bajada · alternate":1150,"Menor armónica · posición 5 · subida y bajada · economy":1151,"Menor armónica · posición 5 · grupos de 3 · alternate":1152,"Menor armónica · posición 5 · grupos de 3 · economy":1153,"Menor armónica · posición 5 · bajada y subida · alternate":1154,"Menor armónica · posición 5 · bajada y subida · economy":1155,"Menor armónica · posición 5 · grupos de 3 descendentes · alternate":1156,"Menor armónica · posición 5 · grupos de 3 descendentes · economy":1157,"Menor armónica · posición 6 · subida y bajada · alternate":1158,"Menor armónica · posición 6 · subida y bajada · economy":1159,"Menor armónica · posición 6 · grupos de 3 · alternate":1160,"Menor armónica · posición 6 · grupos de 3 · economy":1161,"Menor armónica · posición 6 · bajada y subida · alternate":1162,"Menor armónica · posición 6 · bajada y subida · economy":1163,"Menor armónica · posición 6 · grupos de 3 descendentes · alternate":1164,"Menor armónica · posición 6 · grupos de 3 descendentes · economy":1165,"Menor armónica · posición 7 · subida y bajada · alternate":1166,"Menor armónica · posición 7 · subida y bajada · economy":1167,"Menor armónica · posición 7 · grupos de 3 · alternate":1168,"Menor armónica · posición 7 · grupos de 3 · economy":1169,"Menor armónica · posición 7 · bajada y subida · alternate":1170,"Menor armónica · posición 7 · bajada y subida · economy":1171,"Menor armónica · posición 7 · grupos de 3 descendentes · alternate":1172,"Menor armónica · posición 7 · grupos de 3 descendentes · economy":1173,"Menor melódica · posición 1 · subida y bajada · alternate":1174,"Menor melódica · posición 1 · subida y bajada · economy":1175,"Menor melódica · posición 1 · grupos de 3 · alternate":1176,"Menor melódica · posición 1 · grupos de 3 · economy":1177,"Menor melódica · posición 1 · bajada y subida · alternate":1178,"Menor melódica · posición 1 · bajada y subida · economy":1179,"Menor melódica · posición 1 · grupos de 3 descendentes · alternate":1180,"Menor melódica · posición 1 · grupos de 3 descendentes · economy":1181,"Menor melódica · posición 2 · subida y bajada · alternate":1182,"Menor melódica · posición 2 · subida y bajada · economy":1183,"Menor melódica · posición 2 · grupos de 3 · alternate":1184,"Menor melódica · posición 2 · grupos de 3 · economy":1185,"Menor melódica · posición 2 · bajada y subida · alternate":1186,"Menor melódica · posición 2 · bajada y subida · economy":1187,"Menor melódica · posición 2 · grupos de 3 descendentes · alternate":1188,"Menor melódica · posición 2 · grupos de 3 descendentes · economy":1189,"Menor melódica · posición 3 · subida y bajada · alternate":1190,"Menor melódica · posición 3 · subida y bajada · economy":1191,"Menor melódica · posición 3 · grupos de 3 · alternate":1192,"Menor melódica · posición 3 · grupos de 3 · economy":1193,"Menor melódica · posición 3 · bajada y subida · alternate":1194,"Menor melódica · posición 3 · grupos de 3 descendentes · alternate":1195,"Menor melódica · posición 4 · subida y bajada · alternate":1196,"Menor melódica · posición 4 · subida y bajada · economy":1197,"Menor melódica · posición 4 · grupos de 3 · alternate":1198,"Menor melódica · posición 4 · grupos de 3 · economy":1199,"Menor melódica · posición 4 · bajada y subida · alternate":1200,"Menor melódica · posición 4 · bajada y subida · economy":1201,"Menor melódica · posición 4 · grupos de 3 descendentes · alternate":1202,"Menor melódica · posición 4 · grupos de 3 descendentes · economy":1203,"Menor melódica · posición 5 · subida y bajada · alternate":1204,"Menor melódica · posición 5 · subida y bajada · economy":1205,"Menor melódica · posición 5 · grupos de 3 · alternate":1206,"Menor melódica · posición 5 · grupos de 3 · economy":1207,"Menor melódica · posición 5 · bajada y subida · alternate":1208,"Menor melódica · posición 5 · bajada y subida · economy":1209,"Menor melódica · posición 5 · grupos de 3 descendentes · alternate":1210,"Menor melódica · posición 5 · grupos de 3 descendentes · economy":1211,"Menor melódica · posición 6 · subida y bajada · alternate":1212,"Menor melódica · posición 6 · subida y bajada · economy":1213,"Menor melódica · posición 6 · grupos de 3 · alternate":1214,"Menor melódica · posición 6 · grupos de 3 · economy":1215,"Menor melódica · posición 6 · bajada y subida · alternate":1216,"Menor melódica · posición 6 · bajada y subida · economy":1217,"Menor melódica · posición 6 · grupos de 3 descendentes · alternate":1218,"Menor melódica · posición 6 · grupos de 3 descendentes · economy":1219,"Menor melódica · posición 7 · subida y bajada · alternate":1220,"Menor melódica · posición 7 · subida y bajada · economy":1221,"Menor melódica · posición 7 · grupos de 3 · alternate":1222,"Menor melódica · posición 7 · grupos de 3 · economy":1223,"Menor melódica · posición 7 · bajada y subida · alternate":1224,"Menor melódica · posición 7 · bajada y subida · economy":1225,"Menor melódica · posición 7 · grupos de 3 descendentes · alternate":1226,"Menor melódica · posición 7 · grupos de 3 descendentes · economy":1227,"Escala 3 nps · subida y bajada · alternate":1228,"Escala 3 nps · subida y bajada · economy":1229,"Escala 3 nps · grupos de 3 · alternate":1230,"Escala 3 nps · grupos de 3 · economy":1231,"Escala 3 nps · grupos de 4 · alternate":1232,"Escala 3 nps · grupos de 4 · economy":1233,"Escala 3 nps · terceras · alternate":1234,"Escala 3 nps · terceras · economy":1235,"Escala 3 nps · bajada y subida · alternate":1236,"Escala 3 nps · bajada y subida · economy":1237,"Escala 3 nps · solo bajada · alternate":1238,"Escala 3 nps · solo bajada · economy":1239,"Escala 3 nps · grupos de 3 descendentes · alternate":1240,"Escala 3 nps · grupos de 3 descendentes · economy":1241,"Escala 3 nps · grupos de 4 descendentes · alternate":1242,"Escala 3 nps · grupos de 4 descendentes · economy":1243,"Escala 3 nps · terceras descendentes · alternate":1244,"Tríada mayor · forma 1 · subida y bajada · economy":1245,"Tríada mayor · forma 1 · subida y bajada · alternate":1246,"Tríada mayor · forma 1 · bajada y subida · economy":1247,"Tríada mayor · forma 1 · bajada y subida · alternate":1248,"Tríada mayor · forma 1 · solo bajada · economy":1249,"Tríada mayor · forma 1 · solo bajada · alternate":1250,"Tríada mayor · forma 2 · subida y bajada · economy":1251,"Tríada mayor · forma 2 · subida y bajada · alternate":1252,"Tríada mayor · forma 2 · bajada y subida · economy":1253,"Tríada mayor · forma 2 · bajada y subida · alternate":1254,"Tríada mayor · forma 2 · solo bajada · economy":1255,"Tríada mayor · forma 2 · solo bajada · alternate":1256,"Tríada mayor · forma 3 · subida y bajada · economy":1257,"Tríada mayor · forma 3 · subida y bajada · alternate":1258,"Tríada mayor · forma 3 · bajada y subida · economy":1259,"Tríada mayor · forma 3 · bajada y subida · alternate":1260,"Tríada mayor · forma 3 · solo bajada · economy":1261,"Tríada mayor · forma 3 · solo bajada · alternate":1262,"Tríada mayor · forma 4 · subida y bajada · economy":1263,"Tríada mayor · forma 4 · subida y bajada · alternate":1264,"Tríada mayor · forma 4 · bajada y subida · economy":1265,"Tríada mayor · forma 4 · bajada y subida · alternate":1266,"Tríada mayor · forma 4 · solo bajada · economy":1267,"Tríada mayor · forma 4 · solo bajada · alternate":1268,"Tríada mayor · forma 5 · subida y bajada · economy":1269,"Tríada mayor · forma 5 · subida y bajada · alternate":1270,"Tríada mayor · forma 5 · bajada y subida · economy":1271,"Tríada mayor · forma 5 · bajada y subida · alternate":1272,"Tríada mayor · forma 5 · solo bajada · economy":1273,"Tríada mayor · forma 5 · solo bajada · alternate":1274,"Tríada mayor · forma 6 · subida y bajada · economy":1275,"Tríada mayor · forma 6 · subida y bajada · alternate":1276,"Tríada mayor · forma 6 · bajada y subida · economy":1277,"Tríada mayor · forma 6 · bajada y subida · alternate":1278,"Tríada mayor · forma 6 · solo bajada · economy":1279,"Tríada mayor · forma 6 · solo bajada · alternate":1280,"Tríada menor · forma 1 · subida y bajada · economy":1281,"Tríada menor · forma 1 · subida y bajada · alternate":1282,"Tríada menor · forma 1 · bajada y subida · economy":1283,"Tríada menor · forma 1 · bajada y subida · alternate":1284,"Tríada menor · forma 1 · solo bajada · economy":1285,"Tríada menor · forma 1 · solo bajada · alternate":1286,"Tríada menor · forma 2 · subida y bajada · economy":1287,"Tríada menor · forma 2 · subida y bajada · alternate":1288,"Tríada menor · forma 2 · bajada y subida · economy":1289,"Tríada menor · forma 2 · bajada y subida · alternate":1290,"Tríada menor · forma 2 · solo bajada · economy":1291,"Tríada menor · forma 2 · solo bajada · alternate":1292,"Tríada menor · forma 3 · subida y bajada · economy":1293,"Tríada menor · forma 3 · subida y bajada · alternate":1294,"Tríada menor · forma 3 · bajada y subida · economy":1295,"Tríada menor · forma 3 · bajada y subida · alternate":1296,"Tríada menor · forma 3 · solo bajada · economy":1297,"Tríada menor · forma 3 · solo bajada · alternate":1298,"Tríada menor · forma 4 · subida y bajada · economy":1299,"Tríada menor · forma 4 · subida y bajada · alternate":1300,"Tríada menor · forma 4 · bajada y subida · economy":1301,"Tríada menor · forma 4 · bajada y subida · alternate":1302,"Tríada menor · forma 4 · solo bajada · economy":1303,"Tríada menor · forma 4 · solo bajada · alternate":1304,"Tríada menor · forma 5 · subida y bajada · economy":1305,"Tríada menor · forma 5 · subida y bajada · alternate":1306,"Tríada menor · forma 5 · bajada y subida · economy":1307,"Tríada menor · forma 5 · bajada y subida · alternate":1308,"Tríada menor · forma 5 · solo bajada · economy":1309,"Tríada menor · forma 5 · solo bajada · alternate":1310,"Tríada menor · forma 6 · subida y bajada · economy":1311,"Tríada menor · forma 6 · subida y bajada · alternate":1312,"Tríada menor · forma 6 · bajada y subida · economy":1313,"Tríada menor · forma 6 · bajada y subida · alternate":1314,"Tríada menor · forma 6 · solo bajada · economy":1315,"Tríada menor · forma 6 · solo bajada · alternate":1316,"Tríada disminuida · forma 1 · subida y bajada · economy":1317,"Tríada disminuida · forma 1 · subida y bajada · alternate":1318,"Tríada disminuida · forma 1 · bajada y subida · economy":1319,"Tríada disminuida · forma 1 · bajada y subida · alternate":1320,"Tríada disminuida · forma 1 · solo bajada · economy":1321,"Tríada disminuida · forma 1 · solo bajada · alternate":1322,"Tríada disminuida · forma 2 · subida y bajada · economy":1323,"Tríada disminuida · forma 2 · subida y bajada · alternate":1324,"Tríada disminuida · forma 2 · bajada y subida · economy":1325,"Tríada disminuida · forma 2 · bajada y subida · alternate":1326,"Tríada disminuida · forma 2 · solo bajada · economy":1327,"Tríada disminuida · forma 2 · solo bajada · alternate":1328,"Tríada disminuida · forma 3 · subida y bajada · economy":1329,"Tríada disminuida · forma 3 · subida y bajada · alternate":1330,"Tríada disminuida · forma 3 · bajada y subida · economy":1331,"Tríada disminuida · forma 3 · bajada y subida · alternate":1332,"Tríada disminuida · forma 3 · solo bajada · economy":1333,"Tríada disminuida · forma 3 · solo bajada · alternate":1334,"Tríada disminuida · forma 4 · subida y bajada · economy":1335,"Tríada disminuida · forma 4 · subida y bajada · alternate":1336,"Tríada disminuida · forma 4 · bajada y subida · economy":1337,"Tríada disminuida · forma 4 · bajada y subida · alternate":1338,"Tríada disminuida · forma 4 · solo bajada · economy":1339,"Tríada disminuida · forma 4 · solo bajada · alternate":1340,"Tríada disminuida · forma 5 · subida y bajada · economy":1341,"Tríada disminuida · forma 5 · subida y bajada · alternate":1342,"Tríada disminuida · forma 5 · bajada y subida · economy":1343,"Tríada disminuida · forma 5 · bajada y subida · alternate":1344,"Tríada disminuida · forma 5 · solo bajada · economy":1345,"Tríada disminuida · forma 5 · solo bajada · alternate":1346,"Tríada disminuida · forma 6 · subida y bajada · economy":1347,"Tríada disminuida · forma 6 · subida y bajada · alternate":1348,"Tríada disminuida · forma 6 · bajada y subida · economy":1349,"Tríada disminuida · forma 6 · bajada y subida · alternate":1350,"Tríada disminuida · forma 6 · solo bajada · economy":1351,"Tríada disminuida · forma 6 · solo bajada · alternate":1352,"Tríada disminuida · forma 7 · subida y bajada · economy":1353,"Tríada disminuida · forma 7 · subida y bajada · alternate":1354,"Tríada disminuida · forma 7 · bajada y subida · economy":1355,"Tríada disminuida · forma 7 · bajada y subida · alternate":1356,"Tríada disminuida · forma 7 · solo bajada · economy":1357,"Tríada disminuida · forma 7 · solo bajada · alternate":1358,"Tríada disminuida · forma 8 · subida y bajada · economy":1359,"Tríada disminuida · forma 8 · subida y bajada · alternate":1360,"Tríada disminuida · forma 8 · bajada y subida · economy":1361,"Tríada disminuida · forma 8 · bajada y subida · alternate":1362,"Tríada disminuida · forma 8 · solo bajada · economy":1363,"Tríada disminuida · forma 8 · solo bajada · alternate":1364,"Tríada disminuida · forma 9 · subida y bajada · economy":1365,"Tríada disminuida · forma 9 · subida y bajada · alternate":1366,"Tríada disminuida · forma 9 · bajada y subida · economy":1367,"Tríada disminuida · forma 9 · bajada y subida · alternate":1368,"Tríada disminuida · forma 9 · solo bajada · economy":1369,"Tríada disminuida · forma 9 · solo bajada · alternate":1370,"Maj7 · forma 1 · subida y bajada · economy":1371,"Maj7 · forma 1 · subida y bajada · alternate":1372,"Maj7 · forma 1 · bajada y subida · economy":1373,"Maj7 · forma 1 · bajada y subida · alternate":1374,"Maj7 · forma 1 · solo bajada · economy":1375,"Maj7 · forma 1 · solo bajada · alternate":1376,"Maj7 · forma 2 · subida y bajada · economy":1377,"Maj7 · forma 2 · subida y bajada · alternate":1378,"Maj7 · forma 2 · bajada y subida · economy":1379,"Maj7 · forma 2 · bajada y subida · alternate":1380,"Maj7 · forma 2 · solo bajada · economy":1381,"Maj7 · forma 2 · solo bajada · alternate":1382,"Maj7 · forma 3 · subida y bajada · economy":1383,"Maj7 · forma 3 · subida y bajada · alternate":1384,"Maj7 · forma 3 · bajada y subida · economy":1385,"Maj7 · forma 3 · bajada y subida · alternate":1386,"Maj7 · forma 3 · solo bajada · economy":1387,"Maj7 · forma 3 · solo bajada · alternate":1388,"Maj7 · forma 4 · subida y bajada · economy":1389,"Maj7 · forma 4 · subida y bajada · alternate":1390,"Maj7 · forma 4 · bajada y subida · economy":1391,"Maj7 · forma 4 · bajada y subida · alternate":1392,"Maj7 · forma 4 · solo bajada · economy":1393,"Maj7 · forma 4 · solo bajada · alternate":1394,"Maj7 · forma 5 · subida y bajada · economy":1395,"Maj7 · forma 5 · subida y bajada · alternate":1396,"Maj7 · forma 5 · bajada y subida · economy":1397,"Maj7 · forma 5 · bajada y subida · alternate":1398,"Maj7 · forma 5 · solo bajada · economy":1399,"Maj7 · forma 5 · solo bajada · alternate":1400,"Maj7 · forma 6 · subida y bajada · economy":1401,"Maj7 · forma 6 · subida y bajada · alternate":1402,"Maj7 · forma 6 · bajada y subida · economy":1403,"Maj7 · forma 6 · bajada y subida · alternate":1404,"Maj7 · forma 6 · solo bajada · economy":1405,"Maj7 · forma 6 · solo bajada · alternate":1406,"Maj7 · forma 7 · subida y bajada · economy":1407,"Maj7 · forma 7 · subida y bajada · alternate":1408,"Maj7 · forma 7 · bajada y subida · economy":1409,"Maj7 · forma 7 · bajada y subida · alternate":1410,"Maj7 · forma 7 · solo bajada · economy":1411,"Maj7 · forma 7 · solo bajada · alternate":1412,"Maj7 · forma 8 · subida y bajada · economy":1413,"Maj7 · forma 8 · subida y bajada · alternate":1414,"Maj7 · forma 8 · bajada y subida · economy":1415,"Maj7 · forma 8 · bajada y subida · alternate":1416,"Maj7 · forma 8 · solo bajada · economy":1417,"Maj7 · forma 8 · solo bajada · alternate":1418,"m7 · forma 1 · subida y bajada · economy":1419,"m7 · forma 1 · subida y bajada · alternate":1420,"m7 · forma 1 · bajada y subida · economy":1421,"m7 · forma 1 · bajada y subida · alternate":1422,"m7 · forma 1 · solo bajada · economy":1423,"m7 · forma 1 · solo bajada · alternate":1424,"m7 · forma 2 · subida y bajada · economy":1425,"m7 · forma 2 · subida y bajada · alternate":1426,"m7 · forma 2 · bajada y subida · economy":1427,"m7 · forma 2 · bajada y subida · alternate":1428,"m7 · forma 2 · solo bajada · economy":1429,"m7 · forma 2 · solo bajada · alternate":1430,"m7 · forma 3 · subida y bajada · economy":1431,"m7 · forma 3 · subida y bajada · alternate":1432,"m7 · forma 3 · bajada y subida · economy":1433,"m7 · forma 3 · bajada y subida · alternate":1434,"m7 · forma 3 · solo bajada · economy":1435,"m7 · forma 3 · solo bajada · alternate":1436,"m7 · forma 4 · subida y bajada · economy":1437,"m7 · forma 4 · subida y bajada · alternate":1438,"m7 · forma 4 · bajada y subida · economy":1439,"m7 · forma 4 · bajada y subida · alternate":1440,"m7 · forma 4 · solo bajada · economy":1441,"m7 · forma 4 · solo bajada · alternate":1442,"m7 · forma 5 · subida y bajada · economy":1443,"m7 · forma 5 · subida y bajada · alternate":1444,"m7 · forma 5 · bajada y subida · economy":1445,"m7 · forma 5 · bajada y subida · alternate":1446,"m7 · forma 5 · solo bajada · economy":1447,"m7 · forma 5 · solo bajada · alternate":1448,"m7 · forma 6 · subida y bajada · economy":1449,"m7 · forma 6 · subida y bajada · alternate":1450,"m7 · forma 6 · bajada y subida · economy":1451,"m7 · forma 6 · bajada y subida · alternate":1452,"m7 · forma 6 · solo bajada · economy":1453,"m7 · forma 6 · solo bajada · alternate":1454,"m7 · forma 7 · subida y bajada · economy":1455,"m7 · forma 7 · subida y bajada · alternate":1456,"m7 · forma 7 · bajada y subida · economy":1457,"m7 · forma 7 · bajada y subida · alternate":1458,"m7 · forma 7 · solo bajada · economy":1459,"m7 · forma 7 · solo bajada · alternate":1460,"7 · forma 1 · subida y bajada · economy":1461,"7 · forma 1 · subida y bajada · alternate":1462,"7 · forma 1 · bajada y subida · economy":1463,"7 · forma 1 · bajada y subida · alternate":1464,"7 · forma 1 · solo bajada · economy":1465,"7 · forma 1 · solo bajada · alternate":1466,"7 · forma 2 · subida y bajada · economy":1467,"7 · forma 2 · subida y bajada · alternate":1468,"7 · forma 2 · bajada y subida · economy":1469,"7 · forma 2 · bajada y subida · alternate":1470,"7 · forma 2 · solo bajada · economy":1471,"7 · forma 2 · solo bajada · alternate":1472,"7 · forma 3 · subida y bajada · economy":1473,"7 · forma 3 · subida y bajada · alternate":1474,"7 · forma 3 · bajada y subida · economy":1475,"7 · forma 3 · bajada y subida · alternate":1476,"7 · forma 3 · solo bajada · economy":1477,"7 · forma 3 · solo bajada · alternate":1478,"7 · forma 4 · subida y bajada · economy":1479,"7 · forma 4 · subida y bajada · alternate":1480,"7 · forma 4 · bajada y subida · economy":1481,"7 · forma 4 · bajada y subida · alternate":1482,"7 · forma 4 · solo bajada · economy":1483,"7 · forma 4 · solo bajada · alternate":1484,"7 · forma 5 · subida y bajada · economy":1485,"7 · forma 5 · subida y bajada · alternate":1486,"7 · forma 5 · bajada y subida · economy":1487,"7 · forma 5 · bajada y subida · alternate":1488,"7 · forma 5 · solo bajada · economy":1489,"7 · forma 5 · solo bajada · alternate":1490,"7 · forma 6 · subida y bajada · economy":1491,"7 · forma 6 · subida y bajada · alternate":1492,"7 · forma 6 · bajada y subida · economy":1493,"7 · forma 6 · bajada y subida · alternate":1494,"7 · forma 6 · solo bajada · economy":1495,"7 · forma 6 · solo bajada · alternate":1496,"7 · forma 7 · subida y bajada · economy":1497,"7 · forma 7 · subida y bajada · alternate":1498,"7 · forma 7 · bajada y subida · economy":1499,"7 · forma 7 · bajada y subida · alternate":1500,"7 · forma 7 · solo bajada · economy":1501,"7 · forma 7 · solo bajada · alternate":1502,"m7♭5 · forma 1 · subida y bajada · economy":1503,"m7♭5 · forma 1 · subida y bajada · alternate":1504,"m7♭5 · forma 1 · bajada y subida · economy":1505,"m7♭5 · forma 1 · bajada y subida · alternate":1506,"m7♭5 · forma 1 · solo bajada · economy":1507,"m7♭5 · forma 1 · solo bajada · alternate":1508,"m7♭5 · forma 2 · subida y bajada · economy":1509,"m7♭5 · forma 2 · subida y bajada · alternate":1510,"m7♭5 · forma 2 · bajada y subida · economy":1511,"m7♭5 · forma 2 · bajada y subida · alternate":1512,"m7♭5 · forma 2 · solo bajada · economy":1513,"m7♭5 · forma 2 · solo bajada · alternate":1514,"m7♭5 · forma 3 · subida y bajada · economy":1515,"m7♭5 · forma 3 · subida y bajada · alternate":1516,"m7♭5 · forma 3 · bajada y subida · economy":1517,"m7♭5 · forma 3 · bajada y subida · alternate":1518,"m7♭5 · forma 3 · solo bajada · economy":1519,"m7♭5 · forma 3 · solo bajada · alternate":1520,"m7♭5 · forma 4 · subida y bajada · economy":1521,"m7♭5 · forma 4 · subida y bajada · alternate":1522,"m7♭5 · forma 4 · bajada y subida · economy":1523,"m7♭5 · forma 4 · bajada y subida · alternate":1524,"m7♭5 · forma 4 · solo bajada · economy":1525,"m7♭5 · forma 4 · solo bajada · alternate":1526,"m7♭5 · forma 5 · subida y bajada · economy":1527,"m7♭5 · forma 5 · subida y bajada · alternate":1528,"m7♭5 · forma 5 · bajada y subida · economy":1529,"m7♭5 · forma 5 · bajada y subida · alternate":1530,"m7♭5 · forma 5 · solo bajada · economy":1531,"m7♭5 · forma 5 · solo bajada · alternate":1532,"m7♭5 · forma 6 · subida y bajada · economy":1533,"m7♭5 · forma 6 · subida y bajada · alternate":1534,"m7♭5 · forma 6 · bajada y subida · economy":1535,"m7♭5 · forma 6 · bajada y subida · alternate":1536,"m7♭5 · forma 6 · solo bajada · economy":1537,"m7♭5 · forma 6 · solo bajada · alternate":1538,"m7♭5 · forma 7 · subida y bajada · economy":1539,"m7♭5 · forma 7 · subida y bajada · alternate":1540,"m7♭5 · forma 7 · bajada y subida · economy":1541,"m7♭5 · forma 7 · bajada y subida · alternate":1542,"m7♭5 · forma 7 · solo bajada · economy":1543,"m7♭5 · forma 7 · solo bajada · alternate":1544,"3 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · alternate":1545,"3 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · economy":1546,"3 nps en 6-5 + salto + 3 nps en 3-2 · bajada y subida · alternate":1547,"3 nps en 6-5 + salto + 2 nps en 2-1 · subida y bajada · alternate":1548,"3 nps en 6-5 + salto + 2 nps en 2-1 · subida y bajada · economy":1549,"3 nps en 6-5 + salto + 2 nps en 2-1 · bajada y subida · alternate":1550,"3 nps en 6-5 + salto + 2 nps en 2-1 · bajada y subida · economy":1551,"3 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · alternate":1552,"3 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · economy":1553,"3 nps en 6-5 + salto + arpegio 3-2-1 · bajada y subida · alternate":1554,"3 nps en 6-5 + salto + arpegio 3-2-1 · bajada y subida · economy":1555,"3 nps en 6-5 + salto + 3 nps en 2-1 · subida y bajada · alternate":1556,"3 nps en 6-5 + salto + 3 nps en 2-1 · subida y bajada · economy":1557,"3 nps en 6-5 + salto + 3 nps en 2-1 · bajada y subida · alternate":1558,"2 nps en 6-5-4 + salto + 2 nps en 2-1 · subida y bajada · alternate":1559,"2 nps en 6-5-4 + salto + 2 nps en 2-1 · bajada y subida · alternate":1560,"2 nps en 6-5-4 + salto + 2 nps en 2-1 · bajada y subida · economy":1561,"2 nps en 6-5-4 + salto + 3 nps en 2-1 · subida y bajada · alternate":1562,"2 nps en 6-5-4 + salto + 3 nps en 2-1 · subida y bajada · economy":1563,"2 nps en 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · alternate":1564,"2 nps en 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · economy":1565,"arpegio 6-5-4 + salto + 2 nps en 2-1 · subida y bajada · alternate":1566,"arpegio 6-5-4 + salto + 2 nps en 2-1 · subida y bajada · economy":1567,"arpegio 6-5-4 + salto + 2 nps en 2-1 · bajada y subida · alternate":1568,"arpegio 6-5-4 + salto + 2 nps en 2-1 · bajada y subida · economy":1569,"arpegio 6-5-4 + salto + 3 nps en 2-1 · subida y bajada · alternate":1570,"arpegio 6-5-4 + salto + 3 nps en 2-1 · subida y bajada · economy":1571,"arpegio 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · alternate":1572,"arpegio 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · economy":1573,"4 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · alternate":1574,"4 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · economy":1575,"4 nps en 6-5 + salto + 3 nps en 3-2 · bajada y subida · alternate":1576,"4 nps en 6-5 + salto + 3 nps en 3-2 · bajada y subida · economy":1577,"4 nps en 6-5 + salto + 2 nps en 2-1 · subida y bajada · alternate":1578,"4 nps en 6-5 + salto + 2 nps en 2-1 · bajada y subida · alternate":1579,"4 nps en 6-5 + salto + 2 nps en 2-1 · bajada y subida · economy":1580,"4 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · alternate":1581,"4 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · economy":1582,"4 nps en 6-5 + salto + arpegio 3-2-1 · bajada y subida · alternate":1583,"4 nps en 6-5 + salto + arpegio 3-2-1 · bajada y subida · economy":1584,"4 nps en 6-5 + salto + 3 nps en 2-1 · subida y bajada · alternate":1585,"4 nps en 6-5 + salto + 3 nps en 2-1 · subida y bajada · economy":1586,"4 nps en 6-5 + salto + 3 nps en 2-1 · bajada y subida · alternate":1587,"4 nps en 6-5 + salto + 3 nps en 2-1 · bajada y subida · economy":1588,"3 nps 6-5-4 + arpegio 3-2-1 · subida y bajada · alternate":1589,"3 nps 6-5-4 + arpegio 3-2-1 · subida y bajada · economy":1590,"3 nps 6-5-4 + arpegio 3-2-1 · bajada y subida · alternate":1591,"3 nps 6-5-4 + arpegio 3-2-1 · bajada y subida · economy":1592,"arpegio 5-4-3 + 3 nps 2-1 · subida y bajada · alternate":1593,"arpegio 5-4-3 + 3 nps 2-1 · subida y bajada · economy":1594,"arpegio 5-4-3 + 3 nps 2-1 · bajada y subida · alternate":1595,"arpegio 5-4-3 + 3 nps 2-1 · bajada y subida · economy":1596,"arpegio de 6 cuerdas + 3 notas en la 1 · subida y bajada · alternate":1597,"arpegio de 6 cuerdas + 3 notas en la 1 · subida y bajada · economy":1598,"arpegio de 6 cuerdas + 3 notas en la 1 · bajada y subida · alternate":1599,"arpegio de 6 cuerdas + 3 notas en la 1 · bajada y subida · economy":1600,"3 nps 4-3 + salto + 3 notas en la 1 · subida y bajada · alternate":1601,"3 nps 4-3 + salto + 3 notas en la 1 · subida y bajada · economy":1602,"3 nps 4-3 + salto + 3 notas en la 1 · bajada y subida · alternate":1603,"3 nps 4-3 + salto + 3 notas en la 1 · bajada y subida · economy":1604,"pentatónica 6-5-4 + arpegio 3-2-1 · subida y bajada · alternate":1605,"pentatónica 6-5-4 + arpegio 3-2-1 · subida y bajada · economy":1606,"pentatónica 6-5-4 + arpegio 3-2-1 · bajada y subida · alternate":1607,"pentatónica 6-5-4 + arpegio 3-2-1 · bajada y subida · economy":1608,"arpegio 6-5-4 + 2 nps 3-2-1 · subida y bajada · alternate":1609,"arpegio 6-5-4 + 2 nps 3-2-1 · subida y bajada · economy":1610,"arpegio 6-5-4 + 2 nps 3-2-1 · bajada y subida · alternate":1611,"arpegio 6-5-4 + 2 nps 3-2-1 · bajada y subida · economy":1612};
const OLD2NEW = {};
(function(){
  const used = new Set(Object.values(NUM));
  let nextShared = Math.max(999, ...[...used].filter(n => n < 2000)) + 1, nextOwn = Math.max(1999, ...[...used].filter(n => n >= 2000)) + 1;
  EX.forEach(e => {
    let n = e.num0 ?? NUM[e.name];
    if(n === undefined){ n = e.b === "map" ? nextShared++ : nextOwn++; console.warn("Ejercicio sin número fijo:", e.name, n); }
    e.num = n; e.code = "D-" + n; e.shared = n < 2000 || (n >= 4000 && n < 8000);
    OLD2NEW[e.id] = e.code; e.id = e.code;
  });
})();


return {EX, BRANCHES, PLANS, exByName, SUBN, ROMAN, POS};
})();
const SIN = (function(){
/* ============ Datos: ramas (Sinistra · mano izquierda) ============ */
const BRANCHES = {
  ind:{n:"Independencia", c:"var(--frost)"},
  leg:{n:"Legato", c:"var(--teal)"},
  pos:{n:"Extensiones y posición", c:"var(--purple)"},
  bnd:{n:"Bends y vibrato", c:"var(--orange)"},
  aco:{n:"Acordes y cejilla", c:"var(--green)"},
  apa:{n:"Apagado", c:"var(--red)"},
  map:{n:"Escalas y arpegios", c:"var(--yellow)"},
  enc:{n:"Enclosures", c:"var(--red)"},
  voi:{n:"Voicings", c:"var(--acc-s)"}
};
const SUBN = {1:"negras",2:"corcheas",3:"tresillos",4:"semicorcheas",5:"quintillos",6:"seisillos",7:"septillos",8:"fusas"};
const ROMAN = ["","I","II","III","IV","V"];
const clampB = v => Math.max(40, Math.min(300, Math.round(v)));
const range = (target, f=0.6) => [clampB(Math.round(target*f/2)*2), clampB(target)];
const byNps = (sub, nps) => range(nps*60/sub);
const fill = (n, v) => Array(n).fill(v);
const POS = ["1","e","&","a"];

/* Notación: N(cuerda, traste, dedo, técnica). Dedo 0 = al aire.
   Técnicas: h hammer-on · p pull-off · s slide · j cambio de posición · b1..b4 bend (½, 1, 1½, 2 tonos)
   pb pre-bend · r release · v vibrato · st pisar y cortar · x apagado · "" nota pisada */
const N = (s, f, d, t="") => ({s, f, d, t});
const HOLD = {hold:true};
const PULSE = (s, f) => ({pulse:true, s, f});
const CHORD = (label, notes, t="") => ({label, notes: notes.map(n => Object.assign({}, n, t ? {t} : {}))});

const EX = [];
let uid = 0;
function add(b, cat, name, sub, steps, o={}){
  const ex = {id: b + "-" + (++uid), b, cat, name, sub, lvl: Math.max(1, Math.min(b === "enc" || b === "voi" ? 5 : 4, o.lvl || 1)), tip: o.tip || "", tags: o.tags || [], dname: o.dname,
    bpm: o.bpm || byNps(sub, o.nps || 8)};
  ex.parsed = steps.map(st => st == null ? {rest:true} : st.hold ? {hold:true} : st.pulse ? st : st.notes ? st : {notes:[st]});
  ex.steps = ex.parsed;
  ex.beats = o.beats || [sub];
  ex.mixed = ex.beats.some(b => b !== ex.beats[0]);
  ex.info = []; let bi = 0;
  while(ex.info.length < ex.steps.length){ const sb = ex.beats[bi % ex.beats.length]; for(let k=0;k<sb;k++) ex.info.push({b:bi, k, sub:sb}); bi++; }
  ex.nBeats = bi;
  ex.subLabel = ex.mixed ? "modulación " + ex.beats.join("·") : SUBN[sub];
  if(ex.info.length !== ex.steps.length) console.warn("compás incompleto", name);
  EX.push(ex);
}
/* Técnica ligada: hammer-on al subir o al llegar a cuerda nueva (desde cero), pull-off al bajar en la misma cuerda */
function legato(notes){
  return notes.map((n,i) => { const pr = notes[i-1]; let t = "h";
    if(pr && pr.s === n.s && n.f < pr.f) t = "p";
    return Object.assign({}, n, {t}); });
}
const perms = a => a.length <= 1 ? [a] : a.flatMap((x,i) => perms(a.slice(0,i).concat(a.slice(i+1))).map(p => [x].concat(p)));
const inversions = p => { let c = 0; for(let i=0;i<p.length;i++) for(let j=i+1;j<p.length;j++) if(p[i] > p[j]) c++; return c; };

/* ---------- INDEPENDENCIA ---------- */
const P0 = 5;
const TIP_NOWHERE = "Solo mano izquierda: cada nota que inicia cuerda se toca con hammer-on from nowhere (el dedo cae desde poca altura con la presión justa). Los dedos que no tocan se quedan cerca del mástil.";
perms([1,2,3,4]).forEach(p => {
  const lv = {0:1,6:1,1:2,5:2,2:3,4:3,3:4}[inversions(p)];
  const up = [6,5,4,3,2,1].flatMap(s => p.map(d => N(s, P0+d-1, d)));
  const dn = [1,2,3,4,5,6].flatMap(s => p.map(d => N(s, P0+d-1, d)));
  add("ind","Permutaciones", `Permutación ${p.join("-")} · cuerdas 6→1`, 4, legato(up), {nps:7, lvl:lv, tip:"Un dedo por traste (5 a 8). " + TIP_NOWHERE});
  add("ind","Permutaciones", `Permutación ${p.join("-")} · cuerdas 1→6`, 4, legato(dn), {nps:7, lvl:lv, tip:"Bajando de cuerda: la mano no se desplaza, solo los dedos. " + TIP_NOWHERE});
});
const SPIDERS = [
  ["Araña 1-3 / 2-4", [[0,1],[1,2],[0,3],[1,4]]],
  ["Araña 1-2 / 3-4 cruzada", [[0,1],[1,3],[0,2],[1,4]]],
  ["Araña 1-4 / 2-3", [[0,1],[1,4],[0,2],[1,3]]],
  ["Araña inversa 2-4 / 1-3", [[1,1],[0,2],[1,3],[0,4]]]
];
SPIDERS.forEach(([n, pat]) => [9,5,1].forEach(pos => {
  const pairs = [6,5,4,3,2], out = [];
  pairs.forEach(s => pat.forEach(([o,d]) => out.push(N(s - o, pos+d-1, d, "h"))));
  pairs.slice().reverse().forEach(s => pat.slice().reverse().forEach(([o,d]) => out.push(N(s - o, pos+d-1, d, "h"))));
  add("ind","Arañas", `${n} · posición ${pos}`, 4, out, {nps:6, lvl: pos === 9 ? 2 : pos === 5 ? 3 : 4,
    tip:"Cada dedo cambia de cuerda en cada nota. Deja apoyado cada dedo hasta que vuelva a necesitarse: ninguna nota anterior debe dejar de sonar antes de tiempo." + (pos === 1 ? " Posición 1: máxima apertura de mano." : "")});
}));
[1,5].forEach(pos => {
  const up = [6,5,4,3,2,1].flatMap(s => [1,2,3,4].map(d => N(s, pos+d-1, d)));
  const dn = [1,2,3,4,5,6].flatMap(s => [4,3,2,1].map(d => N(s, pos+d, d)));
  add("ind","Cromáticos", `Cromático con desplazamiento · posición ${pos}`, 4, legato(up.concat(dn)), {nps:7, lvl: pos === 1 ? 3 : 2,
    tip:"Sube 1-2-3-4 por las seis cuerdas, desplaza la mano un traste y baja 4-3-2-1. El cambio de posición se hace sin perder el tiempo."});
});
[3,6].forEach(s => {
  const out = []; for(let pos=1; pos<=12; pos++) [1,2,3,4].forEach(d => out.push(N(s, pos+d-1, d)));
  add("ind","Cromáticos", `Cromático en una cuerda · cuerda ${s} · trastes 1→15`, 4, legato(out), {nps:7, lvl:2,
    tip:"El dedo 1 avanza un traste en cada grupo. La mano se desplaza entera; los dedos mantienen la forma de un dedo por traste."});
});
const ANCHORS = [[1,[1,2,1,3,1,4,1,3]],[2,[2,3,2,4,2,1,2,4]],[3,[3,4,3,2,3,1,3,2]],[4,[4,3,4,2,4,1,4,2]]];
/* v2.3 · solo puede quedarse pisado el dedo más grave (un dedo pisado tapa las notas de debajo en esa cuerda).
   Con el eje en los dedos 2, 3 o 4, el fijo es el 1 y el otro es una nota pedal que se levanta y vuelve. */
ANCHORS.forEach(([a, seq]) => [3,1].forEach(s => add("ind","Dedo fijo", a === 1 ? `Dedo 1 fijo · cuerda ${s}` : `Pedal con el dedo ${a} · cuerda ${s}`, 4, legato(seq.map(d => N(s, P0+d-1, d))), {nps:9, lvl: a === 1 ? 2 : a === 4 ? 4 : 3,
  tip: a === 1 ? `El dedo 1 no se levanta en todo el ejercicio. Los demás ligan con hammer-on y pull-off sobre él: independencia real, sin que la mano entera se mueva.`
    : `El dedo 1 se queda fijo en el traste ${P0} todo el ejercicio. El dedo ${a} es la nota pedal: vuelve entre cada nota y liga con los demás con hammer-on y pull-off. Para bajar a una nota más grave se levanta (pull-off) y vuelve a caer con hammer-on, sin que la mano entera se mueva.`})));

/* ---------- LEGATO ---------- */
const PAIRS = [[1,2,1],[1,3,1],[2,3,2],[1,4,2],[2,4,3],[3,4,4]];
PAIRS.forEach(([a,b,lv]) => [3,1].forEach(s => [4,6].forEach(sub => {
  const out = []; for(let i=0;i<sub*2;i++) out.push(N(s, P0 + (i%2 ? b : a) - 1, i%2 ? b : a));
  add("leg","Trinos", `Trino ${a}-${b} · cuerda ${s} · ${SUBN[sub]}`, sub, legato(out), {nps:10, lvl: lv + (sub === 6 ? 1 : 0),
    tip:"Trino: el dedo grave queda fijo y el agudo martillea y tira. El pull-off engancha la cuerda hacia el suelo para que suene igual que el hammer-on."});
})));
const ROLLS = [
  ["Roll ascendente 1-2-4",[1,2,4],3],["Roll ascendente 1-3-4",[1,3,4],3],["Roll ascendente 1-2-3",[1,2,3],3],["Roll ascendente 2-3-4",[2,3,4],3],
  ["Roll descendente 4-2-1",[4,2,1],3],["Roll descendente 4-3-1",[4,3,1],3],["Roll descendente 3-2-1",[3,2,1],3],["Roll descendente 4-3-2",[4,3,2],3],
  ["Roll circular 1-2-4-2",[1,2,4,2],4],["Roll circular 1-3-4-3",[1,3,4,3],4],["Roll circular 1-4-2-4",[1,4,2,4],4]
];
ROLLS.forEach(([n, ds, sub]) => {
  const one = []; for(let k=0;k<4;k++) ds.forEach(d => one.push(N(3, P0+d-1, d)));
  add("leg","Rolls", `${n} · cuerda 3`, sub, legato(one), {nps:9, lvl: sub === 4 ? 3 : 2, tip:"Ciclo continuo en una cuerda: los grupos no deben acentuar la primera nota. Volumen parejo en hammer-on y pull-off."});
  const all = [6,5,4,3,2,1].flatMap(s => ds.map(d => N(s, P0+d-1, d)));
  add("leg","Rolls", `${n} · cuerdas 6→1`, sub, legato(all), {nps:9, lvl: sub === 4 ? 4 : 3, tip:"El roll recorre todas las cuerdas. Cada cuerda nueva empieza con hammer-on from nowhere: es el punto donde se cae el volumen."});
});
[[1,[5,4]],[2,[5,3]],[3,[4,2]]].forEach(([s]) => {
  const out = []; [[8,4],[7,3],[5,1]].forEach(([f,d]) => { out.push(N(s, f, d, "h")); out.push(N(s, 0, 0, "p")); });
  add("leg","Ligados a cuerda al aire", `Pull-off a cuerda al aire · cuerda ${s}`, 6, out, {nps:9, lvl:2, tip:"Cada nota pisada termina en pull-off a la cuerda al aire. Tira ligeramente hacia el suelo, sin empujar la cuerda vecina."});
});
add("leg","Cromáticos ligados", "Legato 1-2-3-4 · 6→1 y 4-3-2-1 · 1→6", 4, legato([6,5,4,3,2,1].flatMap(s => [1,2,3,4].map(d => N(s,P0+d-1,d))).concat([1,2,3,4,5,6].flatMap(s => [4,3,2,1].map(d => N(s,P0+d-1,d))))), {nps:9, lvl:2, tip:"Subida con hammer-on y bajada con pull-off. Es la referencia para medir tu legato: graba y comprueba que las 48 notas suenan con el mismo volumen."});
add("leg","Cromáticos ligados", "Legato 1-2-3-4 en seisillos de cuerda", 6, legato([3,2,1].flatMap(s => [1,2,3,4,3,2].map(d => N(s,P0+d-1,d)))), {nps:10, lvl:3, tip:"Seis notas por cuerda subiendo y bajando: el cambio de cuerda coincide con el tiempo."});

/* ---------- EXTENSIONES Y POSICIÓN ---------- */
const SPANS = [[5,[0,1,2,4],"1·2·3·_·4"],[6,[0,2,3,5],"1·_·2·3·_·4"],[7,[0,2,4,6],"1·_·2·_·3·_·4"]];
SPANS.forEach(([span, offs, lab], si) => [12,9,7,5,3,1].forEach((pos, pi) => {
  const up = [6,5,4,3,2,1].flatMap(s => offs.map((o,k) => N(s, pos+o, k+1)));
  const dn = up.slice().reverse();
  add("pos","Extensiones", `Extensión de ${span} trastes (${lab}) · posición ${pos}`, 4, legato(up).concat(legato(dn)), {nps:6, lvl: Math.min(4, Math.floor(pi/2) + 1 + si),
    tip:"Abre la mano desde la base de los dedos, no tirando del meñique. Pulgar detrás del mástil a la altura del dedo 2. Si hay dolor, vuelve a una posición más alta."});
}));
[[2,1],[3,2],[5,3],[7,4]].forEach(([dist, lv]) => [2,5].forEach(s => {
  const P = 5, Q = P + dist;
  const notes = [1,2,3,4].map(d => N(s,P+d-1,d)).concat([1,2,3,4].map(d => N(s,Q+d-1,d, d===1 ? "j" : ""))).concat([4,3,2,1].map(d => N(s,Q+d-1,d))).concat([4,3,2,1].map(d => N(s,P+d-1,d, d===4 ? "j" : "")));
  add("pos","Cambios de posición", `Salto de ${dist} trastes · cuerda ${s}`, 4, legato(notes).map((n,i) => notes[i].t === "j" ? Object.assign(n,{t:"j"}) : n), {nps:7, lvl:lv,
    tip:"La mano entera viaja durante la última nota del grupo y el dedo de llegada cae justo en el tiempo. Mira el traste de destino antes de saltar."});
}));
[1,2,3,4].forEach(d => [3,1].forEach(s => {
  const out = []; for(let k=0;k<4;k++){ out.push(N(s, 5, d, k ? "s" : "")); out.push(N(s, 7, d, "s")); }
  add("pos","Slides", `Slide de 1 tono con dedo ${d} · cuerda ${s}`, 2, out, {bpm:[60,140], lvl: d === 4 ? 2 : 1, tip:"La presión baja un poco durante el deslizamiento y vuelve al llegar. La nota de destino tiene que sonar afinada y a tiempo."});
}));
[1,3].forEach(d => [2,4].forEach(s => {
  const out = []; for(let k=0;k<4;k++){ out.push(N(s, 5, d, k ? "s" : "")); out.push(N(s, 9, d, "s")); }
  add("pos","Slides", `Slide de 2 tonos con dedo ${d} · cuerda ${s}`, 2, out, {bpm:[60,130], lvl:3, tip:"Slide largo: el brazo lleva la mano, el dedo solo mantiene la presión. Llega al traste sin pasarte."});
}));
[[1,5,"La"],[2,5,"Mi"],[3,2,"La"]].forEach(([s, f0, key]) => {
  const offs = [0,2,4,5,7,9,11,12], fing = [1,3,1,2,4,1,3,4];
  const up = offs.map((o,i) => N(s, f0+o, fing[i], (i === 2 || i === 5) ? "j" : ""));
  const dn = up.slice().reverse().map((n,i,a) => Object.assign({}, n, {t: (i === 3 || i === 6) ? "j" : ""}));
  const steps = legato(up).map((n,i) => up[i].t ? Object.assign(n,{t:"j"}) : n).concat(legato(dn).map((n,i) => dn[i].t ? Object.assign(n,{t:"j"}) : n));
  add("pos","Escala en una cuerda", `Escala mayor de ${key} en una cuerda · cuerda ${s}`, 2, steps, {bpm:[60,140], lvl:2, tip:"Dos cambios de posición por octava (↗). Digitación 1-3 · 1-2-4 · 1-3-4: el cambio lo hace siempre el dedo 1."});
});

/* ---------- BENDS Y VIBRATO ---------- */
const BAMT = {1:"½ tono",2:"1 tono",3:"1½ tonos",4:"2 tonos"};
[1,2,3,4].forEach(a => [3,2,1].forEach(s => {
  const f = 7, out = [];
  for(let k=0;k<2;k++){ out.push(N(s, f+a, 3)); out.push(N(s, f, 3, "b"+a)); out.push(HOLD); out.push(N(s, f, 3, "r")); }
  add("bnd","Afinación del bend", `Bend de ${BAMT[a]} con dedo 3 · cuerda ${s}`, 1, out, {bpm:[50,90], lvl:a,
    tip:`Primero suena la nota de referencia (traste ${f+a}); después el bend tiene que llegar exactamente a esa altura. Dedos 1 y 2 empujan junto al 3; la fuerza sale del giro de muñeca.`});
}));
[1,2].forEach(a => add("bnd","Afinación del bend", `Bend de ${BAMT[a]} con dedo 1 hacia abajo · cuerda 3`, 1, [N(3,5+a,1), N(3,5,1,"b"+a), HOLD, N(3,5,1,"r"), N(3,5+a,1), N(3,5,1,"b"+a), HOLD, N(3,5,1,"r")], {bpm:[50,90], lvl:2+a-1, tip:"Bend con el índice tirando hacia el suelo: sin apoyo de otros dedos, toda la fuerza viene de la muñeca."}));
[[2,"corcheas",2],[3,"tresillos",3]].forEach(([sub, n]) => [3,2].forEach(s => {
  const cell = sub === 2 ? [N(s,7,3,"b2"), N(s,7,3,"r")] : [N(s,7,3,"b2"), HOLD, N(s,7,3,"r")];
  add("bnd","Bends rítmicos", `Bend y release en ${n} · cuerda ${s}`, sub, fill(4, 0).flatMap(() => cell), {bpm:[60,120], lvl: sub === 2 ? 2 : 3, tip:"El bend llega a la nota en el tiempo y el release cae en su subdivisión exacta. La afinación manda sobre la velocidad."});
}));
[3,2].forEach(s => add("bnd","Bends rítmicos", `Pre-bend y release · cuerda ${s}`, 1, [N(s,7,3,"pb2"), N(s,7,3,"r"), N(s,7,3,"pb2"), N(s,7,3,"r"), N(s,7,3,"pb1"), N(s,7,3,"r"), N(s,7,3,"pb1"), N(s,7,3,"r")], {bpm:[50,90], lvl:3, tip:"Sube la cuerda sin que suene y suelta en el tiempo. El pre-bend tiene que estar afinado antes de oírse."}));
[[3,2],[4,3]].forEach(([sb, sh]) => add("bnd","Bends rítmicos", `Bend al unísono · cuerdas ${sb} y ${sh}`, 1, [CHORD("unísono",[N(sb,7,3,"b2"), N(sh, sb === 3 ? 5 : 5, 1)]), HOLD, CHORD("unísono",[N(sb,7,3,"r"), N(sh,5,1)]), null, CHORD("unísono",[N(sb,7,3,"b2"), N(sh,5,1)]), HOLD, CHORD("unísono",[N(sb,7,3,"r"), N(sh,5,1)]), null], {bpm:[50,90], lvl:3, tip:"La nota fija sirve de referencia: el bend tiene que dejar de batir cuando llega al unísono."}));
const VBPM = {2:[60,120],3:[50,100],4:[50,90],6:[40,70]};
[1,2,3].forEach(d => [3,2].forEach(s => [2,3,4,6].forEach(sub => {
  const f = 6 + d, out = [N(s, f, d, "v")]; for(let i=1;i<sub*4;i++) out.push(PULSE(s, f));
  add("bnd","Vibrato rítmico", `Vibrato rítmico · dedo ${d} · cuerda ${s} · ${SUBN[sub]}`, sub, out, {bpm:VBPM[sub], lvl:{2:1,3:2,4:3,6:4}[sub],
    tip:"Cada ~ es un ciclo completo de vibrato (subir y volver), clavado a la subdivisión. La altura sube siempre por encima de la nota, nunca por debajo." + (d < 3 ? " Con el dedo " + d + " la muñeca hace el movimiento; el pulgar puede pivotar." : "")});
})));
[3,2].forEach(s => { const out = [N(s,7,3,"b2")]; for(let i=1;i<12;i++) out.push(PULSE(s,7)); out.push(N(s,7,3,"r")); out.push(null); out.push(null); out.push(null);
  add("bnd","Vibrato rítmico", `Vibrato sobre bend de 1 tono · cuerda ${s}`, 2, out.slice(0,16), {bpm:[60,110], lvl:4, tip:"Mantén el bend en 1 tono y haz el vibrato soltando y volviendo a subir un poco: la nota no debe caer por debajo del objetivo."}); });

/* ---------- ACORDES Y CEJILLA ---------- */
const CH = {
  C:[N(5,3,3),N(4,2,2),N(3,0,0),N(2,1,1),N(1,0,0)],
  G:[N(6,3,2),N(5,2,1),N(4,0,0),N(3,0,0),N(2,0,0),N(1,3,3)],
  D:[N(4,0,0),N(3,2,1),N(2,3,3),N(1,2,2)],
  A:[N(5,0,0),N(4,2,1),N(3,2,2),N(2,2,3),N(1,0,0)],
  E:[N(6,0,0),N(5,2,2),N(4,2,3),N(3,1,1),N(2,0,0),N(1,0,0)],
  Am:[N(5,0,0),N(4,2,2),N(3,2,3),N(2,1,1),N(1,0,0)],
  Em:[N(6,0,0),N(5,2,2),N(4,2,3),N(3,0,0),N(2,0,0),N(1,0,0)],
  Dm:[N(4,0,0),N(3,2,2),N(2,3,3),N(1,1,1)],
  F:[N(6,1,1),N(5,3,3),N(4,3,4),N(3,2,2),N(2,1,1),N(1,1,1)],
  Bm:[N(5,2,1),N(4,4,3),N(3,4,4),N(2,3,2),N(1,2,1)],
  Bb:[N(5,1,1),N(4,3,2),N(3,3,3),N(2,3,4),N(1,1,1)],
  Dm7:[N(5,5,1),N(4,7,3),N(3,5,1),N(2,6,2)],
  G7:[N(6,3,2),N(4,3,3),N(3,4,4)],
  Cmaj7:[N(5,3,1),N(4,5,3),N(3,4,2),N(2,5,4)]
};
const BARRE = new Set(["F","Bm","Bb","Dm7"]);
const ch = k => CHORD(k, CH[k]);
const CHANGES = [["C","G"],["G","D"],["D","A"],["A","E"],["E","Am"],["Am","Dm"],["Dm","G"],["C","Am"],["G","Em"],["Em","C"],["D","Em"],["A","D"],["C","F"],["F","G"],["Am","F"],["Bm","G"],["Bm","D"],["F","Bb"],["Dm7","G7"],["G7","Cmaj7"]];
const RATES = [[4,"cada 4 tiempos",[60,140],1],[2,"cada 2 tiempos",[60,130],2],[1,"cada tiempo",[50,120],3]];
CHANGES.forEach(([a,b]) => RATES.forEach(([r, rn, bpm, lv]) => {
  const out = []; for(let i=0;i<8;i++) out.push(ch(Math.floor(i/r)%2 ? b : a));
  add("aco","Cambios de acorde", `${a} ↔ ${b} · ${rn}`, 1, out, {bpm, lvl: lv + (BARRE.has(a) || BARRE.has(b) ? 1 : 0),
    tip:"Busca el dedo guía (el que se queda o se mueve menos) y lleva los demás a la vez, como un bloque. El cambio empieza durante el último tiempo del acorde anterior."});
}));
RATES.forEach(([r, rn, bpm, lv]) => { const seq = ["Dm7","G7","Cmaj7","Cmaj7"]; const out = [];
  for(let i=0;i<8;i++) out.push(ch(seq[Math.floor(i/r) % 4]));
  add("aco","Cambios de acorde", `ii–V–I en Do (Dm7 · G7 · Cmaj7) · ${rn}`, 1, r === 4 ? fill(16,0).map((_,i) => ch(seq[Math.floor(i/4)])) : out, {bpm, lvl: lv + 1, tip:"Voicings de jazz con la fundamental en 5.ª y 6.ª cuerda. Las notas que se repiten entre acordes no se levantan."});
});
["F","Bm","Bb"].forEach(k => {
  add("aco","Cejilla", `Cejilla de ${k} sostenida · 4 compases`, 1, [ch(k)].concat(fill(15, HOLD)), {bpm:[60,100], lvl:2, tip:"Presión mínima para que suenen todas las cuerdas. El peso del brazo hace la cejilla, no el pulgar apretando."});
  const out = []; for(let i=0;i<8;i++){ out.push(ch(k)); out.push(CHORD(k + " suelto", CH[k], "x")); }
  add("aco","Cejilla", `Cejilla de ${k} · presionar y soltar`, 2, out, {bpm:[60,120], lvl:3, tip:"Pisa en el tiempo y afloja sin despegar los dedos en el contratiempo. Entrena a aplicar presión solo cuando hace falta."});
});
["C","G","D","Am","F"].forEach(k => {
  const ns = CH[k].slice().sort((x,y) => y.s - x.s);
  const steps = ns.concat(ns.slice(1,-1).reverse());
  while(steps.length % 4) steps.push(HOLD);
  add("aco","Acorde arpegiado", `Acorde de ${k} arpegiado · todas las cuerdas suenan`, 4, steps.map(n => n.hold ? n : Object.assign({}, n)), {nps:5, lvl: k === "F" ? 3 : 1, tip:"Dedos arqueados sobre las yemas: ninguna cuerda al aire ni vecina debe quedar apagada. Cada nota del arpegio tiene que sonar limpia."});
});

/* ---------- APAGADO ---------- */
const A5 = [N(6,5,1),N(5,7,3)], D5 = [N(5,5,1),N(4,7,3)];
const MUTEMASK = ["O.O.O.O.","OxxOxxOx","Ox.xOx.x","OxOxxOxO"];
[["A5",A5],["D5",D5]].forEach(([k, shape]) => MUTEMASK.forEach((m,i) => {
  const steps = m.split("").map(c => c === "O" ? CHORD(k, shape) : c === "x" ? CHORD(k, shape, "x") : null);
  const sub = 2;
  add("apa","Power chords y cortes", `${k} con cortes · patrón ${i+1}`, sub, steps.concat(steps), {bpm:[70,150], lvl: i < 2 ? 1 : 2,
    tip:"El corte (×) se hace aflojando la presión sin despegar los dedos: la cuerda deja de sonar al instante. Los silencios (·) también se apagan con la izquierda."});
}));
const AE = [N(6,5,1),N(5,7,3),N(4,7,4),N(3,6,2),N(2,5,1),N(1,5,1)];
[["Ska",".O.O.O.O",2,[100,180]],["Reggae","..O...O.",2,[60,90]],["Funk 16","OxxOxxOxOxxOxxOx",4,[70,110]],["Staccato en negras","O.O.O.O.",2,[60,140]]].forEach(([n, m, sub, bpm], i) =>
  add("apa","Acordes staccato", `${n} · acorde de La con cejilla en 5`, sub, m.split("").map(c => c === "O" ? CHORD("A", AE) : c === "x" ? CHORD("A", AE, "x") : null), {bpm, lvl: i === 2 ? 3 : 2, tip:"Cada acorde dura lo justo: suelta la presión inmediatamente después. Los dedos no se separan de las cuerdas."}));
[["Línea con notas fantasma · cuerda 4",4],["Línea con notas fantasma · cuerda 5",5]].forEach(([n, s]) => ["OxxOxxOxOxOxxOxx","OxOxxOOxOxOxxOxO","xOxxOxOxxOxxOxOx"].forEach((m,i) => {
  const notes = [N(s,5,1),N(s,7,3)];
  add("apa","Notas fantasma", `${n} · patrón ${i+1}`, 4, m.split("").map((c,k) => c === "O" ? notes[k % 2] : Object.assign({}, notes[k % 2], {t:"x"})), {bpm:[70,110], lvl: i + 1,
    tip:"Las × se tocan con el dedo apoyado sin presionar: sonido percutido sin altura. La diferencia entre nota y × la hace solo la izquierda."});
}));
[["6 y 4",[N(6,5,1), N(5,5,1,"x"), N(4,7,3)]],["5 y 3",[N(5,5,1), N(4,5,1,"x"), N(3,7,4)]]].forEach(([n, shape]) => ["O.O.O.O.","OO.OO.O.","O.OO.OO."].forEach((m,i) =>
  add("apa","Octavas", `Octavas en cuerdas ${n} · patrón ${i+1}`, 2, m.split("").map(c => c === "O" ? CHORD("octava", shape) : null).concat(m.split("").map(c => c === "O" ? CHORD("octava", shape.map(x => Object.assign({}, x, {f: x.f + 2}))) : null)), {bpm:[70,150], lvl: i + 1,
    tip:"La yema del dedo 1 apaga la cuerda intermedia (×). Puedes rasgar las tres cuerdas: solo deben sonar las dos octavas."})));

/* ======================= ESCALAS Y ARPEGIOS · compartidos con Dextra (mismo número) ======================= */
const TUNE = {6:40,5:45,4:50,3:55,2:59,1:64};
function posMapN(pcs, f0, w){
  const n = [];
  for(const s of [6,5,4,3,2,1]) for(let f=f0; f<f0+w; f++){ const m = TUNE[s]+f; if(pcs.includes(m%12) && !n.some(x => x.m === m)) n.push({s,f,m}); }
  n.sort((a,b) => a.m - b.m);
  n.forEach(x => { x.d = Math.min(4, x.f - f0 + 1); });
  [6,5,4,3,2,1].forEach(s => { const on = n.filter(x => x.s === s); if(on.length === 2 && on[0].d === on[1].d) on[0].d = Math.max(1, on[0].d - 1); });
  return n;
}
const distOfN = map => [6,5,4,3,2,1].map(s => map.filter(x => x.s === s).length).join("·");
/* Rellena los huecos de una posición: si entre dos notas seguidas del mapa falta una nota de la escala (o del acorde),
   se añade en la cuerda de la nota grave estirando un traste por encima de la ventana, o en la de la aguda un traste por debajo.
   La selección de posiciones (y por tanto la numeración) no cambia: solo se completa el contenido. */
function fillGaps(notes, pcs, f0, w){
  const out = notes.slice(), pc = m => ((m % 12) + 12) % 12;
  const off = c => c.f < f0 ? f0 - c.f : c.f > f0 + w - 1 ? c.f - (f0 + w - 1) : 0;
  for(let i = 0; i < out.length - 1; i++){
    const a = out[i], b = out[i+1];
    let q = a.m + 1; while(q < b.m && !pcs.includes(pc(q))) q++;
    if(q >= b.m) continue;
    const c = [a.s, b.s].map(s => ({s, f: q - TUNE[s], m: q})).filter(x => x.f >= Math.max(0, f0 - 1) && x.f <= f0 + w).sort((x, y) => off(x) - off(y))[0];
    if(c) out.splice(i + 1, 0, c);
  }
  return out;
}
function uniqueMapsN(pcs, w, ok = () => true){
  const seen = new Set(), out = [];
  for(let f0=1; f0<=12; f0++){ const map = posMapN(pcs, f0, w), d = distOfN(map); if(seen.has(d) || !ok(map.map(x => x.s))) continue; seen.add(d);
    const full = fillGaps(map, pcs, f0, w); full.forEach(x => { if(x.d === undefined) x.d = x.f < f0 ? 1 : 4; }); full.orig = map; out.push({map: full, d: distOfN(full)}); }
  return out;
}
/* Frases y escala 3 nps: La menor natural en 5.ª posición (con extensiones) */
const RUN = {6:[5,7,8,10],5:[5,7,8,10],4:[5,7,9,10],3:[5,7,9,10],2:[5,6,8,10],1:[5,7,8,10]};
const CT = {6:[5,1],5:[7,3],4:[7,3],3:[5,1],2:[5,1],1:[5,1]};
/* Escala de La menor natural. Cuando un grupo de 3 o más notas en una cuerda sigue a otro grupo en la cuerda grave
   de al lado, continúa la escala desde la última nota (antes usaba la caja fija y, al pasar de la cuerda 3 a la 2,
   afinada a distancia de tercera mayor, repetía nota). */
const OPEN_P = {6:40,5:45,4:50,3:55,2:59,1:64}, AMIN = [9,11,0,2,4,5,7];
const nextInScale = p => { let q = p + 1; while(!AMIN.includes(((q % 12) + 12) % 12)) q++; return q; };
function phraseNotes(strs){
  const out = []; let i = 0, prevRun = null;
  while(i < strs.length){
    let j = i; while(j < strs.length && strs[j] === strs[i]) j++;
    const s = strs[i], k = j - i;
    const cont = prevRun && prevRun.s === s + 1 && (k >= 3 || prevRun.k >= 3);
    if(k === 1){ out.push({s, f:CT[s][0], d:CT[s][1]}); prevRun = null; }
    else if(cont){
      let p = OPEN_P[prevRun.s] + out[out.length-1].f; const fr = [];
      for(let q = 0; q < k; q++){ p = nextInScale(p); fr.push(p - OPEN_P[s]); }
      const span = fr[fr.length-1] - fr[0];
      const ds = span <= 3 ? fr.map(f => f - fr[0] + 1) : ({2:[1,4],3:[1,2,4],4:[1,2,3,4]})[k];
      fr.forEach((f,q) => out.push({s, f, d:ds[q]}));
      prevRun = {s, k};
    }
    else {
      prevRun = {s, k};
      const fr = RUN[s].slice(0, k), span = fr[fr.length-1] - fr[0];
      const ds = span <= 3 ? fr.map(f => f - fr[0] + 1) : ({2:[1,4],3:[1,2,4],4:[1,2,3,4]})[k];
      fr.forEach((f,q) => out.push({s, f, d:ds[q]}));
    }
    i = j;
  }
  return out;
}
function pickDirs(strs, mode){
  let prev = null, ps = null;
  return strs.map((s,i) => {
    let d;
    if(i === 0) d = "D";
    else if(mode === "econ" && s !== ps && Math.abs(s - ps) === 1){ const toward = s < ps ? "D" : "U"; d = prev === toward ? toward : (prev === "D" ? "U" : "D"); }
    else d = prev === "D" ? "U" : "D";
    prev = d; ps = s; return s + d;
  });
}
const SEQS = {
  updown: {n:"subida y bajada", f: a => a.concat(a.slice(1,-1).reverse())},
  g3: {n:"grupos de 3", f: a => { const o=[]; for(let i=0;i<=a.length-3;i++) o.push(a[i],a[i+1],a[i+2]); for(let i=a.length-1;i>=2;i--) o.push(a[i],a[i-1],a[i-2]); return o; }},
  g4: {n:"grupos de 4", f: a => { const o=[]; for(let i=0;i<=a.length-4;i++) o.push(a[i],a[i+1],a[i+2],a[i+3]); for(let i=a.length-1;i>=3;i--) o.push(a[i],a[i-1],a[i-2],a[i-3]); return o; }},
  th: {n:"terceras", f: a => { const o=[]; for(let i=0;i<=a.length-3;i++) o.push(a[i],a[i+2]); for(let i=a.length-1;i>=2;i--) o.push(a[i],a[i-2]); return o; }},
  downup: {n:"bajada y subida", f: a => { const r = a.slice().reverse(); return r.concat(r.slice(1,-1).reverse()); }},
  dn: {n:"solo bajada", rest:true, f: a => a.slice().reverse()},
  d3: {n:"grupos de 3 descendentes", rest:true, f: a => { const o=[]; for(let i=a.length-1;i>=2;i--) o.push(a[i],a[i-1],a[i-2]); return o; }},
  d4: {n:"grupos de 4 descendentes", rest:true, f: a => { const o=[]; for(let i=a.length-1;i>=3;i--) o.push(a[i],a[i-1],a[i-2],a[i-3]); return o; }},
  dth: {n:"terceras descendentes", rest:true, f: a => { const o=[]; for(let i=a.length-1;i>=2;i--) o.push(a[i],a[i-2]); return o; }}
};
const SEQ_SUB = {updown:[6,4], g3:[6,3], g4:[4,8], th:[4,8], downup:[6,4], dn:[6,4], d3:[6,3], d4:[4,8], dth:[4,8]};
const PICK = {alt:"alternate", econ:"economy"};
const ART = {alt:"legato", econ:"staccato"};
const ART_TIP = {
  alt: "Solo mano izquierda, en legato: hammer-on al subir, pull-off al bajar dentro de la cuerda y hammer-on from nowhere en cada cuerda nueva.",
  econ: "Solo mano izquierda, en staccato: cada nota se pisa con hammer-on from nowhere y se corta aflojando el dedo antes de la siguiente. Entrena la presión justa y el soltar."
};
function addMap(cat, name, notes, seq, mode, lvl, d, extraTip){
  const ix = RP.order(notes.map(n => n.m ?? (TUNE[n.s] + n.f)), seq, RP.root(cat));
  const ordered = ix ? ix.map(i => notes[i]) : SEQS[seq].f(notes);
  const strs = ordered.map(n => n.s);
  const strs0 = SEQS[seq].f(notes.orig || notes).map(n => n.s);
  if(mode === "econ" && pickDirs(strs0, "econ").join() === pickDirs(strs0, "alt").join()) return;
  let steps = mode === "alt" ? legato(ordered.map(n => N(n.s, n.f, n.d))) : ordered.map(n => N(n.s, n.f, n.d, "st"));
  const subs = SEQ_SUB[seq]; const sub = subs.find(x => steps.length % x === 0) || subs[0];
  while(steps.length % sub) steps.push(null);
  if(SEQS[seq].rest) steps = steps.concat(fill(sub, null));
  add("map", cat, `${name} · ${SEQS[seq].n} · ${ART[mode]}`, sub, steps, {nps: mode === "alt" ? 9 : 7, lvl, dname: `${name} · ${SEQS[seq].n} · ${PICK[mode]}`,
    tags:[d + " notas por cuerda", ART[mode]], tip: ART_TIP[mode] + (extraTip ? " " + extraTip : "") + (ix ? " " + RP.tip(seq, RP.root(cat)) : "")});
}
const SCALES = [
  {cat:"Escala mayor", n:"Mayor", pcs:[0,2,4,5,7,9,11], seqs:["updown","g3","g4","th","downup","dn","d3","d4","dth"], modes:["alt","econ"], ok: m => m.length >= 14},
  {cat:"Pentatónica", n:"Pentatónica", pcs:[9,0,2,4,7], seqs:["updown","g3","g4","th","downup","dn","d3","d4","dth"], modes:["alt","econ"], ok: m => [6,5,4,3,2,1].every(s => m.filter(x=>x===s).length === 2)},
  {cat:"Menor armónica", n:"Menor armónica", pcs:[9,11,0,2,4,5,8], seqs:["updown","g3","downup","d3"], modes:["alt","econ"], ok: m => m.length >= 14},
  {cat:"Menor melódica", n:"Menor melódica", pcs:[9,11,0,2,4,6,8], seqs:["updown","g3","downup","d3"], modes:["alt","econ"], ok: m => m.length >= 14}
];
SCALES.forEach(sc => { const maps = uniqueMapsN(sc.pcs, 4, sc.ok); maps.forEach((p,i) => sc.seqs.forEach(seq => sc.modes.forEach(mode =>
  addMap(sc.cat, maps.length === 1 ? `${sc.n} · las 5 cajas` : `${sc.n} · posición ${i+1}`, p.map, seq, mode, (seq === "th" || seq === "dth") ? 4 : (seq === "updown" && mode === "alt" ? 2 : 3), p.d,
    maps.length === 1 ? "Mapa de 2 notas por cuerda: digitación de la primera caja de La menor pentatónica (trastes 5 a 8)." : "Posición de cuatro trastes, un dedo por traste.")))); });
const NPS3 = phraseNotes([6,5,4,3,2,1].flatMap(s => [s,s,s]));
["updown","g3","g4","th","downup","dn","d3","d4","dth"].forEach(seq => ["alt","econ"].forEach(mode => addMap("3 notas por cuerda", "Escala 3 nps", NPS3, seq, mode, seq === "updown" ? 3 : 4, "3·3·3·3·3·3", "La menor natural en 5.ª posición; las cuerdas 4 y 3 piden extensión 1-2-4.")));
const ARPS = [
  {cat:"Arpegios de tríada", n:"Tríada mayor", pcs:[0,4,7]}, {cat:"Arpegios de tríada", n:"Tríada menor", pcs:[0,3,7]},
  {cat:"Arpegios de tríada", n:"Tríada disminuida", pcs:[0,3,6]},
  {cat:"Arpegios de cuatriada", n:"Maj7", pcs:[0,4,7,11]}, {cat:"Arpegios de cuatriada", n:"m7", pcs:[0,3,7,10]},
  {cat:"Arpegios de cuatriada", n:"7", pcs:[0,4,7,10]}, {cat:"Arpegios de cuatriada", n:"m7♭5", pcs:[0,3,6,10]}
];
ARPS.forEach(ar => uniqueMapsN(ar.pcs, 5).forEach((p,i) => ["updown","downup","dn"].forEach(seq => ["econ","alt"].forEach(mode =>
  addMap(ar.cat, `${ar.n} · forma ${i+1}`, p.map, seq, mode, mode === "alt" ? 4 : 3, p.d, "Arpegio en cinco trastes: una nota por cuerda casi siempre, así que el hammer-on from nowhere es la técnica principal. Evita que las notas se mezclen levantando cada dedo al cambiar de cuerda.")))));
const SEG_LO = [{n:"3 nps en 6-5", s:[6,6,6,5,5,5]}, {n:"2 nps en 6-5-4", s:[6,6,5,5,4,4]}, {n:"arpegio 6-5-4", s:[6,5,4]}, {n:"4 nps en 6-5", s:[6,6,6,6,5,5,5,5]}];
const SEG_HI = [{n:"3 nps en 3-2", s:[3,3,3,2,2,2]}, {n:"2 nps en 2-1", s:[2,2,1,1]}, {n:"arpegio 3-2-1", s:[3,2,1]}, {n:"3 nps en 2-1", s:[2,2,2,1,1,1]}];
SEG_LO.forEach(lo => SEG_HI.forEach(hi => {
  if(lo.s[lo.s.length-1] - hi.s[0] < 2) return;
  const strs = lo.s.concat(hi.s);
  ["updown","downup"].forEach(seq => ["alt","econ"].forEach(mode => addMap("Frases combinadas", `${lo.n} + salto + ${hi.n}`, phraseNotes(strs), seq, mode, 4, distOfN(strs.map(s => ({s}))), "Frase en La menor, 5.ª posición, con salto de cuerda: el dedo que llega a la cuerda aguda cae sin arrastrar a los demás.")));
}));
[{n:"3 nps 6-5-4 + arpegio 3-2-1", s:[6,6,6,5,5,5,4,4,4,3,2,1]}, {n:"arpegio 5-4-3 + 3 nps 2-1", s:[5,4,3,2,2,2,1,1,1]},
 {n:"arpegio de 6 cuerdas + 3 notas en la 1", s:[6,5,4,3,2,1,1,1]}, {n:"3 nps 4-3 + salto + 3 notas en la 1", s:[4,4,4,3,3,3,1,1,1]},
 {n:"pentatónica 6-5-4 + arpegio 3-2-1", s:[6,6,5,5,4,4,3,2,1]}, {n:"arpegio 6-5-4 + 2 nps 3-2-1", s:[6,5,4,3,3,2,2,1,1]}].forEach(fr =>
  ["updown","downup"].forEach(seq => ["alt","econ"].forEach(mode => addMap("Frases combinadas", fr.n, phraseNotes(fr.s), seq, mode, 4, distOfN(fr.s.map(s => ({s}))), "Escala y arpegio encadenados en La menor, 5.ª posición."))));


/* ======================= ENCLOSURES · digitación (mismo número en Dextra y Ambas) ======================= */
ENC.items.forEach(it => {
  const st = it.mode === "alt" ? legato(it.notes.map(n => N(n.s, n.f, n.d))) : it.notes.map(n => N(n.s, n.f, n.d, "st"));
  const steps = it.grid.map(g => g == null ? null : st[g]);
  add("enc", it.cat, `${it.base} · ${ART[it.mode]}`, it.sub, steps, {nps: it.mode === "alt" ? 8 : 7, lvl: it.lvl, dname: `${it.base} · ${PICK[it.mode]}`,
    tags:["enclosure", ART[it.mode]], tip: ART_TIP[it.mode] + " " + ENC.tip(it, "S")});
  EX[EX.length-1].num0 = it.num;
});


/* ======================= VOICINGS · digitación (mismo número en Dextra y Ambas) ======================= */
VOI.items.forEach(it => {
  if(VOI.aliasS[it.num]) return;
  const steps = it.sq.chords.flatMap(c => [CHORD(c.label, c.notes.map(n => N(n.s, n.f, n.d))), HOLD]);
  add("voi", it.sq.cat, VOI.nm(it.sq.name), 1, steps, {bpm: [50,100], lvl: 5, tags:["voicing"], tip: VOI.tip(it, "S")});
  const e = EX[EX.length-1]; e.num0 = it.num; if(VOI.EN) e.name_es = it.sq.name;
});

/* ======================= PLANES GUIADOS (Sinistra) ======================= */
const PLANS = {
  ini: {n:"Inicial", weeks:8, days:5, min:25, deload:[],
    who:"Tocas acordes y escalas, pero nunca has trabajado la mano izquierda de forma aislada.",
    goal:"Un dedo por traste sin tensión, ligados parejos, cambios de acorde abiertos a tempo y primeros bends afinados.",
    phases:[
      {n:"Fundamentos", w:[1,3], focus:"Colocación de un dedo por traste, primeros ligados y cambios de acorde abiertos.", s:{
        A:[["Permutación 1-2-3-4 · cuerdas 6→1",4,"lento"],["Permutación 1-2-3-4 · cuerdas 1→6",4,"trabajo"],["Trino 1-2 · cuerda 3 · semicorcheas",4,"trabajo"],["C ↔ G · cada 4 tiempos",5,"trabajo"],["Pentatónica · las 5 cajas · subida y bajada · legato",5,"lento"],["A5 con cortes · patrón 1",3,"trabajo"]],
        B:[["Cromático en una cuerda · cuerda 3 · trastes 1→15",4,"lento"],["Roll ascendente 1-2-4 · cuerda 3",4,"trabajo"],["Pull-off a cuerda al aire · cuerda 1",4,"trabajo"],["Am ↔ Dm · cada 4 tiempos",5,"trabajo"],["Acorde de C arpegiado · todas las cuerdas suenan",4,"trabajo"],["Slide de 1 tono con dedo 3 · cuerda 3",4,"trabajo"]],
        C:[["Permutación 1-2-4-3 · cuerdas 6→1",4,"lento"],["Trino 1-3 · cuerda 3 · semicorcheas",4,"trabajo"],["G ↔ D · cada 4 tiempos",5,"trabajo"],["Bend de ½ tono con dedo 3 · cuerda 2",4,"lento"],["Vibrato rítmico · dedo 3 · cuerda 2 · corcheas",4,"trabajo"],["Staccato en negras · acorde de La con cejilla en 5",4,"trabajo"]]}},
      {n:"Independencia y ligados", w:[4,6], focus:"Permutaciones, arañas, rolls descendentes y la primera cejilla.", s:{
        A:[["Permutación 1-3-2-4 · cuerdas 6→1",4,"trabajo"],["Araña 1-3 / 2-4 · posición 9",4,"trabajo"],["Roll descendente 4-2-1 · cuerda 3",4,"trabajo"],["C ↔ F · cada 4 tiempos",5,"trabajo"],["Mayor · posición 1 · subida y bajada · legato",5,"trabajo"],["Trino 1-2 · cuerda 1 · semicorcheas",3,"rafaga"]],
        B:[["Dedo 1 fijo · cuerda 3",4,"trabajo"],["Extensión de 5 trastes (1·2·3·_·4) · posición 12",4,"lento"],["Cejilla de F sostenida · 4 compases",4,"trabajo"],["E ↔ Am · cada 2 tiempos",4,"trabajo"],["Bend de 1 tono con dedo 3 · cuerda 2",5,"lento"],["Línea con notas fantasma · cuerda 4 · patrón 1",4,"trabajo"]],
        C:[["Cromático con desplazamiento · posición 5",4,"trabajo"],["Legato 1-2-3-4 · 6→1 y 4-3-2-1 · 1→6",5,"trabajo"],["Tríada mayor · forma 1 · subida y bajada · legato",4,"trabajo"],["Vibrato rítmico · dedo 3 · cuerda 2 · tresillos",4,"trabajo"],["Ska · acorde de La con cejilla en 5",4,"trabajo"],["Slide de 1 tono con dedo 1 · cuerda 1",4,"trabajo"]]}},
      {n:"Integración", w:[7,8], focus:"Llevar los ligados a escalas completas, cambios a 2 tiempos y bends rítmicos.", s:{
        A:[["Permutación 2-4-1-3 · cuerdas 6→1",4,"lento"],["Pentatónica · las 5 cajas · grupos de 3 · legato",5,"trabajo"],["Mayor · posición 1 · bajada y subida · legato",5,"trabajo"],["F ↔ G · cada 2 tiempos",5,"trabajo"],["Bend y release en corcheas · cuerda 2",3,"trabajo"],["Trino 1-3 · cuerda 1 · semicorcheas",3,"rafaga"]],
        B:[["Araña 1-3 / 2-4 · posición 5",4,"trabajo"],["Roll circular 1-2-4-2 · cuerda 3",4,"trabajo"],["Salto de 2 trastes · cuerda 2",4,"trabajo"],["Bm ↔ G · cada 4 tiempos",5,"trabajo"],["Escala mayor de La en una cuerda · cuerda 1",4,"trabajo"],["Octavas en cuerdas 6 y 4 · patrón 1",4,"trabajo"]],
        C:[["Pedal con el dedo 4 · cuerda 3",4,"lento"],["Mayor · posición 1 · subida y bajada · staccato",5,"trabajo"],["Tríada menor · forma 1 · subida y bajada · legato",4,"trabajo"],["Vibrato rítmico · dedo 1 · cuerda 3 · corcheas",4,"trabajo"],["A5 con cortes · patrón 2",4,"trabajo"],["Cejilla de F · presionar y soltar",4,"trabajo"]]}}
    ]},
  int: {n:"Intermedio", weeks:10, days:5, min:40, deload:[6],
    who:"Ya ligas con soltura en una cuerda y quieres independencia completa, extensiones y vibrato controlado.",
    goal:"Las 24 permutaciones limpias, legato 3 nps a seisillos, extensiones de 6 trastes, bends de 1½ tonos afinados y vibrato en semicorcheas.",
    phases:[
      {n:"Independencia completa", w:[1,4], focus:"Permutaciones difíciles, arañas en posición 5, dedos fijos y trinos con el meñique.", s:{
        A:[["Permutación 1-2-3-4 · cuerdas 6→1",4,"lento"],["Permutación 1-4-2-3 · cuerdas 6→1",6,"trabajo"],["Araña 1-4 / 2-3 · posición 5",6,"trabajo"],["Trino 2-4 · cuerda 3 · semicorcheas",5,"trabajo"],["Mayor · posición 2 · grupos de 3 · legato",7,"trabajo"],["F ↔ Bb · cada 2 tiempos",6,"trabajo"],["Trino 3-4 · cuerda 3 · semicorcheas",6,"rafaga"]],
        B:[["Cromático con desplazamiento · posición 1",5,"lento"],["Pedal con el dedo 2 · cuerda 1",5,"trabajo"],["Roll descendente 4-3-1 · cuerdas 6→1",6,"trabajo"],["Extensión de 6 trastes (1·_·2·3·_·4) · posición 9",6,"trabajo"],["Bend de 1½ tonos con dedo 3 · cuerda 2",6,"lento"],["Vibrato rítmico · dedo 3 · cuerda 2 · semicorcheas",6,"trabajo"],["Funk 16 · acorde de La con cejilla en 5",6,"trabajo"]],
        C:[["Permutación 3-1-4-2 · cuerdas 1→6",5,"trabajo"],["Escala 3 nps · subida y bajada · legato",7,"trabajo"],["Maj7 · forma 1 · subida y bajada · legato",6,"trabajo"],["Dm7 ↔ G7 · cada 4 tiempos",6,"trabajo"],["Salto de 3 trastes · cuerda 5",5,"trabajo"],["Línea con notas fantasma · cuerda 5 · patrón 2",5,"trabajo"],["Legato 1-2-3-4 en seisillos de cuerda",6,"rafaga"]]}},
      {n:"Legato y extensiones", w:[5,8], focus:"Legato 3 nps en secuencias, extensiones en posiciones bajas, bends rítmicos y cejilla.", s:{
        A:[["Permutación 4-2-3-1 · cuerdas 6→1",5,"lento"],["Escala 3 nps · grupos de 4 · legato",7,"trabajo"],["Escala 3 nps · bajada y subida · legato",7,"trabajo"],["Roll circular 1-3-4-3 · cuerdas 6→1",6,"trabajo"],["Bm ↔ D · cada tiempo",6,"trabajo"],["Bend y release en tresillos · cuerda 3",5,"trabajo"],["Trino 1-4 · cuerda 1 · seisillos",4,"rafaga"]],
        B:[["Araña inversa 2-4 / 1-3 · posición 5",5,"trabajo"],["Extensión de 6 trastes (1·_·2·3·_·4) · posición 5",6,"trabajo"],["Slide de 2 tonos con dedo 3 · cuerda 2",5,"trabajo"],["Escala mayor de Mi en una cuerda · cuerda 2",6,"trabajo"],["Pre-bend y release · cuerda 2",6,"trabajo"],["Vibrato rítmico · dedo 1 · cuerda 3 · semicorcheas",6,"trabajo"],["Cejilla de Bm · presionar y soltar",6,"trabajo"]],
        C:[["Pedal con el dedo 3 · cuerda 1",5,"lento"],["Menor armónica · posición 1 · subida y bajada · legato",7,"trabajo"],["m7 · forma 1 · bajada y subida · legato",6,"trabajo"],["ii–V–I en Do (Dm7 · G7 · Cmaj7) · cada 4 tiempos",6,"trabajo"],["Octavas en cuerdas 5 y 3 · patrón 2",5,"trabajo"],["Bend al unísono · cuerdas 3 y 2",6,"trabajo"],["Roll ascendente 2-3-4 · cuerdas 6→1",5,"rafaga"]]}},
      {n:"Aplicación", w:[9,10], focus:"Frases con salto de cuerda, staccato en escalas y vibrato sobre bend.", s:{
        A:[["Permutación 2-3-1-4 · cuerdas 1→6",5,"lento"],["3 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · legato",7,"trabajo"],["Mayor · posición 3 · grupos de 4 · legato",7,"trabajo"],["Escala 3 nps · subida y bajada · staccato",6,"trabajo"],["G7 ↔ Cmaj7 · cada 2 tiempos",6,"trabajo"],["Vibrato sobre bend de 1 tono · cuerda 2",5,"trabajo"],["Trino 2-4 · cuerda 1 · seisillos",4,"rafaga"]],
        B:[["Araña 1-2 / 3-4 cruzada · posición 5",5,"lento"],["Salto de 5 trastes · cuerda 2",6,"trabajo"],["Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 9",6,"trabajo"],["Bend de 2 tonos con dedo 3 · cuerda 3",6,"lento"],["Vibrato rítmico · dedo 2 · cuerda 2 · seisillos",6,"trabajo"],["Reggae · acorde de La con cejilla en 5",5,"trabajo"],["Octavas en cuerdas 6 y 4 · patrón 3",6,"trabajo"]],
        C:[["Pedal con el dedo 4 · cuerda 1",5,"lento"],["3 nps 6-5-4 + arpegio 3-2-1 · subida y bajada · legato",7,"trabajo"],["Tríada disminuida · forma 1 · solo bajada · legato",6,"trabajo"],["7 · forma 1 · subida y bajada · legato",6,"trabajo"],["Bm ↔ G · cada tiempo",5,"trabajo"],["Línea con notas fantasma · cuerda 4 · patrón 3",5,"trabajo"],["Legato 1-2-3-4 en seisillos de cuerda",6,"rafaga"]]}}
    ]},
  adv: {n:"Avanzado", weeks:12, days:5, min:60, deload:[4,8],
    who:"Ya tienes legato rápido y buscas precisión extrema, extensiones máximas y control fino de afinación.",
    goal:"Legato 3 nps en terceras y secuencias descendentes, arañas en posición 1, extensiones de 7 trastes, bends de 2 tonos y vibrato en seisillos.",
    phases:[
      {n:"Control total", w:[1,4], focus:"Permutaciones de nivel IV, arañas en posición 1, trinos con meñique en seisillos y terceras en 3 nps.", s:{
        A:[["Permutación 1-2-3-4 · cuerdas 6→1",5,"lento"],["Permutación 2-4-1-3 · cuerdas 1→6",7,"trabajo"],["Permutación 3-1-4-2 · cuerdas 6→1",7,"trabajo"],["Araña 1-3 / 2-4 · posición 1",7,"trabajo"],["Escala 3 nps · terceras · legato",8,"trabajo"],["Mayor · posición 4 · terceras · legato",8,"trabajo"],["Trino 3-4 · cuerda 3 · seisillos",6,"rafaga"],["Trino 2-4 · cuerda 3 · seisillos",6,"rafaga"],["Roll circular 1-4-2-4 · cuerda 3",6,"trabajo"]],
        B:[["Cromático con desplazamiento · posición 1",5,"lento"],["Pedal con el dedo 4 · cuerda 3",7,"trabajo"],["Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 5",7,"trabajo"],["Salto de 7 trastes · cuerda 2",7,"trabajo"],["Bend de 2 tonos con dedo 3 · cuerda 2",7,"lento"],["Vibrato rítmico · dedo 3 · cuerda 2 · seisillos",7,"trabajo"],["Vibrato sobre bend de 1 tono · cuerda 3",7,"trabajo"],["Funk 16 · acorde de La con cejilla en 5",7,"trabajo"],["Línea con notas fantasma · cuerda 5 · patrón 3",6,"trabajo"]],
        C:[["Permutación 4-1-3-2 · cuerdas 6→1",5,"lento"],["Escala 3 nps · grupos de 3 descendentes · legato",8,"trabajo"],["m7♭5 · forma 1 · subida y bajada · legato",7,"trabajo"],["Maj7 · forma 2 · bajada y subida · legato",7,"trabajo"],["ii–V–I en Do (Dm7 · G7 · Cmaj7) · cada tiempo",7,"trabajo"],["F ↔ Bb · cada tiempo",7,"trabajo"],["Roll descendente 4-3-2 · cuerdas 6→1",7,"trabajo"],["Legato 1-2-3-4 en seisillos de cuerda",6,"rafaga"],["Cejilla de Bb · presionar y soltar",6,"trabajo"]]}},
      {n:"Extensión y afinación", w:[5,8], focus:"Extensiones en posiciones bajas, cambios de posición largos y afinación del bend sin referencia.", s:{
        A:[["Araña 1-4 / 2-3 · posición 1",6,"lento"],["Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 3",7,"trabajo"],["Extensión de 6 trastes (1·_·2·3·_·4) · posición 1",7,"trabajo"],["Escala mayor de La en una cuerda · cuerda 3",7,"trabajo"],["Mayor · posición 5 · grupos de 4 descendentes · legato",8,"trabajo"],["Menor melódica · posición 2 · grupos de 3 · legato",8,"trabajo"],["Slide de 2 tonos con dedo 1 · cuerda 4",6,"trabajo"],["Trino 1-4 · cuerda 3 · seisillos",6,"rafaga"],["Roll ascendente 1-3-4 · cuerdas 6→1",5,"trabajo"]],
        B:[["Pedal con el dedo 3 · cuerda 3",6,"lento"],["Bend de 1½ tonos con dedo 3 · cuerda 1",7,"trabajo"],["Bend de ½ tono con dedo 1 hacia abajo · cuerda 3",6,"trabajo"],["Pre-bend y release · cuerda 3",7,"trabajo"],["Bend al unísono · cuerdas 4 y 3",7,"trabajo"],["Vibrato rítmico · dedo 1 · cuerda 2 · seisillos",7,"trabajo"],["Vibrato rítmico · dedo 2 · cuerda 3 · semicorcheas",7,"trabajo"],["Octavas en cuerdas 5 y 3 · patrón 3",7,"trabajo"],["Cejilla de Bm sostenida · 4 compases",6,"trabajo"]],
        C:[["Permutación 3-4-1-2 · cuerdas 1→6",6,"lento"],["Escala 3 nps · terceras descendentes · legato",8,"trabajo"],["2 nps en 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · legato",8,"trabajo"],["Tríada disminuida · forma 2 · subida y bajada · legato",7,"trabajo"],["Escala 3 nps · grupos de 4 descendentes · staccato",7,"trabajo"],["Dm7 ↔ G7 · cada tiempo",6,"trabajo"],["Pull-off a cuerda al aire · cuerda 3",6,"trabajo"],["Legato 1-2-3-4 · 6→1 y 4-3-2-1 · 1→6",6,"rafaga"],["Ska · acorde de La con cejilla en 5",6,"trabajo"]]}},
      {n:"Integración", w:[9,12], focus:"Frases completas de escala y arpegio, cuatriadas en todas sus formas y staccato rápido.", s:{
        A:[["Araña inversa 2-4 / 1-3 · posición 1",6,"lento"],["4 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · legato",8,"trabajo"],["arpegio de 6 cuerdas + 3 notas en la 1 · bajada y subida · legato",7,"trabajo"],["Mayor · posición 6 · terceras descendentes · legato",8,"trabajo"],["Menor armónica · posición 3 · grupos de 3 descendentes · legato",8,"trabajo"],["Pentatónica · las 5 cajas · terceras · staccato",7,"trabajo"],["Trino 3-4 · cuerda 1 · seisillos",5,"rafaga"],["Roll circular 1-4-2-4 · cuerdas 6→1",6,"trabajo"],["Vibrato rítmico · dedo 3 · cuerda 3 · seisillos",5,"trabajo"]],
        B:[["Pedal con el dedo 2 · cuerda 3",6,"lento"],["Salto de 7 trastes · cuerda 5",7,"trabajo"],["Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 1",7,"trabajo"],["Bend de 2 tonos con dedo 3 · cuerda 1",7,"trabajo"],["Vibrato sobre bend de 1 tono · cuerda 2",7,"trabajo"],["Bend y release en tresillos · cuerda 2",6,"trabajo"],["Línea con notas fantasma · cuerda 4 · patrón 2",7,"trabajo"],["A5 con cortes · patrón 4",7,"trabajo"],["Cejilla de F sostenida · 4 compases",6,"trabajo"]],
        C:[["Permutación 4-3-2-1 · cuerdas 6→1",6,"lento"],["m7 · forma 3 · solo bajada · legato",7,"trabajo"],["Maj7 · forma 3 · subida y bajada · legato",7,"trabajo"],["7 · forma 2 · bajada y subida · legato",7,"trabajo"],["Escala 3 nps · terceras · staccato",7,"trabajo"],["3 nps 4-3 + salto + 3 notas en la 1 · subida y bajada · legato",7,"trabajo"],["G7 ↔ Cmaj7 · cada tiempo",7,"trabajo"],["Bm ↔ D · cada tiempo",6,"trabajo"],["Legato 1-2-3-4 en seisillos de cuerda",6,"rafaga"]]}}
    ]},
  exp: {n:"Experto", weeks:12, days:5, min:60, deload:[4,8],
    who:"Dominas la mano izquierda de nivel IV y quieres lenguaje armónico de jazz.",
    goal:"Enclosures en legato y staccato sobre tríadas, cuatriadas y escala mayor, y voicings drop 2, drop 3, abiertos y shells con conducción de voces en ii–V–I.",
    phases:[
      {n:"Enclosures", w:[1, 4], focus:"Enclosures sobre tríadas y cuatriadas en legato y staccato, con aproximaciones diatónicas, cromáticas y alternadas.", s:{
        A:[["Permutación 1-2-3-4 · cuerdas 6→1",5,"lento"],["Tríada mayor · forma 1 · enclosure SD→IC · ascendente · legato",7,"trabajo"],["Tríada mayor · forma 1 · enclosure SD→IC · descendente · legato",7,"trabajo"],["Tríada mayor · forma 1 · enclosure IC→SD · ascendente · staccato",7,"trabajo"],["Maj7 · forma 2 · enclosure SD→IC · ascendente · legato",7,"trabajo"],["Maj7 · forma 2 · enclosure SD→IC · descendente · legato",7,"trabajo"],["m7 · forma 1 · enclosure IC→SD · ascendente · legato",7,"trabajo"]],
        B:[["Araña 1-3 / 2-4 · posición 1",5,"lento"],["Tríada menor · forma 2 · enclosure SD→IC · ascendente · legato",7,"trabajo"],["Tríada menor · forma 2 · enclosure SD→IC · descendente · legato",7,"trabajo"],["Tríada menor · forma 3 · enclosure SC→IC · ascendente · legato",7,"trabajo"],["Tríada menor · forma 3 · enclosure SC→IC · ascendente · staccato",7,"trabajo"],["7 · forma 1 · enclosure SD→ID · ascendente · legato",7,"trabajo"],["m7♭5 · forma 1 · enclosure ID→SD · ascendente · legato",7,"trabajo"]],
        C:[["Cromático con desplazamiento · posición 1",5,"lento"],["Tríada mayor · forma 3 · enclosure alterna SD→IC / IC→SD · ascendente · legato",7,"trabajo"],["Tríada mayor · forma 3 · enclosure alterna SD→IC / IC→SD · ascendente · staccato",7,"trabajo"],["Tríada mayor · forma 4 · enclosure alterna IC→SD / SD→IC · ascendente · legato",7,"trabajo"],["Tríada mayor · forma 4 · enclosure alterna IC→SD / SD→IC · ascendente · staccato",7,"trabajo"],["Maj7 · forma 3 · enclosure SD→2IC · ascendente · legato",7,"trabajo"],["m7 · forma 2 · enclosure ID→2SC · ascendente · legato",7,"trabajo"]]}},
      {n:"Voicings", w:[5, 8], focus:"Inversiones de drop 2, drop 3 y abiertos por grupos de cuerdas, y las cuatro formas de shell.", s:{
        A:[["ii–V–I en Do (Dm7 · G7 · Cmaj7) · cada tiempo",5,"lento"],["Cmaj7 · Drop 2 · cuerdas 4-3-2-1 · inversiones subiendo",6,"trabajo"],["Cmaj7 · Drop 2 · cuerdas 4-3-2-1 · inversiones bajando",6,"trabajo"],["Cm7 · Drop 2 · cuerdas 4-3-2-1 · inversiones subiendo",6,"trabajo"],["Cm7 · Drop 2 · cuerdas 4-3-2-1 · inversiones bajando",6,"trabajo"],["Cmaj7 · Drop 2 · cuerdas 5-4-3-2 · inversiones subiendo",6,"trabajo"],["Cmaj7 · Drop 2 · cuerdas 5-4-3-2 · inversiones bajando",6,"trabajo"],["Cm7 · Drop 2 · cuerdas 5-4-3-2 · inversiones subiendo",6,"trabajo"],["Cm7 · Drop 2 · cuerdas 5-4-3-2 · inversiones bajando",6,"trabajo"]],
        B:[["F ↔ Bb · cada tiempo",5,"lento"],["Cmaj7 · Drop 3 · cuerdas 6-4-3-2 · inversiones subiendo",6,"trabajo"],["Cmaj7 · Drop 3 · cuerdas 6-4-3-2 · inversiones bajando",6,"trabajo"],["Cm7 · Drop 3 · cuerdas 6-4-3-2 · inversiones subiendo",6,"trabajo"],["Cm7 · Drop 3 · cuerdas 6-4-3-2 · inversiones bajando",6,"trabajo"],["Cmaj7 · Drop 3 · cuerdas 5-3-2-1 · inversiones subiendo",6,"trabajo"],["Cmaj7 · Drop 3 · cuerdas 5-3-2-1 · inversiones bajando",6,"trabajo"],["Cmaj7 · Abierto (drop 2 y 4) · cuerdas 6-5-3-2 · inversiones subiendo",6,"trabajo"],["Cmaj7 · Abierto (drop 2 y 4) · cuerdas 6-5-3-2 · inversiones bajando",6,"trabajo"]],
        C:[["Cejilla de Bb · presionar y soltar",5,"lento"],["Cmaj7 · shells · las 4 formas",6,"trabajo"],["Cm7 · shells · las 4 formas",6,"trabajo"],["C7 · shells · las 4 formas",6,"trabajo"],["Cm7♭5 · shells · las 4 formas",6,"trabajo"],["Cmaj7 · Drop 2 · cuerdas 6-5-4-3 · inversiones subiendo",6,"trabajo"],["Cmaj7 · Drop 2 · cuerdas 6-5-4-3 · inversiones bajando",6,"trabajo"],["Cmaj7 · Abierto (drop 2 y 4) · cuerdas 5-4-2-1 · inversiones subiendo",6,"trabajo"],["Cmaj7 · Abierto (drop 2 y 4) · cuerdas 5-4-2-1 · inversiones bajando",6,"trabajo"]]}},
      {n:"Integración", w:[9, 12], focus:"ii–V–I mayor y menor con conducción de voces, familias mezcladas y enclosures sobre la escala.", s:{
        A:[["Permutación 4-1-3-2 · cuerdas 6→1",5,"lento"],["Mayor · posición 1 · enclosure SD→IC · ascendente · legato",7,"trabajo"],["Mayor · posición 1 · enclosure SD→IC · descendente · legato",7,"trabajo"],["Mayor · posición 3 · enclosure alterna SD→IC / IC→SD · ascendente · legato",7,"trabajo"],["ii–V–I mayor · Drop 2 · cuerdas 4-3-2-1 · desde Dm7/F",6,"trabajo"],["ii–V–I mayor · Drop 2 · cuerdas 4-3-2-1 · desde Dm7/A",6,"trabajo"],["ii–V–I mayor · shell → Drop 3 → Drop 2 · zona grave",6,"trabajo"],["ii–V–I mayor · shell → Drop 3 → Drop 2 · zona aguda",6,"trabajo"]],
        B:[["Araña 1-4 / 2-3 · posición 1",5,"lento"],["ii–V–I mayor · shells · desde la 6.ª cuerda",6,"trabajo"],["ii–V–I mayor · shells · desde la 5.ª cuerda",6,"trabajo"],["ii–V–i menor · shells · desde la 6.ª cuerda",6,"trabajo"],["ii–V–i menor · shells · desde la 5.ª cuerda",6,"trabajo"],["ii–V–i menor · Drop 2 · cuerdas 5-4-3-2 · desde Dm7♭5/C",6,"trabajo"],["ii–V–i menor · Drop 2 · cuerdas 5-4-3-2 · desde Dm7♭5",6,"trabajo"],["m7♭5 · forma 3 · enclosure SD→2IC · ascendente · legato",7,"trabajo"]],
        C:[["Pedal con el dedo 4 · cuerda 3",5,"lento"],["Mayor · posición 5 · enclosure alterna SC→IC / IC→SC · ascendente · legato",7,"trabajo"],["Mayor · posición 5 · enclosure alterna SC→IC / IC→SC · descendente · legato",7,"trabajo"],["ii–V–I mayor · Drop 3 → Drop 3 → Drop 2 · zona grave",6,"trabajo"],["ii–V–I mayor · Drop 3 → Drop 3 → Drop 2 · zona aguda",6,"trabajo"],["ii–V–i menor · Drop 3 · cuerdas 6-4-3-2 · desde Dm7♭5/A♭",6,"trabajo"],["ii–V–i menor · Drop 3 · cuerdas 6-4-3-2 · desde Dm7♭5/C",6,"trabajo"],["ii–V–I mayor · Abierto (drop 2 y 4) · cuerdas 6-5-3-2 · desde Dm7/F",6,"trabajo"]]}}
    ]}
};
const exByName = n => EX.find(e => e.name === n);
/* ======================= NUMERACIÓN FIJA =======================
   1000–1999: mapas del mástil compartidos con Dextra y Ambidextra (mismo número que D-xxxx).
   3000–3999: ejercicios propios de Sinistra. Un número nunca se reutiliza ni se cambia. */
const NUM = {"Permutación 1-2-3-4 · cuerdas 6→1":3000,"Permutación 1-2-3-4 · cuerdas 1→6":3001,"Permutación 1-2-4-3 · cuerdas 6→1":3002,"Permutación 1-2-4-3 · cuerdas 1→6":3003,"Permutación 1-3-2-4 · cuerdas 6→1":3004,"Permutación 1-3-2-4 · cuerdas 1→6":3005,"Permutación 1-3-4-2 · cuerdas 6→1":3006,"Permutación 1-3-4-2 · cuerdas 1→6":3007,"Permutación 1-4-2-3 · cuerdas 6→1":3008,"Permutación 1-4-2-3 · cuerdas 1→6":3009,"Permutación 1-4-3-2 · cuerdas 6→1":3010,"Permutación 1-4-3-2 · cuerdas 1→6":3011,"Permutación 2-1-3-4 · cuerdas 6→1":3012,"Permutación 2-1-3-4 · cuerdas 1→6":3013,"Permutación 2-1-4-3 · cuerdas 6→1":3014,"Permutación 2-1-4-3 · cuerdas 1→6":3015,"Permutación 2-3-1-4 · cuerdas 6→1":3016,"Permutación 2-3-1-4 · cuerdas 1→6":3017,"Permutación 2-3-4-1 · cuerdas 6→1":3018,"Permutación 2-3-4-1 · cuerdas 1→6":3019,"Permutación 2-4-1-3 · cuerdas 6→1":3020,"Permutación 2-4-1-3 · cuerdas 1→6":3021,"Permutación 2-4-3-1 · cuerdas 6→1":3022,"Permutación 2-4-3-1 · cuerdas 1→6":3023,"Permutación 3-1-2-4 · cuerdas 6→1":3024,"Permutación 3-1-2-4 · cuerdas 1→6":3025,"Permutación 3-1-4-2 · cuerdas 6→1":3026,"Permutación 3-1-4-2 · cuerdas 1→6":3027,"Permutación 3-2-1-4 · cuerdas 6→1":3028,"Permutación 3-2-1-4 · cuerdas 1→6":3029,"Permutación 3-2-4-1 · cuerdas 6→1":3030,"Permutación 3-2-4-1 · cuerdas 1→6":3031,"Permutación 3-4-1-2 · cuerdas 6→1":3032,"Permutación 3-4-1-2 · cuerdas 1→6":3033,"Permutación 3-4-2-1 · cuerdas 6→1":3034,"Permutación 3-4-2-1 · cuerdas 1→6":3035,"Permutación 4-1-2-3 · cuerdas 6→1":3036,"Permutación 4-1-2-3 · cuerdas 1→6":3037,"Permutación 4-1-3-2 · cuerdas 6→1":3038,"Permutación 4-1-3-2 · cuerdas 1→6":3039,"Permutación 4-2-1-3 · cuerdas 6→1":3040,"Permutación 4-2-1-3 · cuerdas 1→6":3041,"Permutación 4-2-3-1 · cuerdas 6→1":3042,"Permutación 4-2-3-1 · cuerdas 1→6":3043,"Permutación 4-3-1-2 · cuerdas 6→1":3044,"Permutación 4-3-1-2 · cuerdas 1→6":3045,"Permutación 4-3-2-1 · cuerdas 6→1":3046,"Permutación 4-3-2-1 · cuerdas 1→6":3047,"Araña 1-3 / 2-4 · posición 9":3048,"Araña 1-3 / 2-4 · posición 5":3049,"Araña 1-3 / 2-4 · posición 1":3050,"Araña 1-2 / 3-4 cruzada · posición 9":3051,"Araña 1-2 / 3-4 cruzada · posición 5":3052,"Araña 1-2 / 3-4 cruzada · posición 1":3053,"Araña 1-4 / 2-3 · posición 9":3054,"Araña 1-4 / 2-3 · posición 5":3055,"Araña 1-4 / 2-3 · posición 1":3056,"Araña inversa 2-4 / 1-3 · posición 9":3057,"Araña inversa 2-4 / 1-3 · posición 5":3058,"Araña inversa 2-4 / 1-3 · posición 1":3059,"Cromático con desplazamiento · posición 1":3060,"Cromático con desplazamiento · posición 5":3061,"Cromático en una cuerda · cuerda 3 · trastes 1→15":3062,"Cromático en una cuerda · cuerda 6 · trastes 1→15":3063,"Dedo 1 fijo · cuerda 3":3064,"Dedo 1 fijo · cuerda 1":3065,"Pedal con el dedo 2 · cuerda 3":3066,"Pedal con el dedo 2 · cuerda 1":3067,"Pedal con el dedo 3 · cuerda 3":3068,"Pedal con el dedo 3 · cuerda 1":3069,"Pedal con el dedo 4 · cuerda 3":3070,"Pedal con el dedo 4 · cuerda 1":3071,"Trino 1-2 · cuerda 3 · semicorcheas":3072,"Trino 1-2 · cuerda 3 · seisillos":3073,"Trino 1-2 · cuerda 1 · semicorcheas":3074,"Trino 1-2 · cuerda 1 · seisillos":3075,"Trino 1-3 · cuerda 3 · semicorcheas":3076,"Trino 1-3 · cuerda 3 · seisillos":3077,"Trino 1-3 · cuerda 1 · semicorcheas":3078,"Trino 1-3 · cuerda 1 · seisillos":3079,"Trino 2-3 · cuerda 3 · semicorcheas":3080,"Trino 2-3 · cuerda 3 · seisillos":3081,"Trino 2-3 · cuerda 1 · semicorcheas":3082,"Trino 2-3 · cuerda 1 · seisillos":3083,"Trino 1-4 · cuerda 3 · semicorcheas":3084,"Trino 1-4 · cuerda 3 · seisillos":3085,"Trino 1-4 · cuerda 1 · semicorcheas":3086,"Trino 1-4 · cuerda 1 · seisillos":3087,"Trino 2-4 · cuerda 3 · semicorcheas":3088,"Trino 2-4 · cuerda 3 · seisillos":3089,"Trino 2-4 · cuerda 1 · semicorcheas":3090,"Trino 2-4 · cuerda 1 · seisillos":3091,"Trino 3-4 · cuerda 3 · semicorcheas":3092,"Trino 3-4 · cuerda 3 · seisillos":3093,"Trino 3-4 · cuerda 1 · semicorcheas":3094,"Trino 3-4 · cuerda 1 · seisillos":3095,"Roll ascendente 1-2-4 · cuerda 3":3096,"Roll ascendente 1-2-4 · cuerdas 6→1":3097,"Roll ascendente 1-3-4 · cuerda 3":3098,"Roll ascendente 1-3-4 · cuerdas 6→1":3099,"Roll ascendente 1-2-3 · cuerda 3":3100,"Roll ascendente 1-2-3 · cuerdas 6→1":3101,"Roll ascendente 2-3-4 · cuerda 3":3102,"Roll ascendente 2-3-4 · cuerdas 6→1":3103,"Roll descendente 4-2-1 · cuerda 3":3104,"Roll descendente 4-2-1 · cuerdas 6→1":3105,"Roll descendente 4-3-1 · cuerda 3":3106,"Roll descendente 4-3-1 · cuerdas 6→1":3107,"Roll descendente 3-2-1 · cuerda 3":3108,"Roll descendente 3-2-1 · cuerdas 6→1":3109,"Roll descendente 4-3-2 · cuerda 3":3110,"Roll descendente 4-3-2 · cuerdas 6→1":3111,"Roll circular 1-2-4-2 · cuerda 3":3112,"Roll circular 1-2-4-2 · cuerdas 6→1":3113,"Roll circular 1-3-4-3 · cuerda 3":3114,"Roll circular 1-3-4-3 · cuerdas 6→1":3115,"Roll circular 1-4-2-4 · cuerda 3":3116,"Roll circular 1-4-2-4 · cuerdas 6→1":3117,"Pull-off a cuerda al aire · cuerda 1":3118,"Pull-off a cuerda al aire · cuerda 2":3119,"Pull-off a cuerda al aire · cuerda 3":3120,"Legato 1-2-3-4 · 6→1 y 4-3-2-1 · 1→6":3121,"Legato 1-2-3-4 en seisillos de cuerda":3122,"Extensión de 5 trastes (1·2·3·_·4) · posición 12":3123,"Extensión de 5 trastes (1·2·3·_·4) · posición 9":3124,"Extensión de 5 trastes (1·2·3·_·4) · posición 7":3125,"Extensión de 5 trastes (1·2·3·_·4) · posición 5":3126,"Extensión de 5 trastes (1·2·3·_·4) · posición 3":3127,"Extensión de 5 trastes (1·2·3·_·4) · posición 1":3128,"Extensión de 6 trastes (1·_·2·3·_·4) · posición 12":3129,"Extensión de 6 trastes (1·_·2·3·_·4) · posición 9":3130,"Extensión de 6 trastes (1·_·2·3·_·4) · posición 7":3131,"Extensión de 6 trastes (1·_·2·3·_·4) · posición 5":3132,"Extensión de 6 trastes (1·_·2·3·_·4) · posición 3":3133,"Extensión de 6 trastes (1·_·2·3·_·4) · posición 1":3134,"Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 12":3135,"Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 9":3136,"Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 7":3137,"Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 5":3138,"Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 3":3139,"Extensión de 7 trastes (1·_·2·_·3·_·4) · posición 1":3140,"Salto de 2 trastes · cuerda 2":3141,"Salto de 2 trastes · cuerda 5":3142,"Salto de 3 trastes · cuerda 2":3143,"Salto de 3 trastes · cuerda 5":3144,"Salto de 5 trastes · cuerda 2":3145,"Salto de 5 trastes · cuerda 5":3146,"Salto de 7 trastes · cuerda 2":3147,"Salto de 7 trastes · cuerda 5":3148,"Slide de 1 tono con dedo 1 · cuerda 3":3149,"Slide de 1 tono con dedo 1 · cuerda 1":3150,"Slide de 1 tono con dedo 2 · cuerda 3":3151,"Slide de 1 tono con dedo 2 · cuerda 1":3152,"Slide de 1 tono con dedo 3 · cuerda 3":3153,"Slide de 1 tono con dedo 3 · cuerda 1":3154,"Slide de 1 tono con dedo 4 · cuerda 3":3155,"Slide de 1 tono con dedo 4 · cuerda 1":3156,"Slide de 2 tonos con dedo 1 · cuerda 2":3157,"Slide de 2 tonos con dedo 1 · cuerda 4":3158,"Slide de 2 tonos con dedo 3 · cuerda 2":3159,"Slide de 2 tonos con dedo 3 · cuerda 4":3160,"Escala mayor de La en una cuerda · cuerda 1":3161,"Escala mayor de Mi en una cuerda · cuerda 2":3162,"Escala mayor de La en una cuerda · cuerda 3":3163,"Bend de ½ tono con dedo 3 · cuerda 3":3164,"Bend de ½ tono con dedo 3 · cuerda 2":3165,"Bend de ½ tono con dedo 3 · cuerda 1":3166,"Bend de 1 tono con dedo 3 · cuerda 3":3167,"Bend de 1 tono con dedo 3 · cuerda 2":3168,"Bend de 1 tono con dedo 3 · cuerda 1":3169,"Bend de 1½ tonos con dedo 3 · cuerda 3":3170,"Bend de 1½ tonos con dedo 3 · cuerda 2":3171,"Bend de 1½ tonos con dedo 3 · cuerda 1":3172,"Bend de 2 tonos con dedo 3 · cuerda 3":3173,"Bend de 2 tonos con dedo 3 · cuerda 2":3174,"Bend de 2 tonos con dedo 3 · cuerda 1":3175,"Bend de ½ tono con dedo 1 hacia abajo · cuerda 3":3176,"Bend de 1 tono con dedo 1 hacia abajo · cuerda 3":3177,"Bend y release en corcheas · cuerda 3":3178,"Bend y release en corcheas · cuerda 2":3179,"Bend y release en tresillos · cuerda 3":3180,"Bend y release en tresillos · cuerda 2":3181,"Pre-bend y release · cuerda 3":3182,"Pre-bend y release · cuerda 2":3183,"Bend al unísono · cuerdas 3 y 2":3184,"Bend al unísono · cuerdas 4 y 3":3185,"Vibrato rítmico · dedo 1 · cuerda 3 · corcheas":3186,"Vibrato rítmico · dedo 1 · cuerda 3 · tresillos":3187,"Vibrato rítmico · dedo 1 · cuerda 3 · semicorcheas":3188,"Vibrato rítmico · dedo 1 · cuerda 3 · seisillos":3189,"Vibrato rítmico · dedo 1 · cuerda 2 · corcheas":3190,"Vibrato rítmico · dedo 1 · cuerda 2 · tresillos":3191,"Vibrato rítmico · dedo 1 · cuerda 2 · semicorcheas":3192,"Vibrato rítmico · dedo 1 · cuerda 2 · seisillos":3193,"Vibrato rítmico · dedo 2 · cuerda 3 · corcheas":3194,"Vibrato rítmico · dedo 2 · cuerda 3 · tresillos":3195,"Vibrato rítmico · dedo 2 · cuerda 3 · semicorcheas":3196,"Vibrato rítmico · dedo 2 · cuerda 3 · seisillos":3197,"Vibrato rítmico · dedo 2 · cuerda 2 · corcheas":3198,"Vibrato rítmico · dedo 2 · cuerda 2 · tresillos":3199,"Vibrato rítmico · dedo 2 · cuerda 2 · semicorcheas":3200,"Vibrato rítmico · dedo 2 · cuerda 2 · seisillos":3201,"Vibrato rítmico · dedo 3 · cuerda 3 · corcheas":3202,"Vibrato rítmico · dedo 3 · cuerda 3 · tresillos":3203,"Vibrato rítmico · dedo 3 · cuerda 3 · semicorcheas":3204,"Vibrato rítmico · dedo 3 · cuerda 3 · seisillos":3205,"Vibrato rítmico · dedo 3 · cuerda 2 · corcheas":3206,"Vibrato rítmico · dedo 3 · cuerda 2 · tresillos":3207,"Vibrato rítmico · dedo 3 · cuerda 2 · semicorcheas":3208,"Vibrato rítmico · dedo 3 · cuerda 2 · seisillos":3209,"Vibrato sobre bend de 1 tono · cuerda 3":3210,"Vibrato sobre bend de 1 tono · cuerda 2":3211,"C ↔ G · cada 4 tiempos":3212,"C ↔ G · cada 2 tiempos":3213,"C ↔ G · cada tiempo":3214,"G ↔ D · cada 4 tiempos":3215,"G ↔ D · cada 2 tiempos":3216,"G ↔ D · cada tiempo":3217,"D ↔ A · cada 4 tiempos":3218,"D ↔ A · cada 2 tiempos":3219,"D ↔ A · cada tiempo":3220,"A ↔ E · cada 4 tiempos":3221,"A ↔ E · cada 2 tiempos":3222,"A ↔ E · cada tiempo":3223,"E ↔ Am · cada 4 tiempos":3224,"E ↔ Am · cada 2 tiempos":3225,"E ↔ Am · cada tiempo":3226,"Am ↔ Dm · cada 4 tiempos":3227,"Am ↔ Dm · cada 2 tiempos":3228,"Am ↔ Dm · cada tiempo":3229,"Dm ↔ G · cada 4 tiempos":3230,"Dm ↔ G · cada 2 tiempos":3231,"Dm ↔ G · cada tiempo":3232,"C ↔ Am · cada 4 tiempos":3233,"C ↔ Am · cada 2 tiempos":3234,"C ↔ Am · cada tiempo":3235,"G ↔ Em · cada 4 tiempos":3236,"G ↔ Em · cada 2 tiempos":3237,"G ↔ Em · cada tiempo":3238,"Em ↔ C · cada 4 tiempos":3239,"Em ↔ C · cada 2 tiempos":3240,"Em ↔ C · cada tiempo":3241,"D ↔ Em · cada 4 tiempos":3242,"D ↔ Em · cada 2 tiempos":3243,"D ↔ Em · cada tiempo":3244,"A ↔ D · cada 4 tiempos":3245,"A ↔ D · cada 2 tiempos":3246,"A ↔ D · cada tiempo":3247,"C ↔ F · cada 4 tiempos":3248,"C ↔ F · cada 2 tiempos":3249,"C ↔ F · cada tiempo":3250,"F ↔ G · cada 4 tiempos":3251,"F ↔ G · cada 2 tiempos":3252,"F ↔ G · cada tiempo":3253,"Am ↔ F · cada 4 tiempos":3254,"Am ↔ F · cada 2 tiempos":3255,"Am ↔ F · cada tiempo":3256,"Bm ↔ G · cada 4 tiempos":3257,"Bm ↔ G · cada 2 tiempos":3258,"Bm ↔ G · cada tiempo":3259,"Bm ↔ D · cada 4 tiempos":3260,"Bm ↔ D · cada 2 tiempos":3261,"Bm ↔ D · cada tiempo":3262,"F ↔ Bb · cada 4 tiempos":3263,"F ↔ Bb · cada 2 tiempos":3264,"F ↔ Bb · cada tiempo":3265,"Dm7 ↔ G7 · cada 4 tiempos":3266,"Dm7 ↔ G7 · cada 2 tiempos":3267,"Dm7 ↔ G7 · cada tiempo":3268,"G7 ↔ Cmaj7 · cada 4 tiempos":3269,"G7 ↔ Cmaj7 · cada 2 tiempos":3270,"G7 ↔ Cmaj7 · cada tiempo":3271,"ii–V–I en Do (Dm7 · G7 · Cmaj7) · cada 4 tiempos":3272,"ii–V–I en Do (Dm7 · G7 · Cmaj7) · cada 2 tiempos":3273,"ii–V–I en Do (Dm7 · G7 · Cmaj7) · cada tiempo":3274,"Cejilla de F sostenida · 4 compases":3275,"Cejilla de F · presionar y soltar":3276,"Cejilla de Bm sostenida · 4 compases":3277,"Cejilla de Bm · presionar y soltar":3278,"Cejilla de Bb sostenida · 4 compases":3279,"Cejilla de Bb · presionar y soltar":3280,"Acorde de C arpegiado · todas las cuerdas suenan":3281,"Acorde de G arpegiado · todas las cuerdas suenan":3282,"Acorde de D arpegiado · todas las cuerdas suenan":3283,"Acorde de Am arpegiado · todas las cuerdas suenan":3284,"Acorde de F arpegiado · todas las cuerdas suenan":3285,"A5 con cortes · patrón 1":3286,"A5 con cortes · patrón 2":3287,"A5 con cortes · patrón 3":3288,"A5 con cortes · patrón 4":3289,"D5 con cortes · patrón 1":3290,"D5 con cortes · patrón 2":3291,"D5 con cortes · patrón 3":3292,"D5 con cortes · patrón 4":3293,"Ska · acorde de La con cejilla en 5":3294,"Reggae · acorde de La con cejilla en 5":3295,"Funk 16 · acorde de La con cejilla en 5":3296,"Staccato en negras · acorde de La con cejilla en 5":3297,"Línea con notas fantasma · cuerda 4 · patrón 1":3298,"Línea con notas fantasma · cuerda 4 · patrón 2":3299,"Línea con notas fantasma · cuerda 4 · patrón 3":3300,"Línea con notas fantasma · cuerda 5 · patrón 1":3301,"Línea con notas fantasma · cuerda 5 · patrón 2":3302,"Línea con notas fantasma · cuerda 5 · patrón 3":3303,"Octavas en cuerdas 6 y 4 · patrón 1":3304,"Octavas en cuerdas 6 y 4 · patrón 2":3305,"Octavas en cuerdas 6 y 4 · patrón 3":3306,"Octavas en cuerdas 5 y 3 · patrón 1":3307,"Octavas en cuerdas 5 y 3 · patrón 2":3308,"Octavas en cuerdas 5 y 3 · patrón 3":3309,"Mayor · posición 1 · subida y bajada · legato":1000,"Mayor · posición 1 · subida y bajada · staccato":1001,"Mayor · posición 1 · grupos de 3 · legato":1002,"Mayor · posición 1 · grupos de 3 · staccato":1003,"Mayor · posición 1 · grupos de 4 · legato":1004,"Mayor · posición 1 · grupos de 4 · staccato":1005,"Mayor · posición 1 · terceras · legato":1006,"Mayor · posición 1 · terceras · staccato":1007,"Mayor · posición 1 · bajada y subida · legato":1008,"Mayor · posición 1 · bajada y subida · staccato":1009,"Mayor · posición 1 · solo bajada · legato":1010,"Mayor · posición 1 · solo bajada · staccato":1011,"Mayor · posición 1 · grupos de 3 descendentes · legato":1012,"Mayor · posición 1 · grupos de 3 descendentes · staccato":1013,"Mayor · posición 1 · grupos de 4 descendentes · legato":1014,"Mayor · posición 1 · grupos de 4 descendentes · staccato":1015,"Mayor · posición 1 · terceras descendentes · legato":1016,"Mayor · posición 2 · subida y bajada · legato":1017,"Mayor · posición 2 · subida y bajada · staccato":1018,"Mayor · posición 2 · grupos de 3 · legato":1019,"Mayor · posición 2 · grupos de 3 · staccato":1020,"Mayor · posición 2 · grupos de 4 · legato":1021,"Mayor · posición 2 · grupos de 4 · staccato":1022,"Mayor · posición 2 · terceras · legato":1023,"Mayor · posición 2 · terceras · staccato":1024,"Mayor · posición 2 · bajada y subida · legato":1025,"Mayor · posición 2 · bajada y subida · staccato":1026,"Mayor · posición 2 · solo bajada · legato":1027,"Mayor · posición 2 · solo bajada · staccato":1028,"Mayor · posición 2 · grupos de 3 descendentes · legato":1029,"Mayor · posición 2 · grupos de 3 descendentes · staccato":1030,"Mayor · posición 2 · grupos de 4 descendentes · legato":1031,"Mayor · posición 2 · grupos de 4 descendentes · staccato":1032,"Mayor · posición 2 · terceras descendentes · legato":1033,"Mayor · posición 3 · subida y bajada · legato":1034,"Mayor · posición 3 · subida y bajada · staccato":1035,"Mayor · posición 3 · grupos de 3 · legato":1036,"Mayor · posición 3 · grupos de 3 · staccato":1037,"Mayor · posición 3 · grupos de 4 · legato":1038,"Mayor · posición 3 · grupos de 4 · staccato":1039,"Mayor · posición 3 · terceras · legato":1040,"Mayor · posición 3 · terceras · staccato":1041,"Mayor · posición 3 · bajada y subida · legato":1042,"Mayor · posición 3 · bajada y subida · staccato":1043,"Mayor · posición 3 · solo bajada · legato":1044,"Mayor · posición 3 · solo bajada · staccato":1045,"Mayor · posición 3 · grupos de 3 descendentes · legato":1046,"Mayor · posición 3 · grupos de 3 descendentes · staccato":1047,"Mayor · posición 3 · grupos de 4 descendentes · legato":1048,"Mayor · posición 3 · grupos de 4 descendentes · staccato":1049,"Mayor · posición 3 · terceras descendentes · legato":1050,"Mayor · posición 4 · subida y bajada · legato":1051,"Mayor · posición 4 · subida y bajada · staccato":1052,"Mayor · posición 4 · grupos de 3 · legato":1053,"Mayor · posición 4 · grupos de 3 · staccato":1054,"Mayor · posición 4 · grupos de 4 · legato":1055,"Mayor · posición 4 · grupos de 4 · staccato":1056,"Mayor · posición 4 · terceras · legato":1057,"Mayor · posición 4 · terceras · staccato":1058,"Mayor · posición 4 · bajada y subida · legato":1059,"Mayor · posición 4 · bajada y subida · staccato":1060,"Mayor · posición 4 · solo bajada · legato":1061,"Mayor · posición 4 · solo bajada · staccato":1062,"Mayor · posición 4 · grupos de 3 descendentes · legato":1063,"Mayor · posición 4 · grupos de 3 descendentes · staccato":1064,"Mayor · posición 4 · grupos de 4 descendentes · legato":1065,"Mayor · posición 4 · grupos de 4 descendentes · staccato":1066,"Mayor · posición 4 · terceras descendentes · legato":1067,"Mayor · posición 5 · subida y bajada · legato":1068,"Mayor · posición 5 · subida y bajada · staccato":1069,"Mayor · posición 5 · grupos de 3 · legato":1070,"Mayor · posición 5 · grupos de 3 · staccato":1071,"Mayor · posición 5 · grupos de 4 · legato":1072,"Mayor · posición 5 · grupos de 4 · staccato":1073,"Mayor · posición 5 · terceras · legato":1074,"Mayor · posición 5 · terceras · staccato":1075,"Mayor · posición 5 · bajada y subida · legato":1076,"Mayor · posición 5 · bajada y subida · staccato":1077,"Mayor · posición 5 · solo bajada · legato":1078,"Mayor · posición 5 · solo bajada · staccato":1079,"Mayor · posición 5 · grupos de 3 descendentes · legato":1080,"Mayor · posición 5 · grupos de 3 descendentes · staccato":1081,"Mayor · posición 5 · grupos de 4 descendentes · legato":1082,"Mayor · posición 5 · grupos de 4 descendentes · staccato":1083,"Mayor · posición 5 · terceras descendentes · legato":1084,"Mayor · posición 6 · subida y bajada · legato":1085,"Mayor · posición 6 · subida y bajada · staccato":1086,"Mayor · posición 6 · grupos de 3 · legato":1087,"Mayor · posición 6 · grupos de 3 · staccato":1088,"Mayor · posición 6 · grupos de 4 · legato":1089,"Mayor · posición 6 · grupos de 4 · staccato":1090,"Mayor · posición 6 · terceras · legato":1091,"Mayor · posición 6 · terceras · staccato":1092,"Mayor · posición 6 · bajada y subida · legato":1093,"Mayor · posición 6 · bajada y subida · staccato":1094,"Mayor · posición 6 · solo bajada · legato":1095,"Mayor · posición 6 · solo bajada · staccato":1096,"Mayor · posición 6 · grupos de 3 descendentes · legato":1097,"Mayor · posición 6 · grupos de 3 descendentes · staccato":1098,"Mayor · posición 6 · grupos de 4 descendentes · legato":1099,"Mayor · posición 6 · grupos de 4 descendentes · staccato":1100,"Mayor · posición 6 · terceras descendentes · legato":1101,"Pentatónica · las 5 cajas · subida y bajada · legato":1102,"Pentatónica · las 5 cajas · grupos de 3 · legato":1103,"Pentatónica · las 5 cajas · grupos de 3 · staccato":1104,"Pentatónica · las 5 cajas · grupos de 4 · legato":1105,"Pentatónica · las 5 cajas · grupos de 4 · staccato":1106,"Pentatónica · las 5 cajas · terceras · legato":1107,"Pentatónica · las 5 cajas · terceras · staccato":1108,"Pentatónica · las 5 cajas · bajada y subida · legato":1109,"Pentatónica · las 5 cajas · bajada y subida · staccato":1110,"Pentatónica · las 5 cajas · solo bajada · legato":1111,"Pentatónica · las 5 cajas · solo bajada · staccato":1112,"Pentatónica · las 5 cajas · grupos de 3 descendentes · legato":1113,"Pentatónica · las 5 cajas · grupos de 3 descendentes · staccato":1114,"Pentatónica · las 5 cajas · grupos de 4 descendentes · legato":1115,"Pentatónica · las 5 cajas · grupos de 4 descendentes · staccato":1116,"Pentatónica · las 5 cajas · terceras descendentes · legato":1117,"Menor armónica · posición 1 · subida y bajada · legato":1118,"Menor armónica · posición 1 · subida y bajada · staccato":1119,"Menor armónica · posición 1 · grupos de 3 · legato":1120,"Menor armónica · posición 1 · grupos de 3 · staccato":1121,"Menor armónica · posición 1 · bajada y subida · legato":1122,"Menor armónica · posición 1 · bajada y subida · staccato":1123,"Menor armónica · posición 1 · grupos de 3 descendentes · legato":1124,"Menor armónica · posición 1 · grupos de 3 descendentes · staccato":1125,"Menor armónica · posición 2 · subida y bajada · legato":1126,"Menor armónica · posición 2 · subida y bajada · staccato":1127,"Menor armónica · posición 2 · grupos de 3 · legato":1128,"Menor armónica · posición 2 · grupos de 3 · staccato":1129,"Menor armónica · posición 2 · bajada y subida · legato":1130,"Menor armónica · posición 2 · bajada y subida · staccato":1131,"Menor armónica · posición 2 · grupos de 3 descendentes · legato":1132,"Menor armónica · posición 2 · grupos de 3 descendentes · staccato":1133,"Menor armónica · posición 3 · subida y bajada · legato":1134,"Menor armónica · posición 3 · subida y bajada · staccato":1135,"Menor armónica · posición 3 · grupos de 3 · legato":1136,"Menor armónica · posición 3 · grupos de 3 · staccato":1137,"Menor armónica · posición 3 · bajada y subida · legato":1138,"Menor armónica · posición 3 · bajada y subida · staccato":1139,"Menor armónica · posición 3 · grupos de 3 descendentes · legato":1140,"Menor armónica · posición 3 · grupos de 3 descendentes · staccato":1141,"Menor armónica · posición 4 · subida y bajada · legato":1142,"Menor armónica · posición 4 · subida y bajada · staccato":1143,"Menor armónica · posición 4 · grupos de 3 · legato":1144,"Menor armónica · posición 4 · grupos de 3 · staccato":1145,"Menor armónica · posición 4 · bajada y subida · legato":1146,"Menor armónica · posición 4 · bajada y subida · staccato":1147,"Menor armónica · posición 4 · grupos de 3 descendentes · legato":1148,"Menor armónica · posición 4 · grupos de 3 descendentes · staccato":1149,"Menor armónica · posición 5 · subida y bajada · legato":1150,"Menor armónica · posición 5 · subida y bajada · staccato":1151,"Menor armónica · posición 5 · grupos de 3 · legato":1152,"Menor armónica · posición 5 · grupos de 3 · staccato":1153,"Menor armónica · posición 5 · bajada y subida · legato":1154,"Menor armónica · posición 5 · bajada y subida · staccato":1155,"Menor armónica · posición 5 · grupos de 3 descendentes · legato":1156,"Menor armónica · posición 5 · grupos de 3 descendentes · staccato":1157,"Menor armónica · posición 6 · subida y bajada · legato":1158,"Menor armónica · posición 6 · subida y bajada · staccato":1159,"Menor armónica · posición 6 · grupos de 3 · legato":1160,"Menor armónica · posición 6 · grupos de 3 · staccato":1161,"Menor armónica · posición 6 · bajada y subida · legato":1162,"Menor armónica · posición 6 · bajada y subida · staccato":1163,"Menor armónica · posición 6 · grupos de 3 descendentes · legato":1164,"Menor armónica · posición 6 · grupos de 3 descendentes · staccato":1165,"Menor armónica · posición 7 · subida y bajada · legato":1166,"Menor armónica · posición 7 · subida y bajada · staccato":1167,"Menor armónica · posición 7 · grupos de 3 · legato":1168,"Menor armónica · posición 7 · grupos de 3 · staccato":1169,"Menor armónica · posición 7 · bajada y subida · legato":1170,"Menor armónica · posición 7 · bajada y subida · staccato":1171,"Menor armónica · posición 7 · grupos de 3 descendentes · legato":1172,"Menor armónica · posición 7 · grupos de 3 descendentes · staccato":1173,"Menor melódica · posición 1 · subida y bajada · legato":1174,"Menor melódica · posición 1 · subida y bajada · staccato":1175,"Menor melódica · posición 1 · grupos de 3 · legato":1176,"Menor melódica · posición 1 · grupos de 3 · staccato":1177,"Menor melódica · posición 1 · bajada y subida · legato":1178,"Menor melódica · posición 1 · bajada y subida · staccato":1179,"Menor melódica · posición 1 · grupos de 3 descendentes · legato":1180,"Menor melódica · posición 1 · grupos de 3 descendentes · staccato":1181,"Menor melódica · posición 2 · subida y bajada · legato":1182,"Menor melódica · posición 2 · subida y bajada · staccato":1183,"Menor melódica · posición 2 · grupos de 3 · legato":1184,"Menor melódica · posición 2 · grupos de 3 · staccato":1185,"Menor melódica · posición 2 · bajada y subida · legato":1186,"Menor melódica · posición 2 · bajada y subida · staccato":1187,"Menor melódica · posición 2 · grupos de 3 descendentes · legato":1188,"Menor melódica · posición 2 · grupos de 3 descendentes · staccato":1189,"Menor melódica · posición 3 · subida y bajada · legato":1190,"Menor melódica · posición 3 · subida y bajada · staccato":1191,"Menor melódica · posición 3 · grupos de 3 · legato":1192,"Menor melódica · posición 3 · grupos de 3 · staccato":1193,"Menor melódica · posición 3 · bajada y subida · legato":1194,"Menor melódica · posición 3 · grupos de 3 descendentes · legato":1195,"Menor melódica · posición 4 · subida y bajada · legato":1196,"Menor melódica · posición 4 · subida y bajada · staccato":1197,"Menor melódica · posición 4 · grupos de 3 · legato":1198,"Menor melódica · posición 4 · grupos de 3 · staccato":1199,"Menor melódica · posición 4 · bajada y subida · legato":1200,"Menor melódica · posición 4 · bajada y subida · staccato":1201,"Menor melódica · posición 4 · grupos de 3 descendentes · legato":1202,"Menor melódica · posición 4 · grupos de 3 descendentes · staccato":1203,"Menor melódica · posición 5 · subida y bajada · legato":1204,"Menor melódica · posición 5 · subida y bajada · staccato":1205,"Menor melódica · posición 5 · grupos de 3 · legato":1206,"Menor melódica · posición 5 · grupos de 3 · staccato":1207,"Menor melódica · posición 5 · bajada y subida · legato":1208,"Menor melódica · posición 5 · bajada y subida · staccato":1209,"Menor melódica · posición 5 · grupos de 3 descendentes · legato":1210,"Menor melódica · posición 5 · grupos de 3 descendentes · staccato":1211,"Menor melódica · posición 6 · subida y bajada · legato":1212,"Menor melódica · posición 6 · subida y bajada · staccato":1213,"Menor melódica · posición 6 · grupos de 3 · legato":1214,"Menor melódica · posición 6 · grupos de 3 · staccato":1215,"Menor melódica · posición 6 · bajada y subida · legato":1216,"Menor melódica · posición 6 · bajada y subida · staccato":1217,"Menor melódica · posición 6 · grupos de 3 descendentes · legato":1218,"Menor melódica · posición 6 · grupos de 3 descendentes · staccato":1219,"Menor melódica · posición 7 · subida y bajada · legato":1220,"Menor melódica · posición 7 · subida y bajada · staccato":1221,"Menor melódica · posición 7 · grupos de 3 · legato":1222,"Menor melódica · posición 7 · grupos de 3 · staccato":1223,"Menor melódica · posición 7 · bajada y subida · legato":1224,"Menor melódica · posición 7 · bajada y subida · staccato":1225,"Menor melódica · posición 7 · grupos de 3 descendentes · legato":1226,"Menor melódica · posición 7 · grupos de 3 descendentes · staccato":1227,"Escala 3 nps · subida y bajada · legato":1228,"Escala 3 nps · subida y bajada · staccato":1229,"Escala 3 nps · grupos de 3 · legato":1230,"Escala 3 nps · grupos de 3 · staccato":1231,"Escala 3 nps · grupos de 4 · legato":1232,"Escala 3 nps · grupos de 4 · staccato":1233,"Escala 3 nps · terceras · legato":1234,"Escala 3 nps · terceras · staccato":1235,"Escala 3 nps · bajada y subida · legato":1236,"Escala 3 nps · bajada y subida · staccato":1237,"Escala 3 nps · solo bajada · legato":1238,"Escala 3 nps · solo bajada · staccato":1239,"Escala 3 nps · grupos de 3 descendentes · legato":1240,"Escala 3 nps · grupos de 3 descendentes · staccato":1241,"Escala 3 nps · grupos de 4 descendentes · legato":1242,"Escala 3 nps · grupos de 4 descendentes · staccato":1243,"Escala 3 nps · terceras descendentes · legato":1244,"Tríada mayor · forma 1 · subida y bajada · staccato":1245,"Tríada mayor · forma 1 · subida y bajada · legato":1246,"Tríada mayor · forma 1 · bajada y subida · staccato":1247,"Tríada mayor · forma 1 · bajada y subida · legato":1248,"Tríada mayor · forma 1 · solo bajada · staccato":1249,"Tríada mayor · forma 1 · solo bajada · legato":1250,"Tríada mayor · forma 2 · subida y bajada · staccato":1251,"Tríada mayor · forma 2 · subida y bajada · legato":1252,"Tríada mayor · forma 2 · bajada y subida · staccato":1253,"Tríada mayor · forma 2 · bajada y subida · legato":1254,"Tríada mayor · forma 2 · solo bajada · staccato":1255,"Tríada mayor · forma 2 · solo bajada · legato":1256,"Tríada mayor · forma 3 · subida y bajada · staccato":1257,"Tríada mayor · forma 3 · subida y bajada · legato":1258,"Tríada mayor · forma 3 · bajada y subida · staccato":1259,"Tríada mayor · forma 3 · bajada y subida · legato":1260,"Tríada mayor · forma 3 · solo bajada · staccato":1261,"Tríada mayor · forma 3 · solo bajada · legato":1262,"Tríada mayor · forma 4 · subida y bajada · staccato":1263,"Tríada mayor · forma 4 · subida y bajada · legato":1264,"Tríada mayor · forma 4 · bajada y subida · staccato":1265,"Tríada mayor · forma 4 · bajada y subida · legato":1266,"Tríada mayor · forma 4 · solo bajada · staccato":1267,"Tríada mayor · forma 4 · solo bajada · legato":1268,"Tríada mayor · forma 5 · subida y bajada · staccato":1269,"Tríada mayor · forma 5 · subida y bajada · legato":1270,"Tríada mayor · forma 5 · bajada y subida · staccato":1271,"Tríada mayor · forma 5 · bajada y subida · legato":1272,"Tríada mayor · forma 5 · solo bajada · staccato":1273,"Tríada mayor · forma 5 · solo bajada · legato":1274,"Tríada mayor · forma 6 · subida y bajada · staccato":1275,"Tríada mayor · forma 6 · subida y bajada · legato":1276,"Tríada mayor · forma 6 · bajada y subida · staccato":1277,"Tríada mayor · forma 6 · bajada y subida · legato":1278,"Tríada mayor · forma 6 · solo bajada · staccato":1279,"Tríada mayor · forma 6 · solo bajada · legato":1280,"Tríada menor · forma 1 · subida y bajada · staccato":1281,"Tríada menor · forma 1 · subida y bajada · legato":1282,"Tríada menor · forma 1 · bajada y subida · staccato":1283,"Tríada menor · forma 1 · bajada y subida · legato":1284,"Tríada menor · forma 1 · solo bajada · staccato":1285,"Tríada menor · forma 1 · solo bajada · legato":1286,"Tríada menor · forma 2 · subida y bajada · staccato":1287,"Tríada menor · forma 2 · subida y bajada · legato":1288,"Tríada menor · forma 2 · bajada y subida · staccato":1289,"Tríada menor · forma 2 · bajada y subida · legato":1290,"Tríada menor · forma 2 · solo bajada · staccato":1291,"Tríada menor · forma 2 · solo bajada · legato":1292,"Tríada menor · forma 3 · subida y bajada · staccato":1293,"Tríada menor · forma 3 · subida y bajada · legato":1294,"Tríada menor · forma 3 · bajada y subida · staccato":1295,"Tríada menor · forma 3 · bajada y subida · legato":1296,"Tríada menor · forma 3 · solo bajada · staccato":1297,"Tríada menor · forma 3 · solo bajada · legato":1298,"Tríada menor · forma 4 · subida y bajada · staccato":1299,"Tríada menor · forma 4 · subida y bajada · legato":1300,"Tríada menor · forma 4 · bajada y subida · staccato":1301,"Tríada menor · forma 4 · bajada y subida · legato":1302,"Tríada menor · forma 4 · solo bajada · staccato":1303,"Tríada menor · forma 4 · solo bajada · legato":1304,"Tríada menor · forma 5 · subida y bajada · staccato":1305,"Tríada menor · forma 5 · subida y bajada · legato":1306,"Tríada menor · forma 5 · bajada y subida · staccato":1307,"Tríada menor · forma 5 · bajada y subida · legato":1308,"Tríada menor · forma 5 · solo bajada · staccato":1309,"Tríada menor · forma 5 · solo bajada · legato":1310,"Tríada menor · forma 6 · subida y bajada · staccato":1311,"Tríada menor · forma 6 · subida y bajada · legato":1312,"Tríada menor · forma 6 · bajada y subida · staccato":1313,"Tríada menor · forma 6 · bajada y subida · legato":1314,"Tríada menor · forma 6 · solo bajada · staccato":1315,"Tríada menor · forma 6 · solo bajada · legato":1316,"Tríada disminuida · forma 1 · subida y bajada · staccato":1317,"Tríada disminuida · forma 1 · subida y bajada · legato":1318,"Tríada disminuida · forma 1 · bajada y subida · staccato":1319,"Tríada disminuida · forma 1 · bajada y subida · legato":1320,"Tríada disminuida · forma 1 · solo bajada · staccato":1321,"Tríada disminuida · forma 1 · solo bajada · legato":1322,"Tríada disminuida · forma 2 · subida y bajada · staccato":1323,"Tríada disminuida · forma 2 · subida y bajada · legato":1324,"Tríada disminuida · forma 2 · bajada y subida · staccato":1325,"Tríada disminuida · forma 2 · bajada y subida · legato":1326,"Tríada disminuida · forma 2 · solo bajada · staccato":1327,"Tríada disminuida · forma 2 · solo bajada · legato":1328,"Tríada disminuida · forma 3 · subida y bajada · staccato":1329,"Tríada disminuida · forma 3 · subida y bajada · legato":1330,"Tríada disminuida · forma 3 · bajada y subida · staccato":1331,"Tríada disminuida · forma 3 · bajada y subida · legato":1332,"Tríada disminuida · forma 3 · solo bajada · staccato":1333,"Tríada disminuida · forma 3 · solo bajada · legato":1334,"Tríada disminuida · forma 4 · subida y bajada · staccato":1335,"Tríada disminuida · forma 4 · subida y bajada · legato":1336,"Tríada disminuida · forma 4 · bajada y subida · staccato":1337,"Tríada disminuida · forma 4 · bajada y subida · legato":1338,"Tríada disminuida · forma 4 · solo bajada · staccato":1339,"Tríada disminuida · forma 4 · solo bajada · legato":1340,"Tríada disminuida · forma 5 · subida y bajada · staccato":1341,"Tríada disminuida · forma 5 · subida y bajada · legato":1342,"Tríada disminuida · forma 5 · bajada y subida · staccato":1343,"Tríada disminuida · forma 5 · bajada y subida · legato":1344,"Tríada disminuida · forma 5 · solo bajada · staccato":1345,"Tríada disminuida · forma 5 · solo bajada · legato":1346,"Tríada disminuida · forma 6 · subida y bajada · staccato":1347,"Tríada disminuida · forma 6 · subida y bajada · legato":1348,"Tríada disminuida · forma 6 · bajada y subida · staccato":1349,"Tríada disminuida · forma 6 · bajada y subida · legato":1350,"Tríada disminuida · forma 6 · solo bajada · staccato":1351,"Tríada disminuida · forma 6 · solo bajada · legato":1352,"Tríada disminuida · forma 7 · subida y bajada · staccato":1353,"Tríada disminuida · forma 7 · subida y bajada · legato":1354,"Tríada disminuida · forma 7 · bajada y subida · staccato":1355,"Tríada disminuida · forma 7 · bajada y subida · legato":1356,"Tríada disminuida · forma 7 · solo bajada · staccato":1357,"Tríada disminuida · forma 7 · solo bajada · legato":1358,"Tríada disminuida · forma 8 · subida y bajada · staccato":1359,"Tríada disminuida · forma 8 · subida y bajada · legato":1360,"Tríada disminuida · forma 8 · bajada y subida · staccato":1361,"Tríada disminuida · forma 8 · bajada y subida · legato":1362,"Tríada disminuida · forma 8 · solo bajada · staccato":1363,"Tríada disminuida · forma 8 · solo bajada · legato":1364,"Tríada disminuida · forma 9 · subida y bajada · staccato":1365,"Tríada disminuida · forma 9 · subida y bajada · legato":1366,"Tríada disminuida · forma 9 · bajada y subida · staccato":1367,"Tríada disminuida · forma 9 · bajada y subida · legato":1368,"Tríada disminuida · forma 9 · solo bajada · staccato":1369,"Tríada disminuida · forma 9 · solo bajada · legato":1370,"Maj7 · forma 1 · subida y bajada · staccato":1371,"Maj7 · forma 1 · subida y bajada · legato":1372,"Maj7 · forma 1 · bajada y subida · staccato":1373,"Maj7 · forma 1 · bajada y subida · legato":1374,"Maj7 · forma 1 · solo bajada · staccato":1375,"Maj7 · forma 1 · solo bajada · legato":1376,"Maj7 · forma 2 · subida y bajada · staccato":1377,"Maj7 · forma 2 · subida y bajada · legato":1378,"Maj7 · forma 2 · bajada y subida · staccato":1379,"Maj7 · forma 2 · bajada y subida · legato":1380,"Maj7 · forma 2 · solo bajada · staccato":1381,"Maj7 · forma 2 · solo bajada · legato":1382,"Maj7 · forma 3 · subida y bajada · staccato":1383,"Maj7 · forma 3 · subida y bajada · legato":1384,"Maj7 · forma 3 · bajada y subida · staccato":1385,"Maj7 · forma 3 · bajada y subida · legato":1386,"Maj7 · forma 3 · solo bajada · staccato":1387,"Maj7 · forma 3 · solo bajada · legato":1388,"Maj7 · forma 4 · subida y bajada · staccato":1389,"Maj7 · forma 4 · subida y bajada · legato":1390,"Maj7 · forma 4 · bajada y subida · staccato":1391,"Maj7 · forma 4 · bajada y subida · legato":1392,"Maj7 · forma 4 · solo bajada · staccato":1393,"Maj7 · forma 4 · solo bajada · legato":1394,"Maj7 · forma 5 · subida y bajada · staccato":1395,"Maj7 · forma 5 · subida y bajada · legato":1396,"Maj7 · forma 5 · bajada y subida · staccato":1397,"Maj7 · forma 5 · bajada y subida · legato":1398,"Maj7 · forma 5 · solo bajada · staccato":1399,"Maj7 · forma 5 · solo bajada · legato":1400,"Maj7 · forma 6 · subida y bajada · staccato":1401,"Maj7 · forma 6 · subida y bajada · legato":1402,"Maj7 · forma 6 · bajada y subida · staccato":1403,"Maj7 · forma 6 · bajada y subida · legato":1404,"Maj7 · forma 6 · solo bajada · staccato":1405,"Maj7 · forma 6 · solo bajada · legato":1406,"Maj7 · forma 7 · subida y bajada · staccato":1407,"Maj7 · forma 7 · subida y bajada · legato":1408,"Maj7 · forma 7 · bajada y subida · staccato":1409,"Maj7 · forma 7 · bajada y subida · legato":1410,"Maj7 · forma 7 · solo bajada · staccato":1411,"Maj7 · forma 7 · solo bajada · legato":1412,"Maj7 · forma 8 · subida y bajada · staccato":1413,"Maj7 · forma 8 · subida y bajada · legato":1414,"Maj7 · forma 8 · bajada y subida · staccato":1415,"Maj7 · forma 8 · bajada y subida · legato":1416,"Maj7 · forma 8 · solo bajada · staccato":1417,"Maj7 · forma 8 · solo bajada · legato":1418,"m7 · forma 1 · subida y bajada · staccato":1419,"m7 · forma 1 · subida y bajada · legato":1420,"m7 · forma 1 · bajada y subida · staccato":1421,"m7 · forma 1 · bajada y subida · legato":1422,"m7 · forma 1 · solo bajada · staccato":1423,"m7 · forma 1 · solo bajada · legato":1424,"m7 · forma 2 · subida y bajada · staccato":1425,"m7 · forma 2 · subida y bajada · legato":1426,"m7 · forma 2 · bajada y subida · staccato":1427,"m7 · forma 2 · bajada y subida · legato":1428,"m7 · forma 2 · solo bajada · staccato":1429,"m7 · forma 2 · solo bajada · legato":1430,"m7 · forma 3 · subida y bajada · staccato":1431,"m7 · forma 3 · subida y bajada · legato":1432,"m7 · forma 3 · bajada y subida · staccato":1433,"m7 · forma 3 · bajada y subida · legato":1434,"m7 · forma 3 · solo bajada · staccato":1435,"m7 · forma 3 · solo bajada · legato":1436,"m7 · forma 4 · subida y bajada · staccato":1437,"m7 · forma 4 · subida y bajada · legato":1438,"m7 · forma 4 · bajada y subida · staccato":1439,"m7 · forma 4 · bajada y subida · legato":1440,"m7 · forma 4 · solo bajada · staccato":1441,"m7 · forma 4 · solo bajada · legato":1442,"m7 · forma 5 · subida y bajada · staccato":1443,"m7 · forma 5 · subida y bajada · legato":1444,"m7 · forma 5 · bajada y subida · staccato":1445,"m7 · forma 5 · bajada y subida · legato":1446,"m7 · forma 5 · solo bajada · staccato":1447,"m7 · forma 5 · solo bajada · legato":1448,"m7 · forma 6 · subida y bajada · staccato":1449,"m7 · forma 6 · subida y bajada · legato":1450,"m7 · forma 6 · bajada y subida · staccato":1451,"m7 · forma 6 · bajada y subida · legato":1452,"m7 · forma 6 · solo bajada · staccato":1453,"m7 · forma 6 · solo bajada · legato":1454,"m7 · forma 7 · subida y bajada · staccato":1455,"m7 · forma 7 · subida y bajada · legato":1456,"m7 · forma 7 · bajada y subida · staccato":1457,"m7 · forma 7 · bajada y subida · legato":1458,"m7 · forma 7 · solo bajada · staccato":1459,"m7 · forma 7 · solo bajada · legato":1460,"7 · forma 1 · subida y bajada · staccato":1461,"7 · forma 1 · subida y bajada · legato":1462,"7 · forma 1 · bajada y subida · staccato":1463,"7 · forma 1 · bajada y subida · legato":1464,"7 · forma 1 · solo bajada · staccato":1465,"7 · forma 1 · solo bajada · legato":1466,"7 · forma 2 · subida y bajada · staccato":1467,"7 · forma 2 · subida y bajada · legato":1468,"7 · forma 2 · bajada y subida · staccato":1469,"7 · forma 2 · bajada y subida · legato":1470,"7 · forma 2 · solo bajada · staccato":1471,"7 · forma 2 · solo bajada · legato":1472,"7 · forma 3 · subida y bajada · staccato":1473,"7 · forma 3 · subida y bajada · legato":1474,"7 · forma 3 · bajada y subida · staccato":1475,"7 · forma 3 · bajada y subida · legato":1476,"7 · forma 3 · solo bajada · staccato":1477,"7 · forma 3 · solo bajada · legato":1478,"7 · forma 4 · subida y bajada · staccato":1479,"7 · forma 4 · subida y bajada · legato":1480,"7 · forma 4 · bajada y subida · staccato":1481,"7 · forma 4 · bajada y subida · legato":1482,"7 · forma 4 · solo bajada · staccato":1483,"7 · forma 4 · solo bajada · legato":1484,"7 · forma 5 · subida y bajada · staccato":1485,"7 · forma 5 · subida y bajada · legato":1486,"7 · forma 5 · bajada y subida · staccato":1487,"7 · forma 5 · bajada y subida · legato":1488,"7 · forma 5 · solo bajada · staccato":1489,"7 · forma 5 · solo bajada · legato":1490,"7 · forma 6 · subida y bajada · staccato":1491,"7 · forma 6 · subida y bajada · legato":1492,"7 · forma 6 · bajada y subida · staccato":1493,"7 · forma 6 · bajada y subida · legato":1494,"7 · forma 6 · solo bajada · staccato":1495,"7 · forma 6 · solo bajada · legato":1496,"7 · forma 7 · subida y bajada · staccato":1497,"7 · forma 7 · subida y bajada · legato":1498,"7 · forma 7 · bajada y subida · staccato":1499,"7 · forma 7 · bajada y subida · legato":1500,"7 · forma 7 · solo bajada · staccato":1501,"7 · forma 7 · solo bajada · legato":1502,"m7♭5 · forma 1 · subida y bajada · staccato":1503,"m7♭5 · forma 1 · subida y bajada · legato":1504,"m7♭5 · forma 1 · bajada y subida · staccato":1505,"m7♭5 · forma 1 · bajada y subida · legato":1506,"m7♭5 · forma 1 · solo bajada · staccato":1507,"m7♭5 · forma 1 · solo bajada · legato":1508,"m7♭5 · forma 2 · subida y bajada · staccato":1509,"m7♭5 · forma 2 · subida y bajada · legato":1510,"m7♭5 · forma 2 · bajada y subida · staccato":1511,"m7♭5 · forma 2 · bajada y subida · legato":1512,"m7♭5 · forma 2 · solo bajada · staccato":1513,"m7♭5 · forma 2 · solo bajada · legato":1514,"m7♭5 · forma 3 · subida y bajada · staccato":1515,"m7♭5 · forma 3 · subida y bajada · legato":1516,"m7♭5 · forma 3 · bajada y subida · staccato":1517,"m7♭5 · forma 3 · bajada y subida · legato":1518,"m7♭5 · forma 3 · solo bajada · staccato":1519,"m7♭5 · forma 3 · solo bajada · legato":1520,"m7♭5 · forma 4 · subida y bajada · staccato":1521,"m7♭5 · forma 4 · subida y bajada · legato":1522,"m7♭5 · forma 4 · bajada y subida · staccato":1523,"m7♭5 · forma 4 · bajada y subida · legato":1524,"m7♭5 · forma 4 · solo bajada · staccato":1525,"m7♭5 · forma 4 · solo bajada · legato":1526,"m7♭5 · forma 5 · subida y bajada · staccato":1527,"m7♭5 · forma 5 · subida y bajada · legato":1528,"m7♭5 · forma 5 · bajada y subida · staccato":1529,"m7♭5 · forma 5 · bajada y subida · legato":1530,"m7♭5 · forma 5 · solo bajada · staccato":1531,"m7♭5 · forma 5 · solo bajada · legato":1532,"m7♭5 · forma 6 · subida y bajada · staccato":1533,"m7♭5 · forma 6 · subida y bajada · legato":1534,"m7♭5 · forma 6 · bajada y subida · staccato":1535,"m7♭5 · forma 6 · bajada y subida · legato":1536,"m7♭5 · forma 6 · solo bajada · staccato":1537,"m7♭5 · forma 6 · solo bajada · legato":1538,"m7♭5 · forma 7 · subida y bajada · staccato":1539,"m7♭5 · forma 7 · subida y bajada · legato":1540,"m7♭5 · forma 7 · bajada y subida · staccato":1541,"m7♭5 · forma 7 · bajada y subida · legato":1542,"m7♭5 · forma 7 · solo bajada · staccato":1543,"m7♭5 · forma 7 · solo bajada · legato":1544,"3 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · legato":1545,"3 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · staccato":1546,"3 nps en 6-5 + salto + 3 nps en 3-2 · bajada y subida · legato":1547,"3 nps en 6-5 + salto + 2 nps en 2-1 · subida y bajada · legato":1548,"3 nps en 6-5 + salto + 2 nps en 2-1 · subida y bajada · staccato":1549,"3 nps en 6-5 + salto + 2 nps en 2-1 · bajada y subida · legato":1550,"3 nps en 6-5 + salto + 2 nps en 2-1 · bajada y subida · staccato":1551,"3 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · legato":1552,"3 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · staccato":1553,"3 nps en 6-5 + salto + arpegio 3-2-1 · bajada y subida · legato":1554,"3 nps en 6-5 + salto + arpegio 3-2-1 · bajada y subida · staccato":1555,"3 nps en 6-5 + salto + 3 nps en 2-1 · subida y bajada · legato":1556,"3 nps en 6-5 + salto + 3 nps en 2-1 · subida y bajada · staccato":1557,"3 nps en 6-5 + salto + 3 nps en 2-1 · bajada y subida · legato":1558,"2 nps en 6-5-4 + salto + 2 nps en 2-1 · subida y bajada · legato":1559,"2 nps en 6-5-4 + salto + 2 nps en 2-1 · bajada y subida · legato":1560,"2 nps en 6-5-4 + salto + 2 nps en 2-1 · bajada y subida · staccato":1561,"2 nps en 6-5-4 + salto + 3 nps en 2-1 · subida y bajada · legato":1562,"2 nps en 6-5-4 + salto + 3 nps en 2-1 · subida y bajada · staccato":1563,"2 nps en 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · legato":1564,"2 nps en 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · staccato":1565,"arpegio 6-5-4 + salto + 2 nps en 2-1 · subida y bajada · legato":1566,"arpegio 6-5-4 + salto + 2 nps en 2-1 · subida y bajada · staccato":1567,"arpegio 6-5-4 + salto + 2 nps en 2-1 · bajada y subida · legato":1568,"arpegio 6-5-4 + salto + 2 nps en 2-1 · bajada y subida · staccato":1569,"arpegio 6-5-4 + salto + 3 nps en 2-1 · subida y bajada · legato":1570,"arpegio 6-5-4 + salto + 3 nps en 2-1 · subida y bajada · staccato":1571,"arpegio 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · legato":1572,"arpegio 6-5-4 + salto + 3 nps en 2-1 · bajada y subida · staccato":1573,"4 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · legato":1574,"4 nps en 6-5 + salto + 3 nps en 3-2 · subida y bajada · staccato":1575,"4 nps en 6-5 + salto + 3 nps en 3-2 · bajada y subida · legato":1576,"4 nps en 6-5 + salto + 3 nps en 3-2 · bajada y subida · staccato":1577,"4 nps en 6-5 + salto + 2 nps en 2-1 · subida y bajada · legato":1578,"4 nps en 6-5 + salto + 2 nps en 2-1 · bajada y subida · legato":1579,"4 nps en 6-5 + salto + 2 nps en 2-1 · bajada y subida · staccato":1580,"4 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · legato":1581,"4 nps en 6-5 + salto + arpegio 3-2-1 · subida y bajada · staccato":1582,"4 nps en 6-5 + salto + arpegio 3-2-1 · bajada y subida · legato":1583,"4 nps en 6-5 + salto + arpegio 3-2-1 · bajada y subida · staccato":1584,"4 nps en 6-5 + salto + 3 nps en 2-1 · subida y bajada · legato":1585,"4 nps en 6-5 + salto + 3 nps en 2-1 · subida y bajada · staccato":1586,"4 nps en 6-5 + salto + 3 nps en 2-1 · bajada y subida · legato":1587,"4 nps en 6-5 + salto + 3 nps en 2-1 · bajada y subida · staccato":1588,"3 nps 6-5-4 + arpegio 3-2-1 · subida y bajada · legato":1589,"3 nps 6-5-4 + arpegio 3-2-1 · subida y bajada · staccato":1590,"3 nps 6-5-4 + arpegio 3-2-1 · bajada y subida · legato":1591,"3 nps 6-5-4 + arpegio 3-2-1 · bajada y subida · staccato":1592,"arpegio 5-4-3 + 3 nps 2-1 · subida y bajada · legato":1593,"arpegio 5-4-3 + 3 nps 2-1 · subida y bajada · staccato":1594,"arpegio 5-4-3 + 3 nps 2-1 · bajada y subida · legato":1595,"arpegio 5-4-3 + 3 nps 2-1 · bajada y subida · staccato":1596,"arpegio de 6 cuerdas + 3 notas en la 1 · subida y bajada · legato":1597,"arpegio de 6 cuerdas + 3 notas en la 1 · subida y bajada · staccato":1598,"arpegio de 6 cuerdas + 3 notas en la 1 · bajada y subida · legato":1599,"arpegio de 6 cuerdas + 3 notas en la 1 · bajada y subida · staccato":1600,"3 nps 4-3 + salto + 3 notas en la 1 · subida y bajada · legato":1601,"3 nps 4-3 + salto + 3 notas en la 1 · subida y bajada · staccato":1602,"3 nps 4-3 + salto + 3 notas en la 1 · bajada y subida · legato":1603,"3 nps 4-3 + salto + 3 notas en la 1 · bajada y subida · staccato":1604,"pentatónica 6-5-4 + arpegio 3-2-1 · subida y bajada · legato":1605,"pentatónica 6-5-4 + arpegio 3-2-1 · subida y bajada · staccato":1606,"pentatónica 6-5-4 + arpegio 3-2-1 · bajada y subida · legato":1607,"pentatónica 6-5-4 + arpegio 3-2-1 · bajada y subida · staccato":1608,"arpegio 6-5-4 + 2 nps 3-2-1 · subida y bajada · legato":1609,"arpegio 6-5-4 + 2 nps 3-2-1 · subida y bajada · staccato":1610,"arpegio 6-5-4 + 2 nps 3-2-1 · bajada y subida · legato":1611,"arpegio 6-5-4 + 2 nps 3-2-1 · bajada y subida · staccato":1612};
const OLD2NEW = {};
(function(){
  let nextOwn = Math.max(2999, ...Object.values(NUM).filter(n => n >= 3000)) + 1;
  EX.forEach(e => {
    let n = e.num0 ?? NUM[e.name];
    if(n === undefined){ n = nextOwn++; console.warn("Ejercicio sin número fijo:", e.name, n); }
    e.num = n; e.code = "S-" + n; e.shared = n < 2000 || (n >= 4000 && n < 8000);
    if(e.shared) e.tip += ` Mismo mapa que D-${ENC.alias[n] || VOI.aliasD[n] || n} en Dextra.`;
    OLD2NEW[e.id] = e.code; e.id = e.code;
  });
})();


return {EX, BRANCHES, PLANS, exByName};
})();
/* ============ Estado y almacenamiento ============ */
const LS = {get(k,d){try{const v = localStorage.getItem(k); return v ? JSON.parse(v) : d;}catch(e){return d;}}, set(k,v){try{localStorage.setItem(k, JSON.stringify(v));}catch(e){}}};
const migrateId = id => id;
const Store = {
  mode:"local", items: LS.get("dys-log", []).map(i => Object.assign(i, {ex: migrateId(i.ex)})), col:null,
  listeners: [],
  changed(){ this.items.sort((a,b) => b.t - a.t); this.listeners.forEach(f => f()); },
  async init(){
    try{
      if(!window.claude || !window.claude.use) return;
      const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
      if(!db || !user) return;
      const id = await user.id(); if(!id) return;
      this.col = db.collection("data/users/" + id);
      const snap = await this.col.orderBy("t","desc").limit(2000).get();
      const remote = snap.docs.filter(d => d.id !== "_plan").map(d => Object.assign({id:d.id}, d.data())).filter(r => r.ex);
      for(const r of remote){ const nid = migrateId(r.ex); if(nid !== r.ex){ r.ex = nid; try{ await this.col.doc(r.id).update({ex: nid}); }catch(e){} } }
      try{ const pd = await this.col.doc("_plan").get();
        if(pd.exists){ const d = pd.data(); if(d.v === 2){ ["D","S"].forEach(h => { if(d[h]) PlanState[h] = d[h]; }); if(d.hand) PlanState.hand = d.hand; } LS.set("dys-plan", PlanState); }
      }catch(e){}
      const local = this.items.filter(l => !remote.some(r => r.id === l.id));
      for(const l of local){ const {id:lid, ...body} = l; await this.col.doc(lid).set(body); remote.push(l); }
      this.items = remote; this.mode = "db"; LS.set("dys-log", []);
      this.changed(); savePlan(); if(!$("#plan").hidden) renderPlan(); if(!$("#home").hidden) renderHome();
    }catch(e){ console.warn("db", e); }
  },
  async add(entry){
    entry.id = "e" + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
    this.items.push(entry); this.changed();
    if(this.mode === "db"){ try{ const {id, ...body} = entry; await this.col.doc(id).set(body); }catch(e){ this.mode="local"; LS.set("dys-log", this.items); } }
    else LS.set("dys-log", this.items);
  },
  async remove(id){
    this.items = this.items.filter(i => i.id !== id); this.changed();
    if(this.mode === "db"){ try{ await this.col.doc(id).delete(); }catch(e){} } else LS.set("dys-log", this.items);
  }
};

const PlanState = Object.assign({hand:"D", D:{tpl:"libre", days:{}}, S:{tpl:"libre", days:{}}}, LS.get("dys-plan", {}));
const PS = () => PlanState[PlanState.hand];
function savePlan(){
  LS.set("dys-plan", PlanState);
  if(Store.mode === "db" && Store.col) Store.col.doc("_plan").set({v:2, hand: PlanState.hand, D: PlanState.D, S: PlanState.S}).catch(() => {});
}
const state = LS.get("dys-ui", {});
const S0 = {branch: "", cat:"", q:"", lvl:"", cur: state.cur || "D-2000", last: state.last || {}, dur: state.dur || 180, bpm: {} };
Object.entries(state.bpm || {}).forEach(([k,v]) => { S0.bpm[migrateId(k)] = v; });
const saveUI = () => LS.set("dys-ui", {cur:S0.cur, last:S0.last, dur:S0.dur, bpm:S0.bpm, hand: HAND});
const exById = id => ALL.get(id) || EX[0];
const bestOf = id => Store.items.filter(i => i.ex === id && i.q === 3).reduce((m,i) => Math.max(m, i.bpm), 0);
const lastOf = id => Store.items.filter(i => i.ex === id).reduce((m,i) => Math.max(m, i.t), 0);

/* ============ Biblioteca ============ */
const $ = s => document.querySelector(s);
function renderBranches(){
  const el = $("#branches"); el.innerHTML = "";
  const mk = (k, label, color) => {const b = document.createElement("button"); b.className="chip"; b.setAttribute("aria-pressed", S0.branch===k);
    b.innerHTML = (color ? `<span class="dot" style="background:${color}"></span>` : "") + label;
    b.onclick = () => {S0.branch = k; S0.cat = ""; saveUI(); renderBranches(); renderList();}; el.appendChild(b);};
  mk("", "All");
  Object.entries(BRANCHES).filter(([k]) => k !== "tab" || S0.branch === "tab").forEach(([k,v]) => mk(k, v.n, v.c));
  const subs = $("#subs"); subs.innerHTML = "";
  if(S0.branch){
    const cats = [...new Set(EX.filter(e => e.b === S0.branch).map(e => e.cat))];
    cats.forEach(c => {const b = document.createElement("button"); b.className="chip"; b.textContent=c; b.setAttribute("aria-pressed", S0.cat===c);
      b.onclick = () => {S0.cat = S0.cat===c ? "" : c; renderBranches(); renderList();}; subs.appendChild(b);});
  }
}
function filtered(){
  const q = S0.q.trim().toLowerCase();
  return EX.filter(e => (S0.branch ? e.b===S0.branch : e.b !== "tab") && (!S0.cat || e.cat===S0.cat) && (!S0.lvl || e.lvl==S0.lvl) &&
    (!q || (e.code + " " + e.num + " " + e.name + " " + e.cat + " " + e.subLabel + " " + BRANCHES[e.b].n + " level " + ROMAN[e.lvl] + (e.shared ? " shared sinistra both dextra" : "")).toLowerCase().includes(q)));
}
let LIST_DIRTY = false;   /* v2.13: la lista solo se pinta cuando se ve (arranque más rápido) */
const listVisible = () => { const l = document.getElementById("list"); return !!(l && l.getClientRects().length); };
function renderList(){
  if(!listVisible()){ LIST_DIRTY = true; return; }
  LIST_DIRTY = false;
  const list = $("#list"), items = filtered();
  $("#count").textContent = `${items.length} of ${EX.length} exercises`;
  list.innerHTML = "";
  items.forEach(e => {
    const b = document.createElement("button"); b.className = "item"; b.setAttribute("role","listitem");
    if(e.id === S0.cur) b.setAttribute("aria-current","true");
    const best = bestOf(e.id);
    b.innerHTML = `<span class="dot" style="background:${BRANCHES[e.b].c}"></span>
      <span style="min-width:0"><div class="nm"></div><div class="meta"><span class="mono">${e.code}</span> · ${e.cat} · ${ROMAN[e.lvl]}</div></span>
      <span class="rt mono"><b>${best || "—"}</b>${e.bpm[1]}</span>`;
    b.querySelector(".nm").textContent = e.name;
    b.title = "Clean record / goal";
    b.onclick = () => {select(e.id); if(innerWidth < 860) document.querySelector(".stand").scrollIntoView({behavior:"smooth"});};
    list.appendChild(b);
  });
}
$("#q").oninput = e => {S0.q = e.target.value; renderList();};
$("#lvl").onchange = e => {S0.lvl = e.target.value; renderList();};

/* ============ Tablatura SVG ============ */
const NS = "http://www.w3.org/2000/svg";
function countLabel(inf){
  const beat = inf.b % 4 + 1, k = inf.k, sub = inf.sub;
  if(k === 0) return String(beat);
  if(sub === 2) return "&"; if(sub === 4) return POS[k]; if(sub === 3) return ["","&","a"][k];
  return "·";
}
let tabCols = [];
function renderTabD(ex){
  const W = Math.max(30, Math.min(38, 640/ex.steps.length)), L = 28, top = 46, gap = 15, n = ex.steps.length;
  const width = L + n*W + 14, height = top + gap*5 + 34;
  const fs = ex.steps.length > 30 ? 11 : 13;
  let h = `<svg xmlns="${NS}" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Tab for ${ex.name}">`;
  const y = s => top + (s-1)*gap;
  h += `<g font-family="var(--f-mono)" font-size="11" fill="var(--faint)">`;
  ["e","B","G","D","A","E"].forEach((l,i) => h += `<text x="6" y="${y(i+1)+4}">${l}</text>`);
  h += `</g>`;
  for(let i=0;i<n;i++) h += `<rect class="col" data-i="${i}" x="${L+i*W}" y="${top-40}" width="${W}" height="${gap*5+68}" rx="4" fill="transparent"/>`;
  for(let s=1;s<=6;s++) h += `<line x1="${L-4}" x2="${L+n*W+6}" y1="${y(s)}" y2="${y(s)}" stroke="var(--line2)" stroke-width="1"/>`;
  for(let i=0;i<=n;i++){ const inf = ex.info[i]; if(i<n && inf.k) continue; const bar = i===n ? ex.nBeats%4===0 : inf.b%4===0;
    h += `<line x1="${L+i*W-2}" x2="${L+i*W-2}" y1="${y(1)}" y2="${y(6)}" stroke="var(--line2)" stroke-width="${bar ? 1.6 : .8}"/>`; }
  if(ex.pm) h += `<text x="${L}" y="${top-34}" font-size="11" fill="var(--faint)" font-family="var(--f-mono)">P.M. ${"- ".repeat(Math.min(40, n))}</text>`;
  ex.parsed.forEach((t,i) => {
    const cx = L + i*W + W/2 - 2;
    h += `<text x="${cx}" y="${height-8}" text-anchor="middle" font-size="10" fill="var(--faint)" font-family="var(--f-mono)">${countLabel(ex.info[i])}</text>`;
    if(t.rest){ h += `<text x="${cx}" y="${top-12}" text-anchor="middle" font-size="12" fill="var(--faint)">·</text>`; return; }
    if(t.acc) h += `<text x="${cx}" y="${top-26}" text-anchor="middle" font-size="12" fill="var(--fg)" font-family="var(--f-mono)">&gt;</text>`;
    if(t.strum){
      const y1 = y(t.hi) - 5, y2 = y(t.lo) + 5;
      const col = t.ghost ? "var(--faint)" : (t.mute ? "var(--muted)" : "var(--fg)");
      h += `<line x1="${cx}" x2="${cx}" y1="${y1}" y2="${y2}" stroke="${col}" stroke-width="${t.ghost?1:2}" ${t.ghost?'stroke-dasharray="3 3"':''} stroke-linecap="round"/>`;
      if(t.mute) for(let s=t.hi;s<=t.lo;s++) h += `<text x="${cx+6}" y="${y(s)+4}" font-size="10" fill="var(--muted)" font-family="var(--f-mono)">×</text>`;
      const sym = (t.dir === "D" ? "⊓" : "V");
      h += `<text x="${cx}" y="${top-12}" text-anchor="middle" font-size="${fs}" fill="${t.ghost ? "var(--faint)" : "var(--fg)"}" font-family="var(--f-mono)">${t.ghost ? "("+sym+")" : sym}</text>`;
      if(t.finger) h += `<text x="${cx}" y="${y(6)+16}" text-anchor="middle" font-size="11" fill="var(--accent)" font-family="var(--f-mono)" font-style="italic">${t.finger}</text>`;
      return;
    }
    const pick = t.notes.find(nn => nn.k === "D" || nn.k === "U");
    const fingers = t.notes.filter(nn => !(nn.k === "D" || nn.k === "U")).map(nn => nn.k).join("");
    const sym = pick ? (pick.k === "D" ? "⊓" : "V") : fingers;
    h += `<text x="${cx}" y="${top-12}" text-anchor="middle" font-size="${fs}" fill="var(--fg)" font-family="var(--f-mono)" ${pick?"":'font-style="italic"'}>${sym}${pick && fingers ? "<tspan font-size=\"10\" fill=\"var(--accent)\" font-style=\"italic\">"+fingers+"</tspan>" : ""}</text>`;
    t.notes.forEach(nn => {
      const isF = !(nn.k === "D" || nn.k === "U");
      h += `<rect x="${cx-7}" y="${y(nn.s)-8}" width="14" height="16" fill="var(--raise)"/>`;
      h += `<text x="${cx}" y="${y(nn.s)+4}" text-anchor="middle" font-size="12" font-family="var(--f-mono)" fill="${isF ? "var(--accent)" : "var(--fg)"}">${ex.mute || ex.pm ? "×" : "0"}</text>`;
    });
  });
  h += `</svg>`;
  $("#tab").innerHTML = h;
  tabCols = [...document.querySelectorAll("#tab rect.col")];
}
let hlIdx = -1;
function highlight(i){
  if(hlIdx >= 0 && tabCols[hlIdx]) tabCols[hlIdx].setAttribute("fill","transparent");
  hlIdx = i;
  if(i >= 0 && tabCols[i]){ tabCols[i].setAttribute("fill","var(--hl)");
    const box = $("#tab"), x = +tabCols[i].getAttribute("x");
    if(x > box.scrollLeft + box.clientWidth - 60 || x < box.scrollLeft) box.scrollLeft = Math.max(0, x - 40); }
}

/* ============ Selección ============ */
function select(id, item){
  if(M.playing) stop(false);
  const ex = exById(id); if(ex.h !== HAND) setHand(ex.h, true); S0.cur = ex.id; S0.last[ex.h] = ex.id; saveUI();
  $("#exEyebrow").innerHTML = `<span class="mono" style="color:var(--fg)">${ex.code}</span><span class="dot" style="background:${brOf(ex).c}"></span>${HANDS[ex.h].short} · ${brOf(ex).n} · ${ex.cat}`;
  $("#exName").textContent = ex.name;
  const tags = handTags(ex);
  $("#exTags").innerHTML = tags.map(t => typeof t === "string" ? `<span class="tag">${t}</span>` : `<button class="tag link" data-go="${t.go}">${t.txt} →</button>`).join("");
  $("#exTags").querySelectorAll("[data-go]").forEach(b => b.onclick = () => select(b.dataset.go));
  $("#exRange").textContent = `${ex.bpm[0]} → ${ex.bpm[1]} BPM`;
  const best = bestOf(ex.id); $("#exBest").textContent = best ? best + " BPM" : "no record yet";
  $("#exTip").textContent = ex.tip;
  renderTab(ex);
  setBpm(item ? tempoFor(ex, item.tempo) : (S0.bpm[ex.id] || best || ex.bpm[0]));
  if(item){ S0.dur = item.min * 60; renderDurs(); }
  resetClock();
  renderList(); renderQueue();
}

/* ============ Metrónomo ============ */
const M = {ctx:null, playing:false, bpm:80, next:0, g:0, timer:null, queue:[], countIn:0, raf:0, gain:null};
function setBpm(v){
  M.bpm = Math.max(30, Math.min(300, Math.round(v)));
  $("#bpmN").textContent = M.bpm; $("#bpmR").value = M.bpm;
  const ex = exById(S0.cur), f = v => (M.bpm*v/60).toFixed(1);
  const lo = Math.min(...ex.beats), hi = Math.max(...ex.beats);
  $("#nps").textContent = ex.mixed ? `${f(lo)}–${f(hi)} notes/s · ${ex.subLabel} at ${M.bpm}` : `${f(lo)} notes/s · ${ex.subLabel} at ${M.bpm}`;
  S0.bpm[ex.id] = M.bpm; saveUI();
}
document.querySelectorAll(".steps [data-d]").forEach(b => b.onclick = () => setBpm(M.bpm + +b.dataset.d));
$("#bpmR").oninput = e => setBpm(+e.target.value);
let taps = [];
$("#tap").onclick = () => {const t = performance.now(); taps = taps.filter(x => t - x < 2500); taps.push(t);
  if(taps.length >= 3){const d = (taps[taps.length-1]-taps[0])/(taps.length-1); setBpm(60000/d);}};
function click(time, kind){
  const o = M.ctx.createOscillator(), g = M.ctx.createGain();
  const f = {bar:1760, beat:1175, sub:880, end:660}[kind];
  const v = ({bar:1, beat:.7, sub:.25, end:.8}[kind]) * (+$("#vol").value/100);
  o.frequency.value = f; o.type = kind === "end" ? "sine" : "triangle";
  g.gain.setValueAtTime(0.0001, time); g.gain.exponentialRampToValueAtTime(Math.max(v,.0002), time+.002);
  g.gain.exponentialRampToValueAtTime(0.0001, time + (kind==="end" ? .6 : .05));
  o.connect(g).connect(M.ctx.destination); o.start(time); o.stop(time + (kind==="end" ? .65 : .06));
}
function scheduler(){
  const ex = exById(S0.cur);
  while(M.next < M.ctx.currentTime + 0.12){
    let dur, isBeat, idx = -1, beatNo = null;
    if(M.g < M.countIn){
      const k = M.g; isBeat = k % ex.sub === 0; if(isBeat) beatNo = (k/ex.sub) % 4;
      if(isBeat) click(M.next, beatNo === 0 ? "bar" : "beat");
      dur = 60 / M.bpm / ex.sub;
    } else {
      idx = M.p; const inf = ex.info[idx]; isBeat = inf.k === 0;
      if(isBeat){
        const bc = M.beatCount++;
        if($("#oLadder").checked && bc > 0 && bc % 4 === 0){
          const bar = bc / 4, every = Math.max(1, +$("#lBars").value || 4);
          if(bar % every === 0 && M.bpm < ex.bpm[1]){ M.bpm = Math.min(ex.bpm[1], M.bpm + Math.max(1, +$("#lInc").value || 2)); M.pendingBpm = M.bpm; }
        }
        beatNo = bc % 4; click(M.next, beatNo === 0 ? "bar" : "beat");
      } else if($("#oSub").checked) click(M.next, "sub");
      dur = 60 / M.bpm / inf.sub;
      M.p = (M.p + 1) % ex.steps.length;
    }
    M.queue.push({t:M.next, i:idx, beat:beatNo});
    M.next += dur; M.g++;
  }
}
function draw(){
  if(!M.playing) return;
  const now = M.ctx.currentTime;
  while(M.queue.length && M.queue[0].t <= now){
    const q = M.queue.shift();
    highlight(q.i);
    if(q.beat !== null){ document.querySelectorAll("#beats i").forEach((el,j) => {el.classList.toggle("on", j===q.beat); el.classList.toggle("first", j===0);}); }
  }
  if(M.pendingBpm){ setBpm(M.pendingBpm); M.pendingBpm = 0; }
  M.raf = requestAnimationFrame(draw);
}
async function start(){
  if(!M.ctx) M.ctx = new (window.AudioContext || window.webkitAudioContext)();
  if(M.ctx.state === "suspended") await M.ctx.resume();
  const ex = exById(S0.cur);
  M.playing = true; M.g = 0; M.p = 0; M.beatCount = 0; M.queue = []; M.countIn = $("#oCount").checked ? ex.sub*4 : 0;
  M.next = M.ctx.currentTime + 0.08;
  M.timer = setInterval(scheduler, 25); scheduler(); draw();
  Clock.run();
  playUI("Stop");
  try{ M.wake = await navigator.wakeLock?.request("screen"); }catch(e){}
}
function stop(openLog){
  M.playing = false; clearInterval(M.timer); cancelAnimationFrame(M.raf); highlight(-1);
  document.querySelectorAll("#beats i").forEach(el => el.classList.remove("on"));
  Clock.pause();
  playUI(Clock.elapsed > 0 ? "Resume" : "Start");
  try{ M.wake?.release(); }catch(e){}
  if(openLog) openModal();
}
$("#playBtn").onclick = () => M.playing ? stop(false) : start();

/* ============ Reloj ============ */
const DURS = [60,120,180,300,600];
const Clock = {elapsed:0, last:0, iv:null,
  run(){ this.last = performance.now(); clearInterval(this.iv); this.iv = setInterval(() => this.tick(), 200); },
  pause(){ clearInterval(this.iv); this.iv = null; },
  tick(){ const n = performance.now(); this.elapsed += (n - this.last)/1000; this.last = n; paintClock();
    if(this.elapsed >= S0.dur){ this.elapsed = S0.dur; paintClock(); if(M.ctx) click(M.ctx.currentTime + .02, "end"); stop(true); } }
};
function paintClock(){
  const r = Math.max(0, S0.dur - Clock.elapsed), m = Math.floor(r/60), s = Math.floor(r%60);
  $("#clock").textContent = `${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  $("#clockBar").style.width = (100*Clock.elapsed/S0.dur) + "%";
}
function resetClock(){ Clock.elapsed = 0; Clock.pause(); paintClock(); playUI("Start"); }
function renderDurs(){
  const el = $("#durs"); el.innerHTML = "";
  DURS.forEach(d => {const b = document.createElement("button"); b.className="mono"; b.textContent = (d/60) + "′"; b.setAttribute("aria-pressed", S0.dur===d);
    b.onclick = () => {S0.dur = d; saveUI(); renderDurs(); paintClock();}; el.appendChild(b);});
}

/* ============ Registro ============ */
let mQ = 3;
function openModal(){
  const ex = exById(S0.cur);
  $("#mTitle").textContent = "Log · " + ex.name;
  $("#mBpm").value = M.bpm; $("#mMin").value = Math.max(0.5, Math.round(Clock.elapsed/30)/2); $("#mNote").value = "";
  setQ(3); $("#modal").hidden = false; $("#mBpm").focus();
}
function setQ(q){ mQ = q; document.querySelectorAll("#mQual button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.q === q)); }
document.querySelectorAll("#mQual button").forEach(b => b.onclick = () => setQ(+b.dataset.q));
$("#mCancel").onclick = () => { $("#modal").hidden = true; };
$("#logBtn").onclick = () => { if(M.playing) stop(false); openModal(); };
$("#logForm").onsubmit = async e => {
  e.preventDefault();
  const ex = exById(S0.cur);
  await Store.add({ex: ex.id, name: ex.name, b: ex.b, h: ex.h, bpm: +$("#mBpm").value, q: mQ, sec: Math.round(+$("#mMin").value*60), note: $("#mNote").value.slice(0,200), t: Date.now()});
  $("#modal").hidden = true;
  if(mQ === 3 && +$("#mBpm").value >= M.bpm) S0.bpm[ex.id] = Math.min(ex.bpm[1], M.bpm + 4); // regla: +4 BPM tras pasada limpia
  if(mQ === 1) S0.bpm[ex.id] = Math.max(ex.bpm[0], Math.round(M.bpm*0.9)); // tensión: −10 %
  saveUI();
  if(Session.list.length && Session.list.some(it => it.id === ex.id)){
    Session.done.add(ex.id);
    const nx = Session.list.find(it => !Session.done.has(it.id));
    if(nx){ select(nx.id, nx); return; }
    if(Session.plan) planAdvance();
  }
  select(ex.id);
};

/* ============ Sesión guiada ============ */
const Session = {list:[], done:new Set(), plan:false, label:"", note:""};
const TEMPO_N = {lento:"Slow · bottom of the range", trabajo:"Work · your current tempo", rafaga:"Burst · +10% over your record"};
function tempoFor(ex, mode){
  const best = bestOf(ex.id), cur = S0.bpm[ex.id] || best || ex.bpm[0];
  if(mode === "lento") return ex.bpm[0];
  if(mode === "rafaga") return Math.max(ex.bpm[0], Math.min(ex.bpm[1], Math.round((best || cur) * 1.1)));
  return Math.max(ex.bpm[0], Math.min(ex.bpm[1], cur));
}
function renderQueue(){
  const el = $("#queue");
  if(!Session.list.length){ el.hidden = true; return; }
  el.hidden = false;
  const cur = Session.list.find(it => it.id === S0.cur);
  el.innerHTML = `<span><b style="color:var(--fg);font-weight:600">${Session.label}</b> · ${Session.done.size}/${Session.list.length}${cur ? " · " + TEMPO_N[cur.tempo] : ""}</span>`;
  Session.list.forEach((it,i) => {const e = exById(it.id), b = document.createElement("button");
    b.className = "q" + (it.id === S0.cur ? " on" : "") + (Session.done.has(it.id) ? " done" : "");
    b.textContent = `${i+1}. ${e.name} · ${it.min}′`; b.onclick = () => select(it.id, it); el.appendChild(b);});
  const x = document.createElement("button"); x.className = "linkbtn"; x.textContent = "End session"; x.onclick = () => {Session.list = []; Session.plan = false; renderQueue();}; el.appendChild(x);
  if(Session.note){ const n = document.createElement("span"); n.style.cssText = "flex-basis:100%;color:var(--fg)"; n.textContent = Session.note; el.appendChild(n); }
}

/* ============ Progreso ============ */
const dayKey = t => {const d = new Date(t); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();};
function renderProgress(){
  const it = Store.items, now = Date.now();
  const week = it.filter(i => now - i.t < 7*864e5).reduce((s,i) => s + i.sec, 0)/60;
  const total = it.reduce((s,i) => s + i.sec, 0)/60;
  const days = new Set(it.map(i => dayKey(i.t)));
  let streak = 0; for(let d = 0; d < 400; d++){ const k = dayKey(now - d*864e5); if(days.has(k)) streak++; else if(d > 0) break; }
  const exs = new Set(it.map(i => i.ex)).size;
  const records = it.filter(i => i.q === 3).length;
  $("#stats").innerHTML = [
    ["This week", Math.round(week), "minutes"], ["Streak", streak, streak === 1 ? "day" : "days"],
    ["Exercises worked", exs, `of ${ALL.size}`], ["Total", Math.round(total), `minutes · ${records} clean runs`]
  ].map(([k,v,s]) => `<div class="card stat"><div class="k">${k}</div><div class="v mono">${v}</div><div class="s">${s}</div></div>`).join("");

  // gráfico 14 días
  const ds = []; for(let d = 13; d >= 0; d--){ const t = now - d*864e5; const k = dayKey(t);
    ds.push({k, d:new Date(t), m: it.filter(i => dayKey(i.t) === k).reduce((s,i) => s + i.sec, 0)/60}); }
  const max = Math.max(10, ...ds.map(d => d.m)), step = max <= 20 ? 5 : max <= 60 ? 15 : 30, top = Math.ceil(max/step)*step;
  const W = 560, Hh = 180, L = 34, B = 24, bw = (W - L - 8)/14;
  let s = `<svg viewBox="0 0 ${W} ${Hh}" width="100%" role="img" aria-label="Minutes per day">`;
  for(let v = 0; v <= top; v += step){ const yy = Hh - B - (v/top)*(Hh - B - 10);
    s += `<line x1="${L}" x2="${W-4}" y1="${yy}" y2="${yy}" stroke="var(--line)"/><text x="${L-6}" y="${yy+4}" text-anchor="end" font-size="10" fill="var(--faint)" font-family="var(--f-mono)">${v}</text>`; }
  ds.forEach((d,i) => { const hgt = (d.m/top)*(Hh - B - 10), x = L + 4 + i*bw;
    if(d.m > 0) s += `<rect x="${x+2}" y="${Hh-B-hgt}" width="${bw-6}" height="${hgt}" rx="3" fill="${i===13 ? "var(--accent)" : "var(--frost)"}" opacity="${i===13?1:.7}"><title>${d.d.toLocaleDateString("en-US")} · ${Math.round(d.m)} min</title></rect>`;
    s += `<text x="${x + bw/2 - 1}" y="${Hh-8}" text-anchor="middle" font-size="10" fill="var(--faint)" font-family="var(--f-mono)">${d.d.getDate()}</text>`; });
  s += `</svg>`;
  $("#chart").innerHTML = it.length ? s : `<div class="empty">Your daily minutes will show up here once you log your first run.</div>`;

  // reparto por rama
  const byB = []; ["D","S","A"].forEach(h => Object.keys(HANDS[h].BRANCHES).forEach(b => byB.push({h, b, m: it.filter(i => (i.h || "D") === h && i.b === b).reduce((s,i) => s + i.sec, 0)/60})));
  const mb = Math.max(1, ...byB.map(x => x.m));
  $("#branchBars").innerHTML = byB.map(x => `<div class="bb"><span><b style="font-weight:500;color:var(--acc-${x.h === "S" ? "s" : "d"})">${HANDS[x.h].short}</b> · ${HANDS[x.h].BRANCHES[x.b].n}</span><div class="tr"><div style="width:${100*x.m/mb}%;background:${HANDS[x.h].BRANCHES[x.b].c}"></div></div><span class="mono" style="text-align:right">${Math.round(x.m)}′</span></div>`).join("");

  // récords
  const ids = [...new Set(it.map(i => i.ex))].filter(id => ALL.has(id));
  if(!ids.length){ $("#records").innerHTML = `<div class="empty">No logs yet. Practice an exercise with the timer and tap Log when you finish.</div>`; }
  else {
    const rows = ids.map(id => {const e = exById(id), best = bestOf(id), any = it.filter(i => i.ex === id);
      const min = any.reduce((s,i) => s + i.sec, 0)/60, pct = best ? Math.min(100, 100*(best - e.bpm[0])/(e.bpm[1] - e.bpm[0])) : 0;
      return {e, best, min, pct, last: lastOf(id)};}).sort((a,b) => b.last - a.last);
    $("#records").innerHTML = `<table><thead><tr><th>Exercise</th><th>Area</th><th class="num">Clean record</th><th class="num">Goal</th><th>Path to goal</th><th class="num">Min</th></tr></thead><tbody>` +
      rows.map(r => `<tr><td><button class="linkbtn" data-go="${r.e.id}"></button></td><td>${HANDS[r.e.h].short} · ${brOf(r.e).n}</td><td class="num mono">${r.best || "—"}</td><td class="num mono">${r.e.bpm[1]}</td><td><div class="pbar"><div style="width:${Math.max(0,r.pct)}%"></div></div></td><td class="num mono">${Math.round(r.min)}</td></tr>`).join("") + `</tbody></table>`;
    $("#records").querySelectorAll("[data-go]").forEach((b,i) => { b.textContent = rows[i].e.name; b.onclick = () => {show("practice"); select(b.dataset.go);}; });
  }
  // historial
  const QL = {1:["Tense","var(--red)"],2:["Controlled","var(--yellow)"],3:["Clean","var(--green)"]};
  if(!it.length){ $("#history").innerHTML = `<div class="empty">Each run will show up here with its tempo, quality and note.</div>`; }
  else {
    const h = it.slice(0, 40);
    $("#history").innerHTML = `<table><thead><tr><th>Date</th><th>Exercise</th><th class="num">BPM</th><th>Quality</th><th class="num">Min</th><th>Note</th><th></th></tr></thead><tbody>` +
      h.map((i,k) => `<tr><td class="mono">${new Date(i.t).toLocaleDateString("en-US",{day:"2-digit",month:"short"})}</td><td data-n="${k}"></td><td class="num mono">${i.bpm}</td><td><span class="qdot" style="background:${QL[i.q][1]}"></span>${QL[i.q][0]}</td><td class="num mono">${(i.sec/60).toFixed(1)}</td><td data-note="${k}" style="color:var(--muted)"></td><td><button class="del" data-del="${i.id}">Delete</button></td></tr>`).join("") + `</tbody></table>`;
    h.forEach((i,k) => { $("#history").querySelector(`[data-n="${k}"]`).textContent = i.name; $("#history").querySelector(`[data-note="${k}"]`).textContent = i.note || ""; });
    $("#history").querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      if(b.classList.contains("arm")) Store.remove(b.dataset.del);
      else { b.classList.add("arm"); b.textContent = "Confirm?"; setTimeout(() => { b.classList.remove("arm"); b.textContent = "Delete"; }, 3000); } });
  }
  $("#storeNote").textContent = Store.mode === "db" ? "Your progress is saved to your account and follows you on any device." : "Your progress is saved in this browser.";
}
Store.listeners.push(() => { if(!$("#home").hidden) renderHome(); renderList(); const ex = exById(S0.cur), b = bestOf(ex.id); $("#exBest").textContent = b ? b + " BPM" : "no record yet"; if(!$("#progress").hidden) renderProgress(); });

/* ============ Vistas ============ */
function show(v){
  ["home","practice","plan","progress"].forEach(k => { $("#"+k).hidden = v !== k; $("#v-"+k).setAttribute("aria-pressed", v === k); });
  if(v !== "practice" && M.playing) stop(false);
  if(v === "progress") renderProgress();
  if(v === "plan") renderPlan();
  if(v === "home") renderHome();
  window.scrollTo(0,0);
}
$("#v-home").onclick = () => show("home");
$("#v-plan").onclick = () => show("plan");

/* ============ Planes ============ */
const planDay = () => PS().days[PS().tpl] || 0;
function planPos(p, day){
  const total = p.weeks * p.days, d = Math.min(day, total - 1);
  const week = Math.floor(d / p.days) + 1, dw = d % p.days + 1;
  const phase = p.phases.find(ph => week >= ph.w[0] && week <= ph.w[1]) || p.phases[p.phases.length-1];
  return {week, dw, phase, tpl: "ABC"[d % 3], deload: p.deload.includes(week), finished: day >= total, total};
}
function sessionBlocks(pos){
  return pos.phase.s[pos.tpl].filter(b => !(pos.deload && b[2] === "rafaga"))
    .map(([n,min,t]) => ({id: HANDS[PlanState.hand].exByName(n).id, min: pos.deload ? Math.max(2, Math.round(min*0.6)) : min, tempo: pos.deload ? "lento" : t}));
}
function startPlanSession(){
  const p = HANDS[PlanState.hand].PLANS[PS().tpl], pos = planPos(p, planDay());
  Session.list = sessionBlocks(pos); Session.done = new Set(); Session.plan = true; Session.note = "";
  Session.label = `${HANDS[PlanState.hand].name} · ${p.n} plan · week ${pos.week} · day ${pos.dw} · session ${pos.tpl}`;
  show("practice"); select(Session.list[0].id, Session.list[0]);
}
function planAdvance(){
  const p = HANDS[PlanState.hand].PLANS[PS().tpl]; if(!p) return;
  PS().days[PS().tpl] = planDay() + 1; savePlan();
  Session.plan = false;
  const pos = planPos(p, planDay());
  Session.note = pos.finished ? `${p.n} plan completed.` : `Session done. Next: week ${pos.week}, day ${pos.dw}, session ${pos.tpl}${pos.deload ? " (deload)" : ""}.`;
  renderQueue();
}
function renderPlan(){
  renderPlanHands();
  const cards = [{k:"libre", n:"Free", meta:"No schedule", who:"You choose what to work on each day.", goal:"The whole library with filters by area, level and subcategory, plus the random guided session."}]
    .concat(Object.entries(HANDS[PlanState.hand].PLANS).map(([k,p]) => ({k, n:p.n, meta:`${p.weeks} weeks · ${p.days} days · ${p.min} min`, who:p.who, goal:p.goal})));
  $("#tpls").innerHTML = cards.map(c => {const on = PS().tpl === c.k, d = PS().days[c.k];
    const prog = c.k !== "libre" && d ? ` · day ${Math.min(d, HANDS[PlanState.hand].PLANS[c.k].weeks*HANDS[PlanState.hand].PLANS[c.k].days)} of ${HANDS[PlanState.hand].PLANS[c.k].weeks*HANDS[PlanState.hand].PLANS[c.k].days}` : "";
    return `<div class="tpl${on ? " on" : ""}"><div class="eyebrow">${c.meta}${prog}</div><h3>${c.n}</h3><p>${c.who}</p><p><b style="color:var(--fg)">Goal.</b> ${c.goal}</p>
      <button class="btn${on ? "" : " primary"}" data-tpl="${c.k}" ${on ? "disabled" : ""}>${on ? "Active template" : "Use this template"}</button></div>`;}).join("");
  $("#tpls").querySelectorAll("[data-tpl]").forEach(b => b.onclick = () => { PS().tpl = b.dataset.tpl; savePlan(); if(Session.plan){ Session.list = []; Session.plan = false; renderQueue(); } renderPlan(); });
  const body = $("#planBody");
  if(PS().tpl === "libre"){
    body.innerHTML = `<div class="card" style="margin-top:16px"><h3>Free mode · ${HANDS[PlanState.hand].name}</h3><p class="tip" style="margin-top:0">Go to Practice and pick any exercise, or tap “Random session” to get one exercise per area, starting with the ones you haven’t played in the longest. Progress is logged exactly as in the plans.</p><div class="acts2"><button class="btn primary" id="goPractice">Go to Practice</button></div></div>`;
    $("#goPractice").onclick = () => show("practice"); return;
  }
  const p = HANDS[PlanState.hand].PLANS[PS().tpl], day = planDay(), pos = planPos(p, day);
  const blocks = sessionBlocks(pos), tot = blocks.reduce((a,b) => a + b.min, 0);
  const head = pos.finished
    ? `<div class="planhead"><div><div class="eyebrow">${p.n} plan</div><h2>Plan completed</h2></div></div><p class="tip">You have completed all ${p.weeks} weeks. Check your records in Progress and move up a level, or repeat the plan: work tempos will start from your current logs.</p>`
    : `<div class="planhead"><div><div class="eyebrow">${p.n} plan · phase ${p.phases.indexOf(pos.phase)+1} · ${pos.phase.n}</div><h2>Week ${pos.week} of ${p.weeks} · day ${pos.dw} of ${p.days}</h2></div>
        <div style="display:flex;gap:6px">${pos.deload ? "<span class=\"badge deload\">Deload week</span>" : ""}<span class="badge">Session ${pos.tpl} · ${tot} min</span></div></div>
      <div class="bar"><div style="width:${100*day/pos.total}%"></div></div>
      ${pos.deload ? "<p class=\"tip\">Deload week: 60% of the volume, everything at slow tempo and no bursts. Lock in what you’ve gained and avoid overloading your tendons and forearm.</p>" : ""}
      <div class="sess">${blocks.map(b => {const e = exById(b.id); return `<div class="row"><span class="dot" style="background:${brOf(e).c}"></span><span style="min-width:0"><div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${e.code} · ${e.name}</div><div class="meta" style="font-size:12px;color:var(--faint)">${brOf(e).n} · ${e.subLabel}</div></span><span class="tm">${TEMPO_N[b.tempo]}</span><span class="tm mono">${b.min}′</span></div>`;}).join("")}</div>`;
  body.innerHTML = `<div class="card" style="margin-top:16px">${head}
    <div class="acts2">${pos.finished ? "" : "<button class=\"btn primary\" id=\"pStart\">Start today’s session</button><button class=\"btn ghost\" id=\"pDone\">Mark as done</button>"}
      <button class="btn ghost" id="pReset">Reset plan</button></div></div>
    <div class="card" style="margin-top:16px"><h3>How to follow the plan</h3><ol class="rules">
      <li>${p.days} sessions per week and two rest days. Sessions rotate A → B → C, so every week covers all the areas.</li>
      <li>Each block comes with a time and a tempo. <b>Slow</b>: bottom of the range, control and relaxation. <b>Work</b>: your current tempo. <b>Burst</b>: 10% above your clean record, in short sets.</li>
      <li>When you finish each block, log how it went. Clean goes up 4 BPM next time; tense drops 10%. Controlled keeps the tempo.</li>
      <li>A session counts as done once you have logged all its blocks. If you can’t get through it in one day, carry on tomorrow with the same session.</li>
      ${p.deload.length ? `<li>Deload weeks: ${p.deload.join(" and ")}. Less volume and slow tempo to consolidate.</li>` : ""}
      <li>If you feel pain (not fatigue), stop. Speed comes from relaxation, not effort.</li></ol></div>
    <div class="phases">${p.phases.map((ph,i) => `<div class="card phase${ph === pos.phase && !pos.finished ? " cur" : ""}"><div class="wk">Phase ${i+1} · weeks ${ph.w[0]}–${ph.w[1]}</div><h3>${ph.n}</h3><p>${ph.focus}</p>
      ${["A","B","C"].map(k => `<div class="day">Session ${k}</div><ul>${ph.s[k].map(([n,m]) => `<li>${trName(n)} · ${m}′</li>`).join("")}</ul>`).join("")}</div>`).join("")}</div>`;
  if($("#pStart")) $("#pStart").onclick = startPlanSession;
  if($("#pDone")) $("#pDone").onclick = e => { const b = e.target; if(b.dataset.arm){ PS().days[PS().tpl] = day + 1; savePlan(); renderPlan(); } else { b.dataset.arm = 1; b.textContent = "Sure? Tap again"; setTimeout(() => { if(b.isConnected){ delete b.dataset.arm; b.textContent = "Mark as done"; } }, 3000); } };
  $("#pReset").onclick = e => { const b = e.target; if(b.dataset.arm){ PS().days[PS().tpl] = 0; savePlan(); renderPlan(); } else { b.dataset.arm = 1; b.textContent = "Reset? Tap again"; setTimeout(() => { if(b.isConnected){ delete b.dataset.arm; b.textContent = "Reset plan"; } }, 3000); } };
}
$("#v-practice").onclick = () => show("practice");
$("#v-progress").onclick = () => show("progress");
document.addEventListener("keydown", e => {
  if(!$("#modal").hidden){ if(e.key === "Escape") $("#modal").hidden = true; return; }
  if(e.target.matches("input,select,textarea,button")) return;
  if(e.code === "Space"){ e.preventDefault(); M.playing ? stop(false) : start(); }
  if(e.key === "ArrowUp"){ e.preventDefault(); setBpm(M.bpm + (e.shiftKey ? 5 : 1)); }
  if(e.key === "ArrowDown"){ e.preventDefault(); setBpm(M.bpm - (e.shiftKey ? 5 : 1)); }
});


/* ======================= LAS DOS MANOS EN UNA APP ======================= */
const SUBN = DEX.SUBN, ROMAN = DEX.ROMAN, POS = DEX.POS;
DEX.EX.forEach(e => { e.h = "D"; });
SIN.EX.forEach(e => { e.h = "S"; });
/* Ambas manos: mismo número = mismo mapa del mástil. Púa de D-n + traste y dedo de S-n */
const AMB = [];
(function(){
  const sBy = new Map(SIN.EX.map(e => [e.num, e]));
  const dBy = new Map(DEX.EX.map(e => [e.num, e]));
  const pairs = DEX.EX.filter(e => e.shared && e.b !== "voi").map(d => [d, sBy.get(d.num), d.num]);
  SIN.EX.filter(e => ENC.alias[e.num]).forEach(s => pairs.push([dBy.get(ENC.alias[s.num]), s, s.num]));
  /* v2.11: en los enclosures la púa sale del propio ejercicio (sus cuerdas), no del de Dextra que lo representa */
  const encBy = new Map(ENC.items.map(it => [it.num, it]));
  pairs.forEach(([d, s, num]) => {
    const ei = d && d.b === "enc" ? encBy.get(num) : null;
    if(!d || !s || (ei ? ei.toks.length !== s.steps.length : s.steps.length !== d.parsed.length)) return;
    const steps = s.steps.map((st, i) => {
      const t = ei ? null : d.parsed[i];
      if(!st || st.rest || !st.notes || (t && (t.rest || !t.notes))) return {rest:true};
      const k = ei ? (/[DU]$/.test(ei.toks[i] || "") ? ei.toks[i].slice(-1) : "") : (((t.notes.find(x => x.k === "D" || x.k === "U")) || {}).k || "");
      return {notes: st.notes.map(n => ({s:n.s, f:n.f, d:n.d, k}))};
    });
    const src = ei ? s : d;
    const econ = / · economy$/.test(d.name);
    AMB.push({id:"A-" + num, code:"A-" + num, num, h:"A", b:d.b === "enc" ? "enc" : "map", cat:d.cat, name:d.b === "enc" ? (s.dname || d.name) : d.name, sub:d.sub, steps, parsed:steps,
      info:src.info, nBeats:src.nBeats, beats:src.beats, mixed:src.mixed, subLabel:src.subLabel, shared:true, tags:[...d.tags.filter(x => /notas por cuerda/.test(x))],
      lvl: d.b === "map" ? Math.min(4, Math.max(d.lvl, s.lvl) + 1) : 5, bpm:[Math.min(d.bpm[0], s.bpm[0]), Math.min(d.bpm[1], s.bpm[1])],
      tip: `Both hands on the same map: the picking of D-${d.num} and the fingering of S-${num}. ` +
        (econ ? "Economy in the right hand: on every sweep, the left-hand finger has to be on its fret before the pick gets there. " : "Strict alternate picking in the right hand and smooth legato in the left: each finger lands exactly as the pick strikes. ") +
        "Start slower than with each hand on its own; the goal is for pick and finger to sound like a single gesture."});
  });
})();
/* Ambas · voicings: patrón de mano derecha de D sobre el acorde pisado de S */
(function(){
  VOI.items.forEach(it => {
    const steps = it.toks.map((tok, i) => {
      if(tok === "-") return {rest:true};
      const c = it.sq.chords[it.seg[i]];
      const m = tok.match(/^([DU]):(\d)-(\d)$/);
      if(m){ const lo = +m[3], hi = +m[2]; return {notes: c.notes.filter(n => n.s >= lo && n.s <= hi).map(n => ({s:n.s, f:n.f, d:n.d, k:m[1]}))}; }
      return {notes: tok.split("+").map(p => { const s = +p[0], k = p.slice(1), n = c.notes.find(x => x.s === s); return {s, f:n.f, d:n.d, k}; })};
    });
    const info = steps.map((_, i) => ({b: Math.floor(i / it.sub), k: i % it.sub, sub: it.sub}));
    const nB = Math.ceil(steps.length / it.sub);
    AMB.push({id:"A-" + it.num, code:"A-" + it.num, num:it.num, h:"A", b:"voi", cat:it.sq.cat, name:VOI.nm(it.aname), name_es: VOI.EN ? it.aname : undefined, sub:it.sub, steps, parsed:steps,
      info, nBeats:nB, beats:[it.sub], mixed:false, subLabel:SUBN[it.sub], shared:true, tags:["voicing", VOI.nm(it.p.n)],
      lvl:5, bpm:it.bpm.slice(), tip: VOI.tip(it, "A")});
  });
})();
/* ======================= TABULA (las dos manos a la vez) =======================
   11 × 11 piezas × 6 variantes = 726 ejercicios.
   Fila: intervalo construido sobre la raíz. Columna: distancia entre raíces.
   Up / Down: las raíces suben o bajan. Ascend: raíz y luego el intervalo por encima.
   Descend: el intervalo por encima y cae a la raíz. Alternate: una pareja subiendo y la siguiente bajando.
   Corcheas, púa alternate, desde Do. Código: T-<fila>.<columna>-<variante>, p. ej. T-3.2-UX. */
const TAB = (function(){
  const EN = window.DS_LANG === "en";
  const TUNE = {6:40,5:45,4:50,3:55,2:59,1:64}, MAXF = 17;
  const IV = ["2b","2","3b","3","4","5b","5","6b","6","7b","7"];
  const IVN = EN ? ["minor 2nd","major 2nd","minor 3rd","major 3rd","perfect 4th","tritone","perfect 5th","minor 6th","major 6th","minor 7th","major 7th"]
                 : ["2.ª menor","2.ª mayor","3.ª menor","3.ª mayor","4.ª justa","tritono","5.ª justa","6.ª menor","6.ª mayor","7.ª menor","7.ª mayor"];
  const NN = EN ? ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"] : ["Do","Do#","Re","Re#","Mi","Fa","Fa#","Sol","Sol#","La","La#","Si"];
  const VAR = [{k:"UA", n:"Up, Ascend", r:1, a:"asc"}, {k:"UD", n:"Up, Descend", r:1, a:"desc"}, {k:"UX", n:"Up, Alternate", r:1, a:"alt"},
               {k:"DA", n:"Down, Ascend", r:-1, a:"asc"}, {k:"DD", n:"Down, Descend", r:-1, a:"desc"}, {k:"DX", n:"Down, Alternate", r:-1, a:"alt"}];
  const LO = TUNE[6] + 1, HI = TUNE[1] + MAXF;
  /* v2.8.1 · empiezan y acaban en Do: Up va del Do de la cuerda 6, traste 8 (C3) al Do de la cuerda 1, traste 8 (C5);
     Down al revés. Las raíces suben por la distancia de la columna mientras la pareja cabe por debajo del Do de arriba. */
  const C3 = 48, C5 = 72;
  function roots(ap, step, dir){
    let n = 1; while(C3 + n * step + ap <= C5) n++;
    const up = Array.from({length: n}, (_, k) => C3 + k * step);
    return dir > 0 ? up : up.reverse();
  }
  /* digitación por posiciones: ventanas de 5 trastes; se cambia de posición solo cuando la línea no cabe */
  function fret(ms){
    const top = ms.indexOf(Math.max(...ms));
    const cand = ms.map((m, i) => [6,5,4,3,2,1].map(s => ({s, f:m - TUNE[s]})).filter(c => c.f >= 1 && c.f <= MAXF)
      .filter(c => m === C3 ? c.s === 6 && c.f === 8 : m === C5 ? c.s === 1 && c.f === 8 : i === top ? c.s === 1 : true));
    const fits = (i, x) => cand[i].filter(c => c.f >= x && c.f <= x + 4);
    const out = []; let i = 0, prevX = null;
    while(i < ms.length){
      let best = null;
      for(let x = 1; x <= MAXF - 4; x++){
        let j = i; while(j < ms.length && fits(j, x).length) j++;
        const len = j - i; if(!len) continue;
        const d = prevX === null ? Math.abs(x - 7) : Math.abs(x - prevX);
        if(!best || len > best.len || (len === best.len && d < best.d)) best = {x, len, d};
      }
      /* dentro de la ventana: cuerdas con el menor salto posible (programación dinámica) */
      const seg = []; for(let k = i; k < i + best.len; k++) seg.push(fits(k, best.x));
      const cost = [seg[0].map(c => out.length ? Math.abs(c.s - out[out.length-1].s) * 0.5 : 0)], back = [];
      for(let k = 1; k < seg.length; k++){
        cost.push([]); back.push([]);
        seg[k].forEach(c => { let bv = Infinity, bj = 0; seg[k-1].forEach((p, j) => { const v = cost[k-1][j] + Math.abs(c.s - p.s) + Math.abs(c.f - p.f) * 0.1; if(v < bv){ bv = v; bj = j; } }); cost[k].push(bv); back[k-1].push(bj); });
      }
      let j = cost[seg.length-1].indexOf(Math.min(...cost[seg.length-1])); const part = [];
      for(let k = seg.length - 1; k >= 0; k--){ part.unshift(Object.assign({}, seg[k][j], {x:best.x})); if(k) j = back[k-1][j]; }
      /* dedos: un dedo por traste; la quinta casilla de la ventana se toca extendiendo el 4 o el 1 */
      const lo = Math.min(...part.map(n => n.f)), hi = Math.max(...part.map(n => n.f));
      const base = hi - lo >= 4 ? (part.filter(n => n.f === lo).length <= part.filter(n => n.f === hi).length ? lo + 1 : lo) : lo;
      part.forEach(n => { n.d = Math.max(1, Math.min(4, n.f - base + 1)); });
      out.push(...part); prevX = best.x; i += best.len;
    }
    return out;
  }
  const items = [];
  IV.forEach((ra, ri) => IV.forEach((ca, ci) => VAR.forEach(v => {
    const ap = ri + 1, step = ci + 1, rs = roots(ap, step, v.r);
    const pairs = rs.map((r, k) => { const up = v.a === "asc" || (v.a === "alt" && k % 2 === 0); return up ? [r, r + ap] : [r + ap, r]; });
    const c0 = v.r > 0 ? C3 : C5, c1 = v.r > 0 ? C5 : C3, flat = pairs.flat();
    const pre = flat[0] !== c0, post = flat[flat.length - 1] !== c1;
    const ms = (pre ? [c0] : []).concat(flat, post ? [c1] : []), fr = fret(ms);
    const N = n => ({notes:[{s:n.s, f:n.f, d:n.d}]}), R = () => ({rest:true});
    let q = 0; const seq = [];
    if(pre){ seq.push(N(fr[q++]), R()); }
    flat.forEach(() => seq.push(N(fr[q++])));
    if(post){ seq.push(N(fr[q++]), R()); }
    seq.push(R(), R());
    const steps = seq.map((st, i) => { if(st.notes) st.notes[0].k = i % 2 ? "U" : "D"; return st; });
    const info = steps.map((_, i) => ({b: Math.floor(i / 2), k: i % 2, sub: 2}));
    const names = pairs.map(([a, b]) => NN[a % 12] + " " + NN[b % 12]).join(" · ");
    const shifts = fr.reduce((c, n, i) => c + (i && n.x !== fr[i-1].x ? 1 : 0), 0);
    const lo = Math.min(...fr.filter(n => n.f).map(n => n.f)), hi = Math.max(...fr.map(n => n.f));
    const tip = EN
      ? [`Interval: ${IVN[ri]} built on each root. Roots ${v.r > 0 ? "rise" : "fall"} by a ${IVN[ci]}, ` + (v.r > 0 ? `from the C on string 6, fret 8, to the C on string 1, fret 8, two octaves up` : `from the C on string 1, fret 8, down to the C on string 6, fret 8`) + ` (${rs.length} roots).`,
         v.a === "asc" ? "Ascend: root first, then the interval above." : v.a === "desc" ? "Descend: the interval above first, landing on the root." : "Alternate: one pair rising (root first), the next falling onto the root.",
         `Notes: ${names}.`, "Eighth notes with alternate picking: the first note of each pair is on the beat. The starting and closing C each take a beat of their own; the last beat is a rest to start again.",
         `Suggested fingering between frets ${lo} and ${hi}` + (shifts ? `, with ${shifts} position shift${shifts > 1 ? "s" : ""}.` : ", without shifting position.")].join(" ")
      : [`Intervalo: ${IVN[ri]} construida sobre cada raíz. Las raíces ${v.r > 0 ? "suben" : "bajan"} por ${IVN[ci]}, ` + (v.r > 0 ? `desde el Do de la cuerda 6, traste 8, hasta el Do de la cuerda 1, traste 8, dos octavas por encima` : `desde el Do de la cuerda 1, traste 8, hasta el Do de la cuerda 6, traste 8`) + ` (${rs.length} raíces).`,
         v.a === "asc" ? "Ascend: la raíz y luego el intervalo por encima." : v.a === "desc" ? "Descend: el intervalo por encima y cae a la raíz." : "Alternate: una pareja subiendo (primero la raíz) y la siguiente bajando a la raíz.",
         `Notas: ${names}.`, "Corcheas con púa alternate: la primera nota de cada pareja va en el tiempo. El Do de salida y el de llegada ocupan cada uno su tiempo; el último tiempo es silencio para volver a empezar.",
         `Digitación sugerida entre los trastes ${lo} y ${hi}` + (shifts ? `, con ${shifts} cambio${shifts > 1 ? "s" : ""} de posición.` : ", sin cambiar de posición.")].join(" ");
    const code = `T-${ra}.${ca}-${v.k}`;
    items.push({id:code, code, h:"A", b:"tab", cat:(EN ? "Row " : "Fila ") + ra, name:`Tabula ${ra} · ${ca} · ${v.n}`, name_es:`Tabula ${ra} · ${ca} · ${v.n}`,
      sub:2, steps, parsed:steps, info, nBeats:steps.length / 2, beats:[2], mixed:false, subLabel:SUBN[2], shared:false,
      tags:["Tabula", v.n], lvl:5, bpm:[60, 160], tip, row:ra, col:ca, vk:v.k, vn:v.n});
  })));
  items.forEach(e => AMB.push(e));
  return {items, IV, IVN, VAR, GOAL:100, FREE_ROW:"2b"};
})();
const HANDS = {
  D:{name:"Dextra", short:"Dextra", sub:"Right hand · picking", EX:DEX.EX, BRANCHES:DEX.BRANCHES, PLANS:DEX.PLANS, exByName:DEX.exByName, ph:"Search: D-1204, string 3, sextuplets, inside…",
     legend:"⊓ downstroke · V upstroke · m a c fingers (middle, ring, pinky) · p i m a e right-hand fingers · dashed stroke = motion without sound · × = muted note or strum"},
  S:{name:"Sinistra", short:"Sinistra", sub:"Left hand · fretting", EX:SIN.EX, BRANCHES:SIN.BRANCHES, PLANS:SIN.PLANS, exByName:SIN.exByName, ph:"Search: S-1204, trill, vibrato, barre…",
     legend:"Number = fret (0 = open) · h hammer-on · p pull-off · / \\ slide · ↗ ↘ position shift · b½ b1 b1½ b2 bend · pb pre-bend · r release · ~ vibrato cycle · • fret and release · × muted · = hold"},
  A:{name:"Both hands", short:"Both", sub:"Sync · pick and finger together", EX:AMB, BRANCHES:{map:{n:"Fretboard maps", c:"var(--acc-d)"}, enc:{n:"Enclosures", c:"var(--red)"}, voi:{n:"Voicings", c:"var(--acc-s)"}, tab:{n:"Tabula", c:"var(--yellow)"}}, PLANS:{}, exByName: n => AMB.find(e => e.name === n), ph:"Search: A-1204, major, arpeggio, thirds…",
     legend:"Top, in blue: pick direction (Dextra). On each string: the fret the left hand plays (Sinistra). A-1204 combines D-1204 and S-1204."}
};
const ALL = new Map(); [DEX.EX, SIN.EX, AMB].forEach(a => a.forEach(e => ALL.set(e.id, e)));
/* v2.12 · Seisillos más asequibles: todos empiezan a 40 BPM (4 notas por segundo, como semicorcheas a 60)
   y el objetivo depende del nivel: I–II 72 · III 84 · IV–V 96 (nunca por encima del objetivo anterior).
   No afecta a rasgueo, ritmo ni vibrato, que cuentan golpes y no notas. */
(function(){ const CAP = {1:72, 2:72, 3:84, 4:96, 5:96}, SKIP = ["ras","rit","bnd"];
  ALL.forEach(e => { if(e.sub !== 6 || e.mixed || SKIP.includes(e.b)) return;
    const hi = Math.min(e.bpm[1], CAP[e.lvl] || 96); e.bpm = [Math.min(40, hi), hi]; });
  /* Ambas nunca pide más que cada mano por separado */
  const by = new Map(); ALL.forEach(e => { if(e.h !== "A") by.set(e.h + e.num, e); });
  ALL.forEach(e => { if(e.h !== "A" || e.sub !== 6 || e.mixed || SKIP.includes(e.b)) return;
    const hs = ["D","S"].map(h => by.get(h + e.num)).filter(Boolean).map(x => x.bpm[1]);
    const hi = Math.min(e.bpm[1], ...hs); e.bpm = [Math.min(40, hi), hi]; }); })();
/* v2.13 · Nivel I: se empieza a unas 4 notas por segundo (semicorcheas a 60), para que la primera pasada salga limpia */
ALL.forEach(e => { if(e.lvl !== 1 || e.mixed || !e.sub) return;
  const nps = e.bpm[0] * e.sub / 60; if(nps <= 4.5) return;
  const b0 = Math.max(40, 2 * Math.round(120 / e.sub)); if(b0 < e.bpm[0]) e.bpm = [Math.min(b0, e.bpm[1]), e.bpm[1]]; });
const brOf = e => HANDS[e.h].BRANCHES[e.b];
let HAND = "D", EX = DEX.EX, BRANCHES = DEX.BRANCHES;

function handTags(ex){
  const t = [ex.subLabel, `${ex.nBeats} beat${ex.nBeats>1?"s":""}`, "Level " + ROMAN[ex.lvl]];
  if(ex.h === "D"){ if(ex.mute) t.push("strings muted with the left hand"); else if(ex.b === "voi") t.push("chord held down"); else if(ex.b !== "ras" && ex.b !== "rit") t.push("open or muted strings"); if(ex.pm) t.push("palm mute"); }
  if(ex.h === "S") t.push(["bnd","aco","apa"].includes(ex.b) ? "the right hand only picks or strums" : (ex.b === "map" && ex.name.endsWith("staccato")) ? "no pick: fret and release" : "no pick: left hand only");
  if(ex.h === "A") t.push("both hands together");
  ex.tags.forEach(x => t.push(x));
  if(ex.shared){
    { const dn = ENC.alias[ex.num] || VOI.aliasD[ex.num] || ex.num; if(ex.h !== "D" && ALL.has("D-" + dn)) t.push({txt:`Right only · D-${dn}`, go:"D-" + dn}); }
    { const sn = VOI.aliasS[ex.num] || ex.num; if(ex.h !== "S" && ALL.has("S-" + sn)) t.push({txt:`Left only · S-${sn}`, go:"S-" + sn}); }
    if(ex.h !== "A" && ALL.has("A-" + ex.num)) t.push({txt:`Both hands · A-${ex.num}`, go:"A-" + ex.num});
  }
  return t;
}

function setHand(h, fromSelect){
  HAND = h; const H = HANDS[h]; EX = H.EX; BRANCHES = H.BRANCHES;
  document.body.dataset.hand = h;
  S0.branch = ""; S0.cat = ""; S0.q = ""; $("#q").value = ""; $("#q").placeholder = H.ph;
  $("#legend").textContent = H.legend;
  document.querySelectorAll("[data-hsel]").forEach(b => b.setAttribute("aria-pressed", b.dataset.hsel === h));
  $("#handName").textContent = H.name; $("#handSub").textContent = H.sub;
  $("#mkSession").textContent = h === "A" ? "Random session · 5 fretboard maps" : "Random session · 1 per area";
  renderBranches();
  if(!fromSelect){ select(S0.last[h] || EX[0].id); } else renderList();
}
document.querySelectorAll("[data-hsel]").forEach(b => b.onclick = () => { if(HAND !== b.dataset.hsel){ if(M.playing) stop(false); setHand(b.dataset.hsel); } show("practice"); });

/* ---- Tablatura de Sinistra y de Ambas ---- */
function techLabel(n, prevF){
  const t = n.t || "";
  if(t === "h" || t === "p" || t === "r") return t;
  if(t === "s") return prevF != null && n.f < prevF ? "\\" : "/";
  if(t === "j") return prevF != null && n.f < prevF ? "↘" : "↗";
  if(t === "v") return "~";
  if(t === "st") return "•";
  if(t === "x") return "×";
  const b = t.match(/^(p?)b(\d)$/);
  if(b) return (b[1] ? "pb" : "b") + ({1:"½",2:"1",3:"1½",4:"2"})[b[2]];
  return "";
}
function tabFrame(ex, W, top, gap){
  const n = ex.steps.length, L = 28;
  const width = L + n*W + 14, height = top + gap*5 + 34, y = s => top + (s-1)*gap;
  let h = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Tab for ${ex.name}">`;
  h += `<g font-family="var(--f-mono)" font-size="11" fill="var(--faint)">`;
  ["e","B","G","D","A","E"].forEach((l,i) => h += `<text x="6" y="${y(i+1)+4}">${l}</text>`);
  h += `</g>`;
  for(let i=0;i<n;i++) h += `<rect class="col" data-i="${i}" x="${L+i*W}" y="${top-44}" width="${W}" height="${gap*5+72}" rx="4" fill="transparent"/>`;
  for(let s=1;s<=6;s++) h += `<line x1="${L-4}" x2="${L+n*W+6}" y1="${y(s)}" y2="${y(s)}" stroke="var(--line2)" stroke-width="1"/>`;
  for(let i=0;i<=n;i++){ const inf = ex.info[i]; if(i<n && inf.k) continue; const bar = i===n ? ex.nBeats%4===0 : inf.b%4===0;
    h += `<line x1="${L+i*W-2}" x2="${L+i*W-2}" y1="${y(1)}" y2="${y(6)}" stroke="var(--line2)" stroke-width="${bar ? 1.6 : .8}"/>`; }
  return {h, L, y, height};
}
function fretMark(cx, yy, nn, fingerCol){
  const fx = nn.t === "x" ? "×" : String(nn.f), wide = fx.length > 1 ? 9 : 6;
  let h = `<rect x="${cx-wide-1}" y="${yy-8}" width="${2*wide+2}" height="16" fill="var(--raise)"/>`;
  h += `<text x="${cx}" y="${yy+4}" text-anchor="middle" font-size="12" font-family="var(--f-mono)" fill="${nn.t === "x" ? "var(--muted)" : "var(--fg)"}">${fx}</text>`;
  return h;
}
function renderTabS(ex){
  const n = ex.steps.length, W = Math.max(32, Math.min(42, 680/n)), top = 50, gap = 16;
  let {h, L, y, height} = tabFrame(ex, W, top, gap);
  const lastF = {}; let lastChord = "";
  ex.steps.forEach((st,i) => {
    const cx = L + i*W + W/2 - 2;
    h += `<text x="${cx}" y="${height-8}" text-anchor="middle" font-size="10" fill="var(--faint)" font-family="var(--f-mono)">${countLabel(ex.info[i])}</text>`;
    const topText = (txt, col="var(--fg)", it=false) => h += `<text x="${cx}" y="${top-14}" text-anchor="middle" font-size="12" fill="${col}" font-family="var(--f-mono)" ${it?'font-style="italic"':''}>${txt}</text>`;
    if(st.rest){ topText("·","var(--faint)"); return; }
    if(st.hold){ topText("=","var(--faint)"); return; }
    if(st.pulse){ topText("~","var(--accent)"); h += `<text x="${cx}" y="${y(st.s)+4}" text-anchor="middle" font-size="13" fill="var(--accent)" font-family="var(--f-mono)">~</text>`; return; }
    const notes = st.notes;
    if(st.label && notes.length > 1){
      const lab = st.label === lastChord && notes[0].t !== "x" ? "" : st.label; lastChord = st.label;
      const allX = notes.every(x => x.t === "x");
      topText(allX ? "×" : (lab || "|"), allX ? "var(--muted)" : "var(--fg)");
    } else { const lab = techLabel(notes[0], lastF[notes[0].s]); if(lab) topText(lab, "var(--fg)", lab === "h" || lab === "p"); }
    notes.forEach(nn => { h += fretMark(cx, y(nn.s), nn, "var(--accent)"); lastF[nn.s] = nn.f; });
  });
  $("#tab").innerHTML = h + `</svg>`;
  tabCols = [...document.querySelectorAll("#tab rect.col")];
}
function renderTabA(ex){
  const n = ex.steps.length, W = Math.max(32, Math.min(42, 680/n)), top = 50, gap = 16;
  let {h, L, y, height} = tabFrame(ex, W, top, gap);
  ex.steps.forEach((st,i) => {
    const cx = L + i*W + W/2 - 2;
    h += `<text x="${cx}" y="${height-8}" text-anchor="middle" font-size="10" fill="var(--faint)" font-family="var(--f-mono)">${countLabel(ex.info[i])}</text>`;
    if(st.rest){ h += `<text x="${cx}" y="${top-14}" text-anchor="middle" font-size="12" fill="var(--faint)">·</text>`; return; }
    const pk = st.notes.find(nn => nn.k === "D" || nn.k === "U"), fg = st.notes.filter(nn => nn.k && nn.k !== "D" && nn.k !== "U").map(nn => nn.k).join("");
    const k = (pk ? (pk.k === "D" ? "⊓" : "V") : "") + fg;
    if(k) h += `<text x="${cx}" y="${top-14}" text-anchor="middle" font-size="${k.length > 2 ? 10 : 13}" font-weight="500" fill="var(--acc-d)" font-family="var(--f-mono)">${k}</text>`;
    st.notes.forEach(nn => { h += fretMark(cx, y(nn.s), nn, "var(--acc-s)"); });
  });
  $("#tab").innerHTML = h + `</svg>`;
  tabCols = [...document.querySelectorAll("#tab rect.col")];
}
function renderTab(ex){ (ex.h === "S" ? renderTabS : ex.h === "A" ? renderTabA : renderTabD)(ex); }

/* ---- Sesión aleatoria (una por rama; en Ambas, cinco mapas distintos) ---- */
$("#mkSession").onclick = () => {
  const levelPool = e => !S0.lvl || e.lvl == S0.lvl;
  const keys = Object.keys(BRANCHES).filter(k => k !== "tab"), per = keys.length < 3 ? 5 : 1, ids = [];
  keys.forEach(b => {
    const pool = EX.filter(e => e.b === b && levelPool(e)).sort((x,y) => lastOf(x.id) - lastOf(y.id));
    let cand = pool.slice(0, Math.max(3*per, Math.ceil(pool.length/4)));
    if(!cand.length) cand = EX.filter(e => e.b === b);
    for(let k=0; k<per && cand.length; k++){ const i = Math.floor(Math.random()*cand.length); ids.push(cand[i].id); cand.splice(i,1); }
  });
  Session.list = ids.map(id => ({id, min:3, tempo:"trabajo"}));
  Session.done = new Set(); Session.plan = false; Session.label = "Random session · " + HANDS[HAND].name; Session.note = "";
  select(Session.list[0].id, Session.list[0]);
};

/* ---- Inicio ---- */
function renderHome(){
  const d = new Date();
  const ds = d.toLocaleDateString("en-US", {weekday:"long", day:"numeric", month:"long"}); $("#hDate").textContent = ds.charAt(0).toUpperCase() + ds.slice(1);
  const h = PlanState.hand, ps = PlanState[h], p = HANDS[h].PLANS[ps.tpl];
  let html;
  if(p){
    const pos = planPos(p, ps.days[ps.tpl] || 0);
    if(pos.finished) html = `<div><div class="eyebrow">${p.n} plan · ${HANDS[h].name}</div><h3>Plan completed</h3><p>You have finished all ${p.weeks} weeks. Pick the next level or repeat the plan.</p></div><button class="btn primary big" id="hPlan">See plans</button>`;
    else { const blocks = sessionBlocks(pos), tot = blocks.reduce((a,b) => a + b.min, 0);
      html = `<div><div class="eyebrow">Continue my plan · ${HANDS[h].name}</div><h3>${p.n} plan · week ${pos.week}, day ${pos.dw}</h3><p>Session ${pos.tpl} · ${blocks.length} exercises · ${tot} min${pos.deload ? " · deload week" : ""}</p></div><button class="btn primary big" id="hCont">Continue</button>`; }
  } else html = `<div><div class="eyebrow">No active plan</div><h3>Choose a guided plan</h3><p>Beginner, Intermediate or Advanced, for each hand. It tells you what to play each day, for how long and at what tempo.</p></div><button class="btn primary big" id="hPlan">See plans</button>`;
  $("#continue").innerHTML = html;
  if($("#hCont")) $("#hCont").onclick = startPlanSession;
  if($("#hPlan")) $("#hPlan").onclick = () => show("plan");
  const it = Store.items, now = Date.now();
  const week = Math.round(it.filter(i => now - i.t < 7*864e5).reduce((s,i) => s + i.sec, 0)/60);
  const days = new Set(it.map(i => dayKey(i.t))); let streak = 0;
  for(let k = 0; k < 400; k++){ if(days.has(dayKey(now - k*864e5))) streak++; else if(k > 0) break; }
  const byH = ["D","S","A"].map(x => Math.round(it.filter(i => (i.h || "D") === x).reduce((s,i) => s + i.sec, 0)/60));
  $("#homeStats").innerHTML = `<span><b class="mono">${streak}</b> ${streak === 1 ? "day" : "days"} in a row</span><span><b class="mono">${week}</b> min this week</span><span class="split"><i style="background:var(--acc-d)"></i>Dextra <b class="mono">${byH[0]}′</b> · <i style="background:var(--acc-s)"></i>Sinistra <b class="mono">${byH[1]}′</b> · Both <b class="mono">${byH[2]}′</b></span>`;
}
document.querySelectorAll("[data-go-hand]").forEach(b => b.onclick = () => { if(M.playing) stop(false); setHand(b.dataset.goHand); show("practice"); });

/* ---- Selector de mano en Plan ---- */
function renderPlanHands(){
  $("#planHands").innerHTML = ["D","S"].map(h => `<button class="chip" data-ph="${h}" aria-pressed="${PlanState.hand === h}"><span class="dot" style="background:var(--acc-${h.toLowerCase()})"></span>Plans for ${HANDS[h].name} · ${HANDS[h].sub.split(" · ")[0].toLowerCase()}</button>`).join("") +
    `<span class="count" style="align-self:center">Plans for both hands together are coming soon.</span>`;
  $("#planHands").querySelectorAll("[data-ph]").forEach(b => b.onclick = () => { PlanState.hand = b.dataset.ph; savePlan(); renderPlan(); });
}

/* ======================= DISEÑO MÓVIL · sustituye funciones del motor ======================= */
const ICO = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>'
};
function playUI(label){ const b = $("#playBtn"); b.innerHTML = label === "Stop" ? ICO.pause : ICO.play; b.setAttribute("aria-label", label); }
playUI("Start");

/* Vistas: el atril en móvil es una pantalla de concentración */
const _show = show;
show = function(v){ _show(v); document.body.classList.toggle("practicing", v === "practice"); document.body.classList.remove("libopen"); };
$("#v-home").onclick = () => show("home");
$("#v-practice").onclick = () => show("practice");
$("#v-plan").onclick = () => show("plan");
$("#v-progress").onclick = () => show("progress");
$("#backHome").onclick = () => show("home");
$("#libBtn").onclick = () => { document.body.classList.add("libopen"); window.scrollTo(0,0); };
$("#libClose").onclick = () => document.body.classList.remove("libopen");

/* Cola de sesión: barra de progreso segmentada */
function renderQueue(){
  const el = $("#queue"), lab = $("#standLabel");
  lab.innerHTML = `<i></i>${HANDS[HAND].name} · ${Session.list.length ? "" : "free practice"}`;
  if(!Session.list.length){ el.hidden = true; lab.hidden = false; return; }
  el.hidden = false; lab.hidden = true;
  const idx = Session.list.findIndex(it => it.id === S0.cur), cur = Session.list[idx];
  el.innerHTML = `<div class="qtop"><span>${Session.label}</span><span class="mono">${Math.max(1, idx + 1)} / ${Session.list.length}</span></div><div class="segs"></div>`;
  const segs = el.querySelector(".segs");
  Session.list.forEach((it,i) => { const b = document.createElement("button");
    b.className = Session.done.has(it.id) ? "done" : (it.id === S0.cur ? "on" : "");
    b.setAttribute("aria-label", `${i+1}. ${exById(it.id).name} · ${it.min} min`); b.title = exById(it.id).name;
    b.onclick = () => select(it.id, it); segs.appendChild(b); });
  if(cur){ const t = document.createElement("div"); t.className = "qnote"; t.style.color = "var(--muted)"; t.textContent = TEMPO_N[cur.tempo] + ` · ${cur.min} min`; el.appendChild(t); }
  if(Session.note){ const n = document.createElement("div"); n.className = "qnote"; n.textContent = Session.note; el.appendChild(n); }
  const x = document.createElement("button"); x.className = "linkbtn"; x.textContent = "End session"; x.onclick = () => { Session.list = []; Session.plan = false; Session.note = ""; renderQueue(); }; el.appendChild(x);
}

/* Hoja de registro: cada opción dice el tempo de la próxima vez */
function openModal(){
  const ex = exById(S0.cur), b = M.bpm;
  $("#mTitle").textContent = "How did it go?";
  $("#mSub").innerHTML = `<span class="mono">${ex.code}</span> · ${Math.max(0.5, Math.round(Clock.elapsed/30)/2).toString()} min at ${b} BPM`;
  $("#q1d").textContent = `Next time drop 10%: ${Math.max(ex.bpm[0], Math.round(b*0.9))} BPM`;
  $("#q2d").textContent = `Keep the tempo: ${b} BPM`;
  $("#q3d").textContent = b >= ex.bpm[1] ? `Goal reached: ${ex.bpm[1]} BPM` : `Next time go up 4: ${Math.min(ex.bpm[1], b + 4)} BPM`;
  $("#mBpm").value = b; $("#mMin").value = Math.max(0.5, Math.round(Clock.elapsed/30)/2); $("#mNote").value = "";
  let nextTxt = "";
  if(Session.list.length){ const nx = Session.list.find(it => !Session.done.has(it.id) && it.id !== ex.id); nextTxt = nx ? `Next: ${exById(nx.id).name}` : "Last exercise of the session"; }
  $("#mSave").innerHTML = Session.list.length ? `Save and continue<span style="display:block;font-size:12px;font-weight:400;opacity:.85"></span>` : "Save";
  if(nextTxt) $("#mSave").querySelector("span").textContent = nextTxt;
  setQ(3); $("#modal").hidden = false;
}
$("#mMinus").onclick = () => { $("#mBpm").value = Math.max(30, (+$("#mBpm").value || M.bpm) - 1); };
$("#mPlus").onclick = () => { $("#mBpm").value = Math.min(300, (+$("#mBpm").value || M.bpm) + 1); };
$("#modal").addEventListener("click", e => { if(e.target.id === "modal") $("#modal").hidden = true; });

/* Lista: al elegir en móvil, se cierra y se ve el atril */
const _renderList = renderList;
renderList = function(){ _renderList(); document.querySelectorAll("#list .item").forEach(b => { const f = b.onclick; b.onclick = () => { f(); document.body.classList.remove("libopen"); window.scrollTo(0,0); }; }); };

/* Inicio */
function renderHome(){
  const d = new Date();
  const ds = d.toLocaleDateString("en-US", {weekday:"long", day:"numeric", month:"long"}); $("#hDate").textContent = ds.charAt(0).toUpperCase() + ds.slice(1);
  const h = PlanState.hand, ps = PlanState[h], p = HANDS[h].PLANS[ps.tpl];
  let html;
  if(p){
    const day = ps.days[ps.tpl] || 0, pos = planPos(p, day);
    if(pos.finished) html = `<div class="row1"><b><i></i>${HANDS[h].name} · ${p.n} plan</b></div><div><h3>Plan completed</h3><p>You have finished all ${p.weeks} weeks. Pick the next level or repeat the plan.</p></div><button class="bigbtn" id="hPlan">See plans</button>`;
    else {
      const blocks = sessionBlocks(pos), tot = blocks.reduce((a,b) => a + b.min, 0);
      const dots = Array.from({length:p.days}, (_,i) => { const st = i < pos.dw - 1 ? "done" : i === pos.dw - 1 ? "today" : "";
        return `<div class="${st}"><span>${st === "done" ? ICO.check : ""}</span>day ${i+1}</div>`; }).join("");
      html = `<div class="row1"><b><i></i>${HANDS[h].name} · ${p.n} plan</b><span class="mono">phase ${p.phases.indexOf(pos.phase)+1} of ${p.phases.length}</span></div>
        <div><h3>Week ${pos.week} · day ${pos.dw}</h3><p>Session ${pos.tpl} · ${blocks.length} exercises · ${tot} min${pos.deload ? " · deload" : ""}</p></div>
        <div class="wdots">${dots}</div>
        <button class="bigbtn" id="hCont">${ICO.play}Continue</button>`;
    }
  } else html = `<div class="row1"><b><i></i>No active plan</b></div><div><h3>Choose a guided plan</h3><p>Beginner, Intermediate or Advanced, for each hand. It tells you what to play each day, for how long and at what tempo.</p></div><button class="bigbtn" id="hPlan">See plans</button>`;
  $("#continue").innerHTML = html;
  $("#continue").style.setProperty("--accent", h === "S" ? "var(--acc-s)" : "var(--acc-d)");
  $("#continue").style.setProperty("--hl", h === "S" ? "var(--hl-s)" : "var(--hl-d)");
  if($("#hCont")) $("#hCont").onclick = startPlanSession;
  if($("#hPlan")) $("#hPlan").onclick = () => show("plan");
  const it = Store.items, now = Date.now();
  const week = Math.round(it.filter(i => now - i.t < 7*864e5).reduce((s,i) => s + i.sec, 0)/60);
  const days = new Set(it.map(i => dayKey(i.t))); let streak = 0;
  for(let k = 0; k < 400; k++){ if(days.has(dayKey(now - k*864e5))) streak++; else if(k > 0) break; }
  const clean = it.filter(i => now - i.t < 7*864e5 && i.q === 3).length;
  $("#homeStats").innerHTML = `<div><b>${streak}</b><span>${streak === 1 ? "day" : "days"} in a row</span></div><div><b>${week}′</b><span>this week</span></div><div><b>${clean}</b><span>clean runs</span></div>`;
}

/* Progreso */
function renderProgress(){
  const it = Store.items, now = Date.now();
  const recent = it.filter(i => now - i.t < 14*864e5);
  const tot = Math.round(recent.reduce((s,i) => s + i.sec, 0)/60);
  const days = new Set(it.map(i => dayKey(i.t))); let streak = 0;
  for(let d = 0; d < 400; d++){ if(days.has(dayKey(now - d*864e5))) streak++; else if(d > 0) break; }
  const clean = recent.filter(i => i.q === 3).length;
  $("#stats").innerHTML = `<div><b>${tot}′</b><span>practiced</span></div><div><b>${streak}</b><span>day streak</span></div><div><b>${clean}</b><span>clean runs</span></div>`;
  const H3 = [["D","var(--acc-d)","Dextra"],["S","var(--acc-s)","Sinistra"],["A","var(--purple)","Both"]];
  const ds = []; for(let d = 13; d >= 0; d--){ const t = now - d*864e5, k = dayKey(t);
    ds.push({d:new Date(t), m: H3.map(([h]) => it.filter(i => dayKey(i.t) === k && (i.h || "D") === h).reduce((s,i) => s + i.sec, 0)/60)}); }
  const sums = H3.map((_,j) => Math.round(recent.filter(i => (i.h || "D") === H3[j][0]).reduce((s,i) => s + i.sec, 0)/60));
  $("#chartKey").innerHTML = H3.map(([h,c,n],j) => (j < 2 || sums[2]) ? `<span><i style="background:${c}"></i>${n} ${sums[j]}′</span>` : "").join("");
  const max = Math.max(10, ...ds.map(x => x.m[0] + x.m[1] + x.m[2])), step = max <= 20 ? 5 : max <= 60 ? 20 : 30, top = Math.ceil(max/step)*step;
  const W = 350, Hh = 150, L = 30, B = 22, bw = (W - L - 4)/14, sc = (Hh - B - 12)/top;
  let s = `<svg viewBox="0 0 ${W} ${Hh}" width="100%" role="img" aria-label="Practice minutes per day over the last 14 days, by hand">`;
  for(let v = 0; v <= top; v += step){ const yy = Hh - B - v*sc;
    s += `<line x1="${L}" x2="${W-2}" y1="${yy}" y2="${yy}" stroke="var(--line)" ${v ? 'stroke-dasharray="2 4"' : ""}/><text x="${L-6}" y="${yy+4}" text-anchor="end" font-size="10" fill="var(--faint)" font-family="var(--f-mono)">${v}</text>`; }
  ds.forEach((x,i) => { let y0 = Hh - B; const bx = L + i*bw + (bw-14)/2;
    H3.forEach(([h,c],j) => { const hh = x.m[j]*sc; if(hh > 0){ s += `<rect x="${bx}" y="${y0-hh}" width="14" height="${hh}" rx="2" fill="${c}"><title>${x.d.toLocaleDateString("en-US")} · ${H3[j][2]} ${Math.round(x.m[j])} min</title></rect>`; y0 -= hh; } });
    if(i % 3 === 0 || i === 13) s += `<text x="${bx+7}" y="${Hh-6}" text-anchor="middle" font-size="10" fill="${i === 13 ? "var(--fg)" : "var(--faint)"}" font-weight="${i === 13 ? 600 : 400}" font-family="var(--f-mono)">${x.d.getDate()}</text>`; });
  s += `</svg>`;
  $("#chart").innerHTML = it.length ? s : `<div class="empty">Your daily minutes will show up here once you log your first run.</div>`;
  // Camino al objetivo
  const ids = [...new Set(it.map(i => i.ex))].filter(id => ALL.has(id));
  if(!ids.length) $("#records").innerHTML = `<div class="empty">No logs yet. Practice an exercise and tap Log when you finish.</div>`;
  else {
    const rows = ids.map(id => { const e = exById(id), best = bestOf(id) || Math.max(...it.filter(i => i.ex === id).map(i => i.bpm));
      return {e, best, pct: Math.max(0, Math.min(100, 100*(best - e.bpm[0])/(e.bpm[1] - e.bpm[0]))), last: lastOf(id)}; }).sort((a,b) => b.last - a.last).slice(0, 12);
    $("#records").innerHTML = rows.map((r,i) => `<div class="goal"><div class="gt"><span><button data-go="${r.e.id}"><span class="mono" style="font-size:12px;color:${r.e.h === "S" ? "var(--acc-s)" : "var(--acc-d)"}">${r.e.code}</span> <span data-n="${i}"></span></button></span><span class="mono">${r.best} → ${r.e.bpm[1]}</span></div><div class="gb"><div style="width:${r.pct}%;background:${r.e.h === "S" ? "var(--acc-s)" : "var(--acc-d)"}"></div></div></div>`).join("");
    rows.forEach((r,i) => { $("#records").querySelector(`[data-n="${i}"]`).textContent = r.e.name; });
    $("#records").querySelectorAll("[data-go]").forEach(b => b.onclick = () => { show("practice"); select(b.dataset.go); });
  }
  // Reparto por rama
  const byB = []; ["D","S","A"].forEach(h => Object.keys(HANDS[h].BRANCHES).forEach(b => byB.push({h, b, m: it.filter(i => (i.h || "D") === h && i.b === b).reduce((s,i) => s + i.sec, 0)/60})));
  const shown = byB.filter(x => x.m > 0), mb = Math.max(1, ...byB.map(x => x.m));
  $("#branchBars").innerHTML = shown.length ? shown.sort((a,b) => b.m - a.m).map(x => `<div class="bb"><span><b style="font-weight:500;color:var(--acc-${x.h === "S" ? "s" : "d"})">${HANDS[x.h].short}</b> · ${HANDS[x.h].BRANCHES[x.b].n}</span><div class="tr"><div style="width:${100*x.m/mb}%;background:${HANDS[x.h].BRANCHES[x.b].c}"></div></div><span class="mono" style="text-align:right">${Math.round(x.m)}′</span></div>`).join("") : `<div class="empty">Here you’ll see how much time you spend on each area.</div>`;
  // Historial
  const QL = {1:["Tense","var(--red)"],2:["Controlled","var(--yellow)"],3:["Clean","var(--green)"]};
  if(!it.length){ $("#history").innerHTML = `<div class="empty">Each run will show up here with its tempo, quality and note.</div>`; }
  else {
    const hh = it.slice(0, 40);
    $("#history").innerHTML = `<table><thead><tr><th>Date</th><th>Exercise</th><th class="num">BPM</th><th>Quality</th><th class="num">Min</th><th></th></tr></thead><tbody>` +
      hh.map((i,k) => `<tr><td class="mono">${new Date(i.t).toLocaleDateString("en-US",{day:"2-digit",month:"short"})}</td><td data-n="${k}"></td><td class="num mono">${i.bpm}</td><td><span class="qdot" style="background:${QL[i.q][1]}"></span>${QL[i.q][0]}</td><td class="num mono">${(i.sec/60).toFixed(1)}</td><td><button class="del" data-del="${i.id}">Delete</button></td></tr>`).join("") + `</tbody></table>`;
    hh.forEach((i,k) => { const td = $("#history").querySelector(`[data-n="${k}"]`); td.textContent = i.name; if(i.note){ const n = document.createElement("div"); n.style.cssText = "font-size:12px;color:var(--muted)"; n.textContent = i.note; td.appendChild(n); } });
    $("#history").querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      if(b.classList.contains("arm")) Store.remove(b.dataset.del);
      else { b.classList.add("arm"); b.textContent = "Confirm?"; setTimeout(() => { b.classList.remove("arm"); b.textContent = "Delete"; }, 3000); } });
  }
  $("#storeNote").textContent = Store.mode === "db" ? "Your progress is saved to your account and follows you on any device." : "Your progress is saved on this device.";
}

/* ============ Escuchar el patrón (solo guía, nunca durante la práctica) ============
   Cuerda pulsada sintetizada (Karplus-Strong), afinación estándar. Sin archivos: funciona sin conexión. */
const OPEN = {1:64, 2:59, 3:55, 4:50, 5:45, 6:40};
const KS = {cache:new Map()};
function ksBuffer(ctx, midi, kind){
  const key = midi + "|" + kind; if(KS.cache.has(key)) return KS.cache.get(key);
  const sr = ctx.sampleRate, f0 = 440 * Math.pow(2, (midi - 69)/12);
  const N = Math.max(2, Math.round(sr/f0 - 0.5)), actual = sr/(N + 0.5);
  const P = {pick:{len:2.4, bright:.72, decay:.9965}, finger:{len:2.4, bright:.38, decay:.996}, legato:{len:2.4, bright:.3, decay:.9965},
             pm:{len:.55, bright:.3, decay:.975}, mute:{len:.14, bright:.5, decay:.85}}[kind];
  const len = Math.floor(sr * P.len), out = new Float32Array(len);
  // excitación: ruido filtrado + posición de púa (filtro peine)
  const exc = new Float32Array(N); let lp = 0;
  for(let i=0;i<N;i++){ lp += P.bright * ((Math.random()*2 - 1) - lp); exc[i] = lp; }
  const pp = Math.max(1, Math.round(N * .13));
  for(let i=N-1;i>=pp;i--) exc[i] -= exc[i-pp];
  let mx = 0; for(let i=0;i<N;i++) mx = Math.max(mx, Math.abs(exc[i]));
  for(let i=0;i<N;i++) out[i] = exc[i] / (mx || 1) * .5;
  // cuerdas agudas pierden brillo antes, como en una guitarra real
  const d = P.decay - (midi > 64 ? (midi - 64) * .00008 : 0);
  out[N] = d * out[0];
  for(let i=N+1;i<len;i++) out[i] = d * .5 * (out[i-N] + out[i-N-1]);
  const fade = Math.min(len, Math.floor(sr*.03));
  for(let i=0;i<fade;i++) out[len-1-i] *= i/fade;
  const buf = ctx.createBuffer(1, len, sr); buf.copyToChannel ? buf.copyToChannel(out, 0) : buf.getChannelData(0).set(out);
  const r = {buf, corr: f0/actual}; KS.cache.set(key, r); return r;
}

const L = {playing:false, voices:{}, queue:[], raf:0, end:0, bus:null, nodes:[]};
function lBus(){
  if(!L.bus){
    const g = M.ctx.createGain(), f = M.ctx.createBiquadFilter();
    f.type = "lowpass"; f.frequency.value = 5200; f.Q.value = .5;
    const c = M.ctx.createDynamicsCompressor(); c.threshold.value = -10; c.ratio.value = 4;
    g.connect(f).connect(c).connect(M.ctx.destination); L.bus = g;
  }
  L.bus.gain.value = 1.8 * (+$("#vol").value/100);
  return L.bus;
}
function lStopVoice(s, t){
  const v = L.voices[s]; if(!v) return;
  try{ v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, .012); v.src.stop(t + .15); }catch(e){}
  if(v.lfo) try{ v.lfo.stop(t + .15); }catch(e){}
  delete L.voices[s];
}
function lPluck(s, fret, t, opt){
  const ctx = M.ctx;
  lStopVoice(s, t);
  const {buf, corr} = ksBuffer(ctx, OPEN[s] + fret, opt.kind || "pick");
  const src = ctx.createBufferSource(), g = ctx.createGain();
  src.buffer = buf; src.playbackRate.value = corr;
  const cents = (opt.pre || 0) * 100; src.detune.setValueAtTime(cents, t);
  g.gain.setValueAtTime(opt.vel, t);
  src.connect(g).connect(lBus()); src.start(t);
  L.nodes.push(src);
  const v = {src, g, fret, cents, s}; L.voices[s] = v;
  if(opt.cut) lStopVoice(s, t + opt.cut);
  return v;
}
function lGlide(s, toFret, t, dur, toCents){
  const v = L.voices[s]; if(!v) return false;
  const target = toCents != null ? toCents : (toFret - v.fret) * 100;
  try{ v.src.detune.setValueAtTime(v.cents, t); v.src.detune.linearRampToValueAtTime(target, t + dur); }catch(e){}
  v.cents = target; return true;
}
function lVibrato(s, t, dur, depth){
  const v = L.voices[s]; if(!v) return;
  const o = M.ctx.createOscillator(), g = M.ctx.createGain();
  o.frequency.value = 5.5; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(depth, t + Math.min(.12, dur/3));
  o.connect(g).connect(v.src.detune); o.start(t); o.stop(t + dur); v.lfo = o; L.nodes.push(o);
}

/* Convierte cada paso del ejercicio en sonidos, según la mano */
function lStep(ex, i, t, dur, nextGap){
  if(ex.h === "D"){
    const st = ex.parsed[i]; if(!st || st.rest) return;
    const vel = st.acc ? 1 : .68;
    if(st.strum){
      if(st.ghost) return;
      const ss = []; for(let s=st.lo; s>=st.hi; s--) ss.push(s);
      if(st.dir !== "D") ss.reverse();
      ss.forEach((s,k) => lPluck(s, 0, t + k*.011, {kind: st.mute ? "mute" : "pick", vel: vel * (st.dir === "D" ? .55 : .42)}));
      return;
    }
    st.notes.forEach(nn => {
      const pick = nn.k === "D" || nn.k === "U";
      const kind = ex.mute ? "mute" : ex.pm ? "pm" : pick ? "pick" : "finger";
      lPluck(nn.s, 0, t, {kind, vel: vel * (pick && nn.k === "U" ? .9 : 1)});
    });
    return;
  }
  const st = ex.steps[i]; if(!st || st.rest || st.hold) return;
  if(st.pulse){ lVibrato(st.s, t, dur, 28); return; }
  const notes = st.notes || [];
  const chord = notes.length > 1;
  notes.forEach((nn, k) => {
    const tt = t + (chord ? (notes.length - 1 - k) * .009 : 0), tech = nn.t || "";
    if(tech === "x"){ lPluck(nn.s, 0, tt, {kind:"mute", vel:.55}); return; }
    if(tech === "h" || tech === "p"){
      lPluck(nn.s, nn.f, tt, {kind:"legato", vel: tech === "h" ? .5 : .46}); return; }
    if(tech === "s"){ if(lGlide(nn.s, nn.f, tt, Math.min(.14, dur*.6)))return; }
    if(tech === "r"){ if(lGlide(nn.s, nn.f, tt, Math.min(.18, dur*.7))) return; }
    const b = tech.match(/^(p?)b(\d)$/);
    if(b && b[1]){ lPluck(nn.s, nn.f, tt, {vel:.72, pre:+b[2]}); return; }
    const vel = ex.h === "A" ? .7 : .72;
    lPluck(nn.s, nn.f, tt, {vel, kind: ex.h === "A" ? "pick" : "pick", cut: tech === "st" ? dur*.45 : 0});
    if(b) lGlide(nn.s, null, tt + dur*.08, Math.min(.22, dur*.5), (+b[2]) * 100);
    if(tech === "v") lVibrato(nn.s, tt + Math.min(.1, nextGap*.25), Math.max(.15, nextGap), 30);
  });
}

function listenStop(){
  if(!L.playing) return;
  L.playing = false; cancelAnimationFrame(L.raf);
  const t = M.ctx.currentTime;
  Object.keys(L.voices).forEach(s => lStopVoice(s, t));
  L.nodes.forEach(n => { try{ n.stop(t + .05); }catch(e){} }); L.nodes = []; L.queue = [];
  highlight(-1); listenUI();
}
async function listenStart(){
  if(M.playing) stop(false);
  if(!M.ctx) M.ctx = new (window.AudioContext || window.webkitAudioContext)();
  if(M.ctx.state === "suspended") await M.ctx.resume();
  const ex = exById(S0.cur), n = ex.steps.length;
  const loops = Math.max(1, Math.min(4, Math.ceil(4 / Math.max(1, ex.nBeats))));
  L.playing = true; L.voices = {}; L.nodes = []; L.queue = [];
  let t = M.ctx.currentTime + .12;
  const durOf = i => 60 / M.bpm / ex.info[i].sub;
  const breath = window.breathOn ? breathOn(ex) : false;
  for(let r=0; r<loops; r++){ for(let i=0; i<n; i++){
    const dur = durOf(i);
    let gap = dur, j = i + 1; while(j < n && ex.steps[j] && (ex.steps[j].hold || ex.steps[j].pulse)){ gap += durOf(j); j++; }
    if(ex.info[i].k === 0){ // pulso suave para situar el ritmo
      const o = M.ctx.createOscillator(), g = M.ctx.createGain();
      o.type = "triangle"; o.frequency.value = (ex.info[i].b % 4 === 0) ? 1760 : 1175;
      const v = .18 * (+$("#vol").value/100);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(v,.0002), t + .002); g.gain.exponentialRampToValueAtTime(.0001, t + .04);
      o.connect(g).connect(M.ctx.destination); o.start(t); o.stop(t + .05); L.nodes.push(o);
    }
    lStep(ex, i, t, dur, gap);
    L.queue.push({t, i}); t += dur;
  }
  if(breath && r < loops - 1){ L.queue.push({t, i: n}); t += 60 / M.bpm; } }   /* v2.3 · respiro entre vueltas */
  L.end = t + .9;
  listenUI(); lDraw();
}
function lDraw(){
  if(!L.playing) return;
  const now = M.ctx.currentTime;
  while(L.queue.length && L.queue[0].t <= now) highlight(L.queue.shift().i);
  if(!L.queue.length && now > L.end - .8) highlight(-1);
  if(now >= L.end){ L.playing = false; L.nodes = []; L.voices = {}; listenUI(); return; }
  L.raf = requestAnimationFrame(lDraw);
}
function listenUI(){
  const b = $("#listenBtn"); if(!b) return;
  b.setAttribute("aria-pressed", L.playing);
  b.querySelector("span").textContent = L.playing ? "Stop" : "Listen";
  $("#listenHint").textContent = L.playing ? "" : `at ${M.bpm} BPM`;
}
$("#listenBtn").onclick = () => L.playing ? listenStop() : listenStart();
{ const _start = start; start = async function(){ listenStop(); return _start(); }; }
{ const _select = select; select = function(id, item){ listenStop(); _select(id, item); listenUI(); }; }
{ const _setBpm = setBpm; setBpm = function(v){ _setBpm(v); if(!L.playing) listenUI(); }; }
{ const _show = show; show = function(v){ if(v !== "practice") listenStop(); _show(v); }; }

/* ============ Ajustes, datos, acerca de y legal ============ */
const APP_VER = "2.15";
const PREF = Object.assign({theme:"auto", count:true, sub:false, wake:true}, LS.get("dys-prefs", {}));
const savePrefs = () => LS.set("dys-prefs", PREF);
function applyTheme(){
  const r = document.documentElement;
  if(PREF.theme === "auto") delete r.dataset.theme; else r.dataset.theme = PREF.theme;
  const dark = PREF.theme === "dark" || (PREF.theme === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute("content", dark ? "#2E3440" : "#ECEFF4"));
}
function segUI(id, val){ document.querySelectorAll(`#${id} button`).forEach(b => b.setAttribute("aria-pressed", b.dataset.v === String(val))); }
document.querySelectorAll("#prefTheme button").forEach(b => b.onclick = () => { PREF.theme = b.dataset.v; savePrefs(); applyTheme(); segUI("prefTheme", PREF.theme); });

/* Preferencias de práctica: se reflejan en los ajustes del metrónomo y viceversa */
function syncPracticePrefs(){
  $("#oCount").checked = PREF.count; $("#oSub").checked = PREF.sub;
  $("#prefCount").checked = PREF.count; $("#prefSub").checked = PREF.sub; $("#prefWake").checked = PREF.wake;
}
[["prefCount","count"],["prefSub","sub"],["prefWake","wake"]].forEach(([id,k]) => $("#"+id).onchange = e => { PREF[k] = e.target.checked; savePrefs(); syncPracticePrefs(); });
$("#oCount").addEventListener("change", e => { PREF.count = e.target.checked; savePrefs(); syncPracticePrefs(); });
$("#oSub").addEventListener("change", e => { PREF.sub = e.target.checked; savePrefs(); syncPracticePrefs(); });
function renderPrefDur(){
  const el = $("#prefDur"); el.innerHTML = "";
  DURS.forEach(d => { const b = document.createElement("button"); b.className = "mono"; b.dataset.v = d; b.textContent = (d/60) + "′";
    b.onclick = () => { S0.dur = d; saveUI(); renderDurs(); paintClock(); segUI("prefDur", d); }; el.appendChild(b); });
  segUI("prefDur", S0.dur);
}
{ const _start = start; start = async function(){ await _start(); if(!PREF.wake){ try{ M.wake?.release(); M.wake = null; }catch(e){} } }; }

/* Tus datos */
function dataWhere(){
  const n = Store.items.length, reg = n === 1 ? "log saved" : "logs saved";
  $("#dataWhere").innerHTML = Store.mode === "db"
    ? `<b>${n}</b> ${reg} in your trial-version account.`
    : `<b>${n}</b> ${reg} on this device. If you clear your browser data or uninstall the app, they are lost: export a backup now and then.`;
}
function msg(t){ $("#dataMsg").textContent = t; }
$("#dataExport").onclick = () => {
  const data = {app:"dextra-sinistra", v:1, exported: new Date().toISOString(), log: Store.items, plan: PlanState, ui: LS.get("dys-ui", {}), prefs: PREF};
  const blob = new Blob([JSON.stringify(data, null, 1)], {type:"application/json"});
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = `dextra-sinistra-${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  msg(`Backup exported with ${Store.items.length} ${Store.items.length === 1 ? "log" : "logs"}.`);
};
$("#dataImport").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if(!f) return;
  try{
    const d = JSON.parse(await f.text());
    if(d.app !== "dextra-sinistra" || !Array.isArray(d.log)) throw new Error("formato");
    const have = new Set(Store.items.map(i => i.id)); let added = 0;
    for(const it of d.log){
      if(!it || !it.id || !it.ex || have.has(it.id) || !ALL.has(it.ex)) continue;
      Store.items.push(it); added++;
      if(Store.mode === "db" && Store.col){ const {id, ...body} = it; try{ await Store.col.doc(id).set(body); }catch(err){} }
    }
    if(Store.mode !== "db") LS.set("dys-log", Store.items);
    if(d.plan && d.plan.D && d.plan.S){ Object.assign(PlanState, d.plan); savePlan(); }
    Store.changed(); dataWhere();
    msg(added ? `${added === 1 ? "Imported 1 new log" : "Imported " + added + " new logs"}. Logs you already had were not duplicated.` : "That backup had no new logs.");
  }catch(err){ msg("That file is not a Dextra Sinistra backup."); }
};
$("#dataWipe").onclick = async () => {
  if(!confirm("Delete all progress? This removes your logs, records and plan progress. It can’t be undone.")) return;
  if(!confirm("Confirm again: everything will be deleted.")) return;
  if(Store.mode === "db" && Store.col){ for(const it of Store.items){ try{ await Store.col.doc(it.id).delete(); }catch(e){} } }
  Store.items = []; LS.set("dys-log", []);
  Object.assign(PlanState, {hand:"D", D:{tpl:"libre", days:{}}, S:{tpl:"libre", days:{}}}); savePlan();
  Store.changed(); dataWhere(); msg("Progress deleted.");
};

/* Vista de ajustes */
function renderSettings(){ segUI("prefTheme", PREF.theme); syncPracticePrefs(); renderPrefDur(); dataWhere(); msg(""); $("#appVer").textContent = "Version " + APP_VER + (window.DS_BUILD ? " · " + window.DS_BUILD : ""); }
{ const _s = show; show = function(v){
    _s(v === "settings" ? "__none" : v);
    $("#settings").hidden = v !== "settings"; document.body.classList.toggle("insettings", v === "settings"); $("#v-settings").setAttribute("aria-pressed", v === "settings");
    if(v === "settings"){ renderSettings(); window.scrollTo(0,0); }
  }; }
$("#v-settings").onclick = () => show("settings");
$("#backHome").onclick = () => show("home");
Store.listeners.push(() => { if(!$("#settings").hidden) dataWhere(); });
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyTheme);
applyTheme(); syncPracticePrefs();
/* Idioma: dos versiones de la página (es: ./ · en: en.html); el progreso es el mismo */
const LANG = window.DS_LANG || "es";
function goLang(v){ if(v === LANG) return; LS.set("dys-lang", v); location.href = v === "en" ? "en.html" : "./"; }
document.querySelectorAll("#prefLang button").forEach(b => b.onclick = () => goLang(b.dataset.v));
segUI("prefLang", LANG);
/* ============ Nota raíz en escalas y arpegios (Sinistra y Ambas: alturas reales) ============ */
const ROOT_TUNE = {6:40,5:45,4:50,3:55,2:59,1:64};
const ROOT_BY_CAT = {"Enclosures en tríadas":0, "Enclosures en cuatriadas":0, "Enclosures en escala mayor":0, "Escala mayor":0, "Pentatónica":9, "Menor armónica":9, "Menor melódica":9, "3 notas por cuerda":9,
  "Arpegios de tríada":0, "Arpegios de cuatriada":0, "Frases combinadas":9};
const ROOT_NAME = {0:"Do", 4:"Mi", 9:"La"};
function rootOf(e){
  if(e.cat === "Escala en una cuerda"){ const m = e.name.match(/de (La|Mi) /); return m ? (m[1] === "Mi" ? 4 : 9) : null; }
  return ROOT_BY_CAT[e.cat] ?? null;
}
["S","A"].forEach(h => HANDS[h].EX.forEach(e => {
  const r = rootOf(e); if(r == null) return;
  let any = false;
  e.steps.forEach(st => (st && st.notes || []).forEach(nn => { if(nn.t !== "x" && (ROOT_TUNE[nn.s] + nn.f) % 12 === r){ nn.root = true; any = true; } }));
  if(any){ e.tags = (e.tags || []).concat("Raíz: " + ROOT_NAME[r]); e.rootPc = r; }
}));
HANDS.S.legend += " · boxed number = root note";
HANDS.A.legend += " · boxed number = root note";
function fretMark(cx, yy, nn, fingerCol){
  const fx = nn.t === "x" ? "×" : String(nn.f), wide = fx.length > 1 ? 9 : 6;
  let h;
  if(nn.root && nn.t !== "x"){
    h = `<rect x="${cx-wide-2}" y="${yy-9}" width="${2*wide+4}" height="18" rx="4" fill="var(--fg)"/>`;
    h += `<text x="${cx}" y="${yy+4}" text-anchor="middle" font-size="12" font-weight="600" font-family="var(--f-mono)" fill="var(--bg)">${fx}</text>`;
  } else {
    h = `<rect x="${cx-wide-1}" y="${yy-8}" width="${2*wide+2}" height="16" fill="var(--raise)"/>`;
    h += `<text x="${cx}" y="${yy+4}" text-anchor="middle" font-size="12" font-family="var(--f-mono)" fill="${nn.t === "x" ? "var(--muted)" : "var(--fg)"}">${fx}</text>`;
  }
  return h;
}
/* ============ Práctica libre: anterior / siguiente (botones, deslizar, flechas) ============ */
function navList(){ return filtered(); }
function navState(){
  const items = navList(), i = items.findIndex(e => e.id === S0.cur);
  return {items, i};
}
function navEx(d){
  if(Session.list.length) return;
  const {items, i} = navState(); if(!items.length) return;
  const j = i < 0 ? (d > 0 ? 0 : items.length - 1) : i + d;
  if(j < 0 || j >= items.length) return;
  const card = $(".excard");
  select(items[j].id);
  if(card && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    card.classList.remove("swl","swr"); void card.offsetWidth; card.classList.add(d > 0 ? "swl" : "swr");
  }
}
function updateNav(){
  const free = !Session.list.length, {items, i} = navState();
  ["#exPrev","#exNext"].forEach(s => $(s).hidden = !free);
  if(!free) return;
  $("#exPrev").disabled = !items.length || i === 0; $("#exNext").disabled = !items.length || i === items.length - 1;
  const lab = $("#standLabel"); let pos = lab.querySelector(".pos");
  if(!pos){ pos = document.createElement("span"); pos.className = "pos mono"; lab.appendChild(pos); }
  pos.textContent = i >= 0 ? `${fmtN(i + 1)} / ${fmtN(items.length)}` : `– / ${fmtN(items.length)}`;
}
$("#exPrev").onclick = () => navEx(-1);
$("#exNext").onclick = () => navEx(1);
{ const _rq = renderQueue; renderQueue = function(){ _rq(); updateNav(); }; }
{ const _rl = renderList; renderList = function(){ _rl(); updateNav(); }; }
/* Deslizar sobre la tarjeta (no sobre la tablatura, que tiene su propio desplazamiento) */
{ let sx = 0, sy = 0, st = 0, ok = false;
  const card = $(".excard");
  card.addEventListener("touchstart", e => { const t = e.touches[0]; ok = e.touches.length === 1 && !e.target.closest("#tab, details, button, input"); sx = t.clientX; sy = t.clientY; st = Date.now(); }, {passive:true});
  card.addEventListener("touchend", e => { if(!ok) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if(Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(dy) && Date.now() - st < 700) navEx(dx < 0 ? 1 : -1); }, {passive:true});
}
document.addEventListener("keydown", e => {
  if(!$("#modal").hidden || e.target.matches("input,select,textarea") || $("#practice").hidden) return;
  if(e.key === "ArrowRight"){ e.preventDefault(); navEx(1); }
  if(e.key === "ArrowLeft"){ e.preventDefault(); navEx(-1); }
});
/* ============ Reloj: +1 minuto y volver a empezar ============ */
const CLK = (window.DS_LANG === "en")
  ? {add:"Add one minute", restart:"Start the timer again", restartT:"Restart"}
  : {add:"Añadir un minuto", restart:"Volver a empezar el reloj", restartT:"Reiniciar"};
S0.extra = 0;
{ const _rd = renderDurs; renderDurs = function(){ _rd();
    const el = $("#durs");
    if(S0.extra) el.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", "false"));
    const sep = document.createElement("span"); sep.className = "dsep"; el.appendChild(sep);
    const add = document.createElement("button"); add.className = "mono clkbtn"; add.id = "addMin"; add.textContent = "+1′"; add.setAttribute("aria-label", CLK.add); add.title = CLK.add;
    add.onclick = () => { S0.dur += 60; S0.extra += 60; renderDurs(); paintClock(); };
    const rs = document.createElement("button"); rs.className = "clkbtn"; rs.id = "restartClock"; rs.setAttribute("aria-label", CLK.restart); rs.title = CLK.restartT;
    rs.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/></svg>';
    rs.onclick = () => { const was = M.playing; if(was) stop(false); Clock.elapsed = 0; paintClock(); if(was) start(); else playUI("Start"); };
    el.appendChild(add); el.appendChild(rs);
  }; }
/* Al cambiar de ejercicio, los minutos añadidos no se arrastran */
{ const _sel = select; select = function(id, item){ if(S0.extra){ S0.dur -= S0.extra; S0.extra = 0; } _sel(id, item); renderDurs(); }; }
/* Elegir una duración fija borra los minutos añadidos */
document.addEventListener("click", e => { const b = e.target.closest("#durs button:not(.clkbtn)"); if(b) S0.extra = 0; }, true);

/* ============ Plus: prueba de 14 días, modo gratuito y códigos firmados (sin conexión) ============ */
const DS_PUBLIC_KEY = {"kty":"EC","crv":"P-256","x":"HJOCYSfOvlqfMWNYlkWJaZmgDkBQqjvANe9uULc6G9s","y":"O_YaTjbNdwAQClXPaWr_lDpHz_u2B3LRaTWIK2LC_b4"};
const PLUS_URL_YEAR = "https://payhip.com/b/zntXF", PLUS_URL_LIFE = "https://payhip.com/b/N3Hnp";   // enlaces de Payhip (anual, para siempre)
const PLAY_SKUS = {year: "plus_anual", life: "plus_siempre"};   // productos únicos en Play Console (como en Memorándum)
const TRIAL_DAYS = 14;
function fmtN(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, window.DS_LANG === "en" ? "," : "."); }   // separador de miles siempre (9.817)
const PLX = (window.DS_LANG === "en") ? {
  plus: "Plus", title: "Dextra Sinistra Plus",
  b1: n => `${fmtN(n)} exercises from levels II to V`, b2: n => `Both hands: ${fmtN(n)} exercises`, b3: "The 4 guided plans for both hands, step by step",
  b4: n => `Free forever, no ads: ${fmtN(n)} exercises, metronome, timer and your progress`,
  year: "€19.99 a year", life: "€49.99 forever", yearSub: "You get a code by email. The year starts when you activate it.",
  playYear: p => `One year · ${p}`, playLife: p => `Forever · ${p}`, playNote: "One-off payment with Google Play, no automatic renewals. If you buy another year before yours ends, it’s added on.",
  playRestore: "Restore purchases", playRestored: "Purchase restored. Thank you!", playNothing: "No Plus purchases on this Google account.",
  playErr: "Google Play couldn’t complete it. Please try again.", playWait: "Loading Google Play prices…",
  ctxEx: c => `${c} is part of Plus. You can view it and listen to it; to practice and log it, unlock Plus.`,
  ctxTrial: (m, c) => `During your trial: ${fmtN(m)} min of practice and ${fmtN(c)} clean ${c === 1 ? "run" : "runs"}. Keep going with Plus.`,
  soon: "Coming soon: you’ll be able to buy it here.", haveCode: "Have a code?", codePh: "Paste your code here", activate: "Activate",
  notNow: "Not now", bad: "That code isn’t valid. Copy the whole thing, without spaces.", used: "This code is already active.",
  hasLife: "You already have Plus forever: no need to renew.", thanks: "Plus activated. Thank you!",
  extended: d => `Plus active until ${d}. Thank you!`,
  trialLeft: n => n === 1 ? "Plus trial · 1 day left" : `Plus trial · ${n} days left`,
  trialNotStarted: "14 days of Plus, from your first exercise",
  trialBody: n => `Everything is unlocked. When it ends you keep ${fmtN(n)} free exercises and all your progress.`,
  trialEnded: "Your Plus trial has ended", trialEndedBody: (f, n) => `You still have ${fmtN(f)} free exercises and all your progress. Plus unlocks the other ${fmtN(n)}, both hands together and the guided plans.`,
  seePlus: "See Plus", lockTitle: "Plus exercise", lockBody: "You can view it and listen to it. To practice and log it, unlock Plus.",
  lockedPlan: "Guided plans are part of Plus.", statusLife: "Plus forever. Thank you for your support.",
  statusYear: d => `Plus active until ${d}.`, statusExpired: d => `Your Plus ended on ${d}. Everything you logged is still here.`,
  statusTrial: n => `Plus trial: ${n === 1 ? "1 day" : n + " days"} left.`, statusTrialNew: "Plus trial: 14 days from your first exercise.",
  statusFree: n => `Free version: ${fmtN(n)} exercises, no ads.`,
  renew: "Renew", plusSec: "Plus", locale: "en-US"
} : {
  plus: "Plus", title: "Dextra Sinistra Plus",
  b1: n => `${fmtN(n)} ejercicios de los niveles II a V`, b2: n => `Ambas manos: ${fmtN(n)} ejercicios`, b3: "Los 4 planes guiados para las dos manos, paso a paso",
  b4: n => `Gratis para siempre y sin anuncios: ${fmtN(n)} ejercicios, metrónomo, reloj y tu progreso`,
  year: "19,99 € al año", life: "49,99 € para siempre", yearSub: "Recibes un código por correo. El año empieza a contar cuando lo activas.",
  playYear: p => `Un año · ${p}`, playLife: p => `Para siempre · ${p}`, playNote: "Pago único con Google Play, sin renovaciones automáticas. Si compras otro año antes de que acabe el tuyo, se suma.",
  playRestore: "Restaurar compras", playRestored: "Compra recuperada. ¡Gracias!", playNothing: "No hay compras de Plus en esta cuenta de Google.",
  playErr: "No se ha podido completar con Google Play. Inténtalo de nuevo.", playWait: "Cargando los precios de Google Play…",
  ctxEx: c => `${c} es de Plus. Puedes verlo y escucharlo; para practicarlo y registrarlo, desbloquea Plus.`,
  ctxTrial: (m, c) => `En tu prueba: ${fmtN(m)} min de práctica y ${fmtN(c)} ${c === 1 ? "pasada limpia" : "pasadas limpias"}. Sigue con Plus.`,
  soon: "Muy pronto podrás comprarlo aquí.", haveCode: "¿Tienes un código?", codePh: "Pega aquí tu código", activate: "Activar",
  notNow: "Ahora no", bad: "Ese código no es válido. Cópialo entero, sin espacios.", used: "Este código ya está activado.",
  hasLife: "Ya tienes Plus para siempre: no necesitas renovarlo.", thanks: "Plus activado. ¡Gracias!",
  extended: d => `Plus activo hasta el ${d}. ¡Gracias!`,
  trialLeft: n => n === 1 ? "Prueba de Plus · queda 1 día" : `Prueba de Plus · quedan ${n} días`,
  trialNotStarted: "14 días de Plus, desde tu primer ejercicio",
  trialBody: n => `Todo está desbloqueado. Al terminar conservas ${fmtN(n)} ejercicios gratis y todo tu progreso.`,
  trialEnded: "Tu prueba de Plus ha terminado", trialEndedBody: (f, n) => `Sigues teniendo ${fmtN(f)} ejercicios gratis y todo tu progreso. Plus desbloquea los otros ${fmtN(n)}, las dos manos a la vez y los planes guiados.`,
  seePlus: "Ver Plus", lockTitle: "Ejercicio de Plus", lockBody: "Puedes verlo y escucharlo. Para practicarlo y registrarlo, desbloquea Plus.",
  lockedPlan: "Los planes guiados son parte de Plus.", statusLife: "Plus para siempre. Gracias por tu apoyo.",
  statusYear: d => `Plus activo hasta el ${d}.`, statusExpired: d => `Tu Plus terminó el ${d}. Todo lo que registraste sigue aquí.`,
  statusTrial: n => `Prueba de Plus: ${n === 1 ? "queda 1 día" : "quedan " + n + " días"}.`, statusTrialNew: "Prueba de Plus: 14 días desde tu primer ejercicio.",
  statusFree: n => `Versión gratuita: ${fmtN(n)} ejercicios, sin anuncios.`,
  renew: "Renovar", plusSec: "Plus", locale: "es-ES"
};
const PL = Object.assign({trialStart: null, code: null, plan: null, exp: null, used: []}, LS.get("dys-plus", {}));
const savePL = () => LS.set("dys-plus", PL);
const isoDay = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
/* v2.13: la prueba de 14 días empieza con el primer ejercicio que se toca, no al abrir la app */
const startTrial = () => { if(!PL.trialStart){ PL.trialStart = isoDay(new Date()); savePL(); } };
let plusSigOK = false;
function trialLeft(){ if(!PL.trialStart) return TRIAL_DAYS; const d = Math.floor((Date.now() - new Date(PL.trialStart + "T00:00:00").getTime()) / 864e5); return Math.max(0, TRIAL_DAYS - d); }
function plusOwned(){ return PL.source === "play" ? !!PL.plan : !!(PL.code && plusSigOK); }
function plusState(){ if(!plusOwned()) return "none"; if(PL.plan === "year" && PL.exp && PL.exp < isoDay(new Date())) return "expired"; return PL.plan === "life" ? "life" : "year"; }
function isPlus(){ const s = plusState(); return s === "life" || s === "year" || trialLeft() > 0; }
const isFree = e => ((e.h === "D" || e.h === "S") && e.lvl === 1) || (e.b === "tab" && e.row === "2b");
const canPractice = e => isPlus() || isFree(e);
const fmtDay = d => new Date(d + "T00:00:00").toLocaleDateString(PLX.locale, {day:"numeric", month:"long", year:"numeric"});
let FREE_N = 0; const freeCount = () => FREE_N || (FREE_N = [...ALL.values()].filter(isFree).length);

/* v2.13 · App de Google Play (Trusted Web Activity): se abre con ?twa=1. Ahí se cobra con Google Play y no se enlaza a Payhip. */
function isPlayApp(){
  try{
    if(/[?&]twa=1/.test(location.search) || String(document.referrer).startsWith("android-app://com.dextrasinistra")){ sessionStorage.setItem("dsTwa", "1"); localStorage.setItem("dsTwa", "1"); }
    if(sessionStorage.getItem("dsTwa") === "1") return true;
    const sa = matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches;
    return localStorage.getItem("dsTwa") === "1" && /android/i.test(navigator.userAgent) && sa;
  }catch(e){ return /[?&]twa=1/.test(location.search); }
}

function b64uToBytes(s){ s = s.replace(/-/g,"+").replace(/_/g,"/"); while(s.length % 4) s += "="; const bin = atob(s); const a = new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) a[i] = bin.charCodeAt(i); return a; }
async function verifyDSCode(code){
  try{
    code = String(code || "").replace(/\s+/g, ""); if(!code.startsWith("DS-")) return null;
    if(!(window.crypto && crypto.subtle)) return null;
    const body = code.slice(3); if(body.length !== 94) return null;
    const pb = b64uToBytes(body.slice(0, 8)), sg = b64uToBytes(body.slice(8));
    const key = await crypto.subtle.importKey("jwk", DS_PUBLIC_KEY, {name:"ECDSA", namedCurve:"P-256"}, false, ["verify"]);
    if(!await crypto.subtle.verify({name:"ECDSA", hash:"SHA-256"}, key, sg, pb)) return null;
    const plan = (pb[0] & 15) === 2 ? "year" : (pb[0] & 15) === 1 ? "life" : null; if(!plan) return null;
    return {plan, v: pb[0] >> 4};
  }catch(e){ return null; }
}
async function checkPlus(){ plusSigOK = PL.code ? !!(await verifyDSCode(PL.code)) : false; refreshPlusUI(); }
async function activatePlus(code, msgEl){
  const say = t => { if(msgEl) msgEl.textContent = t; };
  const info = await verifyDSCode(code); if(!info){ say(PLX.bad); return false; }
  const clean = String(code).replace(/\s+/g, ""), key = clean.slice(-24), today = isoDay(new Date());
  if(PL.used.includes(key)){ say(PLX.used); return false; }
  if(plusState() === "life"){ say(PLX.hasLife); return false; }
  if(info.plan === "life"){ Object.assign(PL, {source: "code", code: clean, plan: "life", exp: null}); }
  else {
    const base = (plusState() === "year" && PL.exp > today) ? PL.exp : today;
    const d = new Date(base + "T00:00:00"); d.setFullYear(d.getFullYear() + 1);
    Object.assign(PL, {source: "code", code: clean, plan: "year", exp: isoDay(d)});
  }
  PL.used.push(key); savePL(); plusSigOK = true;
  say(PL.plan === "life" ? PLX.thanks : PLX.extended(fmtDay(PL.exp)));
  refreshPlusUI(); return true;
}

/* Hoja de Plus */
const lockedCount = () => [...ALL.values()].filter(e => !isFree(e)).length;
const ICO_LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>';
{
  const m = document.createElement("div"); m.className = "modal"; m.id = "plusModal"; m.hidden = true;
  const n23 = [...ALL.values()].filter(e => e.h !== "A" && e.lvl > 1).length, nA = HANDS.A.EX.length;
  m.innerHTML = `<div class="sheet plussheet" role="dialog" aria-modal="true" aria-labelledby="plusTitle">
    <div class="grab" aria-hidden="true"></div>
    <div class="plushead">${ICO_LOCK}<h3 id="plusTitle">${PLX.title}</h3></div>
    <p class="pctx" id="plusCtx" hidden></p>
    <ul class="plusben"><li>${PLX.b1(n23)}</li><li>${PLX.b2(nA)}</li><li>${PLX.b3}</li><li class="free">${PLX.b4(freeCount())}</li></ul>
    <div id="plusBuy"></div>
    <label class="mnote" for="plusCode">${PLX.haveCode}</label>
    <div class="plusrow"><input type="text" id="plusCode" placeholder="${PLX.codePh}" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button" class="btn" id="plusAct">${PLX.activate}</button></div>
    <p class="pmsg" id="plusMsg" role="status"></p>
    <div class="acts"><button type="button" class="btn ghost" id="plusClose">${PLX.notNow}</button></div>
  </div>`;
  document.body.appendChild(m);
  m.addEventListener("click", e => { if(e.target === m) m.hidden = true; });
  $("#plusClose").onclick = () => m.hidden = true;
  $("#plusAct").onclick = async () => { if(await activatePlus($("#plusCode").value, $("#plusMsg"))){ $("#plusCode").value = ""; setTimeout(() => m.hidden = true, 1600); } };
  document.addEventListener("keydown", e => { if(e.key === "Escape" && !m.hidden) m.hidden = true; });
}
/* v2.13 · compra: en la app de Google Play, con Google Play; en la web, con Payhip */
function plusBuyHTML(){
  if(isPlayApp()){
    if(!playSvc || !playPrices[PLAY_SKUS.year] || !playPrices[PLAY_SKUS.life]) return `<p class="pnote">${PLX.playWait}</p><p class="pnote"><button type="button" class="linkbtn" data-play-restore>${PLX.playRestore}</button></p>`;
    return `<div class="plusbuy"><button type="button" class="btn primary big" data-play-buy="year">${PLX.playYear(playPrices[PLAY_SKUS.year])}</button><button type="button" class="btn big" data-play-buy="life">${PLX.playLife(playPrices[PLAY_SKUS.life])}</button></div>
      <p class="pnote">${PLX.playNote} <button type="button" class="linkbtn" data-play-restore>${PLX.playRestore}</button></p>`;
  }
  return (PLUS_URL_YEAR && PLUS_URL_LIFE)
    ? `<div class="plusbuy"><a class="btn primary big" href="${PLUS_URL_YEAR}" target="_blank" rel="noopener">${PLX.year}</a><a class="btn big" href="${PLUS_URL_LIFE}" target="_blank" rel="noopener">${PLX.life}</a></div><p class="pnote">${PLX.yearSub}</p>`
    : `<div class="plusbuy"><span class="btn big off">${PLX.year}</span><span class="btn big off">${PLX.life}</span></div><p class="pnote">${PLX.soon}</p>`;
}
function trialStats(){
  if(!PL.trialStart) return null;
  const t0 = new Date(PL.trialStart + "T00:00:00").getTime(), its = Store.items.filter(i => i.t >= t0);
  const min = Math.round(its.reduce((a, i) => a + (+i.sec || 0), 0) / 60), clean = its.filter(i => i.q === 3).length;
  return min > 0 ? {min, clean} : null;
}
function openPlus(){
  if(M.playing) stop(false); $("#plusMsg").textContent = "";
  $("#plusBuy").innerHTML = plusBuyHTML();
  const ctx = $("#plusCtx"), cur = exById(S0.cur), ts = trialStats();
  const txt = (!$("#practice").hidden && cur && !canPractice(cur)) ? PLX.ctxEx(cur.code) : (ts && trialLeft() <= 3) ? PLX.ctxTrial(ts.min, ts.clean) : "";
  ctx.textContent = txt; ctx.hidden = !txt;
  $("#plusModal").hidden = false;
}
let playSvc = null; const playPrices = {};
function playFmt(pr){ try{ return new Intl.NumberFormat(PLX.locale, {style: "currency", currency: pr.currency}).format(+pr.value); }catch(e){ return pr.value + " " + pr.currency; } }
function playSay(t){ const m = $("#plusMsg"); if(m && !$("#plusModal").hidden) m.textContent = t; }
function grantPlay(plan, token){
  const today = isoDay(new Date());
  if(plan === "life") Object.assign(PL, {source: "play", plan: "life", exp: null, token: token || null});
  else {
    const base = (plusState() === "year" && PL.exp && PL.exp >= today) ? PL.exp : today;
    const d = new Date(base + "T00:00:00"); d.setDate(d.getDate() + 365);
    Object.assign(PL, {source: "play", plan: "year", exp: isoDay(d), token: token || null});
  }
  savePL(); refreshPlusUI();
}
async function playInit(){
  if(!isPlayApp() || !("getDigitalGoodsService" in window)) return;
  try{ playSvc = await window.getDigitalGoodsService("https://play.google.com/billing"); }catch(e){ playSvc = null; return; }
  if(!playSvc) return;
  try{ (await playSvc.getDetails(Object.values(PLAY_SKUS))).forEach(d => { if(d && d.price) playPrices[d.itemId] = playFmt(d.price); }); }catch(e){}
  if(!$("#plusModal").hidden) $("#plusBuy").innerHTML = plusBuyHTML();
  await playRestore(false);
}
async function playBuy(plan){
  if(!playSvc){ playSay(PLX.playErr); return; }
  let resp;
  try{ resp = await new PaymentRequest([{supportedMethods: "https://play.google.com/billing", data: {sku: PLAY_SKUS[plan]}}], {total: {label: "Total", amount: {currency: "EUR", value: "0"}}}).show(); }catch(e){ return; }
  const token = resp && resp.details && resp.details.purchaseToken;
  try{ if(token) await playSvc.consume(token); await resp.complete("success"); }catch(e){ try{ await resp.complete("fail"); }catch(_){} playSay(PLX.playErr); return; }
  grantPlay(plan, token); playSay(PLX.thanks); setTimeout(() => $("#plusModal").hidden = true, 1600);
}
async function playRestore(manual){
  if(!playSvc){ if(manual) playSay(PLX.playErr); return; }
  let found = null;
  try{
    for(const p of (await playSvc.listPurchases()) || []){
      const plan = p.itemId === PLAY_SKUS.life ? "life" : p.itemId === PLAY_SKUS.year ? "year" : null; if(!plan) continue;
      try{ await playSvc.consume(p.purchaseToken); }catch(e){}
      if(!found || plan === "life") found = {plan, token: p.purchaseToken, fresh: true};
    }
  }catch(e){ if(manual){ playSay(PLX.playErr); return; } }
  if(!found && playSvc.listPurchaseHistory){ try{ const ids = ((await playSvc.listPurchaseHistory()) || []).map(p => p.itemId); if(ids.includes(PLAY_SKUS.life)) found = {plan: "life"}; }catch(e){} }   /* el historial no trae fecha: solo restaura «para siempre»; un año consumido no se puede renovar gratis */
  const st = plusState(), has = st === "life" || st === "year";
  if(found && (found.fresh ? !(st === "life") : (found.plan === "life" ? st !== "life" : !has))){ grantPlay(found.plan, found.token); if(manual) playSay(PLX.playRestored); return; }
  if(manual) playSay(found ? PLX.playRestored : PLX.playNothing);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-play-buy]"); if(b){ playBuy(b.dataset.playBuy); return; }
  if(e.target.closest("[data-play-restore]")) playRestore(true);
});

/* Candados: practicar, registrar, planes y sesión aleatoria */
{ const _start = start; start = async function(){ if(!canPractice(exById(S0.cur))){ openPlus(); return; } startTrial(); return _start(); }; }
{ const _om = openModal; openModal = function(){ if(!canPractice(exById(S0.cur))){ openPlus(); return; } return _om(); }; }
$("#logBtn").onclick = () => { if(M.playing) stop(false); openModal(); };
{ const _sps = startPlanSession; startPlanSession = function(){ if(!isPlus()){ openPlus(); return; } return _sps(); }; }
$("#tpls").addEventListener("click", e => { const b = e.target.closest("[data-tpl]"); if(b && b.dataset.tpl !== "libre" && !isPlus()){ e.stopPropagation(); e.preventDefault(); openPlus(); } }, true);
{ const _mk = $("#mkSession").onclick; $("#mkSession").onclick = () => {
    if(isPlus()) return _mk();
    if(HAND === "A"){ openPlus(); return; }
    const lv = S0.lvl; S0.lvl = "1"; try{ _mk(); } finally { S0.lvl = lv; }
    Session.list = Session.list.filter(it => isFree(exById(it.id)));
    if(Session.list.length) select(Session.list[0].id, Session.list[0]); else renderQueue();
  }; }

/* Marcas en la lista, la tarjeta, el inicio y Ajustes */
{ const _rl = renderList; renderList = function(){ _rl(); if(isPlus()) return;
    const items = filtered(); document.querySelectorAll("#list .item").forEach((b, i) => { const e = items[i]; if(e && !isFree(e)){ b.classList.add("locked"); const mt = b.querySelector(".meta"); if(mt && !mt.querySelector(".lk")) mt.insertAdjacentHTML("afterbegin", `<span class="lk">${ICO_LOCK}</span>`); } }); }; }
function lockNote(){
  let el = $("#lockNote");
  if(!el){ el = document.createElement("div"); el.id = "lockNote"; el.className = "locknote"; $("#exTags").after(el); }
  const e = exById(S0.cur), locked = !canPractice(e);
  el.hidden = !locked;
  if(locked) el.innerHTML = `${ICO_LOCK}<div><b>${PLX.lockTitle}</b><span>${PLX.lockBody}</span></div><button type="button" class="btn" data-plus>${PLX.seePlus}</button>`;
  $("#playBtn").classList.toggle("lockedplay", locked);
}
{ const _sel = select; select = function(id, item){ _sel(id, item); lockNote(); }; }
document.addEventListener("click", e => { if(e.target.closest("[data-plus]")) openPlus(); });
function plusBanner(){
  let el = $("#plusBanner");
  if(!el){ el = document.createElement("div"); el.id = "plusBanner"; el.className = "plusbanner"; $("#continue").before(el); }
  const s = plusState(), t = trialLeft();
  if(s === "life" || s === "year"){ el.hidden = true; return; }
  el.hidden = false;
  if(!PL.trialStart) el.innerHTML = `<div><b>${PLX.trialNotStarted}</b><span>${PLX.trialBody(freeCount())}</span></div><button type="button" class="btn" data-plus>${PLX.seePlus}</button>`;
  else if(t > 0) el.innerHTML = `<div><b>${PLX.trialLeft(t)}</b><span>${PLX.trialBody(freeCount())}</span></div><button type="button" class="btn" data-plus>${PLX.seePlus}</button>`;
  else el.innerHTML = `<div><b>${s === "expired" ? PLX.statusExpired(fmtDay(PL.exp)) : PLX.trialEnded}</b><span>${PLX.trialEndedBody(freeCount(), lockedCount())}</span></div><button type="button" class="btn primary" data-plus>${s === "expired" ? PLX.renew : PLX.seePlus}</button>`;
  el.classList.toggle("ending", !!PL.trialStart && t > 0 && t <= 3);
}
{ const _rh = renderHome; renderHome = function(){ _rh(); plusBanner(); }; }
function plusStatusText(){
  const s = plusState();
  if(s === "life") return PLX.statusLife;
  if(s === "year") return PLX.statusYear(fmtDay(PL.exp));
  if(s === "expired") return PLX.statusExpired(fmtDay(PL.exp));
  if(!PL.trialStart) return PLX.statusTrialNew;
  return trialLeft() > 0 ? PLX.statusTrial(trialLeft()) : PLX.statusFree(freeCount());
}
{
  const sec = document.createElement("div"); sec.innerHTML = `<div class="sect">${PLX.plusSec}</div><div class="card setcard"><div class="setrow"><div><b>${PLX.title}</b><small id="plusStatus"></small></div><button type="button" class="btn" data-plus>${PLX.seePlus}</button></div></div>`;
  const first = $("#settings .sect"); [...sec.children].forEach(c => first.before(c));
}
function refreshPlusUI(){
  const st = $("#plusStatus"); if(st) st.textContent = plusStatusText();
  plusBanner();
  renderList(); lockNote();
}
{ const _rs = renderSettings; renderSettings = function(){ _rs(); const st = $("#plusStatus"); if(st) st.textContent = plusStatusText(); }; }
checkPlus().then(() => playInit()).catch(() => {});

/* ============ Estructura compacta (v0.10) ============ */
const EN9 = window.DS_LANG === "en";
const T9 = EN9 ? {
  streakDays: n => n === 1 ? "day streak" : "day streak", week:"this week", clean: n => n === 1 ? "clean run" : "clean runs",
  random:"Random session", randomA:"Random session · 5 fretboard maps", randomD:"Random session · one exercise per area",
  ambasPlans:"Plans for both hands together are coming soon. Meanwhile you can follow a plan for each hand:",
  seeD:"Dextra plans", seeS:"Sinistra plans", close:"Close", toConsole:"Go to the metronome",
  trial: n => `Plus trial · ${n} ${n === 1 ? "day" : "days"} left`, seePlus:"See Plus", trialNew:"Plus trial · 14 days from your first exercise",
  hands:"Hand", listenTitle:"Just to hear the pattern. When you practice, only the metronome plays.",
  dataWhere: n => `<b>${n}</b> ${n === 1 ? "log" : "logs"} on this device. Export a backup now and then.`
} : {
  streakDays: n => n === 1 ? "día de racha" : "días de racha", week:"esta semana", clean: n => n === 1 ? "limpia" : "limpias",
  random:"Sesión aleatoria", randomA:"Random session · 5 fretboard maps", randomD:"Sesión aleatoria · un ejercicio por rama",
  ambasPlans:"Los planes para las dos manos a la vez llegarán pronto. Mientras, puedes seguir un plan para cada mano:",
  seeD:"Planes de Dextra", seeS:"Planes de Sinistra", close:"Cerrar", toConsole:"Ir al metrónomo",
  trial: n => `Prueba de Plus · ${n === 1 ? "queda 1 día" : "quedan " + n + " días"}`, seePlus:"Ver Plus",
  hands:"Mano", listenTitle:"Solo para oír el patrón. Al practicar suena solo el metrónomo.",
  dataWhere: n => `<b>${n}</b> ${n === 1 ? "log" : "logs"} en este dispositivo. Exporta una copia de vez en cuando.`
};
const ICO9 = {
  flame:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 3.4 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.6 1.3-4.4 2.6-5.6.1 1.9.8 3.1 2 3.6-.4-3.2-.3-6.2.9-9z"/></svg>',
  shuffle:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h3.5c4 0 5 10 9 10H20M4 17h3.5c1.6 0 2.7-1.6 3.6-3.5M14 9.5c.8-1.4 1.8-2.5 3-2.5H20M17.5 4.5 20 7l-2.5 2.5M17.5 14.5 20 17l-2.5 2.5"/></svg>',
  x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
};

/* 1 · Inicio: la racha pasa a una línea discreta bajo el saludo; sin nota al pie */
{
  const hs = $("#homeStats"); hs.className = "streakline"; $(".hello").after(hs);
  $("#homeFoot")?.remove();
  const _rh = renderHome;
  renderHome = function(){
    _rh();
    const it = Store.items, now = Date.now();
    const week = Math.round(it.filter(i => now - i.t < 7*864e5).reduce((s,i) => s + i.sec, 0)/60);
    const days = new Set(it.map(i => dayKey(i.t))); let streak = 0;
    for(let k = 0; k < 400; k++){ if(days.has(dayKey(now - k*864e5))) streak++; else if(k > 0) break; }
    const clean = it.filter(i => now - i.t < 7*864e5 && i.q === 3).length;
    hs.innerHTML = `<span class="fl${streak ? " on" : ""}">${ICO9.flame}<b class="mono">${streak}</b> ${T9.streakDays(streak)}</span><span><b class="mono">${week}′</b> ${T9.week}</span><span><b class="mono">${clean}</b> ${T9.clean(clean)}</span>`;
  };
}

/* prueba de Plus: una línea bajo el saludo, no una tarjeta */
{ const _pb = plusBanner; plusBanner = function(){
    _pb(); const pb = $("#plusBanner"); if(!pb || pb.hidden) return;
    if(trialLeft() > 0){
      const end = !!PL.trialStart && trialLeft() <= 3;
      pb.className = "plusline" + (end ? " ending" : "");
      pb.innerHTML = `<span>${PL.trialStart ? T9.trial(trialLeft()) : T9.trialNew}</span><button type="button" class="linkbtn" data-plus>${T9.seePlus} →</button>`;
      $("#homeStats").after(pb);
    } else { pb.classList.remove("plusline"); pb.classList.add("plusbanner"); $("#continue").before(pb); }
  }; }

/* 2 · Práctica: barra superior fija y minirreproductor cuando el metrónomo queda fuera de la pantalla */
{
  const mini = document.createElement("div"); mini.id = "miniPlayer"; mini.className = "miniplayer"; mini.hidden = true;
  mini.innerHTML = `<button type="button" class="mpinfo" aria-label="${T9.toConsole}"><b class="mono" id="mpBpm"></b><span class="mono" id="mpClock"></span></button><button type="button" class="mpplay" id="mpPlay"></button>`;
  document.body.appendChild(mini);
  const sync = () => { $("#mpBpm").textContent = $("#bpmN").textContent + " BPM"; $("#mpClock").textContent = $("#clock").textContent;
    const pb = $("#playBtn"); $("#mpPlay").innerHTML = pb.innerHTML; $("#mpPlay").setAttribute("aria-label", pb.getAttribute("aria-label") || "");
    $("#mpPlay").classList.toggle("lockedplay", pb.classList.contains("lockedplay")); };
  const mo = new MutationObserver(sync);
  ["#bpmN","#clock","#playBtn"].forEach(s => mo.observe($(s), {childList:true, subtree:true, characterData:true, attributes:true}));
  sync();
  $("#mpPlay").onclick = () => $("#playBtn").click();
  mini.querySelector(".mpinfo").onclick = () => $(".console2").scrollIntoView({behavior:"smooth", block:"end"});
  let consoleVisible = true;
  const upd = () => { mini.hidden = !(document.body.classList.contains("practicing") && !document.body.classList.contains("libopen") && !consoleVisible && matchMedia("(max-width:760px)").matches); };
  new IntersectionObserver(es => { es.forEach(e => consoleVisible = e.isIntersecting); upd(); }, {threshold:0, rootMargin:"0px 0px -90px 0px"}).observe($("#playBtn"));
  const _sh = show; show = function(v){ _sh(v); upd(); };
  new MutationObserver(upd).observe(document.body, {attributes:true, attributeFilter:["class"]});
  addEventListener("resize", upd);
}

/* 3 · Ficha del ejercicio: menos líneas */
{
  $(".listenrow .lnote")?.remove();
  $("#listenBtn").title = T9.listenTitle;
  const _sel = select; select = function(id, item){ _sel(id, item); const b = $("#exBest"); if(/sin registro|no record yet/.test(b.textContent)) b.textContent = "—"; };
}

/* 4 · Lista: filtros en una fila con desplazamiento; aleatoria junto al recuento; cambio de mano dentro de la lista */
{
  const row = $("#mkSession").parentElement; const cnt = $("#count");
  const wrap = document.createElement("div"); wrap.className = "countrow"; cnt.before(wrap); wrap.append(cnt);
  const mk = $("#mkSession"); mk.style.flex = ""; mk.className = "linkbtn shuf"; wrap.append(mk); row.remove();
  const ch = $(".curhand"); ch.innerHTML = `<div class="seg libseg" role="group" aria-label="${T9.hands}">` +
    ["D","S","A"].map(h => `<button type="button" data-lh="${h}"><span class="dot" style="background:${h === "A" ? "linear-gradient(90deg,var(--acc-s) 0 50%,var(--acc-d) 50%)" : "var(--acc-" + h.toLowerCase() + ")"}"></span>${HANDS[h].short}</button>`).join("") + `</div><b id="handName" class="deskonly"></b><span id="handSub" class="deskonly"></span>`;
  ch.querySelectorAll("[data-lh]").forEach(b => b.onclick = () => { if(HAND === b.dataset.lh) return; if(M.playing) stop(false); setHand(b.dataset.lh); document.body.classList.add("libopen"); });
  const mkLabel = () => { mk.innerHTML = ICO9.shuffle + `<span>${T9.random}</span>`; mk.title = HAND === "A" ? T9.randomA : T9.randomD; mk.setAttribute("aria-label", mk.title); };
  $("#handName").textContent = HANDS[HAND].name; $("#handSub").textContent = HANDS[HAND].sub;
  const _sh = setHand; setHand = function(h, f){ _sh(h, f); mkLabel(); document.querySelectorAll("[data-lh]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lh === h)); if(!$("#plan").hidden) renderPlan(); };
  mkLabel(); document.querySelectorAll("[data-lh]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lh === HAND));
}

/* 5 · Plan: la mano se elige arriba (una sola vez); sin tarjeta «Libre» duplicada */
{
  document.querySelectorAll("[data-hsel]").forEach(b => b.onclick = () => {
    const h = b.dataset.hsel;
    if(!$("#plan").hidden){ if(HAND !== h){ if(M.playing) stop(false); setHand(h); } return; }
    if(HAND !== h){ if(M.playing) stop(false); setHand(h); } show("practice");
  });
  /* v1.2: los planes son conjuntos (Dextra + Sinistra + Ambas); ya no dependen de la mano elegida. Ver comb14.js */
  renderPlanHands = function(){ $("#planHands").innerHTML = ""; document.body.classList.remove("planamb"); };
  const _rp = renderPlan; renderPlan = function(){
    _rp();
    if(PS().tpl === "libre") document.querySelectorAll("#tpls .tpl").forEach(c => { if(c.querySelector('[data-tpl="libre"]') || c.classList.contains("on")) c.remove(); });
  };
  const _sh = show; show = function(v){ _sh(v); document.body.dataset.view = v; if(v !== "plan") document.body.classList.remove("planamb"); };
}

/* 6 · Registrar: cerrar con ×, una sola acción principal */
{
  const sheet = $("#logForm"); const head = sheet.querySelector("#mTitle").parentElement;
  const wrapH = document.createElement("div"); wrapH.className = "sheethead"; head.before(wrapH); wrapH.append(head);
  const x = document.createElement("button"); x.type = "button"; x.className = "iconbtn sheetx"; x.setAttribute("aria-label", T9.close); x.innerHTML = ICO9.x;
  x.onclick = () => $("#mCancel").click(); wrapH.append(x);
  $("#mCancel").hidden = true;
  const mn = $(".mnote"); const inp = $("#mNote"); const lab = document.createElement("span"); lab.className = "mlab";
  while(mn.firstChild && mn.firstChild !== inp) lab.append(mn.firstChild); mn.prepend(lab);
}

/* 7 · Ajustes: texto de datos más corto */
{ const _dw = dataWhere; dataWhere = function(){ _dw(); if(Store.mode !== "db") $("#dataWhere").innerHTML = T9.dataWhere(Store.items.length); }; }

/* ============ Inicio compacto: seguir donde lo dejaste + manos grandes (v0.11) ============ */
const T10 = window.DS_LANG === "en" ? {
  resume:"Pick up where you left off", start:"Start here", plan:"plan", week:"Week", day:"day", exs:"exercises",
  noPlan:"No guided plan", seePlans:"See plans", planOf:(h,n) => `${h} · ${n} plan`, planBoth:n => `${n} plan · both hands`, done:"Plan completed", next:"Choose the next level",
  deload:"deload", lv:"Beginner · Intermediate · Advanced · Expert", go:"Play", ex:"exercises", ph:"phrases"
} : {
  resume:"Seguir donde lo dejaste", start:"Empieza por aquí", plan:"plan", week:"Semana", day:"day", exs:"ejercicios",
  noPlan:"Sin plan guiado", seePlans:"Ver planes", planOf:(h,n) => `${h} · Plan ${n}`, planBoth:n => `Plan ${n} · las dos manos`, done:"Plan completado", next:"Elige el siguiente nivel",
  deload:"descarga", lv:"Inicial · Intermedio · Avanzado · Experto", go:"Tocar", ex:"ejercicios", ph:"frases"
};
{
  const _rh = renderHome;
  renderHome = function(){
    _rh();
    const c = $("#continue"); c.className = "contcard2";
    /* 1 · último ejercicio (de cualquier mano) */
    const last = ALL.get(S0.cur) || EX[0], logged = Store.items.length > 0;
    const bpm = S0.bpm[last.id] || last.bpm[0];
    let html = `<button class="resume" id="hResume" style="--accent:var(--acc-${last.h === "S" ? "s" : "d"})">
      <span class="rtxt"><span class="eyebrow">${logged ? T10.resume : T10.start}</span>
      <b>${last.name}</b><span class="rmeta"><span class="mono">${last.code}</span> · ${HANDS[last.h].short} · <span class="mono">${bpm} BPM</span></span></span>
      <span class="rplay" aria-hidden="true">${ICO.play}</span></button>`;
    /* 2 · plan guiado: una fila */
    const h = PlanState.hand, ps = PlanState[h], p = HANDS[h].PLANS[ps.tpl];
    if(p){
      const pos = planPos(p, ps.days[ps.tpl] || 0);
      if(pos.finished) html += `<button class="planrow" id="hPlan2"><span><b>${(h === "A" ? T10.planBoth(p.n) : T10.planOf(HANDS[h].name, p.n))}</b><small>${T10.done} · ${T10.next}</small></span><span class="go">›</span></button>`;
      else { const bl = sessionBlocks(pos), tot = bl.reduce((a,b) => a + b.min, 0);
        html += `<button class="planrow" id="hCont2" style="--accent:var(--acc-${h === "S" ? "s" : "d"})"><span><b>${(h === "A" ? T10.planBoth(p.n) : T10.planOf(HANDS[h].name, p.n))}</b><small>${T10.week} ${pos.week} · ${T10.day} ${pos.dw} · ${bl.length} ${T10.exs} · ${tot} min${pos.deload ? " · " + T10.deload : ""}</small></span><span class="rplay sm" aria-hidden="true">${ICO.play}</span></button>`; }
    } else html += `<button class="planrow" id="hPlan2"><span><b>${T10.noPlan}</b><small>${T10.lv}</small></span><span class="go">${T10.seePlans} ›</span></button>`;
    c.innerHTML = html;
    $("#hResume").onclick = () => { select(last.id); show("practice"); };
    if($("#hCont2")) $("#hCont2").onclick = startPlanSession;
    if($("#hPlan2")) $("#hPlan2").onclick = () => show("plan");
  };
  document.querySelectorAll(".handcard").forEach(b => { b.classList.add("hc2"); const sm = b.querySelector("small"); if(sm) sm.innerHTML = sm.innerHTML.replace(/<br>/g, " "); b.insertAdjacentHTML("beforeend", '<span class="chev" aria-hidden="true">›</span>'); });
}

/* ============ Buscador general: todos los ejercicios de las tres manos ============ */
const T11 = window.DS_LANG === "en" ? {
  btn:"Search all exercises", ph:"Search: D-1204, sweep, bend, A minor…", close:"Close", none:"No exercises match.",
  count:(n,t) => `${n} of ${t} exercises`, more:n => `and ${n} more: narrow your search`, hint:"Type a code, technique, rhythm, key or string. Every word must match.",
  level:"Level", sug:["D-1204","sweep","bend","sextuplets","vibrato","harmonic minor","level I"]
} : {
  btn:"Buscar en todos los ejercicios", ph:"Buscar: D-1204, sweep, bend, La menor…", close:"Cerrar", none:"Ningún ejercicio coincide.",
  count:(n,t) => `${n} of ${t} exercises`, more:n => `y ${n} más: afina la búsqueda`, hint:"Escribe un código, técnica, ritmo, tonalidad o cuerda. Tienen que coincidir todas las palabras.",
  level:"Nivel", sug:["D-1204","sweep","bend","seisillos","vibrato","menor armónica","nivel I"]
};
const ICO_SEARCH = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 20 20"/></svg>';
function hl11(name, words){
  const esc = t => t.replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const n = norm11(name); const marks = new Array(name.length).fill(false);
  words.forEach(w => { const ww = w.replace(/[^a-z0-9#½]+/g, ""); if(!ww) return; let i = n.indexOf(ww); while(i >= 0){ if(i === 0 || !/[a-z0-9]/.test(n[i-1])){ for(let k = i; k < i + ww.length && k < name.length; k++) marks[k] = true; } i = n.indexOf(ww, i + 1); } });
  let out = "", on = false; for(let k = 0; k < name.length; k++){ if(marks[k] && !on){ out += "<mark>"; on = true; } if(!marks[k] && on){ out += "</mark>"; on = false; } out += esc(name[k]); } return out + (on ? "</mark>" : "");
}
const norm11 = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
let GIDX = null;
function gIndex(){
  if(GIDX) return GIDX;
  GIDX = [...ALL.values()].map((e, i) => ({e, i, n: " " + norm11(e.name + " " + e.code + " " + e.code.replace("-", "")).replace(/[^a-z0-9#½]+/g, " ") + " ",
    t: " " + norm11([e.code, e.code.replace("-", ""), e.name, e.cat, e.subLabel, brOf(e).n, HANDS[e.h].name, HANDS[e.h].short, HANDS[e.h].sub, T11.level + " " + ROMAN[e.lvl], ...(e.tags || [])].join(" ")).replace(/[^a-z0-9#½]+/g, " ") + " "}));
  return GIDX;
}
{
  const ov = document.createElement("div"); ov.id = "gsearch"; ov.className = "gsearch"; ov.hidden = true;
  ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", T11.btn);
  ov.innerHTML = `<div class="gshead"><label class="gsbox">${ICO_SEARCH}<input id="gsQ" type="search" autocomplete="off" enterkeyhint="go" placeholder="${T11.ph}" aria-label="${T11.btn}"></label><button type="button" class="iconbtn" id="gsClose" aria-label="${T11.close}">${ICO9.x}</button></div><div class="gscount" id="gsCount"></div><div class="gslist" id="gsList" role="list"></div>`;
  document.body.appendChild(ov);
  const MAX = 80;
  let res = [];
  function run(){
    const words = norm11($("#gsQ").value).split(/\s+/).filter(Boolean);
    const idx = gIndex(), list = $("#gsList");
    if(!words.length){ res = []; $("#gsCount").textContent = T11.hint; list.innerHTML = `<div class="gssug">${T11.sug.map(q => `<button type="button" class="chip" data-q="${q}">${q}</button>`).join("")}</div>`;
      list.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { $("#gsQ").value = b.dataset.q; run(); $("#gsQ").focus(); }); return; }
    /* cada palabra tiene que empezar una palabra del ejercicio; primero los que lo cumplen en el nombre */
    const ws = words.map(w => " " + w.replace(/[^a-z0-9#½]+/g, " ").trim());
    res = idx.filter(x => ws.every(w => x.t.includes(w))).map(x => ({x, s: ws.filter(w => x.n.includes(w)).length}))
      .sort((a, b) => b.s - a.s || a.x.i - b.x.i).map(r => r.x.e);
    $("#gsCount").textContent = res.length ? T11.count(res.length, idx.length) : T11.none;
    list.innerHTML = res.slice(0, MAX).map((e, i) => {
      const lock = typeof isFree === "function" && !isPlus() && !isFree(e);
      return `<button type="button" class="gsitem${lock ? " locked" : ""}" data-i="${i}" role="listitem"><span class="dot" style="background:${brOf(e).c}"></span><span class="gst"><b>${hl11(e.name, words)}</b><small>${lock ? `<span class="lk">${ICO_LOCK}</span>` : ""}<span class="mono">${e.code}</span> · ${HANDS[e.h].short} · ${brOf(e).n} · ${ROMAN[e.lvl]}</small></span></button>`;
    }).join("") + (res.length > MAX ? `<div class="gsmore">${T11.more(res.length - MAX)}</div>` : "");
    list.querySelectorAll(".gsitem").forEach(b => b.onclick = () => pick(res[+b.dataset.i]));
  }
  function pick(e){ if(!e) return; close(); if(M.playing) stop(false); select(e.id); show("practice"); window.scrollTo(0,0); }
  function open(){ ov.hidden = false; document.body.classList.add("gsopen"); $("#gsQ").focus(); run(); setTimeout(() => $("#gsQ").focus(), 30); }
  function close(){ ov.hidden = true; document.body.classList.remove("gsopen"); }
  let tmr; $("#gsQ").addEventListener("input", () => { clearTimeout(tmr); tmr = setTimeout(run, 90); });
  $("#gsQ").addEventListener("keydown", e => { if(e.key === "Enter"){ e.preventDefault(); clearTimeout(tmr); run(); pick(res[0]); } if(e.key === "Escape") close(); });
  $("#gsClose").onclick = close;
  ov.addEventListener("keydown", e => { if(e.key === "Escape") close(); });
  /* botones: cabecera (todas las vistas) y barra del ejercicio */
  const mkBtn = id => { const b = document.createElement("button"); b.type = "button"; b.id = id; b.className = "iconbtn gsbtn"; b.setAttribute("aria-label", T11.btn); b.title = T11.btn; b.innerHTML = ICO_SEARCH; b.onclick = open; return b; };
  $("header.top .brand").append(mkBtn("gsOpen"));
  $("#libBtn").before(mkBtn("gsOpen2"));
  document.addEventListener("keydown", e => { if(e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && ov.hidden){ e.preventDefault(); open(); } });
}
/* etiqueta de la barra del ejercicio: el texto se recorta con puntos suspensivos en vez de partir la línea */
{ const _rq = renderQueue; renderQueue = function(){ _rq(); const lab = $("#standLabel");
    [...lab.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).forEach(n => { const s = document.createElement("span"); s.className = "lt"; s.textContent = n.textContent; n.replaceWith(s); }); };
  renderQueue(); }
/* altura de la cabecera fija, para que la barra del ejercicio se pegue justo debajo */
{ const hh = () => document.documentElement.style.setProperty("--hh", $("header.top").offsetHeight + "px");
  new ResizeObserver(hh).observe($("header.top")); addEventListener("resize", hh); hh(); }

/* ============ v1.0 · diseño profesional: Inicio, consola fija, registrar, progreso, ajustes, compartir ============ */
const EN12 = window.DS_LANG === "en";
const LOC12 = EN12 ? "en-US" : "en-US";
const T12 = EN12 ? {
  hiNew: n => n ? `Welcome, ${n}.` : "Welcome.", hiToday: n => n ? `Nice work today, ${n}.` : "Nice work today.",
  hiStreak: (d, n) => `${d} days in a row${n ? ", " + n : ""}. Keep it going.`, hiMiss: n => n ? `We missed you, ${n}.` : "We missed you.",
  hiDef: n => n ? `What are we working on today, ${n}?` : "What are we working on today?",
  week: "week", of: "of", min: "min", days: n => n === 1 ? "day" : "days", today: "Today", last7: n => `Last 7 days: you practiced on ${n}`,
  wd: ["S","M","T","W","T","F","S"],
  best: "Your best progress", bestTxt: (g, left) => `+${g} BPM this week.` + (left > 0 ? ` ${left} to the goal.` : " Goal reached."),
  bestNone: "Log clean runs and your best progress will show up here.",
  weak: "To reinforce", weakTense: (n, k, bpm) => `${n} of ${k} runs tense. Try it at ${bpm} BPM.`, weakOld: d => `You haven’t played it in ${d} days.`,
  weakNone: "When something resists, you’ll see it here with a tempo to get it back.",
  map: "Your exercise map", touched: (a, b) => `<b class="mono">${a}</b> of <span class="mono">${b}</span> played`,
  recGoal: (r, g) => `record <span class="mono">${r}</span> / <span class="mono">${g} BPM</span>`, noRec: (s, g) => `<span class="mono">${s} → ${g} BPM</span>`,
  range: "Range", record: "Clean record", next: "Next time", listenNote: "Just to hear the pattern",
  library: "Library", nEx: n => `${fmtN(n)} exercises`, all: "All", exCol: "Exercise", recCol: "Record / goal",
  qT: "Tense", qC: "Controlled", qL: "Clean", qTd: b => `Next: <span class="mono">${b}</span> (−10%)`, qCd: b => `Keep <span class="mono">${b}</span>`,
  qLd: (b, done) => done ? `Goal reached` : `Next: <span class="mono">${b}</span> (+4)`, minutes: "Minutes", less: "Less", more: "More",
  p7: "7 days", p14: "14 days", p30: "30 days", practiced: "practiced", streakL: "day streak", cleanL: "clean runs", share: "Share your progress",
  perDay: "Minutes per day", toGoal: "Path to goal", byArea: "Time by area", history: "History",
  you: "You", name: "Your name", namePh: "Optional", goal: "Weekly goal", goalNote: "For the ring on Home.",
  shTitle: "Share your progress", shWeek: "My week", shRec: "New record", shStreak: "Streak", shMap: "Map", shDare: "Dare",
  shName: "Show my name", shBg: "Background", light: "Light", dark: "Dark", shShare: "Share", shSave: "Save image", close: "Close",
  sWeekOf: n => n ? `${n}’s week` : "My week", sDays: "days playing", sStreak: "day streak", sClean: "clean runs", sBest: "Best progress",
  sTag: "Guitar technique", sNewRec: h => `New record · ${h}`, sCleanRun: "BPM · clean run", sIn7: "in 7 days", sGoal: "goal",
  sStreakBig: "days in a row", sHours: "practiced", sDare: h => `Dare · ${h}`, sDareQ: b => `Can you play it clean at ${b} BPM?`,
  sFind: "find it in the app", sMine: b => `My record: ${b} BPM. Your turn.`, sMineNone: "Your turn.", sMap: "Exercise map", sExplored: "explored",
  sNoData: "Log a few runs and your progress will appear here.",
  toastRec: (b) => `New record: ${b} BPM`, toastShare: "Share", saved: "Image saved.", shareFail: "Couldn’t open the share menu: image downloaded."
} : {
  hiNew: n => n ? `Hola, ${n}.` : "Hola.", hiToday: n => n ? `Buen trabajo hoy, ${n}.` : "Buen trabajo hoy.",
  hiStreak: (d, n) => `${d} días seguidos${n ? ", " + n : ""}. No lo rompas.`, hiMiss: n => n ? `Te echábamos de menos, ${n}.` : "Te echábamos de menos.",
  hiDef: n => n ? `¿Qué trabajamos hoy, ${n}?` : "¿Qué trabajamos hoy?",
  week: "semana", of: "de", min: "min", days: n => n === 1 ? "day" : "days", today: "Hoy", last7: n => `Últimos 7 días: practicaste ${n}`,
  wd: ["D","L","M","X","J","V","S"],
  best: "Tu mejor avance", bestTxt: (g, left) => `+${g} BPM esta semana.` + (left > 0 ? ` A ${left} del objetivo.` : " Objetivo alcanzado."),
  bestNone: "Registra pasadas limpias y aquí verás tu mejor avance.",
  weak: "Para reforzar", weakTense: (n, k, bpm) => `${n} of ${k} pasadas con tensión. Prueba a ${bpm} BPM.`, weakOld: d => `Hace ${d} días que no lo tocas.`,
  weakNone: "Cuando algo se resista, aparecerá aquí con un tempo para retomarlo.",
  map: "Tu mapa de ejercicios", touched: (a, b) => `<b class="mono">${a}</b> de <span class="mono">${b}</span> tocados`,
  recGoal: (r, g) => `récord <span class="mono">${r}</span> / <span class="mono">${g} BPM</span>`, noRec: g => `objetivo <span class="mono">${g} BPM</span>`,
  range: "Rango", record: "Récord limpio", next: "Próxima vez", listenNote: "Solo para oír el patrón",
  library: "Biblioteca", nEx: n => `${fmtN(n)} exercises`, all: "Todos", exCol: "Ejercicio", recCol: "Récord / meta",
  qT: "Tense", qC: "Controlled", qL: "Clean", qTd: b => `Próxima: <span class="mono">${b}</span> (−10 %)`, qCd: b => `Mantener <span class="mono">${b}</span>`,
  qLd: (b, done) => done ? `Objetivo alcanzado` : `Próxima: <span class="mono">${b}</span> (+4)`, minutes: "Minutos", less: "Menos", more: "Más",
  p7: "7 días", p14: "14 días", p30: "30 días", practiced: "practicado", streakL: "días de racha", cleanL: "pasadas limpias", share: "Compartir tu progreso",
  perDay: "Minutos por día", toGoal: "Camino al objetivo", byArea: "Reparto por rama", history: "Historial",
  you: "Tú", name: "Tu nombre", namePh: "Opcional", goal: "Objetivo semanal", goalNote: "Para el anillo de Inicio.",
  shTitle: "Compartir tu progreso", shWeek: "Mi semana", shRec: "Nuevo récord", shStreak: "Streak", shMap: "Mapa", shDare: "Reto",
  shName: "Mostrar mi nombre", shBg: "Fondo", light: "Claro", dark: "Oscuro", shShare: "Compartir", shSave: "Guardar imagen", close: "Cerrar",
  sWeekOf: n => n ? `La semana de ${n}` : "Mi semana", sDays: "días tocando", sStreak: "de racha", sClean: "pasadas limpias", sBest: "Mejor avance",
  sTag: "Técnica para guitarra", sNewRec: h => `Nuevo récord · ${h}`, sCleanRun: "BPM · pasada limpia", sIn7: "en 7 días", sGoal: "objetivo",
  sStreakBig: "días seguidos tocando", sHours: "practicadas", sDare: h => `Reto · ${h}`, sDareQ: b => `¿Lo tocas limpio a ${b} BPM?`,
  sFind: "búscalo en la app", sMine: b => `Mi récord: ${b} BPM. Te toca.`, sMineNone: "Te toca.", sMap: "Mapa de ejercicios", sExplored: "explorado",
  sNoData: "Registra unas pasadas y aquí aparecerá tu progreso.",
  toastRec: (b) => `Nuevo récord: ${b} BPM`, toastShare: "Compartir", saved: "Imagen guardada.", shareFail: "No se pudo abrir el menú de compartir: la imagen se ha descargado."
};
const esc12 = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ICO12 = {
  flame: '<svg class="ic12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c.6 3.4 5.5 5.6 5.5 11a5.5 5.5 0 0 1-11 0c0-2.6 1.3-4.4 2.6-5.6.1 1.9.8 3.1 2 3.6-.4-3.2-.3-6.2.9-9z"/></svg>',
  up: '<svg class="ic12" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16l5-5 4 4 7-7M15 8h5v5"/></svg>',
  warn: '<svg class="ic12" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5M12 16v.01"/></svg>',
  cal: '<svg class="ic12" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
  share: '<svg class="ic12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M6 11.5H5a1.5 1.5 0 0 0-1.5 1.5v6A1.5 1.5 0 0 0 5 20.5h14a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5h-1"/></svg>',
  chev: '<svg class="ic12" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  minus: '<svg class="ic12" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg>',
  plus: '<svg class="ic12" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg>'
};
Object.assign(PREF, Object.assign({name: "", goal: 120, period: 14}, PREF));
const DAY = 864e5;
const startOfDay = t => { const d = new Date(t); d.setHours(0,0,0,0); return d.getTime(); };

/* ---------- estadísticas compartidas ---------- */
function stats12(){
  const it = Store.items, now = Date.now(), t0 = startOfDay(now);
  const days = new Set(it.map(i => dayKey(i.t))); let streak = 0;
  for(let k = 0; k < 400; k++){ if(days.has(dayKey(now - k*DAY))) streak++; else if(k > 0) break; }
  const wk = it.filter(i => i.t >= t0 - 6*DAY);
  const weekMin = Math.round(wk.reduce((s,i) => s + i.sec, 0)/60);
  const last7 = []; for(let k = 6; k >= 0; k--){ const t = now - k*DAY; last7.push({t, done: days.has(dayKey(t)), today: k === 0}); }
  const clean7 = wk.filter(i => i.q === 3).length;
  /* mejor avance: más BPM limpios ganados en 7 días frente a lo anterior */
  let best = null;
  const ids = [...new Set(wk.filter(i => i.q === 3).map(i => i.ex))].filter(id => ALL.has(id));
  ids.forEach(id => {
    const cur = Math.max(...wk.filter(i => i.ex === id && i.q === 3).map(i => i.bpm));
    const prevL = it.filter(i => i.ex === id && i.q === 3 && i.t < t0 - 6*DAY);
    const prev = prevL.length ? Math.max(...prevL.map(i => i.bpm)) : (it.filter(i => i.ex === id && i.t >= t0 - 6*DAY).reduce((m,i) => Math.min(m, i.bpm), Infinity));
    const gain = cur - (isFinite(prev) ? prev : cur);
    if(gain > 0 && (!best || gain > best.gain)) best = {e: ALL.get(id), gain, cur, from: cur - gain};
  });
  /* para reforzar: más pasadas con tensión en 14 días; si no, lo que más tiempo llevas sin tocar */
  let weak = null;
  const r14 = it.filter(i => i.t >= t0 - 13*DAY && ALL.has(i.ex));
  const tense = {}; r14.forEach(i => { const o = tense[i.ex] = tense[i.ex] || {n:0, k:0, t:0}; o.k++; if(i.q === 1) o.n++; o.t = Math.max(o.t, i.t); });
  Object.entries(tense).filter(([,o]) => o.n > 0).sort((a,b) => (b[1].n/b[1].k) - (a[1].n/a[1].k) || b[1].t - a[1].t).slice(0,1).forEach(([id,o]) => {
    const e = ALL.get(id); weak = {e, kind:"tense", n:o.n, k:o.k, bpm: S0.bpm[id] || Math.max(e.bpm[0], Math.round((bestOf(id) || e.bpm[0])*0.9))}; });
  if(!weak){
    const seen = {}; it.forEach(i => { if(ALL.has(i.ex)) seen[i.ex] = Math.max(seen[i.ex] || 0, i.t); });
    const old = Object.entries(seen).filter(([id,t]) => now - t > 7*DAY && bestOf(id) < ALL.get(id).bpm[1]).sort((a,b) => a[1] - b[1])[0];
    if(old) weak = {e: ALL.get(old[0]), kind:"old", d: Math.floor((now - old[1])/DAY)};
  }
  /* mapa: ejercicios distintos tocados por mano y rama */
  const touched = new Set(it.map(i => i.ex).filter(id => ALL.has(id)));
  const map = ["D","S","A"].map(h => { const H = HANDS[h];
    const br = Object.keys(H.BRANCHES).map(b => { const ex = H.EX.filter(e => e.b === b); const n = ex.filter(e => touched.has(e.id)).length; return {b, n, tot: ex.length, c: H.BRANCHES[b].c, name: H.BRANCHES[b].n}; });
    const n = br.reduce((s,x) => s + x.n, 0), tot = H.EX.length; return {h, br, n, tot}; });
  const lastT = it.reduce((m,i) => Math.max(m, i.t), 0);
  return {streak, weekMin, last7, clean7, best, weak, map, touched: touched.size, lastT, practicedToday: days.has(dayKey(now)), daysPlayed7: last7.filter(d => d.done).length};
}
const pctTxt = (n, tot) => { if(!n) return "0%"; const p = 100*n/tot; return p < 1 ? "<1%" : Math.round(p) + "%"; };

/* ---------- Inicio ---------- */
{
  const hello = $(".hello");
  const wk = document.createElement("section"); wk.id = "weekCard"; wk.className = "card12 weekcard"; wk.setAttribute("aria-label", T12.week);
  const tips = document.createElement("div"); tips.id = "tips12"; tips.className = "tips12";
  const map = document.createElement("section"); map.id = "map12"; map.className = "card12 map12"; map.setAttribute("aria-label", T12.map);
  $("#continue").before(wk); $("#continue").after(tips); tips.after(map);
  document.querySelector("#home .sect")?.classList.add("gone12"); document.querySelector("#home .hands")?.classList.add("gone12");
  const _rh = renderHome;
  renderHome = function(){
    _rh();
    const s = stats12(), nm = esc12(PREF.name.trim());
    /* saludo */
    const h2 = hello.querySelector("h2");
    h2.textContent = !Store.items.length ? T12.hiNew(PREF.name.trim()) : s.practicedToday ? T12.hiToday(PREF.name.trim())
      : (Date.now() - s.lastT > 3*DAY) ? T12.hiMiss(PREF.name.trim()) : s.streak >= 2 ? T12.hiStreak(s.streak, PREF.name.trim()) : T12.hiDef(PREF.name.trim());
    /* semana */
    const goal = Math.max(10, +PREF.goal || 120), pct = Math.min(1, s.weekMin/goal), C = 2*Math.PI*28;
    wk.innerHTML = `<svg width="68" height="68" viewBox="0 0 68 68" role="img" aria-label="${s.weekMin} ${T12.of} ${goal} ${T12.min}"><circle cx="34" cy="34" r="28" fill="none" stroke-width="7" style="stroke:var(--surface2)"/><circle cx="34" cy="34" r="28" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C*pct).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 34 34)" style="stroke:var(--accent)"/><text x="34" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="14" font-weight="600" style="fill:var(--fg)">${Math.round(pct*100)}%</text><text x="34" y="46" text-anchor="middle" font-size="9.5" style="fill:var(--faint)">${T12.week}</text></svg>
      <div class="wkr"><div class="wkt"><span><b class="mono">${s.weekMin}</b> ${T12.of} <span class="mono">${goal}</span> ${T12.min}</span><span class="fl">${ICO12.flame}<b class="mono">${s.streak}</b> ${T12.days(s.streak)}</span></div>
      <div class="wkd" aria-label="${T12.last7(s.daysPlayed7)}">${s.last7.map(d => `<span class="${d.today ? "t" : ""}"><i class="${d.done ? "y" : ""}"></i>${d.today ? T12.today : T12.wd[new Date(d.t).getDay()]}</span>`).join("")}</div></div>`;
    /* seguir: récord y objetivo */
    const last = ALL.get(S0.cur) || EX[0], meta = $("#continue .rmeta");
    if(meta){ const b = bestOf(last.id); meta.innerHTML = `<span class="mono">${last.code}</span> · ${HANDS[last.h].short} · ` + (b ? T12.recGoal(b, last.bpm[1]) : T12.noRec(last.bpm[0], last.bpm[1])); }
    /* mejor avance / para reforzar */
    const bestH = s.best ? `<button class="tip12 ok" data-go="${s.best.e.id}"><span class="tl">${ICO12.up}${T12.best}</span><b></b><small><span class="mono">${s.best.e.code}</span> · ${T12.bestTxt(s.best.gain, s.best.e.bpm[1] - s.best.cur)}</small></button>`
      : `<div class="tip12 ok none"><span class="tl">${ICO12.up}${T12.best}</span><small>${T12.bestNone}</small></div>`;
    const weakH = s.weak ? `<button class="tip12 warn" data-go="${s.weak.e.id}"><span class="tl">${ICO12.warn}${T12.weak}</span><b></b><small><span class="mono">${s.weak.e.code}</span> · ${s.weak.kind === "tense" ? T12.weakTense(s.weak.n, s.weak.k, s.weak.bpm) : T12.weakOld(s.weak.d)}</small></button>`
      : `<div class="tip12 warn none"><span class="tl">${ICO12.warn}${T12.weak}</span><small>${T12.weakNone}</small></div>`;
    tips.innerHTML = bestH + weakH;
    const nb = tips.querySelectorAll("b"); let k = 0;
    if(s.best) nb[k++].textContent = s.best.e.name; if(s.weak) nb[k].textContent = s.weak.e.name;
    tips.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { if(s.weak && b.dataset.go === s.weak.e.id && s.weak.kind === "tense") S0.bpm[b.dataset.go] = s.weak.bpm; select(b.dataset.go); show("practice"); });
    /* mapa */
    map.innerHTML = `<div class="mh"><p class="lbl12">${T12.map}</p><span>${T12.touched(s.touched, fmtN(ALL.size))}</span></div>` +
      s.map.map(m => `<button class="mrow12" data-h="${m.h}"><b><span class="dot" style="background:${m.h === "A" ? "linear-gradient(90deg,var(--acc-s) 0 50%,var(--acc-d) 50%)" : "var(--acc-" + m.h.toLowerCase() + ")"}"></span>${HANDS[m.h].short}</b>
        <span class="segs12">${m.br.map(x => `<span title="${esc12(x.name)} · ${x.n}/${x.tot}"><i style="width:${x.n ? Math.max(4, 100*x.n/x.tot) : 0}%;background:${x.c}"></i></span>`).join("")}</span>
        <span class="mono pc">${pctTxt(m.n, m.tot)}</span></button>`).join("");
    map.querySelectorAll("[data-h]").forEach(b => b.onclick = () => { if(HAND !== b.dataset.h){ if(M.playing) stop(false); setHand(b.dataset.h); } show("practice"); });
  };
}

/* ---------- Practicar: ficha y consola fija ---------- */
{
  const t2 = $(".target2");
  t2.className = "stats12"; t2.innerHTML = `<div><span>${T12.range}</span><b class="mono" id="exRange"></b></div><div><span>${T12.record}</span><b class="mono" id="exBest"></b></div><div><span>${T12.next}</span><b class="mono" id="exNext12"></b></div>`;
  const ln = document.createElement("small"); ln.className = "lnote12"; ln.textContent = T12.listenNote; $("#listenHint").after(ln);
  const mset = $(".mset"); if(mset){ const holder = document.createElement("div"); holder.className = "msetwrap"; holder.append(mset); $(".console2").after(holder); }
  const cl = $(".clockrow"); const bt = $("#beats"); if(cl && bt) cl.append(bt);
  const _sel = select; select = function(id, item){
    _sel(id, item);
    const ex = exById(S0.cur), b = bestOf(ex.id), nx = S0.bpm[ex.id] || b || ex.bpm[0];
    $("#exRange").textContent = `${ex.bpm[0]}–${ex.bpm[1]}`; $("#exBest").textContent = b ? String(b) : "—";
    const n = $("#exNext12"); n.textContent = nx + (b && nx > b ? " ↑" : b && nx < b ? " ↓" : ""); n.className = "mono" + (b && nx > b ? " up" : b && nx < b ? " down" : "");
    document.querySelectorAll("#exTags .tag").forEach(t => { if(/^(Raíz|Root):/.test(t.textContent)) t.classList.add("root12"); });
  };
}

/* ---------- Biblioteca: cabecera, nivel segmentado ---------- */
{
  const lh = $(".libhead"); const ch = $(".curhand");
  const head = document.createElement("div"); head.className = "libtitle12"; head.innerHTML = `<b>${T12.library}</b><span id="libSub12"></span>`; ch.before(head);
  const sel = $("#lvl"); const seg = document.createElement("div"); seg.className = "lvseg12"; seg.setAttribute("role", "group"); seg.setAttribute("aria-label", sel.getAttribute("aria-label") || "Nivel");
  seg.innerHTML = [...sel.options].map(o => `<button type="button" data-v="${o.value}">${o.value ? o.textContent : T12.all}</button>`).join("");
  seg.style.gridTemplateColumns = `repeat(${sel.options.length},minmax(0,1fr))`;
  const lvrow = document.createElement("div"); lvrow.className = "lvrow12"; sel.closest(".searchrow").after(lvrow); lvrow.append(seg); sel.classList.add("gone12");
  const paint = () => seg.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === sel.value));
  seg.querySelectorAll("button").forEach(b => b.onclick = () => { sel.value = b.dataset.v; sel.dispatchEvent(new Event("change", {bubbles:true})); sel.dispatchEvent(new Event("input", {bubbles:true})); paint(); });
  lvrow.append($("#mkSession"));
  const colh = document.createElement("div"); colh.className = "colh12"; colh.innerHTML = `<span>${T12.exCol}</span><span>${T12.recCol}</span>`; $("#list").before(colh);
  const sub = () => { $("#libSub12").textContent = `${HANDS[HAND].name} · ${HANDS[HAND].sub.toLowerCase()} · ${T12.nEx(EX.length)}`; paint(); };
  const _sh = setHand; setHand = function(h, f){ _sh(h, f); sub(); }; sub();
}

/* ---------- Registrar: tres columnas, minutos con − / + ---------- */
{
  const mm = $("#mMin"); const box = document.createElement("div"); box.className = "st12";
  const mk = (lab, d) => { const b = document.createElement("button"); b.type = "button"; b.className = "rbtn s"; b.setAttribute("aria-label", lab); b.innerHTML = d < 0 ? ICO12.minus : ICO12.plus;
    b.onclick = () => { mm.value = Math.max(0.5, Math.round(((+mm.value || 0) + d)*2)/2); }; return b; };
  const lab = mm.closest("label"); if(lab){ const row = document.createElement("div"); row.className = "bpmstep"; const l = document.createElement("label"); l.htmlFor = "mMin"; l.textContent = T12.minutes;
    const w = document.createElement("div"); w.append(mk(T12.less, -0.5), mm, mk(T12.more, 0.5)); row.append(l, w); lab.closest(".mrow")?.replaceWith(row); }
  const _om = openModal; openModal = function(){
    _om(); if($("#modal").hidden) return;
    const ex = exById(S0.cur), b = M.bpm;
    $("#q1d").innerHTML = T12.qTd(Math.max(ex.bpm[0], Math.round(b*0.9))); $("#q2d").innerHTML = T12.qCd(b); $("#q3d").innerHTML = T12.qLd(Math.min(ex.bpm[1], b + 4), b >= ex.bpm[1]);
  };
}

/* ---------- Progreso: periodo, compartir, gráfico con periodo variable ---------- */
{
  const ph = $("#progress .phead"); const chip = ph.querySelector(".chipq");
  const seg = document.createElement("div"); seg.className = "pseg12"; seg.setAttribute("role", "group");
  seg.innerHTML = [[7, T12.p7], [14, T12.p14], [30, T12.p30]].map(([v,t]) => `<button type="button" data-v="${v}">${t}</button>`).join("");
  const sb = document.createElement("button"); sb.type = "button"; sb.className = "iconbtn shbtn12"; sb.setAttribute("aria-label", T12.share); sb.title = T12.share; sb.innerHTML = ICO12.share;
  if(chip) chip.replaceWith(seg); else ph.append(seg); ph.querySelector("h2").after(sb);
  seg.querySelectorAll("button").forEach(b => b.onclick = () => { PREF.period = +b.dataset.v; savePrefs(); renderProgress(); });
  sb.onclick = () => openShare("week");
  const _rp = renderProgress;
  renderProgress = function(){
    _rp();
    const P = +PREF.period || 14; seg.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.v === P));
    if(P === 14) return;
    const it = Store.items, now = Date.now(), recent = it.filter(i => i.t >= startOfDay(now) - (P-1)*DAY);
    const tot = Math.round(recent.reduce((s,i) => s + i.sec, 0)/60), clean = recent.filter(i => i.q === 3).length;
    const st = $("#stats").querySelectorAll("b"); if(st.length >= 3){ st[0].textContent = tot + "′"; st[2].textContent = clean; }
    const H3 = [["D","var(--acc-d)"],["S","var(--acc-s)"],["A","var(--purple)"]];
    const ds = []; for(let d = P-1; d >= 0; d--){ const t = now - d*DAY, k = dayKey(t); ds.push({d:new Date(t), m: H3.map(([h]) => it.filter(i => dayKey(i.t) === k && (i.h || "D") === h).reduce((s,i) => s + i.sec, 0)/60)}); }
    const sums = H3.map(([h]) => Math.round(recent.filter(i => (i.h || "D") === h).reduce((s,i) => s + i.sec, 0)/60));
    $("#chartKey").querySelectorAll("span").forEach((sp, j) => { const tn = [...sp.childNodes].find(n => n.nodeType === 3); if(tn) tn.textContent = tn.textContent.replace(/\d+′/, sums[j] + "′"); });
    if(!it.length) return;
    const max = Math.max(10, ...ds.map(x => x.m[0] + x.m[1] + x.m[2])), step = max <= 20 ? 5 : max <= 60 ? 20 : 30, top = Math.ceil(max/step)*step;
    const W = 350, Hh = 150, L = 30, B = 22, bw = (W - L - 4)/P, rw = Math.max(4, Math.min(14, bw - 3)), sc = (Hh - B - 12)/top;
    let s = `<svg viewBox="0 0 ${W} ${Hh}" width="100%" role="img" aria-label="${T12.perDay}">`;
    for(let v = 0; v <= top; v += step){ const yy = Hh - B - v*sc; s += `<line x1="${L}" x2="${W-2}" y1="${yy}" y2="${yy}" stroke="var(--line)" ${v ? 'stroke-dasharray="2 4"' : ""}/><text x="${L-6}" y="${yy+4}" text-anchor="end" font-size="10" fill="var(--faint)" font-family="var(--f-mono)">${v}</text>`; }
    const every = P <= 7 ? 1 : 5;
    ds.forEach((x,i) => { let y0 = Hh - B; const bx = L + i*bw + (bw - rw)/2;
      H3.forEach(([h,c],j) => { const hh = x.m[j]*sc; if(hh > 0){ s += `<rect x="${bx}" y="${y0-hh}" width="${rw}" height="${hh}" rx="2" fill="${c}"><title>${x.d.toLocaleDateString(LOC12)} · ${Math.round(x.m[j])} min</title></rect>`; y0 -= hh; } });
      if(i % every === 0 || i === P-1) s += `<text x="${bx + rw/2}" y="${Hh-6}" text-anchor="middle" font-size="10" fill="${i === P-1 ? "var(--fg)" : "var(--faint)"}" font-weight="${i === P-1 ? 600 : 400}" font-family="var(--f-mono)">${x.d.getDate()}</text>`; });
    $("#chart").innerHTML = s + `</svg>`;
  };
}

/* ---------- Ajustes: grupo «Tú» con nombre, objetivo y Plus ---------- */
{
  const first = $("#settings .sect");
  const plusCard = [...document.querySelectorAll("#settings .card")].find(c => c.querySelector("#plusStatus"));
  const plusSect = plusCard?.previousElementSibling;
  const sec = document.createElement("div"); sec.className = "sect"; sec.textContent = T12.you;
  const card = document.createElement("div"); card.className = "card setcard";
  card.innerHTML = `<label class="setrow"><div><b>${T12.name}</b></div><input type="text" id="prefName" maxlength="24" autocomplete="given-name" placeholder="${T12.namePh}" class="nameinp12"></label>
    <div class="setrow"><div><b>${T12.goal}</b><small>${T12.goalNote}</small></div><div class="st12"><button type="button" class="rbtn s" id="goalMinus" aria-label="${T12.less}">${ICO12.minus}</button><b class="mono" id="goalVal"></b><button type="button" class="rbtn s" id="goalPlus" aria-label="${T12.more}">${ICO12.plus}</button></div></div>`;
  (plusSect && plusSect.classList.contains("sect") ? plusSect : first).before(sec, card);
  if(plusCard){ const row = plusCard.querySelector(".setrow"); card.append(row); plusCard.remove(); if(plusSect && plusSect.classList.contains("sect")) plusSect.remove(); }
  const paint = () => { $("#prefName").value = PREF.name || ""; $("#goalVal").textContent = (PREF.goal || 120) + " min"; };
  $("#prefName").oninput = e => { PREF.name = e.target.value.slice(0, 24); savePrefs(); };
  const step = d => { PREF.goal = Math.min(600, Math.max(30, (+PREF.goal || 120) + d)); savePrefs(); paint(); };
  $("#goalMinus").onclick = () => step(-30); $("#goalPlus").onclick = () => step(30);
  const _rs = renderSettings; renderSettings = function(){ _rs(); paint(); }; paint();
}

/* ---------- Compartir: historias 1080×1920 ---------- */
const SHARE = {tpl:"week", name:true, dark:true, exId:null};
{
  const m = document.createElement("div"); m.className = "modal"; m.id = "shareModal"; m.hidden = true;
  m.innerHTML = `<div class="sheet sharesheet" role="dialog" aria-modal="true" aria-labelledby="shTitle">
    <div class="grab" aria-hidden="true"></div>
    <div class="sheethead"><div><h3 id="shTitle">${T12.shTitle}</h3></div><button type="button" class="iconbtn sheetx" id="shClose" aria-label="${T12.close}">${ICO9.x}</button></div>
    <div class="shchips" role="group">${[["week",T12.shWeek],["record",T12.shRec],["streak",T12.shStreak],["map",T12.shMap],["dare",T12.shDare]].map(([k,t]) => `<button type="button" class="chip" data-t="${k}">${t}</button>`).join("")}</div>
    <div class="shprev"><canvas id="shCanvas" width="1080" height="1920" role="img" aria-label="${T12.shTitle}"></canvas></div>
    <label class="setrow shrow"><div><b>${T12.shName}</b></div><input type="checkbox" class="sw" id="shName"></label>
    <div class="setrow shrow"><div><b>${T12.shBg}</b></div><div class="seg" id="shBg" role="group"><button type="button" data-v="light">${T12.light}</button><button type="button" data-v="dark">${T12.dark}</button></div></div>
    <button type="button" class="btn primary big" id="shGo">${ICO12.share}<span>${T12.shShare}</span></button>
    <button type="button" class="btn big" id="shSave">${T12.shSave}</button>
    <p class="pmsg" id="shMsg" role="status"></p>
  </div>`;
  document.body.appendChild(m);
  m.addEventListener("click", e => { if(e.target === m) m.hidden = true; });
  $("#shClose").onclick = () => m.hidden = true;
  document.addEventListener("keydown", e => { if(e.key === "Escape" && !m.hidden) m.hidden = true; });
  m.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { SHARE.tpl = b.dataset.t; drawShare(); });
  $("#shName").onchange = e => { SHARE.name = e.target.checked; drawShare(); };
  m.querySelectorAll("#shBg button").forEach(b => b.onclick = () => { SHARE.dark = b.dataset.v === "dark"; drawShare(); });
  const blob = () => new Promise(r => $("#shCanvas").toBlob(r, "image/png"));
  const fname = () => `dextra-sinistra-${SHARE.tpl}-${new Date().toISOString().slice(0,10)}.png`;
  const download = async () => { const b = await blob(); const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = fname(); document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); };
  $("#shSave").onclick = async () => { await download(); $("#shMsg").textContent = T12.saved; };
  $("#shGo").onclick = async () => {
    const b = await blob(); const f = new File([b], fname(), {type:"image/png"});
    try{ if(navigator.canShare && navigator.canShare({files:[f]})){ await navigator.share({files:[f], text:"dextrasinistra.com"}); return; } }catch(e){ if(e && e.name === "AbortError") return; }
    await download(); $("#shMsg").textContent = T12.shareFail;
  };
}
function openShare(tpl, exId){
  if(M.playing) stop(false);
  SHARE.tpl = tpl || "week"; SHARE.exId = exId || null; SHARE.name = !!(PREF.name || "").trim();
  $("#shName").checked = SHARE.name; $("#shName").disabled = !(PREF.name || "").trim(); $("#shMsg").textContent = "";
  $("#shareModal").hidden = false; drawShare();
}
async function drawShare(){
  document.querySelectorAll("#shareModal [data-t]").forEach(b => b.classList.toggle("on", b.dataset.t === SHARE.tpl));
  document.querySelectorAll("#shBg button").forEach(b => b.setAttribute("aria-pressed", (b.dataset.v === "dark") === SHARE.dark));
  try{ await Promise.all(["600 60px 'Instrument Sans'", "500 60px 'JetBrains Mono'", "400 60px 'Instrument Sans'"].map(f => document.fonts.load(f))); }catch(e){}
  const cv = $("#shCanvas"), g = cv.getContext("2d"), W = 1080, H = 1920, s = stats12(), nm = SHARE.name ? (PREF.name || "").trim() : "";
  const D = SHARE.dark;
  const C = D ? {bg:"#2E3440", card:"#3B4252", fg:"#ECEFF4", mut:"#D8DEE9", fnt:"#A3ADBF", line:"#4C566A", d:"#88C0D0", s:"#D08770", ok:"#A3BE8C"}
              : {bg:"#F8F9FB", card:"#ECEFF4", fg:"#2E3440", mut:"#4C566A", fnt:"#5F6A7D", line:"#D8DEE9", d:"#4C6F9B", s:"#A0573F", ok:"#4F6B3E"};
  const UI = "'Instrument Sans', system-ui, sans-serif", MO = "'JetBrains Mono', ui-monospace, monospace";
  const font = (w, px, f) => { g.font = `${w} ${px}px ${f || UI}`; };
  const txt = (t, x, y, col, al) => { g.fillStyle = col; g.textAlign = al || "left"; g.fillText(t, x, y); };
  const rr = (x, y, w, h, r, col) => { g.fillStyle = col; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const wrap = (t, x, y, maxW, lh, max) => { const ws = String(t).split(" "); let line = "", n = 0;
    for(const w of ws){ const tr = line ? line + " " + w : w; if(g.measureText(tr).width > maxW && line){ g.fillText(line, x, y + n*lh); n++; line = w; if(max && n >= max - 1){ } } else line = tr; }
    g.fillText(line, x, y + n*lh); return n + 1; };
  g.textBaseline = "alphabetic";
  let bg = C.bg; if(SHARE.tpl === "streak") bg = D ? "#3B4252" : "#B4664D";
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const onAcc = SHARE.tpl === "streak" && !D, FG = onAcc ? "#FFFFFF" : C.fg, MU = onAcc ? "#F3DED6" : C.mut, FN = onAcc ? "#F3DED6" : C.fnt;
  /* logo */
  const logo = (x, y, sz) => { const k = sz/200; g.save(); g.translate(x, y); g.scale(k, k); g.lineWidth = 10; g.strokeStyle = onAcc ? "#F3DED6" : "#7A8599"; g.beginPath(); g.roundRect(38, 24, 124, 152, 20); g.stroke();
    g.fillStyle = onAcc ? "#FFFFFF" : C.s; g.beginPath(); g.roundRect(52, 36, 46, 128, 23); g.fill(); g.fillStyle = onAcc ? "#F3DED6" : C.d; g.beginPath(); g.roundRect(102, 36, 46, 128, 23); g.fill(); g.restore(); };
  logo(84, 110, 88); font(600, 46); txt("Dextra Sinistra", 190, 172, FG);
  const foot = () => { font(400, 34); txt(nm || T12.sTag, 96, H - 110, FN); font(500, 36, MO); txt("dextrasinistra.com", W - 96, H - 110, FG, "right"); };
  const eyebrow = (t, col, y) => { font(600, 32); g.letterSpacing = "4px"; txt(t.toUpperCase(), 96, y, col); g.letterSpacing = "0px"; };
  const handCol = h => h === "S" ? C.s : C.d;
  if(!Store.items.length){ font(600, 64); g.fillStyle = FG; g.textAlign = "left"; wrap(T12.sNoData, 96, 520, W - 192, 84); foot(); return; }
  if(SHARE.tpl === "week"){
    const t0 = new Date(Date.now() - 6*DAY), t1 = new Date();
    eyebrow(`${t0.toLocaleDateString(LOC12, {day:"numeric", month:"short"})} – ${t1.toLocaleDateString(LOC12, {day:"numeric", month:"short"})}`, FN, 360);
    font(600, 92); g.fillStyle = FG; g.textAlign = "left"; wrap(T12.sWeekOf(nm), 96, 470, W - 192, 104, 2);
    const cx = 270, cy = 820, r = 160, goal = Math.max(10, +PREF.goal || 120), p = Math.min(1, s.weekMin/goal);
    g.lineWidth = 40; g.lineCap = "round"; g.strokeStyle = C.line; g.beginPath(); g.arc(cx, cy, r, 0, 2*Math.PI); g.stroke();
    g.strokeStyle = C.d; g.beginPath(); g.arc(cx, cy, r, -Math.PI/2, -Math.PI/2 + 2*Math.PI*Math.max(0.001, p)); g.stroke();
    font(600, 84, MO); txt(s.weekMin + "′", cx, cy + 28, FG, "center");
    [[s.daysPlayed7, T12.sDays], [s.streak, T12.sStreak], [s.clean7, T12.sClean]].forEach(([v, l], i) => { font(600, 72, MO); txt(String(v), 520, 730 + i*110, FG); const w = g.measureText(String(v)).width; font(400, 38); txt(l, 520 + w + 20, 730 + i*110, MU); });
    if(s.best){ rr(96, 1080, W - 192, 300, 40, C.card); eyebrow(T12.sBest, C.ok, 1160); font(600, 54); g.fillStyle = FG; wrap(s.best.e.name, 140, 1240, W - 280, 64, 2);
      font(500, 40, MO); txt(`${s.best.e.code} · ${s.best.from} → ${s.best.cur} BPM`, 140, 1340, MU); }
    const mins = ["D","S","A"].map(h => Store.items.filter(i => i.t >= startOfDay(Date.now()) - 6*DAY && (i.h || "D") === h).reduce((a,i) => a + i.sec, 0));
    const tm = mins.reduce((a,b) => a + b, 0) || 1; let x = 96; const cols = [C.d, C.s, "#B48EAD"];
    mins.forEach((v, i) => { const w = (W - 192 - 24) * v/tm; if(w > 0){ rr(x, 1450, Math.max(w, 12), 26, 13, cols[i]); x += w + 12; } });
  } else if(SHARE.tpl === "record"){
    let id = SHARE.exId; if(!id){ const cl = Store.items.filter(i => i.q === 3 && ALL.has(i.ex)); id = s.best ? s.best.e.id : (cl[0] ? cl[0].ex : S0.cur); }
    const e = exById(id), b = bestOf(e.id) || Math.max(0, ...Store.items.filter(i => i.ex === e.id).map(i => i.bpm));
    const t0 = startOfDay(Date.now()) - 6*DAY, prevL = Store.items.filter(i => i.ex === e.id && i.q === 3 && i.t < t0), prev = prevL.length ? Math.max(...prevL.map(i => i.bpm)) : 0;
    eyebrow(T12.sNewRec(HANDS[e.h].short), handCol(e.h), 380);
    font(600, 300, MO); txt(String(b), 84, 700, FG); font(500, 44, MO); txt(T12.sCleanRun, 96, 790, FN);
    font(600, 64); g.fillStyle = FG; const nl = wrap(e.name, 96, 960, W - 192, 76, 2);
    font(500, 40, MO); txt(`${e.code} · ${brOf(e).n}`, 96, 960 + nl*76 + 10, FN);
    g.strokeStyle = C.line; g.lineWidth = 3; for(let k = 0; k < 6; k++){ g.beginPath(); g.moveTo(96, 1240 + k*44); g.lineTo(W - 96, 1240 + k*44); g.stroke(); }
    const notes = (e.steps || []).flatMap(st => (st && st.notes) || []).slice(0, 10); const tun = {1:0,2:1,3:2,4:3,5:4,6:5};
    notes.forEach((n2, k) => { const xx = 150 + k*82, yy = 1240 + (tun[n2.s] ?? 5)*44; rr(xx - 26, yy - 24, 52, 48, 10, n2.root ? FG : bg); font(600, 34, MO); txt(n2.t === "x" ? "×" : String(n2.f ?? 0), xx, yy + 12, n2.root ? bg : FG, "center"); });
    if(prev && b > prev){ rr(96, 1580, 280, 76, 38, D ? "rgba(163,190,140,.18)" : "rgba(111,138,91,.16)"); font(600, 40, MO); txt(`+${b - prev} BPM`, 236, 1632, C.ok, "center"); font(400, 38); txt(`${T12.sIn7} · ${T12.sGoal} ${e.bpm[1]}`, 400, 1632, MU); }
    else { font(400, 38); txt(`${T12.sGoal} ${e.bpm[1]} BPM`, 96, 1632, MU); }
  } else if(SHARE.tpl === "streak"){
    eyebrow(T12.shStreak, onAcc ? "#F3DED6" : C.s, 380);
    font(600, 300, MO); txt(String(s.streak), 84, 700, FG); font(500, 56); txt(T12.sStreakBig, 96, 800, FG);
    const n = Math.max(7, Math.min(28, Math.ceil(Math.max(s.streak, 7)/7)*7)), cw = (W - 192 - 6*18)/7;
    for(let k = 0; k < n; k++){ const daysAgo = n - 1 - k, done = Store.items.some(i => dayKey(i.t) === dayKey(Date.now() - daysAgo*DAY));
      const x = 96 + (k % 7)*(cw + 18), y = 900 + Math.floor(k/7)*(70 + 18); rr(x, y, cw, 70, 16, done ? (onAcc ? "#FFFFFF" : C.s) : (onAcc ? "rgba(255,255,255,.22)" : C.line)); }
    const it = Store.items.filter(i => i.t >= startOfDay(Date.now()) - (Math.max(1, s.streak) - 1)*DAY), mins = Math.round(it.reduce((a,i) => a + i.sec, 0)/60);
    const yy = 900 + Math.ceil(n/7)*88 + 140; font(600, 64, MO); txt(`${Math.floor(mins/60)} h ${mins % 60}′`, 96, yy, FG); font(400, 38); txt(T12.sHours, 96, yy + 56, MU);
    font(600, 64, MO); txt(String(it.filter(i => i.q === 3).length), 560, yy, FG); font(400, 38); txt(T12.sClean, 560, yy + 56, MU);
  } else if(SHARE.tpl === "map"){
    eyebrow(T12.sMap, C.d, 380); font(600, 92); g.fillStyle = FG; wrap(`${pctTxt(s.touched, ALL.size)} ${T12.sExplored}`, 96, 500, W - 192, 104, 2);
    font(500, 40, MO); txt(`${s.touched} / ${fmtN(ALL.size)}`, 96, 590, FN);
    s.map.forEach((m2, i) => { const y = 760 + i*300; font(600, 56); txt(HANDS[m2.h].short, 96, y, FG); font(600, 48, MO); txt(pctTxt(m2.n, m2.tot), W - 96, y, FG, "right");
      const k = m2.br.length, gw = 14, bw2 = (W - 192 - gw*(k-1))/k; m2.br.forEach((x, j) => { const bx = 96 + j*(bw2 + gw); rr(bx, y + 50, bw2, 40, 12, C.line); if(x.n) rr(bx, y + 50, Math.max(16, bw2*x.n/x.tot), 40, 12, x.c); });
      font(400, 34); txt(m2.br.map(x => x.name).slice(0, 3).join(" · ") + (m2.br.length > 3 ? " …" : ""), 96, y + 150, FN); });
  } else if(SHARE.tpl === "dare"){
    const e = exById(SHARE.exId || S0.cur), b = bestOf(e.id);
    eyebrow(T12.sDare(HANDS[e.h].short), handCol(e.h), 380);
    font(600, 96); g.fillStyle = FG; const nl = wrap(T12.sDareQ(e.bpm[1]), 96, 500, W - 192, 108, 3);
    const y0 = 500 + nl*108 + 60; rr(96, y0, W - 192, 560, 40, C.card);
    font(600, 52); g.fillStyle = FG; wrap(e.name, 140, y0 + 100, W - 280, 62, 2);
    g.strokeStyle = C.line; g.lineWidth = 3; for(let k = 0; k < 6; k++){ g.beginPath(); g.moveTo(140, y0 + 230 + k*40); g.lineTo(W - 140, y0 + 230 + k*40); g.stroke(); }
    const notes = (e.steps || []).flatMap(st => (st && st.notes) || []).slice(0, 9); const tun = {1:0,2:1,3:2,4:3,5:4,6:5};
    notes.forEach((n2, k) => { const xx = 190 + k*84, yy = y0 + 230 + (tun[n2.s] ?? 5)*40; rr(xx - 26, yy - 22, 52, 44, 10, n2.root ? FG : C.card); font(600, 32, MO); txt(n2.t === "x" ? "×" : String(n2.f ?? 0), xx, yy + 11, n2.root ? C.card : FG, "center"); });
    font(500, 38, MO); txt(`${e.code} · ${T12.sFind}`, 140, y0 + 510, FN);
    font(400, 44); txt(b ? T12.sMine(b) : T12.sMineNone, 96, y0 + 660, MU);
  }
  foot();
}
/* tras registrar un récord limpio: aviso con «Compartir» */
{
  const toast = document.createElement("div"); toast.className = "toast12"; toast.hidden = true; toast.setAttribute("role", "status"); document.body.appendChild(toast);
  let tm;
  const _sub = $("#logForm").onsubmit;
  $("#logForm").onsubmit = async e => {
    const ex = exById(S0.cur), prev = bestOf(ex.id), bpm = +$("#mBpm").value, q = mQ;
    await _sub(e);
    if(q === 3 && bpm > prev && Store.items.some(i => i.ex === ex.id)){
      toast.innerHTML = `<span>${ICO12.up}<b>${T12.toastRec(bpm)}</b></span><button type="button" class="linkbtn">${T12.toastShare}</button>`;
      toast.querySelector("button").onclick = () => { toast.hidden = true; openShare("record", ex.id); };
      toast.hidden = false; clearTimeout(tm); tm = setTimeout(() => toast.hidden = true, 7000);
    }
  };
}
/* ---------- alturas de la barra inferior y de la consola fija ---------- */
{
  const set = () => { const r = document.documentElement.style, mob = matchMedia("(max-width:760px)").matches;
    r.setProperty("--navh", (mob ? $("nav.views").offsetHeight : 0) + "px");
    const c = $(".console2"); r.setProperty("--consoleh", (mob && document.body.classList.contains("practicing") && !document.body.classList.contains("libopen") ? c.offsetHeight : 0) + "px"); };
  const ro = new ResizeObserver(set); ro.observe($("nav.views")); ro.observe($(".console2"));
  new MutationObserver(set).observe(document.body, {attributes:true, attributeFilter:["class"]}); addEventListener("resize", set); set();
}
/* ---------- Plan: etiquetas de tempo, días de la semana y bloques plegables ---------- */
const T12P = EN12 ? {phases:"Plan phases", day:"Day", today:"Today", tempo:{lento:"Slow", trabajo:"Work", rafaga:"Burst"}}
                  : {phases:"Fases del plan", day:"Día", today:"Hoy", tempo:{lento:"Lento", trabajo:"Trabajo", rafaga:"Ráfaga"}};
{
  const _rp = renderPlan;
  renderPlan = function(){
    _rp();
    const body = $("#planBody"); if(!body || PS().tpl === "libre") return;
    const inv = {}; Object.entries(TEMPO_N).forEach(([k,v]) => inv[v] = k);
    body.querySelectorAll(".sess .row .tm:not(.mono)").forEach(t => { const k = inv[t.textContent.trim()]; if(k){ t.textContent = T12P.tempo[k]; t.title = TEMPO_N[k]; t.classList.add("tp12", "tp-" + k); } });
    const p = HANDS[PlanState.hand].PLANS[PS().tpl], pos = planPos(p, planDay());
    const bar = body.querySelector(".bar");
    if(bar && !pos.finished){ const d = document.createElement("div"); d.className = "wdots12";
      d.innerHTML = Array.from({length: p.days}, (_, i) => { const st = i < pos.dw - 1 ? "d" : i === pos.dw - 1 ? "t" : "";
        return `<span class="${st}"><i>${st === "d" ? ICO.check.replace('<svg ', '<svg width="13" height="13" style="fill:none;stroke:currentColor;stroke-width:2.6" ') : st === "t" ? (i+1) : ""}</i>${st === "t" ? T12P.today : T12P.day + " " + (i+1)}</span>`; }).join("");
      bar.after(d); }
    const cards = body.querySelectorAll(":scope > .card");
    if(cards[1]){ const h = cards[1].querySelector("h3"); const det = document.createElement("details"); det.className = "more12"; const sm = document.createElement("summary"); sm.textContent = h ? h.textContent : ""; h?.remove(); cards[1].before(det); det.append(sm, cards[1]); }
    const ph = body.querySelector(":scope > .phases");
    if(ph){ const det = document.createElement("details"); det.className = "more12"; const sm = document.createElement("summary"); sm.textContent = T12P.phases; ph.before(det); det.append(sm, ph); }
  };
}

/* ============ Móvil en horizontal: hoja de práctica a pantalla completa y tablatura en líneas (v1.1) ============ */
{
  const mqLand = matchMedia("(orientation: landscape) and (max-height: 560px) and (pointer: coarse)");
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let lineOf = [], wrapped = false, lastLine = -1;

  /* Parte la tablatura en líneas por tiempos (mejor por compases) para que quepa sin desplazamiento lateral.
     Cada línea es una copia del mismo SVG con otra ventana (viewBox) y las letras de las cuerdas repetidas. */
  function wrapTab(){
    wrapped = false; lineOf = []; lastLine = -1;
    const box = $("#tab"), svg = box && box.querySelector(":scope > svg");
    const land = document.body.classList.contains("land"), port = !land && window.__tabWrapPortrait && window.__tabWrapPortrait();
    if(!svg || !(land || port) || !document.body.classList.contains("practicing")) return;
    const cols = [...svg.querySelectorAll("rect.col")], n = cols.length; if(!n) return;
    const L = +cols[0].getAttribute("x"), W = +cols[0].getAttribute("width");
    const fullW = +svg.getAttribute("width"), H = +svg.getAttribute("height");
    const availW = box.clientWidth - 2;
    if(port && +svg.getAttribute("width") <= availW) return;
    const card = box.closest(".excard"), availH = card.getBoundingClientRect().bottom - box.getBoundingClientRect().top - 14;
    const ex = ALL.get(S0.cur), info = ex && ex.info && ex.info.length >= n - 1 ? ex.info : null;   /* n − 1: la columna del respiro (v2.3) no tiene info */
    const brk = [], meas = new Set();
    for(let i = 1; i < n; i++) if(!info || !info[i] || !info[i].k){ brk.push(i); if(info && info[i] && info[i].b % 4 === 0) meas.add(i); }
    brk.push(n);
    const lw = (a, b) => L + (b - a) * W + (b === n ? 14 : 2);
    const plan = s => {
      const cap = availW / s, lines = []; let a = 0;
      while(a < n){
        let best = -1, bestM = -1;
        for(const b of brk){ if(b <= a) continue; if(lw(a, b) <= cap){ best = b; if(meas.has(b)) bestM = b; } else break; }
        if(best < 0) best = brk.find(b => b > a);
        else if(best !== n && bestM > 0 && lw(a, bestM) >= .6 * cap) best = bestM;
        lines.push([a, best]); a = best;
      }
      /* equilibrar: si la última línea queda muy corta, reparte las dos últimas */
      if(lines.length > 1){
        const [pa] = lines[lines.length - 2], last = lines[lines.length - 1];
        if(lw(last[0], last[1]) < .35 * cap){
          const mid = brk.filter(b => b > pa && b < n).reduce((m, b) => Math.abs((b - pa) - (n - b)) < Math.abs((m - pa) - (n - m)) ? b : m, last[0]);
          if(lw(pa, mid) <= cap && lw(mid, n) <= cap){ lines[lines.length - 2][1] = mid; last[0] = mid; }
        }
      }
      return lines;
    };
    /* tamaño: el menor número de líneas sin bajar del 80 %; a igualdad, la letra más grande */
    /* v1.3 · tamaño: la tablatura se amplía hasta llenar el espacio (máx. ×1,8). Si no cabe entera ni al 80 %,
       se queda a tamaño normal y se baja la hoja */
    const tall = (ls, sc) => ls.length * H * sc + (ls.length - 1) * 2;
    let s = 1, lines = plan(1), ok = false;
    if(land){
      for(let t = 1.8; t >= .8 - 1e-9; t -= .05){ const l2 = plan(t); if(tall(l2, t) <= availH){ s = t; lines = l2; ok = true; break; } }
      if(!ok){ s = 1; lines = plan(1); }
    }   /* vertical («Ver entero»): tamaño normal, más líneas */
    const NS = "http://www.w3.org/2000/svg", wrap = document.createElement("div"); wrap.className = "tablines";
    lines.forEach(([a, b], k) => {
      const c = svg.cloneNode(true), x0 = a * W, w = lw(a, b);
      c.setAttribute("viewBox", `${x0} 0 ${w} ${H}`);
      c.setAttribute("width", Math.round(w * s)); c.setAttribute("height", Math.round(H * s));
      if(k){ c.removeAttribute("aria-label"); c.setAttribute("aria-hidden", "true"); }
      if(a > 0){
        const m = document.createElementNS(NS, "rect");
        m.setAttribute("x", x0); m.setAttribute("y", 0); m.setAttribute("width", L - 6); m.setAttribute("height", H); m.setAttribute("fill", "var(--card)");
        const g = c.querySelector("g").cloneNode(true); g.setAttribute("transform", `translate(${x0} 0)`);
        c.append(m, g);
      }
      c.dataset.a = a; c.dataset.b = b; wrap.append(c);
    });
    box.replaceChildren(wrap);
    tabCols = [];
    [...wrap.children].forEach((c, k) => { for(let i = +c.dataset.a; i < +c.dataset.b; i++){ tabCols[i] = c.querySelector(`rect.col[data-i="${i}"]`); lineOf[i] = k; } });
    wrapped = true;
    if(hlIdx >= 0 && tabCols[hlIdx]) tabCols[hlIdx].setAttribute("fill", "var(--hl)");
  }

  const _rt = renderTab; renderTab = function(ex){ _rt(ex); wrapTab(); };

  /* al tocar, la línea que suena queda a la vista */
  const _hl = highlight; highlight = function(i){
    _hl(i);
    if(!wrapped || i < 0 || lineOf[i] === undefined || lineOf[i] === lastLine) return;
    lastLine = lineOf[i];
    const el = $("#tab .tablines")?.children[lastLine], sc = $("#practice .excard");
    if(!el || !sc) return;
    const er = el.getBoundingClientRect(), sr = sc.getBoundingClientRect();
    if(er.top < sr.top || er.bottom > sr.bottom) sc.scrollTo({top: sc.scrollTop + er.top - sr.top - 6, behavior: "smooth"});
  };

  const retab = () => requestAnimationFrame(() => { const ex = ALL.get(S0.cur); if(ex) renderTab(ex); });
  function applyLand(){
    const on = mqLand.matches, was = document.body.classList.contains("land");
    document.body.classList.toggle("land", on);
    if(on || was) retab();
  }

  /* en la app instalada solo gira la hoja de práctica; el resto de pantallas se queda en vertical */
  function lockFor(v){
    if(!standalone() || !screen.orientation || !screen.orientation.lock) return;
    screen.orientation.lock(v === "practice" ? "any" : "portrait").catch(() => {});
  }

  const _sh = show; show = function(v){ _sh(v); lockFor(v); if(document.body.classList.contains("land")) retab(); };
  mqLand.addEventListener("change", applyLand);
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if(document.body.classList.contains("land")) retab(); }, 160); });
  /* solo cuando cambia algo que afecta al espacio de la hoja (entrar en práctica, abrir o cerrar la lista) */
  const keyOf = () => ["land","practicing","libopen"].map(c => document.body.classList.contains(c) ? 1 : 0).join("");
  let lastKey = keyOf();
  new MutationObserver(() => { const k = keyOf(); if(k === lastKey) return; lastKey = k; if(document.body.classList.contains("land")) retab(); }).observe(document.body, {attributes: true, attributeFilter: ["class"]});
  applyLand();
  lockFor(document.body.dataset.view || "home");
}

/* ============ v1.2 · planes conjuntos, Practicar en el centro y favoritos ============ */
const EN14 = window.DS_LANG === "en";
const T14 = EN14 ? {
  intro: "Every plan works both hands: first the Dextra exercise, then its Sinistra version when there is one, and a Both hands block to finish.",
  rh: "Picking hand:", lh: "Fretting hand:", free: "Free mode",
  who: {ini: "You play, but have never worked on each hand's technique on its own.",
        int: "You play comfortably and want clean speed and coordination between both hands.",
        adv: "You already have speed and want extreme precision and complex technical vocabulary in both hands.",
        exp: "You master level IV technique and want jazz vocabulary in both hands: enclosures and voicings."},
  fav: "Favorites", favAdd: "Add to favorites", favDel: "Remove from favorites",
  favCount: n => `${n} ${n === 1 ? "favorite" : "favorites"}`,
  favEmpty: "No favorites yet. Tap the star on any exercise to keep it here."
} : {
  intro: "Cada plan trabaja las dos manos: primero el ejercicio de Dextra, después su versión de Sinistra si la tiene, y al final un bloque de Ambas.",
  rh: "Mano derecha:", lh: "Mano izquierda:", free: "Modo libre",
  who: {ini: "Tocas, pero nunca has trabajado la técnica de cada mano por separado.",
        int: "Ya tocas con soltura y quieres velocidad limpia y coordinación entre las dos manos.",
        adv: "Ya tienes velocidad y buscas precisión extrema y vocabulario técnico complejo en las dos manos.",
        exp: "Dominas la técnica de nivel IV y quieres vocabulario de jazz con las dos manos: enclosures y voicings."},
  fav: "Favoritos", favAdd: "Añadir a favoritos", favDel: "Quitar de favoritos",
  favCount: n => `${n} ${n === 1 ? "favorito" : "favoritos"}`,
  favEmpty: "Aún no tienes favoritos. Pulsa la estrella de cualquier ejercicio para guardarlo aquí."
};
const ICO_STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>';

/* ======================= MÉTODO DE CICLOS SOLAPADOS (planes guiados) =======================
   Cada semana entra un ejercicio núcleo y cada núcleo vive tres semanas:
   semana 1 focus (subir tempo con las 4 reglas) · semana 2 focus · semana 3 masterización (90 % del récord) y test el último día.
   Las sesiones A/B/C comparten los núcleos y solo cambia la variación, que es del mismo movimiento que el núcleo más nuevo.
   Los núcleos salen, en orden, de la progresión que ya tenía cada plan. */
{
  const EN = window.DS_LANG === "en";
  const L = EN ? {wk: w => `Week ${w}`, nw: "New", go: "Ongoing", ts: "Test", fc: (a, b, c) => [a && `New: ${a}.`, b && `Ongoing: ${b}.`, c && `Test week: ${c}.`].filter(Boolean).join(" ")}
               : {wk: w => `Semana ${w}`, nw: "Nuevo", go: "En curso", ts: "Test", fc: (a, b, c) => [a && `Nuevo: ${a}.`, b && `En curso: ${b}.`, c && `Semana de test: ${c}.`].filter(Boolean).join(" ")};
  const items = ph => ["A","B","C"].flatMap(t => ph.s[t] || []);
  function convert(h, p){
    const H = HANDS[h], byName = n => H.exByName(n);
    const W = p.weeks, N = Math.max(1, W - 2);
    /* candidatos a núcleo: los bloques de trabajo de la progresión original, en orden y sin repetir */
    const seen = new Set(), cand = [];
    p.phases.forEach(ph => ["A","B","C"].forEach(t => (ph.s[t] || []).forEach(([n, , tp]) => { if(tp === "trabajo" && !seen.has(n) && byName(n)){ seen.add(n); cand.push(n); } })));
    const nuc = Array.from({length: N}, (_, i) => cand[Math.round(i * (cand.length - 1) / Math.max(1, N - 1))]);
    const uniq = [...new Set(nuc)];
    const phaseOf = w => p.phases.find(ph => w >= ph.w[0] && w <= ph.w[1]) || p.phases[p.phases.length - 1];
    /* variaciones: mismo movimiento (misma categoría) que el núcleo, nivel parecido, sin tocar los núcleos */
    const varOf = (name, k) => {
      const e = byName(name); if(!e) return null;
      const pool = H.EX.filter(x => x.cat === e.cat && x.b === e.b && Math.abs(x.lvl - e.lvl) <= 1 && !uniq.includes(x.name_es || x.name) && x.id !== e.id && !(x.b === "tab"));
      return pool.length ? (pool[k % pool.length].name_es || pool[k % pool.length].name) : null;
    };
    const phases = [];
    for(let w = 1; w <= W; w++){
      const act = uniq.map((n, k) => ({n, age: w - k})).filter(x => x.age >= 1 && x.age <= 3);
      const orig = phaseOf(w), s = {};
      ["A","B","C"].forEach((t, ti) => {
        const src = orig.s[t] || [];
        const warm = src.find(b => b[2] === "lento") || items(orig).find(b => b[2] === "lento");
        const burst = (p.min >= 50) ? src.find(b => b[2] === "rafaga") : null;
        const newest = act.length ? act[act.length - 1].n : null;
        const vr = newest ? varOf(newest, (w - 1) * 3 + ti) : null;
        const out = [];
        if(warm) out.push([warm[0], 0, "lento", .1]);
        act.forEach(x => out.push([x.n, 0, x.age === 3 ? "master" : "trabajo", x.age === 1 ? 1.25 : x.age === 2 ? 1.1 : .85]));
        if(vr && !act.some(x => x.n === vr) && (!warm || warm[0] !== vr)) out.push([vr, 0, "trabajo", .5]);
        if(burst && !out.some(b => b[0] === burst[0])) out.push([burst[0], 0, "rafaga", .3]);
        const wsum = out.reduce((a, b) => a + b[3], 0);
        out.forEach(b => { b[1] = Math.max(2, Math.round(p.min * b[3] / wsum)); b.length = 3; });
        s[t] = out;
      });
      const by = a => act.filter(x => x.age === a).map(x => x.n).join(", ");
      phases.push({n: L.wk(w), w: [w, w], focus: L.fc(by(1), by(2), by(3)), s, cyc: {days: p.days}});
    }
    p.phases = phases; p.cycles = true;
    p.nucleos = uniq;
  }
  ["D","S"].forEach(h => Object.values(HANDS[h].PLANS).forEach(p => { try { convert(h, p); } catch(err){ console.warn("ciclos", h, p.n, err); } }));
}

/* ---------- 1 · Planes conjuntos ---------- */
{
  /* se construyen al arrancar la app (primer setHand), después de la capa de traducción de la versión inglesa */
  let built = false;
  const lvA = {ini: 3, int: 4, adv: 4, exp: 5};
  const idOf = (h, n) => { const e = HANDS[h].exByName(n); return e ? e.id : null; };
  /* una sesión: cada ejercicio de Dextra seguido de su versión de Sinistra (mismo número: mismo material) o, si no tiene,
     del siguiente ejercicio de Sinistra; después los de Sinistra sueltos y al final uno de Ambas.
     Los minutos se reparten para que la sesión dure lo mismo que el plan de una mano. */
  function merge(k, phi, tk, dl, sl){
    const target = dl.reduce((a, b) => a + b[1], 0);
    const out = [], rest = sl.map(b => [idOf("S", b[0]), b[1], b[2]]).filter(b => b[0]);
    const dIds = dl.map(b => idOf("D", b[0])).filter(Boolean);
    const reserved = new Set(dIds.map(id => "S-" + ALL.get(id).num).filter(c => ALL.has(c)));
    dl.forEach(([n, m, t]) => {
      const id = idOf("D", n); if(!id) return; out.push([id, m, t]);
      const cid = "S-" + ALL.get(id).num;
      if(ALL.has(cid)){ const j = rest.findIndex(b => b[0] === cid); out.push(j >= 0 ? rest.splice(j, 1)[0] : [cid, m, t]); }
      else { const j = rest.findIndex(b => !reserved.has(b[0])); if(j >= 0) out.push(rest.splice(j, 1)[0]); }
    });
    out.push(...rest);
    let aid = null;
    for(const b of out){ const e = ALL.get(b[0]); if(e.h === "D" && ALL.has("A-" + e.num)){ aid = "A-" + e.num; break; } }
    if(!aid){ const pool = HANDS.A.EX.filter(e => e.lvl === lvA[k]); if(pool.length) aid = pool[((phi * 3 + "ABC".indexOf(tk)) * 37) % pool.length].id; }
    const amin = aid ? Math.max(3, Math.round(target * .1)) : 0;
    const raw = out.reduce((a, b) => a + b[1], 0), sc = (target - amin) / raw;
    const res = out.map(([id, m, t]) => [id, Math.max(2, Math.round(m * sc)), t]);
    if(aid) res.push([aid, amin, k === "ini" ? "lento" : "trabajo"]);
    return res;
  }
  function buildPlans(){
  built = true;
  const D = HANDS.D.PLANS, S = HANDS.S.PLANS, A = HANDS.A;
  const _ab = A.exByName; A.exByName = n => /^[DSA]-\d{4}$/.test(n) ? ALL.get(n) : _ab(n);
  A.PLANS = {};
  Object.keys(D).forEach(k => {
    const d = D[k], s = S[k]; if(!s) return;
    A.PLANS[k] = {n: d.n, weeks: d.weeks, days: d.days, min: d.min, deload: d.deload, who: T14.who[k] || d.who,
      goal: `${T14.rh} ${d.goal} ${T14.lh} ${s.goal}`,
      phases: d.phases.map((ph, i) => {
        const sp = s.phases[i] || s.phases[s.phases.length - 1], ses = {};
        ["A", "B", "C"].forEach(tk => ses[tk] = merge(k, i, tk, ph.s[tk], sp.s[tk]));
        return {n: ph.n === sp.n ? ph.n : `${ph.n} · ${sp.n}`, w: ph.w, focus: `${T14.rh} ${ph.focus} ${T14.lh} ${sp.focus}`, s: ses};
      })};
  });
  /* estado: un único plan conjunto; si venías de un plan de una mano, se conserva el nivel y el día */
  if(!PlanState.A){
    const pick = [PlanState.D, PlanState.S].find(x => x && x.tpl && x.tpl !== "libre" && A.PLANS[x.tpl]);
    PlanState.A = {tpl: pick ? pick.tpl : "libre", days: {}};
    Object.keys(A.PLANS).forEach(k => { const v = Math.max(PlanState.D?.days?.[k] || 0, PlanState.S?.days?.[k] || 0); if(v) PlanState.A.days[k] = v; });
  }
  PlanState.hand = "A"; savePlan();
  }
  const _shz = setHand; setHand = function(h, f){ if(!built) buildPlans(); return _shz(h, f); };

  renderPlanHands = function(){ $("#planHands").innerHTML = `<p class="planintro14">${T14.intro}</p>`; document.body.classList.remove("planamb"); };
  const _rp = renderPlan; renderPlan = function(){
    PlanState.hand = "A";
    _rp();
    const body = $("#planBody"); if(!body) return;
    if(PS().tpl === "libre"){ const h = body.querySelector("h3"); if(h) h.textContent = T14.free; return; }
    body.querySelectorAll(".phases li").forEach(li => { const m = li.textContent.match(/^([DSA]-\d{4}) · (.*)$/); const e = m && ALL.get(m[1]); if(e) li.textContent = `${e.code} · ${e.name} · ${m[2]}`; });
  };
  const _sps = startPlanSession; startPlanSession = function(){
    PlanState.hand = "A"; const r = _sps();
    if(Session.plan && Session.label.startsWith(HANDS.A.name + " · ")){ Session.label = Session.label.slice(HANDS.A.name.length + 3); renderQueue(); }
    return r;
  };
  const _pa = planAdvance; planAdvance = function(){ PlanState.hand = "A"; return _pa(); };
}

/* ---------- 2 · Menú: Practicar en el centro ---------- */
$("#v-plan").after($("#v-practice"));

/* ---------- 3 · Favoritos ---------- */
if(!Array.isArray(PREF.fav)) PREF.fav = [];
const isFav = id => PREF.fav.includes(id);
S0.fav = false;
{
  const btn = document.createElement("button"); btn.type = "button"; btn.id = "favBtn"; btn.className = "iconbtn favbtn"; btn.innerHTML = ICO_STAR;
  $("#practice .excard").prepend(btn);
  const sync = () => { const on = isFav(S0.cur); btn.setAttribute("aria-pressed", on); btn.setAttribute("aria-label", on ? T14.favDel : T14.favAdd); btn.title = btn.getAttribute("aria-label"); };
  btn.onclick = () => {
    const i = PREF.fav.indexOf(S0.cur); if(i >= 0) PREF.fav.splice(i, 1); else PREF.fav.unshift(S0.cur);
    savePrefs(); sync(); renderBranches(); renderList();
  };
  const _sel = select; select = function(id, item){ _sel(id, item); sync(); };
  sync();

  /* lista: chip «Favoritos» (de las tres manos) y estrella junto al nombre */
  const allBr = Object.assign({}, HANDS.A.BRANCHES, HANDS.S.BRANCHES, HANDS.D.BRANCHES);
  const _rb = renderBranches; renderBranches = function(){
    _rb();
    const el = $("#branches"), first = el.firstElementChild;
    if(S0.fav) el.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", "false"));
    el.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => { S0.fav = false; }, {capture: true}));
    const f = document.createElement("button"); f.className = "chip favchip"; f.setAttribute("aria-pressed", S0.fav);
    f.innerHTML = ICO_STAR + T14.fav + (PREF.fav.length ? ` <span class="mono">${PREF.fav.length}</span>` : "");
    f.onclick = () => { S0.fav = !S0.fav; if(S0.fav){ S0.branch = ""; S0.cat = ""; } renderBranches(); renderList(); };
    first ? first.after(f) : el.append(f);
  };
  const _f = filtered; filtered = function(){
    if(!S0.fav) return _f();
    const q = norm11(S0.q).trim().split(/\s+/).filter(Boolean);
    return PREF.fav.map(id => ALL.get(id)).filter(e => e && (!S0.lvl || e.lvl == S0.lvl) && q.every(w => norm11(e.code + " " + e.name + " " + e.cat).includes(w)));
  };
  const _rl = renderList; renderList = function(){
    if(S0.fav){ const B = BRANCHES; BRANCHES = allBr; try{ _rl(); } finally { BRANCHES = B; }
      const n = filtered().length; $("#count").textContent = T14.favCount(n);
      if(!n) $("#list").innerHTML = `<p class="favempty">${T14.favEmpty}</p>`;
    } else _rl();
    document.querySelectorAll("#list .item").forEach(b => { const c = b.querySelector(".meta .mono"); if(c && isFav(c.textContent.trim())) b.querySelector(".nm")?.insertAdjacentHTML("afterbegin", `<span class="favmark">${ICO_STAR}</span>`); });
  };
  renderBranches(); renderList();

  /* copias: los favoritos viajan en «prefs»; al importar se suman a los que ya hay */
  const _imp = $("#dataImport").onchange;
  $("#dataImport").onchange = async e => {
    const f = e.target.files[0]; await _imp(e);
    PlanState.hand = "A"; savePlan();
    if(!f) return;
    try{ const d = JSON.parse(await f.text()); if(d.app !== "dextra-sinistra") return;
      const pr = d.prefs || {};
      if(Array.isArray(pr.fav)) pr.fav.forEach(id => { if(ALL.has(id) && !isFav(id)) PREF.fav.push(id); });
      /* v1.6: también tu nombre, el objetivo semanal y la duración de sesión elegida */
      if(typeof pr.name === "string" && pr.name.trim() && !(PREF.name || "").trim()) PREF.name = pr.name;
      if(+pr.goal) PREF.goal = +pr.goal;
      if(pr.sessLen !== undefined) PREF.sessLen = pr.sessLen;
      if(pr.breath && typeof pr.breath === "object") PREF.breath = Object.assign(PREF.breath || {}, pr.breath);   /* v2.3 */
      if(pr.chal && pr.chal.id && (!PREF.chal || (pr.chal.t0 || 0) > (PREF.chal.t0 || 0))) PREF.chal = pr.chal;
      savePrefs(); sync(); renderBranches(); renderList();
      /* el plan importado manda: se cierra la sesión que hubiera abierta aquí y se vuelve a pintar Inicio */
      if(Session.plan){ Session.list = []; Session.plan = false; Session.note = ""; renderQueue(); }
      if(!$("#home").hidden) renderHome();
    }catch(err){}
  };
  const _wipe = $("#dataWipe").onclick;
  $("#dataWipe").onclick = async e => { await _wipe(e); if(PlanState.hand !== "A"){ PlanState.A = {tpl: "libre", days: {}}; PlanState.hand = "A"; savePlan(); } };
}

/* ============ v1.3 · la sesión del plan se guarda: se retoma otro día donde la dejaste ============ */
const T15 = window.DS_LANG === "en" ? {
  done: (d, n) => `${d} of ${n} done`, resume: n => `Continue today's session (${n})`,
  finish: "End session here", finishSure: "End it? Tap again", finished: "Session marked as done. The next one is ready in Plan.",
  planEye: "Your plan · today", planName: n => `${n} plan`, where: (w, W, d) => `Week ${w} of ${W} · day ${d}`, cont: "tap to continue",
  planHint: "Tap and the app takes you through each exercise, with its time and tempo.", planDone: n => `${n} plan completed`, planNext: "Choose the next level.",
  seePlans: "See plans", freeEye: "Free practice", freeGo: "Continue", freeHint: "The last exercise you played. Pick any other from Practice.", freeNew: "Start with this one or pick any exercise from Practice.",
  noPlan: "No guided plan", noPlanTxt: "A plan tells you what to play each day, for both hands.",
  ask: "How much time do you have today?", optMeta: (m, n) => `${m} min · ${n} exercises`, change: "Change plan", choose: "Choose your plan",
  chooseTxt: "A plan tells you what to play each day with both hands. Tap a level to start.", lvlMeta: (w, m) => `${w} weeks · ${m} min`,
  doneHint: d => `${d} done: you pick up where you left off.`,
  startSnack: n => `Start today's snack (${n}′)`, len: "Session", full: "Full", mins: n => `Snack · ${n}′`, of: (a, b) => `Snack · ${a} of ${b} min`, out: "Not in the snack",
  shortNote: "Snack: a short version of today's session with the warm-up, the first Dextra → Sinistra pairs and the Both hands block. It counts as done when you finish it.",
  rule: "The plan doesn't follow the calendar: «day 3» is your third session. If you don't finish one, it stays saved and you pick it up next time, on whatever day. If you're short on time, «End session here» moves you on to the next one."
} : {
  done: (d, n) => `${d} of ${n} hechos`, resume: n => `Continuar la sesión de hoy (${n})`,
  finish: "Terminar la sesión aquí", finishSure: "¿Terminar? Pulsa otra vez", finished: "Sesión dada por hecha. La siguiente ya está lista en Plan.",
  planEye: "Tu plan · hoy", planName: n => `Plan ${n}`, where: (w, W, d) => `Semana ${w} of ${W} · day ${d}`, cont: "pulsa para seguir",
  planHint: "Pulsa y la app te lleva por cada ejercicio, con su tiempo y su tempo.", planDone: n => `Plan ${n} completado`, planNext: "Elige el siguiente nivel.",
  seePlans: "Ver planes", freeEye: "Práctica libre", freeGo: "Resume", freeHint: "El último ejercicio que tocaste. En Practicar puedes elegir cualquier otro.", freeNew: "Empieza por este o elige cualquier ejercicio en Practicar.",
  noPlan: "Sin plan guiado", noPlanTxt: "Un plan te dice qué tocar cada día, con las dos manos.",
  ask: "¿Cuánto tiempo tienes hoy?", optMeta: (m, n) => `${m} min · ${n} exercises`, change: "Cambiar de plan", choose: "Elige tu plan",
  chooseTxt: "Un plan te dice qué tocar cada día con las dos manos. Pulsa un nivel para empezar.", lvlMeta: (w, m) => `${w} weeks · ${m} min`,
  doneHint: d => `Llevas ${d} hechos: sigues donde lo dejaste.`,
  startSnack: n => `Empezar el snack de hoy (${n}′)`, len: "Sesión", full: "Completa", mins: n => `Snack · ${n}′`, of: (a, b) => `Snack · ${a} of ${b} min`, out: "Fuera del snack",
  shortNote: "Snack: la sesión de hoy en corto, con el calentamiento, las primeras parejas Dextra → Sinistra y el bloque de Ambas. Cuenta como hecha al terminarla.",
  rule: "El plan no va por fechas: «día 3» es tu tercera sesión. Si no la terminas, queda guardada y la retomas la próxima vez, el día que sea. Si un día vas justo de tiempo, «Terminar la sesión aquí» te pasa a la siguiente."
};
{
  const KEY = "dys-sess";
  const cur = () => ({tpl: PS().tpl, day: planDay()});
  /* v1.6: la sesión a medias va dentro del estado del plan (PlanState.A.sess), así viaja en «Exportar copia» */
  /* v1.8: una sesión guardada por plan (sessBy), para poder tener varios planes en marcha */
  const bucket = () => { const A = PlanState.A; if(!A) return null; if(!A.sessBy) A.sessBy = {}; if(A.sess){ if(!A.sessBy[A.sess.tpl]) A.sessBy[A.sess.tpl] = A.sess; delete A.sess; } return A.sessBy; };
  const saved = () => { const B = bucket(), c0 = PS().tpl; const s = (B && B[c0]) || LS.get(KEY, null); const c = cur(); return s && s.tpl === c.tpl && s.day === c.day && Array.isArray(s.done) ? s : null; };
  const save = () => { if(Session.plan && Session.list.length && PlanState.A){ bucket()[PS().tpl] = Object.assign(cur(), {done: [...Session.done], at: Date.now()}); savePlan(); } };
  /* snack (sesión corta): se quitan parejas enteras (Dextra + su Sinistra) del final hasta que cabe; el primer bloque y el de Ambas se quedan */
  const sum = l => l.reduce((a, b) => a + b.min, 0);
  const lenPref = () => PREF.sessLen === 10 || PREF.sessLen === 20 ? PREF.sessLen : 0;
  function applyLen(list, T = lenPref()){
    if(!T || sum(list) <= T) return list;
    const amb = list.filter(b => ALL.get(b.id).h === "A"), rest = list.filter(b => ALL.get(b.id).h !== "A"), groups = [];
    for(let i = 0; i < rest.length; i++){ const a = ALL.get(rest[i].id), nx = rest[i + 1] && ALL.get(rest[i + 1].id);
      if(a.h === "D" && nx && nx.h === "S"){ groups.push([rest[i], rest[i + 1]]); i++; } else groups.push([rest[i]]); }
    let used = amb.length ? amb[0].min : 0; const out = [];
    groups.forEach(g => { const m = sum(g); if(!out.length || used + m <= T){ out.push(...g); used += m; } });
    return amb.length ? out.concat(amb[0]) : out;
  }
  const pending = () => { const s = saved(); if(!s || !s.done.length || PS().tpl === "libre") return null;
    const p = HANDS.A.PLANS[PS().tpl]; if(!p) return null; const pos = planPos(p, planDay()); if(pos.finished) return null;
    const ids = applyLen(sessionBlocks(pos)).map(b => b.id); const d = s.done.filter(id => ids.includes(id)).length; return d ? {d, n: ids.length} : null; };

  /* empezar = retomar si ya había bloques hechos de esta misma sesión */
  const _sps = startPlanSession; startPlanSession = function(){
    const s = saved(); const r = _sps();
    if(Session.plan && lenPref()){ const full = sum(Session.list); Session.list = applyLen(Session.list); Session.label += " · " + T15.of(sum(Session.list), full);
      if(!s || !s.done.length){ select(Session.list[0].id, Session.list[0]); } renderQueue(); }
    if(Session.plan && s && s.done.length){
      Session.done = new Set(s.done.filter(id => Session.list.some(it => it.id === id)));
      const nx = Session.list.find(it => !Session.done.has(it.id));
      if(nx) select(nx.id, nx);
      renderQueue();
    }
    save(); return r;
  };
  const _rq = renderQueue; renderQueue = function(){
    _rq(); save();
    const el = $("#queue");
    if(el && !el.hidden && Session.plan && Session.list.length && !el.querySelector(".finish15")){
      const b = document.createElement("button"); b.className = "linkbtn finish15"; b.textContent = T15.finish;
      b.onclick = () => { if(b.dataset.arm){ planAdvance(); Session.note = T15.finished; renderQueue(); } else { b.dataset.arm = 1; b.textContent = T15.finishSure; setTimeout(() => { if(b.isConnected){ delete b.dataset.arm; b.textContent = T15.finish; } }, 3000); } };
      const close = [...el.querySelectorAll(".linkbtn")].pop(); close ? close.before(b) : el.append(b);
    }
  };
  /* sesiones guardadas con la versión anterior (fuera del plan): se pasan al plan antes de exportar */
  const migrate = () => { const o = LS.get(KEY, null), B = bucket(); if(o && B && !B[o.tpl]){ B[o.tpl] = o; savePlan(); } };
  const _ex = $("#dataExport").onclick; $("#dataExport").onclick = e => { migrate(); return _ex(e); };
  const _pa = planAdvance; planAdvance = function(){ const r = _pa(); const B = bucket(); if(B) delete B[PS().tpl]; savePlan(); try{ localStorage.removeItem(KEY); }catch(e){} return r; };

  /* Inicio: un bloque «Hoy» con dos opciones bien separadas: el plan (si tienes uno) y la práctica libre */
  const wkEl = $("#weekCard"); if(wkEl) wkEl.before($("#continue"));
  const _rh = renderHome; renderHome = function(){
    _rh();
    const c = $("#continue"); c.className = "contcard2 today15";
    const last = ALL.get(S0.cur) || EX[0], logged = Store.items.length > 0, bpm = S0.bpm[last.id] || last.bpm[0];
    const free = main => `<button class="${main ? "resume freemain" : "freerow"}" id="hResume" style="--accent:var(--acc-${last.h === "S" ? "s" : "d"})">
      <span class="rtxt"><span class="eyebrow">${T15.freeEye}</span><b>${last.name}</b><span class="rmeta"><span class="mono">${last.code}</span> · ${HANDS[last.h].short} · <span class="mono">${bpm} BPM</span></span>${main ? `<span class="hint15">${logged ? T15.freeHint : T15.freeNew}</span>` : ""}</span>
      ${main ? `<span class="rplay" aria-hidden="true">${ICO.play}</span>` : `<span class="go">${T15.freeGo} ›</span>`}</button>`;
    const levels = cur => `<div class="lv16">${Object.entries(HANDS.A.PLANS).map(([k, q]) => `<button type="button" data-tpl16="${k}" class="${k === cur ? "on" : ""}"><b>${q.n}</b><span>${T15.lvlMeta(q.weeks, q.min)}</span></button>`).join("")}</div>`;
    const ps = PS(), p = ps.tpl !== "libre" ? HANDS.A.PLANS[ps.tpl] : null;
    let html;
    if(!p){
      html = `<div class="planbox16"><div class="ph16"><span class="eyebrow">${T15.choose}</span></div><p class="hint15">${T15.chooseTxt}</p>${levels("")}</div>` + free(true);
    } else {
      const pos = planPos(p, planDay());
      if(pos.finished){
        const ks = Object.keys(HANDS.A.PLANS), nx = ks[Math.min(ks.length - 1, ks.indexOf(ps.tpl) + 1)];
        html = `<div class="planbox16"><div class="ph16"><span class="eyebrow">${T15.planEye}</span></div><b class="t16">${T15.planDone(p.n)}</b><p class="hint15">${T15.planNext}</p>${levels(nx)}</div>` + free(false);
      } else {
        const full = sessionBlocks(pos), tot = sum(full), s = saved(), d = s ? s.done.filter(id => full.some(b => b.id === id)).length : 0;
        const opts = [0, 20, 10].filter(v => !v || v < tot - 3), curL = opts.includes(lenPref()) ? lenPref() : 0;
        html = `<div class="planbox16"><div class="ph16"><span class="eyebrow">${T15.planEye}</span><button type="button" class="linkbtn" id="hPlan2">${T15.change} ›</button></div>
          <div class="tl16"><b class="t16">${T15.planName(p.n)}</b><span class="rmeta">${T15.where(pos.week, p.weeks, pos.dw)}${pos.deload ? " · " + T10.deload : ""}</span></div>
          ${d ? `<span class="prog15"><i style="width:${Math.round(100 * d / full.length)}%"></i></span><span class="hint15">${T15.doneHint(d)}</span>` : ""}
          <span class="ask16">${T15.ask}</span>
          <div class="opts16" style="grid-template-columns:1.35fr repeat(${opts.length - 1},minmax(0,1fr))">${opts.map(v => { const l = applyLen(full, v), m = sum(l); return `<button type="button" data-len16="${v}" class="${v === curL ? "on" : ""}">${v ? "" : `<span class="rplay sm" aria-hidden="true">${ICO.play}</span>`}<b>${v ? "Snack" : T15.full}</b><span>${T15.optMeta(m, l.length)}</span></button>`; }).join("")}</div></div>` + free(false);
      }
    }
    c.innerHTML = html;
    $("#hResume").onclick = () => { select(last.id); show("practice"); };
    if($("#hPlan2")) $("#hPlan2").onclick = () => show("plan");
    c.querySelectorAll("[data-len16]").forEach(b => b.onclick = () => { PREF.sessLen = +b.dataset.len16; savePrefs(); startPlanSession(); });
    c.querySelectorAll("[data-tpl16]").forEach(b => b.onclick = () => {
      if(typeof isPlus === "function" && !isPlus()){ openPlus(); return; }
      PS().tpl = b.dataset.tpl16; savePlan(); if(Session.plan){ Session.list = []; Session.plan = false; renderQueue(); } renderHome(); });
    const meta = $("#hResume .rmeta"); if(meta){ const bst = bestOf(last.id); meta.innerHTML = `<span class="mono">${last.code}</span> · ${HANDS[last.h].short} · ` + (bst ? T12.recGoal(bst, last.bpm[1]) : T12.noRec(last.bpm[0], last.bpm[1])); }
  };
  const _rp = renderPlan; renderPlan = function(){
    _rp(); const body = $("#planBody"); if(!body || PS().tpl === "libre") return;
    const pd = pending(), st = $("#pStart"); if(pd && st) st.textContent = T15.resume(`${pd.d}/${pd.n}`);
    /* elegir duración */
    const p = HANDS.A.PLANS[PS().tpl], pos = p && planPos(p, planDay());
    if(pos && !pos.finished && st){
      const full = sessionBlocks(pos), tot = sum(full), opts = [0, 20, 10].filter(v => !v || v < tot - 3), cur15 = opts.includes(lenPref()) ? lenPref() : 0;
      const box = document.createElement("div"); box.className = "len15";
      box.innerHTML = `<span>${T15.len}</span><div class="seg15" role="group" aria-label="${T15.len}">${opts.map(v => `<button type="button" data-len="${v}" aria-pressed="${v === cur15}">${v ? T15.mins(v) : T15.full + " · " + tot + "′"}</button>`).join("")}</div>` + (cur15 ? `<p>${T15.shortNote}</p>` : "");
      (body.querySelector(".sess") || st.closest(".acts2")).before(box);
      if(cur15 && !pd) st.textContent = T15.startSnack(cur15);
      box.querySelectorAll("[data-len]").forEach(b => b.onclick = () => {
        PREF.sessLen = +b.dataset.len; savePrefs();
        if(Session.plan){ const keep = Session.done; Session.list = applyLen(sessionBlocks(pos)); Session.done = new Set([...keep].filter(id => Session.list.some(it => it.id === id))); renderQueue(); }
        renderPlan(); });
      if(cur15){ const ids = new Set(applyLen(full).map(b => b.id));
        body.querySelectorAll(".sess .row").forEach(r => { const m = r.textContent.match(/[DSA]-\d{4}/); if(m && !ids.has(m[0])){ r.classList.add("out15"); r.title = T15.out; } });
        const badge = [...body.querySelectorAll(".badge")].pop(); if(badge) badge.textContent = badge.textContent.replace(/\d+ min/, T15.of(sum(applyLen(full)), tot)); }
    }
    const s = saved(); if(s) body.querySelectorAll(".sess .row").forEach(r => { const m = r.textContent.match(/[DSA]-\d{4}/); if(m && s.done.includes(m[0])) r.classList.add("done15"); });
    const li = body.querySelector("ol.rules")?.children[3]; if(li) li.textContent = T15.rule;
  };
}

/* ============ v1.7 · tempo rápido (mantener pulsado y selector) y «Ver entero» en vertical ============ */
const T16 = window.DS_LANG === "en" ? {
  title: "Tempo", done: "Done", start: "Range start", rec: "Your record", next: "Next time", goal: "Goal",
  hint: "Hold − or + to change the tempo fast.", tap: "Tap to choose the tempo",
  whole: "See it all", line: "One line", wholeT: "Split the tab into lines so you see the whole exercise", lineT: "Back to a single line"
} : {
  title: "Tempo", done: "Listo", start: "Inicio del rango", rec: "Tu récord", next: "Próxima vez", goal: "Objetivo",
  hint: "Mantén pulsado − o + para cambiar el tempo deprisa.", tap: "Toca para elegir el tempo",
  whole: "Ver entero", line: "En una línea", wholeT: "Parte la tablatura en líneas para ver el ejercicio entero", lineT: "Volver a una sola línea"
};
{
  /* 1 · mantener pulsado − / +: repite y acelera (1 BPM, luego de 5 en 5) */
  document.querySelectorAll(".steps [data-d]").forEach(b => {
    let t = 0, n = 0, held = false;
    const d = +b.dataset.d;
    const stop = () => { clearTimeout(t); t = 0; };
    const tick = () => { n++; held = true; setBpm(M.bpm + d * (n > 12 ? 5 : 1)); t = setTimeout(tick, n > 12 ? 140 : n > 4 ? 70 : 120); };
    b.addEventListener("pointerdown", e => { n = 0; held = false; stop(); t = setTimeout(tick, 380); });
    ["pointerup", "pointerleave", "pointercancel", "blur"].forEach(ev => b.addEventListener(ev, stop));
    b.addEventListener("click", e => { if(held){ e.stopImmediatePropagation(); e.preventDefault(); held = false; } }, true);
    b.addEventListener("contextmenu", e => e.preventDefault());
  });

  /* 2 · tocar el número abre el selector de tempo */
  const m = document.createElement("div"); m.className = "modal"; m.id = "tempoModal"; m.hidden = true;
  m.innerHTML = `<div class="sheet tempo16" role="dialog" aria-modal="true" aria-labelledby="t16h"><div class="grab" aria-hidden="true"></div>
    <div class="sheethead"><h3 id="t16h">${T16.title}</h3><button type="button" class="iconbtn sheetx" id="t16x" aria-label="${T16.done}">${ICO9.x}</button></div>
    <div class="t16big"><button type="button" class="rbtn mono" data-j="-1" aria-label="−1">−</button><span class="mono" id="t16n"></span><button type="button" class="rbtn mono" data-j="1" aria-label="+1">+</button></div>
    <div class="t16jumps">${[-10, -5, 5, 10].map(v => `<button type="button" class="mono" data-j="${v}">${v > 0 ? "+" : "−"}${Math.abs(v)}</button>`).join("")}</div>
    <input type="range" id="t16r" min="30" max="300" aria-label="${T16.title}">
    <div class="t16marks" id="t16marks"></div>
    <p class="t16hint">${T16.hint}</p>
    <button type="button" class="btn primary big" id="t16ok">${T16.done}</button></div>`;
  document.body.appendChild(m);
  const sync = () => {
    $("#t16n").textContent = M.bpm; $("#t16r").value = M.bpm;
    const ex = exById(S0.cur), best = bestOf(ex.id);
    const marks = [[T16.start, ex.bpm[0]], [T16.rec, best], [T16.goal, ex.bpm[1]]].filter(([, v]) => v);
    $("#t16marks").innerHTML = marks.map(([k, v]) => `<button type="button" data-v="${v}" aria-pressed="${v === M.bpm}"><span>${k}</span><b class="mono">${v}</b></button>`).join("");
    $("#t16marks").querySelectorAll("[data-v]").forEach(b => b.onclick = () => { setBpm(+b.dataset.v); sync(); });
  };
  m.querySelectorAll("[data-j]").forEach(b => b.onclick = () => { setBpm(M.bpm + +b.dataset.j); sync(); });
  $("#t16r").oninput = e => { setBpm(+e.target.value); $("#t16n").textContent = M.bpm; };
  $("#t16r").onchange = sync;
  const close = () => { m.hidden = true; };
  $("#t16ok").onclick = close; $("#t16x").onclick = close;
  m.addEventListener("click", e => { if(e.target === m) close(); });
  const bc = $(".bpmc"); bc.classList.add("tap16"); bc.setAttribute("role", "button"); bc.tabIndex = 0; bc.title = T16.tap; bc.setAttribute("aria-label", T16.tap);
  const open = () => { sync(); m.hidden = false; };
  bc.addEventListener("click", open); bc.addEventListener("keydown", e => { if(e.key === "Enter" || e.key === " "){ e.preventDefault(); open(); } });

  /* 3 · «Ver entero» en vertical */
  if(typeof PREF.tabWrap !== "boolean") PREF.tabWrap = false;
  const tb = document.createElement("button"); tb.type = "button"; tb.className = "listen whole16"; tb.id = "wholeBtn";
  $("#listenBtn").after(tb);
  const syncWhole = () => {
    const land = document.body.classList.contains("land"), box = $("#tab"), svg = box && box.querySelector(":scope > svg");
    const overflow = !!(svg && +svg.getAttribute("width") > box.clientWidth - 2);
    const wrappedNow = !!(box && box.querySelector(".tablines"));
    tb.hidden = land || !(overflow || wrappedNow);
    tb.setAttribute("aria-pressed", PREF.tabWrap);
    tb.textContent = PREF.tabWrap ? "↔ " + T16.line : "⤢ " + T16.whole; tb.title = PREF.tabWrap ? T16.lineT : T16.wholeT;
  };
  tb.onclick = () => { PREF.tabWrap = !PREF.tabWrap; savePrefs(); renderTab(exById(S0.cur)); };
  const _rt = renderTab; renderTab = function(ex){ _rt(ex); syncWhole(); };
  window.__tabWrapPortrait = () => PREF.tabWrap === true;
  syncWhole();
}

/* ============ v1.8 · calentamiento y varios planes en marcha ============ */
const T17 = window.DS_LANG === "en" ? {
  eye: "Warm-up", gig: "Gig", full: "Full", gigM: "5 min · before playing live", fullM: "10 min · before a long session",
  label: n => `Warm-up · ${n} min`, tempo: "Warm-up · up to 75 % of your record",
  mob: s => `First, ${s} without the guitar: open and close your hands, wrist and shoulder circles. Nothing forced.`,
  done: "Warm-up done. You're ready.", pre: "Start with the 5-minute warm-up", inprog: "Plans in progress",
  day: n => `day ${n}`, hint: "Free for everyone. It doesn't move your plan forward, but it counts as practice minutes."
} : {
  eye: "Calentamiento", gig: "Concierto", full: "Completo", gigM: "5 min · antes de tocar en directo", fullM: "10 min · antes de una sesión larga",
  label: n => `Calentamiento · ${n} min`, tempo: "Calentamiento · hasta el 75 % de tu récord",
  mob: s => `Antes, ${s} sin guitarra: abre y cierra las manos, círculos de muñeca y de hombros. Nada forzado.`,
  done: "Calentamiento hecho. Ya estás listo.", pre: "Empezar con los 5 minutos de calentamiento", inprog: "Planes en marcha",
  day: n => `día ${n}`, hint: "Gratis para todos. No avanza el plan, pero cuenta como minutos de práctica."
};
/* de lo simple a lo específico: mano derecha suelta, cromático de ida y vuelta, cruces, ligados y acordes. Todo de nivel I */
const WARM = {
  5:  {mob: "30″", list: [["D-2006", 1, "lento"], ["S-3000", 1, "lento"], ["S-3047", 1, "calor"], ["D-2096", 1, "calor"], ["S-3212", 1, "calor"]]},
  10: {mob: "1′", list: [["D-2000", 1, "lento"], ["D-2007", 1, "lento"], ["S-3000", 1.5, "lento"], ["S-3047", 1.5, "calor"], ["D-2093", 1, "calor"], ["S-3072", 1, "calor"], ["S-3212", 1, "calor"], ["D-2109", 1, "calor"]]}
};
{
  TEMPO_N.calor = T17.tempo;
  const _tf = tempoFor; tempoFor = function(ex, mode){
    if(mode !== "calor") return _tf(ex, mode);
    const best = bestOf(ex.id); return best ? Math.max(ex.bpm[0], Math.min(ex.bpm[1], Math.round(best * .75))) : ex.bpm[0];
  };
  const blocks = n => WARM[n].list.filter(([id]) => ALL.has(id)).map(([id, min, tempo]) => ({id, min, tempo, warm: true}));
  window.startWarmup = function(n){
    if(M.playing) stop(false);
    Session.list = blocks(n); Session.done = new Set(); Session.plan = false; Session.warm = n;
    Session.label = T17.label(n); Session.note = T17.mob(WARM[n].mob);
    show("practice"); select(Session.list[0].id, Session.list[0]); renderQueue(); window.scrollTo(0, 0);
  };
  /* al terminar el último bloque del calentamiento */
  const _rq = renderQueue; renderQueue = function(){
    if(Session.warm && Session.list.length && Session.list.every(it => Session.done.has(it.id))){ Session.note = T17.done; Session.warm = false; }
    _rq();
  };
  /* calentar antes de la sesión del plan */
  const _sps = startPlanSession; startPlanSession = function(){
    const r = _sps();
    if(PREF.warmPlan && Session.plan && Session.list.length){
      const ids = new Set(Session.list.map(it => it.id)), w = blocks(5).filter(b => !ids.has(b.id));
      Session.list = w.concat(Session.list);
      const nx = Session.list.find(it => !Session.done.has(it.id)); if(nx) select(nx.id, nx);
      Session.note = Session.done.size ? Session.note : T17.mob(WARM[5].mob); renderQueue();
    }
    return r;
  };

  /* Inicio: planes en marcha (cambiar con un toque) y bloque de calentamiento */
  const _rh = renderHome; renderHome = function(){
    _rh();
    const c = $("#continue"), A = PlanState.A || {}, P = HANDS.A.PLANS, cur = PS().tpl;
    const live = Object.keys(P).filter(k => k === cur || (A.days && A.days[k] > 0) || (A.sessBy && A.sessBy[k] && A.sessBy[k].done && A.sessBy[k].done.length));
    const box = c.querySelector(".planbox16");
    if(box && live.length > 1 && cur !== "libre"){
      const row = document.createElement("div"); row.className = "live17"; row.setAttribute("role", "group"); row.setAttribute("aria-label", T17.inprog);
      row.innerHTML = live.map(k => { const pos = planPos(P[k], A.days[k] || 0); return `<button type="button" data-live="${k}" aria-pressed="${k === cur}"><b>${P[k].n}</b><span>${pos.finished ? "✓" : T17.day(Math.min(pos.total, (A.days[k] || 0) + 1))}</span></button>`; }).join("");
      box.querySelector(".ph16").after(row);
      row.querySelectorAll("[data-live]").forEach(b => b.onclick = () => { if(b.dataset.live === cur) return; PS().tpl = b.dataset.live; savePlan(); if(Session.plan){ Session.list = []; Session.plan = false; Session.note = ""; renderQueue(); } renderHome(); });
    }
    if(box && cur !== "libre" && box.querySelector(".opts16")){
      const lab = document.createElement("label"); lab.className = "warmchk17";
      lab.innerHTML = `<input type="checkbox" ${PREF.warmPlan ? "checked" : ""}><span>${T17.pre}</span>`;
      lab.querySelector("input").onchange = e => { PREF.warmPlan = e.target.checked; savePrefs(); };
      box.querySelector(".opts16").after(lab);
    }
    const w = document.createElement("div"); w.className = "warm17";
    w.innerHTML = `<span class="eyebrow">${T17.eye}</span><div class="wopts17">
      <button type="button" data-warm="5" title="${T17.gigM}"><b>${T17.gig} · 5′</b></button>
      <button type="button" data-warm="10" title="${T17.fullM}"><b>${T17.full} · 10′</b></button></div>`;
    const free = c.querySelector("#hResume"); free ? free.before(w) : c.append(w);
    w.querySelectorAll("[data-warm]").forEach(b => b.onclick = () => startWarmup(+b.dataset.warm));
  };
}

/* ============ v1.9 · guía de uso: la primera vez y en Ajustes ============ */
const T18 = window.DS_LANG === "en" ? {
  skip: "Skip", next: "Next", back: "Back", go: "Let's play", sect: "Help", open: "How the app works", openSub: "A 1-minute guide",
  namePh: "Your name (optional)", nameL: "What should we call you?",
  s: [
    {t: "Three sections, one guitar", p: "<b>Dextra</b> trains the picking hand, <b>Sinistra</b> the fretting hand and <b>Both</b> the two together. You switch at the top of the screen, whenever you like.",
     v: `<div class="g18hands"><span><i style="background:var(--acc-d)"></i>Dextra</span><span><i style="background:var(--acc-s)"></i>Sinistra</span><span><i style="background:linear-gradient(90deg,var(--acc-s) 0 50%,var(--acc-d) 50%)"></i>Both</span></div>`},
    {t: "Home: decide in one tap", p: "Your plan for today with <b>Full</b> or a short <b>Snack</b> if you're in a hurry, a 5 or 10-minute <b>warm-up</b>, or <b>free practice</b> with your last exercise.",
     v: `<div class="g18opts"><span class="m">▶ Full</span><span>Snack 20′</span><span>Snack 10′</span></div><div class="g18opts"><span>Gig · 5′</span><span>Full · 10′</span></div>`},
    {t: "Practice", p: "Tab, metronome and timer on one screen. <b>Hold − or +</b> to change the tempo fast, or tap the number. Turn your phone sideways to see the tab big, or use <b>See it all</b>.",
     v: `<div class="g18bpm"><span>−</span><b class="mono">96</b><span>+</span></div>`},
    {t: "Log every run", p: "When you finish, say how it went. The app gives you next time's tempo, and your record only counts clean runs.",
     v: `<div class="g18q"><span><i style="background:var(--green)"></i>Clean<small>+4 BPM</small></span><span><i style="background:var(--yellow)"></i>Controlled<small>same</small></span><span><i style="background:var(--red)"></i>Tense<small>−10 %</small></span></div>`},
    {t: "Your progress, on your phone", p: "Streak, minutes and records in Progress, and you can share your week. Everything stays on this device: use <b>Export backup</b> in Settings to move it to another one.",
     v: "", name: true}
  ]
} : {
  skip: "Saltar", next: "Siguiente", back: "Atrás", go: "A tocar", sect: "Ayuda", open: "Cómo funciona la app", openSub: "Una guía de 1 minuto",
  namePh: "Tu nombre (opcional)", nameL: "¿Cómo te llamamos?",
  s: [
    {t: "Tres secciones, una guitarra", p: "<b>Dextra</b> trabaja la mano derecha, <b>Sinistra</b> la izquierda y <b>Ambas</b> las dos a la vez. Cambias arriba de la pantalla, cuando quieras.",
     v: `<div class="g18hands"><span><i style="background:var(--acc-d)"></i>Dextra</span><span><i style="background:var(--acc-s)"></i>Sinistra</span><span><i style="background:linear-gradient(90deg,var(--acc-s) 0 50%,var(--acc-d) 50%)"></i>Ambas</span></div>`},
    {t: "Inicio: decides con un toque", p: "Tu plan de hoy en <b>Completa</b> o en un <b>Snack</b> corto si vas con prisa, un <b>calentamiento</b> de 5 o 10 minutos, o la <b>práctica libre</b> con tu último ejercicio.",
     v: `<div class="g18opts"><span class="m">▶ Completa</span><span>Snack 20′</span><span>Snack 10′</span></div><div class="g18opts"><span>Concierto · 5′</span><span>Completo · 10′</span></div>`},
    {t: "Practicar", p: "Tablatura, metrónomo y reloj en una pantalla. <b>Mantén pulsado − o +</b> para cambiar el tempo deprisa, o toca el número. Gira el móvil para ver la tablatura en grande, o usa <b>Ver entero</b>.",
     v: `<div class="g18bpm"><span>−</span><b class="mono">96</b><span>+</span></div>`},
    {t: "Registra cada pasada", p: "Al terminar, di cómo ha salido. La app te dice el tempo de la próxima vez, y el récord solo cuenta las pasadas limpias.",
     v: `<div class="g18q"><span><i style="background:var(--green)"></i>Limpio<small>+4 BPM</small></span><span><i style="background:var(--yellow)"></i>Controlado<small>igual</small></span><span><i style="background:var(--red)"></i>Con tensión<small>−10 %</small></span></div>`},
    {t: "Tu progreso, en tu móvil", p: "Racha, minutos y récords en Progreso, y puedes compartir tu semana. Todo se guarda en este dispositivo: con <b>Exportar copia</b> en Ajustes lo pasas a otro.",
     v: "", name: true}
  ]
};
{
  const m = document.createElement("div"); m.className = "modal guide18"; m.id = "guideModal"; m.hidden = true;
  m.innerHTML = `<div class="sheet g18" role="dialog" aria-modal="true" aria-labelledby="g18t">
    <div class="g18top"><span class="g18dots" id="g18dots"></span><button type="button" class="linkbtn" id="g18skip">${T18.skip}</button></div>
    <div class="g18body" id="g18body" aria-live="polite"></div>
    <div class="g18acts"><button type="button" class="btn ghost" id="g18back">${T18.back}</button><button type="button" class="btn primary big" id="g18next"></button></div></div>`;
  document.body.appendChild(m);
  let i = 0;
  const n = T18.s.length;
  const draw = () => {
    const s = T18.s[i];
    $("#g18body").innerHTML = `${s.v ? `<div class="g18vis">${s.v}</div>` : ""}<h3 id="g18t">${s.t}</h3><p>${s.p}</p>` +
      (s.name ? `<label class="g18name"><span>${T18.nameL}</span><input type="text" id="g18n" maxlength="24" autocomplete="given-name" placeholder="${T18.namePh}" value="${(PREF.name || "").replace(/"/g, "&quot;")}"></label>` : "");
    $("#g18dots").innerHTML = T18.s.map((_, k) => `<i class="${k === i ? "on" : ""}"></i>`).join("");
    $("#g18back").style.visibility = i ? "visible" : "hidden";
    $("#g18next").textContent = i === n - 1 ? T18.go : T18.next;
  };
  const finish = () => {
    const inp = $("#g18n"); if(inp && inp.value.trim()){ PREF.name = inp.value.trim().slice(0, 24); }
    PREF.guideSeen = true; savePrefs(); m.hidden = true;
    if(!$("#home").hidden) renderHome();
    const pn = $("#prefName"); if(pn && PREF.name) pn.value = PREF.name;
  };
  $("#g18next").onclick = () => { if(i < n - 1){ i++; draw(); } else finish(); };
  $("#g18back").onclick = () => { if(i){ i--; draw(); } };
  $("#g18skip").onclick = finish;
  /* deslizar entre pantallas */
  let x0 = null;
  $("#g18body").addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, {passive: true});
  $("#g18body").addEventListener("touchend", e => { if(x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if(dx < -50 && i < n - 1){ i++; draw(); } else if(dx > 50 && i){ i--; draw(); } });
  window.openGuide = () => { i = 0; draw(); m.hidden = false; };

  /* Ajustes: sección «Ayuda» antes de «Legal» */
  const legal = [...document.querySelectorAll("#settings .sect")].find(s => /^(Legal)$/i.test(s.textContent.trim()));
  if(legal){
    const sec = document.createElement("div"); sec.className = "sect"; sec.textContent = T18.sect;
    const card = document.createElement("div"); card.className = "card setcard";
    card.innerHTML = `<button type="button" class="setrow18" id="guideOpen"><span><b>${T18.open}</b><small>${T18.openSub}</small></span><span class="go">›</span></button>`;
    legal.before(sec, card);
    $("#guideOpen").onclick = openGuide;
  }
  /* la primera vez: solo a quien no ha registrado nada todavía */
  if(!PREF.guideSeen) setTimeout(() => { if(PREF.guideSeen) return; if(!Store.items.length) openGuide(); else { PREF.guideSeen = true; savePrefs(); } }, 400);
}

/* ============ v2.0 · reto de velocidad de la semana (escalera) ============ */
const T19 = window.DS_LANG === "en" ? {
  eye: "Speed challenge", rowNone: "+10 % in 7 days", short: "Challenge", over: "Finished!", dshort: d => `day ${d}/7`,
  w5: "Warm-up", w5s: "gig · 5′", w10: "Warm-up", w10s: "full · 10′", none: "Pick one exercise and raise its clean tempo 10 % in a week.", pick: "Start", day: (d) => `day ${d} of 7`,
  meta: (a, g, b, n) => `${a} → ${g} BPM · best ${b} · ${n} ${n === 1 ? "day" : "days"}`, go: "Ladder",
  doneT: (a, b, p) => `Challenge over: ${a} → ${b} BPM (${p >= 0 ? "+" : ""}${p} %)`, again: "Repeat", other: "Choose another", share: "Share",
  sheetT: "Speed challenge of the week", sug: "Suggested", sugWhy: "From your plan, with the most room between your record and the goal.",
  cur: "The exercise you're on", use: "Use", lib: "Or open any exercise and tap «Use as challenge».", useBtn: "🏁 Use as challenge", set: "This is now your challenge of the week.",
  ph1: (b) => `1 · Warm in: 1 minute at ${b} BPM (85 % of your record).`, ph2: "2 · Climb: +3 % every 4 bars. Tap «Tension» as soon as you feel it.",
  ph3: (b, r) => `3 · Your tempo today: ${b} BPM. Two 15-second bursts at ${r} BPM, then log your best clean tempo.`,
  start: "Start the ladder", tension: "Tension", burst: "15″ burst", log: "Log", stopL: "Stop", next: (s) => `next step in ${s}″`, label: "Speed challenge"
} : {
  eye: "Reto de velocidad", rowNone: "+10 % en 7 días", short: "Reto", over: "¡Terminado!", dshort: d => `día ${d}/7`,
  w5: "Calentar", w5s: "concierto · 5′", w10: "Calentar", w10s: "completo · 10′", none: "Elige un ejercicio y sube su tempo limpio un 10 % en una semana.", pick: "Start", day: (d) => `día ${d} de 7`,
  meta: (a, g, b, n) => `${a} → ${g} BPM · mejor ${b} · ${n} ${n === 1 ? "day" : "days"}`, go: "Escalera",
  doneT: (a, b, p) => `Reto terminado: ${a} → ${b} BPM (${p >= 0 ? "+" : ""}${p} %)`, again: "Repetir", other: "Elegir otro", share: "Compartir",
  sheetT: "Reto de velocidad de la semana", sug: "Propuesto", sugWhy: "De tu plan, el que tiene más margen entre tu récord y el objetivo.",
  cur: "El ejercicio en el que estás", use: "Usar", lib: "O abre cualquier ejercicio y pulsa «Usar como reto».", useBtn: "🏁 Usar como reto", set: "Ya es tu reto de la semana.",
  ph1: (b) => `1 · Entrar: 1 minuto a ${b} BPM (85 % de tu récord).`, ph2: "2 · Subir: +3 % cada 4 compases. Pulsa «Tensión» en cuanto la notes.",
  ph3: (b, r) => `3 · Tu tempo de hoy: ${b} BPM. Dos ráfagas de 15″ a ${r} BPM y registra tu mejor tempo limpio.`,
  start: "Empezar la escalera", tension: "Tensión", burst: "Ráfaga 15″", log: "Registrar", stopL: "Stop", next: (s) => `siguiente escalón en ${s}″`, label: "Reto de velocidad"
};
{
  const DAY = 864e5;
  const C = () => PREF.chal && ALL.has(PREF.chal.id) ? PREF.chal : null;
  const rec = id => bestOf(id) || 0;
  const since = (id, t0) => Store.items.filter(i => i.ex === id && i.t >= t0);
  const stats = ch => { const it = since(ch.id, ch.t0), clean = it.filter(i => i.q === 3).reduce((m, i) => Math.max(m, i.bpm), 0);
    return {best: Math.max(clean, 0), days: new Set(it.map(i => dayKey(i.t))).size, day: Math.min(7, Math.floor((Date.now() - ch.t0) / DAY) + 1), over: Date.now() - ch.t0 >= 7 * DAY}; };
  const setChal = id => { const e = exById(id), r = rec(id), base = r || e.bpm[0]; PREF.chal = {id, t0: Date.now(), base, goal: Math.round(base * 1.1), noRec: !r}; savePrefs(); };
  /* sin récord previo: la base es la primera pasada limpia del reto (y el objetivo, su +10 %) */
  const settle = ch => { if(!ch || !ch.noRec) return ch; const first = since(ch.id, ch.t0).filter(i => i.q === 3).sort((a, b) => a.t - b.t)[0];
    if(first){ ch.base = first.bpm; ch.goal = Math.round(first.bpm * 1.1); ch.noRec = false; savePrefs(); } return ch; };
  /* propuesta: del plan de hoy, el de más margen entre récord y objetivo (y que puedas tocar) */
  function suggest(){
    let pool = [];
    const ps = PS(), p = ps.tpl !== "libre" && HANDS.A.PLANS[ps.tpl];
    if(p){ const pos = planPos(p, planDay()); if(!pos.finished) pool = sessionBlocks(pos).filter(b => b.tempo !== "lento").map(b => exById(b.id)); }
    if(!pool.length) pool = (PREF.fav || []).map(id => ALL.get(id)).filter(Boolean);
    if(!pool.length) pool = ["D-2003", "S-1228", "D-2001", "S-3000"].map(id => ALL.get(id)).filter(Boolean);
    pool = pool.filter(canPractice);
    const room = e => { const r = rec(e.id) || e.bpm[0]; return (e.bpm[1] - r) / e.bpm[1]; };
    return pool.sort((a, b) => room(b) - room(a))[0] || EX[0];
  }

  /* hoja para elegir */
  const sh = document.createElement("div"); sh.className = "modal"; sh.id = "chalModal"; sh.hidden = true;
  document.body.appendChild(sh);
  const openPick = () => {
    const sg = suggest(), cu = exById(S0.cur);
    const row = (e, k, why) => `<div class="cp19"><span><small>${k}</small><b>${e.name}</b><span class="mono">${e.code} · ${HANDS[e.h].short} · ${rec(e.id) || e.bpm[0]} → ${Math.round((rec(e.id) || e.bpm[0]) * 1.1)} BPM</span>${why ? `<em>${why}</em>` : ""}</span><button type="button" class="btn primary" data-pick="${e.id}">${T19.use}</button></div>`;
    sh.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="c19t"><div class="grab" aria-hidden="true"></div>
      <div class="sheethead"><h3 id="c19t">${T19.sheetT}</h3><button type="button" class="iconbtn sheetx" id="c19x" aria-label="×">${ICO9.x}</button></div>
      <p class="c19p">${T19.none}</p>${row(sg, T19.sug, T19.sugWhy)}${cu.id !== sg.id ? row(cu, T19.cur) : ""}<p class="c19p small">${T19.lib}</p></div>`;
    sh.hidden = false;
    $("#c19x").onclick = () => sh.hidden = true;
    sh.querySelectorAll("[data-pick]").forEach(b => b.onclick = () => { const e = exById(b.dataset.pick); if(!canPractice(e)){ sh.hidden = true; openPlus(); return; } setChal(e.id); sh.hidden = true; renderHome(); });
  };
  sh.addEventListener("click", e => { if(e.target === sh) sh.hidden = true; });

  /* botón en la ficha del ejercicio */
  const ub = document.createElement("button"); ub.type = "button"; ub.className = "listen chal19btn"; ub.textContent = T19.useBtn;
  ($("#wholeBtn") || $("#listenBtn")).after(ub);
  ub.onclick = () => { const e = exById(S0.cur); if(!canPractice(e)){ openPlus(); return; } setChal(e.id); ub.textContent = "✓ " + T19.set; setTimeout(() => ub.textContent = T19.useBtn, 2500); };

  /* escalera: panel dentro de la ficha */
  const L = {on: false, phase: 0, work: 0, t: 0, until: 0, ti: 0};
  const panel = document.createElement("div"); panel.className = "chal19"; panel.hidden = true;
  $("#exName").after(panel);
  const clear = () => { clearTimeout(L.t); clearInterval(L.ti); L.t = 0; L.ti = 0; };
  const barMs = () => 16 * 60000 / M.bpm;
  function draw19(){
    const ch = C(); if(!L.on || !ch || S0.cur !== ch.id){ panel.hidden = true; return; }
    panel.hidden = false;
    const r = rec(ch.id) || ch.base, enter = Math.round(r * .85), burst = Math.round(r * 1.1);
    const left = L.until ? Math.max(0, Math.ceil((L.until - Date.now()) / 1000)) : 0;
    panel.innerHTML = `<div class="c19h"><b>🏁 ${T19.label}</b><span class="mono">${ch.base} → ${ch.goal}</span></div>` +
      (L.phase === 0 ? `<p>${T19.ph1(enter)}</p><p>${T19.ph2}</p><button type="button" class="btn primary" id="c19go">${T19.start}</button>` :
       L.phase === 1 ? `<p>${T19.ph1(enter)}</p><div class="c19bar"><i style="width:${100 - Math.round(100 * left / 60)}%"></i></div><button type="button" class="btn" id="c19stop">${T19.stopL}</button>` :
       L.phase === 2 ? `<p>${T19.ph2}</p><p class="mono c19n">${M.bpm} BPM · ${T19.next(left)}</p><button type="button" class="btn c19tension" id="c19ten">${T19.tension}</button>` :
       `<p>${T19.ph3(L.work, Math.round(L.work * 1.1))}</p><div class="c19row"><button type="button" class="btn" id="c19burst">${T19.burst}</button><button type="button" class="btn primary" id="c19log">${T19.log}</button></div>`);
    const b = id => panel.querySelector(id);
    if(b("#c19go")) b("#c19go").onclick = async () => { setBpm(enter); if(!M.playing) await start(); L.phase = 1; L.until = Date.now() + 60000; clear();
      L.ti = setInterval(draw19, 1000); L.t = setTimeout(climb, 60000); draw19(); };
    if(b("#c19stop")) b("#c19stop").onclick = () => { clear(); L.phase = 0; if(M.playing) stop(false); draw19(); };
    if(b("#c19ten")) b("#c19ten").onclick = () => { clear(); L.work = Math.max(30, Math.round(M.bpm / 1.03 / 1.03)); setBpm(L.work); L.phase = 3; L.until = 0; draw19(); };
    if(b("#c19burst")) b("#c19burst").onclick = async () => { clear(); setBpm(Math.round(L.work * 1.1)); if(!M.playing) await start(); L.t = setTimeout(() => { setBpm(L.work); draw19(); }, 15000); };
    if(b("#c19log")) b("#c19log").onclick = () => { clear(); $("#logBtn").click(); };
  }
  function climb(){
    L.phase = 2; clearInterval(L.ti); L.ti = setInterval(draw19, 1000);
    const step = () => { if(!M.playing){ clear(); return; } setBpm(Math.round(M.bpm * 1.03)); L.until = Date.now() + barMs(); L.t = setTimeout(step, barMs()); draw19(); };
    L.until = Date.now() + barMs(); L.t = setTimeout(step, barMs()); draw19();
  }
  window.startChallenge = () => { const ch = C(); if(!ch) return openPick(); if(!canPractice(exById(ch.id))){ openPlus(); return; }
    if(M.playing) stop(false); clear(); Session.list = []; Session.plan = false; Session.note = ""; renderQueue();
    L.on = true; L.phase = 0; show("practice"); select(ch.id); window.scrollTo(0, 0); draw19(); };
  const _sel = select; select = function(id, item){ _sel(id, item); const ch = C(); if(!ch || id !== ch.id){ if(L.on){ clear(); L.on = false; } } draw19(); };
  const _sh = show; show = function(v){ _sh(v); if(v !== "practice" && L.on){ clear(); L.on = false; draw19(); } };

  /* Inicio: tercer botón en la fila del calentamiento (sin añadir filas) */
  const openResult = ch => {
    const s = stats(ch), fin = Math.max(s.best, 0) || ch.base, pc = Math.round(100 * (fin - ch.base) / ch.base);
    sh.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="c19r"><div class="grab" aria-hidden="true"></div>
      <div class="sheethead"><h3 id="c19r">${T19.sheetT}</h3><button type="button" class="iconbtn sheetx" id="c19x" aria-label="×">${ICO9.x}</button></div>
      <p class="c19big">${T19.doneT(ch.base, fin, pc)}</p><p class="c19p">${exById(ch.id).code} · ${exById(ch.id).name}</p>
      <div class="c19row">${s.best > ch.base ? `<button type="button" class="btn" id="r19share">${T19.share}</button>` : ""}<button type="button" class="btn" id="r19other">${T19.other}</button><button type="button" class="btn primary" id="r19again">${T19.again}</button></div></div>`;
    sh.hidden = false;
    $("#c19x").onclick = () => sh.hidden = true;
    $("#r19again").onclick = () => { setChal(ch.id); sh.hidden = true; renderHome(); };
    $("#r19other").onclick = openPick;
    if($("#r19share")) $("#r19share").onclick = () => { sh.hidden = true; openShare("record", ch.id); };
  };
  const _rh = renderHome; renderHome = function(){
    _rh();
    const c = $("#continue"), ch = settle(C()), row = c.querySelector(".warm17 .wopts17"); if(!row) return;
    c.querySelector(".warm17").classList.add("x19");
    const [b5, b10] = row.querySelectorAll("[data-warm]");
    if(b5) b5.innerHTML = `<b>${T19.w5}</b><span>${T19.w5s}</span>`;
    if(b10) b10.innerHTML = `<b>${T19.w10}</b><span>${T19.w10s}</span>`;
    const b = document.createElement("button"); b.type = "button"; b.className = "chalbtn19";
    let sub = T19.rowNone;
    if(ch){ const s = stats(ch); sub = s.over ? T19.over : `${s.best || "—"}→${ch.goal} · ${s.day}/7`; if(!s.over) b.classList.add("on"); }
    b.innerHTML = `<b>🏁 ${T19.short}</b><span>${sub}</span>`;
    row.append(b);
    b.onclick = () => { if(!ch) return openPick(); stats(ch).over ? openResult(ch) : startChallenge(); };
  };
  /* el registro del reto vuelve a pintar el panel (el nuevo récord cuenta) */
  const _rq = renderQueue; renderQueue = function(){ _rq(); if(L.on && L.phase === 3) draw19(); };
}

/* ============ v2.1 · al terminar el día del plan: pantalla de «día hecho» y paso al siguiente ============ */
const T20 = window.DS_LANG === "en" ? {
  done: d => `Day ${d} done`, stats: (n, m) => `${n} exercises · ${m} min`, next: (w, d, n, m) => `Next: week ${w} · day ${d} · ${n} exercises · ${m} min`,
  nextS: (w, d, m) => `Next: week ${w} · day ${d} · Snack · ${m} min`, cont: "Continue with the next day", stop: "That's it for today", planDone: n => `${n} plan completed!`, planDoneP: "You've finished every week. Choose the next level from Home.",
  home: "Go to Home"
} : {
  done: d => `Día ${d} hecho`, stats: (n, m) => `${n} exercises · ${m} min`, next: (w, d, n, m) => `Siguiente: semana ${w} · day ${d} · ${n} exercises · ${m} min`,
  nextS: (w, d, m) => `Siguiente: semana ${w} · day ${d} · Snack · ${m} min`, cont: "Seguir con el día siguiente", stop: "Terminar por hoy", planDone: n => `¡Plan ${n} completado!`, planDoneP: "Has terminado todas las semanas. Elige el siguiente nivel en Inicio.",
  home: "Ir a Inicio"
};
{
  const m = document.createElement("div"); m.className = "modal"; m.id = "dayDone"; m.hidden = true; document.body.appendChild(m);
  const close = () => { m.hidden = true; };
  m.addEventListener("click", e => { if(e.target === m) close(); });
  const _pa = planAdvance; planAdvance = function(){
    const wasPlan = Session.plan, list = Session.list.slice(), doneN = Session.done.size;
    const ps = PS(), p = HANDS.A.PLANS[ps.tpl], before = p ? planPos(p, planDay()) : null;
    const r = _pa();
    if(!wasPlan || !p || !before) return r;
    /* la sesión acabada se cierra para que la pantalla no se quede en «20 de 20» */
    if(M.playing) stop(false);
    Session.list = []; Session.plan = false; Session.note = ""; renderQueue();
    const mins = Math.round(list.reduce((a, b) => a + b.min, 0));
    const pos = planPos(p, planDay());
    let html;
    if(pos.finished){
      html = `<div class="dd20i">🎉</div><h3 id="dd20t">${T20.planDone(p.n)}</h3><p>${T20.planDoneP}</p><div class="dd20a"><button type="button" class="btn primary big" id="dd20home">${T20.home}</button></div>`;
    } else {
      const bl = sessionBlocks(pos), tot = bl.reduce((a, b) => a + b.min, 0);
      html = `<div class="dd20i">✓</div><h3 id="dd20t">${T20.done(before.dw)}</h3><p class="mono">${T20.stats(doneN || list.length, mins)}</p>
        <p class="dd20n">${(PREF.sessLen === 10 || PREF.sessLen === 20) ? T20.nextS(pos.week, pos.dw, PREF.sessLen) : T20.next(pos.week, pos.dw, bl.length, tot)}</p>
        <div class="dd20a"><button type="button" class="btn primary big" id="dd20go">${T20.cont}</button><button type="button" class="btn ghost" id="dd20home">${T20.stop}</button></div>`;
    }
    m.innerHTML = `<div class="sheet dd20" role="dialog" aria-modal="true" aria-labelledby="dd20t"><div class="grab" aria-hidden="true"></div>${html}</div>`;
    m.hidden = false;
    if($("#dd20go")) $("#dd20go").onclick = () => { close(); startPlanSession(); };
    $("#dd20home").onclick = () => { close(); show("home"); window.scrollTo(0, 0); };
    return r;
  };
}

/* ============ v2.2 · plan personalizado ============ */
const T21 = window.DS_LANG === "en" ? {
  name: "Custom", btn: "Custom · you choose", create: "Create your custom plan", edit: "Edit your custom plan", next: "Next", back: "Back", make: "Create plan", skip: "Close",
  q: ["How many days a week?", "How long is each session?", "For how many weeks?", "Your level?", "What do you want to work on?"],
  daysO: n => `${n} days`, minO: n => `${n} min`, weeksO: n => `${n} weeks`,
  lv: ["Starting out or coming back: slow tempos and basic mechanics.", "You play comfortably in one position.", "String crossing and medium speed.", "Speed and precision all over the neck.", "Jazz vocabulary: enclosures and voicings."],
  any: "If you don't pick anything, everything gets shared out.", gD: "Picking hand · Dextra", gS: "Fretting hand · Sinistra", gB: "Both hands",
  f: {alt: "Alternate", swp: "Sweep and economy", hyb: "Hybrid", rit: "Strumming and rhythm", leg: "Legato", ind: "Independence", pos: "Stretches and shifts", bnd: "Bends and vibrato", aco: "Chords and muting", map: "Scales and arpeggios", enc: "Enclosures", voi: "Voicings"},
  who: (d, m, w, l) => `${d} days a week · ${m} min · ${w} weeks · level ${l}.`, goal: f => `Works on: ${f}.`, all: "everything",
  ph: ["Base", "Development", "Integration"], phF: ls => `Levels ${ls}.`, sum: "Your plan", done: "Plan created. You'll find it in Home."
} : {
  name: "Personalizado", btn: "Personalizado · tú eliges", create: "Crear tu plan personalizado", edit: "Editar tu plan personalizado", next: "Siguiente", back: "Atrás", make: "Crear plan", skip: "Cerrar",
  q: ["¿Cuántos días a la semana?", "¿Cuánto tiempo por sesión?", "¿Durante cuántas semanas?", "¿Tu nivel?", "¿Qué quieres trabajar?"],
  daysO: n => `${n} días`, minO: n => `${n} min`, weeksO: n => `${n} semanas`,
  lv: ["Empiezas o vuelves: tempos lentos y mecanismos básicos.", "Tocas con soltura en una posición.", "Cruces de cuerda y velocidad media.", "Velocidad y precisión en todo el mástil.", "Vocabulario de jazz: enclosures y voicings."],
  any: "Si no eliges nada, se reparte todo.", gD: "Mano derecha · Dextra", gS: "Mano izquierda · Sinistra", gB: "Las dos manos",
  f: {alt: "Alternate", swp: "Sweep y economy", hyb: "Híbrido", rit: "Rasgado y rítmica", leg: "Legato", ind: "Independencia", pos: "Extensiones y cambios", bnd: "Bends y vibrato", aco: "Acordes y apagado", map: "Escalas y arpegios", enc: "Enclosures", voi: "Voicings"},
  who: (d, m, w, l) => `${d} días a la semana · ${m} min · ${w} semanas · nivel ${l}.`, goal: f => `Trabaja: ${f}.`, all: "todo",
  ph: ["Base", "Desarrollo", "Integración"], phF: ls => `Niveles ${ls}.`, sum: "Tu plan", done: "Plan creado. Lo tienes en Inicio."
};
{
  const FOCUS = {D: {alt: ["D:alt"], swp: ["D:swp"], hyb: ["D:hyb"], rit: ["D:ras", "D:rit"]},
                 S: {leg: ["S:leg"], ind: ["S:ind"], pos: ["S:pos"], bnd: ["S:bnd"], aco: ["S:aco", "S:apa"]},
                 B: {map: ["D:map"], enc: ["D:enc"], voi: ["D:voi"]}};
  const ROMANS = ["I", "II", "III", "IV", "V"];
  const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const hash = s => { let h = 2166136261; for(const c of s){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  let BY = null;
  const byBranch = () => { if(BY) return BY; BY = {}; for(const e of ALL.values()){ const k = e.h + ":" + e.b; (BY[k] = BY[k] || []).push(e); } return BY; };
  /* ejercicios de una lista de ramas en los niveles pedidos; si no hay, los del nivel más cercano */
  function pool(keys, lvls){
    const all = keys.flatMap(k => byBranch()[k] || []);
    let p = all.filter(e => lvls.includes(e.lvl));
    if(!p.length && all.length){ const near = all.map(e => e.lvl).sort((a, b) => Math.min(...lvls.map(l => Math.abs(a - l))) - Math.min(...lvls.map(l => Math.abs(b - l))))[0]; p = all.filter(e => e.lvl === near); }
    return p;
  }
  function build21(spec){
    const {days, min, weeks, lvl} = spec;
    let focus = spec.focus && spec.focus.length ? spec.focus : ["alt", "rit", "leg", "ind", "map"];
    const side = k => FOCUS.D[k] ? "D" : FOCUS.S[k] ? "S" : "B";
    const Dk = focus.filter(k => side(k) === "D"), Sk = focus.filter(k => side(k) === "S"), Bk = focus.filter(k => side(k) === "B");
    const bm = min <= 20 ? 2 : min <= 30 ? 3 : min <= 45 ? 4 : 5;
    const nB = Math.max(3, Math.floor(min / bm));
    const cut = [Math.max(1, Math.round(weeks / 3)), Math.max(2, Math.round(weeks * 2 / 3))];
    const phW = [[1, cut[0]], [cut[0] + 1, cut[1]], [cut[1] + 1, weeks]].filter(w => w[0] <= w[1]);
    const lvSets = [[Math.max(1, lvl - 1), lvl], [lvl], [lvl, Math.min(5, lvl + 1)]];
    const phases = phW.map((w, pi) => {
      const lv = lvSets[pi] || [lvl], s = {};
      ["A", "B", "C"].forEach((tk, ti) => {
        const R = rng(hash(JSON.stringify(spec) + pi + tk));
        const pick = (keys, l = lv) => { const p = pool(keys, l); return p.length ? p[Math.floor(R() * p.length)] : null; };
        const out = [], used = new Set();
        const push = (e, t) => { if(e && !used.has(e.id) && out.length < nB){ used.add(e.id); out.push([e.id, bm, t]); return true; } return false; };
        /* entrada lenta */
        const wk = (Dk[0] && FOCUS.D[Dk[(ti) % Dk.length]]) || (Sk[0] && FOCUS.S[Sk[ti % Sk.length]]) || FOCUS.B[Bk[0]];
        push(pick(wk, [Math.max(1, lvl - 1)]), "lento");
        let i = ti, guard = 0;
        while(out.length < nB - (Bk.length ? 1 : 0) && guard++ < 60){
          const dk = Dk.length ? Dk[i % Dk.length] : null, sk = Sk.length ? Sk[i % Sk.length] : null, bk = Bk.length ? Bk[i % Bk.length] : null;
          if(dk) push(pick(FOCUS.D[dk]), "trabajo");
          if(sk) push(pick(FOCUS.S[sk]), "trabajo");
          if(bk && (i % 2 === ti % 2 || (!dk && !sk))){
            const d = pick(FOCUS.B[bk]); if(d && push(d, "trabajo")){ const sc = ALL.get("S-" + d.num); if(sc) push(sc, "trabajo"); }
          }
          i++;
        }
        /* final con las dos manos si se trabaja algo de «las dos manos» */
        if(Bk.length){ const a = pick(Bk.map(k => "A:" + k), lv) || pick(["A:map"], [3, 4]); if(a){ used.delete(a.id); if(out.length >= nB) out.pop(); push(a, "trabajo"); } }
        /* ajustar minutos al total pedido */
        let tot = out.reduce((a, b) => a + b[1], 0), k = 1;
        while(tot < min && out.length){ out[k % out.length][1]++; tot++; k++; }
        while(tot > min && out.some(b => b[1] > 2)){ const j = out.findIndex(b => b[1] === Math.max(...out.map(x => x[1]))); out[j][1]--; tot--; }
        if(pi === 2 && ti === 2 && out.length > 2) out[out.length - 2][2] = "rafaga";
        s[tk] = out;
      });
      const ls = [...new Set(lv)].map(l => ROMANS[l - 1]).join(" · ");
      return {n: T21.ph[pi], w, focus: T21.phF(ls), s};
    });
    const names = (spec.focus && spec.focus.length ? spec.focus : []).map(k => T21.f[k]).join(", ") || T21.all;
    return {n: T21.name, weeks, days, min, deload: weeks >= 8 ? [4, 8].filter(x => x < weeks) : [], who: T21.who(days, min, weeks, ROMANS[lvl - 1]), goal: T21.goal(names), phases, custom: true, sig: JSON.stringify(spec)};
  }
  function ensureCustom(){
    const A = PlanState.A; if(!A || !HANDS.A.PLANS) return;
    const spec = A.custom;
    if(!spec){ if(HANDS.A.PLANS.cus){ delete HANDS.A.PLANS.cus; if(PS().tpl === "cus"){ PS().tpl = "libre"; savePlan(); } } return; }
    if(HANDS.A.PLANS.cus && HANDS.A.PLANS.cus.sig === JSON.stringify(spec)) return;
    HANDS.A.PLANS.cus = build21(spec);
  }
  window.ensureCustomPlan = ensureCustom;
  const _sh = setHand; setHand = function(h, f){ const r = _sh(h, f); ensureCustom(); return r; };

  /* asistente */
  const m = document.createElement("div"); m.className = "modal guide18"; m.id = "cusModal"; m.hidden = true; document.body.appendChild(m);
  const OPT = [[2, 3, 4, 5, 6], [10, 15, 20, 30, 45, 60], [4, 6, 8, 12], [1, 2, 3, 4, 5]];
  let st = 0, ans = {};
  const fmt = [T21.daysO, T21.minO, T21.weeksO];
  function draw21(){
    const N = 5, key = ["days", "min", "weeks", "lvl", "focus"][st];
    let body = `<h3 id="c21t">${T21.q[st]}</h3>`;
    if(st < 3) body += `<div class="c21opts">${OPT[st].map(v => `<button type="button" data-v="${v}" aria-pressed="${ans[key] === v}">${fmt[st](v)}</button>`).join("")}</div>`;
    else if(st === 3) body += `<div class="c21lv">${OPT[3].map(v => `<button type="button" data-v="${v}" aria-pressed="${ans.lvl === v}"><b>${ROMANS[v - 1]}</b><span>${T21.lv[v - 1]}</span></button>`).join("")}</div>`;
    else {
      const grp = (t, ks) => `<div class="c21g"><span>${t}</span><div class="c21opts">${ks.map(k => `<button type="button" data-f="${k}" aria-pressed="${(ans.focus || []).includes(k)}">${T21.f[k]}</button>`).join("")}</div></div>`;
      body += grp(T21.gD, Object.keys(FOCUS.D)) + grp(T21.gS, Object.keys(FOCUS.S)) + grp(T21.gB, Object.keys(FOCUS.B)) + `<p class="c21any">${T21.any}</p>`;
    }
    m.innerHTML = `<div class="sheet g18 c21" role="dialog" aria-modal="true" aria-labelledby="c21t">
      <div class="g18top"><span class="g18dots">${Array.from({length: N}, (_, k) => `<i class="${k === st ? "on" : ""}"></i>`).join("")}</span><button type="button" class="linkbtn" id="c21x">${T21.skip}</button></div>
      <div class="g18body c21body">${body}</div>
      <div class="g18acts"><button type="button" class="btn ghost" id="c21b" style="visibility:${st ? "visible" : "hidden"}">${T21.back}</button><button type="button" class="btn primary big" id="c21n">${st === N - 1 ? T21.make : T21.next}</button></div></div>`;
    m.querySelectorAll("[data-v]").forEach(b => b.onclick = () => { ans[key] = +b.dataset.v; draw21(); });
    m.querySelectorAll("[data-f]").forEach(b => b.onclick = () => { const f = new Set(ans.focus || []); f.has(b.dataset.f) ? f.delete(b.dataset.f) : f.add(b.dataset.f); ans.focus = [...f]; draw21(); });
    $("#c21n").disabled = st < 4 && ans[key] === undefined;
    $("#c21x").onclick = () => m.hidden = true;
    $("#c21b").onclick = () => { if(st){ st--; draw21(); } };
    $("#c21n").onclick = () => {
      if(st < N - 1){ st++; draw21(); return; }
      if(typeof isPlus === "function" && !isPlus()){ m.hidden = true; openPlus(); return; }
      const A = PlanState.A; A.custom = {days: ans.days, min: ans.min, weeks: ans.weeks, lvl: ans.lvl, focus: ans.focus || []};
      A.days = A.days || {}; A.days.cus = 0; if(A.sessBy) delete A.sessBy.cus;
      ensureCustom(); PS().tpl = "cus"; savePlan();
      if(Session.plan){ Session.list = []; Session.plan = false; Session.note = ""; renderQueue(); }
      m.hidden = true; show("home"); renderHome(); window.scrollTo(0, 0);
    };
  }
  window.openCustomPlan = () => { const c = PlanState.A && PlanState.A.custom; ans = c ? JSON.parse(JSON.stringify(c)) : {}; st = 0; draw21(); m.hidden = false; };

  /* entradas: Inicio (niveles) y pantalla Plan */
  const _rh = renderHome; renderHome = function(){
    ensureCustom(); _rh();
    const lv = $("#continue .lv16"); if(lv && !lv.querySelector(".cus21")){
      if(lv.querySelector('[data-tpl16="cus"]')) lv.querySelector('[data-tpl16="cus"]').remove();
      const b = document.createElement("button"); b.type = "button"; b.className = "cus21";
      b.innerHTML = `<b>✎ ${T21.btn}</b><span>${PlanState.A && PlanState.A.custom ? HANDS.A.PLANS.cus.who : T21.create}</span>`;
      b.onclick = () => { const c = PlanState.A && PlanState.A.custom; if(c && HANDS.A.PLANS.cus){ if(typeof isPlus === "function" && !isPlus()){ openPlus(); return; } PS().tpl = "cus"; savePlan(); renderHome(); } else openCustomPlan(); };
      lv.append(b);
    }
  };
  const _rp = renderPlan; renderPlan = function(){
    ensureCustom(); _rp();
    const t = $("#tpls"); if(!t || t.querySelector(".cus21p")) return;
    const c = PlanState.A && PlanState.A.custom;
    const d = document.createElement("div"); d.className = "cus21p";
    d.innerHTML = `<button type="button" class="btn${c ? "" : " primary"}">✎ ${c ? T21.edit : T21.create}</button>`;
    d.querySelector("button").onclick = openCustomPlan;
    t.prepend(d);
  };
  const _sps = startPlanSession; startPlanSession = function(){ ensureCustom(); return _sps(); };
}

/* Nota: dentro de bloques { } no se declara «function draw» ni otros nombres globales: en JavaScript no estricto la declaración sale del bloque y sustituye a la global (así se rompió la barra de la tablatura en v2.0–v2.4). */
/* ============ v2.3 · respiro al repetir: un tiempo de silencio al final de la vuelta ============
   En algunos ejercicios la última nota queda lejos de la primera (de la 1.ª cuerda a la 6.ª, o diez trastes más abajo)
   y al repetir en bucle no da tiempo a volver. Se activa solo cuando el salto de la vuelta es mayor que cualquier
   salto que pide el propio ejercicio; en cualquier ejercicio se puede encender o apagar a mano. */
const T22 = window.DS_LANG === "en" ? {
  btn: "Breath before repeating", on: "1 beat", title: "Adds one beat of silence at the end of the loop so you have time to get back to the first note",
  lab: "breath"
} : {
  btn: "Respiro al repetir", on: "1 tiempo", title: "Añade un tiempo de silencio al final de la vuelta para que dé tiempo a volver a la primera nota",
  lab: "resp."
};
{
  const snd = st => !!(st && !st.rest && !st.hold && !st.pulse && st.notes && st.notes.some(n => n.t !== "x"));
  const strs = st => st.notes.map(n => n.s), frets = st => st.notes.filter(n => n.f > 0).map(n => n.f);
  const jS = (a, c) => Math.max(...strs(a).map(x => Math.max(...strs(c).map(y => Math.abs(x - y)))));
  const jF = (a, c) => { const p = frets(a), q = frets(c); return p.length && q.length ? Math.abs(Math.min(...p) - Math.min(...q)) : 0; };
  /* ¿lo necesita? salto de la vuelta (última → primera nota) frente al mayor salto dentro del ejercicio,
     y solo si entre una y otra hay menos de un tiempo */
  const need = ex => {
    if(ex._br22 !== undefined) return ex._br22;
    let r = false;
    const st = ex.h === "D" ? ex.parsed : ex.steps;
    if(st && ex.info){
      const idx = []; st.forEach((x, i) => { if(snd(x)) idx.push(i); });
      if(idx.length > 1){
        let mS = 0, mF = 0;
        for(let k = 1; k < idx.length; k++){ mS = Math.max(mS, jS(st[idx[k - 1]], st[idx[k]])); mF = Math.max(mF, jF(st[idx[k - 1]], st[idx[k]])); }
        const iL = idx[idx.length - 1], iF = idx[0];
        let gap = 0; for(let i = iL; i < st.length; i++) gap += 1 / ex.info[i].sub; for(let i = 0; i < iF; i++) gap += 1 / ex.info[i].sub;
        const wS = jS(st[iL], st[iF]), wF = jF(st[iL], st[iF]);
        r = gap < 1 && ((wS >= 3 && wS > mS + 1) || (wF >= 5 && wF > mF + 2));
      }
    }
    return ex._br22 = r;
  };
  window.breathNeed = need;
  window.breathOn = ex => { const o = PREF.breath && PREF.breath[ex.id]; return o === undefined ? need(ex) : !!o; };

  /* tablatura: una columna más tras la doble barra con el silencio de negra */
  const NS = "http://www.w3.org/2000/svg";
  const mk = (tag, at) => { const e = document.createElementNS(NS, tag); for(const k in at) e.setAttribute(k, at[k]); return e; };
  function addCol(ex){
    if(!breathOn(ex)) return;
    const svg = $("#tab > svg"); if(!svg) return;
    const cols = [...svg.querySelectorAll("rect.col")], n = cols.length; if(!n) return;
    const L = +cols[0].getAttribute("x"), W = +cols[0].getAttribute("width");
    const w0 = +svg.getAttribute("width"), H = +svg.getAttribute("height"), w1 = w0 + W;
    svg.setAttribute("width", w1); svg.setAttribute("viewBox", `0 0 ${w1} ${H}`);
    const hz = [...svg.querySelectorAll("line")].filter(l => l.getAttribute("y1") === l.getAttribute("y2"));
    hz.forEach(l => l.setAttribute("x2", +l.getAttribute("x2") + W));
    const ys = [...new Set(hz.map(l => +l.getAttribute("y1")))].sort((a, b) => a - b);
    const x0 = L + n * W, cx = x0 + W / 2 - 2, mid = (ys[2] + ys[3]) / 2;
    const col = mk("rect", {class: "col br22c", "data-i": n, x: x0, y: cols[0].getAttribute("y"), width: W, height: cols[0].getAttribute("height"), rx: 4, fill: "transparent"});
    svg.insertBefore(col, cols[n - 1].nextSibling);
    svg.append(
      mk("rect", {x: cx - 7, y: mid - 17, width: 14, height: 34, fill: "var(--raise)"}),
      mk("path", {d: `M${cx - 3} ${mid - 14}L${cx + 4} ${mid - 6}L${cx - 2} ${mid + 1}L${cx + 4} ${mid + 8}C${cx - 2} ${mid + 5} ${cx - 5} ${mid + 10} ${cx + 1} ${mid + 15}`,
        fill: "none", stroke: "var(--muted)", "stroke-width": 2.2, "stroke-linecap": "round", "stroke-linejoin": "round"}),
      mk("line", {x1: x0 + W - 2, x2: x0 + W - 2, y1: ys[0], y2: ys[5], stroke: "var(--line2)", "stroke-width": .8, "stroke-dasharray": "3 3"})
    );
    const t1 = mk("text", {x: cx, y: ys[0] - 14, "text-anchor": "middle", "font-size": 10, fill: "var(--faint)", "font-family": "var(--f-mono)", "font-style": "italic"}); t1.textContent = T22.lab;
    const t2 = mk("text", {x: cx, y: H - 8, "text-anchor": "middle", "font-size": 10, fill: "var(--faint)", "font-family": "var(--f-mono)"}); t2.textContent = "—";
    svg.append(t1, t2);
    tabCols = [...document.querySelectorAll("#tab rect.col")];
  }
  /* por dentro de renderTab, para que la tablatura partida (v1.1) y «Ver entero» ya la incluyan */
  { const f = renderTabD; renderTabD = function(ex){ f(ex); addCol(ex); }; }
  { const f = renderTabS; renderTabS = function(ex){ f(ex); addCol(ex); }; }
  { const f = renderTabA; renderTabA = function(ex){ f(ex); addCol(ex); }; }

  /* metrónomo: tras la última nota, un tiempo con clic normal; la vuelta siempre arranca en el «1» */
  const ladder = (ex, bc) => {
    if($("#oLadder").checked && bc > 0 && bc % 4 === 0){
      const bar = bc / 4, every = Math.max(1, +$("#lBars").value || 4);
      if(bar % every === 0 && M.bpm < ex.bpm[1]){ M.bpm = Math.min(ex.bpm[1], M.bpm + Math.max(1, +$("#lInc").value || 2)); M.pendingBpm = M.bpm; }
    }
  };
  const PB13 = new WeakMap();
  scheduler = function(){
    const ex = exById(S0.cur), n = ex.steps.length, br = breathOn(ex);
    while(M.next < M.ctx.currentTime + 0.12){
      let dur, idx = -1, beatNo = null;
      if(M.g < M.countIn){
        const k = M.g, isBeat = k % ex.sub === 0; if(isBeat) beatNo = (k / ex.sub) % 4;
        if(isBeat) click(M.next, beatNo === 0 ? "bar" : "beat");
        dur = 60 / M.bpm / ex.sub;
      } else if(M.br22 > 0){
        idx = n; ladder(ex, M.beatCount++); click(M.next, "beat");
        dur = 60 / M.bpm; M.br22--;
      } else {
        idx = M.p; const inf = ex.info[idx];
        if(inf.k === 0){
          const bc = M.beatCount++; ladder(ex, bc);
          /* v2.13: el acento cae al empezar el patrón. Si dura 1, 2, 4 u 8 tiempos se mantiene el compás de 4; si dura 3, 5, 6… solo se acentúa su primer tiempo */
          let pb = PB13.get(ex); if(pb === undefined){ pb = ex.info.filter(x => x.k === 0).length; PB13.set(ex, pb); }
          const cont = !br && pb > 0 && (4 % pb === 0 || pb % 4 === 0);
          const lb = cont ? bc : M.lb22++; beatNo = lb % 4; click(M.next, (cont ? beatNo === 0 : lb === 0) ? "bar" : "beat");
        } else if($("#oSub").checked) click(M.next, "sub");
        dur = 60 / M.bpm / inf.sub;
        M.p = (M.p + 1) % n;
        if(M.p === 0){ M.lb22 = 0; if(br) M.br22 = 1; }
      }
      M.queue.push({t: M.next, i: idx, beat: beatNo});
      M.next += dur; M.g++;
    }
  };
  { const _s = start; start = async function(){ M.br22 = 0; M.lb22 = 0; return _s(); }; }

  /* botón en la ficha */
  const bb = document.createElement("button"); bb.type = "button"; bb.className = "listen br22"; bb.id = "breathBtn"; bb.title = T22.title;
  $("#listenBtn").parentNode.insertBefore(bb, $("#listenBtn").parentNode.querySelector(".lnote"));
  const sync = () => {
    const ex = exById(S0.cur); if(!ex) return;
    const on = breathOn(ex);
    bb.setAttribute("aria-pressed", on);
    bb.innerHTML = `<span class="br22i" aria-hidden="true">${on ? "✓" : "+"}</span>${T22.btn}${on ? ` <small class="mono">${T22.on}</small>` : ""}`;
  };
  bb.onclick = () => {
    const ex = exById(S0.cur), v = !breathOn(ex);
    PREF.breath = PREF.breath || {};
    if(v === need(ex)) delete PREF.breath[ex.id]; else PREF.breath[ex.id] = v;
    savePrefs(); renderTab(ex); sync();
  };
  const _rt = renderTab; renderTab = function(ex){ _rt(ex); sync(); };
  sync();
}

/* ===== English data layer: exercise names, tips, categories, plans ===== */
(function(){
const SEG = {"#": "#", "# compases": "# bars", "# contra corcheas": "# against eighths", "# contra fusas": "# against thirty-seconds", "# contra seisillos": "# against sextuplets", "# contra semicorcheas": "# against sixteenths", "# contra tresillos": "# against triplets", "# cuerdas #-#": "# strings #-#", "# cuerdas #-#-#": "# strings #-#-#", "# cuerdas #→#": "# strings #→#", "# cuerdas descendente primero": "# strings, descending first", "# cuerdas ida y vuelta": "# strings up and back", "# cuerdas sobre semicorcheas (# en #)": "# strings over sixteenths (# in #)", "# nota por cuerda": "# note per string", "# notas por cuerda": "# notes per string", "# nps": "# nps", "# nps #-# + salto + # notas en la #": "# nps #-# + skip + # notes on string #", "# nps #-#-# + arpegio #-#-#": "# nps #-#-# + arpeggio #-#-#", "# nps en #-# + salto + # nps en #-#": "# nps on #-# + skip + # nps on #-#", "# nps en #-# + salto + arpegio #-#-#": "# nps on #-# + skip + arpeggio #-#-#", "# nps en #-#-# + salto + # nps en #-#": "# nps on #-#-# + skip + # nps on #-#", "#&": "#&", "#a": "#a", "#e": "#e", "#+# en #–#": "#+# on #–#", "#+# seisillos": "#+# sextuplets", "#+# tresillos": "#+# triplets", "#-#-#": "#-#-#", "#·#": "#·#", "#·#·#": "#·#·#", "#·#·#·#": "#·#·#·#", "#·#·#·#·#·#·#·#": "#·#·#·#·#·#·#·#", "#–#": "#–#", "#→#": "#→#", "#→#→#": "#→#→#", "#→# y #-#-#-#": "#→# and #-#-#-#", "A ↔ D": "A ↔ D", "A ↔ E": "A ↔ E", "A# con cortes": "A# with stops", "Abanico de rangos": "Expanding ranges", "Acento #/#": "Accent #/#", "Acento de # en #": "#-over-# accents", "Acento en “#”": "Accent on “#”", "Acento en “&”": "Accent on “&”", "Acento en “a”": "Accent on “a”", "Acento en “e”": "Accent on “e”", "Acorde de Am arpegiado": "Arpeggiated Am chord", "Acorde de C arpegiado": "Arpeggiated C chord", "Acorde de D arpegiado": "Arpeggiated D chord", "Acorde de F arpegiado": "Arpeggiated F chord", "Acorde de G arpegiado": "Arpeggiated G chord", "Am ↔ Dm": "Am ↔ Dm", "Am ↔ F": "Am ↔ F", "Araña #-# / #-#": "Spider #-# / #-#", "Araña #-# / #-# cruzada": "Crossed spider #-# / #-#", "Araña inversa #-# / #-#": "Reverse spider #-# / #-#", "Arpegio #–#–#–#": "Arpeggio #–#–#–#", "Arpegio ida y vuelta #–#": "Arpeggio up and back #–#", "Arranque y parada": "Start and stop", "Backbeat apagado en # y #": "Muted backbeat on # and #", "Barrido híbrido #→#": "Hybrid sweep #→#", "Bend al unísono": "Unison bend", "Bend de # tono con dedo #": "Whole-step bend with finger {1}", "Bend de # tono con dedo # hacia abajo": "Whole-step bend with finger {1}, pulled down", "Bend de # tonos con dedo #": "#-whole-step bend with finger #", "Bend de #½ tonos con dedo #": "#½-step bend with finger #", "Bend de ½ tono con dedo #": "Half-step bend with finger #", "Bend de ½ tono con dedo # hacia abajo": "Half-step bend with finger #, pulled down", "Bend y release en corcheas": "Bend and release in eighths", "Bend y release en tresillos": "Bend and release in triplets", "Bm ↔ D": "Bm ↔ D", "Bm ↔ G": "Bm ↔ G", "Boogie": "Boogie", "Boom-chick": "Boom-chick", "Boom-chick con V": "Boom-chick with V", "Boom-chick con bajo caminante": "Boom-chick with walking bass", "Bossa": "Bossa", "C ↔ Am": "C ↔ Am", "C ↔ F": "C ↔ F", "C ↔ G": "C ↔ G", "Cejilla de Bb": "Bb barre", "Cejilla de Bb sostenida": "Sustained Bb barre", "Cejilla de Bm": "Bm barre", "Cejilla de Bm sostenida": "Sustained Bm barre", "Cejilla de F": "F barre", "Cejilla de F sostenida": "Sustained F barre", "Chug acentuado": "Accented chug", "Cmaj#)": "Cmaj#)", "Corcheas continuas": "Continuous eighths", "Corcheas en rejilla de semicorcheas": "Eighths on a sixteenth grid", "Corcheas ⊓ + semicorcheas alternas": "⊓ eighths + alternate sixteenths", "Cromático con desplazamiento": "Chromatic with shift", "Cromático en una cuerda": "Chromatic on one string", "Crosspicking # sobre #": "Crosspicking # over #", "Crosspicking #-#-#": "Crosspicking #-#-#", "Cuerda #": "String #", "D ↔ A": "D ↔ A", "D ↔ Em": "D ↔ Em", "D# con cortes": "D# with stops", "Dedo # fijo": "Anchored finger #", "Descendente primero #-#-#": "Descending first #-#-#", "Dm ↔ G": "Dm ↔ G", "Dm# ↔ G#": "Dm# ↔ G#", "Down-picking #-#-#": "Downpicking #-#-#", "Down-picking en corcheas": "Downpicked eighths", "Down-picking en semicorcheas": "Downpicked sixteenths", "Down-picking en tresillos": "Downpicked triplets", "E ↔ Am": "E ↔ Am", "Economy # nps ascendente": "Economy # nps ascending", "Economy # nps ascendente #→#": "Economy # nps ascending #→#", "Economy # nps descendente": "Economy # nps descending", "Economy # nps descendente #→#": "Economy # nps descending #→#", "Economy # nps ida y vuelta # cuerdas": "Economy # nps up and back, # strings", "Economy # nps ida y vuelta #-#-#": "Economy # nps up and back #-#-#", "Economy ida y vuelta #–#": "Economy up and back #–#", "Em ↔ C": "Em ↔ C", "Escala # nps": "Scale # nps", "Escala mayor de La en una cuerda": "A major scale on one string", "Escala mayor de Mi en una cuerda": "E major scale on one string", "Extensión de # trastes (#·#·#·_·#)": "#-fret stretch (#·#·#·_·#)", "Extensión de # trastes (#·_·#·#·_·#)": "#-fret stretch (#·_·#·#·_·#)", "Extensión de # trastes (#·_·#·_·#·_·#)": "#-fret stretch (#·_·#·_·#·_·#)", "F ↔ Bb": "F ↔ Bb", "F ↔ G": "F ↔ G", "Frase en # y a": "Phrase on # and a", "Frase en & y a": "Phrase on & and a", "Frase en e y &": "Phrase on e and &", "Frase en e-&-a": "Phrase on e-&-a", "Frase en solo e y a (V aisladas)": "Phrase on e and a only (isolated V’s)", "Funk #": "Funk #", "Funk de nota única": "Single-note funk", "Funk de octavas": "Octave funk", "Funk swing #": "Funk swing #", "Fusas con acento cada #": "Thirty-seconds accented every #", "Fusas con acento en # y &": "Thirty-seconds accented on # and &", "Fusas continuas": "Continuous thirty-seconds", "G ↔ D": "G ↔ D", "G ↔ Em": "G ↔ Em", "G#": "G#", "G# ↔ Cmaj#": "G# ↔ Cmaj#", "Galope": "Gallop", "Galope en down-picking": "Downpicked gallop", "Galope invertido": "Reverse gallop", "Galope invertido en down-picking": "Downpicked reverse gallop", "Grave #–#–#–#": "Low #–#–#–#", "Graves ⊓ / agudas V": "Low ⊓ / high V", "Grupos de # ascendentes": "Ascending groups of #", "Grupos de # descendentes": "Descending groups of #", "Inicio en púa arriba": "Starting on an upstroke", "Inside #–#": "Inside #–#", "Legato #-#-#-#": "Legato #-#-#-#", "Legato #-#-#-# en seisillos de cuerda": "Legato #-#-#-# in string sextuplets", "Línea con notas fantasma": "Line with ghost notes", "Maj#": "Maj#", "Mayor": "Major", "Menor armónica": "Harmonic minor", "Menor melódica": "Melodic minor", "Negras con movimiento": "Quarter notes with motion", "Octavas en cuerdas # y #": "Octaves on strings # and #", "Ostinato apagado #": "Muted ostinato #", "Outside #–#": "Outside #–#", "Pedal #–#–#–#": "Pedal #–#–#–#", "Pentatónica": "Pentatonic", "Permutación #-#-#-#": "Permutation #-#-#-#", "Permutación #-#-#-#-#-#": "Permutation #-#-#-#-#-#", "Pinza doble sincopada": "Syncopated double pinch", "Pinza y bajo": "Pinch and bass", "Polimetría #/#": "Polymeter #/#", "Pre-bend y release": "Pre-bend and release", "Pulgar ⊓V": "Thumb ⊓V", "Pull-off a cuerda al aire": "Pull-off to an open string", "Púa #": "Pick #", "Púa # + a #": "Pick # + a #", "Púa # + m #": "Pick # + m #", "Púa + m + a + c": "Pick + m + a + c", "Púa ⊓ en #, V en # + m a": "Pick ⊓ on #, V on # + m a", "Púa ⊓V + m a": "Pick ⊓V + m a", "Quintillo #-#-#-#-#": "Quintuplet #-#-#-#-#", "Rangos cruzados": "Crossed ranges", "Rasgado en quintillos": "Quintuplet strumming", "Rasgado en seisillos": "Sextuplet strumming", "Rasgado en septillos": "Septuplet strumming", "Rasgueo a-m-i en tresillos": "a-m-i rasgueado in triplets", "Rasgueo e-a-m-i continuo": "Continuous e-a-m-i rasgueado", "Rastrillo #-#-# → #": "Rake #-#-# → #", "Rastrillo #→#": "Rake #→#", "Rastrillo ascendente V #→#": "Ascending V rake #→#", "Reggae": "Reggae", "Roll ascendente #-#-#": "Ascending roll #-#-#", "Roll circular #-#-#-#": "Circular roll #-#-#-#", "Roll de # sobre semicorcheas": "#-note roll over sixteenths", "Roll descendente #-#-#": "Descending roll #-#-#", "Roll en seisillos": "Sextuplet roll", "Roll hacia delante #-#-#": "Forward roll #-#-#", "Roll ida y vuelta": "Forward-backward roll", "Roll inverso #-#-#": "Backward roll #-#-#", "Ráfaga cruzada #-#-#-#-#-#": "Crossing burst #-#-#-#-#-#", "Ráfaga de #": "Burst of #", "Ráfaga de # tiempos": "#-beat burst", "Salto #–#": "Skip #–#", "Salto #–# / #–#": "Skip #–# / #–#", "Salto de # trastes": "#-fret jump", "Seisillo #-#-# púa + # dedos": "Sextuplet #-#-# pick + # fingers", "Seisillo #–#–#–#–#–#": "Sextuplet #–#–#–#–#–#", "Semicorcheas continuas": "Continuous sixteenths", "Septillo #→#→#": "Septuplet #→#→#", "Shuffle": "Shuffle", "Shuffle acentuado en # y #": "Shuffle accented on # and #", "Shuffle con acentos desplazados": "Shuffle with displaced accents", "Shuffle de nota única": "Single-note shuffle", "Shuffle doble": "Double shuffle", "Ska": "Ska", "Slide de # tono con dedo #": "Whole-step slide with finger {1}", "Slide de # tonos con dedo #": "#-whole-step slide with finger #", "Snap con m (chicken picking)": "Snap with m (chicken picking)", "Snaps desplazados": "Displaced snaps", "Staccato en negras": "Staccato quarter notes", "Síncopa compleja #": "Complex syncopation #", "Síncopa ⊓": "Syncopation ⊓", "Síncopa ⊓·⊓V ·V⊓V": "Syncopation ⊓·⊓V ·V⊓V", "Travis": "Travis", "Travis con pinza": "Travis with pinch", "Travis en semicorcheas": "Travis in sixteenths", "Travis sincopado": "Syncopated Travis", "Tremolo en cuerda #": "Tremolo on string #", "Tremolo en fusas": "Thirty-second tremolo", "Tresillo #–#–#": "Triplet #–#–#", "Tresillo cubano #-#-#": "Cuban tresillo #-#-#", "Tresillos continuos (#/#)": "Continuous triplets (#/#)", "Trino #-#": "Trill #-#", "Tríada disminuida": "Diminished triad", "Tríada mayor": "Major triad", "Tríada menor": "Minor triad", "V en cada contratiempo": "V on every offbeat", "V en el tiempo": "V on the beat", "Vibrato rítmico": "Rhythmic vibrato", "Vibrato sobre bend de # tono": "Vibrato on a whole-step bend", "a #": "a #", "acorde de La con cejilla en #": "A chord barred at fret #", "alternate": "alternate", "arpegio #-#-# + # nps #-#": "arpeggio #-#-# + # nps #-#", "arpegio #-#-# + # nps #-#-#": "arpeggio #-#-# + # nps #-#-#", "arpegio #-#-# + salto + # nps en #-#": "arpeggio #-#-# + skip + # nps on #-#", "arpegio de # cuerdas + # notas en la #": "#-string arpeggio + # notes on string #", "bajada y subida": "down and up", "bajo alternado": "alternating bass", "batida #-#-#-#-#": "batida #-#-#-#-#", "batida invertida": "inverted batida", "cada # tiempos": "every # beats", "cada tiempo": "every beat", "corcheas": "eighths", "cuerda #": "string #", "cuerdas # y #": "strings # and #", "cuerdas #–#": "strings #–#", "cuerdas #→#": "strings #→#", "dedo #": "finger #", "descendente": "descending", "doble giro arriba": "double turn up", "doble giro arriba y abajo": "double turn up and down", "doble skank": "double skank", "e-a-m-i + i arriba": "e-a-m-i + i up", "e-a-m-i + i⊓V en septillos": "e-a-m-i + i⊓V in septuplets", "e-a-m-i en seisillos (# sobre #)": "e-a-m-i in sextuplets (# over #)", "economy": "economy", "forma #": "shape #", "fusas": "thirty-seconds", "grupos de #": "groups of #", "grupos de # descendentes": "descending groups of #", "ii–V–I en Do (Dm#": "ii–V–I in C (Dm#", "inside": "inside", "las # cajas": "all # boxes", "legato": "legato", "m #": "m #", "m#": "m#", "m#♭#": "m#♭#", "patrón #": "pattern #", "pentatónica #-#-# + arpegio #-#-#": "pentatonic #-#-# + arpeggio #-#-#", "posición #": "position #", "presionar y soltar": "press and release", "pulgar continuo": "steady thumb", "quintillos": "quintuplets", "rasgado": "strummed", "seisillos": "sextuplets", "semicorcheas": "sixteenths", "semicorcheas (polirritmo)": "sixteenths (polyrhythm)", "septillos": "septuplets", "skank en # y #": "skank on # and #", "solo bajada": "descending only", "staccato": "staccato", "subida y bajada": "up and down", "terceras": "thirds", "terceras descendentes": "descending thirds", "todas las cuerdas suenan": "all strings ring", "trastes #→#": "frets #→#", "tresillos": "triplets", "tresillos (polirritmo)": "triplets (polyrhythm)", "· V en el tiempo": "· V on the beat", "Índice ⊓V en seisillos": "Index ⊓V in sextuplets", "Índice ⊓V en semicorcheas": "Index ⊓V in sixteenths", "⊓": "⊓", "⊓ en el tiempo, V en la tercera": "⊓ on the beat, V on the third", "⊓ ·": "⊓ ·", "⊓ ⊓V V⊓V": "⊓ ⊓V V⊓V", "· V ⊓": "· V ⊓", "negras": "quarter notes", "modulación #·#·#·#": "modulation #·#·#·#", "modulación #·#·#·#·#·#": "modulation #·#·#·#·#·#", "modulación #·#·#·#·#·#·#·#": "modulation #·#·#·#·#·#·#·#", "acordes #–#": "chords #–#", "nota única": "single note", "octavas": "octaves", "dedos": "fingers", "semicorcheas swing": "swung sixteenths", "Raíz: Do": "Root: C", "Raíz: La": "Root: A", "Raíz: Mi": "Root: E", "#·#·#·#·#·# notas por cuerda": "#·#·#·#·#·# notes per string"}, TIPS = {"# notas por cuerda ida y vuelta: ambos cruces son outside (⊓ en la grave, V en la aguda).": "# notes per string up and back: both crossings are outside (⊓ on the low string, V on the high one).", "#+#+# en semicorcheas: golpes en ⊓, V, ⊓.": "#+#+# in sixteenths: hits on ⊓, V, ⊓.", "#+#+# en una sola cuerda: la nota suena en los acentos, el resto apagado.": "#+#+# on a single string: the note rings on the accents, the rest is muted.", "Abre la mano desde la base de los dedos, no tirando del meñique.": "Open the hand from the base of the fingers, not by pulling with the pinky.", "Acento cada # golpes con movimiento continuo.": "Accent every # strokes with continuous motion.", "Acento cada # notas sobre corcheas: el ciclo dura # tiempos.": "Accent every # notes over eighth notes: the cycle lasts # beats.", "Acento cada # notas sobre fusas: el ciclo dura # tiempos.": "Accent every # notes over thirty-second notes: the cycle lasts # beats.", "Acento cada # notas sobre seisillos: el ciclo dura # tiempos.": "Accent every # notes over sextuplets: the cycle lasts # beats.", "Acento cada # notas sobre semicorcheas: el ciclo dura # tiempos.": "Accent every # notes over sixteenth notes: the cycle lasts # beats.", "Acento cada # notas sobre tresillos: el ciclo dura # tiempos.": "Accent every # notes over triplets: the cycle lasts # beats.", "Acento claro sin subir el volumen de la púa.": "A clear accent without raising the volume of the pick.", "Acento con más velocidad de mano, no con más recorrido.": "Accent with more hand speed, not a bigger motion.", "Acento en el V antes del # y en el ⊓ del #.": "Accent the V before # and the ⊓ on #.", "Acento en golpe V: el reto es dar peso al V sin rigidizar.": "Accent on the V stroke: the challenge is giving the V weight without stiffening.", "Acento en ⊓: diferencia clara de dinámica, sin cambiar el tempo de la mano.": "Accent on ⊓: a clear dynamic difference without changing the hand’s tempo.", "Acentos cada # notas sobre tresillos: ciclo de # tiempos.": "Accents every # notes over triplets: a #-beat cycle.", "Acentúa el tiempo, sea cual sea la dirección.": "Accent the beat, whatever the direction.", "Acentúa el tiempo.": "Accent the beat.", "Agrupación #+#+# sobre ocho semicorcheas: el acento natural del roll se desplaza contra el pulso.": "#+#+# grouping over eight sixteenths: the roll’s natural accent shifts against the pulse.", "Agrupación de # sobre semicorcheas (#+#+#+#+# para cerrar compás).": "Grouping of # over sixteenths (#+#+#+#+# to close the bar).", "Agrupación impar rasgada: el tiempo cae en ⊓ y en V de forma alterna.": "Odd strummed grouping: the beat falls on ⊓ and on V alternately.", "Agrupación impar: el primer tiempo cae en ⊓ y el siguiente en V.": "Odd grouping: the first beat falls on ⊓ and the next on V.", "Alternancia pura en tresillos: el tiempo cae en ⊓ y en V alternativamente.": "Pure alternation in triplets: the beat falls on ⊓ and V alternately.", "Alternate en swing: ⊓ en el tiempo, V en el tercer tresillo.": "Swung alternate picking: ⊓ on the beat, V on the third triplet.", "Alternate estricto en la derecha y legato suave en la izquierda: cada dedo cae justo cuando la púa ataca.": "Strict alternate picking in the right hand and smooth legato in the left: each finger lands exactly as the pick strikes.", "Alternate estricto incluso en los silencios.": "Strict alternate picking, even through the rests.", "Alternate estricto: identifica los cruces inside.": "Strict alternate picking: spot the inside crossings.", "Ambos acentos caen en ⊓.": "Both accents fall on ⊓.", "Amplitud corta: abarca solo las cuerdas necesarias a medida que sube el tempo.": "Short range: cover only the strings you need as the tempo goes up.", "Amplitud mínima en cuatro cuerdas: el gesto se reduce, no se acelera el brazo.": "Minimal range across four strings: the gesture gets smaller, the arm doesn’t speed up.", "Apunta: el ⊓ solo cubre #-# y el V solo #-#.": "Aim: the ⊓ only covers #-# and the V only #-#.", "Arpegio en alternate estricto: casi todos los cruces son de una nota, máxima exigencia de escape.": "Arpeggio in strict alternate picking: almost every crossing is a single note, the toughest test of string escape.", "Arpegio en cinco trastes: una nota por cuerda casi siempre, así que el hammer-on from nowhere es la técnica principal.": "Arpeggio within five frets: almost always one note per string, so hammer-on from nowhere is the main technique.", "Backbeat con peso en ⊓: el acento no debe acortar el V siguiente.": "Backbeat with weight on ⊓: the accent must not shorten the next V.", "Bajando de cuerda: la mano no se desplaza, solo los dedos.": "Moving down a string: the hand doesn’t shift, only the fingers.", "Bajo alternado a tiempo y rasgueo corto en las agudas.": "Alternating bass in time and a short strum on the high strings.", "Bajo en cada tiempo, melodía a contratiempo.": "Bass on every beat, melody on the offbeats.", "Bajo que recorre #-#-#-# sin perder el golpe agudo.": "A bass line through #-#-#-# without losing the high hit.", "Bajo siempre ⊓ en los tiempos, dedos en los contratiempos.": "Bass always ⊓ on the beats, fingers on the offbeats.", "Barrido V en cada cambio de cuerda.": "V sweep on every string change.", "Barrido completo.": "Full sweep.", "Barrido ⊓ en tres cuerdas, dedos arriba y barrido V de vuelta.": "⊓ sweep across three strings, fingers on top and a V sweep back.", "Base de la economía de púa en cruces de dos notas.": "The basis of economy picking on two-note crossings.", "Bend con el índice tirando hacia el suelo: sin apoyo de otros dedos, toda la fuerza viene de la muñeca.": "Bend with the index pulling toward the floor: with no help from other fingers, all the force comes from the wrist.", "Busca el dedo guía (el que se queda o se mueve menos) y lleva los demás a la vez, como un bloque.": "Find the guide finger (the one that stays or moves least) and move the others together with it, as a block.", "Busca simetría: mismo recorrido y misma dinámica en ⊓ y V.": "Aim for symmetry: same range and same dynamics on ⊓ and V.", "Cada acorde dura lo justo: suelta la presión inmediatamente después.": "Each chord lasts just long enough: release the pressure right after.", "Cada cuerda nueva empieza con hammer-on from nowhere: es el punto donde se cae el volumen.": "Each new string starts with a hammer-on from nowhere: that’s where the volume drops.", "Cada dedo cambia de cuerda en cada nota.": "Each finger changes string on every note.", "Cada dedo se abre desde el puño cerrado, uno tras otro, de meñique a índice.": "Each finger opens out of a closed fist, one after another, from pinky to index.", "Cada golpe de púa invierte su dirección para que el movimiento siga siendo continuo.": "Each pick stroke reverses direction so the motion stays continuous.", "Cada grupo empieza un tiempo y una cuerda más abajo.": "Each group starts one beat and one string lower.", "Cada nota del arpegio tiene que sonar limpia.": "Every note of the arpeggio has to ring clean.", "Cada nota pisada termina en pull-off a la cuerda al aire.": "Each fretted note ends in a pull-off to the open string.", "Cada tiempo cambia de subdivisión sin cambiar el pulso.": "Each beat changes subdivision without changing the pulse.", "Cada tiempo empieza en un extremo: el pulso coincide con el giro.": "Each beat starts at one end: the pulse lines up with the turnaround.", "Cada ~ es un ciclo completo de vibrato (subir y volver), clavado a la subdivisión.": "Each ~ is a full vibrato cycle (up and back), locked to the subdivision.", "Ciclo continuo en una cuerda: los grupos no deben acentuar la primera nota.": "Continuous cycle on one string: the groups must not accent their first note.", "Ciclo de # dedos sobre # por tiempo: el meñique cae en un lugar distinto cada tiempo.": "A cycle of # fingers over # per beat: the pinky lands in a different place every beat.", "Ciclo de # sobre rejilla de #: el inicio del roll cae en un lugar distinto del tiempo cada vez.": "A cycle of # over a grid of #: the start of the roll falls on a different part of the beat each time.", "Ciclo de tres cuerdas en semicorcheas alternadas: el dibujo y el pulso no coinciden hasta el tercer tiempo.": "Three-string cycle in alternate sixteenths: the shape and the pulse don’t line up until the third beat.", "Cinco ataques iguales por tiempo.": "Five even attacks per beat.", "Cinco golpes por tiempo: el V del índice cierra el ciclo y el siguiente meñique cae en el tiempo.": "Five strokes per beat: the index’s V closes the cycle and the next pinky lands on the beat.", "Cinco por cuerda en quintillos: cada cambio de cuerda coincide con el tiempo y se hace en barrido ⊓.": "Five per string in quintuplets: every string change lines up with the beat and is done with a ⊓ sweep.", "Compara qué dirección te limpia antes.": "Compare which direction gets clean first.", "Comprueba que el barrido no adelanta la nota.": "Check that the sweep doesn’t rush the note.", "Comprueba que la púa entra a tiempo tras el medio.": "Check that the pick comes in on time after the middle finger.", "Con el dedo # la muñeca hace el movimiento; el pulgar puede pivotar.": "With finger # the wrist does the motion; the thumb can pivot.", "Con salto de la púa a la #: misma idea polirrítmica.": "With the pick skipping to string #: same polyrhythmic idea.", "Corchea + dos semicorcheas.": "Eighth + two sixteenths.", "Cruce en cada nota con saltos de cuerda: la púa nunca repite cuerda.": "A crossing on every note with string skips: the pick never repeats a string.", "Cruce en cada nota entre cuerdas vecinas.": "A crossing on every note between adjacent strings.", "Cuatro amplitudes distintas por tiempo.": "Four different ranges per beat.", "Cuatro cuerdas consecutivas, un plano limpio.": "Four consecutive strings, one clean plane.", "Cuatro dedos hacia abajo y tres golpes de índice en septillos.": "Four fingers downward and three index strokes in septuplets.", "Cuatro por cuerda: cada cruce coincide con el tiempo; inside al subir, outside al bajar.": "Four per string: every crossing lines up with the beat; inside going up, outside coming down.", "Cuatro voces, cuatro ataques iguales.": "Four voices, four even attacks.", "Cuenta el pulso con el pie y deja que la púa reparta.": "Count the pulse with your foot and let the pick share it out.", "Cuenta el pulso, no los acentos.": "Count the pulse, not the accents.", "Cuerda aguda: ataque mínimo, la púa apenas atraviesa la cuerda.": "High string: minimal attack, the pick barely goes through the string.", "Cuerda grave: más masa, misma amplitud.": "Low string: more mass, same range of motion.", "Célula de # semicorcheas contra compás de #/#: el acento vuelve al tiempo # tras # tiempos.": "A #-sixteenth cell against a bar of #/#: the accent returns to beat # after # beats.", "Debe sonar como un contrabajo.": "It should sound like a double bass.", "Deben sonar como un solo ataque, sin flam.": "They should sound like a single attack, no flam.", "Dedos # y # empujan junto al #; la fuerza sale del giro de muñeca.": "Fingers # and # push together with #; the force comes from the wrist’s rotation.", "Dedos arqueados sobre las yemas: ninguna cuerda al aire ni vecina debe quedar apagada.": "Fingers arched on their tips: no open or neighboring string should get muted.", "Deja apoyado cada dedo hasta que vuelva a necesitarse: ninguna nota anterior debe dejar de sonar antes de tiempo.": "Leave each finger down until it’s needed again: no earlier note should stop ringing too soon.", "Dibujo en décimas.": "A pattern in tenths.", "Diez notas en dos tiempos.": "Ten notes in two beats.", "Digitación #-# · #-#-# · #-#-#: el cambio lo hace siempre el dedo #.": "Fingering #-# · #-#-# · #-#-#: finger # always makes the shift.", "Doce notas por encima de tu tempo sostenible y dos tiempos de descanso real.": "Twelve notes above your sustainable tempo and two beats of real rest.", "Dos cambios de posición por octava (↗).": "Two position shifts per octave (↗).", "Dos cuerdas exactas, sin rozar la #.": "Exactly two strings, without brushing string #.", "Dos golpes de púa y dos dedos: el V debe volver a tiempo para que el m no se adelante.": "Two pick strokes and two fingers: the V has to come back on time so the m doesn’t rush.", "Dos notas extra en la cuerda aguda con ⊓V antes del barrido de vuelta.": "Two extra notes on the high string with ⊓V before the sweep back.", "Dos semicorcheas + corchea.": "Two sixteenths + eighth.", "Dos semicorcheas ⊓ ⊓: el retorno más rápido está al principio.": "Two sixteenths ⊓ ⊓: the fastest return is at the start.", "Dos ⊓ en barrido corto y dos dedos.": "Two ⊓ in a short sweep and two fingers.", "Economy en la derecha: en cada barrido, el dedo de la izquierda tiene que estar ya en su traste antes de que llegue la púa.": "Economy in the right hand: on every sweep, the left-hand finger has to be on its fret before the pick gets there.", "Economy: barrido en el cambio de cuerda cuando la dirección coincide.": "Economy: sweep on the string change when the direction matches.", "El V cierra el tiempo y prepara el bajo siguiente.": "The V closes the beat and sets up the next bass note.", "El V en la cuerda # tras ⊓ en la # es un cruce outside.": "The V on string # after ⊓ on string # is an outside crossing.", "El V fantasma tras la corchea mantiene la alternancia.": "The ghost V after the eighth note keeps the alternation going.", "El V no se adelanta.": "The V doesn’t rush.", "El acento cae en el tiempo; el rastrillo es anticipación, no retraso.": "The accent falls on the beat; the rake is an anticipation, not a delay.", "El acento recorre ⊓ y V y todas las posiciones del tiempo.": "The accent moves through ⊓ and V and every position in the beat.", "El acento recorre ⊓ y V.": "The accent moves through ⊓ and V.", "El anular trabaja desde el nudillo.": "The ring finger works from the knuckle.", "El apagado se hace con el canto de la mano derecha o soltando presión izquierda: golpe seco, sin altura.": "The mute comes from the edge of the right hand or by releasing left-hand pressure: a dry hit, no pitch.", "El bajo es el metrónomo: que no varíe nunca.": "The bass is the metronome: it must never waver.", "El barrido más pequeño.": "The smallest sweep.", "El bend llega a la nota en el tiempo y el release cae en su subdivisión exacta.": "The bend reaches the note on the beat and the release lands on its exact subdivision.", "El cambio de posición se hace sin perder el tiempo.": "Shift position without losing time.", "El cambio empieza durante el último tiempo del acorde anterior.": "The change starts during the last beat of the previous chord.", "El chasquido cambia de lugar: acento en la e y luego en el &.": "The snap moves around: accent on the e and then on the &.", "El ciclo de # se desplaza contra el pulso de #.": "The cycle of # shifts against the pulse of #.", "El ciclo dura # tiempos.": "The cycle lasts # beats.", "El corte (×) se hace aflojando la presión sin despegar los dedos: la cuerda deja de sonar al instante.": "The cut (×) is made by easing the pressure without lifting the fingers: the string stops ringing instantly.", "El dedo # avanza un traste en cada grupo.": "Finger # moves up one fret in each group.", "El dedo # no se levanta en todo el ejercicio.": "Finger # never lifts during the whole exercise.", "El ejercicio de referencia para escalas #nps: alterna cruces inside y outside en cada cuerda.": "The reference exercise for #nps scales: it alternates inside and outside crossings on every string.", "El giro no debe frenar el barrido.": "The turnaround mustn’t slow the sweep down.", "El golpe V salta a cuerdas que el ⊓ no tocó: control fino de entrada y salida.": "The V stroke reaches strings the ⊓ didn’t touch: fine control of entry and exit.", "El m engancha y suelta la cuerda con chasquido.": "The m hooks and releases the string with a snap.", "El m tira hacia la palma, no hacia arriba: sin rebote de cuerda.": "The m pulls toward the palm, not upward: no string rebound.", "El patrón Travis al doble: el bajo pasa a caer en cada corchea.": "The Travis pattern at double time: the bass now falls on every eighth note.", "El peso del brazo hace la cejilla, no el pulgar apretando.": "The weight of the arm makes the barre, not a squeezing thumb.", "El pre-bend tiene que estar afinado antes de oírse.": "The pre-bend has to be in tune before it’s heard.", "El pull-off engancha la cuerda hacia el suelo para que suene igual que el hammer-on.": "The pull-off hooks the string toward the floor so it sounds as loud as the hammer-on.", "El rasgueo cubre tres cuerdas; solo suenan dos.": "The strum covers three strings; only two ring.", "El roll recorre todas las cuerdas.": "The roll goes across every string.", "El salto ocurre tras V: anticipa el desplazamiento durante el golpe, no después.": "The skip happens after V: anticipate the move during the stroke, not after it.", "El silencio final es el retorno.": "The final rest is the return.", "El silencio final sirve para volver a la nota aguda sin sonar.": "The final rest is for getting back to the high note without sounding.", "El silencio mide la duración de la pinza.": "The rest measures the length of the pinch.", "El swing nace de la mano: baja en el tiempo, recorre el segundo tresillo sin sonar y sube en el tercero.": "Swing comes from the hand: down on the beat, through the second triplet without sounding, and up on the third.", "El tiempo de silencio sirve para volver a la #.": "The silent beat is for getting back to string #.", "El ⊓ vacío mantiene el tiempo.": "The empty ⊓ keeps the time.", "Empieza cada tiempo en V.": "Start every beat on V.", "Empieza con barrido V.": "Start with a V sweep.", "Empieza con el barrido V largo.": "Start with the long V sweep.", "Empieza en el anular.": "Start on the ring finger.", "Empieza en la nota más aguda con ⊓ y baja: los cruces que eran inside pasan a ser outside y viceversa, y en economy los barridos de bajada son en V.": "Start on the highest note with ⊓ and go down: crossings that were inside become outside and vice versa, and in economy the descending sweeps are V.", "Empieza más lento que en cada mano por separado; el objetivo es que púa y dedo suenen como un solo gesto.": "Start slower than with each hand on its own; the goal is for pick and finger to sound like a single gesture.", "En arpegios, economy equivale a barrido en las cuerdas con una nota.": "In arpeggios, economy means sweeping across the strings that have one note.", "En tresillos el acento alterna dirección cada tiempo (⊓ en el #, V en el #).": "In triplets the accent switches direction every beat (⊓ on #, V on #).", "Entrena a aplicar presión solo cuando hace falta.": "Train applying pressure only when it’s needed.", "Entrena arrancar y parar en el pulso.": "Train starting and stopping on the pulse.", "Entrena el V como golpe principal.": "Train the V as the main stroke.", "Entrena la presión justa y el soltar.": "Train just enough pressure, and letting go.", "Es el cruce más exigente: evita el enganche saliendo del plano de las cuerdas.": "It’s the most demanding crossing: avoid getting caught by escaping out of the plane of the strings.", "Es el ejercicio clave para independizar acento y dirección.": "This is the key exercise for making accent independent from direction.", "Es la referencia para medir tu legato: graba y comprueba que las # notas suenan con el mismo volumen.": "It’s the benchmark for your legato: record yourself and check that all # notes sound at the same volume.", "Es la secuencia más exigente para la púa.": "It’s the most demanding sequence for the pick.", "Escala y arpegio encadenados en La menor, #.ª posición.": "Scale and arpeggio linked in A minor, position #.", "Escala y arpegio encadenados: cambia de mecanismo sin cambiar el pulso.": "Scale and arpeggio linked: change mechanism without changing the pulse.", "Escucha la diferencia de timbre entre nota y ×.": "Listen to the difference in tone between a note and ×.", "Escucha que el bajo no se desplaza hacia los dedos.": "Listen to make sure the bass doesn’t drift toward the fingers.", "Escucha que las tres notas suenan equidistantes, no en rasgueo.": "Listen to make sure the three notes are evenly spaced, not strummed.", "Espejo de «# cuerdas #→# · doble giro arriba»: el mismo barrido empezando por las cuerdas agudas.": "Mirror of “# strings #→# · double turn up”: the same sweep starting from the high strings.", "Espejo de «Economy # nps ascendente»: el mismo barrido empezando por las cuerdas agudas.": "Mirror of “Economy # nps ascending”: the same sweep starting from the high strings.", "Espejo de «Rastrillo #-#-# → #»: el mismo barrido empezando por las cuerdas agudas.": "Mirror of “Rake #-#-# → #”: the same sweep starting from the high strings.", "Espejo de «Rastrillo #→#»: el mismo barrido empezando por las cuerdas agudas.": "Mirror of “Rake #→#”: the same sweep starting from the high strings.", "Evita que las notas se mezclen levantando cada dedo al cambiar de cuerda.": "Keep the notes from blurring by lifting each finger as you change strings.", "Frase con salto de cuerda en medio: el brazo traslada sin que la muñeca pierda el gesto.": "A phrase with a string skip in the middle: the arm moves across without the wrist losing its gesture.", "Frase en La menor, #.ª posición, con salto de cuerda: el dedo que llega a la cuerda aguda cae sin arrastrar a los demás.": "A phrase in A minor, position #, with a string skip: the finger that reaches the high string lands without dragging the others.", "Fusas en ráfaga: si la mano se bloquea, baja el tempo hasta que el reposo sea real.": "Thirty-second bursts: if your hand locks up, lower the tempo until the rest is real.", "Fusas sostenidas: amplitud mínima, tensión mínima.": "Sustained thirty-seconds: minimal motion, minimal tension.", "Giro alternado en ambos extremos.": "Alternate turnaround at both ends.", "Golpe V corto y seco en el &.": "Short, dry V stroke on the &.", "Golpe corto en tres cuerdas agudas, cortado al instante.": "Short hit on the three high strings, cut off instantly.", "Graba y escucha si el V se hunde.": "Record yourself and listen for whether the V sinks.", "Grupo impar con salto: cada tiempo invierte la dirección del salto.": "Odd group with a skip: every beat reverses the direction of the skip.", "Grupo impar en tresillos: el mismo dibujo cambia de dirección en cada tiempo y alterna cruces inside/outside.": "Odd group in triplets: the same shape changes direction on every beat and alternates inside/outside crossings.", "Grupo impar: cada vuelta invierte la dirección de púa, así que el mismo cruce se toca una vez inside y otra outside.": "Odd group: each repetition reverses the pick direction, so the same crossing is played once inside and once outside.", "Grupos de cuatro solo descendentes: cada grupo empieza una nota más abajo y en el tiempo.": "Descending-only groups of four: each group starts one note lower and on the beat.", "Grupos de dos cuerdas que avanzan: cruce inside dentro del grupo, outside entre grupos.": "Moving two-string groups: inside crossing within the group, outside between groups.", "Grupos de tres solo descendentes desde la nota más aguda.": "Descending-only groups of three from the highest note.", "Ideal para arpegios de cuerdas consecutivas a velocidad.": "Ideal for fast arpeggios on adjacent strings.", "Identifica qué cruces son inside y trabájalos aislados si se ensucian.": "Work out which crossings are inside and practice them on their own if they get messy.", "Igualdad de volumen entre púa y carne/uña: ajusta el ataque de los dedos, no el de la púa.": "Even volume between pick and flesh/nail: adjust the fingers’ attack, not the pick’s.", "Incluye meñique (c).": "Includes the pinky (c).", "Inside picking: la púa ataca desde dentro del par.": "Inside picking: the pick attacks from inside the pair.", "Inverso con saltos: el anular marca el inicio del grupo.": "Reverse with skips: the ring finger marks the start of the group.", "La afinación manda sobre la velocidad.": "Pitch comes before speed.", "La altura sube siempre por encima de la nota, nunca por debajo.": "The pitch always goes above the note, never below it.", "La cuerda aguda y la grave se repiten en el giro.": "The high and low strings repeat at the turnaround.", "La diferencia entre nota y × la hace solo la izquierda.": "Only the left hand makes the difference between a note and ×.", "La dirección del primer golpe de cada tiempo cambia.": "The direction of the first stroke of each beat changes.", "La frase no empieza en el tiempo.": "The phrase doesn’t start on the beat.", "La mano cruza el silencio sin parar.": "The hand moves through the rest without stopping.", "La mano derecha memoriza dónde cambia de cuerda.": "The right hand memorizes where it changes strings.", "La mano entera viaja durante la última nota del grupo y el dedo de llegada cae justo en el tiempo.": "The whole hand travels during the last note of the group and the arriving finger lands right on the beat.", "La mano mantiene ⊓V continuo pero desigual.": "The hand keeps a continuous but uneven ⊓V.", "La mano no deja de moverse.": "The hand never stops moving.", "La mano no se detiene en el silencio: el V vacío mantiene el ciclo.": "The hand doesn’t stop on the rest: the empty V keeps the cycle going.", "La mano reajusta la velocidad en el tiempo exacto: el primer golpe de cada grupo cae con el click.": "The hand resets its speed at exactly the right moment: the first stroke of each group lands with the click.", "La mano se desplaza entera; los dedos mantienen la forma de un dedo por traste.": "The whole hand shifts; the fingers keep their one-finger-per-fret shape.", "La mano sigue en movimiento continuo y los golpes sin sonar mantienen la dirección.": "The hand keeps moving continuously and the silent strokes keep their direction.", "La menor natural en #.ª posición; las cuerdas # y # piden extensión #-#-#.": "A natural minor in position #; strings # and # call for a #-#-# stretch.", "La misma batida #-#-#-#-# empezando en el segundo compás: acordes en #, #, #, # y #.": "The same #-#-#-#-# batida starting in the second bar: chords on #, #, #, # and #.", "La nota de destino tiene que sonar afinada y a tiempo.": "The target note has to sound in tune and on time.", "La nota fija sirve de referencia: el bend tiene que dejar de batir cuando llega al unísono.": "The fixed note is your reference: the bend has to stop beating when it reaches the unison.", "La presión baja un poco durante el deslizamiento y vuelve al llegar.": "Pressure eases a little during the slide and comes back when you arrive.", "La púa apunta: bajo y acorde son golpes distintos.": "The pick aims: bass and chord are different strokes.", "La púa sube en la # para volver a la #.": "The pick goes up on string # to get back to string #.", "La yema del dedo # apaga la cuerda intermedia (×).": "The pad of finger # mutes the string in between (×).", "Las cinco cajas pentatónicas comparten el mismo mapa de cuerdas (# por cuerda): para la mano derecha son un solo ejercicio.": "The five pentatonic boxes share the same string map (# per string): for the right hand they are a single exercise.", "Las dos manos juntas sobre el mismo mapa: la púa de D-# y la digitación de S-#.": "Both hands on the same map: the picking of D-# and the fingering of S-#.", "Las no acentuadas, casi ghost.": "Unaccented notes almost ghosted.", "Las no acentuadas, ligeras y parejas.": "Unaccented notes light and even.", "Las notas que se repiten entre acordes no se levantan.": "Notes shared between chords stay down.", "Las × se tocan con el dedo apoyado sin presionar: sonido percutido sin altura.": "The × notes are played with the finger resting, without pressing: a percussive sound with no pitch.", "Llega al traste sin pasarte.": "Reach the fret without overshooting.", "Los cruces que eran outside pasan a ser inside y viceversa.": "Crossings that were outside become inside and vice versa.", "Los dedos cubren el salto: la púa solo viaja entre graves.": "The fingers cover the skip: the pick only travels between the low strings.", "Los dedos no se separan de las cuerdas.": "The fingers stay close to the strings.", "Los dedos que no tocan se quedan cerca del mástil.": "The fingers that aren’t playing stay close to the neck.", "Los demás ligan con hammer-on y pull-off sobre él: independencia real, sin que la mano entera se mueva.": "The others play hammer-ons and pull-offs around it: real independence, without the whole hand moving.", "Los golpes que no suenan pasan por encima de las cuerdas.": "The silent strokes pass above the strings.", "Los silencios (·) también se apagan con la izquierda.": "The rests (·) are also muted with the left hand.", "Los × se tocan con la izquierda apoyada sin presionar; los acentos, soltando presión el instante justo.": "The × notes are played with the left hand resting, without pressing; the accents, by releasing pressure at just the right instant.", "Línea de una cuerda con notas apagadas en semicorcheas continuas.": "A single-string line with muted notes in continuous sixteenths.", "Mano izquierda apagando para que no se solapen las cuerdas.": "Left hand muting so the strings don’t overlap.", "Mantén el acento en el tiempo, no en la púa abajo.": "Keep the accent on the beat, not on the downstroke.", "Mantén el bend en # tono y haz el vibrato soltando y volviendo a subir un poco: la nota no debe caer por debajo del objetivo.": "Hold the bend at # whole step and make the vibrato by easing off and pushing back up a little: the note must never drop below the target.", "Mantén el galope sin aceleración en la corchea.": "Keep the gallop from rushing the eighth note.", "Mantén el meñique y el medio relajados, sin acompañar el gesto.": "Keep the pinky and middle finger relaxed, without following the motion.", "Mantén la púa cerca de las cuerdas graves.": "Keep the pick close to the low strings.", "Mapa de # notas por cuerda: digitación de la primera caja de La menor pentatónica (trastes # a #).": "Map of # notes per string: the fingering of the first A minor pentatonic box (frets # to #).", "Mapa de cuerdas real de la posición, de grave a agudo y vuelta.": "The real string map of the position, from low to high and back.", "Mapa de una secuencia de seis descendente en # nps: cada grupo cruza una cuerda y el siguiente vuelve atrás.": "Map of a descending sequence of six in # nps: each group crosses a string and the next one steps back.", "Marca el tiempo con el pie, no con el barrido.": "Mark the beat with your foot, not with the sweep.", "Mira el traste de destino antes de saltar.": "Look at the target fret before you jump.", "Mismo mapa que D-# en Dextra.": "Same map as D-# in Dextra.", "Mismo mecanismo en cuerdas agudas, donde el roce de la púa se nota más.": "Same mechanism on the high strings, where the pick’s scrape is more noticeable.", "Mismo movimiento continuo.": "Same continuous motion.", "Movimiento continuo: la mano baja en el tiempo y sube en el contratiempo siempre.": "Continuous motion: the hand always goes down on the beat and up on the offbeat.", "Movimiento de dedo puro a velocidad.": "Pure finger motion at speed.", "Movimiento de dedo, no de muñeca, para controlar el volumen.": "Finger motion, not wrist, to control the volume.", "Mueve el brazo como un todo para el salto; la muñeca conserva el mismo gesto que en cuerda única.": "Move the arm as a unit for the skip; the wrist keeps the same gesture as on a single string.", "Muy exigente en cruces.": "Very demanding on crossings.", "Muñeca suelta, el antebrazo no participa.": "Loose wrist, the forearm stays out of it.", "Muñeca y antebrazo, nunca solo el codo.": "Wrist and forearm, never just the elbow.", "Más importante el silencio que el golpe.": "The silence matters more than the hit.", "Máxima velocidad limpia.": "Top clean speed.", "Método de ráfagas: un tiempo a máxima velocidad limpia y un tiempo de reposo.": "Burst method: one beat at top clean speed and one beat of rest.", "Número par de notas: al subir el cruce es inside (V en la grave → ⊓ en la aguda); al bajar, outside.": "Even number of notes: going up the crossing is inside (V on the low string → ⊓ on the high one); coming down, outside.", "Ocho notas, dos tiempos.": "Eight notes, two beats.", "Octavas con la # apagada por el dedo izquierdo.": "Octaves with string # muted by the left-hand finger.", "Outside picking: ⊓ en la grave, V en la aguda; la púa rodea el par.": "Outside picking: ⊓ on the low string, V on the high one; the pick goes around the pair.", "Palm mute constante; los acentos suben dinámica sin abrir el apagado.": "Constant palm mute; the accents raise the dynamics without opening up the mute.", "Palm mute ligero.": "Light palm mute.", "Patrón simétrico.": "Symmetrical pattern.", "Pendular desde el antebrazo, muñeca libre.": "Pendulum motion from the forearm, free wrist.", "Peso desde el antebrazo.": "Weight from the forearm.", "Pinza en el tiempo, bajo y dedo después.": "Pinch on the beat, bass and finger after.", "Pinza: púa y anular simultáneos.": "Pinch: pick and ring finger together.", "Pisa en el tiempo y afloja sin despegar los dedos en el contratiempo.": "Fret on the beat and ease off on the offbeat without lifting your fingers.", "Polirritmo de # en fusas: el acento recorre ⊓ y V.": "Polyrhythm of # in thirty-seconds: the accent moves through ⊓ and V.", "Posición #: máxima apertura de mano.": "Position #: the widest hand stretch.", "Posición de cuatro trastes, un dedo por traste.": "Four-fret position, one finger per fret.", "Precisión antes que velocidad.": "Accuracy before speed.", "Precisión de amplitud a velocidad.": "Accurate range of motion at speed.", "Precisión rítmica en el cambio, no solo velocidad.": "Rhythmic accuracy on the change, not just speed.", "Prepara el salto durante la tercera nota.": "Set up the skip during the third note.", "Prepara la batida: pulgar estable y sin acentos.": "Prepare the batida: steady thumb and no accents.", "Presión mínima para que suenen todas las cuerdas.": "Minimum pressure for every string to ring.", "Primero suena la nota de referencia (traste #); después el bend tiene que llegar exactamente a esa altura.": "First the reference note sounds (fret #); then the bend has to reach exactly that pitch.", "Prioridad: sincronía y relajación.": "Priority: sync and relaxation.", "Puedes rasgar las tres cuerdas: solo deben sonar las dos octavas.": "You can strum all three strings: only the two octave notes should ring.", "Pulgar detrás del mástil a la altura del dedo #.": "Thumb behind the neck, level with finger #.", "Pulgar en # y # alternando # y #; acordes de i-m-a en #+#+#+#+# corcheas sobre dos compases.": "Thumb on # and # alternating # and #; i-m-a chords in #+#+#+#+# eighths over two bars.", "Pulgar y dedos, independientes.": "Thumb and fingers, independent.", "Púa abajo en la grave, m en la aguda.": "Downstroke on the low string, m on the high one.", "Púa ⊓V y tres dedos.": "Pick ⊓V and three fingers.", "Que la cuerda # y la # tengan la misma definición que las centrales.": "Make strings # and # as defined as the middle ones.", "Que la última nota no se precipite.": "Don’t rush the last note.", "Que suene legato, como un arpegio dejado sonar.": "Make it sound legato, like an arpeggio left ringing.", "Que suenen cuatro ataques separados y regulares.": "Four separate, even attacks.", "Que ⊓ y V suenen iguales en volumen y color.": "Make ⊓ and V sound the same in volume and tone.", "Quintillos empezando en V: el giro inferior cae en el segundo tiempo.": "Quintuplets starting on V: the lower turnaround falls on the second beat.", "Quintillos: diez notas en dos tiempos.": "Quintuplets: ten notes in two beats.", "Rake en V: la dirección menos trabajada.": "Rake on V: the less-practiced direction.", "Rake: las tres primeras apagadas como impulso, la nota objetivo acentuada y a tiempo.": "Rake: the first three muted as a run-up, the target note accented and on time.", "Rastrillo largo hacia la nota acentuada en el tiempo.": "A long rake into the accented note on the beat.", "Requiere trayectoria de escape hacia fuera en ambos golpes.": "It needs an outward escape path on both strokes.", "Resistencia: dos minutos sin perder volumen ni tempo.": "Endurance: two minutes without losing volume or tempo.", "Ritmo exacto: los giros suelen adelantarse.": "Exact rhythm: turnarounds tend to rush.", "Roll de bluegrass con púa sola: agrupación #+#+#.": "Bluegrass roll with just the pick: #+#+# grouping.", "Roll en cuerdas separadas: la púa salta sola y los dedos no se mueven de su cuerda.": "A roll on separate strings: only the pick skips and the fingers stay on their strings.", "Ráfaga con cruces en cada nota y un tiempo de silencio.": "A burst with a crossing on every note and a beat of rest.", "Ráfaga corta por encima de tu velocidad sostenible.": "A short burst above your sustainable speed.", "Salto amplio atacando desde dentro: el brazo traslada, la muñeca escapa.": "A wide skip attacking from inside: the arm moves across, the wrist escapes.", "Secuencia de cuatro: grupos que coinciden con el tiempo en semicorcheas.": "Sequence of four: groups that line up with the beat in sixteenths.", "Secuencia de tres: cada grupo retrocede una nota, así que los cruces cambian de sentido continuamente.": "Sequence of three: each group steps back one note, so the crossings keep changing direction.", "Seis cuerdas consecutivas: tres con púa, tres con dedos.": "Six consecutive strings: three with the pick, three with the fingers.", "Seis notas por cuerda subiendo y bajando: el cambio de cuerda coincide con el tiempo.": "Six notes per string going up and down: the string change lines up with the beat.", "Seis por tiempo: el tiempo siempre en ⊓.": "Six per beat: the beat always on ⊓.", "Seis tiempos.": "Six beats.", "Seisillos: cuida el reparto exacto.": "Sextuplets: watch the exact spacing.", "Semicorcheas continuas desde la muñeca.": "Continuous sixteenths from the wrist.", "Semicorcheas en swing sobre rejilla de seisillos: cada corchea se divide en larga y corta.": "Swung sixteenths on a sextuplet grid: each eighth note splits into long and short.", "Semicorcheas todo ⊓ con acentos #+#+#.": "All-⊓ sixteenths with #+#+# accents.", "Si aparece tensión, para y respira.": "If tension shows up, stop and breathe.", "Si aún no lo usas, sustitúyelo mentalmente por a y practica la versión de # dedos.": "If you don’t use it yet, swap it mentally for a and practice the #-finger version.", "Si hay dolor, vuelve a una posición más alta.": "If it hurts, go back to a higher position.", "Si la mano se agarrota, la ráfaga es demasiado larga o el tempo demasiado alto.": "If your hand seizes up, the burst is too long or the tempo too high.", "Si se convierte en rasgueo, vuelve a semicorcheas.": "If it turns into a strum, go back to sixteenths.", "Si tu mecanismo es de escape descendente, este ejercicio lo pone a prueba.": "If your picking motion escapes downward, this exercise will test it.", "Siete notas exactas y reposo.": "Exactly seven notes and rest.", "Siete notas por tiempo: dos barridos cortos y tres dedos.": "Seven notes per beat: two short sweeps and three fingers.", "Siete por cuerda en septillos: el cambio de cuerda cae en el tiempo.": "Seven per string in septuplets: the string change falls on the beat.", "Siete por tiempo: el primer golpe alterna ⊓ y V en cada tiempo.": "Seven per beat: the first stroke alternates ⊓ and V on every beat.", "Sin hueco entre púa y dedos.": "No gap between pick and fingers.", "Sin ruido de cuerda # en el salto.": "No noise from string # on the skip.", "Slide largo: el brazo lleva la mano, el dedo solo mantiene la presión.": "Long slide: the arm carries the hand, the finger only keeps the pressure.", "Solo bajada, empezando con ⊓ arriba.": "Descending only, starting with ⊓ on top.", "Solo mano izquierda, en legato: hammer-on al subir, pull-off al bajar dentro de la cuerda y hammer-on from nowhere en cada cuerda nueva.": "Left hand only, legato: hammer-on going up, pull-off going down within the string, and hammer-on from nowhere on each new string.", "Solo mano izquierda, en staccato: cada nota se pisa con hammer-on from nowhere y se corta aflojando el dedo antes de la siguiente.": "Left hand only, staccato: each note is fretted with a hammer-on from nowhere and cut by easing the finger before the next one.", "Solo mano izquierda: cada nota que inicia cuerda se toca con hammer-on from nowhere (el dedo cae desde poca altura con la presión justa).": "Left hand only: every note that starts a string is played as a hammer-on from nowhere (the finger drops from a small height with just the right pressure).", "Sostén # s sin variar.": "Hold it for # s without wavering.", "Sube #-#-#-# por las seis cuerdas, desplaza la mano un traste y baja #-#-#-#.": "Go up #-#-#-# across all six strings, shift the hand one fret and come down #-#-#-#.", "Sube la cuerda sin que suene y suelta en el tiempo.": "Bend the string up without sounding it and release on the beat.", "Subida con barrido ⊓ y bajada con barrido V.": "Up with a ⊓ sweep and down with a V sweep.", "Subida con barridos ⊓ y bajada con barridos V; el giro en la cuerda # encadena ⊓V⊓ y V⊓V.": "Up with ⊓ sweeps and down with V sweeps; the turnaround on string # links ⊓V⊓ and V⊓V.", "Subida con hammer-on y bajada con pull-off.": "Up with hammer-ons and down with pull-offs.", "Subida y bajada por dedos tras dos golpes de púa: el retorno a la # llega tras el medio.": "Up and down through the fingers after two pick strokes: the return to string # comes after the middle finger.", "Subiendo, todos los cruces son inside; bajando, outside.": "Going up, every crossing is inside; coming down, outside.", "Suele ser la dirección débil: igual peso que el ⊓.": "This is usually the weaker direction: give it the same weight as the ⊓.", "Suelta tensión en el silencio.": "Let go of tension during the rest.", "Swing a doble tiempo: misma mecánica, mitad de recorrido.": "Double-time swing: same mechanics, half the motion.", "Swing en semicorcheas: ⊓ en la larga, V en la corta.": "Sixteenth-note swing: ⊓ on the long one, V on the short one.", "Terceras descendentes: salto dentro de la escala en cada par, bajando.": "Descending thirds: a skip within the scale on every pair, going down.", "Terceras: cruce casi en cada nota y saltos dentro de la escala.": "Thirds: a crossing on almost every note and skips within the scale.", "Tira ligeramente hacia el suelo, sin empujar la cuerda vecina.": "Pull slightly toward the floor, without pushing the next string.", "Todas las direcciones se invierten: lo que era barrido ⊓ pasa a ser V.": "Every direction is reversed: what was a ⊓ sweep becomes V.", "Todo ⊓ en tresillos: retorno rápido y bajo.": "All ⊓ in triplets: a fast, low return.", "Todo ⊓: el retorno pasa por encima de la cuerda.": "All ⊓: the return passes above the string.", "Tremolo picking: muñeca relajada, pequeña amplitud.": "Tremolo picking: relaxed wrist, small motion.", "Tres dedos, tres ataques: el índice no debe sonar más fuerte.": "Three fingers, three attacks: the index must not sound louder.", "Tres golpes de púa con cruce outside y luego inside, y dos dedos.": "Three pick strokes with an outside then an inside crossing, and two fingers.", "Tres planos independientes.": "Three independent planes.", "Tres voces simultáneas: púa, medio y anular sin flam.": "Three simultaneous voices: pick, middle and ring finger with no flam.", "Tres y tres: el salto llega siempre tras ⊓ y sale tras V (outside).": "Three and three: the skip always arrives after ⊓ and leaves after V (outside).", "Tres ⊓ con dos velocidades de retorno distintas.": "Three ⊓ with two different return speeds.", "Trino: el dedo grave queda fijo y el agudo martillea y tira.": "Trill: the lower finger stays put and the higher one hammers and pulls.", "Un compás en down-picking y otro en alternate a doble velocidad: el cambio de mecanismo no debe mover el tempo.": "One bar of downpicking and one of alternate picking at double speed: switching mechanism must not move the tempo.", "Un dedo por traste (# a #).": "One finger per fret (# to #).", "Un solo movimiento por dirección; cada nota con su espacio.": "One motion per direction; every note gets its own space.", "Un tiempo de ráfaga, un silencio, un tiempo de ráfaga continua.": "One beat of burst, one rest, one beat of continuous burst.", "Uña en ⊓, yema en V.": "Nail on ⊓, fingertip on V.", "V en el tiempo fuerte a velocidad: comprueba que el pulso no se adelanta.": "V on the strong beat at speed: check that the pulse doesn’t rush.", "V ⊓ V por cuerda, cambio en barrido V.": "V ⊓ V per string, changing strings with a V sweep.", "Varios cruces por tiempo: mantén la muñeca como motor y el antebrazo solo para el desplazamiento.": "Several crossings per beat: keep the wrist as the engine and use the forearm only to move across.", "Velocidad de arpegio real.": "Real arpeggio speed.", "Ventaja sobre el alternate en saltos amplios.": "An advantage over alternate picking on wide skips.", "Versión ascendente: el retroceso de cuerda entre grupos es el punto crítico.": "Ascending version: stepping back a string between groups is the critical point.", "Versión corta para aislar el giro.": "Short version to isolate the turnaround.", "Versión lenta: un barrido por tiempo.": "Slow version: one sweep per beat.", "Voicings de jazz con la fundamental en #.ª y #.ª cuerda.": "Jazz voicings with the root on strings # and #.", "Volumen parejo en hammer-on y pull-off.": "Even volume on hammer-ons and pull-offs.", "Útil como calentamiento de independencia púa-dedos.": "Useful as a pick-and-fingers independence warm-up.", "Útil para medir sincronía antes de #nps.": "Useful for measuring sync before #nps.", "⊓ V ⊓ por cuerda y el cambio de cuerda en barrido ⊓.": "⊓ V ⊓ per string, changing strings with a ⊓ sweep.", "⊓ con uña, V con yema.": "⊓ with the nail, V with the fingertip.", "⊓ y V con el mismo volumen.": "⊓ and V at the same volume.", "⊓V en el # y el #: dos golpes casi pegados.": "⊓V on # and #: two strokes almost on top of each other."}, Q = {"Espejo de «@»: el mismo barrido empezando por las cuerdas agudas.": "Mirror of “@”: the same sweep starting from the high strings.", "Versión descendente de «@»: mismo ritmo y misma alternancia, con el orden de cuerdas invertido (de aguda a grave).": "Descending version of “@”: same rhythm and same alternation, with the string order reversed (high to low).", "«@» con la dirección invertida: los golpes del tiempo pasan a V, que recorre las cuerdas de aguda a grave (rasgueo descendente).": "“@” with the direction reversed: the strokes on the beat become V, sweeping the strings from high to low (descending strum).", "«@» al revés: los dedos inician desde las agudas y la púa cierra en las graves.": "“@” reversed: the fingers start from the high strings and the pick finishes on the low ones."}, CATS = {"Cuerda única": "Single string", "Acentos desplazados": "Displaced accents", "Inicio en V": "Starting on V", "Cruce de cuerdas": "String crossing", "Salto de cuerda": "String skipping", "Barrido de cuerdas": "String sweeps", "Patrones de 3–4 cuerdas": "3–4 string patterns", "Galope y ráfagas": "Gallops and bursts", "Púa + dedos": "Pick + fingers", "Tríadas": "Triads", "Rolls": "Rolls", "Travis": "Travis", "Combinados": "Combined", "Saltos": "Skips", "Arpegios": "Arpeggios", "3 cuerdas": "3 strings", "2 cuerdas": "2 strings", "4 y 5 cuerdas": "4 and 5 strings", "6 cuerdas": "6 strings", "Economy": "Economy", "Corcheas": "Eighths", "Semicorcheas": "Sixteenths", "Tresillos": "Triplets", "Dedos": "Fingers", "Funk": "Funk", "Reggae y ska": "Reggae and ska", "Shuffle y blues": "Shuffle and blues", "Country": "Country", "Metal": "Metal", "Bossa": "Bossa", "Modulación rítmica": "Rhythmic modulation", "Polirritmos de acento": "Accent polyrhythms", "Agrupaciones impares": "Odd groupings", "Permutaciones de 3 cuerdas": "3-string permutations", "Secuencias": "Sequences", "Crosspicking": "Crosspicking", "Desplazamientos": "Shifts", "Grupos impares": "Odd groups", "Seisillos": "Sextuplets", "Barrido híbrido": "Hybrid sweep", "Giros": "Turnarounds", "Subdivisiones rápidas": "Fast subdivisions", "Polirritmos": "Polyrhythms", "Rasgado dirigido": "Directed strumming", "Síncopas complejas": "Complex syncopation", "Funk swing": "Funk swing", "Ostinatos apagados": "Muted ostinatos", "Escala mayor": "Major scale", "Pentatónica": "Pentatonic", "Menor armónica": "Harmonic minor", "Menor melódica": "Melodic minor", "3 notas por cuerda": "3 notes per string", "Arpegios de tríada": "Triad arpeggios", "Arpegios de cuatriada": "Seventh-chord arpeggios", "Frases combinadas": "Combined phrases", "Permutaciones": "Permutations", "Arañas": "Spiders", "Cromáticos": "Chromatics", "Dedo fijo": "Anchored finger", "Trinos": "Trills", "Ligados a cuerda al aire": "Legato to open strings", "Cromáticos ligados": "Legato chromatics", "Extensiones": "Stretches", "Cambios de posición": "Position shifts", "Slides": "Slides", "Escala en una cuerda": "One-string scale", "Afinación del bend": "Bend intonation", "Bends rítmicos": "Rhythmic bends", "Vibrato rítmico": "Rhythmic vibrato", "Cambios de acorde": "Chord changes", "Cejilla": "Barre", "Acorde arpegiado": "Arpeggiated chord", "Power chords y cortes": "Power chords and stops", "Acordes staccato": "Staccato chords", "Notas fantasma": "Ghost notes", "Octavas": "Octaves"}, BR = {"Alternate picking": "Alternate picking", "Hybrid picking": "Hybrid picking", "Sweep y economy": "Sweep and economy", "Escalas y arpegios": "Scales and arpeggios", "Rasgado": "Strumming", "Rítmica": "Rhythm", "Independencia": "Independence", "Legato": "Legato", "Extensiones y posición": "Stretches and position", "Bends y vibrato": "Bends and vibrato", "Acordes y cejilla": "Chords and barre", "Apagado": "Muting", "Mapas del mástil": "Fretboard maps"}, PLAN = {"Inicial": "Beginner", "Intermedio": "Intermediate", "Avanzado": "Advanced", "Tocas, pero nunca has trabajado la mano derecha de forma aislada.": "You play, but you’ve never worked on your right hand in isolation.", "Semicorcheas limpias en una cuerda por encima de 100 BPM, primeros cruces de cuerda y rasgado con movimiento continuo.": "Clean sixteenths on one string above 100 BPM, first string crossings and strumming with continuous motion.", "Fundamentos": "Foundations", "Alternancia simétrica en cuerda única, primer cruce outside y rasgado con movimiento continuo.": "Symmetrical alternation on a single string, first outside crossing and strumming with continuous motion.", "Cruces y subdivisiones": "Crossings and subdivisions", "Inside picking, seisillos, primeros dedos en hybrid y el primer patrón de funk.": "Inside picking, sextuplets, first fingers in hybrid picking and the first funk pattern.", "Integración": "Integration", "Llevar los mecanismos a escalas, arpegios y estilos: pentatónica en grupos, Travis, funk y economy.": "Taking the mechanics into scales, arpeggios and styles: pentatonic groupings, Travis, funk and economy.", "Ya tienes alternate fluido en una cuerda y quieres velocidad en cruces y mecanismos mixtos.": "Your alternate picking flows on one string and you want speed on crossings and mixed mechanics.", "Seisillos limpios en cruces de cuerda, sweep de 3 a 6 cuerdas, hybrid con tres y cuatro dedos y funk en semicorcheas y en swing.": "Clean sextuplets across strings, 3- to 6-string sweeps, hybrid picking with three and four fingers, and straight and swung sixteenth-note funk.", "Sincronía a velocidad": "Sync at speed", "3 notas por cuerda, inside picking, primeros barridos de 3 y 4 cuerdas y economy en las dos direcciones.": "3 notes per string, inside picking, first 3- and 4-string sweeps and economy in both directions.", "Mecanismos mixtos": "Mixed mechanics", "Grupos impares, 3 nps en secuencias, hybrid de cuatro dedos, arpegios de cuatriada y funk en swing.": "Odd groupings, 3 nps sequences, four-finger hybrid picking, seventh-chord arpeggios and swung funk.", "Aplicación": "Application", "Frases con salto de cuerda, menor armónica, barrido híbrido, bossa y polimetría.": "Phrases with string skips, harmonic minor, hybrid sweeps, bossa and polymeter.", "Ya tienes velocidad y buscas precisión extrema y vocabulario rítmico complejo.": "You already have speed and want extreme precision and complex rhythmic vocabulary.", "Septillos y fusas limpios, modulación rítmica, polirritmos, terceras y arpegios de cuatriada en alternate estricto y economy en ambas direcciones.": "Clean septuplets and thirty-seconds, rhythmic modulation, polyrhythms, thirds and seventh-chord arpeggios in strict alternate picking, and economy in both directions.", "Velocidad sostenida": "Sustained speed", "Septillos, inside en cuerdas agudas, terceras en 3 nps, dobles giros de sweep y economy de 5 nps.": "Septuplets, inside picking on the high strings, thirds in 3 nps, double sweep turnarounds and 5 nps economy.", "Modulación y polirritmo": "Modulation and polyrhythm", "Cambiar de subdivisión en cada tiempo, acentos en ciclos impares, saltos inside amplios y economy de 7 nps.": "Changing subdivision every beat, accents in odd cycles, wide inside skips and 7 nps economy.", "Terceras descendentes, frases escala-arpegio, cuatriadas en alternate estricto y estilos rítmicos complejos.": "Descending thirds, scale-arpeggio phrases, seventh chords in strict alternate picking and complex rhythmic styles.", "Tocas acordes y escalas, pero nunca has trabajado la mano izquierda de forma aislada.": "You play chords and scales, but you’ve never worked on your left hand in isolation.", "Un dedo por traste sin tensión, ligados parejos, cambios de acorde abiertos a tempo y primeros bends afinados.": "One finger per fret without tension, even legato, open chord changes in time and your first in-tune bends.", "Colocación de un dedo por traste, primeros ligados y cambios de acorde abiertos.": "One-finger-per-fret placement, first legato and open chord changes.", "Independencia y ligados": "Independence and legato", "Permutaciones, arañas, rolls descendentes y la primera cejilla.": "Permutations, spiders, descending rolls and your first barre.", "Llevar los ligados a escalas completas, cambios a 2 tiempos y bends rítmicos.": "Taking legato into full scales, chord changes every 2 beats and rhythmic bends.", "Ya ligas con soltura en una cuerda y quieres independencia completa, extensiones y vibrato controlado.": "Your legato flows on one string and you want full independence, stretches and controlled vibrato.", "Las 24 permutaciones limpias, legato 3 nps a seisillos, extensiones de 6 trastes, bends de 1½ tonos afinados y vibrato en semicorcheas.": "All 24 permutations clean, 3 nps legato in sextuplets, 6-fret stretches, in-tune 1½-step bends and sixteenth-note vibrato.", "Independencia completa": "Full independence", "Permutaciones difíciles, arañas en posición 5, dedos fijos y trinos con el meñique.": "Hard permutations, spiders in position 5, anchored fingers and pinky trills.", "Legato y extensiones": "Legato and stretches", "Legato 3 nps en secuencias, extensiones en posiciones bajas, bends rítmicos y cejilla.": "3 nps legato in sequences, stretches in low positions, rhythmic bends and barre.", "Frases con salto de cuerda, staccato en escalas y vibrato sobre bend.": "Phrases with string skips, staccato scales and vibrato on bends.", "Ya tienes legato rápido y buscas precisión extrema, extensiones máximas y control fino de afinación.": "You already have fast legato and want extreme precision, maximum stretches and fine pitch control.", "Legato 3 nps en terceras y secuencias descendentes, arañas en posición 1, extensiones de 7 trastes, bends de 2 tonos y vibrato en seisillos.": "3 nps legato in thirds and descending sequences, spiders in position 1, 7-fret stretches, 2-step bends and sextuplet vibrato.", "Control total": "Total control", "Permutaciones de nivel IV, arañas en posición 1, trinos con meñique en seisillos y terceras en 3 nps.": "Level IV permutations, spiders in position 1, pinky trills in sextuplets and thirds in 3 nps.", "Extensión y afinación": "Stretch and intonation", "Extensiones en posiciones bajas, cambios de posición largos y afinación del bend sin referencia.": "Stretches in low positions, long position shifts and bend intonation without a reference.", "Frases completas de escala y arpegio, cuatriadas en todas sus formas y staccato rápido.": "Full scale and arpeggio phrases, seventh chords in all their shapes and fast staccato."};
Object.assign(SEG, {"ascendente":"ascending", "enclosure":"enclosure", "enclosure SD→IC":"enclosure UD→LC", "enclosure IC→SD":"enclosure LC→UD", "enclosure SC→IC":"enclosure UC→LC",
  "enclosure IC→SC":"enclosure LC→UC", "enclosure SD→ID":"enclosure UD→LD", "enclosure ID→SD":"enclosure LD→UD", "enclosure SD→#IC":"enclosure UD→#LC", "enclosure ID→#SC":"enclosure LD→#UC",
  "enclosure alterna SD→IC / IC→SD":"enclosure alternating UD→LC / LC→UD", "enclosure alterna IC→SD / SD→IC":"enclosure alternating LC→UD / UD→LC", "enclosure alterna SC→IC / IC→SC":"enclosure alternating UC→LC / LC→UC"});
Object.assign(CATS, {"Drop 2":"Drop 2", "Drop 3":"Drop 3", "Voicings abiertos":"Open voicings", "Shells":"Shells", "Combinados":"Combined"});
Object.assign(PLAN, {"Experto": "Expert", "Enclosures": "Enclosures", "Voicings": "Voicings", "Integración": "Integration", "Dominas la técnica de nivel IV y quieres vocabulario de jazz en la mano derecha.": "You've mastered level IV technique and want jazz vocabulary in your picking hand.", "Enclosures sobre tríadas, cuatriadas y escala mayor en alternate y economy, y voicings drop 2, drop 3, abiertos y shells con pinza, híbrido, arpegio y rasgueo.": "Enclosures over triads, seventh chords and the major scale in alternate and economy picking, plus drop 2, drop 3, open and shell voicings with pinch, hybrid, arpeggio and strum patterns.", "Enclosures sobre tríadas y cuatriadas en las dos direcciones, con aproximaciones diatónicas, cromáticas y alternadas.": "Enclosures over triads and seventh chords in both directions, with diatonic, chromatic and alternating approaches.", "Grupos de cuerdas de drop 2, drop 3, abiertos y shells: pinza, híbrido, arpegio y rasgueo sin tocar cuerdas ajenas.": "Drop 2, drop 3, open and shell string groups: pinch, hybrid, arpeggio and strum without touching other strings.", "Enclosures sobre la escala, ii–V–I con familias de voicings mezcladas y ráfagas de mantenimiento.": "Enclosures over the scale, ii–V–I with mixed voicing families, and maintenance bursts.", "Dominas la mano izquierda de nivel IV y quieres lenguaje armónico de jazz.": "You've mastered level IV fretting and want jazz harmonic language.", "Enclosures en legato y staccato sobre tríadas, cuatriadas y escala mayor, y voicings drop 2, drop 3, abiertos y shells con conducción de voces en ii–V–I.": "Legato and staccato enclosures over triads, seventh chords and the major scale, plus drop 2, drop 3, open and shell voicings with voice leading through ii–V–I.", "Enclosures sobre tríadas y cuatriadas en legato y staccato, con aproximaciones diatónicas, cromáticas y alternadas.": "Enclosures over triads and seventh chords in legato and staccato, with diatonic, chromatic and alternating approaches.", "Inversiones de drop 2, drop 3 y abiertos por grupos de cuerdas, y las cuatro formas de shell.": "Drop 2, drop 3 and open inversions on each string group, plus the four shell shapes.", "ii–V–I mayor y menor con conducción de voces, familias mezcladas y enclosures sobre la escala.": "Major and minor ii–V–I with voice leading, mixed families and enclosures over the scale."});
Object.assign(CATS, {"Enclosures en tríadas":"Enclosures on triads", "Enclosures en cuatriadas":"Enclosures on seventh chords", "Enclosures en escala mayor":"Enclosures on the major scale"});
Object.assign(SEG, {"Pedal con el dedo #":"Pedal note with finger #"});
Object.assign(TIPS, {"El dedo # se queda fijo en el traste # todo el ejercicio.":"Finger # stays down on fret # for the whole exercise.",
  "El dedo # es la nota pedal: vuelve entre cada nota y liga con los demás con hammer-on y pull-off.":"Finger # plays the pedal note: it comes back between every note and connects to the others with hammer-ons and pull-offs.",
  "Para bajar a una nota más grave se levanta (pull-off) y vuelve a caer con hammer-on, sin que la mano entera se mueva.":"To reach a lower note it lifts off (pull-off) and comes back down with a hammer-on, without moving the whole hand."});
Object.assign(TIPS, {"Sweep ⊓⊓ de la # a la # y tres dedos.":"Sweep ⊓⊓ from string # to string # and three fingers.",
  "Sweep ⊓⊓⊓ de la # a la # y dos dedos: un solo movimiento de púa hacia el suelo, sin cruces.":"Sweep ⊓⊓⊓ from string # to string # and two fingers: one single pick motion toward the floor, no string crossings.",
  "Sweep ⊓⊓ en la # y la #, subida m a c y bajada a m.":"Sweep ⊓⊓ on strings # and #, up with m a c and back down to m.",
  "La púa vuelve a la # mientras tocan los dedos.":"The pick gets back to string # while the fingers play.",
  "Seis cuerdas consecutivas: sweep ⊓⊓⊓ en las tres graves y m a c en las agudas.":"Six adjacent strings: sweep ⊓⊓⊓ on the three low ones and m a c on the high ones."});
Object.assign(TIPS, {"La púa cierra con sweep V hacia el techo, en un solo movimiento.":"The pick finishes with a V sweep toward the ceiling, in one single motion."});
const NR = /\d+/g;
function tm(s, D){ const n = s.match(NR) || []; const t = D[s.replace(NR, "#")]; if(t == null) return null;
  if(/\{\d\}/.test(t)) return t.replace(/\{(\d)\}/g, (m, j) => n[+j]); let i = 0; return t.replace(/#/g, () => n[i++]); }
const miss = window.DS_MISS = {seg:new Set(), tip:new Set()};
function seg(x){ const r = tm(x, SEG); if(r == null && /[a-záéíóúñ]{3,}/i.test(x)) miss.seg.add(x); return r == null ? x : r; }
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const trName = window.trName = s => cap(s.split(" · ").map(seg).join(" · "));
function sent(x){
  const qs = []; const k = x.replace(/«([^»]+)»/g, (m, y) => { qs.push(trName(y)); return "«@»"; });
  if(qs.length && Q[k]) return Q[k].replace("@", qs[0]);
  const r = tm(x, TIPS); if(r == null){ miss.tip.add(x); return x; } return r;
}
const trTip = s => s ? s.replace(/([.!?])\s+/g, "$1\u0001").split("\u0001").map(sent).join(" ") : s;
["D","S","A"].forEach(h => {
  const H = HANDS[h];
  H.EX.forEach(e => {
    if(!e.name_es){ e.name_es = e.name; e.name = trName(e.name); }
    if(e.cat) e.cat = CATS[e.cat] || e.cat;
    if(e.subLabel) e.subLabel = seg(e.subLabel);
    if(e.tags) e.tags = e.tags.map(seg);
    if(e.tip) e.tip = trTip(e.tip);
  });
  Object.values(H.BRANCHES).forEach(b => { if(BR[b.n]) b.n = BR[b.n]; });
  if(h !== "A") Object.values(H.PLANS).forEach(p => {
    ["n","who","goal"].forEach(f => { if(PLAN[p[f]]) p[f] = PLAN[p[f]]; });
    (p.phases || []).forEach(ph => ["n","focus"].forEach(f => { if(PLAN[ph[f]]) ph[f] = PLAN[ph[f]]; }));
  });
  const EXL = H.EX;
  H.exByName = n => EXL.find(e => e.name_es === n) || (n.endsWith("·") ? EXL.find(e => e.name_es.startsWith(n + " ")) : null);
});
})();

/* ======================= TABULA · pantalla del reto ======================= */
{
  const EN = window.DS_LANG === "en";
  const TT = EN ? {
    title:"Tabula", sub:"Interval challenge · both hands", pieces:"pieces", rows:"Interval on the root", cols:"Distance between roots",
    how:"Each piece combines an interval built on the root (row) with the distance between roots (column), in 6 variants. A piece is complete when its 6 variants are logged as clean at %s BPM or more.",
    credit:"", pick:"Choose a piece", play:"Play", best:"clean record", none:"no record", lock:"Plus",
    legend:"● clean at the goal tempo · ◐ logged below it · ○ not yet", free:"The first row is free.", back:"Back to Tabula", home:"Tabula", homeSub:"11 × 11 interval challenge"
  } : {
    title:"Tabula", sub:"Reto de intervalos · las dos manos", pieces:"piezas", rows:"Intervalo sobre la raíz", cols:"Distancia entre raíces",
    how:"Cada pieza combina un intervalo construido sobre la raíz (fila) con la distancia entre raíces (columna), en 6 variantes. Una pieza está completa cuando sus 6 variantes están registradas como limpias a %s BPM o más.",
    credit:"", pick:"Elige una pieza", play:"Tocar", best:"récord limpio", none:"sin registro", lock:"Plus",
    legend:"● limpia al tempo objetivo · ◐ registrada por debajo · ○ pendiente", free:"La primera fila es gratis.", back:"Volver a Tabula", home:"Tabula", homeSub:"Reto de intervalos 11 × 11"
  };
  const css = document.createElement("style");
  css.textContent = `
  #tabula{max-width:1100px;margin:0 auto;padding:8px 0 48px}
  #tabula .tbhead{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 16px;margin-bottom:6px}
  #tabula h2{margin:0;font-size:28px;font-weight:600;letter-spacing:-.01em}
  #tabula .tbsub{color:var(--muted);font-size:14px}
  #tabula .tbcount{font-family:var(--f-mono);font-size:15px;color:var(--fg)}
  #tabula .tbhow{color:var(--muted);font-size:14px;max-width:70ch;margin:6px 0 4px}
  #tabula .tbleg{color:var(--faint);font-size:12.5px;font-family:var(--f-mono);margin-bottom:14px}
  #tabula .tbwrap{overflow-x:auto;border:1px solid var(--line);border-radius:var(--r);background:var(--raise)}
  #tabula table{border-collapse:collapse;margin:0 auto}
  #tabula th{text-transform:none;letter-spacing:0;font-family:var(--f-mono);font-size:12px;font-weight:500;color:var(--muted);padding:6px 4px;text-align:center}
  #tabula th.corner{font-family:var(--f-ui);font-size:10.5px;color:var(--faint);text-align:left;line-height:1.25;min-width:64px}
  #tabula td{padding:2px}
  #tabula .pc{width:44px;height:40px;border:1px solid var(--line);border-radius:8px;background:var(--surface);cursor:pointer;display:grid;grid-template-columns:repeat(3,6px);gap:4px;place-content:center;padding:0}
  #tabula .pc:hover{border-color:var(--line2)}
  #tabula .pc:focus-visible{outline:2px solid var(--acc-d);outline-offset:1px}
  #tabula .pc[aria-pressed="true"]{border-color:var(--acc-d);box-shadow:0 0 0 1px var(--acc-d) inset}
  #tabula .pc.done{background:var(--hl-d);border-color:var(--acc-d)}
  #tabula .pc.lock{opacity:.55}
  #tabula .pc i{width:6px;height:6px;border-radius:50%;border:1px solid var(--line2);box-sizing:border-box}
  #tabula .pc i.ok{background:var(--acc-d);border-color:var(--acc-d)}
  #tabula .pc i.part{background:linear-gradient(90deg,var(--acc-d) 50%,transparent 50%);border-color:var(--acc-d)}
  #tabula .tbpanel{margin-top:16px;border:1px solid var(--line);border-radius:var(--r);background:var(--raise);padding:16px}
  #tabula .tbpanel h3{margin:0 0 4px;font-size:18px;font-weight:600}
  #tabula .tbpanel p{margin:0 0 12px;color:var(--muted);font-size:14px}
  #tabula .tbvars{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:8px}
  #tabula .tbv{display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid var(--line);border-radius:8px;padding:10px 12px;background:var(--surface);cursor:pointer;text-align:left;font:inherit;color:var(--fg)}
  #tabula .tbv:hover{border-color:var(--line2)}
  #tabula .tbv small{display:block;color:var(--faint);font-family:var(--f-mono);font-size:11.5px;margin-top:2px}
  #tabula .tbv .st{font-family:var(--f-mono);font-size:12.5px;color:var(--muted);white-space:nowrap}
  #tabula .tbv .st.ok{color:var(--acc-d)}
  #tabula .tbcredit{color:var(--faint);font-size:12.5px;margin-top:14px}
  .tabcard{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin-top:12px;padding:14px 16px;border:1px solid var(--line);border-radius:var(--r);background:var(--raise);color:var(--fg);font:inherit;cursor:pointer;text-align:left}
  .tabcard:hover{border-color:var(--line2)}
  .tabcard b{font-size:16px;font-weight:600}
  .tabcard span.s{display:block;color:var(--muted);font-size:13px;margin-top:2px}
  .tabcard .n{font-family:var(--f-mono);font-size:14px;white-space:nowrap}
  .tabback{display:inline-flex;align-items:center;gap:6px;margin:0 0 8px;font:inherit;font-size:13px;color:var(--acc-d);background:none;border:0;padding:4px 0;cursor:pointer}
  @media (max-width:640px){#tabula .pc{width:30px;height:30px;gap:2px;grid-template-columns:repeat(3,5px)} #tabula .pc i{width:5px;height:5px} #tabula th{font-size:10.5px;padding:4px 2px} #tabula th.corner{min-width:0;max-width:56px;font-size:9px;line-height:1.15}}
  `;
  document.head.appendChild(css);
  const byPiece = new Map();
  TAB.items.forEach(e => { const k = e.row + "." + e.col; if(!byPiece.has(k)) byPiece.set(k, []); byPiece.get(k).push(e); });
  const status = e => { const b = bestOf(e.id); return b >= TAB.GOAL ? 2 : Store.items.some(i => i.ex === e.id) ? 1 : 0; };
  const pieceDone = k => byPiece.get(k).every(e => status(e) === 2);
  const doneCount = () => [...byPiece.keys()].filter(pieceDone).length;
  const free = e => e.row === TAB.FREE_ROW;
  const view = document.createElement("main");
  view.id = "tabula"; view.hidden = true;
  $("#home").after(view);
  let sel = null;
  function render(){
    const n = doneCount();
    let h = `<div class="tbhead"><div><h2>${TT.title}</h2><div class="tbsub">${TT.sub}</div></div><div class="tbcount">${n} / 121 ${TT.pieces}</div></div>
      <p class="tbhow">${TT.how.replace("%s", TAB.GOAL)} ${isPlus() ? "" : TT.free}</p><div class="tbleg">${TT.legend}</div>
      <div class="tbwrap"><table><thead><tr><th class="corner">${TT.rows} ↓<br>${TT.cols} →</th>${TAB.IV.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>`;
    TAB.IV.forEach(r => {
      h += `<tr><th>${r}</th>`;
      TAB.IV.forEach(c => {
        const k = r + "." + c, list = byPiece.get(k), st = list.map(status), lock = !isPlus() && r !== TAB.FREE_ROW;
        h += `<td><button type="button" class="pc${st.every(x => x === 2) ? " done" : ""}${lock ? " lock" : ""}" data-k="${k}" aria-pressed="${sel === k}" aria-label="${r} / ${c}">${st.map(x => `<i class="${x === 2 ? "ok" : x === 1 ? "part" : ""}"></i>`).join("")}</button></td>`;
      });
      h += `</tr>`;
    });
    h += `</tbody></table></div><div class="tbpanel" id="tbPanel">`;
    if(sel){
      const [r, c] = sel.split("."), list = byPiece.get(sel), ri = TAB.IV.indexOf(r), ci = TAB.IV.indexOf(c);
      h += `<h3>${r} · ${c}</h3><p>${EN ? `${TAB.IVN[ri]} on each root · roots move by a ${TAB.IVN[ci]}` : `${TAB.IVN[ri]} sobre cada raíz · las raíces se mueven por ${TAB.IVN[ci]}`}</p><div class="tbvars">` +
        list.map(e => { const b = bestOf(e.id), lock = !isPlus() && !free(e);
          return `<button type="button" class="tbv" data-id="${e.id}"><span><b>${e.vn}</b><small>${e.code}</small></span><span class="st${b >= TAB.GOAL ? " ok" : ""}">${lock ? TT.lock : b ? b + " BPM" : TT.none}</span></button>`; }).join("") + `</div>`;
    } else h += `<p style="margin:0">${TT.pick}</p>`;
    h += `</div>` + (TT.credit ? `<p class="tbcredit">${TT.credit}</p>` : "");
    view.innerHTML = h;
    view.querySelectorAll(".pc").forEach(b => b.onclick = () => { sel = b.dataset.k; render(); $("#tbPanel").scrollIntoView({block:"nearest", behavior:"smooth"}); });
    view.querySelectorAll(".tbv").forEach(b => b.onclick = () => open(b.dataset.id));
  }
  function open(id){
    const e = exById(id);
    select(id);
    S0.branch = "tab"; S0.cat = e.cat; renderBranches(); renderList();
    show("practice");
  }
  const _show = show;
  show = function(v){
    if(v === "tabula"){
      if(M.playing) stop(false);
      ["home","practice","plan","progress"].forEach(k => { $("#"+k).hidden = true; $("#v-"+k).setAttribute("aria-pressed", false); });
      view.hidden = false; render(); window.scrollTo(0,0); return;
    }
    view.hidden = true; _show(v);
  };
  /* tarjeta en el inicio */
  const card = document.createElement("button");
  card.type = "button"; card.className = "tabcard"; card.id = "hTabula";
  const paintCard = () => { card.innerHTML = `<span><b>${TT.home}</b><span class="s">${TT.homeSub}</span></span><span class="n">${doneCount()} / 121</span>`; };
  paintCard(); card.onclick = () => show("tabula");
  const anchor = document.querySelector("#home #continue") || document.querySelector("#home .hands"); if(anchor) anchor.after(card); else $("#home").appendChild(card);
  /* desde un ejercicio de Tabula, volver a la tabla */
  const back = document.createElement("button");
  back.type = "button"; back.className = "tabback"; back.textContent = "← " + TT.back; back.hidden = true;
  back.onclick = () => { if(sel === null){ const e = exById(S0.cur); if(e && e.b === "tab") sel = e.row + "." + e.col; } show("tabula"); };
  const eb = $("#exEyebrow"); if(eb) eb.before(back);
  const _sel = select;
  select = function(id, it){ const r = _sel(id, it); const e = exById(id); back.hidden = !(e && e.b === "tab"); if(e && e.b === "tab") sel = e.row + "." + e.col; return r; };
  Store.listeners.push(() => { paintCard(); if(!view.hidden) render(); });
}

/* ======================= MÉTODO · masterización, test, refuerzo y las 4 reglas ======================= */
{
  const EN = window.DS_LANG === "en";
  const L = EN ? {
    master: "Mastery · 90 % of your record", test: "Test · cycle goal", reinf: "Reinforcement",
    rulesT: "To log it as Clean, all four:", rules: ["The whole exercise, start to finish", "Complete, nothing left out", "It sounds good", "In time"],
    pass: t => `Test passed (goal ${t} BPM). This exercise leaves the plan.`, fail: t => `Test not passed yet (goal ${t} BPM). It stays one more week in mastery.`,
    sMaster: "Mastery", sTest: "Test"
  } : {
    master: "Masterización · 90 % de tu récord", test: "Test · objetivo del ciclo", reinf: "Refuerzo",
    rulesT: "Para registrarlo como Limpio, las cuatro:", rules: ["Todo el ejercicio, de principio a fin", "Completo, sin dejarse nada", "Suena bien", "A tempo"],
    pass: t => `Test superado (objetivo ${t} BPM). Este ejercicio sale del plan.`, fail: t => `Test aún no superado (objetivo ${t} BPM). Se queda una semana más en masterización.`,
    sMaster: "Masterización", sTest: "Test"
  };
  /* tempos */
  const target = ex => Math.round((ex.bpm[0] + (ex.bpm[1] - ex.bpm[0]) * 0.5) / 2) * 2;
  window.cycleTarget = target;
  TEMPO_N.master = L.master; TEMPO_N.test = L.test;
  if(typeof T12P === "object" && T12P.tempo){ T12P.tempo.master = L.sMaster; T12P.tempo.test = L.sTest; }
  const _tf = tempoFor;
  tempoFor = function(ex, mode){
    if(mode === "master"){ const b = bestOf(ex.id); return b ? Math.max(ex.bpm[0], Math.round(b * .9)) : ex.bpm[0]; }
    if(mode === "test") return target(ex);
    return _tf(ex, mode);
  };
  /* sesión: el último día de la semana la masterización es test; los núcleos que no pasaron su test vuelven como refuerzo */
  const curPlan = () => { const h = PlanState.hand, ps = PlanState[h]; return ps && HANDS[h].PLANS[ps.tpl]; };
  const _sb = sessionBlocks;
  sessionBlocks = function(pos){
    const out = _sb(pos), p = curPlan();
    if(!p || pos.deload || !p.phases.some(ph => Object.values(ph.s).some(l => l.some(b => b[2] === "master")))) return out;
    if(pos.dw === p.days) out.forEach(b => { if(b.tempo === "master") b.tempo = "test"; });
    const here = new Set(out.map(b => b.id)), extra = [];
    p.phases.filter(ph => ph.w[1] < pos.week).forEach(ph => Object.values(ph.s).forEach(l => l.forEach(([n, , t]) => {
      if(t !== "master") return;
      const e = HANDS[PlanState.hand].exByName(n) || exById(n); if(!e || here.has(e.id) || extra.some(x => x.id === e.id)) return;
      if(bestOf(e.id) < target(e)) extra.push({id: e.id, min: 3, tempo: "master", reinf: true});
    })));
    return out.concat(extra.slice(0, 2));
  };
  /* las 4 reglas antes de Limpio */
  const box = document.createElement("div");
  box.id = "rules4"; box.className = "rules4";
  box.innerHTML = `<div class="r4t">${L.rulesT}</div>` + L.rules.map((r, i) => `<label><input type="checkbox" id="r4_${i}"> ${r}</label>`).join("");
  const css = document.createElement("style");
  css.textContent = `.rules4{display:grid;gap:6px;padding:10px 12px;border:1px solid var(--line);border-radius:var(--r);background:var(--surface);font-size:14px}
    .rules4 .r4t{font-size:12.5px;color:var(--muted)} #rules4 label{display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;text-align:left!important;gap:10px;margin:0!important;cursor:pointer;color:var(--fg);font-size:14px} #rules4 input{accent-color:var(--green);width:18px!important;height:18px!important;min-width:18px;margin:0!important;padding:0!important;flex:none}`;
  document.head.appendChild(css);
  const qual = $("#mQual"); if(qual) qual.after(box);
  const checks = () => [0,1,2,3].every(i => $("#r4_" + i).checked);
  const _setQ = setQ;
  setQ = function(q){ if(q === 3 && !checks()){ const f = [...box.querySelectorAll("input")].find(c => !c.checked); if(f) f.focus(); _setQ(2); return; } _setQ(q); };
  box.addEventListener("change", () => { if(checks()) _setQ(3); else if(mQ === 3) _setQ(2); });
  const _om = openModal;
  openModal = function(){ _om(); box.querySelectorAll("input").forEach(c => c.checked = false); _setQ(2); };
  /* aviso al registrar un test */
  const _sub = $("#logForm").onsubmit;
  $("#logForm").onsubmit = async e => {
    const ex = exById(S0.cur), it = Session.list.find(x => x.id === ex.id), bpm = +$("#mBpm").value, q = mQ;
    await _sub(e);
    if(it && it.tempo === "test"){ const t = target(ex); Session.note = (q === 3 && bpm >= t) ? L.pass(t) : L.fail(t); if(typeof renderQueue === "function") renderQueue(); }
  };
}

/* ======================= FORMATO PROFESIONAL: la mitad de bloques, el doble de tiempo ======================= */
{
  const EN = window.DS_LANG === "en";
  const L = EN ? {t: "Session format", std: "Standard", pro: "Professional", d0: "More exercises, shorter blocks.", d1: "Half the exercises, double the time on each: the core exercises and the test stay."}
               : {t: "Formato de sesión", std: "Estándar", pro: "Profesional", d0: "Más ejercicios, bloques cortos.", d1: "La mitad de ejercicios y el doble de tiempo en cada uno: se quedan los núcleos y el test."};
  const isPro = () => PREF.sessPro === true;
  /* prioridad: test, masterización, núcleos (los bloques de trabajo más largos), refuerzo, Ambas, calentamiento, ráfaga */
  const rank = b => {
    const e = exById(b.id), base = b.tempo === "test" ? 0 : b.tempo === "master" && !b.reinf ? 1 : b.tempo === "trabajo" ? 2 : b.reinf ? 3 : b.tempo === "lento" ? 5 : b.tempo === "rafaga" ? 6 : 4;
    return base * 100 - b.min + (e && e.h === "A" ? 40 : 0);
  };
  const _sb = sessionBlocks;
  sessionBlocks = function(pos){
    const out = _sb(pos);
    if(!isPro() || out.length < 4) return out;
    const tot = out.reduce((a, b) => a + b.min, 0), keepN = Math.max(2, 2 * Math.round(out.length / 4));
    const keep = new Set(out.map((b, i) => ({b, i, r: rank(b)})).sort((x, y) => x.r - y.r || x.i - y.i).slice(0, keepN).map(x => x.i));
    const kept = out.filter((_, i) => keep.has(i)), ksum = kept.reduce((a, b) => a + b.min, 0);
    let res = kept.map(b => Object.assign({}, b, {min: Math.max(3, Math.round(b.min * tot / ksum))}));
    let diff = tot - res.reduce((a, b) => a + b.min, 0), k = 0;
    while(diff !== 0 && k < 200){ const j = k % res.length; if(diff > 0){ res[j].min++; diff--; } else if(res[j].min > 3){ res[j].min--; diff++; } k++; }
    return res;
  };
  const css = document.createElement("style");
  css.textContent = `.fmt{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 14px}
    .fmt .ft{font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
    .fmt .seg2{display:inline-flex;background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:3px}
    .fmt .seg2 button{font:inherit;font-size:13.5px;border:0;background:none;color:var(--muted);padding:6px 14px;border-radius:999px;cursor:pointer}
    .fmt .seg2 button[aria-pressed="true"]{background:var(--raise);color:var(--fg);box-shadow:0 1px 2px rgba(46,52,64,.12)}
    .fmt .fd{font-size:13px;color:var(--muted);flex-basis:100%}`;
  document.head.appendChild(css);
  const _rp = renderPlan;
  renderPlan = function(){
    _rp();
    const body = $("#planBody"); if(!body || PS().tpl === "libre" || body.querySelector(".fmt")) return;
    const d = document.createElement("div"); d.className = "fmt";
    d.innerHTML = `<span class="ft">${L.t}</span><span class="seg2" role="group" aria-label="${L.t}"><button type="button" data-pro="0" aria-pressed="${!isPro()}">${L.std}</button><button type="button" data-pro="1" aria-pressed="${isPro()}">${L.pro}</button></span><span class="fd">${isPro() ? L.d1 : L.d0}</span>`;
    d.querySelectorAll("[data-pro]").forEach(b => b.onclick = () => {
      PREF.sessPro = b.dataset.pro === "1"; savePrefs();
      if(Session.plan){ const p = HANDS[PlanState.hand].PLANS[PS().tpl]; if(p){ const keep = Session.done; Session.list = sessionBlocks(planPos(p, planDay())); Session.done = new Set([...keep].filter(id => Session.list.some(it => it.id === id))); if(typeof renderQueue === "function") renderQueue(); } }
      renderPlan(); if(typeof renderHome === "function" && !$("#home").hidden) renderHome();
    });
    body.prepend(d);
  };
}

setHand(state.hand && HANDS[state.hand] ? state.hand : "D", true);
select(S0.last[HAND] || (ALL.has(S0.cur) && ALL.get(S0.cur).h === HAND ? S0.cur : EX[0].id));
renderDurs(); playUI("Start"); show("home");
Store.init();
