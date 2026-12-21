// Short lessons, one per topic, shown on the explanation page.
var LESSONS = {
  // ---------- Chapter 1 ----------
  "Matter & classification": {
    sum: "Matter is anything that has mass and takes up space. Sorting a sample into element, compound or mixture tells you whether it can be separated physically or only by a chemical reaction.",
    rules: [
      "Element: only one kind of atom, found on the periodic table (Fe, Ne, O₂).",
      "Compound: two or more elements chemically combined in a fixed ratio (H₂O, CO₂, NaCl). Breaking it apart takes a chemical reaction.",
      "Homogeneous mixture (solution): uniform throughout, but its composition can vary (salt water, air, brass).",
      "Heterogeneous mixture: you can see different parts (granite, sand in water, oil and vinegar).",
      "Mixtures separate by physical means such as filtering, distillation, evaporation or a magnet.",
      "Conservation of mass: in a closed system the total mass is the same before and after any change."
    ],
    ex: {
      q: "(a) neon gas\n(b) sucrose, C₁₂H₂₂O₁₁\n(c) sand mixed with iron filings\n(d) vinegar\nClassify each sample:",
      steps: [
        "Neon is a single kind of atom listed on the periodic table, so (a) is an element.",
        "Sucrose is C, H and O chemically combined in a fixed ratio, so (b) is a compound.",
        "Sand and iron filings stay visibly separate, and a magnet can pull the iron out, so (c) is a heterogeneous mixture.",
        "Vinegar is acetic acid evenly dissolved in water and looks the same throughout, so (d) is a homogeneous mixture."
      ],
      a: "(a) element, (b) compound, (c) heterogeneous mixture, (d) homogeneous mixture"
    },
    traps: [
      "O₂ and N₂ are elements, not compounds: two atoms are bonded, but there is only one kind of atom.",
      "Uniform does not mean pure. Salt water and air look the same throughout but are mixtures, because their composition can vary.",
      "Alloys such as brass and steel are homogeneous mixtures, not compounds."
    ]
  },

  "Physical vs chemical": {
    sum: "A physical change alters form or state but not identity; a chemical change makes a new substance. Properties are sorted the same way, by whether observing them changes the substance.",
    rules: [
      "Physical changes: melting, freezing, boiling, subliming, dissolving, cutting. The substance is the same before and after.",
      "Chemical changes: burning, rusting, tarnishing, cooking, souring. A new substance forms.",
      "Physical properties are observed without changing identity: color, density, melting point, boiling point, conductivity.",
      "Chemical properties describe how a substance reacts: flammability, reacting with acid, air or water.",
      "Signs of a chemical change: a gas made by a reaction, a precipitate, a color change, light, or unexpected heat."
    ],
    ex: {
      q: "(a) a candle's wax melts\n(b) the wick burns\n(c) dry ice sublimes\n(d) a silver spoon tarnishes\nSort these changes as physical or chemical:",
      steps: [
        "Melting turns solid wax into liquid wax; it is still wax, so (a) is physical.",
        "Burning turns the wick into CO₂, H₂O and ash, which are new substances, so (b) is chemical.",
        "Dry ice is CO₂(s) becoming CO₂(g); only the state changes, so (c) is physical.",
        "Tarnish is silver sulfide, a new compound on the surface, so (d) is chemical."
      ],
      a: "Physical: (a) and (c). Chemical: (b) and (d)."
    },
    traps: [
      "Boiling makes bubbles but is physical: the gas is the same substance as the liquid.",
      "Dissolving sugar or salt in water is physical; evaporating the water gives the solid back.",
      "Flammability is a chemical property even when nothing is burning right now, because it describes how the substance can react."
    ]
  },

  "Measurement & units": {
    sum: "Measurements use SI units with prefixes that scale by powers of ten. Prefixes, temperature scales, and the difference between accuracy and precision underlie every calculation in the course.",
    rules: [
      "Prefixes: kilo (k) 10³, centi (c) 10⁻², milli (m) 10⁻³, micro (µ) 10⁻⁶, nano (n) 10⁻⁹, pico (p) 10⁻¹².",
      "1 mL = 1 cm³, and 1 L = 1000 mL = 1 dm³.",
      "K = °C + 273.15 and °F = 1.8(°C) + 32. Kelvin has no degree sign and is never negative.",
      "Accuracy is how close a result is to the true value; precision is how close repeated results are to each other.",
      "Record every certain digit plus one estimated digit from the instrument."
    ],
    ex: {
      q: "A room is at 77.0 °F. Express this temperature in °C and in K.",
      steps: [
        "Rearrange °F = 1.8(°C) + 32 to get °C = (°F − 32) ÷ 1.8.",
        "°C = (77.0 − 32) ÷ 1.8 = 45.0 ÷ 1.8 = 25.0 °C. The 32 and 1.8 are exact, so the 3 sig figs of 77.0 set the precision.",
        "K = 25.0 + 273.15 = 298.15. This is addition, so keep the tenths place of 25.0: 298.2 K."
      ],
      a: "25.0 °C = 298.2 K"
    },
    traps: [
      "µ (micro) is 10⁻⁶ and n (nano) is 10⁻⁹. Also, m (milli, 10⁻³) is not M (mega, 10⁶).",
      "Converting °C to K is addition, so keep the decimal places of the °C value: 37.0 °C is 310.2 K, not 310.15 K.",
      "Results can be precise without being accurate, such as three close readings that all miss the true mass."
    ]
  },

  "Sig figs": {
    sum: "Significant figures show how precise a measured number is. Every calculated answer must carry the right number of them, or it claims more or less precision than the data allow.",
    rules: [
      "Nonzero digits always count. Zeros between nonzero digits count (1.05 has 3).",
      "Leading zeros never count (0.0042 has 2). Trailing zeros count only with a decimal point (2.50 and 250. have 3; 250 has 2).",
      "Multiply or divide: the answer has as many sig figs as the measurement with the fewest.",
      "Add or subtract: the answer has as many decimal places as the measurement with the fewest.",
      "Exact numbers, such as counted items and defined conversions like 100 cm = 1 m, have unlimited sig figs.",
      "In multistep work, keep extra digits and round only at the end, but note the limiting precision at each step."
    ],
    ex: {
      q: "Calculate (23.48 − 21.2) × 1.375 and report it with the correct number of sig figs.",
      steps: [
        "Subtract first: 23.48 − 21.2 = 2.28. The 21.2 stops at the tenths place, so the difference is good only to tenths: 2.3, which has 2 sig figs.",
        "Keep the unrounded 2.28 for the next step, but remember it carries only 2 sig figs.",
        "Multiply: 2.28 × 1.375 = 3.135.",
        "Multiplication keeps the fewest sig figs, which is 2 from the subtraction, so round to 3.1."
      ],
      a: "3.1"
    },
    traps: [
      "Do not use sig-fig counts for addition: 8.315 + 120.4 = 128.7, rounded to tenths, not 128.715.",
      "When rounding lands on a zero, show it: 0.04996 to 2 sig figs is 0.050, not 0.05.",
      "Big numbers rounded to fewer digits need scientific notation: 38,452 to 3 sig figs is 3.85 × 10⁴, not 385."
    ]
  },

  "Conversions & density": {
    sum: "Dimensional analysis converts units by multiplying by conversion factors equal to 1. Density, d = m ÷ V, is one such factor, linking an object's mass and volume.",
    rules: [
      "Write each factor so the unit you want to cancel sits on the opposite side: 2.50 kg × (1000 g ÷ 1 kg).",
      "d = m ÷ V, so m = d × V and V = m ÷ d. Solids and liquids use g/mL or g/cm³; gases use g/L.",
      "Volume by displacement: the rise in the water level equals the volume of the submerged object.",
      "Squared and cubed units need the factor squared or cubed: 1 m³ = (100 cm)³ = 10⁶ cm³.",
      "An object floats if its density is lower than the liquid's."
    ],
    ex: {
      q: "A 25.0 mL sample of a liquid has a mass of 31.6 g. What volume, in liters, does 2.50 kg of this liquid occupy?",
      steps: [
        "Find the density: d = 31.6 g ÷ 25.0 mL = 1.264 g/mL (keep the extra digit for now).",
        "Convert the mass to grams: 2.50 kg × 1000 g/kg = 2.50 × 10³ g.",
        "Solve for volume: V = m ÷ d = 2.50 × 10³ g ÷ 1.264 g/mL = 1978 mL.",
        "Convert to liters: 1978 mL × (1 L ÷ 1000 mL) = 1.978 L, then round to 3 sig figs."
      ],
      a: "1.98 L"
    },
    traps: [
      "If the units do not cancel to what you want, the conversion factor is upside down.",
      "Cubed units: 1 cm³ = 10⁻⁶ m³, not 10⁻² m³. Convert every length dimension.",
      "Dividing mass by density gives volume; multiplying volume by density gives mass. Let the units tell you which."
    ]
  },

  // ---------- Chapter 2 ----------
  "Atomic structure": {
    sum: "An atom has a tiny, dense nucleus of protons and neutrons surrounded by electrons. The particle counts set the element, the isotope and the charge.",
    rules: [
      "Atomic number Z = number of protons. It identifies the element.",
      "Mass number A = protons + neutrons, so neutrons = A − Z.",
      "A neutral atom has electrons = protons. An ion's charge = protons − electrons.",
      "Charges: proton +1, electron −1, neutron 0. Protons and neutrons each weigh about 1 amu; an electron is about 1/1836 of that.",
      "Rutherford's gold foil experiment showed an atom is mostly empty space around a small, dense, positive nucleus."
    ],
    ex: {
      q: "How many protons, neutrons and electrons are in ⁸⁰Se²⁻?",
      steps: [
        "Se has atomic number 34, so it has 34 protons.",
        "Neutrons = A − Z = 80 − 34 = 46.",
        "A 2− charge means 2 more electrons than protons: 34 + 2 = 36 electrons."
      ],
      a: "34 protons, 46 neutrons, 36 electrons"
    },
    traps: [
      "A negative ion has gained electrons; it has not lost protons. The proton count never changes in a chemical reaction.",
      "The mass number is a whole-number count for one isotope, not the decimal atomic mass on the periodic table.",
      "The charge does not change the neutron count; it only changes the number of electrons."
    ]
  },

  "Isotopes & atomic mass": {
    sum: "Isotopes are atoms of one element with different numbers of neutrons. The atomic mass on the periodic table is the abundance-weighted average of the element's isotopes.",
    rules: [
      "Isotopes have the same Z (protons) but different A (mass number).",
      "Average atomic mass = sum of (fractional abundance × isotope mass) over all isotopes.",
      "Turn each percent into a fraction first: 78.99% becomes 0.7899.",
      "The average lands closest to the mass of the most abundant isotope.",
      "Isotopes of an element react the same way, because they have the same number of electrons."
    ],
    ex: {
      q: "Magnesium is 78.99% ²⁴Mg (23.9850 amu), 10.00% ²⁵Mg (24.9858 amu) and 11.01% ²⁶Mg (25.9826 amu). Find its average atomic mass.",
      steps: [
        "Convert the percents to fractions: 0.7899, 0.1000 and 0.1101.",
        "Multiply each fraction by its mass: 0.7899 × 23.9850 = 18.946; 0.1000 × 24.9858 = 2.4986; 0.1101 × 25.9826 = 2.8607.",
        "Add the three: 18.946 + 2.4986 + 2.8607 = 24.305.",
        "The abundances have 4 sig figs, so report 24.31 amu."
      ],
      a: "24.31 amu"
    },
    traps: [
      "Do not average the isotope masses equally; weight each one by its abundance.",
      "Forgetting to convert percents to fractions gives an answer 100 times too large.",
      "Use the exact isotope masses given (23.9850), not the mass numbers (24)."
    ]
  },

  "Periodic table": {
    sum: "The periodic table lists elements by atomic number in rows (periods) and columns (groups). An element's position predicts whether it is a metal and how it behaves.",
    rules: [
      "Groups are columns; elements in a group share valence electron counts and chemistry. Periods are rows.",
      "Group 1 alkali metals, group 2 alkaline earth metals, groups 3–12 transition metals, group 17 halogens, group 18 noble gases.",
      "Metals lie left of the staircase line, nonmetals to the right (plus H), and the metalloids B, Si, Ge, As, Sb and Te along it.",
      "Seven elements exist as diatomic molecules: H₂, N₂, O₂, F₂, Cl₂, Br₂ and I₂.",
      "At room temperature, Br₂ and Hg are liquids, and H₂, N₂, O₂, F₂, Cl₂ and the noble gases are gases."
    ],
    ex: {
      q: "For selenium (Se), give its group, its period, and whether it is a metal, nonmetal or metalloid.",
      steps: [
        "Se is element 34, in the fourth row, so it is in period 4.",
        "It sits in the column below O and S, which is group 16.",
        "Se is to the right of the staircase line and is not one of the six metalloids, so it is a nonmetal."
      ],
      a: "Group 16, period 4, nonmetal"
    },
    traps: [
      "Do not mix up groups and periods: groups run down (columns), periods run across (rows).",
      "Hydrogen sits above group 1 but is a nonmetal, not an alkali metal.",
      "Aluminum touches the staircase line but is a metal; the metalloids are only B, Si, Ge, As, Sb and Te."
    ]
  },

  "Ions & compounds": {
    sum: "Atoms gain or lose electrons to form ions with the same electron count as a noble gas. Ions combine in the ratio that makes the total charge zero, which gives an ionic compound's formula.",
    rules: [
      "Metals lose electrons to form cations: group 1 forms 1+, group 2 forms 2+, Al forms 3+.",
      "Nonmetals gain electrons to form anions: group 15 forms 3−, group 16 forms 2−, group 17 forms 1−.",
      "Ionic compounds are usually a metal with a nonmetal, or contain a polyatomic ion such as NH₄⁺. Nonmetals alone form molecular compounds.",
      "Write the formula with the smallest whole-number ratio of ions that makes the total charge zero.",
      "Common polyatomic ions: NH₄⁺, OH⁻, NO₃⁻, SO₄²⁻, CO₃²⁻, PO₄³⁻, C₂H₃O₂⁻."
    ],
    ex: {
      q: "Write the formula of the ionic compound formed by magnesium and nitrogen.",
      steps: [
        "Mg is in group 2, so it forms Mg²⁺.",
        "N is in group 15, so it gains 3 electrons to form N³⁻.",
        "The smallest number both 2 and 3 divide into is 6. Three Mg²⁺ give +6 and two N³⁻ give −6.",
        "Write the cation first and use the counts as subscripts."
      ],
      a: "Mg₃N₂"
    },
    traps: [
      "Charges do not appear in the final formula: write Mg₃N₂, not Mg₃²⁺N₂³⁻.",
      "Reduce to the lowest ratio: Ca²⁺ and O²⁻ give CaO, not Ca₂O₂.",
      "Keep a polyatomic ion intact and put it in parentheses when there is more than one: Ca(NO₃)₂, not CaN₂O₆."
    ]
  },

  "Naming & formulas": {
    sum: "Ionic compounds are named cation first, then anion, with a Roman numeral for metals that can have more than one charge. Molecular compounds use Greek prefixes to give the number of each atom.",
    rules: [
      "Ionic: metal name, then anion name (sodium chloride). A one-atom anion ends in -ide.",
      "A metal with more than one possible charge, such as Fe, Cu, Co or Sn, gets a Roman numeral for its charge: FeCl₃ is iron(III) chloride.",
      "Molecular (two nonmetals): prefixes mono-, di-, tri-, tetra-, penta-, hexa-. Skip mono- on the first element: CO₂ is carbon dioxide.",
      "Oxyanions: -ate has one more O than -ite, as in NO₃⁻ nitrate and NO₂⁻ nitrite.",
      "Hydrates: name the salt, then a prefix plus hydrate for the waters. BaCl₂·2H₂O is barium chloride dihydrate."
    ],
    ex: {
      q: "Name Co(NO₃)₂, and write the formula of dinitrogen trioxide.",
      steps: [
        "Co(NO₃)₂ has a metal and a polyatomic ion, so it is ionic and gets no prefixes.",
        "Two NO₃⁻ ions add up to −2, so cobalt must be Co²⁺. Cobalt can have more than one charge, so add (II): cobalt(II) nitrate.",
        "Dinitrogen trioxide has only nonmetals, so it is molecular and the prefixes give the atom counts directly.",
        "Di- means 2 N and tri- means 3 O, so the formula is N₂O₃."
      ],
      a: "Co(NO₃)₂ is cobalt(II) nitrate; dinitrogen trioxide is N₂O₃."
    },
    traps: [
      "No prefixes for ionic compounds: MgCl₂ is magnesium chloride, not magnesium dichloride.",
      "The Roman numeral is the metal's charge, not the number of metal atoms: Fe₂O₃ is iron(III) oxide.",
      "Molecular compounds need their prefixes: CO and CO₂ are different, carbon monoxide and carbon dioxide."
    ]
  },

  // ---------- Chapter 3 ----------
  "Moles & molar mass": {
    sum: "A mole is 6.022 × 10²³ particles, and molar mass (g/mol) converts grams to moles. Nearly every calculation in chemistry passes through moles.",
    rules: [
      "Molar mass = sum of the atomic masses in the formula, in g/mol. For H₂O: 2(1.008) + 16.00 = 18.02 g/mol.",
      "moles = grams ÷ molar mass, and grams = moles × molar mass.",
      "particles = moles × 6.022 × 10²³, and moles = particles ÷ 6.022 × 10²³.",
      "Atoms of one element = molecules × that element's subscript in the formula.",
      "Path: grams ↔ moles ↔ particles. Always go through moles."
    ],
    ex: {
      q: "How many molecules are in 5.00 g of ethanol, C₂H₆O?",
      steps: [
        "Molar mass: 2(12.01) + 6(1.008) + 16.00 = 46.07 g/mol.",
        "Moles: 5.00 g ÷ 46.07 g/mol = 0.10853 mol (keep the extra digit for now).",
        "Molecules: 0.10853 mol × 6.022 × 10²³ molecules/mol = 6.536 × 10²² molecules.",
        "5.00 g has 3 sig figs, so round to 3."
      ],
      a: "6.54 × 10²² molecules"
    },
    traps: [
      "Molecules are not atoms: each C₂H₆O molecule has 9 atoms, so multiply by 9 only when atoms are asked for.",
      "Apply subscripts outside parentheses to everything inside: Ca(OH)₂ has 2 O and 2 H.",
      "Multiply moles by Avogadro's number to get particles. Dividing instead gives a tiny, impossible count."
    ]
  },

  "Percent composition": {
    sum: "Percent composition gives the mass percent of each element in a compound. It is used to check formulas and to find how much of an element a sample holds.",
    rules: [
      "Mass % of an element = (subscript × atomic mass) ÷ molar mass of the compound × 100.",
      "The percents of all the elements in a compound add to 100%.",
      "Mass of an element in a sample = sample mass × (mass % ÷ 100).",
      "Percent composition is the same for any amount of a pure compound."
    ],
    ex: {
      q: "What is the mass percent of nitrogen in ammonium sulfate, (NH₄)₂SO₄?",
      steps: [
        "Count atoms: 2 N, 8 H, 1 S and 4 O.",
        "Molar mass: 2(14.01) + 8(1.008) + 32.07 + 4(16.00) = 132.15 g/mol.",
        "Mass of N in one mole: 2 × 14.01 = 28.02 g.",
        "% N = 28.02 ÷ 132.15 × 100 = 21.20%."
      ],
      a: "21.20% N"
    },
    traps: [
      "The subscript outside the parentheses multiplies everything inside: (NH₄)₂ has 2 N and 8 H, not 1 N and 4 H.",
      "Use the element's total mass in the formula, not the mass of a single atom, when there is more than one.",
      "Divide by the whole compound's molar mass, not by the mass of the other elements."
    ]
  },

  "Empirical & molecular formulas": {
    sum: "An empirical formula is the simplest whole-number ratio of atoms; the molecular formula is the actual count. Mass percents give the empirical formula, and the molar mass scales it up.",
    rules: [
      "Assume a 100 g sample, so each mass percent becomes grams.",
      "Convert grams of each element to moles with its atomic mass.",
      "Divide every mole value by the smallest one to get the ratio.",
      "If a ratio ends near .5, .33 or .25, multiply all of them by 2, 3 or 4 to get whole numbers.",
      "n = molar mass ÷ empirical formula mass; multiply every subscript by n."
    ],
    ex: {
      q: "A hydrocarbon is 85.63% C and 14.37% H by mass, and its molar mass is 56.11 g/mol. Find its empirical and molecular formulas.",
      steps: [
        "In 100 g there are 85.63 g C and 14.37 g H.",
        "Moles: C = 85.63 ÷ 12.01 = 7.130 mol; H = 14.37 ÷ 1.008 = 14.26 mol.",
        "Divide by the smaller value: C = 7.130 ÷ 7.130 = 1; H = 14.26 ÷ 7.130 = 2.000. Empirical formula: CH₂.",
        "Empirical formula mass = 12.01 + 2(1.008) = 14.03 g/mol.",
        "n = 56.11 ÷ 14.03 = 4.00, so multiply each subscript by 4."
      ],
      a: "Empirical formula CH₂; molecular formula C₄H₈"
    },
    traps: [
      "Do not compare mass percents directly; convert them to moles first.",
      "Do not round 1.5 to 2 or 1.33 to 1; multiply everything to clear the fraction.",
      "The molecular formula is a whole-number multiple of the empirical one, so n must come out a whole number."
    ]
  },

  "Molarity & dilution": {
    sum: "Molarity (M) is moles of solute per liter of solution. Diluting adds solvent, so the moles of solute stay the same while the volume grows and the concentration drops.",
    rules: [
      "M = mol solute ÷ L solution.",
      "mol = M × L. Convert mL to L before using a molarity.",
      "Dilution: M₁V₁ = M₂V₂. Both volumes can be in mL as long as they use the same unit.",
      "Ion concentrations follow the formula: 0.10 M Na₂SO₄ is 0.20 M Na⁺ and 0.10 M SO₄²⁻.",
      "To make a solution, dissolve the solute and then add water up to the final volume, not a set volume of water."
    ],
    ex: {
      q: "How many mL of 18.0 M H₂SO₄ are needed to make 500.0 mL of 0.750 M H₂SO₄?",
      steps: [
        "Use M₁V₁ = M₂V₂ with M₁ = 18.0 M, M₂ = 0.750 M and V₂ = 500.0 mL.",
        "Solve for V₁: V₁ = M₂V₂ ÷ M₁ = (0.750 M × 500.0 mL) ÷ 18.0 M.",
        "V₁ = 375 ÷ 18.0 = 20.83 mL.",
        "The fewest sig figs is 3, so V₁ = 20.8 mL. Add that acid to some water, then add water up to 500.0 mL."
      ],
      a: "20.8 mL"
    },
    traps: [
      "Putting mL straight into M = mol ÷ L gives an answer 1000 times off; convert to liters.",
      "Molarity divides by the volume of the whole solution, not the volume of water added.",
      "Keep the concentrated values together and the dilute values together; the stock volume must be smaller than the final volume."
    ]
  },

  "Other concentration units": {
    sum: "Besides molarity, concentration can be given as mass percent, volume percent, ppm or ppb. Each compares the solute to the whole solution, and ppm and ppb suit very dilute samples.",
    rules: [
      "Mass percent = (g solute ÷ g solution) × 100.",
      "Volume percent = (mL solute ÷ mL solution) × 100.",
      "ppm = (g solute ÷ g solution) × 10⁶; ppb = (g solute ÷ g solution) × 10⁹.",
      "Mass of solution = mass of solute + mass of solvent.",
      "For dilute water solutions, 1 ppm is about 1 mg per liter, since 1 L of water is about 1000 g."
    ],
    ex: {
      q: "A 2.50 kg soil sample contains 0.0180 g of mercury. What is the mercury concentration in ppm and in ppb?",
      steps: [
        "Put both masses in grams: 2.50 kg = 2.50 × 10³ g.",
        "Mass fraction = 0.0180 g ÷ 2.50 × 10³ g = 7.20 × 10⁻⁶.",
        "ppm = 7.20 × 10⁻⁶ × 10⁶ = 7.20 ppm.",
        "ppb = 7.20 × 10⁻⁶ × 10⁹ = 7.20 × 10³ ppb."
      ],
      a: "7.20 ppm, which is 7.20 × 10³ ppb"
    },
    traps: [
      "Divide by the whole solution, not just the solvent: 10.0 g salt in 90.0 g water is 10.0%, not 11.1%.",
      "Convert both masses to the same unit before dividing.",
      "ppm uses 10⁶ and ppb uses 10⁹, so a sample's ppb value is 1000 times its ppm value."
    ]
  },

  // ---------- Chapter 4 ----------
  "Balancing equations": {
    sum: "A balanced equation has the same number of each kind of atom on both sides, as conservation of mass requires. Its coefficients give the mole ratios used in stoichiometry.",
    rules: [
      "Change only coefficients, never subscripts. Changing a subscript makes a different substance.",
      "Balance elements found in one reactant and one product first; leave H, O and free elements such as O₂ for last.",
      "If a polyatomic ion appears unchanged on both sides, balance it as one unit.",
      "Use the smallest whole-number coefficients. If you needed a fraction, multiply every coefficient to clear it.",
      "Finish by counting every element on both sides."
    ],
    ex: {
      q: "Balance the combustion of butane: C₄H₁₀ + O₂ → CO₂ + H₂O",
      steps: [
        "Carbon: 4 C on the left, so put 4 in front of CO₂.",
        "Hydrogen: 10 H on the left, so put 5 in front of H₂O.",
        "Oxygen on the right: 4(2) + 5(1) = 13 O, so O₂ needs a coefficient of 13/2.",
        "Clear the fraction by doubling every coefficient: 2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O.",
        "Check: 8 C, 20 H and 26 O on each side."
      ],
      a: "2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O"
    },
    traps: [
      "Never balance by changing H₂O to H₂O₂; that is a different compound.",
      "When you double to clear a fraction, double every coefficient, not only the one with the fraction.",
      "A coefficient multiplies every atom in the formula: 3Ca(NO₃)₂ has 3 Ca, 6 N and 18 O."
    ]
  },

  "Reaction types": {
    sum: "Most reactions fit a few patterns: combination, decomposition, single replacement, double replacement and combustion. Recognizing the pattern helps predict the products.",
    rules: [
      "Combination (synthesis): A + B → AB, such as 2Na + Cl₂ → 2NaCl.",
      "Decomposition: AB → A + B. One reactant breaks into simpler substances.",
      "Single replacement: A + BC → AC + B. A free element takes another element's place in a compound.",
      "Double replacement: AB + CD → AD + CB. Ions swap partners, often forming a precipitate, water or a gas.",
      "Combustion: a fuel reacts with O₂. A hydrocarbon burns to CO₂ and H₂O."
    ],
    ex: {
      q: "(a) 2H₂O₂ → 2H₂O + O₂\n(b) Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag\n(c) CaO + CO₂ → CaCO₃\n(d) C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O\nClassify each reaction:",
      steps: [
        "In (a) one reactant splits into two products: decomposition.",
        "In (b) elemental Zn takes the place of Ag in the compound: single replacement.",
        "In (c) two reactants join into one product: combination.",
        "In (d) a fuel burns in O₂ to give CO₂ and H₂O: combustion."
      ],
      a: "(a) decomposition, (b) single replacement, (c) combination, (d) combustion"
    },
    traps: [
      "A reaction can fit two labels: 2Mg + O₂ → 2MgO is both combination and combustion.",
      "Single replacement has a free element as a reactant; in double replacement both reactants are compounds.",
      "Acid–base neutralization is a kind of double replacement that forms water and a salt."
    ]
  },

  "Solubility & precipitation": {
    sum: "Solubility rules predict whether an ionic compound dissolves in water. When two solutions mix, an insoluble pairing of ions forms a solid precipitate, shown by a net ionic equation.",
    rules: [
      "Always soluble: compounds of group 1 ions and NH₄⁺, and all nitrates (NO₃⁻).",
      "Chlorides, bromides and iodides are soluble except with Ag⁺, Pb²⁺ and Hg₂²⁺.",
      "Sulfates are soluble except with Ba²⁺, Pb²⁺, Sr²⁺, Hg₂²⁺ and Ca²⁺ (slightly).",
      "Carbonates, phosphates and hydroxides are insoluble except with group 1 ions and NH₄⁺ (Ca, Sr and Ba hydroxides are slightly soluble).",
      "Net ionic equation: split soluble ionic compounds into ions, cancel the spectator ions, and keep the solid whole."
    ],
    ex: {
      q: "Aqueous CaCl₂ and Na₃PO₄ are mixed. Write the net ionic equation.",
      steps: [
        "Swap partners: the possible products are NaCl and Ca₃(PO₄)₂.",
        "NaCl has a group 1 ion, so it stays dissolved. Phosphates are insoluble unless paired with group 1 or NH₄⁺, so Ca₃(PO₄)₂ precipitates.",
        "Balanced equation: 3CaCl₂(aq) + 2Na₃PO₄(aq) → Ca₃(PO₄)₂(s) + 6NaCl(aq).",
        "Na⁺ and Cl⁻ are ions on both sides, so they are spectators and cancel."
      ],
      a: "3Ca²⁺(aq) + 2PO₄³⁻(aq) → Ca₃(PO₄)₂(s)"
    },
    traps: [
      "Never split the precipitate into ions; it stays written as the solid.",
      "Keep the charges balanced: three Ca²⁺ (+6) pair with two PO₄³⁻ (−6).",
      "Polyatomic ions stay together in solution: Na₃PO₄ gives 3Na⁺ and PO₄³⁻, not separate P and O."
    ]
  },

  "Acids & bases": {
    sum: "Acids donate H⁺ and bases accept it, often by supplying OH⁻. Strong acids and bases ionize completely and weak ones only partly, which changes how they are written in ionic equations.",
    rules: [
      "The strong acids: HCl, HBr, HI, HNO₃, H₂SO₄ and HClO₄. Any other acid, such as HF or CH₃COOH, is weak.",
      "Strong bases: group 1 hydroxides plus Ca(OH)₂, Sr(OH)₂ and Ba(OH)₂.",
      "Neutralization: acid + base → salt + water.",
      "In ionic equations, write strong acids and strong bases as ions, but write a weak acid as a whole molecule.",
      "Strong acid + strong base has the net ionic equation H⁺(aq) + OH⁻(aq) → H₂O(l)."
    ],
    ex: {
      q: "Write the net ionic equation for HNO₂(aq) + KOH(aq) → KNO₂(aq) + H₂O(l).",
      steps: [
        "HNO₂ is not on the strong acid list, so it is weak and stays written as HNO₂(aq).",
        "KOH is a strong base and KNO₂ is a soluble salt, so both split into ions.",
        "Complete ionic: HNO₂(aq) + K⁺(aq) + OH⁻(aq) → K⁺(aq) + NO₂⁻(aq) + H₂O(l).",
        "K⁺ appears on both sides, so cancel it as a spectator."
      ],
      a: "HNO₂(aq) + OH⁻(aq) → NO₂⁻(aq) + H₂O(l)"
    },
    traps: [
      "Do not split a weak acid into H⁺ and its anion; HF, HNO₂ and CH₃COOH stay as molecules.",
      "Weak is not the same as dilute: a weak acid ionizes only partly at any concentration.",
      "H₂SO₄ gives 2 H⁺ and Ba(OH)₂ gives 2 OH⁻ per formula, which changes the mole ratios."
    ]
  },

  "Oxidation numbers & redox": {
    sum: "Oxidation numbers track where electrons go in a reaction. In a redox reaction one species is oxidized (loses electrons) while another is reduced (gains electrons).",
    rules: [
      "A free element is 0. A monatomic ion equals its charge. All oxidation numbers add up to the overall charge.",
      "In compounds F is −1; O is usually −2 (−1 in peroxides); H is +1 with nonmetals; group 1 is +1 and group 2 is +2.",
      "Oxidation is loss of electrons (the number goes up); reduction is gain (the number goes down). OIL RIG.",
      "The oxidizing agent is the reactant that gets reduced; the reducing agent is the reactant that gets oxidized.",
      "Electrons lost must equal electrons gained."
    ],
    ex: {
      q: "In 2Al(s) + 3CuCl₂(aq) → 2AlCl₃(aq) + 3Cu(s), identify what is oxidized, what is reduced, and the oxidizing and reducing agents.",
      steps: [
        "Free elements Al(s) and Cu(s) are 0. Cl is −1, so Cu in CuCl₂ is +2 and Al in AlCl₃ is +3.",
        "Al goes from 0 to +3, losing electrons, so Al is oxidized.",
        "Cu goes from +2 to 0, gaining electrons, so Cu²⁺ is reduced. Cl stays −1 and is a spectator.",
        "The reactant that is reduced, CuCl₂, is the oxidizing agent; Al is the reducing agent.",
        "Check: 2 Al lose 6 e⁻ in total and 3 Cu²⁺ gain 6 e⁻."
      ],
      a: "Al is oxidized and is the reducing agent; Cu²⁺ (in CuCl₂) is reduced and CuCl₂ is the oxidizing agent."
    },
    traps: [
      "The oxidizing agent is itself reduced, not oxidized; agents are named for what they do to the other reactant.",
      "Oxidation numbers are per atom: in Cr₂O₇²⁻ each Cr is +6, not +12.",
      "O is −1 in peroxides such as H₂O₂, not −2."
    ]
  },

  "Stoichiometry": {
    sum: "Stoichiometry uses the mole ratio from a balanced equation to relate amounts of reactants and products. The path is grams → moles → mole ratio → moles → grams.",
    rules: [
      "Start from a balanced equation. Coefficients are mole ratios, not mass ratios.",
      "Convert the given mass to moles with its molar mass.",
      "Multiply by (moles wanted ÷ moles given) from the coefficients.",
      "Convert moles of the wanted substance to grams with its own molar mass.",
      "For solutions use mol = M × L in place of the grams step."
    ],
    ex: {
      q: "2Al + Fe₂O₃ → Al₂O₃ + 2Fe. How many grams of Fe form from 15.0 g of Al?",
      steps: [
        "Moles of Al: 15.0 g ÷ 26.98 g/mol = 0.5560 mol Al.",
        "Mole ratio, 2 Fe per 2 Al: 0.5560 mol Al × (2 mol Fe ÷ 2 mol Al) = 0.5560 mol Fe.",
        "Grams of Fe: 0.5560 mol × 55.85 g/mol = 31.05 g.",
        "Round to 3 sig figs to match 15.0 g."
      ],
      a: "31.1 g Fe"
    },
    traps: [
      "Never apply the mole ratio to grams; convert to moles first.",
      "Use the coefficients from the balanced equation, not the subscripts in the formulas.",
      "Use each substance's own molar mass at each end of the path."
    ]
  },

  "Limiting reactant & yield": {
    sum: "The limiting reactant runs out first and sets the most product that can form, the theoretical yield. Percent yield compares the amount actually collected to that maximum.",
    rules: [
      "Convert every reactant to moles, then find how much product each could make, or compare to the needed ratio.",
      "The reactant that would make less product is limiting; the other is in excess.",
      "The theoretical yield comes from the limiting reactant only.",
      "Percent yield = (actual yield ÷ theoretical yield) × 100.",
      "Excess left over = starting amount of the excess reactant − the amount the limiting reactant uses up."
    ],
    ex: {
      q: "4Al + 3O₂ → 2Al₂O₃. 10.0 g Al reacts with 10.0 g O₂, and 16.5 g of Al₂O₃ is collected. Find the limiting reactant, theoretical yield and percent yield.",
      steps: [
        "Moles: Al = 10.0 ÷ 26.98 = 0.3706 mol; O₂ = 10.0 ÷ 32.00 = 0.3125 mol.",
        "O₂ needed for all the Al: 0.3706 × (3 ÷ 4) = 0.278 mol. There is 0.3125 mol, more than enough, so Al is limiting.",
        "Al₂O₃ from the Al: 0.3706 mol × (2 ÷ 4) = 0.1853 mol.",
        "Theoretical yield: 0.1853 mol × 101.96 g/mol = 18.89 g, or 18.9 g.",
        "Percent yield = 16.5 g ÷ 18.89 g × 100 = 87.3%."
      ],
      a: "Al is limiting; theoretical yield 18.9 g Al₂O₃; percent yield 87.3%"
    },
    traps: [
      "The reactant with fewer grams is not always limiting; compare moles, adjusted by the coefficients.",
      "Never calculate the theoretical yield from the excess reactant.",
      "A percent yield above 100% signals an error, such as a wet or impure product."
    ]
  },

  "Titration": {
    sum: "In a titration, a solution of known concentration (the titrant) is added to an unknown (the analyte) until the equivalence point. The titrant's moles, with the mole ratio, give the unknown amount.",
    rules: [
      "mol titrant = M × V, with V in liters.",
      "Use the balanced equation's mole ratio to convert to moles of analyte.",
      "M of analyte = mol analyte ÷ L of analyte.",
      "Equivalence point: reactants mixed in exact stoichiometric amounts. The endpoint is where the indicator changes color, ideally right at equivalence.",
      "A primary standard such as KHP is weighed out to find a titrant's exact molarity."
    ],
    ex: {
      q: "A 10.00 mL vinegar sample needs 32.62 mL of 0.2500 M NaOH to reach the endpoint.\nCH₃COOH + NaOH → NaCH₃COO + H₂O\nWhat is the molarity of the acetic acid?",
      steps: [
        "mol NaOH = 0.2500 mol/L × 0.03262 L = 0.008155 mol.",
        "The ratio is 1:1, so mol CH₃COOH = 0.008155 mol.",
        "M = 0.008155 mol ÷ 0.01000 L = 0.8155 M.",
        "Every value has 4 sig figs, so the answer keeps 4."
      ],
      a: "0.8155 M"
    },
    traps: [
      "Convert mL to L before multiplying by molarity.",
      "Do not assume 1:1. H₂SO₄ needs 2 mol NaOH per mole of acid.",
      "Divide by the analyte's volume, not the titrant's or the combined volume."
    ]
  },

  // ---------- Chapter 5 ----------
  "Energy basics": {
    sum: "Energy is the capacity to do work or transfer heat. Thermochemistry tracks energy flowing between a system and its surroundings, mostly as heat.",
    rules: [
      "Kinetic energy is energy of motion (KE = ½mv²). Potential energy is stored by position, including in chemical bonds.",
      "The system is the part being studied; the surroundings are everything else. Energy is conserved between them.",
      "Endothermic: heat flows into the system (q positive) and the surroundings cool. Exothermic: heat flows out (q negative) and the surroundings warm.",
      "Heat is energy that flows because of a temperature difference; temperature measures the average kinetic energy of the particles.",
      "Units: 1 cal = 4.184 J, 1 kJ = 1000 J, and 1 food Calorie (Cal) = 1 kcal = 1000 cal."
    ],
    ex: {
      q: "A snack bar contains 245 food Calories. How many kilojoules is that, and what is the sign of q for the food as your body uses it?",
      steps: [
        "1 food Calorie = 1 kcal, so 245 Cal = 245 kcal.",
        "Convert: 245 kcal × 4.184 kJ/kcal = 1025 kJ.",
        "Round to 3 sig figs: 1.03 × 10³ kJ.",
        "The food (the system) gives this energy to your body, so the process is exothermic and q for the food is negative."
      ],
      a: "1.03 × 10³ kJ; exothermic, so q = −1.03 × 10³ kJ for the food"
    },
    traps: [
      "Temperature is not heat: a bathtub of warm water holds more heat than a cup of hot water.",
      "A cold pack feels cold because it absorbs heat from your hand (endothermic); it does not release cold.",
      "Food Calories (capital C) are kilocalories, 1000 times larger than calories."
    ]
  },

  "Calorimetry": {
    sum: "Calorimetry measures heat flow from temperature changes. Heat lost by one part equals heat gained by another, and q = mcΔT links mass, specific heat and temperature change.",
    rules: [
      "q = m × c × ΔT, where ΔT = T(final) − T(initial).",
      "Water's specific heat is 4.184 J/(g·°C); metals have much smaller values.",
      "Heat lost = heat gained: q(hot) + q(cold) = 0, so q(hot) = −q(cold).",
      "Coffee-cup calorimeter (constant pressure): q(rxn) = −q(solution). Bomb calorimeter (constant volume): q = C(cal) × ΔT.",
      "Divide q(rxn) by the moles that reacted to get ΔH per mole."
    ],
    ex: {
      q: "A 42.0 g piece of iron (c = 0.449 J/(g·°C)) at 98.0 °C is dropped into 150.0 g of water at 22.0 °C. What is the final temperature?",
      steps: [
        "Heat lost by iron = heat gained by water: 42.0 × 0.449 × (98.0 − T) = 150.0 × 4.184 × (T − 22.0).",
        "Multiply the constants: 18.86 × (98.0 − T) = 627.6 × (T − 22.0).",
        "Expand: 1848 − 18.86T = 627.6T − 13,807.",
        "Collect terms: 1848 + 13,807 = 627.6T + 18.86T, so 15,655 = 646.5T.",
        "T = 15,655 ÷ 646.5 = 24.2 °C."
      ],
      a: "24.2 °C"
    },
    traps: [
      "Keep the signs: the hot object's q is negative and the cold object's q is positive.",
      "Use the mass of the water or solution being heated, not the mass of the dissolved solid alone.",
      "The final temperature must fall between the two starting temperatures; if not, recheck the algebra."
    ]
  },

  "Enthalpy": {
    sum: "The enthalpy change, ΔH, is the heat absorbed or released at constant pressure. A thermochemical equation's ΔH scales with the amounts that actually react.",
    rules: [
      "ΔH negative: exothermic, heat released. ΔH positive: endothermic, heat absorbed.",
      "ΔH goes with the moles shown by the coefficients; multiply the equation and ΔH multiplies too.",
      "Reversing a reaction changes the sign of ΔH.",
      "Heat for a given amount = moles reacted × (ΔH ÷ that substance's coefficient).",
      "ΔH is a state function: it depends only on the starting and ending states, not the path.",
      "Physical states matter: forming H₂O(l) and H₂O(g) give different ΔH values."
    ],
    ex: {
      q: "2C₄H₁₀(g) + 13O₂(g) → 8CO₂(g) + 10H₂O(l), ΔH = −5754 kJ. How much heat is released when 10.0 g of butane (C₄H₁₀) burns?",
      steps: [
        "Molar mass of C₄H₁₀: 4(12.01) + 10(1.008) = 58.12 g/mol.",
        "Moles burned: 10.0 g ÷ 58.12 g/mol = 0.1721 mol.",
        "ΔH is for 2 mol of C₄H₁₀: 0.1721 mol × (−5754 kJ ÷ 2 mol) = −495 kJ.",
        "The negative sign means heat is released; 10.0 g limits the answer to 3 sig figs."
      ],
      a: "495 kJ released (ΔH = −495 kJ)"
    },
    traps: [
      "Divide by the coefficient: here ΔH is for 2 mol of butane, not 1 mol.",
      "Heat released means a negative ΔH, even when the question asks for the amount of heat as a positive number.",
      "Convert grams to moles before scaling ΔH."
    ]
  },

  "Hess's law & ΔHf": {
    sum: "Hess's law says the ΔH of an overall reaction equals the sum of ΔH for steps that add up to it. Standard enthalpies of formation, ΔH°f, give ΔH° for any reaction directly.",
    rules: [
      "Reverse a step: change the sign of its ΔH. Multiply a step: multiply its ΔH by the same factor.",
      "Add the steps so unwanted species cancel, and add their ΔH values.",
      "ΔH°rxn = Σ n ΔH°f(products) − Σ n ΔH°f(reactants).",
      "ΔH°f of an element in its standard state, such as O₂(g), C(graphite), Br₂(l) or Na(s), is 0.",
      "A formation reaction makes 1 mol of one compound from its elements in their standard states: H₂(g) + ½O₂(g) → H₂O(l)."
    ],
    ex: {
      q: "ΔH°f (kJ/mol): C₂H₅OH(l) −277.7, CO₂(g) −393.5, H₂O(l) −285.8\nFind ΔH° for C₂H₅OH(l) + 3O₂(g) → 2CO₂(g) + 3H₂O(l).",
      steps: [
        "Products: 2(−393.5) + 3(−285.8) = −787.0 + (−857.4) = −1644.4 kJ.",
        "Reactants: 1(−277.7) + 3(0) = −277.7 kJ, since O₂(g) is an element in its standard state.",
        "ΔH° = products − reactants = −1644.4 − (−277.7) = −1366.7 kJ."
      ],
      a: "ΔH° = −1366.7 kJ"
    },
    traps: [
      "It is products minus reactants, not the reverse.",
      "Multiply each ΔH°f by its coefficient before adding.",
      "Subtracting a negative adds: −1644.4 − (−277.7) is −1366.7, not −1922.1."
    ]
  },

  // ---------- Chapter 6 ----------
  "Light & photons": {
    sum: "Light is an electromagnetic wave that also travels as packets of energy called photons. Wavelength, frequency and photon energy are linked by c = λν and E = hν.",
    rules: [
      "c = λν, with c = 2.998 × 10⁸ m/s. Wavelength must be in meters.",
      "E = hν = hc ÷ λ, with h = 6.626 × 10⁻³⁴ J·s, gives the energy of one photon.",
      "Energy per mole of photons = E × 6.022 × 10²³.",
      "Shorter wavelength means higher frequency and energy. Increasing energy: radio, microwave, infrared, visible, UV, X-ray, gamma.",
      "Photoelectric effect: electrons leave a metal only if each photon has enough energy; brighter light below the threshold frequency ejects none.",
      "1 nm = 10⁻⁹ m. Visible light runs from about 400 nm (violet) to 700 nm (red)."
    ],
    ex: {
      q: "A green laser emits light at 532 nm. Find its frequency, the energy of one photon, and the energy per mole of photons.",
      steps: [
        "Convert: 532 nm = 532 × 10⁻⁹ m = 5.32 × 10⁻⁷ m.",
        "ν = c ÷ λ = 2.998 × 10⁸ m/s ÷ 5.32 × 10⁻⁷ m = 5.635 × 10¹⁴ s⁻¹.",
        "E = hν = 6.626 × 10⁻³⁴ J·s × 5.635 × 10¹⁴ s⁻¹ = 3.734 × 10⁻¹⁹ J per photon.",
        "Per mole: 3.734 × 10⁻¹⁹ J × 6.022 × 10²³ /mol = 2.249 × 10⁵ J/mol = 224.9 kJ/mol.",
        "532 nm has 3 sig figs, so round each result to 3."
      ],
      a: "5.64 × 10¹⁴ Hz; 3.73 × 10⁻¹⁹ J per photon; 225 kJ/mol"
    },
    traps: [
      "Leaving λ in nm makes the answer off by 10⁹; convert to meters first.",
      "Energy goes down as wavelength goes up: a red photon carries less energy than a blue one.",
      "E = hν is for one photon; multiply by Avogadro's number for a mole of photons."
    ]
  },

  "Bohr model": {
    sum: "In the Bohr model, hydrogen's electron can occupy only levels with fixed energies. Moving between levels absorbs or emits a photon whose energy equals the gap between the levels.",
    rules: [
      "Eₙ = −2.179 × 10⁻¹⁸ J ÷ n². Energies are negative because the electron is bound; at n = ∞ the energy is 0.",
      "Photon energy for a jump = 2.179 × 10⁻¹⁸ J × (1/n(lower)² − 1/n(higher)²).",
      "Emission: the electron drops to a lower n and gives off a photon. Absorption: it takes in a photon and rises to a higher n.",
      "Wavelength of the photon: λ = hc ÷ ΔE.",
      "Drops that end at n = 2 give visible lines; drops to n = 1 give ultraviolet light.",
      "A bigger energy gap means a shorter wavelength."
    ],
    ex: {
      q: "Find the wavelength, in nm, of the photon emitted when a hydrogen electron falls from n = 6 to n = 2.",
      steps: [
        "ΔE = 2.179 × 10⁻¹⁸ J × (1/2² − 1/6²) = 2.179 × 10⁻¹⁸ J × (0.25000 − 0.02778) = 2.179 × 10⁻¹⁸ J × 0.22222.",
        "ΔE = 4.8422 × 10⁻¹⁹ J (keep the extra digit until the end).",
        "λ = hc ÷ ΔE = (6.626 × 10⁻³⁴ J·s × 2.998 × 10⁸ m/s) ÷ 4.8422 × 10⁻¹⁹ J = 4.1024 × 10⁻⁷ m.",
        "Convert to nm: 4.1024 × 10⁻⁷ m × 10⁹ nm/m = 410.2 nm, a violet line in the visible range."
      ],
      a: "410.2 nm"
    },
    traps: [
      "For a transition, use the difference between the two levels, not 1/n² of just one of them.",
      "Emission and absorption between the same two levels involve the same photon energy; only the direction differs.",
      "A higher level has a less negative energy, so it is higher in energy even though both numbers are negative."
    ]
  },

  "Quantum numbers & orbitals": {
    sum: "Four quantum numbers describe each electron in an atom: shell, subshell shape, orbital orientation and spin. Their allowed values explain how many orbitals and electrons each level holds.",
    rules: [
      "n = 1, 2, 3, and so on: the shell, which sets size and energy.",
      "l = 0 to n − 1: the subshell shape. l = 0 is s, 1 is p, 2 is d, 3 is f.",
      "mₗ = −l to +l in whole steps: the orientation. A subshell has 2l + 1 orbitals.",
      "mₛ = +½ or −½. Each orbital holds at most 2 electrons with opposite spins (Pauli exclusion principle).",
      "Shell n has n² orbitals and holds up to 2n² electrons.",
      "s orbitals are spheres; p orbitals are dumbbells with one nodal plane through the nucleus."
    ],
    ex: {
      q: "(a) 4, 2, −2, +½\n(b) 3, 3, 1, −½\n(c) 2, 1, 0, +½\nWhich set of quantum numbers (n, l, mₗ, mₛ) is not allowed, and why?",
      steps: [
        "In (a), n = 4 allows l = 0 to 3, so l = 2 is fine; mₗ = −2 is within −2 to +2. Allowed: a 4d electron.",
        "In (b), n = 3 allows only l = 0, 1 or 2. l = 3 is too large, so (b) is not allowed.",
        "In (c), l = 1 is a 2p subshell, mₗ = 0 is within −1 to +1, and mₛ = +½ is valid. Allowed."
      ],
      a: "(b), because l can be at most n − 1"
    },
    traps: [
      "l stops at n − 1, so there is no 1p, 2d or 3f subshell.",
      "mₛ is only +½ or −½; it is never 0 or 1.",
      "Do not mix orbitals and electrons: n = 3 has 9 orbitals but holds 18 electrons."
    ]
  },

  "Electron configurations": {
    sum: "An electron configuration lists how an atom's electrons fill subshells in order of energy. It predicts valence electrons, ion charges and whether an atom is magnetic.",
    rules: [
      "Fill order: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p. Capacities: s 2, p 6, d 10, f 14.",
      "Noble-gas shorthand: put the previous noble gas in brackets, then the rest, such as Fe = [Ar] 4s² 3d⁶.",
      "Hund's rule: equal-energy orbitals each get one electron, spins parallel, before any electrons pair up.",
      "Exceptions: Cr is [Ar] 4s¹ 3d⁵ and Cu is [Ar] 4s¹ 3d¹⁰.",
      "Cations lose electrons from the highest n first, so transition metals lose 4s electrons before 3d.",
      "Any unpaired electrons make an atom paramagnetic; all paired makes it diamagnetic."
    ],
    ex: {
      q: "Write the electron configuration of Ni²⁺ and give its number of unpaired electrons.",
      steps: [
        "Ni has Z = 28, so the neutral atom is [Ar] 4s² 3d⁸.",
        "To make Ni²⁺, remove 2 electrons from the highest n, which is 4s: [Ar] 3d⁸.",
        "Put 8 electrons into the five 3d orbitals by Hund's rule: one in each orbital (5), then pair up 3 of them.",
        "That leaves 2 orbitals holding a single electron."
      ],
      a: "Ni²⁺ is [Ar] 3d⁸, with 2 unpaired electrons (paramagnetic)"
    },
    traps: [
      "Remove 4s before 3d: Fe²⁺ is [Ar] 3d⁶, not [Ar] 4s² 3d⁴.",
      "Pairing electrons before every orbital in the subshell has one breaks Hund's rule.",
      "Anions add electrons to the next open spot: Cl⁻ is [Ne] 3s² 3p⁶, the same configuration as argon."
    ]
  },

  "Periodic trends": {
    sum: "Atomic size, ionization energy, electron affinity and metallic character change in predictable ways across the table. Most trends come from effective nuclear charge and the number of shells.",
    rules: [
      "Atomic radius grows down a group (more shells) and shrinks left to right across a period (higher effective nuclear charge).",
      "Ionization energy, the energy to remove an electron, falls down a group and rises across a period.",
      "Electron affinity generally becomes more negative left to right; the halogens have the most negative values.",
      "Metallic character increases going left and going down.",
      "Cations are smaller than their atoms and anions larger. In an isoelectronic series, more protons means a smaller ion.",
      "Successive ionization energies jump sharply once all the valence electrons are gone."
    ],
    ex: {
      q: "Rank Mg, Si, S and Ba in order of increasing first ionization energy.",
      steps: [
        "Mg, Si and S are all in period 3, where ionization energy rises left to right: Mg is lowest of the three, then Si, then S.",
        "Ba is in group 2 with Mg but four rows lower, so its outer electron is much farther from the nucleus and easier to remove.",
        "So Ba has a lower ionization energy than Mg and comes first."
      ],
      a: "Ba, Mg, Si, S (lowest to highest)"
    },
    traps: [
      "Radius and ionization energy run opposite ways: small atoms hold their electrons tightly.",
      "Know the dips: Al is below Mg (a lone 3p electron) and S is below P (its first paired 3p electron).",
      "For isoelectronic ions, count protons instead of using position: S²⁻ is larger than Cl⁻, which is larger than K⁺."
    ]
  },

  // ---------- Chapter 7 ----------
  "Ionic & covalent bonding": {
    sum: "Atoms bond by transferring electrons (ionic) or sharing them (covalent), and metals share a sea of electrons. The bond type controls properties such as melting point and conductivity.",
    rules: [
      "Ionic: a metal transfers electrons to a nonmetal, and the ions attract electrostatically (NaCl, MgO).",
      "Covalent: nonmetals share pairs of electrons (H₂O, CO₂, CH₄).",
      "Metallic: metal cations held together by a sea of mobile electrons, which is why metals conduct.",
      "A compound with a polyatomic ion has both: in NH₄Cl, N–H bonds are covalent and NH₄⁺ and Cl⁻ attract ionically.",
      "Ionic solids have high melting points and conduct when melted or dissolved; molecular substances usually melt lower and do not conduct."
    ],
    ex: {
      q: "(a) CaBr₂\n(b) PCl₃\n(c) KNO₃\n(d) solid copper\nClassify the bonding in each:",
      steps: [
        "(a) Ca is a metal and Br is a nonmetal, so CaBr₂ is ionic.",
        "(b) P and Cl are both nonmetals, so PCl₃ is covalent.",
        "(c) K⁺ and NO₃⁻ attract ionically, while N and O inside nitrate share electrons, so KNO₃ has both ionic and covalent bonds.",
        "(d) Copper is a pure metal, so it has metallic bonding."
      ],
      a: "(a) ionic, (b) covalent, (c) ionic and covalent, (d) metallic"
    },
    traps: [
      "Nonmetals only does not always mean covalent only: NH₄NO₃ is ionic because it is made of NH₄⁺ and NO₃⁻ ions.",
      "In an ionic bond electrons are transferred, not shared equally.",
      "Ionic compounds form a lattice, not separate molecules, so an ionic formula is just the ratio of ions."
    ]
  },

  "Electronegativity & bond polarity": {
    sum: "Electronegativity (EN) is an atom's pull on shared electrons. The EN difference between two bonded atoms decides whether the bond is nonpolar covalent, polar covalent or ionic.",
    rules: [
      "EN rises going right and going up the table. F is highest (4.0), then O (3.5), then N and Cl (3.0).",
      "ΔEN = larger EN − smaller EN.",
      "Course cutoffs: ΔEN below 0.4 is nonpolar covalent, 0.4 to 1.8 is polar covalent, above 1.8 is ionic. C–H (exactly 0.4) counts as nonpolar.",
      "In a polar bond the more electronegative atom is δ− and the other atom is δ+.",
      "A larger ΔEN means a more polar bond."
    ],
    ex: {
      q: "EN: H 2.1, C 2.5, S 2.5, Cl 3.0, O 3.5, Na 0.9\nClassify each bond and mark any partial charges: (a) O–H, (b) C–S, (c) Na–Cl.",
      steps: [
        "(a) O–H: ΔEN = 3.5 − 2.1 = 1.4, between 0.4 and 1.8, so polar covalent with O δ− and H δ+.",
        "(b) C–S: ΔEN = 2.5 − 2.5 = 0.0, so nonpolar covalent.",
        "(c) Na–Cl: ΔEN = 3.0 − 0.9 = 2.1, above 1.8, so ionic, as Na⁺ and Cl⁻."
      ],
      a: "(a) polar covalent, O δ− and H δ+; (b) nonpolar covalent; (c) ionic"
    },
    traps: [
      "The δ− goes on the more electronegative atom, not on the larger atom.",
      "Polar bonds do not make a molecule polar by themselves; the shape decides that.",
      "Do not judge from group numbers alone; subtract the EN values."
    ]
  },

  "Lewis structures": {
    sum: "A Lewis structure shows how a molecule's valence electrons are arranged as bonds and lone pairs. It is the starting point for formal charge, shape, polarity and hybridization.",
    rules: [
      "Count valence electrons: add each atom's group valence, add 1 per negative charge, subtract 1 per positive charge.",
      "Put the least electronegative atom in the center (never H) and connect the atoms with single bonds.",
      "Complete the outer atoms' octets with lone pairs, then put any leftover electrons on the central atom.",
      "If the central atom is short of an octet, move outer lone pairs in to make double or triple bonds.",
      "H holds only 2 electrons and makes one bond.",
      "Check that the electrons drawn equal the count from the first step."
    ],
    ex: {
      q: "Draw the Lewis structure of formaldehyde, CH₂O, with C as the central atom.",
      steps: [
        "Valence electrons: C 4 + 2 H × 1 + O 6 = 12.",
        "Single bonds from C to each H and to O use 6 electrons, leaving 6.",
        "Give O three lone pairs (6 electrons). All 12 are used, but C has only 6 electrons around it.",
        "Move one O lone pair into a C=O double bond. Now C has 8 electrons and O has 2 lone pairs plus the double bond."
      ],
      a: "C double-bonded to O and single-bonded to each H; O has two lone pairs and C has none."
    },
    traps: [
      "Include the charge when counting electrons: CO₃²⁻ has 24, not 22.",
      "H is never the central atom and never has lone pairs.",
      "Fill the outer atoms first; putting leftovers on the center too early can leave an outer atom short."
    ]
  },

  "Formal charge & resonance": {
    sum: "Formal charge compares an atom's electrons in a Lewis structure with its valence electrons, to help pick the best structure. Resonance applies when valid structures differ only in electron placement.",
    rules: [
      "Formal charge = valence electrons − (lone-pair electrons + number of bonds).",
      "The formal charges in a structure add up to the overall charge of the molecule or ion.",
      "Best structure: formal charges as close to zero as possible, with any negative charge on the more electronegative atom.",
      "Resonance structures keep every atom in place and move only electrons (lone pairs and π bonds).",
      "The real species is the resonance hybrid, so equivalent bonds are identical, with an averaged bond order."
    ],
    ex: {
      q: "Two structures for CO₂, each with full octets, are O=C=O and O≡C–O. Use formal charges to choose the better one.",
      steps: [
        "In O=C=O each O has 2 lone pairs (4 e⁻) and 2 bonds: 6 − (4 + 2) = 0. C has 4 bonds: 4 − (0 + 4) = 0.",
        "In O≡C–O the triple-bonded O has 1 lone pair and 3 bonds: 6 − (2 + 3) = +1.",
        "The single-bonded O has 3 lone pairs and 1 bond: 6 − (6 + 1) = −1. C still has 4 bonds, so 0.",
        "Both add up to 0, but O=C=O has every formal charge at zero, so it is preferred."
      ],
      a: "O=C=O, with every formal charge equal to 0"
    },
    traps: [
      "Count each bond once in the formula (a double bond counts 2), but count both electrons of each lone pair.",
      "Resonance does not mean the molecule flips between structures; it is one hybrid all the time.",
      "Moving atoms makes a different molecule, not a resonance structure."
    ]
  },

  "Octet exceptions": {
    sum: "Some molecules break the octet rule: species with an odd number of electrons, atoms with fewer than eight electrons, and central atoms from period 3 down with more than eight.",
    rules: [
      "Odd electron total: NO (11 e⁻) and NO₂ (17 e⁻) must have one unpaired electron.",
      "Incomplete octet: Be and B are stable with fewer than 8, as in BeCl₂ (4 e⁻ on Be) and BF₃ (6 e⁻ on B).",
      "Expanded octet (hypervalent): central atoms from period 3 down, such as P, S, Cl and Xe, can hold 10 or 12 electrons.",
      "Period 2 atoms (C, N, O, F) never have more than 8 electrons.",
      "Once the outer atoms have octets, leftover electrons go on the central atom, even past 8 for period 3 and below."
    ],
    ex: {
      q: "Draw the Lewis structure of ClF₃. How many electrons surround the Cl?",
      steps: [
        "Valence electrons: Cl 7 + 3 F × 7 = 28.",
        "Three Cl–F single bonds use 6 electrons, leaving 22.",
        "Each F gets 3 lone pairs: 3 × 6 = 18 electrons, leaving 4.",
        "The last 4 electrons go on Cl as 2 lone pairs, which is allowed because Cl is in period 3.",
        "Cl has 3 bonds (6 e⁻) + 2 lone pairs (4 e⁻) = 10 electrons."
      ],
      a: "10 electrons around Cl (3 bonds and 2 lone pairs), an expanded octet"
    },
    traps: [
      "Never give N, O or F more than 8 electrons; only period 3 and lower central atoms can expand.",
      "Do not force a double bond onto B in BF₃ just to reach an octet; B is fine with 6.",
      "An odd electron total is not an error; it means one electron is unpaired."
    ]
  },

  "VSEPR shapes": {
    sum: "VSEPR predicts shape: electron domains around the central atom spread as far apart as possible. The electron geometry counts every domain; the molecular shape names only where the atoms are.",
    rules: [
      "Count domains on the central atom: each bonded atom counts 1 (single, double or triple bond), and each lone pair counts 1.",
      "2 domains linear (180°), 3 trigonal planar (120°), 4 tetrahedral (109.5°), 5 trigonal bipyramidal (90° and 120°), 6 octahedral (90°).",
      "With lone pairs: 3 domains and 1 lone pair is bent; 4 and 1 is trigonal pyramidal; 4 and 2 is bent.",
      "5 domains: 1 lone pair seesaw, 2 T-shaped, 3 linear. 6 domains: 1 lone pair square pyramidal, 2 square planar.",
      "Lone pairs repel more than bonding pairs and squeeze the bond angles a little (H₂O is about 104.5°).",
      "With 5 domains, lone pairs take the equatorial (120°) positions."
    ],
    ex: {
      q: "Predict the electron geometry, molecular shape and bond angles of the ICl₄⁻ ion.",
      steps: [
        "Valence electrons: I 7 + 4 Cl × 7 + 1 for the negative charge = 36.",
        "Four I–Cl bonds use 8 and the Cl lone pairs use 24, leaving 4 electrons: two lone pairs on I.",
        "I has 4 bonded atoms + 2 lone pairs = 6 domains, so the electron geometry is octahedral.",
        "The two lone pairs sit opposite each other, so the four Cl atoms form a flat square around I: square planar.",
        "The lone pairs push equally from above and below, so the Cl–I–Cl angles stay at 90°."
      ],
      a: "Octahedral electron geometry; square planar shape; 90° bond angles"
    },
    traps: [
      "A double or triple bond counts as one domain, not two or three.",
      "Name the shape from the atoms only: NH₃ has tetrahedral electron geometry but a trigonal pyramidal shape.",
      "Missing a lone pair on the central atom gives the wrong shape, so draw the Lewis structure first."
    ]
  },

  "Molecular polarity": {
    sum: "A molecule is polar when its bond dipoles do not cancel, leaving a positive end and a negative end. Polarity depends on both bond polarity and molecular shape.",
    rules: [
      "No polar bonds means a nonpolar molecule: H₂, Cl₂, and CH₄ (C–H counts as nonpolar).",
      "Polar bonds arranged symmetrically around identical outer atoms cancel: linear CO₂, trigonal planar BF₃, tetrahedral CCl₄ and square planar XeF₄ are nonpolar.",
      "Lone pairs on the central atom usually make the shape lopsided: bent H₂O and trigonal pyramidal NH₃ are polar.",
      "Different outer atoms break the symmetry: CH₂Cl₂ and CHCl₃ are polar.",
      "In this course an ion such as NH₄⁺ is called an ion, not polar or nonpolar."
    ],
    ex: {
      q: "Is BF₃ polar? Is NF₃ polar?",
      steps: [
        "F is much more electronegative than B or N, so both molecules have polar bonds.",
        "BF₃: B has 3 bonded atoms and no lone pairs, so it is trigonal planar. The three identical B–F dipoles point 120° apart and cancel.",
        "NF₃: N has 3 bonded atoms and 1 lone pair, so it is trigonal pyramidal. The N–F dipoles all tilt the same way and do not cancel."
      ],
      a: "BF₃ is nonpolar; NF₃ is polar"
    },
    traps: [
      "Polar bonds do not guarantee a polar molecule; check whether the shape cancels them.",
      "Symmetry needs identical outer atoms: CH₃Cl is tetrahedral but polar.",
      "In this course, do not call an ion polar or nonpolar; just say it is an ion."
    ]
  },

  "Lattice & bond energy": {
    sum: "Lattice energy measures how strongly ions hold together in an ionic solid; bond energy is the energy needed to break a covalent bond. Bond energies let you estimate ΔH for gas-phase reactions.",
    rules: [
      "Lattice energy grows with larger ion charges and smaller ions (ions closer together). Charge matters most.",
      "MgO (2+ and 2−) has a far larger lattice energy than NaF or NaCl (1+ and 1−).",
      "Breaking bonds absorbs energy (positive); forming bonds releases energy (negative).",
      "ΔH ≈ Σ(bond energies of bonds broken) − Σ(bond energies of bonds formed).",
      "More shared pairs make a bond shorter and stronger: a triple bond beats a double, which beats a single."
    ],
    ex: {
      q: "Bond enthalpies (kJ/mol): C–H 413, Cl–Cl 242, C–Cl 339, H–Cl 431\nEstimate ΔH for CH₄(g) + Cl₂(g) → CH₃Cl(g) + HCl(g).",
      steps: [
        "Only one C–H bond actually breaks; the other three C–H bonds are on both sides and cancel.",
        "Bonds broken: one C–H + one Cl–Cl = 413 + 242 = 655 kJ.",
        "Bonds formed: one C–Cl + one H–Cl = 339 + 431 = 770 kJ.",
        "ΔH = broken − formed = 655 − 770 = −115 kJ, so the reaction is exothermic."
      ],
      a: "ΔH ≈ −115 kJ"
    },
    traps: [
      "Bond energies use broken minus formed, the reverse of the products minus reactants used with ΔH°f.",
      "Multiply each bond enthalpy by the number of those bonds broken or formed, including coefficients.",
      "For lattice energy compare charges before sizes: any 2+/2− salt beats a 1+/1− salt."
    ]
  },

  // ---------- Chapter 8 ----------
  "Hybridization": {
    sum: "Hybridization mixes an atom's s and p orbitals to match its electron geometry. The number of electron domains around an atom sets its hybridization.",
    rules: [
      "Count domains: bonded atoms plus lone pairs. A double or triple bond is one domain.",
      "2 domains sp (linear, 180°); 3 domains sp² (trigonal planar, 120°); 4 domains sp³ (tetrahedral, 109.5°).",
      "Lone pairs count: N in NH₃ has 3 bonds and 1 lone pair, so it is sp³.",
      "In this course, a hypervalent central atom (more than 8 electrons, as in SF₆) gets no hybridization.",
      "The unhybridized p orbitals left on sp and sp² atoms form π bonds."
    ],
    ex: {
      mol: "H3C-CN",
      q: "Give the hybridization of each carbon and the nitrogen in acetonitrile, H₃C–C≡N (shown above).",
      steps: [
        "The CH₃ carbon has 4 bonded atoms (3 H and 1 C) and no lone pairs: 4 domains, so sp³.",
        "The middle carbon has 2 bonded atoms (C and N) and no lone pairs; the triple bond is one domain. 2 domains, so sp.",
        "N has 1 bonded atom (C) and 1 lone pair: 2 domains, so sp."
      ],
      a: "CH₃ carbon sp³; middle carbon sp; nitrogen sp"
    },
    traps: [
      "Do not count a double or triple bond as more than one domain.",
      "Do not skip lone pairs: the O in H₂O has 2 bonds and 2 lone pairs, so it is sp³, not sp.",
      "Period 3 is not automatically hypervalent: P in PCl₃ has 8 electrons and is sp³."
    ]
  },

  "Sigma & pi bonds": {
    sum: "Every covalent bond contains one σ bond, formed by head-on overlap. Double and triple bonds add π bonds, formed by side-by-side overlap of p orbitals.",
    rules: [
      "Single bond: 1σ. Double bond: 1σ + 1π. Triple bond: 1σ + 2π.",
      "σ bonds = number of connections between atoms. With no rings, that is the number of atoms − 1.",
      "π bonds = 1 for each double bond + 2 for each triple bond.",
      "Rotation is free around a σ bond; a π bond locks rotation around a double bond.",
      "π bonds come from unhybridized p orbitals, so they form only at sp and sp² atoms."
    ],
    ex: {
      mol: "H2C=CH-CN",
      q: "How many σ and π bonds are in acrylonitrile, H₂C=CH–C≡N (shown above)?",
      steps: [
        "Atoms: 3 C + 3 H + 1 N = 7. There is no ring, so there are 7 − 1 = 6 connections: 6σ.",
        "Check by listing: 3 C–H, C=C, C–C and C≡N each have one σ bond, which makes 6.",
        "π bonds: C=C adds 1 and C≡N adds 2, for 3π."
      ],
      a: "6σ and 3π bonds"
    },
    traps: [
      "A triple bond is 1σ + 2π, not 3π.",
      "Count the C–H bonds hidden in condensed formulas such as CH₃.",
      "The atoms − 1 shortcut fails for rings; count each connection directly there."
    ]
  },

  // ---------- Chapter 9 ----------
  "Pressure & manometers": {
    sum: "Pressure is force per unit area, measured in atm, mmHg, torr or kPa. A manometer finds a gas's pressure by balancing it against the atmosphere with a column of mercury.",
    rules: [
      "1 atm = 760 mmHg = 760 torr = 101.325 kPa.",
      "Closed-end manometer: P(gas) equals the height difference, in mmHg.",
      "Open-end manometer, mercury higher on the open (air) side: P(gas) = P(atm) + h.",
      "Open-end manometer, mercury higher on the gas side: P(gas) = P(atm) − h.",
      "A mercury barometer measures air pressure: about 760 mm of Hg at sea level."
    ],
    ex: {
      q: "Atmospheric pressure is 754 mmHg. In an open-end manometer the mercury stands 41 mm higher on the open side than on the gas side. Find the gas pressure in mmHg, atm and kPa.",
      steps: [
        "The mercury is pushed toward the open side, so the gas pushes harder than the air: P(gas) = P(atm) + h.",
        "P(gas) = 754 mmHg + 41 mmHg = 795 mmHg.",
        "In atm: 795 mmHg × (1 atm ÷ 760 mmHg) = 1.046 atm, or 1.05 atm.",
        "In kPa: 1.046 atm × 101.325 kPa/atm = 106.0 kPa, or 106 kPa."
      ],
      a: "795 mmHg = 1.05 atm = 106 kPa"
    },
    traps: [
      "When the mercury is higher on the gas side, the gas is weaker than the air, so subtract h.",
      "The height must be in mm to add to mmHg; multiply a height in cm by 10.",
      "Divide by 760 to go from mmHg to atm; multiplying gives an impossibly large pressure."
    ]
  },

  "Gas laws": {
    sum: "The simple gas laws show how pressure, volume, temperature and moles trade off when the other variables are held fixed. Together they give the combined gas law, P₁V₁/T₁ = P₂V₂/T₂.",
    rules: [
      "Boyle: P₁V₁ = P₂V₂ (constant n and T). Pressure and volume are inversely related.",
      "Charles: V₁/T₁ = V₂/T₂ (constant n and P). Volume is proportional to kelvin temperature.",
      "Gay-Lussac: P₁/T₁ = P₂/T₂ (constant n and V). Avogadro: V₁/n₁ = V₂/n₂ (constant P and T).",
      "Combined gas law for a fixed amount of gas: P₁V₁/T₁ = P₂V₂/T₂.",
      "Temperatures must be in kelvin; pressures and volumes just need matching units on both sides.",
      "STP is 0 °C (273.15 K) and 1 atm."
    ],
    ex: {
      q: "A weather balloon holds 4.50 L of helium at 22.0 °C and 755 mmHg. What is its volume at −15.0 °C and 380. mmHg?",
      steps: [
        "Convert temperatures: T₁ = 22.0 + 273.15 = 295.15 K; T₂ = −15.0 + 273.15 = 258.15 K.",
        "Solve the combined law for V₂: V₂ = V₁ × (P₁ ÷ P₂) × (T₂ ÷ T₁).",
        "V₂ = 4.50 L × (755 ÷ 380.) × (258.15 ÷ 295.15) = 4.50 L × 1.987 × 0.8746.",
        "V₂ = 7.82 L. The drop in pressure expands the gas more than the cold shrinks it."
      ],
      a: "7.82 L"
    },
    traps: [
      "Using °C in a gas law gives wrong answers (and can mean dividing by zero); always use kelvin.",
      "Sense-check the direction: more pressure should shrink a gas, and higher temperature should expand it.",
      "Pressures only need the same unit as each other, so there is no need to convert mmHg to atm in a ratio."
    ]
  },

  "Ideal gas law": {
    sum: "The ideal gas law, PV = nRT, relates pressure, volume, moles and temperature for a single set of conditions. Rearranged, it also gives a gas's molar mass and density.",
    rules: [
      "PV = nRT with V in L and T in K. Pick R to match the pressure unit: 0.08206 L·atm/(mol·K) for atm, 62.36 L·mmHg/(mol·K) for mmHg or torr, 8.314 L·kPa/(mol·K) for kPa.",
      "Molar mass M = mass ÷ n, or M = dRT ÷ P.",
      "Gas density d = PM ÷ RT, in g/L.",
      "At STP (0 °C, 1 atm) one mole of an ideal gas fills 22.4 L.",
      "Use the R that matches the pressure unit you were given, and convert mL to L."
    ],
    ex: {
      q: "A 1.25 g sample of an unknown gas fills 0.750 L at 35.0 °C and 0.955 atm. What is its molar mass?",
      steps: [
        "T = 35.0 + 273.15 = 308.15 K.",
        "n = PV ÷ RT = (0.955 atm × 0.750 L) ÷ (0.08206 × 308.15) = 0.71625 ÷ 25.287 = 0.028325 mol.",
        "M = mass ÷ moles = 1.25 g ÷ 0.028325 mol = 44.13 g/mol.",
        "Every given value has 3 sig figs, so round to 3."
      ],
      a: "44.1 g/mol"
    },
    traps: [
      "R must match the pressure unit: 0.08206 with atm, 62.36 with mmHg or torr, 8.314 with kPa. Mixing them, or leaving V in mL, gives wrong answers.",
      "Forgetting to convert to kelvin is the most common error.",
      "22.4 L/mol applies only at STP; at any other conditions use PV = nRT."
    ]
  },

  "Dalton & gas over water": {
    sum: "In a gas mixture each gas exerts its own partial pressure, and the partial pressures add up to the total. Gas collected over water also contains water vapor, whose pressure must be subtracted.",
    rules: [
      "Dalton's law: P(total) = P₁ + P₂ + P₃ and so on for every gas present.",
      "Mole fraction: χ₁ = n₁ ÷ n(total) = P₁ ÷ P(total). It has no units.",
      "Partial pressure: P₁ = χ₁ × P(total).",
      "Gas collected over water: P(gas) = P(total) − P(water vapor at that temperature).",
      "Use the dry gas's partial pressure in PV = nRT to find the moles collected."
    ],
    ex: {
      q: "H₂ is collected over water at 22.0 °C in a 0.355 L container at a total pressure of 748 torr. Water's vapor pressure at 22.0 °C is 19.8 torr. How many moles of H₂ were collected?",
      steps: [
        "P(H₂) = 748 − 19.8 = 728.2 torr, good to the units place (728 torr).",
        "The pressure is in torr, so use R = 62.36 L·torr/(mol·K) and keep P = 728.2 torr.",
        "T = 22.0 + 273.15 = 295.15 K.",
        "n = PV ÷ RT = (728.2 × 0.355) ÷ (62.36 × 295.15) = 258.5 ÷ 18,406 = 0.01405 mol.",
        "Round to 3 sig figs."
      ],
      a: "0.0140 mol H₂"
    },
    traps: [
      "Using the total pressure instead of the dry gas pressure overstates the moles collected.",
      "Use the vapor pressure at the collection temperature; it changes a lot with temperature.",
      "Mole fractions have no units, and all of them in a mixture add up to 1."
    ]
  },

  "Gas stoichiometry": {
    sum: "Gas stoichiometry links the moles in a balanced equation to gas volumes. Use 22.4 L/mol at STP, or PV = nRT at any other conditions.",
    rules: [
      "Path: grams of A → moles of A → mole ratio → moles of gas → volume of gas.",
      "At STP: V = n × 22.4 L/mol.",
      "Not at STP: V = nRT ÷ P, with T in K and P in atm.",
      "For gases at the same T and P, volume ratios equal mole ratios, so coefficients apply directly to liters.",
      "Starting from a gas volume, find n = PV ÷ RT first, then use the mole ratio."
    ],
    ex: {
      q: "Air bags inflate by 2NaN₃(s) → 2Na(s) + 3N₂(g). What volume of N₂ at STP forms from 60.0 g of NaN₃?",
      steps: [
        "Molar mass of NaN₃: 22.99 + 3(14.01) = 65.02 g/mol.",
        "Moles of NaN₃: 60.0 g ÷ 65.02 g/mol = 0.9228 mol.",
        "Mole ratio: 0.9228 mol NaN₃ × (3 mol N₂ ÷ 2 mol NaN₃) = 1.384 mol N₂.",
        "Volume at STP: 1.384 mol × 22.4 L/mol = 31.0 L."
      ],
      a: "31.0 L of N₂"
    },
    traps: [
      "22.4 L/mol works only at 0 °C and 1 atm; at room temperature use PV = nRT.",
      "Apply the mole ratio before converting to volume; NaN₃ and N₂ are not 1:1 here.",
      "Solids and liquids do not follow 22.4 L/mol; only gases do."
    ]
  },

  "Effusion & KMT": {
    sum: "Kinetic molecular theory models a gas as tiny particles in constant, random motion. It explains why lighter gases move and effuse faster than heavier ones at the same temperature (Graham's law).",
    rules: [
      "KMT assumes the particles' own volume is negligible, they do not attract each other, collisions are elastic, and average kinetic energy is proportional to kelvin temperature.",
      "At the same temperature all gases have the same average kinetic energy, so lighter particles move faster.",
      "Graham's law: rate₁ ÷ rate₂ = √(M₂ ÷ M₁). The heavier gas's molar mass goes on top inside the root.",
      "Root-mean-square speed: u_rms = √(3RT ÷ M), with R = 8.314 J/(mol·K) and M in kg/mol.",
      "Effusion time is the inverse of rate: a gas that effuses twice as fast takes half the time."
    ],
    ex: {
      q: "NH₃ (17.03 g/mol) and HCl (36.46 g/mol) are released at opposite ends of a glass tube. How many times faster does NH₃ effuse than HCl?",
      steps: [
        "Graham's law: rate(NH₃) ÷ rate(HCl) = √(M(HCl) ÷ M(NH₃)).",
        "= √(36.46 ÷ 17.03) = √2.141.",
        "= 1.463, so NH₃ travels farther and the white NH₄Cl ring forms closer to the HCl end."
      ],
      a: "1.463 times as fast"
    },
    traps: [
      "Flipping the molar masses in Graham's law gives a ratio below 1 for the lighter gas, which cannot be right.",
      "The same temperature means the same average kinetic energy, not the same speed.",
      "For u_rms use M in kg/mol with R = 8.314 J/(mol·K), not R = 0.08206."
    ]
  },

  "Real gases": {
    sum: "Real gases differ from ideal behavior because their particles take up space and attract each other. The van der Waals equation corrects for both effects.",
    rules: [
      "Gases behave most ideally at high temperature and low pressure; deviations grow at high pressure and low temperature.",
      "van der Waals: (P + an²/V²)(V − nb) = nRT, which rearranges to P = nRT/(V − nb) − an²/V².",
      "a corrects for attractions between particles, which lower the pressure. Larger, more polar molecules have larger a.",
      "b corrects for the particles' own volume. Bigger molecules have larger b.",
      "At moderate pressures attractions usually dominate, so the real pressure is below the ideal prediction."
    ],
    ex: {
      q: "Predict the pressure of 1.00 mol Cl₂ in 2.00 L at 300. K with the ideal gas law and with van der Waals (a = 6.49 L²·atm/mol², b = 0.0562 L/mol).",
      steps: [
        "Ideal: P = nRT ÷ V = (1.00 × 0.08206 × 300.) ÷ 2.00 = 24.618 ÷ 2.00 = 12.3 atm.",
        "Volume correction: nRT ÷ (V − nb) = 24.618 ÷ (2.00 − 0.0562) = 24.618 ÷ 1.9438 = 12.665 atm.",
        "Attraction correction: an² ÷ V² = 6.49 × (1.00)² ÷ (2.00)² = 1.6225 atm.",
        "P = 12.665 − 1.6225 = 11.04 atm, which rounds to 11.0 atm.",
        "The real pressure is lower than ideal because attractions between Cl₂ molecules dominate."
      ],
      a: "Ideal: 12.3 atm; van der Waals: 11.0 atm"
    },
    traps: [
      "Subtract nb from the volume and subtract an²/V² from the calculated pressure; mixing up these signs is common.",
      "a is about attractions and b is about particle volume; don't swap them.",
      "Ideal behavior is best at low pressure and high temperature, not the reverse."
    ]
  }
};
if (typeof module !== "undefined") module.exports = LESSONS;
