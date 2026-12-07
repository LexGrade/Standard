# Changelog

All notable changes to the LexGrade Standard and this repository are recorded
here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

The **standard itself** is versioned independently (published: **v1.0**
and **v1.1**, current); the *Unreleased* section below accumulates changes
accepted for the next edition. Published editions stay published — a new
edition never revokes a prior one.

## [Unreleased]

Changes accepted for the next edition accumulate here. Propose changes via an
`rfc:` issue — see [CONTRIBUTING](.github/CONTRIBUTING.md).

### Changed — governance
- **The trademark phrase names the edition.** `commons/GOVERNANCE.md` no
  longer fixes "LexGrade Standard v1.0" as the phrase an implementer may use;
  the permission attaches to the Standard, and implementers name the edition
  they implement. Policy text only: what is permitted is unchanged. Item 7 of
  the RFC resolutions on [#4](https://github.com/LexGrade/standard/issues/4);
  merged in [#6](https://github.com/LexGrade/standard/pull/6).
- **Impersonal governance text.** `commons/GOVERNANCE.md` describes LexGrade
  only as an open standard. The fork guide and trademark policy no longer
  refer to a company, a commercial product, or a hosted service, and are
  written without "we". The attribution example names the Standard and
  lexgrade.org in place of a `/methodology` page that does not exist, and a
  fork is linked from the repository on request in place of a `/forks` page.
  The perpetual-rights commitment now covers any change of stewardship or of
  the mark's holder. `SECURITY.md`, `CONTRIBUTING.md`, and `commons/README.md`
  follow the same style. Policy text only: what is permitted is unchanged.
- **Roadmap Phase 0.** Accountability rests on the public record (the
  corrections channel, RFCs, the changelog, edition histories) and on the
  Working Group as a body, in place of a named individual. The About page
  says that correction reports go to the Working Group and are acknowledged
  within 14 days.

### Added — Ukrainian translation
- **The whole site in Ukrainian at `/uk`.** Every page has a Ukrainian
  counterpart at the same path under `/uk`, with the same anchors and
  technique slugs as the English pages. Counted phrases ("2 бали", "47
  оцінюваних критеріїв") take the noun form the number calls for.
- **The Standard and the Technique Register in Ukrainian**, in
  `commons/standard/translations/uk/`: `LexGrade_Standard_v1.1.uk.md`,
  `Technique_Register_v1.0.uk.md`, and the string overlay
  `lgs-criteria.uk.yaml`. Also served as `/uk/llms-full.txt`,
  `/api/v1/standard.uk.json`, and `/api/v1/techniques.uk.json`. Numbers, ids,
  and citations are the English catalog's.
- **Review status.** The Ukrainian text is a machine translation that no human
  translator has reviewed yet, and every Ukrainian page and both documents say
  so. The English text governs. Corrections from readers fluent in Ukrainian
  are welcome through the corrections channel.

### Added — Arabic translation
- **The whole site in Arabic at `/ar`, set right to left.** Every page has an
  Arabic counterpart at the same path under `/ar`, with the same anchors and
  technique slugs as the English pages. Arabic pages carry `dir="rtl"`; the
  stylesheet now uses logical properties throughout, so the layout mirrors
  without a second stylesheet and the English and Spanish pages render as
  before. Criterion ids, version tags, citations, formulas, and site paths
  stay left to right inside Arabic text.
- **The Standard and the Technique Register in Arabic**, in
  `commons/standard/translations/ar/`: `LexGrade_Standard_v1.1.ar.md`,
  `Technique_Register_v1.0.ar.md`, and the string overlay
  `lgs-criteria.ar.yaml`. Also served as `/ar/llms-full.txt`,
  `/api/v1/standard.ar.json`, and `/api/v1/techniques.ar.json`. Numbers, ids,
  and citations are the English catalog's.
- **Arabic share cards.** Open Graph cards for `/ar` pages are set right to
  left in Noto Naskh Arabic (SIL OFL 1.1), vendored in
  `sites/lexgrade.org/assets/fonts/`.
- **Review status.** The Arabic text is a machine translation that no human
  translator has reviewed yet, and every Arabic page and both documents say
  so. The English text governs. Corrections from readers fluent in Arabic are
  welcome through the corrections channel.

### Added — Spanish translation
- **The whole site in Spanish at `/es`.** Every page has a Spanish counterpart
  at the same path under `/es` (`/es/standard`, `/es/techniques/…`,
  `/es/check`, and so on), with the same anchors and technique slugs as the
  English page, a language link in the top bar, the menu, and the footer, and
  `hreflang` pairs for search engines.
- **The Standard and the Technique Register in Spanish**, in
  `commons/standard/translations/es/`: `LexGrade_Standard_v1.1.es.md`,
  `Technique_Register_v1.0.es.md`, and `lgs-criteria.es.yaml`, an overlay of
  translated strings whose numbers and ids always come from the English
  catalog. Also served as `/es/llms-full.txt`, `/api/v1/standard.es.json`, and
  `/api/v1/techniques.es.json`.
- **English governs.** `GOVERNANCE.md` gains a *Translations* section: a
  translation names the edition it translates, never changes a requirement,
  and is corrected as a routine change. Rule, case, and scholarship citations
  are left in their original form, and court terms a filer meets on English
  forms are given in both languages.
- **Review status.** The translation was produced by machine and then revised
  by machine against the English text. No human translator has reviewed it
  yet, and every Spanish page and both documents say so. Corrections from
  fluent readers are routine changes.
- No criterion, weight, deduction, or threshold changed.

### Changed — Technique Register v1.0.14
- Wording only. "Guidance for Phase 5 Integration" is retitled "Reporting the
  Register" and points at the Standard's §10 worksheet; the SRL-safe note is
  reworded neutrally; "A Note to the Model" names `llms-full.txt` and the JSON
  catalog in place of the withdrawn MCP server. No change to definitions,
  count, categories, or score.

### Changed — site
- **Shorter site pages.** Home, About, Contribute, References, and the Standard's
  status block are cut to what a reader needs: the limits, validation status,
  and corrections path remain. They drop details that date quickly and an
  unsourced claim that self-represented litigants are the majority in family
  and housing courts. Home now states the full penalty for a fabricated citation
  and says LexGrade is not legal advice beside the link for people without a lawyer.
- **Cloudflare Web Analytics.** The CSP allows the beacon that Cloudflare injects
  at the edge, measuring aggregate traffic and page performance. Built pages
  don't reference it. `README.md`, `SECURITY.md` and `ROADMAP.md` no longer
  describe the site as zero-JS with no data collection.

### Fixed — LexGrade Standard v1.1, in place
All found in editorial review; no correction report was filed.
- **Gustafson pinpoint (§12).** The citation now gives the first page:
  73 J. Legal Educ. 59 (2024), replacing "no. 1". Source: the author's
  faculty listing at UA Little Rock. A correction of fact under
  GOVERNANCE §Corrections; no requirement changed.
- **Plain-language table (§9).** The P1 row reads "LexGrade does not" in place
  of "LGS does not", so the section written for non-attorneys doesn't rely on
  the abbreviation. Wording only; no requirement changed.
- **Category (d) note (§4, Principle 3).** Reads "the category most often
  overlooked" in place of "the competitive edge … what opposing counsel and
  other AI tools miss". Wording only; no requirement changed.
- **Currency note.** Corrections are reported "through the channel in
  GOVERNANCE.md" in place of "to the maintainer". Wording only.

## [1.1.0] — 2026-10-19

LexGrade Standard v1.1. RFC: [#4](https://github.com/LexGrade/standard/issues/4); merged in [#3](https://github.com/LexGrade/standard/pull/3).

### Added — LexGrade Standard v1.1

The next edition of the Standard, `commons/standard/LexGrade_Standard_v1.1.md`,
pinned as current in `methodology.yaml`; v1.0 stays in the tree, published and
citable. A minor release under §13: no weight, deduction, gate rule, or
conformance threshold changed, and no existing criterion ID moved. The
Technique Register is unchanged at v1.0.

- **LGS 3.10 — Case Synthesis** (Principle 3). Where the rule is drawn from
  more than one authority, the motion states the rule they establish together
  and shows how each contributes, then applies it. Distinct from analogical
  reasoning (LGS 3.8), which scores the use of a single authority. N/A where
  one controlling decision states the rule.
- **LGS 5.6 — Analytical Structure** (Principle 5). Each argument's rule,
  explanation, application, and conclusion are each locatable (the
  CREAC/IRAC family), conclusion-first; reconciled in the text with the
  Register's Anchor Paragraph.
- **§3 — Validity and its limits.** States what the composite can support
  (content validity, a shared grading vocabulary, author-level
  discrimination) and what it cannot yet (inter-rater reliability,
  criterion/predictive validity, weight validity, transfer to other forums),
  with a consequential-validity (washback) caveat and the three design guards
  against it.
- **§6 — Reporting the composite.** The composite is a gateway, not the
  product. A reported grading leads with the per-criterion findings, always
  carries the conformance-claim elements, rounds to an integer, keeps the
  Register on its own line, and compares motions by profile. In education
  the findings go to the student first. The worksheet gains a "per-criterion
  findings attached" line. The calibration set re-reports as integers when
  it returns.
- **§12 — Legal-education and assessment scholarship.** Clark & DeSanctis
  (63 J. Legal Educ. 3 (2013)), Sargent & Curcio (61 J. Legal Educ. 379
  (2012)), Schwarcz & Farganis (67 J. Legal Educ. 139 (2017)), and Gustafson
  (73 J. Legal Educ. no. 1 (2024)), each linked to its publisher page.
- **§13 — Edition history** table, and a rule that a criterion added in a
  minor release takes the next unused number in its Principle.
- **Technique Register v1.0.13.** "Standard criterion served" notes on #6
  The Anchor Paragraph, #26 Borrowed Authority, #28 The Court's Own
  Precedent, #38 The Judge's Checklist, and #39 Argumentative Point Headings,
  saying which v1.1 criteria each serves. Informative only; count, categories,
  and definitions unchanged. The Register's manifest version stays 1.0.

### Added — governance
- **Corrections channel and SLA.** A `correction` issue template, a
  `Corrections` section in `GOVERNANCE.md`, and a "When this is wrong"
  section on the About page. Every report is acknowledged within 14 days;
  errors of fact are fixed in the current edition as routine changes;
  corrections that change a requirement go through an RFC and ship in the
  next minor edition, with the report linked until then. Governance only;
  no criterion, weight, or deduction changed.

### Changed
- **Launch scope cut to the core.** The published tree now holds the
  Standard, the Technique Register, the machine-readable catalog, and the
  site — and nothing that outruns its evidence. Withdrawn to git history,
  each with a return trigger on the [roadmap](ROADMAP.md): the calibration
  set and inter-rater reliability protocol (return with the first
  independent grader round), the filed-form assessments and the original
  exemplars (withdrawn earlier as insufficiently fictionalized for
  publication; a fully synthetic replacement set was authored and is
  withheld until the first round runs), the jurisdiction and motion-type
  extension templates (return with the first real jurisdiction profile),
  the drafting system prompt, and the MCP server. `FORK.md` and
  `TRADEMARK.md` are merged into `GOVERNANCE.md` unchanged in substance.
  No criterion, weight, or deduction changed.

### Fixed
- **Empirical citations stated precisely.** The Standard now describes the
  Dahl et al. finding as hallucination in 58–88% of answers to verifiable
  federal case-law questions (not "of legal citations"), corrects the Magesh
  et al. range to 17–33%, and cites both papers in their published form with
  DOIs (16 J. Legal Analysis 64 (2024); 22 J. Empirical Legal Stud. 216
  (2025)). No criterion, weight, or deduction changed.
- **§7 Register summary corrected to 39 techniques.** The Standard's §7
  category table mirrored an earlier 32-technique register; it now matches
  the Register's category index, and a test cross-checks the two documents
  so they cannot drift apart silently.
- **Worksheet Technique Register denominator** (v1.1). The §10 worksheet
  still read `__/32`; it now reads `__/39`.
- **LGS 5.5 text harmonized** (v1.1). The catalog's requirement for Audience
  Calibration still referred to "the assigned justice's known preferences";
  it now matches the Standard's text (local practice, applicable standards,
  procedural posture). The criteria-sync test compares IDs and titles, not
  requirement text, which is how this drift survived.

### Moved to the roadmap
- **LLM-grader reliability and validity study** — now a Phase 2 item in
  [ROADMAP.md](ROADMAP.md), sequenced after the human inter-rater round.

## [1.0.0] — 2026-02

### Added
- **LexGrade Standard v1.0** — 8 principles, 45 scored criteria, composite scoring
  formula, and three conformance levels (Expert / Competent / Deficient).
- **Technique Register v1.0** — 39 named advocacy techniques across 7 categories.
- **Calibration Set** — A (95.5) / B− (82) / F (38) exemplars on identical facts.
- **Machine-readable catalog** (`commons/standard/lgs-criteria.yaml`) and the
  static JSON catalog served at `/api/v1/standard.json`.
- **lexgrade.org site** (`sites/lexgrade.org`) — framework-free, zero-JS, WCAG 2.2 AAA.
- **MCP server** (`packages/mcp`) — serves the Standard to Claude and other MCP clients.
- Governance, trademark, and fork-safety policy; jurisdiction module for NY Supreme Court.

[Unreleased]: https://github.com/LexGrade/standard/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/LexGrade/standard/releases/tag/v1.1.0
[1.0.0]: https://github.com/LexGrade/standard/blob/main/commons/standard/LexGrade_Standard_v1.0.md
