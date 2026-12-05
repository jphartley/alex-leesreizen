// Small, capped lookups for /write-text fact checks. Prints short plain text, never whole pages.
// Usage: node scripts/research.mjs <command> ...   (run it with no arguments for the list)
// Needs Node 18+ (global fetch). No dependencies, no API keys, no model calls.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const UA = 'Mozilla/5.0 (compatible; alex-leesreizen-research/1.0)';
const [command, ...rest] = process.argv.slice(2);
const flags = Object.fromEntries(rest.filter(a => a.startsWith('--')).map(a => { const [k, ...v] = a.slice(2).split('='); return [k, v.length ? v.join('=') : true]; }));
const args = rest.filter(a => !a.startsWith('--'));
const max = Number(flags.max) || 2500;
const lang = flags.lang || 'en';

const USAGE = `Commands (all output is capped; --max=N sets the character cap, default ${max}):
  find "<query>" [--lang=en|nl] [--n=5]       Wikipedia search: titles and snippets
  wiki "<Title>" [--lang=en|nl]               section list + intro
       [--section=Name]                       text of one section (and its subsections)
       [--grep=term,term]                     only the sentences that mention a term
       [--refs]                               the pages Wikipedia cites (use these as independent sources)
  papers "<query>" [--n=5]                    scholarly works with abstracts (OpenAlex)
  page <url> [--grep=term,term]               any web page as plain text (some sites answer 403)
  web "<query>" [--n=8]                       general web search (Brave); results are links, then use "page"`;

// Node's fetch uses its own certificate list and fails behind some corporate proxies; curl uses the system's.
// So try fetch first and fall back to curl on a network or certificate error (HTTP errors are final).
const curl = async (url, as) => {
  const { stdout } = await promisify(execFile)('curl', ['-sSL', '--max-time', '15', '-A', UA, '-w', '\n%{http_code}', url], { maxBuffer: 20e6 });
  const status = Number(stdout.slice(stdout.lastIndexOf('\n') + 1)), body = stdout.slice(0, stdout.lastIndexOf('\n'));
  if (status >= 400) throw new Error(`${status} for ${url}`);
  return as === 'json' ? JSON.parse(body) : body;
};
const get = async (url, as = 'text') => {
  let res;
  try { res = await fetch(url, { headers: { 'user-agent': UA, accept: as === 'json' ? 'application/json' : 'text/html,*/*' }, signal: AbortSignal.timeout(15000), redirect: 'follow' }); }
  catch { return curl(url, as); }
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return as === 'json' ? res.json() : res.text();
};
const cap = (text, n = max) => text.length > n ? `${text.slice(0, n).trimEnd()}\n… [cut at ${n} characters; use --section, --grep or --max]` : text;
const strip = html => html.replace(/<(script|style|noscript|svg|nav|header|footer|form)[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<(br|\/p|\/div|\/li|\/h\d|\/tr)\b[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
const sentences = text => text.split(/(?<=[.!?])\s+(?=[A-Z0-9"'(])|\n+/).map(s => s.trim()).filter(s => s.length > 20);
const grep = (text, terms) => {
  const list = String(terms).split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
  const hits = sentences(text).filter(s => list.some(t => s.toLowerCase().includes(t)));
  return hits.length ? hits.map(s => `- ${s}`).join('\n') : `(no sentence mentions: ${list.join(', ')})`;
};

const commands = {
  async find() {
    const q = args.join(' '), n = Number(flags.n) || 5;
    const data = await get(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srlimit=${n}&format=json&srsearch=${encodeURIComponent(q)}`, 'json');
    for (const r of data.query.search) console.log(`${r.title} (${r.wordcount} words)\n  ${strip(r.snippet)}`);
    if (!data.query.search.length) console.log('(no results)');
  },
  async wiki() {
    const title = args.join(' ');
    const base = `https://${lang}.wikipedia.org/w/api.php?format=json&redirects=1&titles=${encodeURIComponent(title)}`;
    if (flags.refs) {
      const data = await get(`https://${lang}.wikipedia.org/w/api.php?action=parse&format=json&redirects=1&prop=externallinks&page=${encodeURIComponent(title)}`, 'json');
      const skip = /(wikipedia|wikimedia|wikidata|mediawiki|wikisource|wikiquote|wikibooks)\.org|web\.archive\.org|worldcat\.org|isbnsearch|google\.com\/books|books\.google/i;
      const links = [...new Set(data.parse.externallinks.filter(u => !skip.test(u)))];
      console.log(`${links.length} cited pages outside Wikipedia for "${data.parse.title}" (first 40):\n${links.slice(0, 40).join('\n')}`);
      return;
    }
    const data = await get(`${base}&action=query&prop=extracts&explaintext=1`, 'json');
    const page = Object.values(data.query.pages)[0];
    if (page.missing !== undefined) { console.log(`No ${lang}.wikipedia.org page called "${title}". Try: find "${title}"`); return; }
    const text = page.extract, head = `${page.title}: https://${lang}.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`;
    // Split on "== Heading ==" lines; the part before the first heading is the intro.
    const parts = [{ name: '(intro)', text: '' }];
    for (const line of text.split('\n')) {
      const m = line.match(/^(=+)\s*(.+?)\s*=+$/);
      if (m) parts.push({ name: m[2], level: m[1].length, text: '' }); else parts.at(-1).text += `${line}\n`;
    }
    if (flags.grep) { console.log(`${head}\n${cap(grep(text, flags.grep))}`); return; }
    if (flags.section) {
      const want = String(flags.section).toLowerCase(), i = parts.findIndex(p => p.name.toLowerCase() === want) >= 0 ? parts.findIndex(p => p.name.toLowerCase() === want) : parts.findIndex(p => p.name.toLowerCase().includes(want));
      if (i < 0) { console.log(`${head}\nNo section "${flags.section}". Sections: ${parts.map(p => p.name).join(' | ')}`); return; }
      const out = [parts[i]];
      for (let k = i + 1; k < parts.length && parts[k].level > parts[i].level; k++) out.push(parts[k]);
      console.log(`${head}\n${cap(out.map(p => `${p.level ? `${'#'.repeat(p.level)} ${p.name}\n` : ''}${p.text.trim()}`).join('\n\n'))}`);
      return;
    }
    // Size of a section = its own text plus its subsections.
    const size = i => { let n = parts[i].text.length; if (!i) return n; for (let k = i + 1; k < parts.length && (parts[k].level ?? 0) > (parts[i].level ?? 1); k++) n += parts[k].text.length; return n; };
    const list = parts.map((p, i) => ({ p, i })).filter(({ p }) => !p.level || p.level === 2).map(({ p, i }) => `${p.name} (${size(i)})`).join(' | ');
    console.log(`${head}\nSections (characters): ${list}\n\n${cap(parts[0].text.trim())}`);
  },
  async papers() {
    const q = args.join(' '), n = Number(flags.n) || 5;
    const data = await get(`https://api.openalex.org/works?search=${encodeURIComponent(q)}&per-page=${n}&select=title,publication_year,doi,cited_by_count,abstract_inverted_index,primary_location`, 'json');
    for (const w of data.results) {
      const words = []; for (const [word, at] of Object.entries(w.abstract_inverted_index ?? {})) for (const i of at) words[i] = word;
      const venue = w.primary_location?.source?.display_name;
      console.log(`${w.title} (${w.publication_year}${venue ? `, ${venue}` : ''}, cited ${w.cited_by_count}x)\n  ${w.doi ?? '(no DOI)'}\n  ${words.length ? cap(words.join(' '), 450) : '(no abstract)'}`);
    }
    if (!data.results.length) console.log('(no results)');
  },
  async page() {
    const html = await get(args[0]);
    const text = strip(html);
    console.log(`${args[0]} (${text.length} characters of text)\n${cap(flags.grep ? grep(text, flags.grep) : text)}`);
  },
  async web() {
    const q = args.join(' '), n = Number(flags.n) || 8;
    const html = await get(`https://search.brave.com/search?q=${encodeURIComponent(q)}`);
    const blocks = html.split(/<div class="snippet [^"]*"/).slice(1);
    let shown = 0;
    for (const b of blocks) {
      const url = b.match(/href="(https?:\/\/[^"]+)"/)?.[1];
      const title = strip(b.match(/search-snippet-title[^>]*>([\s\S]*?)<\/div>/)?.[1] ?? '');
      const desc = strip(b.match(/generic-snippet[^>]*>([\s\S]*?)<\/div>\s*<\/div>/)?.[1] ?? '');
      if (!url || !title || /brave\.com/.test(url)) continue;
      console.log(`${title}\n  ${url}\n  ${cap(desc, 220)}`);
      if (++shown >= n) break;
    }
    if (!shown) console.log('(no results parsed; Brave may have changed its layout or asked for a check. Use find, papers or page instead.)');
  },
};

if (!commands[command]) { console.log(USAGE); process.exit(command ? 1 : 0); }
try { await commands[command](); }
catch (e) { console.log(`${command} failed: ${e.message}`); process.exit(1); }
