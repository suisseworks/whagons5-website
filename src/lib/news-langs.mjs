// Languages that have at least one visible "What's new" release, from
// content/news/<lang>/*.mdx. The footer and blog index link to the section
// only once it has something published (or when NEWS_DRAFTS=1 for previews).
import fs from 'node:fs';
import path from 'node:path';

export function newsLangs(root = process.cwd(), showDrafts = process.env.NEWS_DRAFTS === '1') {
  const langs = [];
  for (const lang of ['es', 'en']) {
    const dir = path.join(root, 'content', 'news', lang);
    if (!fs.existsSync(dir)) continue;
    const visible = fs.readdirSync(dir).filter((file) => file.endsWith('.mdx')).some((file) => {
      const source = fs.readFileSync(path.join(dir, file), 'utf8');
      const frontmatter = (source.match(/^---\r?\n([\s\S]*?)\r?\n---/) || [])[1] || '';
      return showDrafts || !/^draft:\s*true\s*$/m.test(frontmatter);
    });
    if (visible) langs.push(lang);
  }
  return langs;
}
