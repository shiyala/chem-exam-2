/* Explanation page: the question, the right answer, every step, and the lesson for its topic.
   Link forms: explain.html#id=<bank id>  or  explain.html#g=<base64url JSON of a generated question>; &p=<index in c of the pick> */
(function () {
  "use strict";
  const { esc, qHTML, stepsHTML, unb64 } = window.QV;
  const byId = {}; (window.BANK || []).forEach(q => { byId[q.id] = q; });
  const L = window.LESSONS || {};

  function read() {
    const h = new URLSearchParams(location.hash.slice(1));
    let it = null;
    if (h.get("id")) it = byId[h.get("id")] || null;
    else if (h.get("g")) { try { const o = JSON.parse(unb64(h.get("g"))); if (o && typeof o.q === "string" && Array.isArray(o.c)) it = o; } catch (e) { it = null; } }
    const p = h.has("p") ? parseInt(h.get("p"), 10) : null;
    return { it, pick: Number.isInteger(p) && p > 0 && it && p < it.c.length ? p : null };
  }

  function lessonHTML(t) {
    const l = L[t]; if (!l) return "";
    return `<section class="card">
      <h2>Lesson: ${esc(t)}</h2>
      <p>${esc(l.sum)}</p>
      <h3>Key rules</h3><ul>${(l.rules || []).map(r => `<li>${esc(r)}</li>`).join("")}</ul>
      ${l.ex ? `<h3>Worked example</h3><div class="ex">${qHTML(l.ex.q, { q: l.ex.q, steps: l.ex.steps, c: [l.ex.a], mol: l.ex.mol })}${stepsHTML(l.ex.steps)}<p class="ans">Answer: ${esc(l.ex.a)}</p></div>` : ""}
      <h3>Common mistakes</h3><ul>${(l.traps || []).map(r => `<li>${esc(r)}</li>`).join("")}</ul>
    </section>`;
  }

  function render() {
    const { it, pick } = read();
    const box = document.getElementById("xp");
    if (!it) { box.innerHTML = `<section class="card"><p>This explanation link doesn't point to a question. Go back to the quiz and tap the link under a question.</p></section>`; return; }
    const choices = it.c.map((c, i) => i === 0 ? `<li class="right"><span class="tag">✓ Right answer</span>${esc(c)}</li>` : i === pick ? `<li class="wrong"><span class="tag">✗ Your answer</span>${esc(c)}</li>` : `<li>${esc(c)}</li>`);
    // right answer first, then your pick, then the rest
    const ordered = [choices[0]].concat(pick != null ? [choices[pick]] : [], choices.filter((_, i) => i !== 0 && i !== pick));
    box.innerHTML = `
      <section class="card">
        <div class="qmeta"><span class="pill">Ch ${esc(it.ch)} · ${esc(it.t)}</span></div>
        <div class="qtext">${qHTML(it.q, it)}</div>
        <ul class="clist">${ordered.join("")}</ul>
      </section>
      <section class="card">
        <h2>How to solve it</h2>
        ${it.steps && it.steps.length ? stepsHTML(it.steps) + `<p class="inshort">In short: ${esc(it.why)}</p>` : `<p>${esc(it.why)}</p>`}
      </section>
      ${lessonHTML(it.t)}`;
    document.title = `${it.t} · Explanation · Chem 101`;
    window.scrollTo({ top: 0 });
  }

  // Back goes to the open quiz when we came from it, so it keeps your place
  function back(e) {
    let fromQuiz = false;
    try { const r = new URL(document.referrer); fromQuiz = r.origin === location.origin && /\/final\/(index\.html)?$/.test(r.pathname); } catch (err) {}
    if (fromQuiz && history.length > 1) { e.preventDefault(); history.back(); }
  }
  document.getElementById("back").addEventListener("click", back);
  document.getElementById("back2").addEventListener("click", back);
  window.addEventListener("hashchange", render);
  render();
})();
