// SPDX-License-Identifier: AGPL-3.0-only
//
// @lexgrade/core — the ONE Technique Register parser.
//
// Every surface that turns the register markdown into structured techniques — the
// lexgrade.org site build and any downstream implementation — imports this module, so
// slugs, fields, and the split logic cannot drift between them. Pure and
// dependency-free (no filesystem, no deps) so it is trivially auditable and
// unit-tested in isolation.

/**
 * Slugify a technique name to a URL/id segment. Stable and deterministic so a
 * technique keeps the same slug on lexgrade.org, over MCP, and over time —
 * important for citations and deep links. Lowercase; fold diacritics; drop
 * apostrophes/punctuation; collapse whitespace and separators to single hyphens.
 * The register's names are ASCII English.
 *
 * @param {string} name
 * @returns {string}
 */
export function slugifyTechnique(name) {
  return String(name ?? '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // fold diacritics
    .replace(/_+/g, '-') // underscores become separators
    .replace(/@/g, '-at-')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]+/g, '') // keep letters, numbers, whitespace, hyphen
    .replace(/[\s-]+/g, '-') // collapse to a single separator
    .replace(/^-+|-+$/g, '');
}

/**
 * The structural labels the parser reads, per language of the register. The
 * English register is the source; a translation keeps the same structure and
 * translates the labels, so the same parser reads both. `example`, `why`, and
 * `distinctions` are matched as prefixes ("Example (motion to compel)").
 */
export const REGISTER_LABELS = {
  en: {
    section: '## TECHNIQUE DEFINITIONS',
    category: 'Category',
    tier: 'Tier',
    definition: 'Definition',
    example: 'example',
    antiPattern: 'anti-pattern',
    requirements: 'requirements',
    why: "why it's",
    distinctions: ['distinguished from', 'relationship to'],
  },
  es: {
    section: '## DEFINICIONES DE LAS TÉCNICAS',
    category: 'Categoría',
    tier: 'Nivel',
    definition: 'Definición',
    example: 'ejemplo',
    antiPattern: 'antipatrón',
    requirements: 'requisitos',
    why: 'por qué es',
    distinctions: ['se distingue de', 'relación con'],
  },
  ar: {
    section: '## تعريفات الأساليب',
    category: 'الفئة',
    tier: 'المستوى',
    definition: 'التعريف',
    example: 'مثال',
    antiPattern: 'نمط مضاد',
    requirements: 'المتطلبات',
    why: 'لماذا',
    distinctions: ['يختلف عن', 'العلاقة مع'],
  },
  uk: {
    section: '## ВИЗНАЧЕННЯ ПРИЙОМІВ',
    category: 'Категорія',
    tier: 'Рівень',
    definition: 'Визначення',
    example: 'приклад',
    antiPattern: 'антиприклад',
    requirements: 'вимоги',
    why: 'чому це',
    distinctions: ['відмінність від', 'співвідношення з'],
  },
};

/**
 * Split one technique's body markdown into the standardized field model the site
 * renders and /api/v1/techniques.json exposes. Fields are delimited by
 * `**Label:**` markers; the `*Source:*`/`*Category:*`/`*Tier:*` italic meta lines
 * (single asterisk) are ignored here — they're lifted in parseTechniques. Bucketed
 * by label so the rendered order is fixed regardless of source order; unrecognized
 * labels fall through to `notes` so nothing is dropped.
 *
 * Values are kept as RAW markdown (rendered to HTML at build time, so tables,
 * lists, and emphasis survive); a trailing thematic break ("---", the
 * inter-technique separator) is stripped so it never leaks into the last field.
 *
 * @param {string} body
 * @param {object} [labels] the register's structural labels (English by default)
 * @returns {{example:?string, antiPattern:?string, requirements:?string, why:?{label:string,text:string}, distinctions:Array<{label:string,text:string}>, notes:Array<{label:string,text:string}>}}
 */
export function parseTechniqueFields(body, labels = REGISTER_LABELS.en) {
  const md = String(body ?? '');
  const fields = { example: null, antiPattern: null, requirements: null, why: null, distinctions: [], notes: [] };

  const markers = [...md.matchAll(/\*\*([^*\n]+?):\*\*[ \t]*/g)];
  for (let i = 0; i < markers.length; i++) {
    const label = markers[i][1].trim().replace(/\s+/g, ' '); // normalize odd spacing before dispatch
    const from = markers[i].index + markers[i][0].length;
    const to = i + 1 < markers.length ? markers[i + 1].index : md.length;
    const value = md.slice(from, to).replace(/\s*-{3,}\s*$/, '').trim(); // drop trailing "---"
    if (!value) continue;

    const l = label.toLowerCase();
    if (l === labels.definition.toLowerCase()) continue; // lifted to technique.definition
    else if (l.startsWith(labels.example)) fields.example = value;
    else if (l === labels.antiPattern) fields.antiPattern = value;
    else if (l === labels.requirements) fields.requirements = value;
    else if (l.startsWith(labels.why)) fields.why = { label, text: value };
    else if (labels.distinctions.some((d) => l.startsWith(d)))
      fields.distinctions.push({ label, text: value });
    else fields.notes.push({ label, text: value });
  }
  return fields;
}

/**
 * Parse the Technique Register markdown into individual techniques so each gets
 * its own deep-linkable identity (number, name, slug, category, tier, definition,
 * the standardized `fields` model, and the raw `body`). Pure (no filesystem).
 * Techniques live under "## TECHNIQUE DEFINITIONS" as `### N. Name` blocks; tier
 * separators (`### — TIER … —`) and preamble fall through.
 *
 * @param {string} markdown
 * @param {object} [labels] the register's structural labels (English by default)
 * @returns {Array<{number:number, name:string, slug:string, category:?string, tier:?string, definition:?string, fields:object, body:string}>}
 */
export function parseTechniques(markdown, labels = REGISTER_LABELS.en) {
  const md = String(markdown ?? '');
  const start = md.indexOf(labels.section);
  if (start === -1) return [];

  const afterHeading = md.indexOf('\n', start);
  if (afterHeading === -1) return [];

  const nextH2 = md.indexOf('\n## ', afterHeading + 1);
  const section = nextH2 === -1 ? md.slice(afterHeading) : md.slice(afterHeading, nextH2);

  const techniques = [];
  for (const raw of section.split(/^### /m)) {
    const chunk = raw.trim();
    if (chunk === '') continue;

    const nl = chunk.indexOf('\n');
    const heading = (nl === -1 ? chunk : chunk.slice(0, nl)).trim();

    // "N. Name" only — tier separators ("— TIER 1 … —") and preamble fall through.
    const m = heading.match(/^(\d+)\.\s+(.+)$/);
    if (!m) continue;

    const name = m[2].trim();
    const category = chunk.match(new RegExp(`\\*${labels.category}:\\s*([^*\\n]+)\\*`));
    const tier = chunk.match(new RegExp(`\\*${labels.tier}:\\s*([^*\\n]+)\\*`));
    const definition = chunk.match(new RegExp(`\\*\\*${labels.definition}:\\*\\*\\s*([^\\n]+)`));

    const body = nl === -1 ? '' : chunk.slice(nl).trim();
    techniques.push({
      number: Number(m[1]),
      name,
      slug: slugifyTechnique(name),
      category: category ? category[1].trim() : null,
      tier: tier ? tier[1].trim() : null,
      definition: definition ? definition[1].trim() : null,
      fields: parseTechniqueFields(body, labels),
      body,
    });
  }

  return techniques;
}
