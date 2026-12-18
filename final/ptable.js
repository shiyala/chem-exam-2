/* Periodic table: a button on every page that opens a full table.
   Tap an element for its name, atomic number, molar mass and electronegativity.
   Self-contained (own styles), so the same file works on the main site and /exam-3. */
(function () {
  if (window.__ptable) return; window.__ptable = true;

  // Z, symbol, name, molar mass (g/mol; [n] = mass number of the longest-lived isotope), Pauling electronegativity ("" = none listed)
  const RAW = `1 H Hydrogen 1.008 2.1|2 He Helium 4.003 |3 Li Lithium 6.94 1.0|4 Be Beryllium 9.012 1.5|5 B Boron 10.81 2.0|6 C Carbon 12.01 2.5|7 N Nitrogen 14.01 3.0|8 O Oxygen 16.00 3.5|9 F Fluorine 19.00 4.0|10 Ne Neon 20.18 |
11 Na Sodium 22.99 0.9|12 Mg Magnesium 24.31 1.2|13 Al Aluminum 26.98 1.5|14 Si Silicon 28.09 1.8|15 P Phosphorus 30.97 2.1|16 S Sulfur 32.07 2.5|17 Cl Chlorine 35.45 3.0|18 Ar Argon 39.95 |
19 K Potassium 39.10 0.8|20 Ca Calcium 40.08 1.0|21 Sc Scandium 44.96 1.3|22 Ti Titanium 47.87 1.5|23 V Vanadium 50.94 1.6|24 Cr Chromium 52.00 1.6|25 Mn Manganese 54.94 1.5|26 Fe Iron 55.85 1.8|27 Co Cobalt 58.93 1.8|28 Ni Nickel 58.69 1.8|29 Cu Copper 63.55 1.9|30 Zn Zinc 65.38 1.6|31 Ga Gallium 69.72 1.6|32 Ge Germanium 72.63 1.8|33 As Arsenic 74.92 2.0|34 Se Selenium 78.97 2.4|35 Br Bromine 79.90 2.8|36 Kr Krypton 83.80 3.0|
37 Rb Rubidium 85.47 0.8|38 Sr Strontium 87.62 1.0|39 Y Yttrium 88.91 1.2|40 Zr Zirconium 91.22 1.4|41 Nb Niobium 92.91 1.6|42 Mo Molybdenum 95.95 1.8|43 Tc Technetium [98] 1.9|44 Ru Ruthenium 101.07 2.2|45 Rh Rhodium 102.91 2.2|46 Pd Palladium 106.42 2.2|47 Ag Silver 107.87 1.9|48 Cd Cadmium 112.41 1.7|49 In Indium 114.82 1.7|50 Sn Tin 118.71 1.8|51 Sb Antimony 121.76 1.9|52 Te Tellurium 127.60 2.1|53 I Iodine 126.90 2.5|54 Xe Xenon 131.29 2.6|
55 Cs Cesium 132.91 0.7|56 Ba Barium 137.33 0.9|57 La Lanthanum 138.91 1.1|58 Ce Cerium 140.12 |59 Pr Praseodymium 140.91 |60 Nd Neodymium 144.24 |61 Pm Promethium [145] |62 Sm Samarium 150.36 |63 Eu Europium 151.96 |64 Gd Gadolinium 157.25 |65 Tb Terbium 158.93 |66 Dy Dysprosium 162.50 |67 Ho Holmium 164.93 |68 Er Erbium 167.26 |69 Tm Thulium 168.93 |70 Yb Ytterbium 173.05 |71 Lu Lutetium 174.97 |
72 Hf Hafnium 178.49 1.3|73 Ta Tantalum 180.95 1.5|74 W Tungsten 183.84 1.7|75 Re Rhenium 186.21 1.9|76 Os Osmium 190.23 2.2|77 Ir Iridium 192.22 2.2|78 Pt Platinum 195.08 2.2|79 Au Gold 196.97 2.4|80 Hg Mercury 200.59 1.9|81 Tl Thallium 204.38 1.8|82 Pb Lead 207.2 1.8|83 Bi Bismuth 208.98 1.9|84 Po Polonium [209] 2.0|85 At Astatine [210] 2.2|86 Rn Radon [222] |
87 Fr Francium [223] 0.7|88 Ra Radium [226] 0.9|89 Ac Actinium [227] 1.1|90 Th Thorium 232.04 |91 Pa Protactinium 231.04 |92 U Uranium 238.03 |93 Np Neptunium [237] |94 Pu Plutonium [244] |95 Am Americium [243] |96 Cm Curium [247] |97 Bk Berkelium [247] |98 Cf Californium [251] |99 Es Einsteinium [252] |100 Fm Fermium [257] |101 Md Mendelevium [258] |102 No Nobelium [259] |103 Lr Lawrencium [262] |
104 Rf Rutherfordium [267] |105 Db Dubnium [268] |106 Sg Seaborgium [269] |107 Bh Bohrium [270] |108 Hs Hassium [277] |109 Mt Meitnerium [278] |110 Ds Darmstadtium [281] |111 Rg Roentgenium [282] |112 Cn Copernicium [285] |113 Nh Nihonium [286] |114 Fl Flerovium [289] |115 Mc Moscovium [290] |116 Lv Livermorium [293] |117 Ts Tennessine [294] |118 Og Oganesson [294] `;
  const EL = RAW.replace(/\n/g, "").split("|").map(s => { const [z, sym, name, mass, en] = s.trim().split(" "); return { z: +z, sym, name, mass, en: en || "" }; });

  // grid position: period (row) and group (column); lanthanides/actinides go in rows 9 and 10
  function pos(z) {
    if (z === 1) return [1, 1]; if (z === 2) return [1, 18];
    const starts = [[3, 2], [11, 3], [19, 4], [37, 5], [55, 6], [87, 7]];
    if (z >= 57 && z <= 71) return [9, z - 57 + 3];
    if (z >= 89 && z <= 103) return [10, z - 89 + 3];
    let p = 2, s = 3; for (const [a, b] of starts) if (z >= a) { s = a; p = b; }
    const i = z - s;
    if (p <= 3) return [p, i < 2 ? i + 1 : i + 11];
    if (p <= 5) return [p, i + 1];
    // periods 6 and 7: f-block removed from the main body
    if (i < 2) return [p, i + 1];
    return [p, i - 14 + 1];
  }
  function block(z) {
    const [r, c] = pos(z);
    if (r >= 9) return "f";
    if (z === 2 || c <= 2) return "s";
    if (c >= 13) return "p";
    return "d";
  }

  const css = `
.pt-fab { position: fixed; right: 20px; bottom: calc(140px + env(safe-area-inset-bottom)); z-index: 40; width: 48px; height: 48px; border-radius: 12px; border: 1px solid var(--border, #ddd); background: var(--surface, #fff); color: var(--text, #111); box-shadow: 0 4px 14px rgba(0,0,0,.18); cursor: pointer; display: grid; place-items: center; padding: 0; font: inherit; }
.pt-fab:focus-visible { outline: 3px solid var(--accent, #2f5bd3); outline-offset: 2px; }
.pt-fab .pt-fab-z { position: absolute; top: 4px; left: 6px; font-size: 10px; line-height: 1; color: var(--muted, #666); }
.pt-fab .pt-fab-s { font-weight: 700; font-size: 18px; line-height: 1; margin-top: 4px; }
.pt-fab[hidden], .pt-over[hidden] { display: none; }
.pt-over { position: fixed; inset: 0; z-index: 60; background: rgba(0,0,0,.45); display: flex; align-items: flex-end; justify-content: center; }
.pt-box { background: var(--surface, #fff); color: var(--text, #111); width: 100%; max-width: 1100px; max-height: 92vh; max-height: 92dvh; border-radius: 16px 16px 0 0; display: flex; flex-direction: column; box-shadow: 0 -6px 24px rgba(0,0,0,.25); padding-bottom: env(safe-area-inset-bottom); }
@media (min-width: 720px) { .pt-over { align-items: center; padding: 16px; } .pt-box { border-radius: 16px; } }
.pt-top { display: flex; align-items: center; gap: 8px; padding: 10px 12px; border-bottom: 1px solid var(--border, #ddd); flex-wrap: wrap; }
.pt-top h2 { font-size: 1rem; margin: 0; flex: 1 1 auto; }
.pt-find { flex: 1 1 160px; max-width: 260px; font: inherit; font-size: 16px; padding: 6px 10px; border: 1px solid var(--border, #ddd); border-radius: 8px; background: var(--bg, #fff); color: var(--text, #111); }
.pt-x { border: 1px solid var(--border, #ddd); background: var(--surface-2, #eee); color: var(--text, #111); border-radius: 8px; min-width: 40px; height: 36px; font: inherit; font-size: 18px; cursor: pointer; }
.pt-info { padding: 8px 12px; min-height: 44px; font-size: .95rem; border-bottom: 1px solid var(--border, #ddd); display: flex; flex-wrap: wrap; gap: 4px 14px; align-items: baseline; }
.pt-info b.pt-big { font-size: 1.35rem; }
.pt-info .pt-dim { color: var(--muted, #666); }
.pt-scroll { overflow: auto; padding: 10px 12px 14px; -webkit-overflow-scrolling: touch; }
.pt-grid { display: grid; grid-template-columns: repeat(18, minmax(44px, 1fr)); grid-template-rows: repeat(7, auto) 10px auto auto; gap: 3px; min-width: 846px; }
.pt-cell { border: 1px solid var(--border, #ddd); border-radius: 6px; padding: 2px 3px 3px; text-align: center; cursor: pointer; font: inherit; color: var(--text, #111); background: var(--surface-2, #f3f3f3); line-height: 1.1; min-height: 48px; display: flex; flex-direction: column; justify-content: center; }
.pt-cell .pt-z { font-size: 10px; color: var(--muted, #666); }
.pt-cell .pt-s { font-weight: 700; font-size: 16px; }
.pt-cell .pt-m { font-size: 9.5px; color: var(--muted, #666); white-space: nowrap; }
.pt-cell.b-s { background: color-mix(in srgb, var(--accent, #2f5bd3) 16%, var(--surface, #fff)); }
.pt-cell.b-p { background: color-mix(in srgb, var(--good, #1f7a45) 16%, var(--surface, #fff)); }
.pt-cell.b-d { background: color-mix(in srgb, var(--warn, #8a5a00) 16%, var(--surface, #fff)); }
.pt-cell.b-f { background: color-mix(in srgb, var(--bad, #b3261e) 12%, var(--surface, #fff)); }
.pt-cell.on { outline: 3px solid var(--accent, #2f5bd3); outline-offset: 0; }
.pt-cell.dim { opacity: .25; }
.pt-cell:focus-visible { outline: 3px solid var(--text, #111); }
.pt-gap { font-size: 10px; color: var(--muted, #666); display: flex; align-items: center; justify-content: center; text-align: center; border: 1px dashed var(--border, #ddd); border-radius: 6px; }
.pt-lab { font-size: 10px; color: var(--muted, #666); display: flex; align-items: flex-end; justify-content: center; }
.pt-legend { display: flex; flex-wrap: wrap; gap: 6px 12px; font-size: .8rem; color: var(--muted, #666); padding: 8px 12px 0; }
.pt-legend i { display: inline-block; width: 12px; height: 12px; border-radius: 3px; vertical-align: -2px; margin-right: 4px; border: 1px solid var(--border, #ddd); }
body.pt-open { overflow: hidden; }
@media print { .pt-fab, .pt-over { display: none !important; } }`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  const mk = (tag, attrs, html) => { const e = document.createElement(tag); for (const k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; };
  const unit = m => m.startsWith("[") ? m + " (mass number)" : m + " g/mol";

  const fab = mk("button", { class: "pt-fab", type: "button", "aria-label": "Open periodic table", title: "Periodic table" }, '<span class="pt-fab-z">26</span><span class="pt-fab-s">Fe</span>');
  const over = mk("div", { class: "pt-over", hidden: "" });
  const box = mk("div", { class: "pt-box", role: "dialog", "aria-modal": "true", "aria-label": "Periodic table" });
  const top = mk("div", { class: "pt-top" }, "<h2>Periodic table</h2>");
  const find = mk("input", { class: "pt-find", type: "search", placeholder: "Find: Fe, iron, 26", "aria-label": "Find an element by symbol, name or number", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
  const x = mk("button", { class: "pt-x", type: "button", "aria-label": "Close periodic table" }, "×");
  top.append(find, x);
  const info = mk("div", { class: "pt-info", "aria-live": "polite" }, '<span class="pt-dim">Tap an element for its name, molar mass and electronegativity.</span>');
  const legend = mk("div", { class: "pt-legend" }, '<span><i class="b-s" style="background:color-mix(in srgb,var(--accent,#2f5bd3) 16%,var(--surface,#fff))"></i>s block</span><span><i style="background:color-mix(in srgb,var(--good,#1f7a45) 16%,var(--surface,#fff))"></i>p block</span><span><i style="background:color-mix(in srgb,var(--warn,#8a5a00) 16%,var(--surface,#fff))"></i>d block</span><span><i style="background:color-mix(in srgb,var(--bad,#b3261e) 12%,var(--surface,#fff))"></i>f block</span><span>Masses in g/mol; [ ] = mass number. Electronegativity is Pauling.</span>');
  const scroll = mk("div", { class: "pt-scroll" });
  const grid = mk("div", { class: "pt-grid" });
  const cells = {};
  EL.forEach(e => {
    const [r, c] = pos(e.z);
    const b = mk("button", { class: "pt-cell b-" + block(e.z), type: "button", "aria-label": e.name + ", " + e.z + ", " + unit(e.mass), style: `grid-row:${r};grid-column:${c}` },
      `<span class="pt-z">${e.z}</span><span class="pt-s">${e.sym}</span><span class="pt-m">${e.mass}</span>`);
    b.addEventListener("click", () => pick(e));
    cells[e.z] = b; grid.appendChild(b);
  });
  grid.appendChild(mk("div", { class: "pt-gap", style: "grid-row:6;grid-column:3" }, "57–71"));
  grid.appendChild(mk("div", { class: "pt-gap", style: "grid-row:7;grid-column:3" }, "89–103"));
  scroll.appendChild(grid);
  box.append(top, info, legend, scroll);
  over.appendChild(box);

  function period(z) { const r = pos(z)[0]; return r === 9 ? 6 : r === 10 ? 7 : r; }
  function group(z) { const [r, c] = pos(z); return r >= 9 ? null : c; }
  function pick(e) {
    Object.values(cells).forEach(c => c.classList.remove("on"));
    cells[e.z].classList.add("on");
    const g = group(e.z);
    info.innerHTML = `<b class="pt-big">${e.sym}</b><b>${e.name}</b><span>Z = ${e.z}</span><span><b>${unit(e.mass)}</b></span>` +
      `<span>EN ${e.en || "—"}</span><span class="pt-dim">period ${period(e.z)}${g ? ", group " + g : ""}, ${block(e.z)} block</span>`;
  }
  find.addEventListener("input", () => {
    const q = find.value.trim().toLowerCase();
    let hit = null;
    EL.forEach(e => {
      const m = !q || e.sym.toLowerCase() === q || e.name.toLowerCase().startsWith(q) || String(e.z) === q || (q.length > 1 && e.sym.toLowerCase().startsWith(q));
      cells[e.z].classList.toggle("dim", !!q && !m);
      if (q && m && !hit) hit = e;
    });
    const exact = EL.find(e => e.sym.toLowerCase() === q || String(e.z) === q || e.name.toLowerCase() === q);
    if (exact || hit) { const e = exact || hit; pick(e); cells[e.z].scrollIntoView({ block: "nearest", inline: "center" }); }
  });
  find.addEventListener("keydown", ev => { if (ev.key === "Enter") find.blur(); });

  let lastFocus = null;
  function open() { lastFocus = document.activeElement; over.hidden = false; fab.hidden = true; document.body.classList.add("pt-open"); x.focus(); }
  function close() { over.hidden = true; fab.hidden = false; document.body.classList.remove("pt-open"); if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {} }
  fab.addEventListener("click", open);
  x.addEventListener("click", close);
  over.addEventListener("click", ev => { if (ev.target === over) close(); });
  document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !over.hidden) close(); });

  function mount() { document.body.append(fab, over); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
  window.PTABLE = { open, close, EL, pos };
})();
