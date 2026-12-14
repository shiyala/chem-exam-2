/* Today's class (Mon Dec 14): Dr. Butler's "Chapter 9 - Kinetic Molecular Theory & Real Gases" in-class questions,
   all five, in her order. No answer key was posted on D2L, so the answers here are worked out. */
(function () {
  const RGAS = 8.314;
  function mbPath(Mkg, T, x0, y0, w, h, vmax, ymax) {
    const pts = [];
    for (let i = 0; i <= 120; i++) {
      const v = vmax * i / 120;
      const a = Mkg / (2 * RGAS * T);
      const f = 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * v * v * Math.exp(-a * v * v);
      pts.push((x0 + w * v / vmax).toFixed(1) + " " + (y0 - h * Math.min(f / ymax, 1.05)).toFixed(1));
    }
    return "M" + pts.join(" L");
  }
  function speedFigure() {
    const W = 172, H = 120, top = 26, gap = 46;
    const L = (x0, title, curves, vmax, ymax, ticks) => {
      const y0 = top + H;
      let s = `<text x="${x0 + W / 2}" y="16" text-anchor="middle" class="sm">${title}</text>`;
      s += `<path class="thin" d="M${x0} ${top - 4} L${x0} ${y0} L${x0 + W + 4} ${y0}"/>`;
      ticks.forEach(t => { const x = x0 + W * t / vmax; s += `<path class="thin" d="M${x} ${y0} L${x} ${y0 + 4}"/><text x="${x}" y="${y0 + 16}" text-anchor="middle" class="sm mu">${t}</text>`; });
      s += `<text x="${x0 + W / 2}" y="${y0 + 32}" text-anchor="middle" class="sm mu">speed (m/s)</text>`;
      curves.forEach(c => {
        s += `<path class="${c.cls}" d="${mbPath(c.M, c.T, x0, y0, W, H, vmax, ymax)}"/>`;
        const a = c.M / (2 * RGAS * c.T), vp = Math.sqrt(1 / a), fp = 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * vp * vp * Math.exp(-1);
        s += `<text x="${(x0 + W * vp / vmax + c.dx).toFixed(1)}" y="${(y0 - H * Math.min(fp / ymax, 1.05) - 4).toFixed(1)}" class="sm ${c.tc}">${c.label}</text>`;
      });
      return s;
    };
    const left = L(8, "N₂ at three temperatures", [
      { M: 0.028, T: 100, cls: "s-ac", tc: "ac", label: "100 K", dx: 4 },
      { M: 0.028, T: 300, cls: "s-gd", tc: "gd", label: "300 K", dx: 6 },
      { M: 0.028, T: 700, cls: "s-wn", tc: "wn", label: "700 K", dx: 6 }
    ], 1500, 0.0046, [0, 500, 1000, 1500]);
    const right = L(8 + W + gap, "Different gases at 298 K", [
      { M: 0.032, T: 298, cls: "s-ac", tc: "ac", label: "O₂", dx: -14 },
      { M: 0.018, T: 298, cls: "s-gd", tc: "gd", label: "H₂O", dx: 2 },
      { M: 0.004, T: 298, cls: "s-wn", tc: "wn", label: "He", dx: -6 },
      { M: 0.002, T: 298, cls: "s-bd", tc: "bd", label: "H₂", dx: 4 }
    ], 3000, 0.0024, [0, 1000, 2000, 3000]);
    return `<figure class="dg"><svg viewBox="0 0 ${2 * W + gap + 32} ${top + H + 40}" role="img" aria-label="Speed distributions. Left: N2 at 100, 300 and 700 K; the hotter the gas, the lower, wider and further right the curve. Right: O2, H2O, He and H2 at 298 K; the lighter the gas, the lower, wider and further right the curve.">${left}${right}</svg>
<figcaption>Redrawn from the curves on her sheet. Left: one gas, three temperatures. Right: four gases, one temperature. Each curve's peak is the most likely speed.</figcaption></figure>`;
  }

  const TODAY = [
    { n: "T1", ch: "Ch 9", topic: "Assumptions of kinetic molecular theory",
      q: "Identify each statement as True or False according to the basic assumptions of kinetic molecular theory. Gas particles:<br>(a) are far apart<br>(b) have a significant volume with respect to the volume of the container they occupy<br>(c) move rapidly in a constant random motion<br>(d) lose kinetic energy when colliding",
      checks: [
        { label: "(a)", choice: TF, answer: "true" },
        { label: "(b)", choice: TF, answer: "false" },
        { label: "(c)", choice: TF, answer: "true" },
        { label: "(d)", choice: TF, answer: "false" }
      ],
      hint: "The five KMT assumptions: tiny particles far apart, constant random motion, elastic collisions, no attractions or repulsions, and average kinetic energy set by temperature alone.",
      sol: "(a) <b>True</b>. The particles are far apart compared with their size.<br>(b) <b>False</b>. Their own volume is negligible next to the container's volume. (That's the assumption the van der Waals <i>b</i> corrects.)<br>(c) <b>True</b>. They move fast, in straight lines, in random directions.<br>(d) <b>False</b>. Collisions are elastic: the total kinetic energy is the same before and after." },
    { n: "T2", ch: "Ch 9", topic: "Speed distributions",
      q: "Identify each statement as True or False in regards to the distributions of speeds found for different gases at different temperatures (the graphs above).<br>(a) The distributions are symmetrical.<br>(b) The more massive the particle the faster the speeds.<br>(c) The lower the temperature the slower the average speed.<br>(d) Broader distributions are caused by higher temperatures and heavier particles.",
      checks: [
        { label: "(a)", choice: TF, answer: "false" },
        { label: "(b)", choice: TF, answer: "false" },
        { label: "(c)", choice: TF, answer: "true" },
        { label: "(d)", choice: TF, answer: "false" }
      ],
      hint: "Look at where each peak sits and how wide each curve is. u_rms = √(3RT/M): T on top, M on the bottom.",
      sol: "(a) <b>False</b>. Each curve rises steeply and trails off in a long tail toward high speeds, so it's lopsided.<br>(b) <b>False</b>. It's the other way round: heavier particles are slower (O₂ peaks left of H₂). u_rms = √(3RT/M), so a bigger M gives a smaller speed.<br>(c) <b>True</b>. Lower T moves the whole curve to the left.<br>(d) <b>False</b>. Higher temperature does broaden the curve, but so do <i>lighter</i> particles, not heavier ones. One wrong half makes the statement false." },
    { n: "T3", ch: "Ch 9", topic: "Two gases at the same T and P",
      q: "Consider 2 gases, A and B, each in a 1.0 L container with both gases at the same temperature and pressure. The mass of gas A in the container is 0.25 g and the mass of gas B in the container is 0.51 g.<br>(a) Which gas sample has the most molecules present?<br>(b) Which gas sample has the largest average kinetic energy?<br>(c) Which gas sample has the fastest average speed?",
      checks: [
        { label: "(a)", choice: ["A", "B", "same"], answer: "same" },
        { label: "(b)", choice: ["A", "B", "same"], answer: "same" },
        { label: "(c)", choice: ["A", "B", "same"], answer: "A" }
      ],
      hint: "Same P, V and T: what does PV = nRT say about n? Average kinetic energy depends only on T.",
      sol: "(a) <b>Same</b>. n = PV/RT, and P, V and T are all the same, so both containers hold the same number of moles and of molecules (Avogadro's law).<br>(b) <b>Same</b>. Average kinetic energy depends only on temperature, and the temperatures are equal.<br>(c) <b>A</b>. Same number of molecules but A's sample weighs less, so A's molar mass is smaller (about half of B's). Lighter particles move faster at the same T." },
    { n: "T4", ch: "Ch 9", topic: "Ideal gas law vs. van der Waals for CO₂",
      q: "One mole of carbon dioxide gas at 373 K occupies 536 mL at 50.0 atmosphere pressure. What is the calculated value of the pressure using the Ideal gas equation and Van der Waals equation? [Data: van der Waals constants for carbon dioxide: a = 3.61 L²·atm·mol⁻², b = 0.0428 L·mol⁻¹.] Calculate the % error of each value from that observed.<br>(a) Ideal gas pressure<br>(b) % error of the ideal value<br>(c) Van der Waals pressure<br>(d) % error of the van der Waals value",
      checks: [
        { label: "(a)", value: 57.1, sf: 3, units: ["atm"] },
        { label: "(b) %", value: 14.2, tol: 0.03, units: null },
        { label: "(c)", value: 49.5, sf: 3, units: ["atm"] },
        { label: "(d) %", value: -1.0, tol: 0.05, units: null, abs: true }
      ],
      hint: "Change 536 mL to 0.536 L first. Van der Waals: P = nRT/(V − nb) − an²/V². % error = (calculated − observed) ÷ observed × 100.",
      sol: "V = 0.536 L, n = 1 mol, T = 373 K, R = 0.08206 L·atm/(mol·K).<br>(a) P = nRT/V = (1)(0.08206)(373) ÷ 0.536 = 30.61 ÷ 0.536 = <b>57.1 atm</b>.<br>(b) (57.1 − 50.0) ÷ 50.0 × 100 = <b>+14.2%</b> (too high).<br>(c) P = nRT/(V − nb) − an²/V²<br>= 30.61 ÷ (0.536 − 0.0428) − (3.61)(1)² ÷ (0.536)²<br>= 30.61 ÷ 0.4932 − 3.61 ÷ 0.2873<br>= 62.06 − 12.57 = <b>49.5 atm</b>.<br>(d) (49.5 − 50.0) ÷ 50.0 × 100 = <b>−1.0%</b>.<br>Van der Waals is far closer because at 50 atm in about half a liter the molecules' own size and their attractions both matter." },
    { n: "T5", ch: "Ch 9", topic: "Which has the smallest a and the largest b",
      q: "Predict which of the substances {NH3}, {N2}, {CH2Cl2}, {Cl2}, {CCl4} has the smallest van der Waals \"a\" constant and which has the largest \"b\" constant.",
      checks: [
        { label: "smallest a", choice: ["{NH3}", "{N2}", "{CH2Cl2}", "{Cl2}", "{CCl4}"], answer: "{N2}" },
        { label: "largest b", choice: ["{NH3}", "{N2}", "{CH2Cl2}", "{Cl2}", "{CCl4}"], answer: "{CCl4}" }
      ],
      hint: "a measures how strongly the molecules attract each other. b measures how big the molecules are.",
      sol: "<b>Smallest a: {N2}</b>. It's small and nonpolar, with few electrons, so its attractions are the weakest. ({NH3} is small too, but it's polar and hydrogen bonds, so its a is much bigger.)<br><b>Largest b: {CCl4}</b>. With four big Cl atoms around C, it's the biggest molecule on the list.<br>For reference, the table values are a: {N2} 1.39, {NH3} 4.17, {Cl2} 6.49, {CH2Cl2} 12.4, {CCl4} 20.4; b: {N2} 0.0391, {NH3} 0.0371, {Cl2} 0.0562, {CH2Cl2} 0.0869, {CCl4} 0.138 (L·atm and L/mol units)." }
  ];

  VIEWS.today = main => {
    main.appendChild(el("h1", {}, "Today's class: Dec 14"));
    main.appendChild(el("p", { class: "lead" }, "All five of Dr. Butler's in-class questions from today, in her order: Chapter 9, Kinetic Molecular Theory &amp; Real Gases. She hasn't posted an answer key on D2L yet, so the answers here are worked out, not hers."));
    TODAY.forEach(p => {
      if (p.n === "T2") main.appendChild(el("div", {}, speedFigure()));
      main.appendChild(problemCard(Object.assign({}, p, { num: p.n.slice(1) })));
    });
  };
})();
