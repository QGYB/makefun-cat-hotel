import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = '1 star. Took the free shuttle to the “spa.” Woke up missing two personal items. Lost and Found says I seem “calmer now.”';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), review, 'utf8');
