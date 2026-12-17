# Chem Exam 2 Prep

An interactive study site for CHM 10100 Exam 2 (Ch 3 solutions, Ch 4, Ch 5 and Ch 6 light, quantum model and electron configurations).

- **Overview:** countdown, exam facts and a day-by-day plan
- **Exam 1 review:** where the points went and how to fix each habit
- **Study lists:** tick-off checklists per chapter, with the solubility table
- **Practice:** 23 exam-style problems with an answer checker that grades value, sig figs and units
- **Drills:** endless random questions (sig figs, solubility, oxidation numbers, molarity, q = mcΔT, photons, Bohr, electron configurations, quantum numbers)
- **Mock exam:** 8 problems on a 50-minute timer
- **Flashcards** and a **formula sheet**
- **Ask Claude** (optional): sign in with Google and ask Claude about any topic or practice problem. It stays hidden until it's set up; see [SETUP.md](SETUP.md).

**Exam 3** (Ch 6 periodic trends, Ch 7 bonding and shapes, Ch 8 hybridization, Ch 9 gases) lives in [`exam-3/`](exam-3/), published at `/exam-3/`. It uses the same Ask Claude server; it sends `site: "exam3"` so its progress and tutor notes stay separate.

**Final quiz** (Ch 1 to 9) lives in [`final/`](final/), published at `/final/`: endless multiple choice for phones. It mixes 375 written questions (`final/bank/`) with calculation questions that get new numbers every time (`final/gen.js`), weights the topics lost on Exam 1 and anything missed in the quiz, and keeps score and a misses list in local storage. Every written question lists the right answer first; the page shuffles the choices.

Plain HTML, CSS and JavaScript with no build step. Progress is saved in the browser's local storage.

The `worker/` folder is the small Cloudflare Worker behind Ask Claude. It checks the Google sign-in and keeps the Anthropic API key out of the public site.
