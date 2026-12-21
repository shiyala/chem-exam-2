/* Shared pieces for showing a question, its steps and the link to its explanation page. */
(function (root) {
  "use strict";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // Constants and standard values. A question shows the ones its own worked solution uses,
  // so the numbers on screen are exactly the ones the answer key was computed with.
  // test: finds the value in the solution; inQ: finds it already written in the question.
  const CONSTS = [
    { test: /6\.022 × 10²³/, inQ: /6\.022/, show: () => "Avogadro's number = 6.022 × 10²³ /mol" },
    { test: /6\.626 × 10⁻³⁴|1\.986 × 10⁻²⁵/, inQ: /6\.626/, show: () => "h = 6.626 × 10⁻³⁴ J·s" },
    { test: /2\.998 × 10⁸|1\.986 × 10⁻²⁵/, inQ: /2\.998/, show: () => "c = 2.998 × 10⁸ m/s (speed of light)" },
    { test: /2\.179 × 10⁻¹⁸/, inQ: /2\.179/, show: () => "R_H = 2.179 × 10⁻¹⁸ J (Bohr: Eₙ = −R_H ÷ n²)" },
    { test: /1\.097 × 10⁷/, inQ: /1\.097/, show: () => "Rydberg constant = 1.097 × 10⁷ m⁻¹" },
    { test: /0\.08206/, inQ: /0\.08206/, show: () => "R = 0.08206 L·atm/(mol·K)" },
    { test: /62\.36/, inQ: /62\.36/, show: () => "R = 62.36 L·mmHg/(mol·K) = 62.36 L·torr/(mol·K)" },
    { test: /R = 8\.314|8\.314 J|× 8\.314|8\.314 L·kPa/, inQ: /8\.314/, show: s => /L·kPa/.test(s) ? "R = 8.314 L·kPa/(mol·K)" : "R = 8.314 J/(mol·K)" },
    { test: /\+ 273/, inQ: /\+ 273/, show: s => /273\.15/.test(s) ? "K = °C + 273.15" : "K = °C + 273" },
    { test: /\bSTP\b/, inQ: /STP means|STP = |273(\.15)? K/, show: () => "STP = 0 °C (273.15 K) and 1 atm" },
    { test: /760 (mmHg|torr)|÷ 760|\/ ?760/, inQ: /(^|[^\d.])760(?![\d])/, show: () => "1 atm = 760 mmHg = 760 torr" },
    { test: /101[.,]325|101\.3 kPa/, inQ: /101[.,]3/, show: () => "1 atm = 101,325 Pa = 101.325 kPa" },
    { test: /22\.4 L(?=[\s\S]*STP)|STP[\s\S]*22\.4 L/, inQ: /22\.4 L/, show: () => "1 mol of gas at STP = 22.4 L" },
    { test: /4\.184 J/, inQ: /4\.184/, show: s => /J\/cal|1 cal/.test(s) ? "1 cal = 4.184 J" : "Specific heat of water = 4.184 J/(g·°C)" }
  ];
  // a q line that is only constants, like "h = 6.626 × 10⁻³⁴ J·s, c = 2.998 × 10⁸ m/s", moves to the Given box
  const CONST_LINE = /^(h|c|R|R_H) = [\d.]+( × 10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)? [^,]*(, (h|c|R) = .*)?$/;
  function constsFor(item) {
    if (!item) return [];
    const sol = (item.steps || []).join("\n") + "\n" + (item.why || "");
    const q = String(item.q || ""), right = String((item.c || [])[0] || "");
    const out = [];
    for (const k of CONSTS) {
      if (!k.test.test(sol)) continue;
      if (k.inQ.test(q.split("\n").filter(l => !CONST_LINE.test(l.trim())).join("\n"))) continue; // already given as data in the question
      if (k.inQ.test(right)) continue; // never hand over the answer itself
      out.push(k.show(sol));
    }
    return out;
  }
  // Structural formulas drawn as SVG. atoms [label, x, y]; bonds [i, j, order]; lp = lone-pair dots [x1, y1, x2, y2]; tags = small labels [text, x, y]
  const MOLS = {
    "OCH-CH2-CN": { w: 330, h: 125, atoms: [["O", 25, 62], ["C", 90, 62], ["H", 90, 14], ["C", 165, 62], ["H", 165, 14], ["H", 165, 110], ["C", 240, 62], ["N", 305, 62]],
      bonds: [[0, 1, 2], [1, 2, 1], [1, 3, 1], [3, 4, 1], [3, 5, 1], [3, 6, 1], [6, 7, 3]],
      lp: [[19, 42, 31, 42], [19, 82, 31, 82], [321, 56, 321, 68]] },
    "OCH-CH2-CN-num": { w: 330, h: 125, atoms: [["O", 25, 62], ["C", 90, 62], ["H", 90, 14], ["C", 165, 62], ["H", 165, 110], ["H", 165, 14], ["C", 240, 62], ["N", 305, 62]],
      bonds: [[0, 1, 2], [1, 2, 1], [1, 3, 1], [3, 4, 1], [3, 5, 1], [3, 6, 1], [6, 7, 3]],
      lp: [[19, 42, 31, 42], [19, 82, 31, 82], [321, 56, 321, 68]], tags: [["C1", 106, 86], ["C2", 183, 86], ["C3", 240, 92]] },
    "H2C=CH2": { w: 260, h: 125, atoms: [["H", 40, 20], ["H", 40, 104], ["C", 95, 62], ["C", 165, 62], ["H", 220, 20], ["H", 220, 104]],
      bonds: [[0, 2, 1], [1, 2, 1], [2, 3, 2], [3, 4, 1], [3, 5, 1]] },
    "H3C-CN": { w: 280, h: 125, atoms: [["H", 25, 62], ["H", 90, 14], ["H", 90, 110], ["C", 90, 62], ["C", 165, 62], ["N", 240, 62]],
      bonds: [[0, 3, 1], [1, 3, 1], [2, 3, 1], [3, 4, 1], [4, 5, 3]], lp: [[256, 56, 256, 68]] },
    "H2C=CH-CN": { w: 330, h: 125, atoms: [["H", 30, 20], ["H", 30, 104], ["C", 85, 62], ["C", 160, 62], ["H", 160, 14], ["C", 235, 62], ["N", 305, 62]],
      bonds: [[0, 2, 1], [1, 2, 1], [2, 3, 2], [3, 4, 1], [3, 5, 1], [5, 6, 3]], lp: [[321, 56, 321, 68]] }
  };
  function molSVG(key) {
    const m = MOLS[key]; if (!m) return "";
    const A = m.atoms, gap = 13, out = [];
    for (const [i, j, o] of m.bonds) {
      const [, x1, y1] = A[i], [, x2, y2] = A[j], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, px = -uy, py = ux;
      const offs = o === 1 ? [0] : o === 2 ? [-4, 4] : [-6, 0, 6];
      for (const k of offs) out.push(`<line x1="${(x1 + ux * gap + px * k).toFixed(1)}" y1="${(y1 + uy * gap + py * k).toFixed(1)}" x2="${(x2 - ux * gap + px * k).toFixed(1)}" y2="${(y2 - uy * gap + py * k).toFixed(1)}"/>`);
    }
    const atoms = A.map(([t, x, y]) => `<text x="${x}" y="${y}" class="${t === "H" ? "mh" : "ma"}">${t}</text>`).join("");
    const dots = (m.lp || []).map(([a, b, c, d]) => `<circle cx="${a}" cy="${b}" r="2.6"/><circle cx="${c}" cy="${d}" r="2.6"/>`).join("");
    const tags = (m.tags || []).map(([t, x, y]) => `<text x="${x}" y="${y}" class="mt">${t}</text>`).join("");
    return `<div class="mol"><svg viewBox="0 0 ${m.w} ${m.h}" role="img" aria-label="Structural formula"><g class="mb">${out.join("")}</g>${atoms}<g class="ml">${dots}</g>${tags}</svg></div>`;
  }
  // Givens on their own lines in a box, constants in their own box, the actual question last and bold
  function qHTML(q, item) {
    const lines = String(q).split("\n").map(s => s.trim()).filter(Boolean);
    const ask = lines.pop() || "";
    const moved = lines.filter(l => CONST_LINE.test(l)).map(l => l.split(/, (?=(?:h|c|R) = )/)).flat();
    const data = lines.filter(l => !CONST_LINE.test(l));
    const found = item ? constsFor(Object.assign({}, item, { q })) : [];
    const lead = l => (l.match(/\d[\d.,]*/) || [""])[0];
    const consts = moved.filter(m => !found.some(f => lead(f) === lead(m))).concat(found);
    return (data.length ? `<div class="qgiven">${data.map(l => `<div class="gline">${esc(l)}</div>`).join("")}</div>` : "")
      + (consts.length ? `<div class="qconst"><div class="qclabel">Given</div>${consts.map(l => `<div class="cline">${esc(l)}</div>`).join("")}</div>` : "")
      + (item && item.mol ? molSVG(item.mol) : "")
      + `<p class="qask">${esc(ask)}</p>`;
  }
  function stepsHTML(steps) {
    return steps && steps.length ? `<ol class="steps">${steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : "";
  }
  // UTF-8 safe base64url, so a generated question can ride along in the link
  const b64 = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const unb64 = s => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));
  function explainLink(item, pick) {
    const p = pick != null && pick !== 0 ? "&p=" + pick : "";
    if (item.id && !item.gen) return "explain.html?v=5#id=" + encodeURIComponent(item.id) + p;
    return "explain.html?v=5#g=" + b64(JSON.stringify({ ch: item.ch, t: item.t, q: item.q, c: item.c, why: item.why, steps: item.steps })) + p;
  }
  root.QV = { esc, qHTML, constsFor, molSVG, stepsHTML, explainLink, b64, unb64 };
})(typeof window !== "undefined" ? window : globalThis);
