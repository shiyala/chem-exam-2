/* Links from every question and solution to the Material section that teaches it.
   matLinks(p) gives "Read in Material: ..." links for a practice, mock, today or printable-mock question;
   drillLinks(id) does the same for a drill. Links open #review/<chapter>/<section index>. */
(function () {
  const S = (c, ...i) => i.map(x => ["ch" + c, x]);

  /* Practice problems, the on-screen mock (M1 to M10) and today's class (T1 to T5), by number. */
  const BY_N = {
    1: S(6, 1, 2, 3, 4, 5), 2: S(6, 2), 3: S(6, 4),
    4: S(7, 1, 0), 5: S(7, 0, 2), 6: S(7, 3), 7: S(7, 4), 8: S(7, 5), 9: S(7, 6).concat(S(8, 6)),
    10: S(7, 7, 8), 11: S(7, 8), 12: S(7, 8), 13: S(7, 9), 14: S(8, 8), 15: S(8, 2, 5), 16: S(7, 3, 4, 9),
    17: S(9, 0), 18: S(9, 1), 19: S(9, 2, 3), 20: S(9, 4), 21: S(9, 4), 22: S(9, 5), 23: S(9, 6), 24: S(9, 6),
    25: S(9, 7), 26: S(9, 8), 27: S(9, 8, 9),
    M1: S(6, 1, 3, 2), M2: S(7, 3, 4, 8, 9).concat(S(8, 5)), M3: S(7, 7, 8), M4: S(8, 2, 5).concat(S(7, 9)),
    M5: S(7, 0, 1, 2), M6: S(9, 0, 1), M7: S(9, 3), M8: S(9, 4), M9: S(9, 6), M10: S(9, 5, 7),
    T1: S(9, 8), T2: S(9, 8), T3: S(9, 8), T4: S(9, 9), T5: S(9, 9)
  };
  /* The printable mock's questions, by topic. */
  const BY_TOPIC = [
    [/ion size/i, S(6, 2).concat(S(7, 1))],
    [/periodic trends/i, S(6, 7)],
    [/bond type/i, S(7, 0, 1)],
    [/lattice/i, S(7, 2)],
    [/bond enthalpy/i, S(7, 2)],
    [/lewis structure/i, S(7, 3, 4)],
    [/vsepr/i, S(7, 7, 8, 9).concat(S(8, 5))],
    [/σ and π/i, S(8, 2, 5)],
    [/manometer|pressure/i, S(9, 0, 1)],
    [/combined/i, S(9, 3)],
    [/ideal gas|density|molar mass/i, S(9, 4)],
    [/stoichiometry|limiting/i, S(9, 6)],
    [/over water|dalton/i, S(9, 5)],
    [/graham/i, S(9, 7)],
    [/kinetic/i, S(9, 8)],
    [/real gas/i, S(9, 9)]
  ];
  const BY_DRILL = {
    trends: S(6, 7),
    valence: S(7, 3), shapes: S(7, 8), domains: S(7, 7), hybrid: S(8, 5), polarity: S(7, 9), bondtype: S(7, 1),
    pressure: S(9, 0), idealgas: S(9, 4), combined: S(9, 3), dalton: S(9, 5), density: S(9, 4), graham: S(9, 7), urms: S(9, 8)
  };

  function chapter(id) { return (window.CHAPTERS || []).find(c => c.id === id); }
  function resolve(list) {
    return (list || []).map(([id, i]) => { const c = chapter(id); const s = c && c.sections[i]; return s ? { c, i, s } : null; }).filter(Boolean);
  }
  function sectionsFor(p) {
    if (!p) return [];
    if (BY_N[p.n]) return resolve(BY_N[p.n]);
    const hit = BY_TOPIC.find(([re]) => re.test(p.topic || ""));
    return hit ? resolve(hit[1]) : [];
  }
  const href = x => `#review/${x.c.id}/${x.i}`;
  function html(list, from) {
    if (!list.length) return "";
    const a = list.map(x => `<a href="${href(x)}" data-from="${from || ""}">${x.c.ch}: ${R(x.s.title)}</a>`);
    return `<span class="mat-lab">Read in Material:</span> ${a.join('<span class="mat-sep"> · </span>')}`;
  }
  /* Plain text for paper (the printed answer key). */
  function text(list) { return list.length ? "Material: " + list.map(x => `${x.c.ch}, ${x.s.title}`).join("; ") : ""; }

  window.matLinks = (p, from) => html(sectionsFor(p), from);
  window.matText = p => text(sectionsFor(p));
  window.drillLinks = id => html(resolve(BY_DRILL[id]), "");
  window.__matSections = sectionsFor;

  /* "Back to the question": remember where a link was followed from, and put the reader back there. */
  const KEY = "chm101-exam3-matback";
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest(".mat-links a");
    if (!a) return;
    const card = a.closest("[id]");
    try { sessionStorage.setItem(KEY, JSON.stringify({ hash: location.hash || "#practice", id: card ? card.id : "", y: window.scrollY })); } catch (err) { /* private mode */ }
  });
  let pendingScroll = null;
  window.__matBack = () => { try { return JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { return null; } };
  window.__matGoBack = () => {
    const b = window.__matBack(); if (!b) return;
    try { sessionStorage.removeItem(KEY); } catch (e) { /* private mode */ }
    pendingScroll = b;
    location.hash = b.hash;
  };
  window.addEventListener("hashchange", () => {   // runs after app.js has drawn the page
    if (!pendingScroll) return;
    const b = pendingScroll; pendingScroll = null;
    setTimeout(() => {
      const t = b.id && document.getElementById(b.id);
      if (t) { t.scrollIntoView({ block: "start" }); t.classList.add("mat-return"); setTimeout(() => t.classList.remove("mat-return"), 1600); }
      else window.scrollTo(0, b.y || 0);
    }, 0);
  });
})();
