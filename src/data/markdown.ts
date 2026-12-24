// Turns a post in src/blog into the page shown on the site.
// The file name is its address: cods-2026.md becomes /blog/cods-2026/.
import { imageSizeFromFile } from 'image-size/fromFile';
import { Marked } from 'marked';

export interface Post {
  slug: string;
  title: string;
  /** As written in the file, such as 2026-12-25. */
  date: string;
  dateText: string;
  minutes: number;
  summary: string;
  cover: string;
  html: string;
}

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const parsePost = async (slug: string, source: string): Promise<Post> => {
  const parts = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
  if (!parts) throw new Error(`${slug}.md: start the file with title, date, summary and cover between two --- lines`);
  const [, head, body] = parts;

  const field = (name: string) => {
    const value = new RegExp(`^${name}:(.*)$`, 'm').exec(head)?.[1].trim();
    if (!value) throw new Error(`${slug}.md: "${name}" is missing at the top of the file`);
    return value;
  };

  const date = field('date');
  const day = new Date(`${date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(day.getTime()))
    throw new Error(`${slug}.md: write the date like 2026-12-25, not "${date}"`);

  const folder = `/blog/${slug}/`;
  const photoSize = (file: string) =>
    imageSizeFromFile(`public${folder}${file}`).catch(() => {
      throw new Error(`${slug}.md: can't find the photo public${folder}${file}`);
    });
  const cover = field('cover');
  await photoSize(cover);

  const marked = new Marked({
    async: true,
    // Photo sizes go on the page so the text doesn't jump while photos load.
    async walkTokens(token) {
      if (token.type === 'image') Object.assign(token, { size: await photoSize(token.href) });
    },
    renderer: {
      paragraph({ tokens }) {
        return tokens.every((t) => t.type === 'image') && this.parser.parseInline(tokens);
      },
      image({ href, title, text, ...token }) {
        const { width, height } = (token as unknown as { size: { width: number; height: number } }).size;
        const caption = title ? `<figcaption>${escape(title)}</figcaption>` : '';
        return `<figure><img src="${folder}${escape(href)}" alt="${escape(text)}" width="${width}" height="${height}" loading="lazy" decoding="async">${caption}</figure>\n`;
      },
      link({ href, tokens }) {
        const outside = /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${escape(href)}"${outside}>${this.parser.parseInline(tokens)}</a>`;
      },
    },
  });

  return {
    slug,
    title: field('title'),
    date,
    dateText: day.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
    minutes: Math.max(1, Math.round(body.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').split(/\s+/).length / 200)),
    summary: field('summary'),
    cover: folder + cover,
    html: await marked.parse(body),
  };
};
