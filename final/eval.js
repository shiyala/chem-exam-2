/* Copied from ../app.js so ../calc.js works on this page (it needs evalExpr). */
const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9", "⁻": "-", "⁺": "+" };
const SUB = { "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4", "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9", "₊": "+", "₋": "-" };
/* Turn any typed math into one plain form: * / ^ - ( ), no spaces, superscripts as ^(...). */
function normalizeMath(raw) {
  let s = String(raw == null ? "" : raw).trim();
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, m => "^(" + [...m].map(c => SUP[c]).join("") + ")");
  s = s.replace(/[₀-₉₊₋]/g, c => SUB[c]);
  s = s.replace(/[−–—]/g, "-").replace(/[×✕✖·•⋅]/g, "*").replace(/÷/g, "/").replace(/\*\*/g, "^");
  s = s.replace(/(\d)\s*[xX]\s*(?=[\d(.])/g, "$1*");
  s = s.replace(/(\d),(?=\d{3}(\D|$))/g, "$1");
  s = s.replace(/\s+/g, "");
  s = s.replace(/^=+|=+$/g, "");
  return s;
}
function parseNumber(raw) {
  if (raw == null) return null;
  let s = normalizeMath(raw);
  if (!s) return null;
  s = s.replace(/\*10\^\(?([+\-]?\d+)\)?$/, "e$1").replace(/\*10$/, "e1");
  const m = s.match(/^([+\-]?)(\d*\.?\d*)(?:[eE]\(?([+\-]?\d+)\)?)?$/);
  if (!m || !m[2] || m[2] === ".") return null;
  const mant = m[2];
  const value = parseFloat(m[1] + mant + (m[3] ? "e" + m[3] : ""));
  if (!isFinite(value)) return null;
  return { value, sf: sigFigs(mant, !!m[3]), ambiguous: !mant.includes(".") && /[1-9]0+$/.test(mant) && !m[3] };
}
/* Safe calculator for typed expressions: + - * / ^, parentheses, E notation, sqrt, log, ln, exp. */
function evalExpr(raw) {
  const s = normalizeMath(raw).toLowerCase();
  if (!s) return null;
  let i = 0;
  const peek = () => s[i];
  const num = () => {
    const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(e[+\-]?\d+)?/);
    if (!m) return null;
    i += m[0].length;
    return parseFloat(m[0]);
  };
  const FN = { sqrt: Math.sqrt, log: Math.log10, ln: Math.log, exp: Math.exp };
  function primary() {
    const c = peek();
    if (c === "(") { i++; const v = expr(); if (peek() !== ")") throw 0; i++; return v; }
    for (const f of Object.keys(FN)) if (s.startsWith(f + "(", i)) { i += f.length; return FN[f](primary()); }
    if (s.startsWith("pi", i)) { i += 2; return Math.PI; }
    const n = num();
    if (n == null) throw 0;
    return n;
  }
  function unary() {
    if (peek() === "-") { i++; return -unary(); }
    if (peek() === "+") { i++; return unary(); }
    return power();
  }
  function power() {
    const b = primary();
    if (peek() === "^") { i++; return Math.pow(b, unary()); }
    return b;
  }
  function term() {
    let v = unary();
    for (;;) {
      if (peek() === "*") { i++; v *= unary(); }
      else if (peek() === "/") { i++; v /= unary(); }
      else if (peek() === "(" || /[a-z]/.test(peek() || "")) { v *= unary(); }
      else return v;
    }
  }
  function expr() {
    let v = term();
    for (;;) {
      if (peek() === "+") { i++; v += term(); }
      else if (peek() === "-") { i++; v -= term(); }
      else return v;
    }
  }
  try {
    const v = expr();
    if (i !== s.length || !isFinite(v)) return null;
    return v;
  } catch (e) { return null; }
}
