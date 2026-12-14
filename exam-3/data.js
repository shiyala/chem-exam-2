// Content for the CHM 10100 Exam 3 study site.
// Notation used by the renderer: {Formula} = chemical formula (digits become subscripts, ^2+ becomes a charge),
// 10^-3 = exponent.

const EXAM = {
  title: "CHM 10100 Exam 3",
  start: "2026-12-16T18:00:00Z", // Wed Dec 16, 1:00 PM Eastern
  end: "2026-12-16T18:50:00Z",
  lead: "Periodic trends (end of Ch 6), Ch 7 bonding and shapes, Ch 8 hybridization and Ch 9 gases. Wednesday, Dec 16, 1:00 PM.",
  facts: [
    ["When", "Wednesday, Dec 16, 1:00 to 1:50 PM, in the regular class session. Arriving late gets no extra time."],
    ["Covers", "Ch 6 (periodic trends only), Ch 7, Ch 8 (valence bond theory and hybridization only) and Ch 9 gases. Naming, unit conversions and mole calculations from earlier chapters still apply."],
    ["Format", "Open-ended, like the in-class questions and Lumen. Show your work: partial credit is given."],
    ["Size", "About 20 to 25 questions in 50 minutes (said in class on Dec 9)."],
    ["Guaranteed", "A stoichiometry problem (Dec 9 class; expect gas stoichiometry) and Lewis structures (Nov 20 and Dec 2 classes)."],
    ["Equation sheet", "Printed as part of the exam; you can't bring your own. It's on D2L > Course Information > Student Resources. It has the gas laws, PV = nRT, Dalton's law, Graham's law, u<sub>rms</sub>, van der Waals, R values, pressure conversions, ΔH from bond energies and a periodic table. It doesn't have electronegativity values, STP or Pa to kPa."],
    ["Calculator", "Bring your own. No phone, computer or tablet, and no sharing."],
    ["Know by heart", "The seven diatomic elements ({H2}, {N2}, {O2}, {F2}, {Cl2}, {Br2}, {I2}) and formulas of compounds you've learned to name, like {CO2}. Less common ones like {CH4} are given (Dec 9 and Dec 11 classes)."]
  ],
  factsSource: "From Dr. Butler's Dec 11 weekly summary email, plus what she said in the recorded classes, the in-class questions and the equation sheet on D2L.",
  plan: [
    ["Mon Dec 14", "Study lists for Ch 6 and Ch 7, then practice problems 1 to 9 (trends, bonds, Lewis structures, formal charge). Drills: periodic trends, valence electrons. Class today finishes Ch 9 with kinetic theory and real gases. Course evaluations close today."],
    ["Tue Dec 15", "Problems 10 to 16 (shapes, angles, polarity, hybridization, σ and π), then Ch 9 problems 17 to 27. Drills: shapes, hybridization, ideal gas law, Graham's law. Optional open review session 12:30 to 1:30 PM, Academic 1, room 1309. Send Dr. Butler the course evaluation screenshot by 11:59 PM for 10 extra exam points. Evening: the 50-minute mock exam."],
    ["Wed Dec 16", "Redo list and flashcards (diatomics, the shapes table, pressure units). Optional review session 10:30 to 11:30 AM, room 1309. Calculator, pencil, arrive early."]
  ]
};

/* What Dr. Butler said in class, from the recorded lectures. */
const CLASS_NOTES = {
  summary: "Eight classes since Exam 2 were recorded: Nov 18, 20, 23, 25, 30 and Dec 2, 9, 11. Nov 13, Nov 16, Dec 4, Dec 7 and today's Dec 14 class weren't recorded, so those rows come from Dr. Butler's in-class questions and answer keys on D2L. Today's kinetic theory and real gases questions had no answer key posted yet, so those answers are worked here.",
  rows: [
    { d: "Nov 13", topic: "Periodic trends (from D2L in-class questions)", said: "Not recorded. Atomic radius grows down a group and right to left. Ionization energy and electron affinity grow up and to the right. A high ionization energy means the electron is hard to remove. A big jump in ionization energy comes once the valence electrons are gone.", ex: "Radius Mg < Na < K < Rb. {Na^+} is smaller than {K^+}. IE K < Na < Al < P. A period 2 atom with a huge 3rd IE is Be. Electron affinity B < C < O < Cl (least to most negative)." },
    { d: "Nov 16", topic: "Types of bonds and bond strength (from D2L in-class questions)", said: "Not recorded. Metal + nonmetal is ionic, nonmetals only is covalent, and a polyatomic ion salt like {NH4Cl} is both. Bond polarity comes from electronegativity trends; the values aren't on the equation sheet. ΔH = Σ bonds broken − Σ bonds formed is on the sheet. Lattice energy grows with bigger charges and smaller ions.", ex: "2{H2} + {O2} → 2{H2O}: 1370 − 1856 = −486 kJ. Lattice energy CsI < KBr < NaCl < CaO. N–F and S–O polar; C–H and F–F nonpolar." },
    { d: "Nov 18", topic: "Lewis structures and formal charge", said: "Count valence electrons: add one per negative charge, subtract one per positive charge; the total is always even. Put ions in brackets with the charge outside. No bond higher than triple. Formal charge = valence electrons − assigned electrons, and the formal charges add up to the charge.", ex: "{NO^+}: 10 electrons, triple bond, FC N 0 and O +1. {NCS^−}: 16 electrons, C in the middle, three possible structures." },
    { d: "Nov 20", topic: "Octet exceptions and VSEPR", said: "B and Al are fine with 6 electrons. Central atoms from period 3 down can go past 8, but only to bring formal charges to 0. Period 2 atoms never go past 8. H is never central and never has lone pairs: a common exam mistake. Lone pairs make angles \"less than\" the ideal; you don't need exact values. Lewis structures are guaranteed on the exam.", ex: "{SF6} 48 e⁻ (S has 12), {CH4} 8, {NBr3} 26, {OF2} 20, {AlCl3} 24 (Al has 6). Domains: {NBr3} 4, {BF3} 3, {NCS^−} 2." },
    { d: "Nov 23", topic: "Lewis and VSEPR practice", said: "The best structure has formal charges closest to 0. Your flat drawing doesn't need to look 3D, but you must state the domain count, electron-domain geometry and molecular geometry.", ex: "{PCl3}: 26 e⁻, tetrahedral / trigonal pyramidal, < 109.5°. {NO2^−}: 18 e⁻, one double and one single bond, trigonal planar / bent, < 120° (two double bonds would give N 10 electrons). {ClF3}: 28 e⁻, trigonal bipyramidal / T-shaped, < 90°." },
    { d: "Nov 25", topic: "Molecules with several centers; polarity", said: "Bond polarity and molecular polarity are different answers, so read the question carefully. Polar bonds plus an uneven shape = polar molecule. Count C–H as nonpolar. An ion isn't called polar or nonpolar.", ex: "{CCl4} nonpolar with polar bonds; {SO2} polar (S has 10 e⁻); {PH3} polar; {CO2} nonpolar; {BH3} nonpolar; {SO4^2−} is an ion. Water ≈ 104°, {NH3} ≈ 107°." },
    { d: "Nov 30", topic: "Ch 8: hybridization only", said: "Only valence bond theory and hybridization from Ch 8. Get hybridization from the electron-domain count: 4 = sp³, 3 = sp², 2 = sp. Only sp, sp² and sp³ are valid answers; no orbital diagrams. A hypervalent central atom gets no hybridization (write none / NA); skip the sp³d section. Single = 1σ, double = 1σ + 1π, triple = 1σ + 2π.", ex: "{NH3} sp³, 3σ 0π. {AlCl3} sp², 120°. {CO2} sp, 2σ 2π. {SO4^2−} hypervalent, no hybridization, 4σ 2π." },
    { d: "Dec 2", topic: "Hybridization; Ch 9 pressure and manometers", said: "Pa to kPa isn't on the equation sheet, so know it. Closed-end manometer: P = Δh. Open-end: levels equal means P = P<sub>atm</sub>; mercury higher on the open (air) side means P = P<sub>atm</sub> + Δh; higher on the gas side means P = P<sub>atm</sub> − Δh. Lewis structures will be on Exam 3 and the final.", ex: "A three-carbon molecule: C1 sp², C2 sp³, C3 sp; 7σ and 3π. 291.4 mmHg = 0.3834 atm = 38.85 kPa." },
    { d: "Dec 4", topic: "Gas laws (from D2L in-class questions)", said: "Not recorded. Write the before and after values in two columns, cancel what stays constant and always use kelvin. Combined gas law and PV = nRT are on the equation sheet; STP (273.15 K, 1 atm) isn't.", ex: "CO 3.65 L → 6.44 L. 885 g {O2} in a 438 L tank at 21 °C → 1.53 atm. 450.0 mL to STP → 349 mL. Butane tank at 500.0 °C → 26.2 atm, so it holds. 38.8 g {CO2} → 22.6 L." },
    { d: "Dec 7", topic: "Mixtures of gases (from D2L in-class questions)", said: "Not recorded. Partial pressure = mole fraction × total pressure, and the partial pressures add up to the total. For a gas collected over water, subtract water's vapor pressure first.", ex: "40.0 g He, 56.0 g {N2}, 16.0 g {O2} at 5.00 atm → 4.00, 0.800, 0.200 atm. Air at 21% {O2} → 160 mmHg. {O2} over water → 0.247 g." },
    { d: "Dec 9", topic: "Dalton's law and gas stoichiometry", said: "\"There will be a stoichiometry problem on it. Guaranteed.\" About 20 to 25 questions in 50 minutes. Know the seven diatomics. Gas → PV = nRT, solid → molar mass, solution → molarity.", ex: "O₂ collected over water: P(O₂) = 741 torr, 0.193 L, 23.0 °C → 0.00774 mol. Zinc from a penny via H₂ collected over water." },
    { d: "Dec 11", topic: "Effusion, kinetic theory, speeds", said: "Graham's law with the lighter gas on top. A molar mass needs units; a rate ratio has none. u<sub>rms</sub> = √(3RT/M) with R = 8.314 and M in kg/mol, T in K. Know formulas like {CO2}; ones like {CH4} are given.", ex: "{H2} effuses 2.82× faster than {CH4}. A gas that takes 4.67× as long as {H2} has M = 44.0 g/mol. Heavier is not faster; lower T is slower; a broader speed curve means higher T or lighter particles." },
    { d: "Dec 14", topic: "Kinetic theory and real gases (from D2L in-class questions)", said: "Not recorded, and no answer key posted yet. KMT: particles far apart, negligible volume, constant random motion, elastic collisions. Average kinetic energy depends only on temperature. Real gases: the van der Waals equation is on the equation sheet; a is attraction, b is particle size.", ex: "1 mol {CO2} at 373 K in 536 mL: ideal 57.1 atm, van der Waals 49.5 atm (observed 50.0). Smallest a: {N2}. Largest b: {CCl4}." }
  ]
};

const HABITS = [
  ["Count electrons twice", "Valence electrons, plus one per negative charge, minus one per positive charge. The total must be even and must match your drawing."],
  ["H on the outside", "H is never central and never gets lone pairs. Period 2 atoms (C, N, O, F) never go past 8."],
  ["Formal charges", "Check them on every Lewis structure. Expand a period 3+ central atom only to bring formal charges to 0."],
  ["Name both shapes", "Write the domain count, the electron-domain geometry AND the molecular geometry. With lone pairs, the angle is \"less than\"."],
  ["Bond vs molecule", "Polar bonds and a polar molecule are different questions. Ions are neither polar nor nonpolar."],
  ["Kelvin", "Every gas law needs T in K: °C + 273.15. Pressure and volume units must match R."],
  ["Unit on the answer", "atm, torr, mmHg, kPa, L, mL, mol, g/mol, g/L, m/s. Ratios (Graham's law) have no unit."],
  ["Sig figs and round once", "Keep full calculator values to the end. When you subtract pressures, keep the fewest decimal places."]
];

const TABLES = {
  vsepr: {
    head: ["Domains", "Electron-domain geometry", "Lone pairs", "Molecular geometry", "Angles", "Example"],
    rows: [
      ["2", "linear", "0", "linear", "180°", "{CO2}"],
      ["3", "trigonal planar", "0", "trigonal planar", "120°", "{BF3}"],
      ["3", "trigonal planar", "1", "bent", "< 120°", "{SO2}, {NO2^−}"],
      ["4", "tetrahedral", "0", "tetrahedral", "109.5°", "{CH4}"],
      ["4", "tetrahedral", "1", "trigonal pyramidal", "< 109.5°", "{NH3}, {PCl3}"],
      ["4", "tetrahedral", "2", "bent", "< 109.5°", "{H2O}, {OF2}"],
      ["5", "trigonal bipyramidal", "0", "trigonal bipyramidal", "90°, 120°, 180°", "{PCl5}"],
      ["5", "trigonal bipyramidal", "1", "seesaw", "< 90°, < 120°", "{SF4}"],
      ["5", "trigonal bipyramidal", "2", "T-shaped", "< 90°", "{ClF3}"],
      ["5", "trigonal bipyramidal", "3", "linear", "180°", "{XeF2}, {I3^−}"],
      ["6", "octahedral", "0", "octahedral", "90°, 180°", "{SF6}"],
      ["6", "octahedral", "1", "square pyramidal", "< 90°", "{BrF5}"],
      ["6", "octahedral", "2", "square planar", "90°", "{XeF4}"]
    ]
  }
};

const STUDY = [
  { ch: "Ch 6", title: "Periodic trends (the only part of Ch 6)", probs: "1–3", groups: [
    { name: "Trends across and down", items: [
      "Effective nuclear charge rises across a period: more protons, same shielding core.",
      "Atomic radius: smaller going right across a period, bigger going down a group.",
      "Ionic radius: a cation is smaller than its atom; an anion is bigger. Isoelectronic ions: more protons = smaller ({O^2−} > {F^−} > {Na^+} > {Mg^2+}).",
      "First ionization energy: rises going right, falls going down. Dips at group 13 (Be > B, Mg > Al: new p subshell) and group 16 (N > O, P > S: first paired p electron).",
      "Successive ionization energies: a huge jump once the valence electrons are gone. The jump after IE<sub>2</sub> means 2 valence electrons (group 2).",
      "Electron affinity: generally more negative going right (halogens most negative); noble gases don't want electrons.",
      "Metallic character: falls going right, rises going down."
    ]}
  ]},
  { ch: "Ch 7", title: "Bonding, Lewis structures, shapes and polarity", probs: "4–14", groups: [
    { name: "Ionic and covalent bonds", items: [
      "Ionic: metal + nonmetal, electrons transferred. Covalent: nonmetals, electrons shared.",
      "Lewis symbols: dots = valence electrons (group number for main-group elements).",
      "Electronegativity rises up and to the right; F is highest (4.0).",
      "ΔEN: under 0.4 nonpolar covalent (count C–H as nonpolar), 0.4 to 1.8 polar covalent, over 1.8 ionic. The more electronegative atom gets δ−.",
      "Lattice energy is larger for bigger charges and smaller ions ({MgO} > {NaF} > {NaCl}).",
      "Bond order: triple is strongest and shortest; single is weakest and longest."
    ]},
    { name: "Lewis structures and formal charge", items: [
      "Total valence electrons: add one per negative charge, subtract one per positive charge. Always even.",
      "Least electronegative atom in the middle; H never central. Single bonds first, then fill outer atoms, then the center; make double or triple bonds if the center is short.",
      "Ions go in brackets with the charge outside.",
      "Formal charge = valence electrons − (lone-pair electrons + number of bonds). They add up to the overall charge.",
      "Best structure: formal charges closest to 0, and any negative charge on the more electronegative atom.",
      "Resonance: same atoms, electrons placed differently ({NO2^−} 2, {CO3^2−} 3, {NCS^−} 3).",
      "Exceptions: B and Al can stop at 6. Period 3+ central atoms can go past 8, only to make formal charges 0. Period 2 never past 8.",
      "Memorize the seven diatomics: {H2}, {N2}, {O2}, {F2}, {Cl2}, {Br2}, {I2}."
    ]},
    { name: "VSEPR shapes", table: "vsepr", items: [
      "Count electron domains on the central atom: each lone pair = 1, each bond (single, double or triple) = 1.",
      "Electron-domain geometry uses all domains; molecular geometry names only where the atoms are.",
      "Lone pairs squeeze the bond angles: write \"less than\" (water ≈ 104.5°, {NH3} ≈ 107°).",
      "In a molecule with several centers, give the shape around each central atom."
    ]},
    { name: "Molecular polarity", items: [
      "Polar molecule = polar bonds AND an uneven shape (lone pairs on the center, or different outer atoms).",
      "Symmetric shapes with identical outer atoms are nonpolar even with polar bonds ({CO2}, {CCl4}, {BF3}, {SF6}, {XeF4}).",
      "Ions: don't call them polar or nonpolar."
    ]}
  ]},
  { ch: "Ch 8", title: "Valence bond theory and hybridization only", probs: "14–16", groups: [
    { name: "Hybridization and bonds", items: [
      "From the electron-domain geometry: 2 domains = sp, 3 = sp², 4 = sp³.",
      "Hypervalent central atom (more than 8 electrons): no hybridization. Don't use sp³d.",
      "Single bond = 1σ. Double = 1σ + 1π. Triple = 1σ + 2π. π bonds use the leftover p orbitals.",
      "Count σ and π over the whole molecule, C–H bonds included."
    ]}
  ]},
  { ch: "Ch 9", title: "Gases", probs: "17–27", groups: [
    { name: "Pressure", items: [
      "1 atm = 760 torr = 760 mmHg = 101.325 kPa = 1.01325 × 10^5 Pa. 1 kPa = 1000 Pa (not on the sheet).",
      "Closed-end manometer: P = Δh.",
      "Open-end: mercury higher on the open side → P = P<sub>atm</sub> + Δh; higher on the gas side → P = P<sub>atm</sub> − Δh."
    ]},
    { name: "Gas laws", items: [
      "Boyle P₁V₁ = P₂V₂; Charles V₁/T₁ = V₂/T₂; Gay-Lussac P₁/T₁ = P₂/T₂; Avogadro V₁/n₁ = V₂/n₂. T always in K.",
      "Combined: P₁V₁/T₁ = P₂V₂/T₂.",
      "Ideal gas law PV = nRT, R = 0.08206 L·atm/mol·K (62.36 L·torr/mol·K).",
      "STP = 273.15 K and 1 atm; 1 mol = 22.4 L there.",
      "Density d = PM/RT; molar mass M = mRT/PV."
    ]},
    { name: "Mixtures and stoichiometry", items: [
      "Dalton: P<sub>total</sub> = P<sub>A</sub> + P<sub>B</sub> + …; P<sub>A</sub> = χ<sub>A</sub> P<sub>total</sub>.",
      "Gas collected over water: P<sub>gas</sub> = P<sub>total</sub> − P<sub>water</sub> (water's vapor pressure at that temperature).",
      "Gas stoichiometry: gas → n = PV/RT; solid → grams ÷ molar mass; solution → M × L. Then the mole ratio from the balanced equation."
    ]},
    { name: "Effusion and kinetic theory", items: [
      "Graham: rate<sub>A</sub>/rate<sub>B</sub> = √(M<sub>B</sub>/M<sub>A</sub>), lighter gas as A. Time ratios go the other way.",
      "KMT: particles far apart with negligible volume, constant random motion, elastic collisions, no attractions; average kinetic energy depends only on T.",
      "u<sub>rms</sub> = √(3RT/M), R = 8.314 J/mol·K, M in kg/mol. u<sub>mp</sub> < u<sub>avg</sub> < u<sub>rms</sub>.",
      "Higher T or lighter particles: faster, broader speed curve.",
      "Real gases (taught Dec 14): deviate most at high P and low T; closest to ideal at low P and high T. Van der Waals a = attractions, b = molecule volume."
    ]}
  ]}
];

const HYB = ["sp", "sp²", "sp³", "none (hypervalent)"];
const EDG = ["linear", "trigonal planar", "tetrahedral", "trigonal bipyramidal", "octahedral"];
const MG = ["linear", "bent", "trigonal planar", "trigonal pyramidal", "tetrahedral", "seesaw", "T-shaped", "trigonal bipyramidal", "square pyramidal", "square planar", "octahedral"];
const POL = ["polar", "nonpolar", "ion (neither)"];
const BOND = ["nonpolar covalent", "polar covalent", "ionic"];
const TF = ["true", "false"];

// Numeric check: {label, value, sf (null = any), units:[accepted], tol (relative), exact}
// Text check: {label, text:[accepted answers]}; choice check: {label, choice:[...], answer}
const PROBLEMS = [
  // ---------- Ch 6 ----------
  { n: 1, ch: "Ch 6", topic: "Periodic trends (Nov 13 in-class questions on D2L)",
    q: "From Dr. Butler's Chapter 6 Periodic Trends in-class questions.<br>(a) Order by increasing atomic radius: Na, Mg, K, Rb.<br>(b) Which statement about ionic radii is FALSE?<br>(c) Order by increasing first ionization energy: Al, K, Na, P.<br>(d) Does a high first ionization energy mean an electron is easy or hard to remove?<br>(e) A period 2 atom has an unusually high 3rd ionization energy. Which element?<br>(f) Order by increasing electron affinity (least negative to most negative): B, C, Cl, O.",
    checks: [
      { label: "(a)", choice: ["Mg < Na < K < Rb", "Na < Mg < K < Rb", "Rb < K < Na < Mg", "Mg < K < Na < Rb"], answer: "Mg < Na < K < Rb" },
      { label: "(b)", choice: ["{Br^−} is larger than {Cl^−}", "{Se^2−} is larger than {Br^−}", "{K^+} is larger than {Ca^2+}", "{Na^+} is larger than {K^+}"], answer: "{Na^+} is larger than {K^+}" },
      { label: "(c)", choice: ["K < Na < Al < P", "Na < K < Al < P", "P < Al < Na < K", "K < Al < Na < P"], answer: "K < Na < Al < P" },
      { label: "(d)", choice: ["hard to remove", "easy to remove"], answer: "hard to remove" },
      { label: "(e)", choice: ["Li", "Be", "B", "C"], answer: "Be" },
      { label: "(f)", choice: ["B < C < O < Cl", "Cl < O < C < B", "C < B < O < Cl", "B < O < C < Cl"], answer: "B < C < O < Cl" }
    ],
    hint: "Radius grows down and to the left. Ionization energy and electron affinity grow up and to the right.",
    sol: "These are Dr. Butler's posted answers.<br>(a) <b>Mg < Na < K < Rb</b>. (b) <b>{Na^+} is larger than {K^+}</b> is false: Na is above K, so it's smaller. (c) <b>K < Na < Al < P</b>. (d) <b>Hard</b> to remove. (e) <b>Be</b>: 2 valence electrons, so the 3rd electron comes from the core. (f) <b>B < C < O < Cl</b>." },
  { n: 2, ch: "Ch 6", topic: "Ionic radius",
    q: "Pick one in each set.",
    checks: [
      { label: "(a) larger", choice: ["Na", "{Na^+}"], answer: "Na" },
      { label: "(b) larger", choice: ["Cl", "{Cl^−}"], answer: "{Cl^−}" },
      { label: "(c) largest", choice: ["{O^2−}", "{F^−}", "{Na^+}", "{Mg^2+}"], answer: "{O^2−}" },
      { label: "(d) smallest", choice: ["{O^2−}", "{F^−}", "{Na^+}", "{Mg^2+}"], answer: "{Mg^2+}" }
    ],
    hint: "In (c) and (d) all four ions have 10 electrons. What differs is the number of protons pulling on them.",
    sol: "(a) <b>Na</b>: {Na^+} loses its whole 3s shell. (b) <b>{Cl^−}</b>: an extra electron adds repulsion with the same 17 protons. (c) and (d) are isoelectronic (10 e⁻): O has 8 protons, F 9, Na 11, Mg 12. Fewest protons = biggest: <b>{O^2−}</b> largest, <b>{Mg^2+}</b> smallest." },
  { n: 3, ch: "Ch 6", topic: "Successive ionization energies",
    q: "(a) An element in period 3 has IE<sub>1</sub> = 738, IE<sub>2</sub> = 1451 and IE<sub>3</sub> = 7733 kJ/mol. Which group is it in?<br>(b) Why is the first ionization energy of O lower than that of N?<br>(c) Why is the first ionization energy of Al lower than that of Mg?",
    checks: [
      { label: "(a)", choice: ["Group 1", "Group 2", "Group 13", "Group 14"], answer: "Group 2" },
      { label: "(b)", choice: ["O's removed electron is paired, so it's repelled", "O has fewer protons", "O is bigger than N"], answer: "O's removed electron is paired, so it's repelled" },
      { label: "(c)", choice: ["Al's electron is in a 3p orbital, higher in energy than 3s", "Al has fewer protons", "Al's electron is paired"], answer: "Al's electron is in a 3p orbital, higher in energy than 3s" }
    ],
    hint: "Look for the big jump: it comes right after the last valence electron is removed.",
    sol: "(a) The jump is between IE<sub>2</sub> and IE<sub>3</sub>, so there are 2 valence electrons: <b>Group 2</b> (it's Mg).<br>(b) O is [[2p4]]: its fourth 2p electron shares an orbital, and that repulsion makes it easier to remove.<br>(c) Al's outer electron is alone in 3p, which is higher in energy (and better shielded) than Mg's 3s." },
  // ---------- Ch 7 ----------
  { n: 4, ch: "Ch 7", topic: "Bond type from electronegativity",
    q: "Classify each bond. Use EN: H 2.1, C 2.5, N 3.0, O 3.5, F 4.0, Cl 3.0, K 0.8. (The exam won't give these: the in-class questions ask you to decide from electronegativity trends.)<br>(f) In an O–H bond, which atom carries δ−?",
    checks: [
      { label: "(a) K–F", choice: BOND, answer: "ionic" },
      { label: "(b) O–H", choice: BOND, answer: "polar covalent" },
      { label: "(c) Cl–Cl", choice: BOND, answer: "nonpolar covalent" },
      { label: "(d) N–O", choice: BOND, answer: "polar covalent" },
      { label: "(e) C–H", choice: BOND, answer: "nonpolar covalent" },
      { label: "(f) δ−", choice: ["O", "H"], answer: "O" }
    ],
    hint: "ΔEN under 0.4 nonpolar, 0.4 to 1.8 polar, over 1.8 ionic. Dr. Butler counts C–H as nonpolar. Without numbers: metal + nonmetal is ionic, two identical atoms are nonpolar, and two different nonmetals far apart on the table are polar.",
    sol: "(a) 4.0 − 0.8 = 3.2: <b>ionic</b>. (b) 1.4: <b>polar covalent</b>. (c) 0: <b>nonpolar covalent</b>. (d) 0.5: <b>polar covalent</b>. (e) 0.4: <b>nonpolar</b>, as Dr. Butler counts it. (f) <b>O</b>, the more electronegative atom." },
  { n: 5, ch: "Ch 7", topic: "Bond types, bond enthalpy, lattice energy (Nov 16 in-class questions on D2L)",
    q: "From Dr. Butler's Types of Bonds &amp; Bond Strength in-class questions.<br>(a) Type of bonding in {SO2}. (b) In {NH4Cl}. (c) In {NBr3}.<br>(d) Use bond enthalpies to find ΔH for 2{H2}(g) + {O2}(g) → 2{H2O}(g). H–H 436, O=O 498, H–O 464 kJ/mol.<br>(e) Order by increasing lattice energy: NaCl, KBr, CaO, CsI.",
    checks: [
      { label: "(a)", choice: ["ionic", "covalent", "ionic & covalent"], answer: "covalent" },
      { label: "(b)", choice: ["ionic", "covalent", "ionic & covalent"], answer: "ionic & covalent" },
      { label: "(c)", choice: ["ionic", "covalent", "ionic & covalent"], answer: "covalent" },
      { label: "(d) ΔH", value: -486, sf: 3, units: ["kJ"] },
      { label: "(e)", choice: ["CsI < KBr < NaCl < CaO", "CaO < NaCl < KBr < CsI", "KBr < CsI < NaCl < CaO", "CsI < NaCl < KBr < CaO"], answer: "CsI < KBr < NaCl < CaO" }
    ],
    hint: "ΔH = Σ(bonds broken) − Σ(bonds formed); this is on the equation sheet. Each water has two O–H bonds.",
    sol: "These are Dr. Butler's posted answers.<br>(a) <b>Covalent</b>: nonmetals only. (b) <b>Ionic &amp; covalent</b>: {NH4^+} and {Cl^−} are held ionically, and the N–H bonds inside {NH4^+} are covalent. (c) <b>Covalent</b>.<br>(d) Broken: 2(436) + 498 = 1370 kJ. Formed: 4(464) = 1856 kJ. ΔH = 1370 − 1856 = <b>−486 kJ</b>.<br>(e) Bigger charges and smaller ions give larger lattice energy: <b>CsI < KBr < NaCl < CaO</b>." },
  { n: 6, ch: "Ch 7", topic: "Counting valence electrons (Nov 20 class set)",
    q: "Count the total valence electrons for each, then say whether the central atom follows the octet rule.",
    checks: [
      { label: "(a) {NBr3}", value: 26, sf: null, units: null, exact: true },
      { label: "(b) {SF6}", value: 48, sf: null, units: null, exact: true },
      { label: "(c) {AlCl3}", value: 24, sf: null, units: null, exact: true },
      { label: "(d) {NO^+}", value: 10, sf: null, units: null, exact: true },
      { label: "(e) {CO3^2−}", value: 24, sf: null, units: null, exact: true },
      { label: "(f) S in {SF6}", choice: ["octet", "fewer than 8", "more than 8"], answer: "more than 8" },
      { label: "(g) Al in {AlCl3}", choice: ["octet", "fewer than 8", "more than 8"], answer: "fewer than 8" }
    ],
    hint: "Group number = valence electrons. Add for a negative charge, subtract for a positive one.",
    sol: "(a) 5 + 3(7) = <b>26</b>. (b) 6 + 6(7) = <b>48</b>. (c) 3 + 3(7) = <b>24</b>. (d) 5 + 6 − 1 = <b>10</b>. (e) 4 + 3(6) + 2 = <b>24</b>.<br>(f) S has 6 bonds = 12 electrons: <b>more than 8</b> (allowed, period 3). (g) Al has 3 bonds = 6 electrons: <b>fewer than 8</b> (allowed for B and Al)." },
  { n: 7, ch: "Ch 7", topic: "Formal charge (Nov 18 class)",
    q: "(a) In {NO^+} with an N≡O triple bond and one lone pair on each atom, give the formal charge on N and on O.<br>(b) {NCS^−} has three structures with C in the middle: [N=C=S]<sup>−</sup>, [N≡C–S]<sup>−</sup> and [N–C≡S]<sup>−</sup>. Give the formal charge on N in [N=C=S]<sup>−</sup> and on S in [N≡C–S]<sup>−</sup>.<br>(c) Which structure is least likely?<br>(d) N (3.0) is more electronegative than S (2.5). Which structure is best?",
    checks: [
      { label: "(a) FC on N", value: 0, sf: null, units: null, exact: true },
      { label: "(a) FC on O", value: 1, sf: null, units: null, exact: true },
      { label: "(b) FC on N in N=C=S", value: -1, sf: null, units: null, exact: true },
      { label: "(b) FC on S in N≡C–S", value: -1, sf: null, units: null, exact: true },
      { label: "(c) least likely", choice: ["N=C=S", "N≡C–S", "N–C≡S"], answer: "N–C≡S" },
      { label: "(d) best", choice: ["N=C=S", "N≡C–S", "N–C≡S"], answer: "N=C=S" }
    ],
    hint: "FC = valence electrons − (lone-pair electrons + number of bonds).",
    sol: "(a) N: 5 − (2 + 3) = <b>0</b>. O: 6 − (2 + 3) = <b>+1</b>. Sum = +1, the ion's charge.<br>(b) N=C=S: N has 2 lone pairs and 2 bonds: 5 − (4 + 2) = <b>−1</b> (C 0, S 0). N≡C–S: S has 3 lone pairs and 1 bond: 6 − (6 + 1) = <b>−1</b> (N 0, C 0).<br>(c) N–C≡S puts −2 on N and +1 on S: <b>least likely</b>.<br>(d) Both others have one −1; the better one puts it on the more electronegative N: <b>[N=C=S]<sup>−</sup></b>." },
  { n: 8, ch: "Ch 7", topic: "Resonance (Nov 23 class)",
    q: "(a) How many valence electrons does {NO2^−} have?<br>(b) In the structure with one N=O and one N–O, what is the formal charge on the single-bonded O?<br>(c) How many resonance structures does {NO2^−} have? (d) And {CO3^2−}?<br>(e) Why can't {NO2^−} have two N=O double bonds?",
    checks: [
      { label: "(a)", value: 18, sf: null, units: null, exact: true },
      { label: "(b)", value: -1, sf: null, units: null, exact: true },
      { label: "(c)", value: 2, sf: null, units: null, exact: true },
      { label: "(d)", value: 3, sf: null, units: null, exact: true },
      { label: "(e)", choice: ["N would have 10 electrons; period 2 can't go past 8", "The charge wouldn't add up", "O can't make double bonds"], answer: "N would have 10 electrons; period 2 can't go past 8" }
    ],
    hint: "N keeps one lone pair. The double bond can sit on either O.",
    sol: "(a) 5 + 2(6) + 1 = <b>18</b>. (b) That O has 3 lone pairs and 1 bond: 6 − 7 = <b>−1</b> (N 0, the double-bonded O 0).<br>(c) The double bond can be on either O: <b>2</b>. (d) The C=O can be on any of the three O atoms: <b>3</b>.<br>(e) Two double bonds plus N's lone pair = 10 electrons on N, and <b>period 2 atoms never go past 8</b>." },
  { n: 9, ch: "Ch 7", topic: "Hypervalent central atoms",
    q: "{SO4^2−} (32 electrons).<br>(a) With four S–O single bonds, what is the formal charge on S?<br>(b) Dr. Butler's structure has two S=O and two S–O. What is the formal charge on S now?<br>(c) How many electrons surround S in that structure?<br>(d) Could N do the same thing in {NO4^3−}?",
    checks: [
      { label: "(a) FC on S", value: 2, sf: null, units: null, exact: true },
      { label: "(b) FC on S", value: 0, sf: null, units: null, exact: true },
      { label: "(c)", value: 12, sf: null, units: null, exact: true },
      { label: "(d)", choice: ["yes", "no"], answer: "no" }
    ],
    hint: "Period 3 and lower central atoms may expand past 8, but only to bring formal charges to 0.",
    sol: "(a) S: 6 − (0 + 4) = <b>+2</b> (each O −1).<br>(b) S: 6 − (0 + 6) = <b>0</b>; the two single-bonded O are −1 each, total −2.<br>(c) 6 bonds × 2 = <b>12</b>: S is hypervalent, which period 3 allows.<br>(d) <b>No</b>: N is period 2 and never goes past 8." },
  { n: 10, ch: "Ch 7", topic: "VSEPR shapes (Nov 23 class set)",
    q: "Give the electron-domain geometry and the molecular geometry.",
    checks: [
      { label: "(a) {PCl3} electron domains", choice: EDG, answer: "tetrahedral" },
      { label: "(a) {PCl3} molecular", choice: MG, answer: "trigonal pyramidal" },
      { label: "(b) {ClF3} electron domains", choice: EDG, answer: "trigonal bipyramidal" },
      { label: "(b) {ClF3} molecular", choice: MG, answer: "T-shaped" },
      { label: "(c) {NO2^−} electron domains", choice: EDG, answer: "trigonal planar" },
      { label: "(c) {NO2^−} molecular", choice: MG, answer: "bent" }
    ],
    hint: "Count lone pairs and bonds on the central atom. A double bond counts as one domain.",
    sol: "(a) {PCl3}: 26 e⁻, 3 bonds + 1 lone pair = 4 domains: <b>tetrahedral / trigonal pyramidal</b>, < 109.5°.<br>(b) {ClF3}: 28 e⁻, 3 bonds + 2 lone pairs = 5 domains: <b>trigonal bipyramidal / T-shaped</b>, < 90°.<br>(c) {NO2^−}: 2 bonds + 1 lone pair = 3 domains: <b>trigonal planar / bent</b>, < 120°." },
  { n: 11, ch: "Ch 7", topic: "More shapes: 5 and 6 domains",
    q: "Give the molecular geometry of each.",
    checks: [
      { label: "(a) {SF4} (34 e⁻)", choice: MG, answer: "seesaw" },
      { label: "(b) {XeF4} (36 e⁻)", choice: MG, answer: "square planar" },
      { label: "(c) {BrF5} (42 e⁻)", choice: MG, answer: "square pyramidal" },
      { label: "(d) {XeF2} (22 e⁻)", choice: MG, answer: "linear" },
      { label: "(e) {PCl5} (40 e⁻)", choice: MG, answer: "trigonal bipyramidal" }
    ],
    hint: "Place the outer atoms with full octets, put leftover electrons on the central atom as lone pairs, then count domains.",
    sol: "(a) {SF4}: 4 bonds + 1 lone pair = 5: <b>seesaw</b>.<br>(b) {XeF4}: 4 bonds + 2 lone pairs = 6: <b>square planar</b>.<br>(c) {BrF5}: 5 bonds + 1 lone pair = 6: <b>square pyramidal</b>.<br>(d) {XeF2}: 2 bonds + 3 lone pairs = 5: <b>linear</b>.<br>(e) {PCl5}: 5 bonds, no lone pairs: <b>trigonal bipyramidal</b>." },
  { n: 12, ch: "Ch 7", topic: "Bond angles",
    q: "Give the bond angle around the central atom. Lone pairs make it \"less than\" the ideal angle.",
    checks: [
      { label: "(a) {CO2}", choice: ["180°", "120°", "less than 120°", "109.5°", "less than 109.5°"], answer: "180°" },
      { label: "(b) {BF3}", choice: ["180°", "120°", "less than 120°", "109.5°", "less than 109.5°"], answer: "120°" },
      { label: "(c) {SO2}", choice: ["180°", "120°", "less than 120°", "109.5°", "less than 109.5°"], answer: "less than 120°" },
      { label: "(d) {CH4}", choice: ["180°", "120°", "less than 120°", "109.5°", "less than 109.5°"], answer: "109.5°" },
      { label: "(e) {H2O}", choice: ["180°", "120°", "less than 120°", "109.5°", "less than 109.5°"], answer: "less than 109.5°" }
    ],
    hint: "Find the electron-domain geometry first; that gives the ideal angle.",
    sol: "(a) 2 domains: <b>180°</b>. (b) 3, no lone pairs: <b>120°</b>. (c) 3 with one lone pair on S: <b>less than 120°</b>. (d) 4, none: <b>109.5°</b>. (e) 4 with two lone pairs: <b>less than 109.5°</b> (about 104.5°)." },
  { n: 13, ch: "Ch 7", topic: "Molecular polarity (Nov 25 class set)",
    q: "Polar, nonpolar, or an ion? Then answer (g).<br>(g) Does {CO2} have polar bonds?",
    checks: [
      { label: "(a) {CCl4}", choice: POL, answer: "nonpolar" },
      { label: "(b) {SO2}", choice: POL, answer: "polar" },
      { label: "(c) {PH3}", choice: POL, answer: "polar" },
      { label: "(d) {CO2}", choice: POL, answer: "nonpolar" },
      { label: "(e) {BH3}", choice: POL, answer: "nonpolar" },
      { label: "(f) {SO4^2−}", choice: POL, answer: "ion (neither)" },
      { label: "(g) polar bonds in {CO2}?", choice: ["yes", "no"], answer: "yes" }
    ],
    hint: "Polar bonds + uneven shape = polar molecule. Symmetric with identical outer atoms = nonpolar.",
    sol: "(a) <b>Nonpolar</b>: tetrahedral, four identical C–Cl dipoles cancel. (b) <b>Polar</b>: bent. (c) <b>Polar</b>: trigonal pyramidal with a lone pair. (d) <b>Nonpolar</b>: linear, the dipoles cancel. (e) <b>Nonpolar</b>: trigonal planar, identical B–H. (f) <b>Ion</b>: not classified.<br>(g) <b>Yes</b>: C=O bonds are polar (ΔEN 1.0), but the molecule is nonpolar. Bond polarity and molecular polarity are different answers." },
  { n: 14, ch: "Ch 8", topic: "A molecule with three centers (like the Nov 25 and Dec 2 class example)",
    q: "O=CH–CH₂–C≡N. Label the carbons C1 (the one bonded to O), C2 and C3 (the one bonded to N).<br>(a) Molecular geometry around each carbon. (b) Hybridization of each carbon. (c) Total σ bonds and π bonds.",
    checks: [
      { label: "(a) C1", choice: ["linear", "trigonal planar", "tetrahedral"], answer: "trigonal planar" },
      { label: "(a) C2", choice: ["linear", "trigonal planar", "tetrahedral"], answer: "tetrahedral" },
      { label: "(a) C3", choice: ["linear", "trigonal planar", "tetrahedral"], answer: "linear" },
      { label: "(b) C1", choice: HYB, answer: "sp²" },
      { label: "(b) C2", choice: HYB, answer: "sp³" },
      { label: "(b) C3", choice: HYB, answer: "sp" },
      { label: "(c) σ bonds", value: 7, sf: null, units: null, exact: true },
      { label: "(c) π bonds", value: 3, sf: null, units: null, exact: true }
    ],
    hint: "Count domains on each carbon: C1 has a double bond and two singles, C2 four singles, C3 a single and a triple.",
    sol: "(a) C1: 3 domains, <b>trigonal planar</b>. C2: 4, <b>tetrahedral</b> (exactly 109.5°). C3: 2, <b>linear</b> (180°).<br>(b) <b>sp²</b>, <b>sp³</b>, <b>sp</b>.<br>(c) Bonds: C1=O, C1–H, C1–C2, two C2–H, C2–C3, C3≡N. Every bond has 1σ: <b>7σ</b>. The double bond adds 1π and the triple 2π: <b>3π</b>. Same counts as the class example." },
  { n: 15, ch: "Ch 8", topic: "Hybridization and σ/π (Nov 30 class set)",
    q: "Give the hybridization of the central atom, then the number of σ and π bonds.",
    checks: [
      { label: "(a) {NH3}", choice: HYB, answer: "sp³" },
      { label: "(b) {AlCl3}", choice: HYB, answer: "sp²" },
      { label: "(c) {CO2}", choice: HYB, answer: "sp" },
      { label: "(d) {SO4^2−}", choice: HYB, answer: "none (hypervalent)" },
      { label: "(e) {CO2} σ", value: 2, sf: null, units: null, exact: true },
      { label: "(e) {CO2} π", value: 2, sf: null, units: null, exact: true },
      { label: "(f) {SO4^2−} σ", value: 4, sf: null, units: null, exact: true },
      { label: "(f) {SO4^2−} π", value: 2, sf: null, units: null, exact: true }
    ],
    hint: "Hybridization comes straight from the domain count: 2 sp, 3 sp², 4 sp³. Hypervalent = none.",
    sol: "(a) 4 domains: <b>sp³</b> (3σ, 0π). (b) 3 domains: <b>sp²</b> (3σ, 0π, 120°). (c) 2 domains: <b>sp</b>; two C=O = <b>2σ and 2π</b>. (d) S has 12 electrons: <b>no hybridization</b>; two S=O and two S–O = <b>4σ and 2π</b>." },
  { n: 16, ch: "Ch 7", topic: "Whole Lewis structure workup",
    q: "For {HCN} and {CH2O} (formaldehyde, C central), give the valence electrons, the molecular geometry, the hybridization of C and whether the molecule is polar.",
    checks: [
      { label: "{HCN} valence e⁻", value: 10, sf: null, units: null, exact: true },
      { label: "{HCN} shape", choice: MG, answer: "linear" },
      { label: "{HCN} C", choice: HYB, answer: "sp" },
      { label: "{HCN} polarity", choice: POL, answer: "polar" },
      { label: "{CH2O} valence e⁻", value: 12, sf: null, units: null, exact: true },
      { label: "{CH2O} shape", choice: MG, answer: "trigonal planar" },
      { label: "{CH2O} C", choice: HYB, answer: "sp²" },
      { label: "{CH2O} polarity", choice: POL, answer: "polar" }
    ],
    hint: "H can only make one bond, so in HCN the C–N bond must be triple.",
    sol: "{HCN}: 1 + 4 + 5 = <b>10</b>. H–C≡N with a lone pair on N. C has 2 domains: <b>linear, sp</b> (2σ, 2π). Different ends: <b>polar</b>.<br>{CH2O}: 2 + 4 + 6 = <b>12</b>. C=O with two C–H, two lone pairs on O. C has 3 domains: <b>trigonal planar, sp²</b> (3σ, 1π). The C=O dipole doesn't cancel: <b>polar</b>." },
  // ---------- Ch 9 ----------
  { n: 17, ch: "Ch 9", topic: "Pressure units (Dec 2 class)",
    q: "(a) Convert 291.4 mmHg to atm. (b) Convert it to kPa. (c) Convert 1.25 atm to torr. (d) Convert 98.6 kPa to atm.",
    checks: [
      { label: "(a)", value: 0.3834, sf: 4, units: ["atm"] },
      { label: "(b)", value: 38.85, sf: 4, units: ["kPa"] },
      { label: "(c)", value: 950, sf: 3, units: ["torr", "mmHg"] },
      { label: "(d)", value: 0.973, sf: 3, units: ["atm"] }
    ],
    hint: "1 atm = 760 mmHg = 760 torr = 101.325 kPa. Exact conversion factors don't limit sig figs.",
    sol: "(a) 291.4 ÷ 760 = <b>0.3834 atm</b>. (b) 0.38342 × 101.325 = <b>38.85 kPa</b> (the class answer). (c) 1.25 × 760 = <b>950. torr</b> (write 9.50 × 10^2 to show 3 sig figs). (d) 98.6 ÷ 101.325 = <b>0.973 atm</b>." },
  { n: 18, ch: "Ch 9", topic: "Manometers",
    q: "Atmospheric pressure is 755.2 mmHg.<br>(a) Open-end manometer: the mercury is 38.5 mm higher on the side open to the air. Gas pressure in mmHg?<br>(b) Open-end: the mercury is 25.0 mm higher on the gas side. Gas pressure?<br>(c) Closed-end manometer with Δh = 521 mm. Gas pressure in torr?<br>(d) Convert (a) to atm.",
    checks: [
      { label: "(a)", value: 793.7, sf: 4, units: ["mmHg", "torr"] },
      { label: "(b)", value: 730.2, sf: 4, units: ["mmHg", "torr"] },
      { label: "(c)", value: 521, sf: 3, units: ["torr", "mmHg"] },
      { label: "(d)", value: 1.044, sf: 4, units: ["atm"] }
    ],
    hint: "The gas pushes the mercury away from itself. Higher on the air side means the gas is pushing harder than the air.",
    sol: "(a) P = P<sub>atm</sub> + Δh = 755.2 + 38.5 = <b>793.7 mmHg</b>.<br>(b) P = P<sub>atm</sub> − Δh = 755.2 − 25.0 = <b>730.2 mmHg</b>.<br>(c) Closed end: P = Δh = <b>521 torr</b> (the Dec 2 class answer).<br>(d) 793.7 ÷ 760 = <b>1.044 atm</b>." },
  { n: 19, ch: "Ch 9", topic: "Gas laws (Dec 4 in-class questions on D2L)",
    q: "From Dr. Butler's Gas Laws in-class questions.<br>(a) Carbon monoxide occupies 3.65 L at 298 K and 0.980 atm. What is its volume at −14 °C and 0.483 atm?<br>(b) A gas occupies 450.0 mL at 0.862 atm and 30.0 °C. Volume in mL at STP?<br>(c) A 100.0 L sample was compressed to 10.0 mL, where its pressure is 350.0 torr. Original pressure in torr?<br>(d) Butane is in a tank at 10.0 atm and 22.0 °C. The tank bursts above 50.0 atm. In a fire the gas reaches 500.0 °C. New pressure? (e) Does the tank hold?",
    checks: [
      { label: "(a)", value: 6.44, sf: 3, units: ["L"] },
      { label: "(b)", value: 349, sf: 3, units: ["mL"] },
      { label: "(c)", value: 0.0350, sf: 3, units: ["torr"] },
      { label: "(d)", value: 26.2, sf: 3, units: ["atm"] },
      { label: "(e)", choice: ["yes", "no"], answer: "yes" }
    ],
    hint: "Write V₁, P₁, T₁ and V₂, P₂, T₂ in two columns first, like Dr. Butler does. Kelvin always; in (c) convert 10.0 mL to L.",
    sol: "These are Dr. Butler's posted answers.<br>(a) V₂ = (3.65 × 0.980 × 259) ÷ (298 × 0.483) = <b>6.44 L</b>.<br>(b) V₂ = 450.0 × 0.862 × 273.15 ÷ (303.2 × 1) = <b>349 mL</b>.<br>(c) P₁ = (0.0100 L × 350.0 torr) ÷ 100.0 L = <b>0.0350 torr</b>.<br>(d) P₂ = 10.0 × 773.2 ÷ 295.2 = <b>26.2 atm</b>. (e) 26.2 < 50.0, so <b>yes</b>, the tank holds." },
  { n: 20, ch: "Ch 9", topic: "Ideal gas law (Dec 4 in-class questions on D2L)",
    q: "R = 0.08206 L·atm/mol·K.<br>(a) A 438 L steel tank holds 0.885 kg of {O2} at 21 °C. Pressure?<br>(b) Volume in L of 38.8 g of {CO2} at 725 torr and 25.0 °C?",
    checks: [
      { label: "(a)", value: 1.53, sf: 3, units: ["atm"] },
      { label: "(b)", value: 22.6, sf: 3, units: ["L"] }
    ],
    hint: "kg → g → mol first. Torr → atm to match R.",
    sol: "These are Dr. Butler's posted answers.<br>(a) 885 g ÷ 32.00 = 27.7 mol. P = nRT/V = 27.7 × 0.08206 × 294 ÷ 438 = <b>1.53 atm</b>.<br>(b) n = 38.8 ÷ 44.01 = 0.881 mol; P = 725 ÷ 760 = 0.954 atm; V = nRT/P = 0.881 × 0.08206 × 298.2 ÷ 0.954 = <b>22.6 L</b>." },
  { n: 21, ch: "Ch 9", topic: "STP, density, molar mass",
    q: "(a) Volume of 0.250 mol of gas at STP?<br>(b) Density of {CO2} (44.01 g/mol) at 1.00 atm and 25.0 °C?<br>(c) 1.25 g of an unknown gas fills 0.500 L at 0.980 atm and 27.0 °C. Molar mass?",
    checks: [
      { label: "(a)", value: 5.60, sf: 3, units: ["L"] },
      { label: "(b)", value: 1.80, sf: 3, units: ["g/L"] },
      { label: "(c)", value: 62.8, sf: 3, units: ["g/mol"] }
    ],
    hint: "STP = 273.15 K and 1 atm. d = PM/RT, and M = mRT/PV.",
    sol: "(a) 0.250 × 22.4 L/mol, or nRT/P = 0.250 × 0.08206 × 273.15 ÷ 1 = <b>5.60 L</b>.<br>(b) d = (1.00 × 44.01) ÷ (0.08206 × 298.15) = <b>1.80 g/L</b>.<br>(c) M = (1.25 × 0.08206 × 300.15) ÷ (0.980 × 0.500) = <b>62.8 g/mol</b>." },
  { n: 22, ch: "Ch 9", topic: "Mixtures of gases (Dec 7 in-class questions on D2L)",
    q: "From Dr. Butler's Mixtures of Gases in-class questions.<br>(a) A mixture has 40.0 g He, 56.0 g {N2} and 16.0 g {O2} at a total pressure of 5.00 atm. Partial pressure of He? (b) Of {N2}? (c) Of {O2}?<br>(d) Air is 21% {O2}. Partial pressure of {O2} when the total is 760 mmHg?<br>(e) 193 mL of {O2} is collected over water at 23.0 °C with atmospheric pressure 762 mmHg; water's vapor pressure is 21.1 mmHg. How many grams of {O2}?",
    checks: [
      { label: "(a) He", value: 4.00, sf: 3, units: ["atm"] },
      { label: "(b) {N2}", value: 0.800, sf: 3, units: ["atm"] },
      { label: "(c) {O2}", value: 0.200, sf: 3, units: ["atm"] },
      { label: "(d)", value: 160, sf: 2, units: ["mmHg", "torr"] },
      { label: "(e)", value: 0.247, sf: 3, units: ["g"], tol: 0.006 }
    ],
    hint: "P<sub>i</sub> = χ<sub>i</sub>P<sub>total</sub>, with χ from moles. Over water: P<sub>gas</sub> = P<sub>total</sub> − P<sub>water</sub>.",
    sol: "These are Dr. Butler's posted answers.<br>(a–c) Moles: He 10.0, {N2} 2.00, {O2} 0.500; total 12.5. P(He) = (10.0 ÷ 12.5) × 5.00 = <b>4.00 atm</b>; P({N2}) = <b>0.800 atm</b>; P({O2}) = <b>0.200 atm</b>.<br>(d) 0.21 × 760 = <b>160 mmHg</b>.<br>(e) P({O2}) = 762 − 21.1 = 741 mmHg = 0.975 atm. n = (0.975 × 0.193) ÷ (0.08206 × 296.2) = 0.00774 mol × 32.00 = <b>0.247 g</b>." },
  { n: 23, ch: "Ch 9", topic: "Gas stoichiometry (guaranteed on the exam)",
    q: "(a) Zn(s) + 2{HCl}(aq) → {ZnCl2}(aq) + {H2}(g). What volume of {H2}, in mL, forms from 0.250 g of Zn at 25.0 °C and 0.975 atm?<br>(b) 2{KClO3}(s) → 2{KCl}(s) + 3{O2}(g). What mass of {KClO3} (122.55 g/mol) makes 2.50 L of {O2} at STP?",
    checks: [
      { label: "(a)", value: 96.0, sf: 3, units: ["mL"] },
      { label: "(b)", value: 9.11, sf: 3, units: ["g"] }
    ],
    hint: "Solid: grams ÷ molar mass. Gas: PV = nRT. The bridge is the mole ratio.",
    sol: "(a) 0.250 g ÷ 65.38 = 3.824 × 10^−3 mol Zn = mol {H2} (1:1). V = nRT/P = 3.824 × 10^−3 × 0.08206 × 298.15 ÷ 0.975 = 0.09595 L = <b>96.0 mL</b>.<br>(b) n({O2}) = PV/RT = 2.50 ÷ (0.08206 × 273.15) = 0.1115 mol. × 2/3 = 0.07436 mol {KClO3}. × 122.55 = <b>9.11 g</b>." },
  { n: 24, ch: "Ch 9", topic: "The penny problem (Dec 9 in-class question on D2L)",
    q: "A penny is zinc coated with copper and weighs 2.482 g. It's scratched and put in HCl: Zn(s) + 2{HCl}(aq) → {H2}(g) + {ZnCl2}(aq); the copper doesn't react. The {H2} is collected over water at 25 °C: 0.899 L at a total pressure of 79 mmHg. Water's vapor pressure is 23.8 mmHg.<br>(a) P({H2}) in mmHg? (b) Moles of {H2}? (c) Grams of Zn? (d) Percent zinc by mass?",
    checks: [
      { label: "(a)", value: 55, sf: 2, units: ["mmHg", "torr"] },
      { label: "(b)", value: 0.0026, sf: 2, units: ["mol"], tol: 0.04 },
      { label: "(c)", value: 0.17, sf: 2, units: ["g"], tol: 0.04 },
      { label: "(d)", value: 6.8, sf: 2, units: ["%"], tol: 0.04 }
    ],
    hint: "Subtract water's vapor pressure, convert to atm, PV = nRT, then the 1:1 mole ratio to Zn.",
    sol: "These are Dr. Butler's posted answers.<br>(a) 79 − 23.8 = <b>55 mmHg</b> (79 has no decimal places) = 0.072 atm.<br>(b) n = (0.072 × 0.899) ÷ (0.08206 × 298) = <b>0.0026 mol</b>.<br>(c) 0.0026 mol {H2} × (1 mol Zn / 1 mol {H2}) × 65.38 g = <b>0.17 g</b>.<br>(d) 0.17 ÷ 2.482 × 100 = <b>6.8%</b>. (Without rounding in between you'd get about 7.0%; either way, show the setup.)" },
  { n: 25, ch: "Ch 9", topic: "Graham's law (Dec 11 class)",
    q: "(a) How many times faster does {H2} (2.02 g/mol) effuse than {CH4} (16.04 g/mol)?<br>(b) An unknown gas takes 4.67 times as long as {H2} to effuse. Molar mass?<br>(c) Which effuses faster, {NH3} or {HCl}? (d) By what factor?",
    checks: [
      { label: "(a)", value: 2.82, sf: 3, units: null },
      { label: "(b)", value: 44.0, sf: 3, units: ["g/mol"] },
      { label: "(c)", choice: ["{NH3}", "{HCl}"], answer: "{NH3}" },
      { label: "(d)", value: 1.46, sf: 3, units: null }
    ],
    hint: "rate(light) ÷ rate(heavy) = √(M heavy ÷ M light). Taking longer means a slower rate.",
    sol: "(a) √(16.04 ÷ 2.02) = <b>2.82</b> (no unit).<br>(b) rate(H₂) ÷ rate(X) = 4.67 = √(M ÷ 2.02), so M = 4.67² × 2.02 = <b>44.0 g/mol</b> (probably {CO2}).<br>(c) <b>{NH3}</b> (17.03) is lighter than {HCl} (36.46). (d) √(36.46 ÷ 17.03) = <b>1.46</b>." },
  { n: 26, ch: "Ch 9", topic: "Kinetic theory and molecular speeds (Dec 11 class)",
    q: "(a) Calculate u<sub>rms</sub> for {N2} (28.02 g/mol) at 25.0 °C. R = 8.314 J/mol·K.<br>True or false:<br>(b) At the same temperature, heavier gas particles move faster.<br>(c) Lowering the temperature lowers the average speed.<br>(d) A higher temperature gives a broader speed distribution.<br>(e) KMT assumes gas particles attract each other.<br>(f) At the same T, {He} and {Xe} have the same average kinetic energy.",
    checks: [
      { label: "(a)", value: 515, sf: 3, units: ["m/s"] },
      { label: "(b)", choice: TF, answer: "false" },
      { label: "(c)", choice: TF, answer: "true" },
      { label: "(d)", choice: TF, answer: "true" },
      { label: "(e)", choice: TF, answer: "false" },
      { label: "(f)", choice: TF, answer: "true" }
    ],
    hint: "M goes in kg/mol (divide g/mol by 1000) and T in K.",
    sol: "(a) √(3 × 8.314 × 298.15 ÷ 0.02802) = <b>515 m/s</b>.<br>(b) <b>False</b>: heavier is slower. (c) <b>True</b>. (d) <b>True</b>: higher T (or lighter particles) spreads the curve out. (e) <b>False</b>: KMT assumes no attractions. (f) <b>True</b>: average kinetic energy depends only on T." },
  { n: 27, ch: "Ch 9", topic: "Kinetic theory and real gases (Dec 14 in-class questions on D2L)",
    q: "From Dr. Butler's Kinetic Molecular Theory &amp; Real Gases in-class questions (no answer key posted yet; these are worked here). True or false for KMT gas particles:<br>(a) are far apart. (b) have a significant volume compared with the container. (c) move rapidly in constant random motion. (d) lose kinetic energy when colliding.<br>Gases A (0.25 g) and B (0.51 g) are each in a 1.0 L container at the same T and P.<br>(e) Which has more molecules? (f) Which has the larger average kinetic energy? (g) Which has the faster average speed?<br>(h) 1 mol {CO2} at 373 K occupies 536 mL at an observed 50.0 atm. Ideal gas pressure? (i) Van der Waals pressure (a = 3.61 L²·atm/mol², b = 0.0428 L/mol)?<br>(j) Of {NH3}, {N2}, {CH2Cl2}, {Cl2}, {CCl4}: smallest a? (k) Largest b?",
    checks: [
      { label: "(a)", choice: TF, answer: "true" },
      { label: "(b)", choice: TF, answer: "false" },
      { label: "(c)", choice: TF, answer: "true" },
      { label: "(d)", choice: TF, answer: "false" },
      { label: "(e)", choice: ["A", "B", "same"], answer: "same" },
      { label: "(f)", choice: ["A", "B", "same"], answer: "same" },
      { label: "(g)", choice: ["A", "B", "same"], answer: "A" },
      { label: "(h)", value: 57.1, sf: 3, units: ["atm"] },
      { label: "(i)", value: 49.5, sf: 3, units: ["atm"] },
      { label: "(j)", choice: ["{NH3}", "{N2}", "{CH2Cl2}", "{Cl2}", "{CCl4}"], answer: "{N2}" },
      { label: "(k)", choice: ["{NH3}", "{N2}", "{CH2Cl2}", "{Cl2}", "{CCl4}"], answer: "{CCl4}" }
    ],
    hint: "Same T, P and V means the same moles (Avogadro). Average KE depends only on T. The van der Waals equation is on the equation sheet.",
    sol: "(a) <b>True</b>. (b) <b>False</b>: negligible volume. (c) <b>True</b>. (d) <b>False</b>: collisions are elastic.<br>(e) <b>Same</b>: same P, V and T means the same moles. (f) <b>Same</b>: same T. (g) <b>A</b>: same moles but less mass, so A is lighter and faster.<br>(h) P = nRT/V = 0.08206 × 373 ÷ 0.536 = <b>57.1 atm</b> (14.2% high).<br>(i) P = nRT/(V − nb) − an²/V² = 30.61 ÷ 0.4932 − 3.61 ÷ 0.2873 = 62.06 − 12.57 = <b>49.5 atm</b> (1.0% low).<br>(j) a measures attractions: nonpolar, small {N2} has the <b>smallest a</b>. (k) b measures molecule size: <b>{CCl4}</b> is biggest.<br>Also on the speed graphs: the curves are not symmetrical; heavier particles are slower; lower T means slower; broader curves come from higher T and lighter particles." },
];

/* Mock exam: fresh problems, not in Practice. */
const MOCK_PROBLEMS = [
  { n: "M1", num: 1, ch: "Ch 6", topic: "Periodic trends",
    q: "Pick one in each set.",
    checks: [
      { label: "(a) largest radius", choice: ["Mg", "S", "Ba", "Ca"], answer: "Ba" },
      { label: "(b) highest first IE", choice: ["Mg", "Al", "Si", "Na"], answer: "Si" },
      { label: "(c) smallest", choice: ["{S^2−}", "{Cl^−}", "{K^+}", "{Ca^2+}"], answer: "{Ca^2+}" }
    ],
    sol: "(a) <b>Ba</b>: lowest in group 2. (b) <b>Si</b>: farthest right; Al dips below Mg but Si is above both. (c) All have 18 electrons; Ca has the most protons (20): <b>{Ca^2+}</b>." },
  { n: "M2", num: 2, ch: "Ch 7", topic: "Lewis structure: SO₂",
    q: "Dr. Butler draws {SO2} with two S=O double bonds.<br>(a) Valence electrons? (b) Formal charge on S? (c) Electron-domain geometry. (d) Molecular geometry. (e) Polar? (f) Hybridization of S by her rule.",
    checks: [
      { label: "(a)", value: 18, sf: null, units: null, exact: true },
      { label: "(b)", value: 0, sf: null, units: null, exact: true },
      { label: "(c)", choice: EDG, answer: "trigonal planar" },
      { label: "(d)", choice: MG, answer: "bent" },
      { label: "(e)", choice: POL, answer: "polar" },
      { label: "(f)", choice: HYB, answer: "none (hypervalent)" }
    ],
    sol: "(a) 6 + 2(6) = <b>18</b>. (b) S has one lone pair and 4 bonds: 6 − (2 + 4) = <b>0</b>. (c) 3 domains: <b>trigonal planar</b>. (d) One lone pair: <b>bent</b>, < 120°. (e) <b>Polar</b>. (f) S has 10 electrons, so it's hypervalent: <b>none</b> (the Nov 25 and Nov 30 classes)." },
  { n: "M3", num: 3, ch: "Ch 7", topic: "Shapes",
    q: "Give the molecular geometry.",
    checks: [
      { label: "(a) {NH4^+}", choice: MG, answer: "tetrahedral" },
      { label: "(b) {I3^−}", choice: MG, answer: "linear" },
      { label: "(c) {OF2}", choice: MG, answer: "bent" },
      { label: "(d) {BrF3}", choice: MG, answer: "T-shaped" }
    ],
    sol: "(a) 4 bonds: <b>tetrahedral</b>. (b) 22 e⁻: 2 bonds + 3 lone pairs on the middle I: <b>linear</b>. (c) 2 bonds + 2 lone pairs: <b>bent</b>. (d) 28 e⁻, 3 bonds + 2 lone pairs: <b>T-shaped</b>." },
  { n: "M4", num: 4, ch: "Ch 8", topic: "Hybridization, σ/π, polarity",
    q: "For {CS2} and {CH2Cl2}: hybridization of C, polarity, and the σ and π bonds in {CS2}.",
    checks: [
      { label: "{CS2} C", choice: HYB, answer: "sp" },
      { label: "{CS2}", choice: POL, answer: "nonpolar" },
      { label: "{CS2} σ", value: 2, sf: null, units: null, exact: true },
      { label: "{CS2} π", value: 2, sf: null, units: null, exact: true },
      { label: "{CH2Cl2} C", choice: HYB, answer: "sp³" },
      { label: "{CH2Cl2}", choice: POL, answer: "polar" }
    ],
    sol: "{CS2}: S=C=S, 2 domains, <b>sp</b>, linear and symmetric: <b>nonpolar</b>; <b>2σ, 2π</b>.<br>{CH2Cl2}: 4 domains, <b>sp³</b>; the two C–Cl dipoles don't cancel the C–H ones: <b>polar</b>." },
  { n: "M5", num: 5, ch: "Ch 7", topic: "Bonds",
    q: "EN: Na 0.9, Cl 3.0, S 2.5, O 3.5, Mg 1.2.",
    checks: [
      { label: "(a) Na–Cl", choice: BOND, answer: "ionic" },
      { label: "(b) S–O", choice: BOND, answer: "polar covalent" },
      { label: "(c) larger lattice energy", choice: ["{MgCl2}", "{NaCl}"], answer: "{MgCl2}" }
    ],
    sol: "(a) ΔEN 2.1: <b>ionic</b>. (b) 1.0: <b>polar covalent</b>. (c) <b>{MgCl2}</b>: {Mg^2+} has a bigger charge and is smaller than {Na^+}." },
  { n: "M6", num: 6, ch: "Ch 9", topic: "Pressure",
    q: "(a) Convert 0.857 atm to mmHg. (b) Convert 645 torr to kPa. (c) Open-end manometer, P<sub>atm</sub> = 760.0 mmHg, mercury 42.0 mm higher on the gas side. Gas pressure in mmHg?",
    checks: [
      { label: "(a)", value: 651, sf: 3, units: ["mmHg", "torr"] },
      { label: "(b)", value: 86.0, sf: 3, units: ["kPa"] },
      { label: "(c)", value: 718.0, sf: 4, units: ["mmHg", "torr"] }
    ],
    sol: "(a) 0.857 × 760 = <b>651 mmHg</b>. (b) 645 ÷ 760 × 101.325 = <b>86.0 kPa</b>. (c) Higher on the gas side: 760.0 − 42.0 = <b>718.0 mmHg</b>." },
  { n: "M7", num: 7, ch: "Ch 9", topic: "Combined gas law",
    q: "A balloon holds 4.20 L at 745 torr and 22.0 °C. It rises to where P = 0.600 atm and T = −15.0 °C. New volume?",
    checks: [ { label: "V₂", value: 6.00, sf: 3, units: ["L"] } ],
    sol: "P₁ = 745 ÷ 760 = 0.9803 atm. V₂ = 4.20 × (0.9803 ÷ 0.600) × (258.15 ÷ 295.15) = <b>6.00 L</b>. (6.00 to 6.01 depending on rounding; keep full values.)" },
  { n: "M8", num: 8, ch: "Ch 9", topic: "Molar mass from gas data",
    q: "0.846 g of a gas fills a 354 mL flask at 25.0 °C and 0.921 atm. (a) Molar mass? (b) Density in g/L at those conditions?",
    checks: [
      { label: "(a)", value: 63.5, sf: 3, units: ["g/mol"] },
      { label: "(b)", value: 2.39, sf: 3, units: ["g/L"] }
    ],
    sol: "(a) n = PV/RT = 0.921 × 0.354 ÷ (0.08206 × 298.15) = 0.01333 mol. M = 0.846 ÷ 0.01333 = <b>63.5 g/mol</b>. (b) d = 0.846 ÷ 0.354 = <b>2.39 g/L</b>." },
  { n: "M9", num: 9, ch: "Ch 9", topic: "Gas stoichiometry",
    q: "An airbag inflates by 2{NaN3}(s) → 2Na(s) + 3{N2}(g). What mass of {NaN3} (65.02 g/mol) makes 65.0 L of {N2} at 1.00 atm and 25.0 °C?",
    checks: [ { label: "mass", value: 115, sf: 3, units: ["g"] } ],
    sol: "n({N2}) = PV/RT = 1.00 × 65.0 ÷ (0.08206 × 298.15) = 2.657 mol. × 2/3 = 1.771 mol {NaN3}. × 65.02 = <b>115 g</b>." },
  { n: "M10", num: 10, ch: "Ch 9", topic: "Dalton and Graham",
    q: "(a) {H2} is collected over water at 25.0 °C (vapor pressure 23.8 torr) with a total pressure of 748.5 torr. P({H2})? (b) How many times faster does {He} (4.00 g/mol) effuse than {O2} (32.00 g/mol)? (c) True or false: at 25 °C, {He} atoms have a higher average kinetic energy than {O2} molecules.",
    checks: [
      { label: "(a)", value: 724.7, sf: 4, units: ["torr", "mmHg"] },
      { label: "(b)", value: 2.83, sf: 3, units: null },
      { label: "(c)", choice: TF, answer: "false" }
    ],
    sol: "(a) 748.5 − 23.8 = <b>724.7 torr</b>. (b) √(32.00 ÷ 4.00) = <b>2.83</b>. (c) <b>False</b>: same T means the same average kinetic energy; {He} is faster because it's lighter." }
];

const FLASHCARDS = [
  ["The seven diatomic elements", "{H2}, {N2}, {O2}, {F2}, {Cl2}, {Br2}, {I2}"],
  ["Atomic radius trend", "Smaller going right across a period; bigger going down a group"],
  ["First ionization energy trend", "Rises going right; falls going down. Dips at group 13 and group 16"],
  ["Why is IE of O lower than N?", "O's removed 2p electron is paired, and the repulsion makes it easier to remove"],
  ["Isoelectronic ions: which is smallest?", "The one with the most protons"],
  ["Lattice energy is larger when…", "Charges are bigger and ions are smaller"],
  ["ΔEN cutoffs", "Under 0.4 nonpolar covalent; 0.4 to 1.8 polar covalent; over 1.8 ionic"],
  ["Formal charge", "Valence electrons − (lone-pair electrons + number of bonds)"],
  ["Best Lewis structure", "Formal charges closest to 0; any negative charge on the more electronegative atom"],
  ["Who can go past 8 electrons?", "Central atoms in period 3 and below, only to make formal charges 0. Never C, N, O, F"],
  ["Who can stop at 6?", "B and Al"],
  ["H in a Lewis structure", "Never central, never lone pairs, one bond"],
  ["2 domains, 0 lone pairs", "Linear, 180°, sp"],
  ["3 domains, 1 lone pair", "Trigonal planar / bent, < 120°, sp²"],
  ["4 domains, 1 lone pair", "Tetrahedral / trigonal pyramidal, < 109.5°, sp³"],
  ["4 domains, 2 lone pairs", "Tetrahedral / bent, < 109.5°, sp³"],
  ["5 domains, 1 lone pair", "Trigonal bipyramidal / seesaw"],
  ["5 domains, 2 lone pairs", "Trigonal bipyramidal / T-shaped"],
  ["5 domains, 3 lone pairs", "Trigonal bipyramidal / linear"],
  ["6 domains, 1 lone pair", "Octahedral / square pyramidal"],
  ["6 domains, 2 lone pairs", "Octahedral / square planar"],
  ["Polar molecule", "Polar bonds AND a shape where the dipoles don't cancel"],
  ["Hybridization rule (Dr. Butler)", "2 domains sp, 3 sp², 4 sp³; hypervalent = none"],
  ["σ and π in a triple bond", "1σ + 2π"],
  ["1 atm =", "760 torr = 760 mmHg = 101.325 kPa = 1.01325 × 10^5 Pa"],
  ["Open-end manometer, mercury higher on the air side", "P(gas) = P(atm) + Δh"],
  ["Open-end manometer, mercury higher on the gas side", "P(gas) = P(atm) − Δh"],
  ["Ideal gas constant", "R = 0.08206 L·atm/mol·K = 8.314 J/mol·K"],
  ["STP", "273.15 K and 1 atm; 1 mol of gas = 22.4 L"],
  ["Gas density", "d = PM/RT"],
  ["Gas collected over water", "P(gas) = P(total) − P(water vapor)"],
  ["Graham's law", "rate A ÷ rate B = √(M B ÷ M A); lighter is faster"],
  ["u rms", "√(3RT/M), R = 8.314, M in kg/mol"],
  ["KMT postulates", "Tiny particles far apart, random constant motion, elastic collisions, no attractions, average KE ∝ T"],
  ["Real gases deviate most at…", "High pressure and low temperature"]
];

const FORMULA_ROWS = [
  ["Formal charge", "FC = valence e⁻ − (lone-pair e⁻ + bonds)"], ["Bond type", "ΔEN < 0.4 nonpolar, 0.4–1.8 polar, > 1.8 ionic"],
  ["Hybridization", "2 domains sp, 3 sp², 4 sp³; hypervalent: none"], ["σ / π", "single 1σ; double 1σ 1π; triple 1σ 2π"],
  ["Pressure", "1 atm = 760 torr = 760 mmHg = 101.325 kPa; 1 kPa = 1000 Pa"],
  ["Gas laws", "Boyle P₁V₁ = P₂V₂<br>Charles V₁/T₁ = V₂/T₂<br>Gay-Lussac P₁/T₁ = P₂/T₂<br>Avogadro V₁/n₁ = V₂/n₂<br>Combined P₁V₁/T₁ = P₂V₂/T₂"],
  ["Ideal gas", "PV = nRT<br>R = 0.08206 L·atm/mol·K = 62.36 L·torr/mol·K = 8.314 J/mol·K"],
  ["STP", "273.15 K, 1 atm, 22.4 L/mol"], ["Density, molar mass", "d = PM/RT<br>M = mRT/PV"],
  ["Dalton", "P<sub>total</sub> = ΣP<sub>i</sub><br>P<sub>A</sub> = χ<sub>A</sub>P<sub>total</sub>"],
  ["Graham", "rate<sub>A</sub>/rate<sub>B</sub> = √(M<sub>B</sub>/M<sub>A</sub>)"],
  ["Speed", "u<sub>rms</sub> = √(3RT/M), M in kg/mol"],
  ["Van der Waals", "(P + an²/V²)(V − nb) = nRT"],
  ["Bond enthalpy", "ΔH = ΣD(bonds broken) − ΣD(bonds formed)"]
];
