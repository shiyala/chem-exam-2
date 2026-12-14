/* Typeset equations. R() swaps each plain-text formula below for real math (stacked fractions,
   roots, sub- and superscripts), drawn by KaTeX from vendor/katex. Longest matches go first. */
(function () {
  const t = String.raw;
  const sub = (x, y) => `${x}<sub>${y}</sub>`;
  const VDW1 = t`\left(P + \dfrac{an^2}{V^2}\right)(V - nb) = nRT`;
  const VDW2 = t`P = \dfrac{nRT}{V - nb} - \dfrac{an^2}{V^2}`;
  const GRAHAM = t`\dfrac{\text{rate}_A}{\text{rate}_B} = \sqrt{\dfrac{M_B}{M_A}}`;
  const URMS = t`u_{\text{rms}} = \sqrt{\dfrac{3RT}{M}}`;
  const GRAHAM_MM = t`\dfrac{\text{rate}_A}{\text{rate}_B} = \sqrt{\dfrac{\mathit{MM}_B}{\mathit{MM}_A}}`;
  const URMS_MM = t`u_{\text{rms}} = \sqrt{\dfrac{3RT}{\mathit{MM}}}`;
  const TABLE = [
    ["(P + an²/V²)(V − nb) = nRT", VDW1],
    ["P = nRT/(V − nb) − an²/V²", VDW2],
    ["nRT/(V − nb)", t`\dfrac{nRT}{V - nb}`],
    ["an²/V²", t`\dfrac{an^2}{V^2}`],
    ["P₁V₁/T₁ = P₂V₂/T₂", t`\dfrac{P_1V_1}{T_1} = \dfrac{P_2V_2}{T_2}`],
    ["V₁/T₁ = V₂/T₂", t`\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}`],
    ["P₁/T₁ = P₂/T₂", t`\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}`],
    ["V₁/n₁ = V₂/n₂", t`\dfrac{V_1}{n_1} = \dfrac{V_2}{n_2}`],
    ["P₁V₁ = P₂V₂", t`P_1V_1 = P_2V_2`],
    ["PV = (m/M)RT", t`PV = \dfrac{m}{M}RT`],
    ["d = m/V = PM/RT", t`d = \dfrac{m}{V} = \dfrac{PM}{RT}`],
    ["d = PM/RT", t`d = \dfrac{PM}{RT}`],
    ["M = mRT/PV", t`M = \dfrac{mRT}{PV}`],
    ["M = dRT/P", t`M = \dfrac{dRT}{P}`],
    ["P = nRT/V", t`P = \dfrac{nRT}{V}`],
    ["V = nRT/P", t`V = \dfrac{nRT}{P}`],
    ["n = PV/RT", t`n = \dfrac{PV}{RT}`],
    ["PV = nRT", t`PV = nRT`],
    [sub("rate", "A") + " / " + sub("rate", "B") + " = " + sub("time", "B") + " / " + sub("time", "A"), t`\dfrac{\text{rate}_A}{\text{rate}_B} = \dfrac{\text{time}_B}{\text{time}_A}`],
    [sub("rate", "A") + " / " + sub("rate", "B") + " = √(" + sub("M", "B") + " / " + sub("M", "A") + ")", GRAHAM],
    [sub("rate", "A") + "/" + sub("rate", "B") + " = √(" + sub("M", "B") + "/" + sub("M", "A") + ")", GRAHAM],
    [sub("rate", "A") + "/" + sub("rate", "B") + " = √(" + sub("MM", "B") + "/" + sub("MM", "A") + ")", GRAHAM_MM],
    ["rate A ÷ rate B = √(M B ÷ M A)", GRAHAM],
    [sub("t", "unk") + "/" + sub("t", "known") + " = √(" + sub("M", "unk") + "/" + sub("M", "known") + ")", t`\dfrac{t_{\text{unk}}}{t_{\text{known}}} = \sqrt{\dfrac{M_{\text{unk}}}{M_{\text{known}}}}`],
    ["rate(light) ÷ rate(heavy) = √(M heavy ÷ M light)", t`\dfrac{\text{rate}_{\text{light}}}{\text{rate}_{\text{heavy}}} = \sqrt{\dfrac{M_{\text{heavy}}}{M_{\text{light}}}}`],
    ["4.67 = √(" + sub("M", "X") + " / 2.016 g/mol)", t`4.67 = \sqrt{\dfrac{M_X}{2.016\ \text{g/mol}}}`],
    ["√(M ÷ 2.02)", t`\sqrt{\dfrac{M}{2.02}}`],
    [sub("u", "rms") + " = √(3RT / M)", URMS],
    [sub("u", "rms") + " = √(3RT/MM)", URMS_MM],
    [sub("u", "rms") + " = √(3RT/M)", URMS],
    ["u_rms = √(3RT/M)", URMS],
    ["√(3RT/M)", t`\sqrt{\dfrac{3RT}{M}}`],
    ["χ<sub>A</sub> = n<sub>A</sub> / n<sub>total</sub>", t`\chi_A = \dfrac{n_A}{n_{\text{total}}}`],
    ["P<sub>total</sub> = ΣP<sub>i</sub>", t`P_{\text{total}} = \sum P_i`],
    ["P<sub>A</sub> = χ<sub>A</sub>P<sub>total</sub>", t`P_A = \chi_A P_{\text{total}}`],
    ["P<sub>A</sub> = χ<sub>A</sub> × P<sub>total</sub>", t`P_A = \chi_A \times P_{\text{total}}`],
    ["P<sub>total</sub> = P<sub>A</sub> + P<sub>B</sub> + P<sub>C</sub> + …", t`P_{\text{total}} = P_A + P_B + P_C + \cdots`],
    ["P<sub>gas</sub> = P<sub>total</sub> − P<sub>water</sub>", t`P_{\text{gas}} = P_{\text{total}} - P_{\text{water}}`],
    ["PV/nRT", t`\dfrac{PV}{nRT}`],
    ["ΔH = ΣD(bonds broken) − ΣD(bonds formed)", t`\Delta H = \sum D_{\text{bonds broken}} - \sum D_{\text{bonds formed}}`]
  ].sort((a, b) => b[0].length - a[0].length);

  const cache = new Map();
  function render(tex) {
    if (cache.has(tex)) return cache.get(tex);
    let out = null;
    try { if (window.katex) out = katex.renderToString(tex, { throwOnError: false, strict: false, output: "htmlAndMathml" }); } catch (e) { out = null; }
    if (out) out = `<span class="eq">${out}</span>`;
    cache.set(tex, out);
    return out;
  }
  /* Replace known formulas with tokens that R()'s other rules leave alone; put() swaps them back. */
  window.eqStash = function (s) {
    const bag = [];
    if (!window.katex || s.indexOf("katex") !== -1) return { s, bag };
    for (const [plain, tex] of TABLE) {
      if (s.indexOf(plain) === -1) continue;
      const html = render(tex);
      if (!html) continue;
      s = s.split(plain).join("\u0001" + bag.length + "\u0002");
      bag.push(html);
    }
    return { s, bag };
  };
  window.eqPut = (s, bag) => bag.length ? s.replace(/\u0001(\d+)\u0002/g, (m, k) => bag[k]) : s;
  window.__EQ = TABLE;
})();
