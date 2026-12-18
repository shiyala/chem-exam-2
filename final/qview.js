/* Shared pieces for showing a question, its steps and the link to its explanation page. */
(function (root) {
  "use strict";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // Givens on their own lines in a box, the actual question last and bold
  function qHTML(q) {
    const lines = String(q).split("\n").map(s => s.trim()).filter(Boolean);
    const ask = lines.pop() || "";
    return (lines.length ? `<div class="qgiven">${lines.map(l => `<div class="gline">${esc(l)}</div>`).join("")}</div>` : "") + `<p class="qask">${esc(ask)}</p>`;
  }
  function stepsHTML(steps) {
    return steps && steps.length ? `<ol class="steps">${steps.map(s => `<li>${esc(s)}</li>`).join("")}</ol>` : "";
  }
  // UTF-8 safe base64url, so a generated question can ride along in the link
  const b64 = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const unb64 = s => decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/"))));
  function explainLink(item, pick) {
    const p = pick != null && pick !== 0 ? "&p=" + pick : "";
    if (item.id && !item.gen) return "explain.html?v=2#id=" + encodeURIComponent(item.id) + p;
    return "explain.html?v=2#g=" + b64(JSON.stringify({ ch: item.ch, t: item.t, q: item.q, c: item.c, why: item.why, steps: item.steps })) + p;
  }
  root.QV = { esc, qHTML, stepsHTML, explainLink, b64, unb64 };
})(typeof window !== "undefined" ? window : globalThis);
