/* CHM 101 final: endless multiple choice.
   Pulls from the written bank (BANK) and the number generators (GEN), picks a topic by weight,
   and walks a shuffled queue inside each topic so nothing repeats until that topic has cycled.
   Everything is saved in this browser's local storage. */
(function () {
  "use strict";
  const KEY = "chm101-final-v1";
  const CHAPTER_NAMES = { 1: "Matter & measurement", 2: "Atoms & compounds", 3: "Moles & solutions", 4: "Reactions & stoichiometry", 5: "Thermochemistry", 6: "Light & electrons", 7: "Bonding", 8: "Hybridization", 9: "Gases" };
  // Topics missed on the graded Exam 1, practiced about twice as often
  const BOOST = { "Physical vs chemical": 2.5, "Sig figs": 2, "Measurement & units": 2, "Moles & molar mass": 2 };
  // Each generator, by the topic it serves (looked up from one sample)
  const GEN = window.GEN || {};
  const GEN_COPIES = 3; // a generator sits in its topic's queue this many times per cycle

  /* ---------- data ---------- */
  const byId = {};
  (window.BANK || []).forEach(q => { byId[q.id] = q; });
  const pools = {}; // topic -> { ch, keys: [] }
  const addKey = (ch, t, k) => { (pools[t] = pools[t] || { ch, keys: [] }).keys.push(k); };
  (window.BANK || []).forEach(q => addKey(q.ch, q.t, q.id));
  const genTopic = {};
  for (const name in GEN) {
    try { const s = GEN[name](); genTopic[name] = s.t; for (let i = 0; i < GEN_COPIES; i++) addKey(s.ch, s.t, "g:" + name + "#" + i); } catch (e) { /* skip a broken generator */ }
  }
  const TOTAL_WRITTEN = (window.BANK || []).length;

  /* ---------- saved state ---------- */
  const blank = () => ({ v: 1, queues: {}, stats: {}, misses: [], total: { a: 0, r: 0 }, chapters: [1, 2, 3, 4, 5, 6, 7, 8, 9], autoNext: true });
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  /* ---------- helpers ---------- */
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const $ = id => document.getElementById(id);

  function topicWeight(t) {
    let w = BOOST[t] || 1;
    const st = S.stats[t];
    if (st && st.a >= 4) w *= 1 + 2 * (1 - st.r / st.a); // topics you miss here come up more
    return w;
  }
  function pickTopic() {
    const ts = Object.keys(pools).filter(t => S.chapters.includes(pools[t].ch));
    if (!ts.length) return null;
    let sum = 0; const ws = ts.map(t => (sum += topicWeight(t)));
    const x = Math.random() * sum;
    return ts[ws.findIndex(w => w >= x)];
  }
  function nextKeyIn(t) {
    let q = (S.queues[t] || []).filter(k => pools[t].keys.includes(k));
    if (!q.length) {
      q = shuffle(pools[t].keys);
      if (q.length > 1 && q[0] === lastKey) q.push(q.shift());
    }
    const k = q.shift(); S.queues[t] = q; return k;
  }
  function makeItem(k) {
    if (k.startsWith("g:")) {
      const name = k.slice(2).split("#")[0];
      const g = GEN[name](); return Object.assign({ key: "g:" + name + ":" + Date.now() + Math.random().toString(36).slice(2, 6), gen: name }, g);
    }
    const q = byId[k]; return q ? Object.assign({ key: k }, q) : null;
  }

  /* ---------- quiz flow ---------- */
  let mode = "practice", cur = null, order = [], answered = false, lastKey = null, timer = null, session = { a: 0, r: 0 }, sinceMiss = 0, reviewQueue = [];

  function missIndex(item) { return S.misses.findIndex(m => m.key === item.key); }
  function addMiss(item) {
    if (missIndex(item) >= 0) return;
    S.misses.push(item.gen ? { key: item.key, item: { ch: item.ch, t: item.t, q: item.q, c: item.c, why: item.why, steps: item.steps, gen: item.gen } } : { key: item.key });
    if (S.misses.length > 200) S.misses.shift();
  }
  function missToItem(m) { return m.item ? Object.assign({ key: m.key, fromMiss: true }, m.item) : byId[m.key] ? Object.assign({ key: m.key, fromMiss: true }, byId[m.key]) : null; }

  function next() {
    clearTimeout(timer);
    let item = null;
    if (mode === "review") {
      S.misses = S.misses.filter(m => missToItem(m));
      if (!S.misses.length) { cur = null; save(); return renderCleared(); }
      if (!reviewQueue.length) reviewQueue = shuffle(S.misses.map(m => m.key));
      if (reviewQueue.length > 1 && reviewQueue[0] === (cur && cur.key)) reviewQueue.push(reviewQueue.shift());
      const k = reviewQueue.shift(); const m = S.misses.find(x => x.key === k);
      item = m ? missToItem(m) : null;
      if (!item) return next();
    } else {
      // every so often bring back something you missed, until you get it right
      const due = S.misses.filter(m => { const it = missToItem(m); return it && S.chapters.includes(it.ch) && m.key !== lastKey; });
      if (due.length && sinceMiss >= 4 && Math.random() < 0.35) { item = missToItem(due[Math.floor(Math.random() * due.length)]); sinceMiss = 0; }
      else {
        const t = pickTopic(); if (!t) return renderNoChapters();
        for (let tries = 0; tries < 5 && !item; tries++) { const k = nextKeyIn(t); try { item = makeItem(k); } catch (e) { item = null; } if (item) lastKey = k; }
        sinceMiss++;
        if (!item) return next();
      }
    }
    cur = item; answered = false;
    order = shuffle(item.c.map((_, i) => i));
    // remember the open question, so coming back from an explanation page doesn't skip it
    S.cur = { it: item, order, mode };
    save(); render();
  }

  function answer(pos) {
    if (answered || !cur) return;
    answered = true; S.cur = null;
    const pick = order[pos], right = pick === 0;
    session.a++; S.total.a++; if (right) { session.r++; S.total.r++; }
    const st = S.stats[cur.t] = S.stats[cur.t] || { a: 0, r: 0 }; st.a++; if (right) st.r++;
    if (right) { const i = missIndex(cur); if (i >= 0) { S.misses.splice(i, 1); reviewQueue = reviewQueue.filter(k => k !== cur.key); } }
    else { addMiss(cur); if (mode === "review") reviewQueue.push(cur.key); }
    save();
    document.querySelectorAll(".opt").forEach((b, i) => {
      b.disabled = true;
      if (order[i] === 0) b.classList.add("right");
      else if (i === pos) b.classList.add("wrong");
      else b.classList.add("dim");
    });
    const fb = $("fb");
    fb.className = "fb " + (right ? "ok" : "no");
    const link = QV.explainLink(cur, pick);
    fb.innerHTML = right
      ? `<b>✓ Right.</b>${cur.fromMiss ? " That one is off your misses list." : ""} <span class="why">${esc(cur.why)}</span><a class="xlink" href="${esc(link)}">See the steps and the lesson →</a>`
      : `<b>✗ The answer is ${esc(cur.c[0])}.</b>${cur.steps && cur.steps.length ? `<span class="stephead">How to get it:</span>${QV.stepsHTML(cur.steps)}` : ` <span class="why">${esc(cur.why)}</span>`}<a class="xlink" href="${esc(link)}">Full explanation and lesson →</a>`;
    fb.querySelector(".xlink").addEventListener("click", () => clearTimeout(timer));
    fb.hidden = false;
    $("next").hidden = false;
    $("next").textContent = mode === "review" && !S.misses.length ? "All cleared. Back to practice" : "Next question";
    renderScore();
    if (right && S.autoNext) { $("next").textContent = "Next (auto)"; timer = setTimeout(next, 1500); }
    requestAnimationFrame(() => { const r = $("next").getBoundingClientRect(); if (r.bottom > window.innerHeight - 8) $("next").scrollIntoView({ block: "end", behavior: "smooth" }); });
  }

  /* ---------- rendering ---------- */
  function renderScore() {
    const pct = x => x.a ? Math.round(100 * x.r / x.a) + "%" : "–";
    $("score").innerHTML = `<b>${session.r}/${session.a}</b> <span class="muted">this sitting · ${pct(session)}</span>`;
    $("alltime").textContent = `All time ${S.total.r}/${S.total.a}`;
    const n = S.misses.length;
    $("missBtn").textContent = mode === "review" ? "Back to practice" : `My misses (${n})`;
    $("missBtn").disabled = mode !== "review" && n === 0;
  }
  function render() {
    renderScore();
    const it = cur;
    $("qcard").innerHTML = `
      <div class="qmeta"><span class="pill">Ch ${it.ch} · ${esc(it.t)}</span>${mode === "review" ? '<span class="pill missed">Review</span>' : it.fromMiss ? '<span class="pill missed">Missed before</span>' : ""}</div>
      <div class="qtext">${QV.qHTML(it.q, it)}</div>
      <div class="opts" role="group" aria-label="Choices">${order.map((ci, i) => `<button class="opt" type="button" data-i="${i}"><span class="key">${"ABCD"[i] || i + 1}</span><span class="otext">${esc(it.c[ci])}</span></button>`).join("")}</div>
      <div id="fb" class="fb" hidden aria-live="polite"></div>
      <button id="next" class="btn big" type="button" hidden>Next question</button>`;
    document.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => answer(+b.dataset.i)));
    $("next").addEventListener("click", () => { if (mode === "review" && !S.misses.length) { mode = "practice"; } next(); });
    window.scrollTo({ top: 0 });
  }
  function renderCleared() {
    renderScore();
    $("qcard").innerHTML = `<p class="qtext">Your misses list is empty. Nice work.</p><button id="back" class="btn big" type="button">Back to practice</button>`;
    $("back").addEventListener("click", () => { mode = "practice"; next(); });
  }
  function renderNoChapters() {
    renderScore();
    $("qcard").innerHTML = `<p class="qtext">Pick at least one chapter in Settings.</p>`;
  }
  function renderSettings() {
    $("chaps").innerHTML = Object.keys(CHAPTER_NAMES).map(c => `<button type="button" class="chip-pick${S.chapters.includes(+c) ? " on" : ""}" data-c="${c}">Ch ${c} <small>${CHAPTER_NAMES[c]}</small></button>`).join("");
    $("chaps").querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
      const c = +b.dataset.c; S.chapters = S.chapters.includes(c) ? S.chapters.filter(x => x !== c) : S.chapters.concat(c).sort(); save(); renderSettings();
    }));
    $("auto").checked = !!S.autoNext;
    const weak = Object.keys(S.stats).filter(t => S.stats[t].a >= 4).map(t => ({ t, p: S.stats[t].r / S.stats[t].a })).sort((a, b) => a.p - b.p).slice(0, 5);
    $("weak").innerHTML = weak.length ? "Your weakest topics here so far: " + weak.map(w => `${esc(w.t)} (${Math.round(w.p * 100)}%)`).join(", ") + "." : "";
  }

  /* ---------- wiring ---------- */
  function init() {
    $("count").textContent = `${TOTAL_WRITTEN} written questions plus ${Object.keys(genTopic).length} kinds of calculation with new numbers every time`;
    $("missBtn").addEventListener("click", () => { mode = mode === "review" ? "practice" : "review"; reviewQueue = []; next(); });
    $("setBtn").addEventListener("click", () => { const p = $("settings"); p.hidden = !p.hidden; if (!p.hidden) renderSettings(); });
    $("setClose").addEventListener("click", () => { $("settings").hidden = true; if (!cur || !S.chapters.includes(cur.ch)) next(); });
    $("all").addEventListener("click", () => { S.chapters = [1, 2, 3, 4, 5, 6, 7, 8, 9]; save(); renderSettings(); });
    $("auto").addEventListener("change", e => { S.autoNext = e.target.checked; save(); });
    $("resetScore").addEventListener("click", () => { if (confirm("Reset your score and topic stats? Your misses list stays.")) { S.total = { a: 0, r: 0 }; S.stats = {}; session = { a: 0, r: 0 }; save(); renderSettings(); renderScore(); } });
    $("clearMiss").addEventListener("click", () => { if (confirm("Clear your misses list?")) { S.misses = []; reviewQueue = []; save(); if (mode === "review") { mode = "practice"; next(); } else renderScore(); } });
    document.addEventListener("keydown", e => {
      if (e.target.closest && e.target.closest("input, textarea, .calc-panel, .pt-over")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const n = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
      if (n != null && !answered && document.querySelectorAll(".opt")[n]) { e.preventDefault(); answer(n); }
      else if ((e.key === "Enter" || e.key === " ") && answered && !$("next").hidden && document.activeElement?.id !== "next") { e.preventDefault(); next(); }
    });
    // pick up the question that was open when this page was left
    const c = S.cur;
    if (c && c.it && Array.isArray(c.order)) {
      const fresh = byId[c.it.key] ? Object.assign({ key: c.it.key }, c.it.fromMiss ? { fromMiss: true } : {}, byId[c.it.key]) : c.it;
      if (fresh.c && fresh.c.length === c.order.length && S.chapters.includes(fresh.ch)) {
        cur = fresh; order = c.order; answered = false; if (c.mode === "review" && S.misses.length) mode = "review"; render(); return;
      }
    }
    next();
  }
  window.__final = { state: () => S, pools, next, answer, cur: () => cur, order: () => order, setMode: m => { mode = m; } };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
