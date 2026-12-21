/* Question generators for the CHM 101 final quiz.
   Each generator returns { ch, t, q, c, why, steps } with c[0] the right answer (the quiz shuffles choices).
   Numbers are computed here, so the key is always the computed value. */
(function (root) {
  "use strict";
  const R = Math.random;
  const ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const pk = a => a[Math.floor(R() * a.length)];
  const NA = 6.022e23, H = 6.626e-34, C = 2.998e8, RB = 2.179e-18;

  /* ---------- numbers ---------- */
  const SUPD = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "-": "⁻" };
  const sup = s => String(s).replace(/./g, ch => SUPD[ch] || ch);
  // x to sf significant figures; scientific notation outside 0.001..99999 or when fixed form would hide sig figs
  function fmt(x, sf) {
    if (!isFinite(x)) return String(x);
    if (x === 0) return "0";
    const neg = x < 0, a = Math.abs(x);
    let e = Math.floor(Math.log10(a));
    let m = a / Math.pow(10, e);
    let ms = m.toFixed(sf - 1);
    if (parseFloat(ms) >= 10) { e += 1; ms = (a / Math.pow(10, e)).toFixed(sf - 1); }
    let out;
    const intDigits = e + 1;
    if (e >= -3 && e <= 4 && !(intDigits > sf)) { out = a.toFixed(Math.max(0, sf - 1 - e)); if (!out.includes(".") && out.length > 1 && out.endsWith("0")) out += "."; }
    else out = ms + " × 10" + sup(e);
    return (neg ? "−" : "") + out;
  }
  // fixed decimals
  const fx = (x, dp) => { const s = x.toFixed(dp); return s.startsWith("-") ? "−" + s.slice(1) : s; };
  // build 4 distinct choices from the right string and candidate wrong strings; fill gaps with nearby wrong values
  function choices(right, wrongs, fillValue, sf, unit) {
    const out = [right], seen = new Set([norm(right)]);
    for (const w of wrongs) { if (out.length >= 4) break; if (w == null) continue; const k = norm(w); if (!seen.has(k)) { seen.add(k); out.push(w); } }
    const facs = [1.5, 0.5, 2, 0.75, 1.25, 3, 0.25, 10, 0.1];
    for (let i = 0; out.length < 4 && fillValue != null && i < facs.length; i++) {
      const w = fmt(fillValue * facs[i], sf) + (unit ? " " + unit : ""); const k = norm(w);
      if (!seen.has(k)) { seen.add(k); out.push(w); }
    }
    return out;
  }
  const norm = s => String(s).replace(/\s+/g, "").toLowerCase();
  const U = (x, sf, unit) => fmt(x, sf) + (unit ? " " + unit : "");
  // an unrounded middle value, shown with one extra digit
  const k4 = x => fmt(x, 4), k5 = x => fmt(x, 5);

  /* ---------- formulas ---------- */
  const AM = { H: 1.008, He: 4.003, Li: 6.94, C: 12.01, N: 14.01, O: 16.00, F: 19.00, Na: 22.99, Mg: 24.31, Al: 26.98, Si: 28.09, P: 30.97, S: 32.07, Cl: 35.45, K: 39.10, Ca: 40.08, Cr: 52.00, Mn: 54.94, Fe: 55.85, Co: 58.93, Ni: 58.69, Cu: 63.55, Zn: 65.38, Br: 79.90, Ag: 107.87, I: 126.90, Ba: 137.33, Pb: 207.2, Ne: 20.18, Ar: 39.95, Kr: 83.80, Xe: 131.29 };
  // "Ca(NO3)2" -> {Ca:1, N:2, O:6}
  function parse(f) {
    let i = 0;
    function group() {
      const out = {};
      while (i < f.length && f[i] !== ")") {
        let part;
        if (f[i] === "(") { i++; part = group(); i++; }
        else { const m = f.slice(i).match(/^[A-Z][a-z]?/); if (!m) throw new Error("bad formula " + f); i += m[0].length; part = { [m[0]]: 1 }; }
        const n = f.slice(i).match(/^\d+/); let k = 1; if (n) { k = +n[0]; i += n[0].length; }
        for (const el in part) out[el] = (out[el] || 0) + part[el] * k;
      }
      return out;
    }
    return group();
  }
  const mm = f => { const p = parse(f); let s = 0; for (const el in p) s += AM[el] * p[el]; return s; };
  // molar mass with each element counted once (a common slip)
  const mmOnce = f => { const p = parse(f); let s = 0; for (const el in p) s += AM[el]; return s; };
  // molar mass ignoring the number after a parenthesis
  const mmNoParen = f => mm(f.replace(/\)(\d+)/g, ")"));
  const pretty = f => f.replace(/\d/g, d => "₀₁₂₃₄₅₆₇₈₉"[d]);

  const COMPOUNDS = ["Ca(NO3)2", "Fe2(SO4)3", "Al2(SO4)3", "Mg(OH)2", "Ba(NO3)2", "(NH4)2SO4", "Ca3(PO4)2", "Co2O3", "CuSO4", "K2Cr2O7", "Na2CO3", "C6H12O6", "C2H5OH", "CO2", "H2SO4", "KMnO4", "NaHCO3", "Al(OH)3", "Pb(NO3)2", "Mg3N2", "CaCl2", "Fe2O3", "NH4Cl", "C3H8", "Na3PO4"];
  const NAMES = { "Ca(NO3)2": "calcium nitrate", "Fe2(SO4)3": "iron(III) sulfate", "Al2(SO4)3": "aluminum sulfate", "Mg(OH)2": "magnesium hydroxide", "Ba(NO3)2": "barium nitrate", "(NH4)2SO4": "ammonium sulfate", "Ca3(PO4)2": "calcium phosphate", "Co2O3": "cobalt(III) oxide", "CuSO4": "copper(II) sulfate", "K2Cr2O7": "potassium dichromate", "Na2CO3": "sodium carbonate", "C6H12O6": "glucose", "C2H5OH": "ethanol", "CO2": "carbon dioxide", "H2SO4": "sulfuric acid", "KMnO4": "potassium permanganate", "NaHCO3": "sodium bicarbonate", "Al(OH)3": "aluminum hydroxide", "Pb(NO3)2": "lead(II) nitrate", "Mg3N2": "magnesium nitride", "CaCl2": "calcium chloride", "Fe2O3": "iron(III) oxide", "NH4Cl": "ammonium chloride", "C3H8": "propane", "Na3PO4": "sodium phosphate" };
  const ELNAME = { H: "hydrogen", C: "carbon", N: "nitrogen", O: "oxygen", Na: "sodium", Mg: "magnesium", Al: "aluminum", S: "sulfur", Cl: "chlorine", K: "potassium", Ca: "calcium", Cr: "chromium", Mn: "manganese", Fe: "iron", Co: "cobalt", Cu: "copper", Ba: "barium", Pb: "lead", P: "phosphorus" };

  // a measured value with a set number of sig figs, as a string and a number
  function meas(lo, hi, sf) { let v, s; do { v = lo + R() * (hi - lo); s = fmt(v, sf); } while (s.endsWith("."));  return { s, v: parseFloat(s.replace("−", "-").replace(/ × 10(.*)$/, (m, e) => "e" + e.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, c => ({ "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9, "⁻": "-" })[c]))) }; }

  /* ---------- generators ---------- */
  const G = {};

  // Ch 1: count sig figs
  G.sfCount = () => {
    const kind = ri(0, 4); let s, n, rule, digits;
    if (kind === 0) { const d = String(ri(11, 989)).replace(/0$/, "1"); const z = ri(1, 3); const t = ri(0, 2); s = "0." + "0".repeat(z) + d + "0".repeat(t); n = d.length + t; digits = d + "0".repeat(t); rule = "Leading zeros never count; trailing zeros after a decimal point do."; }
    else if (kind === 1) { const a = ri(1, 9), b = ri(1, 9), z = ri(1, 2); s = a + "0".repeat(z) + b + "." + ri(0, 9) + ri(1, 9); n = s.replace(".", "").length; digits = s.replace(".", ""); rule = "Zeros between nonzero digits always count."; }
    else if (kind === 2) { const a = ri(11, 99), t = ri(1, 3); s = a + "." + "0".repeat(t); n = 2 + t; digits = a + "0".repeat(t); rule = "Trailing zeros after a decimal point count."; }
    else if (kind === 3) { const m = (ri(100, 999) / 100).toFixed(ri(1, 3)); const e = ri(-9, 9) || 4; s = m + " × 10" + sup(e); n = m.replace(".", "").length; digits = m.replace(".", ""); rule = "In scientific notation every digit of the number in front counts; the power of 10 doesn't."; }
    else { const a = ri(1, 9) * 10 + ri(1, 9); s = a + "00."; n = 4; digits = a + "00"; rule = "A decimal point after trailing zeros makes them count."; }
    const wr = [n + 1, n - 1, n + 2, n - 2].filter(x => x > 0);
    return { ch: 1, t: "Sig figs", q: `How many significant figures are in ${s}?`, c: [String(n), ...wr.slice(0, 3).map(String)], why: `${n}. ${rule}`, steps: [`Rule: ${rule}`, `The digits that count are ${digits.split("").join(" ")}.`, `So ${s} has ${n} significant figures.`] };
  };

  // Ch 1: sig figs in a calculation (× ÷ or + −)
  G.sfCalc = () => {
    if (R() < 0.5) {
      const a = meas(1.2, 98, ri(2, 4)), b = meas(1.1, 9.9, ri(2, 4));
      const sfa = a.s.replace(".", "").replace(/^0+/, "").length, sfb = b.s.replace(".", "").replace(/^0+/, "").length;
      const op = R() < 0.5 ? "×" : "÷"; const v = op === "×" ? a.v * b.v : a.v / b.v;
      const sf = Math.min(sfa, sfb), big = Math.max(sfa, sfb);
      const raw = String(Number(v.toPrecision(8)));
      const q = op === "×" ? `A rectangle is ${a.s} cm by ${b.s} cm.\nReport its area with the right sig figs.` : `A sample has a mass of ${a.s} g and a volume of ${b.s} mL.\nReport its density with the right sig figs.`;
      const unit = op === "×" ? " cm²" : " g/mL";
      return { ch: 1, t: "Sig figs", q, c: choices(fmt(v, sf), [fmt(v, big), raw, fmt(v, sf + 1 === big ? sf + 2 : sf + 1), fmt(v, Math.max(1, sf - 1))], v, sf).map(x => x + unit), why: `${fmt(v, sf)}${unit}: × and ÷ keep the fewest sig figs (${sf}) of the numbers used.`, steps: [`${op === "×" ? "Area = length × width" : "Density = mass ÷ volume"}: ${a.s} ${op} ${b.s} = ${raw} on a calculator.`, `${a.s} has ${sfa} sig figs and ${b.s} has ${sfb}.`, `For × and ÷, the answer keeps the fewest sig figs: ${sf}.`, `Round ${raw} to ${sf} sig figs: ${fmt(v, sf)}${unit}.`] };
    }
    const dpa = ri(1, 3); let dpb; do { dpb = ri(0, 2); } while (dpb === dpa);
    const a = +(25 + R() * 75).toFixed(dpa), b = +(1 + R() * 20).toFixed(dpb);
    const op = R() < 0.5 ? "+" : "−"; const v = op === "+" ? a + b : a - b; const dp = Math.min(dpa, dpb);
    const wrong = [fx(v, Math.max(dpa, dpb)), fx(v, dp + 1), fx(v, Math.max(0, dp - 1)), Number(v.toFixed(6)).toString(), fx(v + Math.pow(10, -dp), dp), fx(v - Math.pow(10, -dp), dp)];
    return { ch: 1, t: "Sig figs", q: `Report ${fx(a, dpa)} g ${op} ${fx(b, dpb)} g with the right sig figs.`, c: choices(fx(v, dp) + " g", wrong.map(x => x + " g")), why: `${fx(v, dp)} g: + and − keep the fewest decimal places (${dp}).`, steps: [`On a calculator: ${fx(a, dpa)} ${op} ${fx(b, dpb)} = ${Number(v.toFixed(6))}.`, `${fx(a, dpa)} has ${dpa} decimal place${dpa === 1 ? "" : "s"} and ${fx(b, dpb)} has ${dpb}.`, `For + and −, the answer keeps the fewest decimal places: ${dp}.`, `Round to ${dp} decimal place${dp === 1 ? "" : "s"}: ${fx(v, dp)} g.`] };
  };

  // Ch 1: metric conversions
  G.metric = () => {
    const P = [["km", "m", 1e3], ["m", "cm", 1e2], ["m", "mm", 1e3], ["g", "mg", 1e3], ["kg", "g", 1e3], ["L", "mL", 1e3], ["mL", "µL", 1e3], ["g", "µg", 1e6], ["m", "nm", 1e9], ["L", "cm³", 1e3]];
    const [big, small, f] = pk(P); const sf = ri(2, 4);
    const toSmall = R() < 0.5;
    const x = toSmall ? meas(1.1, 9.9, sf) : meas(1.1, 999, sf);
    const from = toSmall ? big : small, to = toSmall ? small : big;
    const v = toSmall ? x.v * f : x.v / f, w = toSmall ? x.v / f : x.v * f;
    const ff = f >= 1e4 ? fmt(f, 1) : String(f);
    return { ch: 1, t: "Measurement & units", q: `Convert ${x.s} ${from} to ${to}.`, c: choices(U(v, sf, to), [U(w, sf, to), U(toSmall ? v * 10 : v / 10, sf, to), U(toSmall ? v / 100 : v * 100, sf, to)], v, sf, to), why: `1 ${big} = ${fmt(f, 1)} ${small}, so ${toSmall ? "multiply" : "divide"} by ${fmt(f, 1)}: ${U(v, sf, to)}.`, steps: [`Conversion factor: 1 ${big} = ${ff} ${small}.`, toSmall ? `${small} is the smaller unit, so the number gets bigger: multiply by ${ff}.` : `${big} is the bigger unit, so the number gets smaller: divide by ${ff}.`, `${x.s} ${toSmall ? "×" : "÷"} ${f >= 1e4 ? "(" + ff + ")" : ff} = ${U(v, sf, to)}, still ${sf} sig figs.`] };
  };

  // Ch 1: Celsius to kelvin, decimal places kept
  G.kelvin = () => {
    const dp = pk([0, 2]); const c = +(ri(-40, 120) + (dp ? ri(1, 99) / 100 : 0)).toFixed(dp);
    const k = c + 273.15, kd = Math.max(dp, 0);
    const right = fx(k, kd) + " K";
    return { ch: 1, t: "Measurement & units", q: `A sample is at ${fx(c, dp)} °C.\nWhat is that in kelvin, with the right sig figs?`, c: choices(right, [fx(k, 2) + " K", fx(c - 273.15, kd) + " K", fx(c + 273, 0) === fx(k, kd) ? fx(k, kd + 1) + " K" : fx(c + 273, 0) + " K", fx(k, kd + 1) + " K"]), why: `K = °C + 273.15, kept to the ${kd === 0 ? "ones place" : "hundredths place"} like ${fx(c, dp)} °C: ${right}.`, steps: ["K = °C + 273.15.", `${fx(c, dp)} + 273.15 = ${fx(k, 2)}.`, `This is addition, so keep the fewest decimal places. ${fx(c, dp)} °C goes to the ${kd === 0 ? "ones place" : "hundredths place"}.`, `So the temperature is ${right}.`] };
  };

  // Ch 1: density
  G.density = () => {
    const d = meas(0.7, 13.6, 3), V = meas(12, 95, 3);
    if (R() < 0.5) {
      const m = d.v * V.v;
      return { ch: 1, t: "Conversions & density", q: `A liquid has a density of ${d.s} g/mL.\nWhat is the mass of ${V.s} mL of it?`, c: choices(U(m, 3, "g"), [U(V.v / d.v, 3, "g"), U(d.v / V.v, 3, "g"), U(m / 1000, 3, "g")], m, 3, "g"), why: `mass = density × volume = ${d.s} g/mL × ${V.s} mL = ${U(m, 3, "g")}.`, steps: ["Density = mass ÷ volume, so mass = density × volume.", `mass = ${d.s} g/mL × ${V.s} mL (the mL cancels).`, `mass = ${U(m, 3, "g")}, to 3 sig figs.`] };
    }
    const m = meas(10, 300, 3); const dd = m.v / V.v;
    return { ch: 1, t: "Conversions & density", q: `A ${m.s} g object displaces ${V.s} mL of water.\nWhat is its density?`, c: choices(U(dd, 3, "g/mL"), [U(V.v / m.v, 3, "g/mL"), U(m.v * V.v, 3, "g/mL"), fmt(dd, 3)], dd, 3, "g/mL"), why: `density = mass ÷ volume = ${m.s} g ÷ ${V.s} mL = ${U(dd, 3, "g/mL")}.`, steps: [`The water it pushes aside equals its own volume: ${V.s} mL.`, "Density = mass ÷ volume.", `${m.s} g ÷ ${V.s} mL = ${U(dd, 3, "g/mL")}.`] };
  };

  // one step per element, then the total
  const amS = el => { const t = String(AM[el]).split(".")[1] || ""; return t.length > 2 ? String(AM[el]) : AM[el].toFixed(2); };
  function molarSteps(f, total) {
    const p = parse(f), els = Object.keys(p);
    return [`Count the atoms in ${pretty(f)}${/\(/.test(f) ? " (a number after parentheses multiplies everything inside)" : ""}: ${els.map(e => p[e] + " " + e).join(", ")}.`]
      .concat(els.map(e => { const d = (amS(e).split(".")[1] || "").length; return `${e}: ${p[e]} × ${amS(e)} = ${(p[e] * AM[e]).toFixed(d)} g/mol`; }))
      .concat([`Add them up: ${total}.`]);
  }
  // Ch 3: molar mass
  G.molarMass = () => {
    const f = pk(COMPOUNDS); const v = mm(f);
    const r = x => x.toFixed(2) + " g/mol";
    const w = [r(mmOnce(f)), /\)\d/.test(f) ? r(mmNoParen(f)) : null, r(v - AM[Object.keys(parse(f))[0]]), r(v + 16.00)];
    return { ch: 3, t: "Moles & molar mass", q: `What is the molar mass of ${pretty(f)}${NAMES[f] ? " (" + NAMES[f] + ")" : ""}?`, c: choices(r(v), w), why: `Add every atom, using the subscripts${/\(/.test(f) ? " (a number after parentheses multiplies everything inside)" : ""}: ${r(v)}.`, steps: molarSteps(f, r(v)) };
  };

  // Ch 3: grams <-> moles
  G.gramsMoles = () => {
    const f = pk(COMPOUNDS); const M = mm(f); const sf = 3;
    if (R() < 0.6) {
      const g = meas(2, 95, sf); const n = g.v / M;
      return { ch: 3, t: "Moles & molar mass", q: `You have ${g.s} g of ${pretty(f)} (molar mass ${M.toFixed(2)} g/mol).\nHow many moles is that?`, c: choices(U(n, sf, "mol"), [U(g.v * M, sf, "mol"), U(M / g.v, sf, "mol"), U(g.v / mmOnce(f), sf, "mol")], n, sf, "mol"), why: `moles = grams ÷ molar mass = ${g.s} ÷ ${M.toFixed(2)} = ${U(n, sf, "mol")}.`, steps: ["moles = mass ÷ molar mass (grams cancel, leaving mol).", `${g.s} g ÷ ${M.toFixed(2)} g/mol = ${k5(n)} mol (not rounded yet).`, `Round to 3 sig figs, like ${g.s} g: ${U(n, sf, "mol")}.`] };
    }
    const n = meas(0.105, 2.95, sf); const g = n.v * M;
    return { ch: 3, t: "Moles & molar mass", q: `You have ${n.s} mol of ${pretty(f)} (molar mass ${M.toFixed(2)} g/mol).\nWhat is its mass?`, c: choices(U(g, sf, "g"), [U(n.v / M, sf, "g"), U(M / n.v, sf, "g"), U(n.v * mmOnce(f), sf, "g")], g, sf, "g"), why: `grams = moles × molar mass = ${n.s} × ${M.toFixed(2)} = ${U(g, sf, "g")}.`, steps: ["mass = moles × molar mass (mol cancels, leaving g).", `${n.s} mol × ${M.toFixed(2)} g/mol = ${k5(g)} g (not rounded yet).`, `Round to 3 sig figs, like ${n.s} mol: ${U(g, sf, "g")}.`] };
  };

  // Ch 3: atoms of one element in a sample (Exam 1 miss)
  G.atomsOf = () => {
    let f, el, k;
    do { f = pk(COMPOUNDS); const p = parse(f); el = pk(Object.keys(p)); k = p[el]; } while (k < 2 || !ELNAME[el]);
    const p = parse(f); const total = Object.values(p).reduce((a, b) => a + b, 0);
    if (R() < 0.5) {
      const n = meas(0.105, 2.95, 4); const v = n.v * k * NA;
      return { ch: 3, t: "Moles & molar mass", q: `You have ${n.s} mol of ${pretty(f)}.\nHow many ${ELNAME[el]} atoms are in it?`, c: choices(U(v, 4, el + " atoms"), [U(n.v * NA, 4, el + " atoms"), U(n.v * total * NA, 4, el + " atoms"), U(n.v * NA / k, 4, el + " atoms")], v, 4, el + " atoms"), why: `Each ${pretty(f)} has ${k} ${el}: ${n.s} mol × ${k} × 6.022 × 10²³ = ${fmt(v, 4)}.`, steps: [`Each ${pretty(f)} contains ${k} ${el} atoms.`, `mol ${el} = ${n.s} mol × ${k} = ${k5(n.v * k)} mol ${el}.`, `atoms = ${k5(n.v * k)} mol × 6.022 × 10²³ per mol = ${U(v, 4, el + " atoms")}.`] };
    }
    const M = mm(f); const g = meas(5, 95, 3); const v = g.v / M * k * NA;
    return { ch: 3, t: "Moles & molar mass", q: `You have ${g.s} g of ${pretty(f)} (molar mass ${M.toFixed(2)} g/mol).\nHow many ${ELNAME[el]} atoms are in it?`, c: choices(U(v, 3, el + " atoms"), [U(g.v / M * NA, 3, el + " atoms"), U(g.v * M * k * NA, 3, el + " atoms"), U(g.v / M * total * NA, 3, el + " atoms")], v, 3, el + " atoms"), why: `g → mol (÷ ${M.toFixed(2)}), × ${k} ${el} per formula, × 6.022 × 10²³ = ${fmt(v, 3)}.`, steps: [`mol ${pretty(f)} = ${g.s} g ÷ ${M.toFixed(2)} g/mol = ${k4(g.v / M)} mol.`, `Each ${pretty(f)} has ${k} ${el}, so mol ${el} = ${k4(g.v / M)} × ${k} = ${k4(g.v / M * k)} mol.`, `atoms = ${k4(g.v / M * k)} mol × 6.022 × 10²³ per mol = ${U(v, 3, el + " atoms")}.`] };
  };

  // Ch 3: which sample has the most atoms of an element (Exam 1 miss)
  G.mostAtoms = () => {
    const el = pk(["O", "Cl", "H"]);
    const pool = { O: ["CO2", "H2SO4", "Fe2O3", "Ca(NO3)2", "Al2(SO4)3", "KMnO4", "Na2CO3", "Co2O3", "Mg(OH)2"], Cl: ["NaCl", "CaCl2", "AlCl3", "CCl4", "FeCl3", "PCl5"], H: ["H2O", "CH4", "NH3", "C2H6", "H2SO4", "C6H12O6", "NH4Cl"] }[el];
    for (let tries = 0; tries < 50; tries++) {
      const fs = pool.slice().sort(() => R() - 0.5).slice(0, 4);
      const amts = fs.map(() => (ri(25, 300) / 100));
      const counts = fs.map((f, i) => amts[i] * (parse(f)[el] || 0));
      const best = Math.max(...counts); const second = counts.slice().sort((a, b) => b - a)[1];
      if (best / second < 1.08) continue;
      const bi = counts.indexOf(best);
      const fmtC = i => `${amts[i].toFixed(2)} mol ${pretty(fs[i])}`;
      const order = [bi, ...[0, 1, 2, 3].filter(i => i !== bi)];
      return { ch: 3, t: "Moles & molar mass", q: `Which sample contains the most ${ELNAME[el]} atoms?`, c: order.map(fmtC), why: `Moles × ${el} per formula: ${fs.map((f, i) => pretty(f) + " " + counts[i].toFixed(2)).join(", ")} mol ${el}.`, steps: [`For each sample, multiply moles of compound by the number of ${el} in its formula.`].concat(fs.map((f, i) => `${amts[i].toFixed(2)} mol ${pretty(f)} × ${parse(f)[el]} = ${counts[i].toFixed(2)} mol ${el}`)).concat([`The biggest is ${fmtC(bi)}.`]) };
    }
    return G.atomsOf();
  };

  // Ch 3: percent composition
  G.percent = () => {
    let f, el; do { f = pk(COMPOUNDS); el = pk(Object.keys(parse(f))); } while (!ELNAME[el]);
    const p = parse(f), M = mm(f); const v = AM[el] * p[el] / M * 100;
    const total = Object.values(p).reduce((a, b) => a + b, 0);
    const r = x => x.toFixed(2) + "%";
    return { ch: 3, t: "Percent composition", q: `What is the mass percent of ${ELNAME[el]} in ${pretty(f)}?`, c: choices(r(v), [p[el] > 1 ? r(AM[el] / M * 100) : null, r(p[el] / total * 100), r(100 - v), r(AM[el] * p[el] / mmOnce(f) * 100)]), why: `${p[el]} × ${AM[el].toFixed(2)} ÷ ${M.toFixed(2)} g/mol × 100 = ${r(v)}.`, steps: [`Molar mass of ${pretty(f)} = ${M.toFixed(2)} g/mol.`, `Mass of ${el} in one mole: ${p[el]} × ${amS(el)} = ${(p[el] * AM[el]).toFixed(2)} g.`, `Percent = ${(p[el] * AM[el]).toFixed(2)} ÷ ${M.toFixed(2)} × 100 = ${r(v)}.`] };
  };

  // Ch 3: molarity
  G.molarity = () => {
    const f = pk(["NaCl", "KCl", "NaOH", "CaCl2", "KNO3", "Na2SO4", "C6H12O6", "MgCl2", "NH4Cl", "CuSO4"]); const M = mm(f);
    const g = meas(1.5, 45, 3), V = meas(100, 950, 3);
    const v = g.v / M / (V.v / 1000);
    return { ch: 3, t: "Molarity & dilution", q: `${g.s} g of ${pretty(f)} (molar mass ${M.toFixed(2)} g/mol) is dissolved in water.\nThe solution's final volume is ${V.s} mL.\nWhat is the molarity?`, c: choices(U(v, 3, "M"), [U(g.v / M / V.v, 3, "M"), U(g.v / (V.v / 1000), 3, "M"), U(g.v * M / (V.v / 1000), 3, "M")], v, 3, "M"), why: `${g.s} g ÷ ${M.toFixed(2)} = ${fmt(g.v / M, 3)} mol; ÷ ${fmt(V.v / 1000, 3)} L = ${U(v, 3, "M")}.`, steps: [`mol ${pretty(f)} = ${g.s} g ÷ ${M.toFixed(2)} g/mol = ${k4(g.v / M)} mol.`, `Volume in liters: ${V.s} mL ÷ 1000 = ${fmt(V.v / 1000, 3)} L.`, `Molarity = mol ÷ L = ${k4(g.v / M)} ÷ ${fmt(V.v / 1000, 3)} = ${U(v, 3, "M")}.`] };
  };

  // Ch 3: dilution
  G.dilution = () => {
    const M1 = meas(1.0, 12, 3), M2 = meas(0.1, 0.95, 3), V2 = meas(100, 500, 3);
    const V1 = M2.v * V2.v / M1.v;
    return { ch: 3, t: "Molarity & dilution", q: `Stock solution: ${M1.s} M\nYou need: ${V2.s} mL of ${M2.s} M\nWhat volume of the stock solution do you use?`, c: choices(U(V1, 3, "mL"), [U(M1.v * V2.v / M2.v, 3, "mL"), U(M1.v * M2.v / V2.v, 3, "mL"), U(V2.v - V1, 3, "mL")], V1, 3, "mL"), why: `M₁V₁ = M₂V₂: V₁ = ${M2.s} × ${V2.s} ÷ ${M1.s} = ${U(V1, 3, "mL")}.`, steps: ["Diluting keeps the moles of solute the same, so M₁V₁ = M₂V₂.", `Solve for the stock volume: V₁ = M₂V₂ ÷ M₁.`, `V₁ = (${M2.s} M × ${V2.s} mL) ÷ ${M1.s} M = ${U(V1, 3, "mL")}.`] };
  };

  // Ch 4: oxidation number, computed from the sum rule
  G.oxNum = () => {
    // [display, formula, charge, target]; other atoms use fixed values below
    const S = [["SO₄²⁻", "SO4", -2, "S"], ["Cr₂O₇²⁻", "Cr2O7", -2, "Cr"], ["MnO₄⁻", "MnO4", -1, "Mn"], ["NO₃⁻", "NO3", -1, "N"], ["NO₂⁻", "NO2", -1, "N"], ["NH₄⁺", "NH4", 1, "N"], ["H₂SO₃", "H2SO3", 0, "S"], ["HClO₄", "HClO4", 0, "Cl"], ["ClO₃⁻", "ClO3", -1, "Cl"], ["PO₄³⁻", "PO4", -3, "P"], ["K₂Cr₂O₇", "K2Cr2O7", 0, "Cr"], ["KMnO₄", "KMnO4", 0, "Mn"], ["Fe₂O₃", "Fe2O3", 0, "Fe"], ["CO₃²⁻", "CO3", -2, "C"], ["NaClO", "NaClO", 0, "Cl"], ["H₂O₂", "H2O2", 0, "O"], ["N₂O₅", "N2O5", 0, "N"], ["SO₂", "SO2", 0, "S"], ["MnO₂", "MnO2", 0, "Mn"], ["CrO₄²⁻", "CrO4", -2, "Cr"], ["HNO₂", "HNO2", 0, "N"], ["Na₂S₂O₃", "Na2S2O3", 0, "S"], ["NaH", "NaH", 0, "H"], ["CH₄", "CH4", 0, "C"]];
    const FIX = { O: -2, H: 1, Na: 1, K: 1, F: -1 };
    const [disp, f, chg, el] = pk(S); const p = parse(f);
    let others = 0;
    for (const e in p) if (e !== el) {
      let v = FIX[e];
      if (e === "H" && f === "NaH") v = 1; // Na is +1 there; H is the target
      if (e === "O" && f === "H2O2") v = -2;
      others += v * p[e];
    }
    let x = (chg - others) / p[el];
    if (f === "H2O2") x = -1; if (f === "NaH") x = -1;
    const s = v => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v);
    const w = [s(-x), s(x + 2), s(x - 2), s((0 - others) / p[el]), s(x + 1)];
    const note = f === "H2O2" ? "In peroxides O is −1." : f === "NaH" ? "In metal hydrides H is −1." : `Others: ${Object.keys(p).filter(e => e !== el).map(e => e + " " + s(FIX[e])).join(", ")}; the total must equal ${chg === 0 ? "0" : "the charge, " + s(chg)}.`;
    const total = chg === 0 ? "0" : s(chg);
    const steps = f === "H2O2" ? ["In a peroxide like H₂O₂, each O is −1 instead of the usual −2.", "Check: H is +1, so 2(+1) + 2(−1) = 0, the total for a neutral compound.", "So the oxidation number of O is −1."]
      : f === "NaH" ? ["In a metal hydride like NaH, H is −1 because the metal (Na) is +1.", "Check: +1 + (−1) = 0, the total for a neutral compound.", "So the oxidation number of H is −1."]
      : [`The oxidation numbers must add up to ${chg === 0 ? "0 (it is neutral)" : "the charge, " + s(chg)}.`,
         `Known values: ${Object.keys(p).filter(e => e !== el).map(e => `${e} ${s(FIX[e])}${p[e] > 1 ? " × " + p[e] + " = " + s(FIX[e] * p[e]) : ""}`).join("; ")}.`,
         `Let x be ${el}: ${p[el] > 1 ? p[el] + "x" : "x"} ${others < 0 ? "−" : "+"} ${Math.abs(others)} = ${total}${p[el] > 1 ? ", so " + p[el] + "x = " + s(chg - others) : ""}.`,
         `So the oxidation number of ${el} is ${s(x)}.`];
    return { ch: 4, t: "Oxidation numbers & redox", q: `What is the oxidation number of ${el} in ${disp}?`, c: choices(s(x), w), why: `${s(x)}. ${note}`, steps };
  };

  // Ch 4: mass-to-mass stoichiometry
  const RXNS = [
    { eq: "2 H₂ + O₂ → 2 H₂O", nr: 2, sp: { H2: 2, O2: 1, H2O: 2 } },
    { eq: "N₂ + 3 H₂ → 2 NH₃", nr: 2, sp: { N2: 1, H2: 3, NH3: 2 } },
    { eq: "CH₄ + 2 O₂ → CO₂ + 2 H₂O", nr: 2, sp: { CH4: 1, O2: 2, CO2: 1, H2O: 2 } },
    { eq: "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O", nr: 2, sp: { C3H8: 1, O2: 5, CO2: 3, H2O: 4 } },
    { eq: "2 Al + 3 Cl₂ → 2 AlCl₃", nr: 2, sp: { Al: 2, Cl2: 3, AlCl3: 2 } },
    { eq: "Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂", nr: 2, sp: { Fe2O3: 1, CO: 3, Fe: 2, CO2: 3 } },
    { eq: "2 KClO₃ → 2 KCl + 3 O₂", nr: 1, sp: { KClO3: 2, KCl: 2, O2: 3 } },
    { eq: "4 Fe + 3 O₂ → 2 Fe₂O₃", nr: 2, sp: { Fe: 4, O2: 3, Fe2O3: 2 } },
    { eq: "2 Na + Cl₂ → 2 NaCl", nr: 2, sp: { Na: 2, Cl2: 1, NaCl: 2 } },
    { eq: "CaCO₃ → CaO + CO₂", nr: 1, sp: { CaCO3: 1, CaO: 1, CO2: 1 } }
  ];
  function stoichQ(r, a, b, gs) {
    const ks = Object.keys(r.sp), ra = ks.indexOf(a) < r.nr, rb = ks.indexOf(b) < r.nr, A = pretty(a), B = pretty(b);
    if (ra && !rb) return `What mass of ${B} forms from ${gs} g of ${A}?`;
    if (!ra && rb) return `What mass of ${B} is needed to make ${gs} g of ${A}?`;
    if (ra && rb) return `What mass of ${B} reacts with ${gs} g of ${A}?`;
    return `When ${gs} g of ${A} forms, what mass of ${B} also forms?`;
  }
  G.stoich = () => {
    let r, a, b; do { r = pk(RXNS); const ks = Object.keys(r.sp); a = pk(ks); b = pk(ks); } while (a === b || r.sp[a] === r.sp[b] && R() < 0.5);
    const g = meas(5, 95, 3); const Ma = mm(a), Mb = mm(b);
    const v = g.v / Ma * r.sp[b] / r.sp[a] * Mb;
    return { ch: 4, t: "Stoichiometry", q: `${r.eq}\n` + stoichQ(r, a, b, g.s), c: choices(U(v, 3, "g"), [r.sp[a] !== r.sp[b] ? U(g.v / Ma * Mb, 3, "g") : null, r.sp[a] !== r.sp[b] ? U(g.v / Ma * r.sp[a] / r.sp[b] * Mb, 3, "g") : null, U(g.v * r.sp[b] / r.sp[a], 3, "g"), U(g.v / Ma * r.sp[b] / r.sp[a], 3, "g")], v, 3, "g"), why: `${g.s} g ÷ ${Ma.toFixed(2)} × (${r.sp[b]} ${pretty(b)} / ${r.sp[a]} ${pretty(a)}) × ${Mb.toFixed(2)} = ${U(v, 3, "g")}.`, steps: [`mol ${pretty(a)} = ${g.s} g ÷ ${Ma.toFixed(2)} g/mol = ${k4(g.v / Ma)} mol.`, `The equation gives ${r.sp[b]} ${pretty(b)} per ${r.sp[a]} ${pretty(a)}, so mol ${pretty(b)} = ${k4(g.v / Ma)} × ${r.sp[b]}/${r.sp[a]} = ${k4(g.v / Ma * r.sp[b] / r.sp[a])} mol.`, `mass ${pretty(b)} = ${k4(g.v / Ma * r.sp[b] / r.sp[a])} mol × ${Mb.toFixed(2)} g/mol = ${U(v, 3, "g")}.`] };
  };

  // Ch 4: titration
  G.titration = () => {
    const acid = pk([["HCl", 1], ["HNO₃", 1], ["H₂SO₄", 2]]);
    const Mb = meas(0.100, 0.250, 3), Vb = meas(15.0, 45.0, 3), Va = meas(20.0, 30.0, 3);
    const v = Mb.v * Vb.v / acid[1] / Va.v;
    return { ch: 4, t: "Titration", q: `${Vb.s} mL of ${Mb.s} M NaOH exactly neutralizes ${Va.s} mL of ${acid[0]}.\nWhat is the molarity of the ${acid[0]}?`, c: choices(U(v, 3, "M"), [acid[1] > 1 ? U(v * acid[1], 3, "M") : U(v / 2, 3, "M"), U(Mb.v * Va.v / Vb.v / acid[1], 3, "M"), U(Mb.v * Vb.v * Va.v / 1000, 3, "M")], v, 3, "M"), why: `mol OH⁻ = ${Mb.s} × ${fmt(Vb.v / 1000, 3)} L${acid[1] > 1 ? "; H₂SO₄ gives 2 H⁺, so ÷ 2" : ""}; ÷ ${fmt(Va.v / 1000, 3)} L = ${U(v, 3, "M")}.`, steps: [`mol NaOH = ${Mb.s} M × ${fmt(Vb.v / 1000, 3)} L = ${k4(Mb.v * Vb.v / 1000)} mol.`, acid[1] > 1 ? `H₂SO₄ gives 2 H⁺, so it takes 2 NaOH: mol H₂SO₄ = ${k4(Mb.v * Vb.v / 1000)} ÷ 2 = ${k4(Mb.v * Vb.v / 2000)} mol.` : `${acid[0]} reacts 1:1 with NaOH, so mol ${acid[0]} = ${k4(Mb.v * Vb.v / 1000)} mol.`, `Molarity = mol ÷ L = ${k4(Mb.v * Vb.v / 1000 / acid[1])} ÷ ${fmt(Va.v / 1000, 3)} L = ${U(v, 3, "M")}.`] };
  };

  // Ch 5: q = mcΔT
  const METALS = [["water", 4.184], ["aluminum", 0.897], ["iron", 0.449], ["copper", 0.385], ["lead", 0.129]];
  G.heat = () => {
    const [name, c] = pk(METALS); const m = meas(20, 250, 3);
    const T1 = ri(15, 30) + ".0", T2 = ri(45, 95) + ".0"; const dT = +T2 - +T1;
    const q = m.v * c * dT;
    return { ch: 5, t: "Calorimetry", q: `${m.s} g of ${name} (c = ${c} J/g·°C) warms from ${T1} °C to ${T2} °C.\nHow much heat does it absorb?`, c: choices(U(q, 3, "J"), [U(m.v * c * +T2, 3, "J"), U(q / 1000, 3, "J"), U(m.v * dT / c, 3, "J"), U(-q, 3, "J")], q, 3, "J"), why: `q = mcΔT = ${m.s} × ${c} × ${dT.toFixed(1)} °C = ${U(q, 3, "J")}, positive because heat is absorbed.`, steps: [`ΔT = final − initial = ${T2} − ${T1} = ${dT.toFixed(1)} °C.`, `q = mcΔT = ${m.s} g × ${c} J/g·°C × ${dT.toFixed(1)} °C.`, `q = ${U(q, 3, "J")}, positive because the ${name} absorbs heat.`] };
  };

  // Ch 5: heat from a reaction with a given ΔH
  const COMB = [["CH4", "CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)", 1, -890], ["C3H8", "C₃H₈(g) + 5 O₂(g) → 3 CO₂(g) + 4 H₂O(l)", 1, -2220], ["C2H5OH", "C₂H₅OH(l) + 3 O₂(g) → 2 CO₂(g) + 3 H₂O(l)", 1, -1367], ["H2", "2 H₂(g) + O₂(g) → 2 H₂O(l)", 2, -572], ["C8H18", "2 C₈H₁₈(l) + 25 O₂(g) → 16 CO₂(g) + 18 H₂O(l)", 2, -10940]];
  G.dHmass = () => {
    const [f, eq, k, dH] = pk(COMB); const M = mm(f); const g = meas(2, 60, 3);
    const v = g.v / M / k * dH;
    return { ch: 5, t: "Enthalpy", q: `${eq}\nΔH = ${dH} kJ\nHow much heat is released when ${g.s} g of ${pretty(f)} burns?`.replace(/-/g, "−"), c: choices(U(-v, 3, "kJ released"), [k > 1 ? U(-g.v / M * dH, 3, "kJ released") : U(-g.v / M * dH / 2, 3, "kJ released"), U(-g.v * dH, 3, "kJ released"), U(-dH, 3, "kJ released")], -v, 3, "kJ released"), why: `${g.s} g ÷ ${M.toFixed(2)} = ${fmt(g.v / M, 3)} mol${k > 1 ? "; ΔH is for " + k + " mol, so ÷ " + k : ""}; × ${Math.abs(dH)} kJ = ${U(-v, 3, "kJ")}.`, steps: [`mol ${pretty(f)} = ${g.s} g ÷ ${M.toFixed(2)} g/mol = ${k4(g.v / M)} mol.`, k > 1 ? `The ΔH is for ${k} mol of ${pretty(f)}, so heat = ${k4(g.v / M)} mol × (${Math.abs(dH)} kJ ÷ ${k} mol).` : `The ΔH is for 1 mol of ${pretty(f)}, so heat = ${k4(g.v / M)} mol × ${Math.abs(dH)} kJ/mol.`, `Heat = ${U(-v, 3, "kJ released")} (ΔH is negative, so heat is released).`] };
  };

  // Ch 6: photon energy from wavelength
  G.photon = () => {
    const lam = ri(250, 750); const E = H * C / (lam * 1e-9); const nu = C / (lam * 1e-9);
    if (R() < 0.5) return { ch: 6, t: "Light & photons", q: `Wavelength: ${lam} nm\nh = 6.626 × 10⁻³⁴ J·s, c = 2.998 × 10⁸ m/s\nWhat is the energy of one photon of this light?`, c: choices(U(E, 3, "J"), [U(H * C / lam, 3, "J"), U(H * lam * 1e-9 / C, 3, "J"), U(H / (lam * 1e-9), 3, "J")], E, 3, "J"), why: `E = hc/λ with λ in meters (${lam} × 10⁻⁹ m): ${U(E, 3, "J")}.`, steps: [`Convert λ to meters: ${lam} nm = ${fmt(lam * 1e-9, 3)} m.`, "E = hc ÷ λ.", `E = (6.626 × 10⁻³⁴ J·s × 2.998 × 10⁸ m/s) ÷ (${fmt(lam * 1e-9, 3)} m) = ${U(E, 3, "J")}.`] };
    return { ch: 6, t: "Light & photons", q: `Wavelength: ${lam} nm\nc = 2.998 × 10⁸ m/s\nWhat is the frequency of this light?`, c: choices(U(nu, 3, "s⁻¹"), [U(C / lam, 3, "s⁻¹"), U(lam * 1e-9 / C, 3, "s⁻¹"), U(C * lam * 1e-9, 3, "s⁻¹")], nu, 3, "s⁻¹"), why: `ν = c/λ = 2.998 × 10⁸ m/s ÷ (${lam} × 10⁻⁹ m) = ${U(nu, 3, "s⁻¹")}.`, steps: [`Convert λ to meters: ${lam} nm = ${fmt(lam * 1e-9, 3)} m.`, "ν = c ÷ λ.", `ν = 2.998 × 10⁸ m/s ÷ (${fmt(lam * 1e-9, 3)} m) = ${U(nu, 3, "s⁻¹")}.`] };
  };

  // Ch 6: Bohr transition in hydrogen
  G.bohr = () => {
    const nf = ri(1, 3), ni = nf + ri(1, 4);
    const E = RB * (1 / (nf * nf) - 1 / (ni * ni));
    const lam = H * C / E * 1e9;
    const bs = [`ΔE = 2.179 × 10⁻¹⁸ J × (1/n(final)² − 1/n(initial)²), with n(final) = ${nf} and n(initial) = ${ni}.`, `1/${nf}² − 1/${ni}² = 1/${nf * nf} − 1/${ni * ni} = ${k4(1 / (nf * nf) - 1 / (ni * ni))}.`];
    if (R() < 0.5) return { ch: 6, t: "Bohr model", q: `A hydrogen electron drops from n = ${ni} to n = ${nf}.\nWhat is the energy of the emitted photon?`, c: choices(U(E, 4, "J"), [U(RB * (1 / nf - 1 / ni), 4, "J"), U(RB * (1 / (nf * nf) + 1 / (ni * ni)), 4, "J"), U(RB / (ni * ni), 4, "J")], E, 4, "J"), why: `ΔE = 2.179 × 10⁻¹⁸ J × (1/${nf}² − 1/${ni}²) = ${U(E, 4, "J")}.`, steps: bs.concat([`ΔE = 2.179 × 10⁻¹⁸ J × ${k4(1 / (nf * nf) - 1 / (ni * ni))} = ${U(E, 4, "J")}.`]) };
    return { ch: 6, t: "Bohr model", q: `A hydrogen electron drops from n = ${ni} to n = ${nf}.\nWhat wavelength of light is emitted?`, c: choices(U(lam, 4, "nm"), [U(H * C / (RB * (1 / nf - 1 / ni)) * 1e9, 4, "nm"), U(H * C / (RB / (ni * ni)) * 1e9, 4, "nm"), U(H * C / (RB * (1 / (nf * nf) + 1 / (ni * ni))) * 1e9, 4, "nm")], lam, 4, "nm"), why: `ΔE = 2.179 × 10⁻¹⁸ (1/${nf}² − 1/${ni}²) J, then λ = hc/ΔE = ${U(lam, 4, "nm")}.`, steps: bs.concat([`ΔE = 2.179 × 10⁻¹⁸ J × ${k4(1 / (nf * nf) - 1 / (ni * ni))} = ${fmt(E, 4)} J.`, `λ = hc ÷ ΔE = (6.626 × 10⁻³⁴ × 2.998 × 10⁸) ÷ (${fmt(E, 4)}) = ${fmt(lam * 1e-9, 4)} m.`, `Convert to nm (× 10⁹): ${U(lam, 4, "nm")}.`]) };
  };

  // Ch 6: electron configurations, Z 3 to 36
  const SYM = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr"];
  function config(z, noException) {
    const order = [["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6], ["4s", 2], ["3d", 10], ["4p", 6]];
    const cores = [[36, "[Kr]"], [18, "[Ar]"], [10, "[Ne]"], [2, "[He]"]];
    let core = "", start = 0, left = z;
    for (const [n, s] of cores) if (z > n) { core = s; left = z - n; start = { 2: 1, 10: 3, 18: 5, 36: 8 }[n]; break; }
    const parts = [];
    for (let i = start; i < order.length && left > 0; i++) { const k = Math.min(order[i][1], left); parts.push([order[i][0], k]); left -= k; }
    if (!noException && (z === 24 || z === 29)) { const s = parts.find(p => p[0] === "4s"), d = parts.find(p => p[0] === "3d"); s[1] = 1; d[1] += 1; }
    return (core ? core + " " : "") + parts.map(([o, k]) => o + sup(k)).join(" ");
  }
  function configSteps(z, el, right) {
    const core = right.match(/^\[(\w+)\]/), cz = core ? { He: 2, Ne: 10, Ar: 18, Kr: 36 }[core[1]] : 0;
    const st = [`${el} is element ${z}, so a neutral atom has ${z} electrons.`];
    if (core) st.push(`The noble gas before it is ${core[1]} (${cz} electrons), so write [${core[1]}] and place the other ${z - cz}.`);
    st.push("Fill in order: 1s 2s 2p 3s 3p 4s 3d 4p (s holds 2, p holds 6, d holds 10).");
    if (z === 24 || z === 29) st.push(`${el} is an exception: one 4s electron moves into 3d to make a ${z === 24 ? "half-filled" : "full"} d set.`);
    st.push(`So the configuration is ${right}.`);
    return st;
  }
  G.config = () => {
    const z = ri(3, 36); const el = SYM[z]; const right = config(z);
    const w = [config(z - 1), config(z + 1 > 36 ? z - 2 : z + 1)];
    if (z === 24 || z === 29) w.unshift(config(z, true));
    if (z >= 21 && z <= 30) w.push("[Ar] 3d" + sup(z - 18));
    if (z >= 5 && z <= 10) w.push("[He] 2s¹ 2p" + sup(z - 3));
    if (z >= 13 && z <= 18) w.push("[Ne] 3s¹ 3p" + sup(z - 11));
    if (z >= 31) w.push("[Ar] 4s² 4p" + sup(z - 30));
    w.push(config(z - 2 >= 1 ? z - 2 : z + 3), config(z + 2 <= 36 ? z + 2 : z - 3));
    return { ch: 6, t: "Electron configurations", q: `What is the ground-state electron configuration of ${el}?`, c: choices(right, w), why: `${el} has ${z} electrons: ${right}.${z === 24 || z === 29 ? " Cr and Cu move one 4s electron into 3d for a half-filled or full d set." : ""}`, steps: configSteps(z, el, right) };
  };

  // Ch 9: ideal gas law
  G.ideal = () => {
    const n = meas(0.150, 2.50, 3), T = ri(-20, 150), P = meas(0.750, 3.00, 3);
    const Tk = T + 273.15; const V = n.v * 0.08206 * Tk / P.v;
    if (R() < 0.5) return { ch: 9, t: "Ideal gas law", q: `Amount: ${n.s} mol\nTemperature: ${T}.0 °C\nPressure: ${P.s} atm\nR = 0.08206 L·atm/mol·K\nWhat volume does the gas occupy?`.replace("-", "−"), c: choices(U(V, 3, "L"), [T !== 0 ? U(n.v * 0.08206 * Math.max(T, 1) / P.v, 3, "L") : null, U(n.v * 8.314 * Tk / P.v, 3, "L"), U(P.v * n.v / (0.08206 * Tk), 3, "L")], V, 3, "L"), why: `V = nRT/P with T in K (${fx(Tk, 2)} K): ${U(V, 3, "L")}.`, steps: [`T in kelvin = ${fx(T, 1)} + 273.15 = ${fx(Tk, 2)} K.`, "PV = nRT, so V = nRT ÷ P.", `V = (${n.s} mol × 0.08206 × ${fx(Tk, 2)} K) ÷ ${P.s} atm = ${U(V, 3, "L")}.`] };
    const Pmm = Math.round(ri(650, 800)); const Vl = meas(1.00, 15.0, 3); const nn = Pmm * Vl.v / (62.36 * Tk);
    return { ch: 9, t: "Ideal gas law", q: `Volume: ${Vl.s} L\nPressure: ${Pmm} mmHg\nTemperature: ${T}.0 °C\nR = 62.36 L·mmHg/mol·K\nHow many moles of gas are there?`.replace("-", "−"), c: choices(U(nn, 3, "mol"), [U(Pmm * Vl.v / (0.08206 * Tk), 3, "mol"), T > 0 ? U(Pmm * Vl.v / (62.36 * T), 3, "mol") : null, U((Pmm / 760) * Vl.v / (62.36 * Tk), 3, "mol")], nn, 3, "mol"), why: `n = PV/RT with R = 62.36 L·mmHg/mol·K (P stays in mmHg) and T = ${fx(Tk, 2)} K: ${U(nn, 3, "mol")}.`, steps: [`T in kelvin = ${fx(T, 1)} + 273.15 = ${fx(Tk, 2)} K.`, "The pressure is in mmHg, so use R = 62.36 L·mmHg/(mol·K) and keep P in mmHg.", "PV = nRT, so n = PV ÷ RT.", `n = (${Pmm} mmHg × ${Vl.s} L) ÷ (62.36 × ${fx(Tk, 2)} K) = ${U(nn, 3, "mol")}.`] };
  };

  // Ch 9: combined gas law
  G.combined = () => {
    const V1 = meas(1.00, 9.00, 3), P1 = meas(0.800, 2.00, 3), P2 = meas(0.800, 2.00, 3); const T1 = ri(10, 40), T2 = ri(50, 150);
    const V2 = V1.v * P1.v / P2.v * (T2 + 273.15) / (T1 + 273.15);
    return { ch: 9, t: "Gas laws", q: `Start: ${V1.s} L at ${P1.s} atm and ${T1}.0 °C\nEnd: ${P2.s} atm and ${T2}.0 °C\nWhat is the gas's new volume?`, c: choices(U(V2, 3, "L"), [U(V1.v * P1.v / P2.v * T2 / T1, 3, "L"), U(V1.v * P2.v / P1.v * (T2 + 273.15) / (T1 + 273.15), 3, "L"), U(V1.v * P1.v / P2.v * (T1 + 273.15) / (T2 + 273.15), 3, "L")], V2, 3, "L"), why: `V₂ = V₁ × (P₁/P₂) × (T₂/T₁) with T in K (${fx(T1 + 273.15, 2)} and ${fx(T2 + 273.15, 2)} K): ${U(V2, 3, "L")}.`, steps: [`Convert to kelvin: T₁ = ${T1}.0 + 273.15 = ${fx(T1 + 273.15, 2)} K, T₂ = ${T2}.0 + 273.15 = ${fx(T2 + 273.15, 2)} K.`, "Combined gas law: P₁V₁/T₁ = P₂V₂/T₂, so V₂ = V₁ × (P₁/P₂) × (T₂/T₁).", `V₂ = ${V1.s} L × (${P1.s}/${P2.s}) × (${fx(T2 + 273.15, 2)}/${fx(T1 + 273.15, 2)}) = ${U(V2, 3, "L")}.`] };
  };

  // Ch 9: Graham's law
  const GASES = { H2: "H₂", He: "He", CH4: "CH₄", NH3: "NH₃", N2: "N₂", O2: "O₂", Ar: "Ar", CO2: "CO₂", SO2: "SO₂", Cl2: "Cl₂", Kr: "Kr", Xe: "Xe" };
  G.graham = () => {
    const ks = Object.keys(GASES); let a, b; do { a = pk(ks); b = pk(ks); } while (a === b || mm(a) >= mm(b));
    const r = Math.sqrt(mm(b) / mm(a));
    return { ch: 9, t: "Effusion & KMT", q: `How many times faster does ${GASES[a]} effuse than ${GASES[b]}?`, c: choices(fmt(r, 3) + " times", [fmt(mm(b) / mm(a), 3) + " times", fmt(1 / r, 3) + " times", fmt(Math.sqrt(mm(a) / mm(b)) * 2, 3) + " times"], r, 3, "times"), why: `rate ${GASES[a]}/rate ${GASES[b]} = √(${mm(b).toFixed(2)} / ${mm(a).toFixed(2)}) = ${fmt(r, 3)}; the lighter gas is faster.`, steps: [`Molar masses: ${GASES[a]} = ${mm(a).toFixed(2)} g/mol, ${GASES[b]} = ${mm(b).toFixed(2)} g/mol.`, "Graham's law: rate₁ ÷ rate₂ = √(M₂ ÷ M₁), so the lighter gas is faster.", `√(${mm(b).toFixed(2)} ÷ ${mm(a).toFixed(2)}) = √${k4(mm(b) / mm(a))} = ${fmt(r, 3)}, so ${GASES[a]} is ${fmt(r, 3)} times as fast.`] };
  };

  // Ch 9: gas collected over water
  const VP = { 20: 17.5, 21: 18.7, 22: 19.8, 23: 21.1, 24: 22.4, 25: 23.8, 26: 25.2, 27: 26.7, 28: 28.3 };
  G.overWater = () => {
    const T = ri(20, 28); const Pt = (ri(7400, 7700) / 10).toFixed(1); const v = +Pt - VP[T];
    const gas = pk(["O₂", "H₂", "N₂"]);
    return { ch: 9, t: "Dalton & gas over water", q: `${gas} is collected over water at ${T} °C.\nTotal pressure: ${Pt} mmHg\nVapor pressure of water at ${T} °C: ${VP[T]} mmHg\nWhat is the pressure of the ${gas}?`, c: choices(fx(v, 1) + " mmHg", [fx(+Pt + VP[T], 1) + " mmHg", Pt + " mmHg", fx(v / 760, 3) + " mmHg"]), why: `Dalton's law: P(${gas}) = P(total) − P(water) = ${Pt} − ${VP[T]} = ${fx(v, 1)} mmHg.`, steps: [`The gas in the bottle is a mix of ${gas} and water vapor.`, `Dalton's law: P(total) = P(${gas}) + P(water), so P(${gas}) = P(total) − P(water).`, `P(${gas}) = ${Pt} − ${VP[T]} = ${fx(v, 1)} mmHg.`] };
  };

  // Ch 9: gas stoichiometry at STP
  const METALS_H2 = [["Mg", "Mg + 2 HCl → MgCl₂ + H₂", 1, 1], ["Zn", "Zn + 2 HCl → ZnCl₂ + H₂", 1, 1], ["Al", "2 Al + 6 HCl → 2 AlCl₃ + 3 H₂", 2, 3]];
  G.gasStoich = () => {
    const [m, eq, a, b] = pk(METALS_H2); const g = meas(0.250, 3.00, 3);
    const n = g.v / AM[m] * b / a; const V = n * 22.4;
    return { ch: 9, t: "Gas stoichiometry", q: `${eq}\n${g.s} g of ${m} reacts completely.\nWhat volume of H₂ forms at STP?`, c: choices(U(V, 3, "L"), [b !== a ? U(g.v / AM[m] * 22.4, 3, "L") : U(g.v / AM[m] * 2 * 22.4, 3, "L"), U(g.v / AM[m] * a / b * 22.4, 3, "L") === U(V, 3, "L") ? U(g.v * 22.4, 3, "L") : U(g.v / AM[m] * a / b * 22.4, 3, "L"), U(g.v / AM[m] * b / a / 22.4, 3, "L")], V, 3, "L"), why: `${g.s} g ÷ ${AM[m]} = ${fmt(g.v / AM[m], 3)} mol ${m}${a !== b ? " × 3/2" : ""} = ${fmt(n, 3)} mol H₂ × 22.4 L/mol = ${U(V, 3, "L")}.`, steps: [`mol ${m} = ${g.s} g ÷ ${AM[m].toFixed(2)} g/mol = ${k4(g.v / AM[m])} mol.`, `The equation gives ${b} H₂ per ${a} ${m}, so mol H₂ = ${k4(g.v / AM[m])} × ${b}/${a} = ${k4(n)} mol.`, `At STP, V = ${k4(n)} mol × 22.4 L/mol = ${U(V, 3, "L")}.`] };
  };

  root.GEN = G;
  root.GEN_META = Object.keys(G).map(k => ({ key: k }));
  root.__genHelpers = { fmt, mm, parse, config };
})(typeof window !== "undefined" ? window : globalThis);
