// Still Packed From June — submission for u-mellow-orca-60-1687-one-line-from-your-suitcase-9af31c1d.
// The suitcase inventories both the trip and the avoidance.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'You packed me for a new life in June, never unpacked, and now I hold three shirts, one charger, and all your postponed decisions.';

const cap = 160;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
