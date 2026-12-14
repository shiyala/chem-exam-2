/* Printable mock exam: 20 hard questions generated on the spot from a seed.
   The seed sits in the address (#mock/<seed>), so the same exam and answer key come back on reload or print. */
(function () {
  "use strict";

  /* ---------- seeded random ---------- */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  let rng = Math.random;
  const ri = (a, b) => a + Math.floor(rng() * (b - a + 1));
  const pk = arr => arr[Math.floor(rng() * arr.length)];
  const sh = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // keeps its decimals when printed (98.0 stays "98.0") but still does arithmetic as a number
  class NF extends Number { constructor(v, dp) { super(v); this.dp = dp; } toString() { return this.valueOf().toFixed(this.dp); } }
  const nice = (a, b, dp) => new NF(Number((a + rng() * (b - a)).toFixed(dp)), dp);
  const minus = t => String(t).replace(/(^|[\s(=×:;,>])-(\d)/g, "$1−$2");

  /* ---------- numbers ---------- */
  function fmt(x, sf = 3) {
    if (!isFinite(x)) return String(x);
    const a = Math.abs(x);
    if (a !== 0 && (a >= 1e5 || a < 1e-3)) {
      let e = Math.floor(Math.log10(a));
      let ms = (x / Math.pow(10, e)).toPrecision(sf);
      if (Math.abs(parseFloat(ms)) >= 10) { e += 1; ms = (x / Math.pow(10, e)).toPrecision(sf); }
      return ms + " × 10^" + e;
    }
    const s = x.toPrecision(sf);
    return s.includes("e") ? String(Number(s)) : s;
  }
  const R_ATM = 0.08206, R_J = 8.314, NA = 6.022e23;
  const K = c => c + 273.15;
  const kelvinStr = c => `${c} °C + 273.15 = ${fmt(K(c), 5)} K`;

  /* ---------- data ---------- */
  const EN = { H: 2.1, Li: 1.0, Na: 0.9, K: 0.8, Cs: 0.7, Mg: 1.2, Ca: 1.0, Ba: 0.9, Al: 1.5, B: 2.0, C: 2.5, N: 3.0, O: 3.5, F: 4.0, Si: 1.8, P: 2.1, S: 2.5, Cl: 3.0, Br: 2.8, I: 2.5 };
  const GASES = {
    H2: 2.016, He: 4.003, CH4: 16.04, NH3: 17.03, Ne: 20.18, N2: 28.02, O2: 32.00, Ar: 39.95, CO2: 44.01,
    SO2: 64.07, Cl2: 70.90, Kr: 83.80, Xe: 131.3, C4H10: 58.12, C2H6: 30.07, H2S: 34.08, HCl: 36.46, NO2: 46.01, SF6: 146.1
  };
  const ID_SET = ["CH4", "NH3", "Ne", "N2", "O2", "Ar", "CO2", "SO2", "Cl2", "Kr", "C4H10", "Xe", "H2S", "SF6"];
  const WATER_VP = { 20: 17.5, 21: 18.7, 22: 19.8, 23: 21.1, 24: 22.4, 25: 23.8, 26: 25.2, 27: 26.7, 28: 28.3 };

  /* ---------- question generators ----------
     Each returns { ch, topic, q, space, key }. q and key use the site's {Formula} notation. */

  // Ch 6: isoelectronic radii, an ionization-energy exception and a diagonal ranking
  function gTrends() {
    const iso = pk([
      { n: 10, s: [["O^2−", 8], ["F^−", 9], ["Na^+", 11], ["Mg^2+", 12], ["Al^3+", 13]] },
      { n: 18, s: [["S^2−", 16], ["Cl^−", 17], ["K^+", 19], ["Ca^2+", 20]] }
    ]);
    const four = sh(iso.s).slice(0, 4);
    const isoAns = four.slice().sort((a, b) => b[1] - a[1]).map(x => `{${x[0]}}`).join(" < ");
    const exc = pk([
      ["Be", "B", "B's outer electron is in a 2p orbital, higher in energy and shielded by the 2s pair, so it comes off more easily"],
      ["N", "O", "O's fourth 2p electron is paired in an orbital that already holds one; the repulsion makes it easier to remove"],
      ["Mg", "Al", "Al's outer electron is in a 3p orbital, higher in energy and shielded by the 3s pair"],
      ["P", "S", "S has a paired 3p electron; the repulsion between the pair makes it easier to remove"]
    ]);
    const pair = sh([exc[0], exc[1]]);
    const P = { 2: ["Li", "Be", "B", "C", "N", "O", "F"], 3: ["Na", "Mg", "Al", "Si", "P", "S", "Cl"], 4: ["K", "Ca", "Ga", "Ge", "As", "Se", "Br"], 5: ["Rb", "Sr", "In", "Sn", "Sb", "Te", "I"] };
    let gi;
    do { gi = [ri(0, 6)]; for (let i = 1; i < 4; i++) gi.push(ri(0, gi[i - 1])); }
    while (gi[1] === 2 && gi[2] === 2); // Ga is smaller than Al and has a slightly higher IE: leave that pair out
    const atoms = [2, 3, 4, 5].map((p, i) => P[p][gi[i]]); // each one is lower and no further right: radius grows
    const byIE = rng() < 0.5;
    const ans = byIE ? atoms.slice().reverse().join(" < ") : atoms.join(" < ");
    return {
      ch: "Ch 6", topic: "Periodic trends", space: 4,
      q: `(a) Arrange in order of increasing radius: ${sh(four).map(x => `{${x[0]}}`).join(", ")}. Explain in one sentence.<br>
(b) Which has the higher first ionization energy, ${pair[0]} or ${pair[1]}? Explain why this pair breaks the usual trend across a period.<br>
(c) Arrange in order of increasing <b>${byIE ? "first ionization energy" : "atomic radius"}</b>: ${sh(atoms).join(", ")}.`,
      key: `(a) <b>${isoAns}</b>. All have ${iso.n} electrons, so the one with the most protons pulls them in hardest and is smallest.<br>
(b) <b>${exc[0]}</b>. ${exc[2]}.<br>
(c) <b>${ans}</b>. Each one in this set is lower on the table and not further right than the one before it, so ${byIE ? "ionization energy drops" : "radius grows"} from ${atoms[0]} to ${atoms[3]}.`
    };
  }

  // Ch 6: ion vs atom size and electronegativity order
  function gTrends2() {
    const pairs = sh([
      ["Na", "Na^+", "Na", "the cation lost its whole 3s shell"], ["Cl", "Cl^−", "Cl^−", "the extra electron adds repulsion with the same 17 protons"],
      ["Fe^2+", "Fe^3+", "Fe^2+", "fewer electrons for the same 26 protons makes Fe³⁺ smaller"], ["S", "S^2−", "S^2−", "two extra electrons, same 16 protons"],
      ["Mg", "Mg^2+", "Mg", "Mg²⁺ lost its 3s shell"], ["O^2−", "F^−", "O^2−", "same 10 electrons, O has fewer protons"],
      ["K^+", "Cl^−", "Cl^−", "same 18 electrons, Cl has fewer protons"], ["Li^+", "Na^+", "Na^+", "Na⁺ has one more shell"]
    ]).slice(0, 3);
    const sets = [["Na", "Al", "P", "Cl"], ["K", "Mg", "C", "O"], ["Ca", "Si", "N", "F"], ["Cs", "Ca", "S", "O"], ["Li", "B", "Br", "F"], ["K", "Al", "S", "N"], ["Na", "Mg", "I", "Cl"]];
    const set = pk(sets);
    const order = set.slice().sort((a, b) => EN[a] - EN[b]);
    return {
      ch: "Ch 6", topic: "Ion size and electronegativity", space: 3.5,
      q: `(a) In each pair, circle the larger species and give the reason: ${pairs.map(p => `{${p[0]}} or {${p[1]}}`).join("; ")}.<br>
(b) Without a table, arrange in order of increasing electronegativity: ${sh(set).join(", ")}. Which pair of these would form the most ionic bond?`,
      key: `(a) ${pairs.map(p => `<b>{${p[2]}}</b> (${p[3]})`).join("; ")}.<br>
(b) <b>${order.join(" < ")}</b> (Pauling: ${order.map(x => x + " " + EN[x].toFixed(1)).join(", ")}). Electronegativity grows up and to the right. The most ionic bond is between the two ends: <b>${order[0]} and ${order[3]}</b> (ΔEN = ${(EN[order[3]] - EN[order[0]]).toFixed(1)}).`
    };
  }

  // Ch 7: bond type from ΔEN
  function gBonds() {
    const pool = [["H", "H"], ["C", "S"], ["N", "Cl"], ["C", "I"], ["Br", "Cl"], ["C", "Br"], ["N", "H"], ["O", "H"], ["C", "O"], ["C", "N"], ["C", "F"], ["H", "Cl"], ["S", "O"], ["P", "Cl"], ["Si", "O"], ["Al", "Cl"], ["Si", "Cl"], ["N", "O"], ["S", "F"], ["H", "Br"],
      ["Na", "Cl"], ["K", "F"], ["Mg", "O"], ["Ca", "Cl"], ["Li", "F"], ["Al", "F"], ["Cs", "F"], ["Na", "O"]];
    const d = b => Math.round(Math.abs(EN[b[0]] - EN[b[1]]) * 10) / 10;
    const cls = x => x < 0.4 ? "nonpolar covalent" : x <= 1.8 ? "polar covalent" : "ionic";
    let pickd;
    for (let t = 0; t < 200; t++) {
      const s = sh(pool).slice(0, 4);
      const ds = s.map(d);
      const cl = new Set(ds.map(cls));
      if (new Set(ds).size === 4 && cl.size === 3 && !ds.some(x => x === 0.4 || x === 1.8)) { pickd = s; break; }
    }
    const sorted = pickd.slice().sort((a, b) => d(a) - d(b));
    const polar = sorted.filter(b => cls(d(b)) === "polar covalent").pop();
    const neg = EN[polar[0]] > EN[polar[1]] ? polar[0] : polar[1], pos = neg === polar[0] ? polar[1] : polar[0];
    const ens = [...new Set(pickd.flat())].sort();
    return {
      ch: "Ch 7", topic: "Bond type and polarity", space: 3,
      q: `Electronegativities: ${ens.map(x => x + " " + EN[x].toFixed(1)).join(", ")}.<br>
(a) Classify each bond as nonpolar covalent, polar covalent or ionic: ${pickd.map(b => b.join("–")).join(", ")}.<br>
(b) Arrange the four in order of increasing bond polarity.<br>
(c) For the most polar <i>covalent</i> bond, show which atom carries δ+ and which carries δ−.`,
      key: `(a) ${pickd.map(b => `${b.join("–")}: ΔEN = ${d(b).toFixed(1)}, <b>${cls(d(b))}</b>`).join("; ")}. (Below 0.4 nonpolar, 0.4 to 1.8 polar, above 1.8 ionic.)<br>
(b) <b>${sorted.map(b => b.join("–")).join(" < ")}</b>.<br>
(c) ${polar.join("–")}: <b>${neg} is δ−</b> (higher EN), <b>${pos} is δ+</b>.`
    };
  }

  // Ch 7: lattice energy ranking
  function gLattice() {
    const LE = { LiCl: 853, NaCl: 786, KCl: 715, LiF: 1036, NaF: 923, KF: 821, NaBr: 747, NaI: 704, KBr: 682, KI: 649, MgO: 3795, CaO: 3414, SrO: 3217, BaO: 3029 };
    let set;
    if (rng() < 0.5) { const x = pk(["F", "Cl"]); set = ["Li", "Na", "K"].map(c => c + x); }
    else { const c = pk(["Na", "K"]); set = sh(["F", "Cl", "Br", "I"]).slice(0, 3).map(x => c + x); }
    set = set.concat([pk(["MgO", "CaO", "SrO", "BaO"])]);
    const order = set.slice().sort((a, b) => LE[a] - LE[b]);
    return {
      ch: "Ch 7", topic: "Lattice energy", space: 2.5,
      q: `(a) Arrange in order of increasing lattice energy (magnitude): ${sh(set).map(x => `{${x}}`).join(", ")}.<br>
(b) Which of the two factors, ion charge or ion size, decides most of this order? Which compound would have the highest melting point?`,
      key: `(a) <b>${order.map(x => `{${x}}`).join(" < ")}</b> (about ${order.map(x => LE[x]).join(", ")} kJ/mol).<br>
(b) <b>Charge</b> matters most: the oxide has 2+ and 2− ions, so its lattice energy is about four times bigger. Among ions with the same charges, smaller ions sit closer and hold tighter. Highest melting point: <b>{${order[3]}}</b>.`
    };
  }

  // Ch 7: Lewis structures, formal charge, resonance
  const LEWIS = [
    { f: "NO3^−", ve: 24, s: "N in the center, one N=O and two N–O; each single-bonded O has 3 lone pairs", fc: "N +1, O(double) 0, each O(single) −1; sum −1", c: ["How many equivalent resonance structures?", "3"] },
    { f: "CO3^2−", ve: 24, s: "C in the center, one C=O and two C–O", fc: "C 0, O(double) 0, each O(single) −1; sum −2", c: ["How many equivalent resonance structures?", "3"] },
    { f: "O3", ve: 18, s: "O–O=O, the central O has one lone pair", fc: "central O +1, O(double) 0, O(single) −1; sum 0", c: ["How many equivalent resonance structures?", "2"] },
    { f: "NO2^−", ve: 18, s: "N in the center with one lone pair, one N=O and one N–O", fc: "N 0, O(double) 0, O(single) −1; sum −1", c: ["How many equivalent resonance structures?", "2"] },
    { f: "SO3^2−", ve: 26, s: "S in the center with one lone pair, one S=O and two S–O (S expands to bring its formal charge to 0)", fc: "S 0, O(double) 0, each O(single) −1; sum −2", c: ["How many equivalent resonance structures?", "3"] },
    { f: "SO4^2−", ve: 32, s: "S in the center, two S=O and two S–O (S expands to bring its formal charge to 0)", fc: "S 0, each O(double) 0, each O(single) −1; sum −2", c: ["How many equivalent resonance structures?", "6"] },
    { f: "PO4^3−", ve: 32, s: "P in the center, one P=O and three P–O (P expands to bring its formal charge to 0)", fc: "P 0, O(double) 0, each O(single) −1; sum −3", c: ["How many equivalent resonance structures?", "4"] },
    { f: "ClO4^−", ve: 32, s: "Cl in the center, three Cl=O and one Cl–O (Cl expands to bring its formal charge to 0)", fc: "Cl 0, each O(double) 0, O(single) −1; sum −1", c: ["How many equivalent resonance structures?", "4"] },
    { f: "ClO3^−", ve: 26, s: "Cl in the center with one lone pair, two Cl=O and one Cl–O", fc: "Cl 0, each O(double) 0, O(single) −1; sum −1", c: ["How many equivalent resonance structures?", "3"] },
    { f: "HCO2^−", ve: 18, s: "C in the center bonded to H, one C=O and one C–O (formate ion)", fc: "C 0, H 0, O(double) 0, O(single) −1; sum −1", c: ["How many equivalent resonance structures?", "2"] },
    { f: "HNO3", ve: 24, s: "H–O–N, with N bonded to one more O by a double bond and one by a single bond", fc: "N +1, O(H) 0, O(double) 0, O(single) −1; sum 0", c: ["How many resonance structures (move the N=O)?", "2"] },
    { f: "BF4^−", ve: 32, s: "B in the center with four single B–F bonds, each F with 3 lone pairs", fc: "B −1, each F 0; sum −1", c: ["Is B's octet complete here, and what is unusual about where the negative charge sits?", "Yes, 8 electrons; the −1 sits on B even though F is more electronegative, because every atom has an octet"] },
    { f: "BF3", ve: 24, s: "B in the center with three single B–F bonds and no lone pair; B has only 6 electrons", fc: "B 0, each F 0; sum 0", c: ["Why don't you add a B=F double bond to give B an octet?", "A B=F bond would put +1 on F and −1 on B; boron is fine with 6 electrons"] },
    { f: "SCN^−", ve: 16, s: "[N=C=S]⁻: N and S each with 2 lone pairs", fc: "N −1, C 0, S 0; sum −1", c: ["Draw the other two structures (N≡C–S and N–C≡S) with formal charges and say why the first is best.", "N≡C–S: N 0, C 0, S −1; N–C≡S: N −2, C 0, S +1. N=C=S is best because the −1 sits on N, the more electronegative of N and S"] },
    { f: "OCN^−", ve: 16, s: "[O–C≡N]⁻: O with 3 lone pairs, N with 1", fc: "O −1, C 0, N 0; sum −1", c: ["Draw O=C=N and O≡C–N with formal charges and say why the first is best.", "O=C=N: O 0, C 0, N −1; O≡C–N: O +1, C 0, N −2. O–C≡N is best because the −1 sits on O, the most electronegative atom"] },
    { f: "N2O", ve: 16, s: "N≡N–O with N–N–O order: terminal N has 1 lone pair, O has 3", fc: "terminal N 0, central N +1, O −1; sum 0", c: ["Draw N=N=O and N–N≡O with formal charges and say which of the three is best.", "N=N=O: −1, +1, 0; N–N≡O: −2, +1, +1. N≡N–O is best: the −1 is on O, the most electronegative atom"] },
    { f: "CO", ve: 10, s: "C≡O with one lone pair on each atom", fc: "C −1, O +1; sum 0", c: ["Why is this the best structure even though O ends up +1?", "It is the only one that gives both atoms an octet; octets come before formal charge"] },
    { f: "H3O^+", ve: 8, s: "O in the center with three O–H bonds and one lone pair", fc: "O +1, each H 0; sum +1", c: ["Electron-domain and molecular geometry of the O?", "4 domains: tetrahedral electron domains, trigonal pyramidal shape"] }
  ];
  function gLewis(used) {
    const L = sh(LEWIS).find(x => !used.has(x.f)); used.add(L.f);
    return {
      ch: "Ch 7", topic: "Lewis structure and formal charge", space: 5,
      q: `For {${L.f}}:<br>(a) How many valence electrons are in the Lewis structure?<br>(b) Draw the best Lewis structure, with every lone pair, and write the formal charge on every atom.<br>(c) ${L.c[0]}<br>(d) Show that your formal charges add up to the charge on the species.`,
      key: `(a) <b>${L.ve}</b>.<br>(b) ${L.s}. Formal charges: <b>${L.fc}</b>.<br>(c) <b>${L.c[1]}</b>.<br>(d) The sum matches the overall charge of {${L.f}}.`
    };
  }

  // Ch 7 + 8: VSEPR for two species
  const ANGLE = {
    "linear": "180°", "trigonal planar": "120°", "tetrahedral": "109.5°", "trigonal pyramidal": "less than 109.5° (about 107°)",
    "trigonal bipyramidal": "90°, 120° and 180°", "seesaw": "less than 90° and less than 120°", "T-shaped": "less than 90°",
    "octahedral": "90° and 180°", "square pyramidal": "less than 90°", "square planar": "90° and 180°"
  };
  const angleOf = s => s[4] === "bent" ? (s[2] === 3 ? "less than 120° (about 117°)" : "less than 109.5° (about 104.5°)") : s[4] === "linear" ? "180°" : ANGLE[s[4]];
  function gVsepr(used) {
    const SP = (typeof SPECIES !== "undefined" ? SPECIES : []).filter(s => s[5] !== null && !used.has(s[0]));
    const lp = sh(SP.filter(s => s[2] >= 3 && s[2] <= 4 && s[3] !== s[4] && s[6] !== "ion (neither)"));
    const hv = sh(SP.filter(s => s[2] >= 5 && s[3] !== s[4]));
    const pair = [lp[0], hv[0]];
    pair.forEach(s => used.add(s[0]));
    const line = s => `{${s[0]}}: <b>${s[2]}</b> domains (${s[2] - lonePairs(s)} bonded, ${lonePairs(s)} lone pair${lonePairs(s) === 1 ? "" : "s"}); electron-domain geometry <b>${s[3]}</b>; molecular geometry <b>${s[4]}</b>; angle <b>${angleOf(s)}</b>; hybridization <b>${s[5]}</b>; <b>${s[6]}</b>.`;
    return {
      ch: "Ch 7", topic: "VSEPR, hybridization and polarity", space: 5,
      q: `For each of {${pair[0][0]}} and {${pair[1][0]}}, draw the Lewis structure and give: the number of electron domains on the central atom, the electron-domain geometry, the molecular geometry, the ideal bond angle(s), the hybridization of the central atom by Dr. Butler's rule, and whether the molecule is polar.`,
      key: pair.map(line).join("<br>") + "<br>Hypervalent central atoms (more than 4 domains) get no hybridization label in this class."
    };
  }
  function lonePairs(s) {
    const bonded = { "linear": 2, "bent": 2, "trigonal planar": 3, "trigonal pyramidal": 3, "T-shaped": 3, "tetrahedral": 4, "seesaw": 4, "square planar": 4, "trigonal bipyramidal": 5, "square pyramidal": 5, "octahedral": 6 }[s[4]];
    if (s[4] === "linear" && s[2] === 5) return 3;
    return s[2] - bonded;
  }

  // Ch 8: σ/π count and hybridization in a molecule with several centers
  const ORG = [
    { f: "CH2=CH–C≡N (acrylonitrile)", s: 6, p: 3, h: "C1 (the CH2) sp², C2 (the CH) sp², C3 (bonded to N) sp" },
    { f: "CH3–C≡CH (propyne)", s: 6, p: 2, h: "C1 (the CH3) sp³, C2 sp, C3 sp" },
    { f: "CH3–COOH (acetic acid: CH3–C(=O)–O–H)", s: 7, p: 1, h: "the CH3 carbon sp³, the C=O carbon sp², the O of the O–H sp³" },
    { f: "(CH3)2C=O (acetone)", s: 9, p: 1, h: "each CH3 carbon sp³, the C=O carbon sp²" },
    { f: "H2N–CH2–COOH (glycine: H2N–CH2–C(=O)–O–H)", s: 9, p: 1, h: "N sp³, the CH2 carbon sp³, the C=O carbon sp², the O of the O–H sp³" },
    { f: "CH3–N=C=O (methyl isocyanate)", s: 6, p: 2, h: "the CH3 carbon sp³, N sp² (2 bonds + 1 lone pair), the middle C sp" },
    { f: "CH2=CH–CH=CH2 (butadiene)", s: 9, p: 2, h: "all four carbons sp²" },
    { f: "O=CH–CH2–C≡N", s: 7, p: 3, h: "C1 (the CHO) sp², C2 (the CH2) sp³, C3 (bonded to N) sp" },
    { f: "CH3–C≡N (acetonitrile)", s: 5, p: 2, h: "the CH3 carbon sp³, the C≡N carbon sp" },
    { f: "HC≡C–CH=CH2 (vinylacetylene)", s: 7, p: 3, h: "the two C≡C carbons sp, the two C=C carbons sp²" },
    { f: "CH3–CH=CH–CHO (crotonaldehyde: CH3–CH=CH–CH=O)", s: 10, p: 2, h: "the CH3 carbon sp³, the other three carbons sp²" }
  ];
  function gSigmaPi() {
    const m = pk(ORG);
    return {
      ch: "Ch 8", topic: "σ and π bonds, hybridization", space: 4,
      q: `For ${m.f.replace(/([A-Z][a-z]?)(\d)/g, "$1<sub>$2</sub>")}:<br>(a) Draw the full Lewis structure, with lone pairs.<br>(b) How many σ bonds and how many π bonds are in the molecule?<br>(c) Give the hybridization of each carbon${/N/.test(m.h) && /N sp/.test(m.h) ? " and of N" : ""}${/O of the O–H/.test(m.h) ? " and of the O in the O–H" : ""}.<br>(d) Which kind of overlap makes a π bond, and why can't a molecule rotate around a double bond?`,
      key: `(b) <b>${m.s} σ and ${m.p} π</b>. Every single bond is 1 σ; a double bond is 1 σ + 1 π; a triple bond is 1 σ + 2 π.<br>(c) <b>${m.h}</b>. Count electron domains: 4 = sp³, 3 = sp², 2 = sp.<br>(d) <b>Side-by-side overlap of unhybridized p orbitals</b>, above and below the bond axis. Turning one end would pull the p orbitals out of line and break the π bond.`
    };
  }

  // Ch 7: bond enthalpy and heat for a given mass
  const BOND_D = { "C–H": 413, "C–C": 348, "C=C": 614, "O=O": 495, "C=O (in CO2)": 799, "O–H": 463, "H–H": 436, "Cl–Cl": 242, "H–Cl": 431, "N≡N": 941, "N–H": 391, "C–Cl": 328 };
  const RXN = [
    { eq: "{CH4}(g) + 2 {O2}(g) → {CO2}(g) + 2 {H2O}(g)", br: [["C–H", 4], ["O=O", 2]], fo: [["C=O (in CO2)", 2], ["O–H", 4]], x: "CH4", nx: 1, M: 16.04 },
    { eq: "{H2}(g) + {Cl2}(g) → 2 {HCl}(g)", br: [["H–H", 1], ["Cl–Cl", 1]], fo: [["H–Cl", 2]], x: "Cl2", nx: 1, M: 70.90 },
    { eq: "{N2}(g) + 3 {H2}(g) → 2 {NH3}(g)", br: [["N≡N", 1], ["H–H", 3]], fo: [["N–H", 6]], x: "H2", nx: 3, M: 2.016 },
    { eq: "{C2H4}(g) + {H2}(g) → {C2H6}(g)", br: [["C=C", 1], ["C–H", 4], ["H–H", 1]], fo: [["C–C", 1], ["C–H", 6]], x: "C2H4", nx: 1, M: 28.05 },
    { eq: "{CH4}(g) + {Cl2}(g) → {CH3Cl}(g) + {HCl}(g)", br: [["C–H", 4], ["Cl–Cl", 1]], fo: [["C–H", 3], ["C–Cl", 1], ["H–Cl", 1]], x: "CH4", nx: 1, M: 16.04 },
    { eq: "2 {H2}(g) + {O2}(g) → 2 {H2O}(g)", br: [["H–H", 2], ["O=O", 1]], fo: [["O–H", 4]], x: "O2", nx: 1, M: 32.00 },
    { eq: "2 {C2H6}(g) + 7 {O2}(g) → 4 {CO2}(g) + 6 {H2O}(g)", br: [["C–C", 2], ["C–H", 12], ["O=O", 7]], fo: [["C=O (in CO2)", 8], ["O–H", 12]], x: "C2H6", nx: 2, M: 30.07 }
  ];
  function gBondH() {
    const r = pk(RXN);
    const sum = l => l.reduce((a, [b, n]) => a + n * BOND_D[b], 0);
    const brk = sum(r.br), frm = sum(r.fo), dH = brk - frm;
    const g = nice(5, 60, 1);
    const mol = g / r.M, q = dH * mol / r.nx;
    const used = [...new Set(r.br.concat(r.fo).map(x => x[0]))];
    return {
      ch: "Ch 7", topic: "Bond enthalpy", space: 4,
      q: `${r.eq}<br>Average bond enthalpies (kJ/mol): ${used.map(b => `${b} ${BOND_D[b]}`).join(", ")}.<br>(a) Estimate ΔH for the reaction as written.<br>(b) Is it exothermic or endothermic?<br>(c) How much heat is released or absorbed when ${g} g of {${r.x}} reacts?`,
      key: `(a) Broken: ${r.br.map(([b, n]) => `${n} × ${BOND_D[b]}`).join(" + ")} = ${brk} kJ. Formed: ${r.fo.map(([b, n]) => `${n} × ${BOND_D[b]}`).join(" + ")} = ${frm} kJ. ΔH = ${brk} − ${frm} = <b>${dH} kJ</b>.<br>(b) <b>${dH < 0 ? "Exothermic" : "Endothermic"}</b>: the bonds formed are ${dH < 0 ? "stronger" : "weaker"} than the bonds broken.<br>(c) ${g} g ÷ ${r.M} g/mol = ${fmt(mol)} mol {${r.x}}; × (${dH} kJ / ${r.nx} mol) = <b>${fmt(q)} kJ</b> (${fmt(Math.abs(q))} kJ ${dH < 0 ? "released" : "absorbed"}).`
    };
  }

  // Ch 9: manometer and unit conversions
  function gPressure() {
    const kpa = nice(98.5, 102.8, 1);
    const patm = kpa / 101.325 * 760;
    const dh = ri(25, 240);
    const higherOnGas = rng() < 0.5;
    const pg = higherOnGas ? patm - dh : patm + dh;
    const closed = ri(80, 400);
    return {
      ch: "Ch 9", topic: "Manometers and pressure units", space: 4,
      q: `An open-end mercury manometer is connected to a flask of gas. Atmospheric pressure is ${kpa} kPa. The mercury in the arm connected to the flask is ${dh} mm <b>${higherOnGas ? "higher" : "lower"}</b> than in the arm open to the air.<br>(a) What is the gas pressure in mmHg?<br>(b) Convert it to atm and to kPa.<br>(c) The same flask is moved to a closed-end manometer, where the difference in levels is ${closed} mm. What does that reading tell you, in atm?`,
      key: `(a) P<sub>atm</sub> = ${kpa} kPa × (760 mmHg / 101.325 kPa) = ${fmt(patm, 4)} mmHg. The mercury is ${higherOnGas ? "pushed up on the gas side, so the gas pushes less than the air" : "pushed down on the gas side, so the gas pushes more than the air"}: P = ${fmt(patm, 4)} ${higherOnGas ? "−" : "+"} ${dh} = <b>${fmt(pg, 4)} mmHg</b>.<br>(b) ${fmt(pg, 4)} ÷ 760 = <b>${fmt(pg / 760)} atm</b>; × 101.325 = <b>${fmt(pg / 760 * 101.325)} kPa</b>.<br>(c) In a closed-end manometer P = Δh: ${closed} mmHg ÷ 760 = <b>${fmt(closed / 760)} atm</b>. (That is a different gas pressure than (a), so the flask's gas changed in between.)`
    };
  }

  // Ch 9: combined gas law with conversions
  function gCombined() {
    const V1 = ri(250, 950); const P1 = nice(85, 120, 1); const T1 = ri(15, 35);
    const P2torr = ri(300, 1500); const T2 = ri(-40, 150);
    const findT = rng() < 0.35;
    const P1torr = P1 / 101.325 * 760;
    if (!findT) {
      const V2 = V1 / 1000 * (P1torr / P2torr) * (K(T2) / K(T1));
      return {
        ch: "Ch 9", topic: "Combined gas law", space: 3.5,
        q: `A balloon holds ${V1} mL of helium at ${P1} kPa and ${T1} °C. It rises to where the pressure is ${P2torr} torr and the temperature is ${T2} °C. What is its new volume in <b>liters</b>? (The amount of gas stays the same.)`,
        key: `Kelvin: ${kelvinStr(T1)}; ${kelvinStr(T2)}. Same pressure units: ${P1} kPa × 760/101.325 = ${fmt(P1torr, 4)} torr.<br>V₂ = V₁ × (P₁/P₂) × (T₂/T₁) = 0.${String(V1).padStart(3, "0")} L × (${fmt(P1torr, 4)} / ${P2torr}) × (${fmt(K(T2), 5)} / ${fmt(K(T1), 5)}) = <b>${fmt(V2)} L</b>.`
      };
    }
    const V2 = ri(150, 1200);
    const T2K = K(T1) * (P2torr / P1torr) * (V2 / V1);
    return {
      ch: "Ch 9", topic: "Combined gas law", space: 3.5,
      q: `A sample of gas fills ${V1} mL at ${P1} kPa and ${T1} °C. To what temperature, in <b>°C</b>, must it be brought so that it fills ${V2} mL at ${P2torr} torr? (The amount of gas stays the same.)`,
      key: `T₁ = ${fmt(K(T1), 5)} K. P₁ = ${P1} kPa × 760/101.325 = ${fmt(P1torr, 4)} torr.<br>T₂ = T₁ × (P₂/P₁) × (V₂/V₁) = ${fmt(K(T1), 5)} × (${P2torr} / ${fmt(P1torr, 4)}) × (${V2} / ${V1}) = ${fmt(T2K)} K = <b>${fmt(T2K - 273.15)} °C</b>.`
    };
  }

  // Ch 9: ideal gas law, mass and molecules
  function gIdeal() {
    const g = pk(["O2", "N2", "CO2", "CH4", "Ar", "SO2", "Cl2", "NH3"]);
    const V = nice(2, 45, 1), Ptorr = ri(500, 2400), T = ri(-20, 90);
    const n = (Ptorr / 760) * V / (R_ATM * K(T));
    return {
      ch: "Ch 9", topic: "Ideal gas law", space: 3.5,
      q: `A steel tank of ${V} L holds {${g}} at ${Ptorr} torr and ${T} °C.<br>(a) How many grams of {${g}} are in the tank?<br>(b) How many molecules is that?<br>(c) If the tank is heated to ${T + ri(40, 120)} °C, does the number of moles change? Does the pressure?`,
      key: `(a) P = ${Ptorr}/760 = ${fmt(Ptorr / 760, 4)} atm; T = ${fmt(K(T), 5)} K. n = PV/RT = (${fmt(Ptorr / 760, 4)} × ${V}) / (0.08206 × ${fmt(K(T), 5)}) = ${fmt(n)} mol; × ${GASES[g]} g/mol = <b>${fmt(n * GASES[g])} g</b>.<br>(b) ${fmt(n)} mol × 6.022 × 10^23 = <b>${fmt(n * NA)} molecules</b>.<br>(c) The tank is sealed, so <b>moles stay the same</b>; at fixed volume <b>pressure rises</b> in proportion to kelvin temperature.`
    };
  }

  // Ch 9: gas density, and the temperature that halves it
  function gDensity() {
    const g = pk(["CO2", "SO2", "Cl2", "O2", "NO2", "C4H10", "Kr"]);
    const P = nice(0.85, 3.5, 2), T = ri(-10, 80);
    const d = P * GASES[g] / (R_ATM * K(T));
    const f = pk([2, 3]);
    return {
      ch: "Ch 9", topic: "Gas density", space: 3.5,
      q: `(a) What is the density of {${g}} gas, in g/L, at ${P} atm and ${T} °C?<br>(b) Keeping the pressure at ${P} atm, to what temperature in °C must the gas be heated so that its density drops to 1/${f} of that value?<br>(c) Would air (average molar mass about 29 g/mol) float on this gas or sink in it, at the same T and P?`,
      key: `(a) d = PM/RT = (${P} × ${GASES[g]}) / (0.08206 × ${fmt(K(T), 5)}) = <b>${fmt(d)} g/L</b>.<br>(b) d is proportional to 1/T at fixed P, so T must be ${f} times larger in kelvin: ${f} × ${fmt(K(T), 5)} = ${fmt(f * K(T))} K = <b>${fmt(f * K(T) - 273.15)} °C</b>.<br>(c) At the same T and P, density follows molar mass. ${GASES[g] > 29 ? `{${g}} (${GASES[g]}) is heavier than air, so <b>air floats on it</b>.` : `{${g}} is lighter than air, so <b>air sinks</b>.`}`
    };
  }

  // Ch 9: molar mass of an unknown and its identity
  function gMolarMass() {
    const g = pk(ID_SET);
    const V = ri(200, 600), Ptorr = ri(690, 790), T = ri(18, 40);
    const m = Number(((Ptorr / 760) * (V / 1000) / (R_ATM * K(T)) * GASES[g]).toPrecision(3));
    const M = m * R_ATM * K(T) / ((Ptorr / 760) * (V / 1000));
    const opts = sh([g].concat(sh(ID_SET.filter(x => x !== g && Math.abs(GASES[x] - GASES[g]) > 6)).slice(0, 4)));
    return {
      ch: "Ch 9", topic: "Molar mass of an unknown gas", space: 3.5,
      q: `A flask of ${V} mL filled with an unknown gas at ${Ptorr} torr and ${T} °C contains ${m} g of the gas.<br>(a) Find the molar mass of the gas.<br>(b) Which of these is it? ${opts.map(x => `{${x}}`).join(", ")}.`,
      key: `(a) n = PV/RT = (${fmt(Ptorr / 760, 4)} atm × ${fmt(V / 1000, 3)} L) / (0.08206 × ${fmt(K(T), 5)} K) = ${fmt(m / M)} mol. M = ${m} g ÷ ${fmt(m / M)} mol = <b>${fmt(M)} g/mol</b>.<br>(b) <b>{${g}}</b> (${GASES[g]} g/mol).`
    };
  }

  // Ch 9: gas stoichiometry (guaranteed on the exam)
  const STOICH = [
    { eq: "2 {KClO3}(s) → 2 {KCl}(s) + 3 {O2}(g)", s: "KClO3", Ms: 122.55, g: "O2", ratio: [2, 3], verb: "decomposes" },
    { eq: "2 {NaN3}(s) → 2 Na(s) + 3 {N2}(g)", s: "NaN3", Ms: 65.01, g: "N2", ratio: [2, 3], verb: "decomposes in an air bag" },
    { eq: "{CaCO3}(s) → CaO(s) + {CO2}(g)", s: "CaCO3", Ms: 100.09, g: "CO2", ratio: [1, 1], verb: "is heated" },
    { eq: "Mg(s) + 2 HCl(aq) → {MgCl2}(aq) + {H2}(g)", s: "Mg", Ms: 24.31, g: "H2", ratio: [1, 1], verb: "reacts with excess acid" },
    { eq: "2 Al(s) + 6 HCl(aq) → 2 {AlCl3}(aq) + 3 {H2}(g)", s: "Al", Ms: 26.98, g: "H2", ratio: [2, 3], verb: "reacts with excess acid" },
    { eq: "{C3H8}(g) + 5 {O2}(g) → 3 {CO2}(g) + 4 {H2O}(l)", s: "C3H8", Ms: 44.10, g: "CO2", ratio: [1, 3], verb: "burns in excess oxygen" },
    { eq: "2 {C8H18}(l) + 25 {O2}(g) → 16 {CO2}(g) + 18 {H2O}(l)", s: "C8H18", Ms: 114.22, g: "CO2", ratio: [2, 16], verb: "burns in excess oxygen" },
    { eq: "Zn(s) + 2 HCl(aq) → {ZnCl2}(aq) + {H2}(g)", s: "Zn", Ms: 65.38, g: "H2", ratio: [1, 1], verb: "reacts with excess acid" }
  ];
  function gStoich() {
    const r = pk(STOICH);
    const T = ri(15, 45), useKpa = rng() < 0.5;
    const P = useKpa ? nice(95, 110, 1) : ri(700, 800);
    const Patm = useKpa ? P / 101.325 : P / 760;
    const unit = useKpa ? "kPa" : "torr";
    const fwd = rng() < 0.55;
    if (fwd) {
      const m = nice(4, 60, 2);
      const ns = m / r.Ms, ng = ns * r.ratio[1] / r.ratio[0];
      const V = ng * R_ATM * K(T) / Patm;
      return {
        ch: "Ch 9", topic: "Gas stoichiometry", space: 4.5,
        q: `${r.eq}<br>${m} g of {${r.s}} ${r.verb}. What volume of {${r.g}}, in liters, forms at ${P} ${unit} and ${T} °C? Then give the volume the same gas would take up at STP.`,
        key: `${m} g ÷ ${r.Ms} g/mol = ${fmt(ns)} mol {${r.s}}; × (${r.ratio[1]} mol {${r.g}} / ${r.ratio[0]} mol {${r.s}}) = ${fmt(ng)} mol {${r.g}}.<br>P = ${fmt(Patm, 4)} atm, T = ${fmt(K(T), 5)} K. V = nRT/P = <b>${fmt(V)} L</b>.<br>At STP: ${fmt(ng)} mol × 22.4 L/mol = <b>${fmt(ng * 22.4)} L</b>.`
      };
    }
    const V = nice(1.5, 30, 1);
    const ng = Patm * V / (R_ATM * K(T)), ns = ng * r.ratio[0] / r.ratio[1];
    return {
      ch: "Ch 9", topic: "Gas stoichiometry", space: 4.5,
      q: `${r.eq}<br>How many grams of {${r.s}} are needed to make ${V} L of {${r.g}}, measured at ${P} ${unit} and ${T} °C?`,
      key: `P = ${fmt(Patm, 4)} atm, T = ${fmt(K(T), 5)} K. n({${r.g}}) = PV/RT = (${fmt(Patm, 4)} × ${V}) / (0.08206 × ${fmt(K(T), 5)}) = ${fmt(ng)} mol.<br>× (${r.ratio[0]} mol {${r.s}} / ${r.ratio[1]} mol {${r.g}}) = ${fmt(ns)} mol; × ${r.Ms} g/mol = <b>${fmt(ns * r.Ms)} g {${r.s}}</b>.`
    };
  }

  // Ch 9: limiting reactant with gas volumes (same T and P)
  function gStoichLR() {
    const R = pk([
      { eq: "{N2}(g) + 3 {H2}(g) → 2 {NH3}(g)", a: "N2", b: "H2", p: "NH3", c: [1, 3, 2] },
      { eq: "2 {H2}(g) + {O2}(g) → 2 {H2O}(g)", a: "H2", b: "O2", p: "H2O", c: [2, 1, 2] },
      { eq: "2 CO(g) + {O2}(g) → 2 {CO2}(g)", a: "CO", b: "O2", p: "CO2", c: [2, 1, 2] },
      { eq: "{H2}(g) + {Cl2}(g) → 2 HCl(g)", a: "H2", b: "Cl2", p: "HCl", c: [1, 1, 2] },
      { eq: "{CH4}(g) + 2 {O2}(g) → {CO2}(g) + 2 {H2O}(g)", a: "CH4", b: "O2", p: "CO2", c: [1, 2, 1] }
    ]);
    let Va, Vb;
    do { Va = nice(2, 15, 1); Vb = nice(2, 15, 1); } while (Math.abs(Va / R.c[0] - Vb / R.c[1]) < 0.4);
    const ext = Va / R.c[0] < Vb / R.c[1] ? Va / R.c[0] : Vb / R.c[1];
    const lim = Va / R.c[0] < Vb / R.c[1] ? R.a : R.b, xs = lim === R.a ? R.b : R.a;
    const left = lim === R.a ? Vb - ext * R.c[1] : Va - ext * R.c[0];
    const Vp = ext * R.c[2];
    const T = ri(110, 250), Patm = nice(0.9, 1.2, 2);
    return {
      ch: "Ch 9", topic: "Limiting reactant with gases", space: 4,
      q: `${R.eq}<br>${Va} L of {${R.a}} and ${Vb} L of {${R.b}} are mixed and react completely. All volumes are measured at ${T} °C and ${Patm} atm.<br>(a) Which reactant is limiting?<br>(b) What volume of {${R.p}} forms?<br>(c) What volume of which reactant is left over?<br>(d) How many moles of {${R.p}} is that?`,
      key: `At the same T and P, volume ratios equal mole ratios (Avogadro's law).<br>(a) ${R.a}: ${Va}/${R.c[0]} = ${fmt(Va / R.c[0])}; ${R.b}: ${Vb}/${R.c[1]} = ${fmt(Vb / R.c[1])}. The smaller one runs out: <b>{${lim}} is limiting</b>.<br>(b) <b>${fmt(Vp)} L {${R.p}}</b>.<br>(c) <b>${fmt(left)} L {${xs}}</b> left.<br>(d) n = PV/RT = (${Patm} × ${fmt(Vp)}) / (0.08206 × ${fmt(K(T), 5)}) = <b>${fmt(Patm * Vp / (R_ATM * K(T)))} mol</b>.`
    };
  }

  // Ch 9: gas collected over water
  function gOverWater() {
    const r = pk([
      { eq: "Zn(s) + 2 HCl(aq) → {ZnCl2}(aq) + {H2}(g)", s: "Zn", Ms: 65.38, g: "H2", ratio: [1, 1] },
      { eq: "Mg(s) + 2 HCl(aq) → {MgCl2}(aq) + {H2}(g)", s: "Mg", Ms: 24.31, g: "H2", ratio: [1, 1] },
      { eq: "2 {KClO3}(s) → 2 KCl(s) + 3 {O2}(g)", s: "KClO3", Ms: 122.55, g: "O2", ratio: [2, 3] },
      { eq: "2 Al(s) + 6 HCl(aq) → 2 {AlCl3}(aq) + 3 {H2}(g)", s: "Al", Ms: 26.98, g: "H2", ratio: [2, 3] }
    ]);
    const T = ri(20, 28), Pt = ri(735, 772), V = ri(150, 750);
    const pw = WATER_VP[T], pg = Pt - pw;
    const n = (pg / 760) * (V / 1000) / (R_ATM * K(T));
    const ms = n * r.ratio[0] / r.ratio[1] * r.Ms;
    return {
      ch: "Ch 9", topic: "Gas collected over water", space: 4.5,
      q: `${r.eq}<br>The {${r.g}} is collected over water at ${T} °C. The gas fills ${V} mL at a total pressure of ${Pt} torr. The vapor pressure of water at ${T} °C is ${pw} torr.<br>(a) What is the partial pressure of {${r.g}}?<br>(b) How many moles of {${r.g}} were collected?<br>(c) What mass of {${r.s}} reacted?<br>(d) What is the mole fraction of water vapor in the collected gas?`,
      key: `(a) P({${r.g}}) = ${Pt} − ${pw} = <b>${fmt(pg, 4)} torr</b> (${fmt(pg / 760, 4)} atm).<br>(b) n = (${fmt(pg / 760, 4)} × ${fmt(V / 1000, 3)}) / (0.08206 × ${fmt(K(T), 5)}) = <b>${fmt(n)} mol</b>.<br>(c) × ${r.ratio[0]}/${r.ratio[1]} × ${r.Ms} g/mol = <b>${fmt(ms)} g {${r.s}}</b>.<br>(d) χ = ${pw} / ${Pt} = <b>${fmt(pw / Pt)}</b>.`
    };
  }

  // Ch 9: Dalton's law, a mixture by mass or two flasks joined by a stopcock
  function gDalton() {
    if (rng() < 0.5) {
      const gs = sh(["He", "Ne", "Ar", "N2", "O2", "CO2", "CH4"]).slice(0, 3);
      const ms = gs.map(() => nice(0.8, 12, 2));
      const V = nice(5, 25, 1), T = ri(0, 60);
      const ns = gs.map((g, i) => ms[i] / GASES[g]);
      const RT_V = R_ATM * K(T) / V;
      const ps = ns.map(n => n * RT_V);
      const tot = ps.reduce((a, b) => a + b, 0);
      const j = ri(0, 2);
      return {
        ch: "Ch 9", topic: "Dalton's law: mixture", space: 4,
        q: `A rigid tank of ${V} L at ${T} °C contains ${gs.map((g, i) => `${ms[i]} g {${g}}`).join(", ")}.<br>(a) Find the partial pressure of each gas, in atm.<br>(b) Find the total pressure in torr.<br>(c) What is the mole fraction of {${gs[j]}}? Use it to check your answer for its partial pressure.`,
        key: `(a) Moles: ${gs.map((g, i) => `${g} ${fmt(ns[i])}`).join(", ")}. Each P = nRT/V with RT/V = (0.08206 × ${fmt(K(T), 5)}) / ${V} = ${fmt(RT_V, 4)} atm/mol: ${gs.map((g, i) => `<b>P({${g}}) = ${fmt(ps[i])} atm</b>`).join(", ")}.<br>(b) Total = ${fmt(tot)} atm × 760 = <b>${fmt(tot * 760)} torr</b>.<br>(c) χ = ${fmt(ns[j])} / ${fmt(ns.reduce((a, b) => a + b, 0))} = <b>${fmt(ns[j] / ns.reduce((a, b) => a + b, 0))}</b>; χ × P<sub>total</sub> = ${fmt(ns[j] / ns.reduce((a, b) => a + b, 0) * tot)} atm, which matches.`
      };
    }
    const [a, b] = sh(["N2", "O2", "He", "Ar", "CO2", "Ne"]).slice(0, 2);
    const Va = nice(1, 5, 2), Vb = nice(1, 5, 2), Pa = nice(0.6, 3.5, 2), Pb = ri(250, 1500);
    const Vt = Va + Vb, pa = Pa * Va / Vt, pb = (Pb / 760) * Vb / Vt;
    return {
      ch: "Ch 9", topic: "Dalton's law: two flasks", space: 4,
      q: `A flask of ${Va} L holds {${a}} at ${Pa} atm. It is connected through a closed stopcock to a flask of ${Vb} L that holds {${b}} at ${Pb} torr. The temperature stays the same. The stopcock is opened and the gases mix.<br>(a) What is the partial pressure of each gas after mixing, in atm?<br>(b) What is the total pressure?<br>(c) What is the mole fraction of {${a}}?`,
      key: `Each gas spreads into ${fmt(Vt, 3)} L (Boyle's law, P₁V₁ = P₂V₂).<br>(a) <b>P({${a}}) = ${Pa} × ${Va}/${fmt(Vt, 3)} = ${fmt(pa)} atm</b>; <b>P({${b}}) = (${Pb}/760) × ${Vb}/${fmt(Vt, 3)} = ${fmt(pb)} atm</b>.<br>(b) Total = <b>${fmt(pa + pb)} atm</b>.<br>(c) χ = ${fmt(pa)} / ${fmt(pa + pb)} = <b>${fmt(pa / (pa + pb))}</b> (at the same T and V, mole fraction = pressure fraction).`
    };
  }

  // Ch 9: Graham's law
  function gGraham() {
    const known = pk(["O2", "N2", "Ar", "CO2", "CH4", "He"]);
    let unk; do { unk = pk(ID_SET); } while (unk === known || Math.abs(GASES[unk] - GASES[known]) < 8);
    const t1 = ri(40, 120);
    const t2 = Number((t1 * Math.sqrt(GASES[unk] / GASES[known])).toPrecision(3));
    const M = GASES[known] * Math.pow(t2 / t1, 2);
    const [x, y] = sh(["H2", "He", "CH4", "NH3", "N2", "O2", "CO2", "Cl2", "SF6", "Kr"]).slice(0, 2);
    const opts = sh([unk].concat(sh(ID_SET.filter(z => z !== unk && Math.abs(GASES[z] - GASES[unk]) > 6)).slice(0, 4)));
    return {
      ch: "Ch 9", topic: "Graham's law", space: 4,
      q: `(a) A sample of {${known}} takes ${t1} s to effuse through a pinhole. The same number of moles of an unknown gas takes ${t2} s under the same conditions. Find the molar mass of the unknown gas and say which of these it is: ${opts.map(z => `{${z}}`).join(", ")}.<br>(b) How many times faster does {${x}} effuse than {${y}}? (If it is slower, say so.)`,
      key: `(a) Time is the inverse of rate, so t<sub>unk</sub>/t<sub>known</sub> = √(M<sub>unk</sub>/M<sub>known</sub>). M<sub>unk</sub> = ${GASES[known]} × (${t2}/${t1})² = <b>${fmt(M)} g/mol</b>: <b>{${unk}}</b>.<br>(b) rate(${x})/rate(${y}) = √(${GASES[y]}/${GASES[x]}) = <b>${fmt(Math.sqrt(GASES[y] / GASES[x]))}</b>. ${GASES[x] < GASES[y] ? `{${x}} is lighter, so it is faster.` : `It is less than 1: {${x}} is heavier and slower; {${y}} is ${fmt(Math.sqrt(GASES[x] / GASES[y]))} times faster.`}`
    };
  }

  // Ch 9: kinetic molecular theory and u_rms
  function gKMT() {
    const [a, b] = sh(["H2", "He", "CH4", "N2", "O2", "CO2", "Ar", "Cl2", "Kr", "SF6"]).slice(0, 2);
    const T = ri(-30, 120);
    const u = Math.sqrt(3 * R_J * K(T) / (GASES[a] / 1000));
    const Tb = K(T) * GASES[b] / GASES[a];
    const four = sh(["H2", "He", "N2", "O2", "CO2", "Cl2", "Ar", "SF6", "CH4"]).slice(0, 4);
    const ord = four.slice().sort((p, q) => GASES[q] - GASES[p]);
    return {
      ch: "Ch 9", topic: "Kinetic molecular theory", space: 4,
      q: `(a) Calculate the root-mean-square speed of {${a}} molecules at ${T} °C, in m/s.<br>(b) At what temperature, in °C, would {${b}} molecules have the same u<sub>rms</sub>?<br>(c) Samples of ${four.map(z => `{${z}}`).join(", ")} are all at the same temperature. Rank them by average kinetic energy, then by u<sub>rms</sub> from slowest to fastest.`,
      key: `(a) u<sub>rms</sub> = √(3RT/M) with R = 8.314 J/mol·K and M in kg/mol: √(3 × 8.314 × ${fmt(K(T), 5)} / ${fmt(GASES[a] / 1000, 4)}) = <b>${fmt(u)} m/s</b>.<br>(b) Same u<sub>rms</sub> means the same T/M: T = ${fmt(K(T), 5)} × ${GASES[b]}/${GASES[a]} = ${fmt(Tb)} K = <b>${fmt(Tb - 273.15)} °C</b>.<br>(c) Average kinetic energy depends only on temperature, so <b>all four are equal</b>. Speed: <b>${ord.map(z => `{${z}}`).join(" < ")}</b> (heaviest is slowest).`
    };
  }

  // Ch 9: van der Waals vs ideal
  function gVdw() {
    const g = pk([["CO2", 3.59, 0.0427], ["Cl2", 6.49, 0.0562], ["NH3", 4.17, 0.0371], ["N2", 1.39, 0.0391], ["CH4", 2.25, 0.0428], ["SO2", 6.71, 0.0564]]);
    const n = nice(0.5, 2.5, 2), V = nice(0.5, 3, 2), T = ri(0, 150);
    const Pi = n * R_ATM * K(T) / V;
    const Pv = n * R_ATM * K(T) / (V - n * g[2]) - g[1] * n * n / (V * V);
    return {
      ch: "Ch 9", topic: "Real gases", space: 4,
      q: `${n} mol of {${g[0]}} is held in a ${V} L container at ${T} °C. For {${g[0]}}, a = ${g[1]} L²·atm/mol² and b = ${g[2]} L/mol.<br>(a) Find the pressure from the ideal gas law.<br>(b) Find the pressure from the van der Waals equation.<br>(c) By what percent does the ideal answer differ from the real one, and which correction (a or b) wins here? Name one change in conditions that makes the gas behave more ideally.`,
      key: `(a) P = nRT/V = (${n} × 0.08206 × ${fmt(K(T), 5)}) / ${V} = <b>${fmt(Pi)} atm</b>.<br>(b) P = nRT/(V − nb) − an²/V² = ${fmt(n * R_ATM * K(T), 4)}/(${V} − ${fmt(n * g[2], 3)}) − (${g[1]} × ${fmt(n * n, 4)})/${fmt(V * V, 4)} = ${fmt(n * R_ATM * K(T) / (V - n * g[2]), 4)} − ${fmt(g[1] * n * n / (V * V), 4)} = <b>${fmt(Pv)} atm</b>.<br>(c) (${fmt(Pi)} − ${fmt(Pv)}) / ${fmt(Pv)} × 100 = <b>${fmt((Pi - Pv) / Pv * 100, 2)}%</b>. ${Pv < Pi ? "The real pressure is lower, so the attraction term (a) wins." : "The real pressure is higher, so the volume term (b) wins."} A gas behaves more ideally at <b>lower pressure (bigger volume) or higher temperature</b>.`
    };
  }

  /* ---------- assembling an exam ---------- */
  function buildExam(seed) {
    rng = mulberry32(seed);
    const used = new Set();
    const ch6 = [gTrends(), gTrends2()];
    const ch78 = [gBonds(), gLattice(), gLewis(used), gLewis(used), gVsepr(used), gVsepr(used), gSigmaPi(), gBondH()];
    const ch9 = [gPressure(), gCombined(), (rng() < 0.5 ? gIdeal : gDensity)(), gMolarMass(), gStoich(), gOverWater(),
      gStoichLR(), gDalton(), gGraham(), (rng() < 0.5 ? gKMT : gVdw)()];
    return sh(ch6).concat(sh(ch78), sh(ch9)).slice(0, 20);
  }

  /* ---------- view ---------- */
  const KEY_PREF = "chm101-exam3-mockprint";
  function prefs() { try { return Object.assign({ key: true, sheet: true }, JSON.parse(localStorage.getItem(KEY_PREF) || "{}")); } catch (e) { return { key: true, sheet: true }; } }
  function savePrefs(p) { try { localStorage.setItem(KEY_PREF, JSON.stringify(p)); } catch (e) { /* private mode */ } }
  const newSeed = () => 1 + Math.floor(Math.random() * 899999) + 100000;

  VIEWS.mock = main => {
    let seed = parseInt((location.hash.split("/")[1] || ""), 10);
    if (!(seed > 0)) { seed = newSeed(); history.replaceState(null, "", "#mock/" + seed); }
    const exam = buildExam(seed);
    const p = prefs();
    const paper = el("div", { class: "mock-paper" + (p.key ? "" : " no-key") + (p.sheet ? "" : " no-sheet") });

    main.appendChild(el("h1", { class: "mock-screen" }, "Mock exam"));
    main.appendChild(el("p", { class: "lead mock-screen" }, "20 hard questions, made fresh from Ch 6 to Ch 9 every time you press New exam. Print it, give yourself 50 minutes with a calculator, then mark it with the answer key."));
    const ctl = el("div", { class: "card mock-controls" });
    ctl.innerHTML = `<div class="actions" style="margin-top:0">
        <button class="btn" type="button" data-act="new">New exam</button>
        <button class="btn ghost" type="button" data-act="print">Print or save as PDF</button>
        <button class="btn ghost" type="button" data-act="show">Show all answers</button>
      </div>
      <div class="mock-opts">
        <label><input type="checkbox" data-opt="key"${p.key ? " checked" : ""}> Answer key at the end (new page)</label>
        <label><input type="checkbox" data-opt="sheet"${p.sheet ? " checked" : ""}> Equation sheet page</label>
      </div>
      <p class="small muted" style="margin:8px 0 0">Exam #${seed}. The number in the address brings back this same exam. In the print window, choose Save as PDF.</p>`;
    main.appendChild(ctl);

    const head = el("div", { class: "mock-head" });
    head.innerHTML = `<div class="mock-title">CHM 10100 · Exam 3 practice · #${seed}</div>
      <div class="mock-fields"><span>Name ____________________________</span><span>Date ______________</span></div>
      <div class="small">50 minutes · 20 questions, 5 points each (100 total) · Calculator allowed · Show your work, with units and sig figs. Use the equation sheet for gas laws and constants.</div>`;
    paper.appendChild(head);

    const list = el("ol", { class: "mock-list" });
    exam.forEach((q, i) => {
      const li = el("li", { class: "mock-q", id: "mq" + (i + 1) });
      const mat = window.matLinks ? matLinks(q) : "";
      li.innerHTML = `<div class="mock-qhead"><span class="mock-tag">${q.ch} · ${q.topic}</span><span class="mock-pts">5 pts</span></div>
        <div class="mock-text">${R(minus(q.q))}</div>
        <div class="mock-space" style="height:${q.space}cm"></div>
        <button class="btn small ghost mock-show" type="button">Show answer</button>
        <div class="mock-ans" hidden>${R(minus(q.key))}${mat ? `<p class="mat-links">${mat}</p>` : ""}</div>`;
      li.querySelector(".mock-show").addEventListener("click", e => {
        const a = li.querySelector(".mock-ans"); a.hidden = !a.hidden; e.target.textContent = a.hidden ? "Show answer" : "Hide answer";
      });
      list.appendChild(li);
    });
    paper.appendChild(list);

    const sheet = el("section", { class: "mock-sheet" });
    sheet.innerHTML = `<h2>Equation sheet</h2><table class="sol-table"><tbody>${FORMULA_ROWS.map(r => `<tr><th>${r[0]}</th><td>${R(r[1])}</td></tr>`).join("")}</tbody></table>
      <p class="small">Electronegativity (Pauling): H 2.1, Li 1.0, Na 0.9, K 0.8, Mg 1.2, Ca 1.0, Al 1.5, B 2.0, C 2.5, Si 1.8, N 3.0, P 2.1, O 3.5, S 2.5, F 4.0, Cl 3.0, Br 2.8, I 2.5. Molar masses: H 1.008, C 12.01, N 14.01, O 16.00, Na 22.99, Mg 24.31, Al 26.98, S 32.07, Cl 35.45, K 39.10, Ca 40.08, Zn 65.38. N<sub>A</sub> = 6.022 × 10<sup>23</sup>.</p>`;
    paper.appendChild(sheet);

    const key = el("section", { class: "mock-key" });
    key.innerHTML = `<h2>Answer key · Exam #${seed}</h2><ol>${exam.map(q => `<li>${R(minus(q.key))}${window.matText && matText(q) ? `<div class="mat-key">${R(matText(q))}</div>` : ""}</li>`).join("")}</ol>`;
    paper.appendChild(key);
    main.appendChild(paper);

    ctl.addEventListener("click", e => {
      const act = e.target.getAttribute && e.target.getAttribute("data-act");
      if (act === "new") location.hash = "#mock/" + newSeed();
      if (act === "print") window.print();
      if (act === "show") {
        const open = e.target.textContent.startsWith("Show");
        paper.querySelectorAll(".mock-ans").forEach(a => { a.hidden = !open; });
        paper.querySelectorAll(".mock-show").forEach(b => { b.textContent = open ? "Hide answer" : "Show answer"; });
        e.target.textContent = open ? "Hide all answers" : "Show all answers";
      }
    });
    ctl.addEventListener("change", e => {
      const opt = e.target.getAttribute("data-opt"); if (!opt) return;
      p[opt] = e.target.checked; savePrefs(p);
      paper.classList.toggle("no-" + opt, !e.target.checked);
    });
  };

  if (typeof module !== "undefined") module.exports = { buildExam, fmt };
  window.__mockBuild = buildExam;
})();
