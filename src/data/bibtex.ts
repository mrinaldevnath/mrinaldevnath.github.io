// A small BibTeX reader for publications.bib.
// It stops the build with a plain message when an entry is broken, so a typo never reaches the live site.

export interface Author {
  first: string;
  last: string;
}

export interface Publication {
  key: string;
  title: string;
  authors: Author[];
  venue: string;
  place: string;
  year: number;
  month: number;
  note: string;
  selected: boolean;
  url: string;
  resources: { label: string; href: string }[];
  bibtex: string;
}

interface RawEntry {
  type: string;
  key: string;
  line: number;
  fields: { name: string; raw: string; value: string }[];
}

// Fields that only this site understands. They are left out of the BibTeX visitors copy.
const RESOURCE_FIELDS: Record<string, string> = {
  pdf: 'PDF',
  code: 'Code',
  slides: 'Slides',
  poster: 'Poster',
  video: 'Video',
  website: 'Website',
};
const SITE_FIELDS = new Set([...Object.keys(RESOURCE_FIELDS), 'selected']);

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

const ACCENTS: Record<string, string> = {
  '`': '\u0300', "'": '\u0301', '^': '\u0302', '~': '\u0303', '=': '\u0304', u: '\u0306',
  '.': '\u0307', '"': '\u0308', r: '\u030a', H: '\u030b', v: '\u030c', d: '\u0323', c: '\u0327', k: '\u0328',
};
const LETTERS: Record<string, string> = {
  ss: 'ß', ae: 'æ', AE: 'Æ', oe: 'œ', OE: 'Œ', aa: 'å', AA: 'Å', o: 'ø', O: 'Ø', l: 'ł', L: 'Ł', i: 'i', j: 'j',
};

export function plainText(latex: string): string {
  return latex
    // Accents made of a symbol: {\"u}, \'{e}, \~n
    .replace(/\\([`'^~=."])\s*\{?\s*\\?([A-Za-z])\s*\}?/g, (_, a, c) => (c + ACCENTS[a]).normalize('NFC'))
    // Accents made of a letter: \v{s}, \c c
    .replace(/\\([uvHrdck])(?:\s*\{\s*\\?([A-Za-z])\s*\}|\s+([A-Za-z]))/g, (_, a, c, d) =>
      ((c ?? d) + ACCENTS[a]).normalize('NFC')
    )
    .replace(/\\(ss|ae|AE|oe|OE|aa|AA|o|O|l|L|i|j)(?![A-Za-z])\s*/g, (_, c) => LETTERS[c])
    .replace(/\\(?:emph|textit|textbf|textsc|texttt|textrm|text|mathrm|mathbf)\s*(?=\{)/g, '')
    .replace(/\\([&%$#_{}])/g, (_, c) => (c === '{' ? '\u0001' : c === '}' ? '\u0002' : c))
    .replace(/---/g, '\u2014')
    .replace(/--/g, '\u2013')
    .replace(/~/g, ' ')
    .replace(/``|''/g, '"')
    .replace(/[{}$]/g, '')
    .replace(/\u0001/g, '{')
    .replace(/\u0002/g, '}')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseEntries(src: string): RawEntry[] {
  const entries: RawEntry[] = [];
  const strings: Record<string, string> = {};
  let i = 0;
  const lineAt = (pos: number) => src.slice(0, pos).split('\n').length;
  const fail = (msg: string, pos: number): never => {
    throw new Error(`publications.bib, line ${lineAt(pos)}: ${msg}`);
  };
  const space = () => {
    while (i < src.length) {
      if (/\s/.test(src[i])) i++;
      else if (src[i] === '%') while (i < src.length && src[i] !== '\n') i++;
      else break;
    }
  };

  // Reads one value and returns it with its own delimiters (raw) and without them (value).
  const readValue = (where: string): { raw: string; value: string } => {
    const start = i;
    let value = '';
    for (;;) {
      space();
      const open = i;
      if (src[i] === '{') {
        let depth = 0;
        do {
          if (src[i] === '\\') i++;
          else if (src[i] === '{') depth++;
          else if (src[i] === '}') depth--;
          i++;
          if (i > src.length) fail(`${where} opens a { that is never closed.`, open);
        } while (depth > 0);
        value += src.slice(open + 1, i - 1);
      } else if (src[i] === '"') {
        let depth = 0;
        i++;
        while (i < src.length && !(src[i] === '"' && depth === 0)) {
          if (src[i] === '\\') i++;
          else if (src[i] === '{') depth++;
          else if (src[i] === '}') depth--;
          i++;
        }
        if (i >= src.length) fail(`${where} opens a " that is never closed.`, open);
        value += src.slice(open + 1, i);
        i++;
      } else {
        const m = /^[^\s,}#%]+/.exec(src.slice(i));
        if (!m) return fail(`${where} has no value.`, open);
        i += m[0].length;
        value += strings[m[0].toLowerCase()] ?? m[0];
      }
      const end = i;
      space();
      if (src[i] === '#') {
        i++;
        continue;
      }
      return { raw: src.slice(start, end).trim(), value };
    }
  };

  while (i < src.length) {
    // Everything outside an entry is a comment, as in BibTeX itself, but "%" lines may mention "@".
    space();
    if (src[i] !== '@') {
      i++;
      continue;
    }
    const at = i;
    const head = /^@\s*([A-Za-z]+)\s*\{/.exec(src.slice(i));
    if (!head) {
      i++;
      continue;
    }
    const type = head[1].toLowerCase();
    i += head[0].length;

    if (type === 'comment' || type === 'preamble') {
      for (let depth = 1; depth > 0 && i < src.length; i++) {
        if (src[i] === '{') depth++;
        else if (src[i] === '}') depth--;
      }
      continue;
    }

    let key = '';
    if (type !== 'string') {
      space();
      const k = /^[^\s,{}=]+/.exec(src.slice(i));
      if (!k) fail(`this @${type} entry has no key. It should start like @${type}{devnath2026title,`, at);
      key = k![0];
      i += key.length;
      space();
      if (src[i] === ',') i++;
      else if (src[i] !== '}') fail(`a comma is missing after "${key}".`, i);
    }

    const fields: RawEntry['fields'] = [];
    for (;;) {
      space();
      if (src[i] === '}') {
        i++;
        break;
      }
      if (i >= src.length) fail(`"${key}" is missing its closing }.`, at);
      const n = /^([A-Za-z][\w:-]*)\s*=/.exec(src.slice(i));
      if (!n) fail(`could not read "${key}" here. Check for a missing comma or } just above.`, i);
      i += n![0].length;
      const name = n![1].toLowerCase();
      const v = readValue(`"${name}" in "${key || '@string'}"`);
      fields.push({ name, ...v });
      space();
      if (src[i] === ',') i++;
    }

    if (type === 'string') for (const f of fields) strings[f.name] = f.value;
    else entries.push({ type, key, line: lineAt(at), fields });
  }
  return entries;
}

// Splits on "and" outside braces, then reads "Last, First" and "First Last".
function parseAuthors(value: string): Author[] {
  const parts: string[] = [];
  let depth = 0;
  let current = '';
  for (const word of value.split(/(\s+)/)) {
    if (depth === 0 && word.toLowerCase() === 'and') {
      parts.push(current);
      current = '';
      continue;
    }
    for (const ch of word) depth += ch === '{' ? 1 : ch === '}' ? -1 : 0;
    current += word;
  }
  parts.push(current);
  return parts
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      if (/^\{[^{}]*\}$/.test(p)) return { first: '', last: plainText(p) };
      const bits = p.split(',').map((b) => plainText(b));
      if (bits.length >= 2) return { last: bits[0], first: bits.slice(1).reverse().join(' ').trim() };
      const words = plainText(p).split(' ');
      return { first: words.slice(0, -1).join(' '), last: words[words.length - 1] };
    });
}

function monthNumber(value: string): number {
  const v = value.trim().toLowerCase();
  const byName = MONTHS.indexOf(v.replace(/[^a-z]/g, '').slice(0, 3)) + 1;
  return byName || Math.min(Math.max(parseInt(v, 10) || 0, 0), 12);
}

function toBibtex(e: RawEntry): string {
  const kept = e.fields.filter((f) => !SITE_FIELDS.has(f.name));
  const width = Math.max(...kept.map((f) => f.name.length));
  const body = kept.map((f) => `  ${f.name.padEnd(width)} = ${f.raw.replace(/\s*\n\s*/g, ' ')}`).join(',\n');
  return `@${e.type}{${e.key},\n${body}\n}`;
}

export function parsePublications(src: string): Publication[] {
  const entries = parseEntries(src.replace(/\r\n?/g, '\n'));
  const seen = new Set<string>();

  const list = entries.map((e) => {
    const get = (...names: string[]) => {
      for (const n of names) {
        const f = e.fields.find((x) => x.name === n);
        if (f && f.value.trim()) return f.value.trim();
      }
      return '';
    };
    const fail = (msg: string): never => {
      throw new Error(`publications.bib, line ${e.line}: "${e.key}" ${msg}`);
    };

    if (seen.has(e.key)) fail('appears twice. Give one of them a different key.');
    seen.add(e.key);
    for (const need of ['title', 'author']) if (!get(need)) fail(`has no ${need}.`);
    const year = parseInt(get('year', 'date').match(/\d{4}/)?.[0] ?? '', 10);
    if (!year) fail('has no year.');

    const doi = get('doi').replace(/^https?:\/\/(dx\.)?doi\.org\//i, '');
    const venue = plainText(get('booktitle', 'journal', 'journaltitle', 'school', 'publisher', 'howpublished'));
    const arxiv =
      (/arxiv/i.test(get('archiveprefix', 'eprinttype')) && get('eprint')) ||
      /arxiv[:\s/]*(\d{4}\.\d{4,5})/i.exec(`${get('journal')} ${get('howpublished')}`)?.[1] ||
      '';
    const arxivUrl = arxiv ? `https://arxiv.org/abs/${arxiv}` : '';

    const resources = Object.entries(RESOURCE_FIELDS)
      .map(([name, label]) => ({ label, href: get(name) }))
      .filter((r) => r.href);
    for (const r of resources)
      if (!/^(https?:\/\/|\/)/.test(r.href)) fail(`has a ${r.label} link that does not start with https:// ("${r.href}").`);

    const paper = doi ? `https://doi.org/${doi}` : plainText(get('url'));
    if (paper && !/^https?:\/\//.test(paper)) fail(`has a url that does not start with https:// ("${paper}").`);
    if (arxivUrl && paper && !paper.includes('arxiv.org')) resources.unshift({ label: 'arXiv', href: arxivUrl });

    return {
      key: e.key,
      title: plainText(get('title')),
      authors: parseAuthors(get('author')),
      venue: venue || (arxiv ? 'arXiv preprint' : ''),
      place: plainText(get('address', 'location')),
      year,
      month: monthNumber(get('month')),
      note: plainText(get('note')),
      selected: /^(yes|true|1)$/i.test(get('selected')),
      url: paper || arxivUrl,
      resources,
      bibtex: toBibtex(e),
    };
  });

  return list
    .map((p, order) => ({ p, order }))
    .sort((a, b) => b.p.year - a.p.year || b.p.month - a.p.month || a.order - b.order)
    .map(({ p }) => p);
}
