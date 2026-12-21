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
    if (item.id && !item.gen) return "explain.html?v=4#id=" + encodeURIComponent(item.id) + p;
    return "explain.html?v=4#g=" + b64(JSON.stringify({ ch: item.ch, t: item.t, q: item.q, c: item.c, why: item.why, steps: item.steps })) + p;
  }
  root.QV = { esc, qHTML, constsFor, stepsHTML, explainLink, b64, unb64 };
})(typeof window !== "undefined" ? window : globalThis);
