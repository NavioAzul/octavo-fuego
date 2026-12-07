import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

/**
 * The canonical host is `www.octavofuego.com`: astro.config.mjs sets `site` to
 * it, the sitemap emits it, and Vercel 308-redirects the apex to it.
 *
 * A hardcoded apex URL in source makes every page declare a canonical that
 * redirects back to itself, which burns crawl budget and muddies consolidation.
 * This test keeps that from creeping back in.
 *
 * The forbidden value is built from fragments so this file does not match itself.
 */
const FORBIDDEN = 'https://' + 'octavofuego.com';

const SCAN_ROOTS = ['src/components', 'src/layouts', 'src/pages', 'src/lib'];
const EXTENSIONS = new Set(['.astro', '.ts', '.tsx']);

function walk(dir: string, out: string[] = []): string[] {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      walk(full, out);
    } else if (EXTENSIONS.has(extname(full))) {
      out.push(full);
    }
  }
  return out;
}

describe('canonical host', () => {
  it('no source file hardcodes the apex URL instead of www', () => {
    const offenders: string[] = [];

    for (const root of SCAN_ROOTS) {
      for (const file of walk(root)) {
        if (file.endsWith('canonical.test.ts')) continue;
        const content = readFileSync(file, 'utf8');
        if (content.includes(FORBIDDEN)) offenders.push(file);
      }
    }

    expect(offenders, `Use https://www.octavofuego.com in: ${offenders.join(', ')}`).toEqual([]);
  });
});
