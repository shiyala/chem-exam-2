// Allowed topics per chapter (key = chapter number). Every question's t must be one of its chapter's topics.
var TOPICS = {
  1: ["Matter & classification", "Physical vs chemical", "Measurement & units", "Sig figs", "Conversions & density"],
  2: ["Atomic structure", "Isotopes & atomic mass", "Periodic table", "Ions & compounds", "Naming & formulas"],
  3: ["Moles & molar mass", "Percent composition", "Empirical & molecular formulas", "Molarity & dilution", "Other concentration units"],
  4: ["Balancing equations", "Reaction types", "Solubility & precipitation", "Acids & bases", "Oxidation numbers & redox", "Stoichiometry", "Limiting reactant & yield", "Titration"],
  5: ["Energy basics", "Calorimetry", "Enthalpy", "Hess's law & ΔHf"],
  6: ["Light & photons", "Bohr model", "Quantum numbers & orbitals", "Electron configurations", "Periodic trends"],
  7: ["Ionic & covalent bonding", "Electronegativity & bond polarity", "Lewis structures", "Formal charge & resonance", "Octet exceptions", "VSEPR shapes", "Molecular polarity", "Lattice & bond energy"],
  8: ["Hybridization", "Sigma & pi bonds"],
  9: ["Pressure & manometers", "Gas laws", "Ideal gas law", "Dalton & gas over water", "Gas stoichiometry", "Effusion & KMT", "Real gases"]
};
if (typeof module !== "undefined") module.exports = TOPICS;
