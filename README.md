<p align="center">
  <a href="https://lexgrade.org">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/lexgrade-logo-dark.svg">
      <img src=".github/assets/lexgrade-logo-light.svg" alt="LexGrade" width="96" height="96">
    </picture>
  </a>
</p>

<h1 align="center">LexGrade Standard</h1>

<p align="center">
  An open standard for grading the quality of legal motions, with a companion register of the advocacy techniques that distinguish expert work from competent work.
</p>

<p align="center">
  <a href="https://lexgrade.org/standard">The Standard</a> ·
  <a href="https://lexgrade.org/techniques">Technique Register</a> ·
  <a href="https://lexgrade.org/about">About</a> ·
  <a href="https://lexgrade.org/contribute">Contribute</a>
</p>

LexGrade is an open, independently maintained model of effective motion practice, published openly so others can use it, test it, and [improve it](.github/CONTRIBUTING.md). It is **not** promulgated by any court, bar, or government body, it confers no authority, and **nothing here is legal advice**. Every legal citation, whether in the Standard itself or in any motion drafted or assessed with it, must be independently verified before filing.

## What's here

- **The Standard** — principles and graded criteria, calibrated against New York State Supreme Court motion practice, each independently citable.
- **The Technique Register** — a descriptive catalog of named advocacy techniques. It is informative only: reported alongside the composite score, and it never modifies the score.
- **Live site** — <https://lexgrade.org>
- **Machine-readable** — `/api/v1/standard.json`, `/api/v1/techniques.json`, and `/llms-full.txt`.
- **Українською** — the whole site, the Standard, and the Technique Register in Ukrainian at <https://lexgrade.org/uk>, under the same terms as the Spanish.
- **بالعربية** — the whole site, the Standard, and the Technique Register in Arabic at <https://lexgrade.org/ar>, under the same terms as the Spanish.
- **En español** — the whole site, the Standard, and the Technique Register in Spanish at <https://lexgrade.org/es>. The English text governs; translations follow [`commons/GOVERNANCE.md`](commons/GOVERNANCE.md#translations).

The launch scope is deliberately small: the two documents, the site that
presents them, and nothing that outruns its evidence. Validation materials
(a calibration set and an inter-rater reliability program), jurisdiction
extension templates, and integration tooling are planned — see
[ROADMAP.md](ROADMAP.md) — and ship when they are real.

## Repository layout

| Path | What |
|------|------|
| `commons/standard/` | Source of truth: the Standard, the Technique Register, and `lgs-criteria.yaml` |
| `commons/standard/translations/` | Translations of the current edition, one directory per language |
| `sites/lexgrade.org/` | The static site (framework-free Node build → HTML/CSS) |
| `packages/core/` | Shared register/standard parser |
| `methodology.yaml` | Version manifest |

## Develop

Requires Node ≥ 18.

```sh
npm install
npm test          # all workspaces (site, core)
npm run build     # build the static site into sites/lexgrade.org/dist
npm run serve     # serve the built site locally
```

## Contributing

See [CONTRIBUTING.md](.github/CONTRIBUTING.md). Substantive changes to the standard go through an `rfc:` issue so the reasoning is on the record. Security reports: see [SECURITY.md](SECURITY.md).

## License

- **Content** (the Standard, the Technique Register, the criteria) — CC-BY-SA 4.0 · [LICENSE-CC-BY-SA](LICENSE-CC-BY-SA)
- **Code** (the site, the build, the parser) — AGPL-3.0-only · [LICENSE-AGPL](LICENSE-AGPL)

Per-directory licensing is tabulated in [`commons/README.md`](commons/README.md).

Trademark and fork policy: [`commons/GOVERNANCE.md`](commons/GOVERNANCE.md). "LexGrade" is a common-law service mark; nominative use is fine and renamed forks are welcomed.
