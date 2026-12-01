import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = '1 star. Checked out via the window. Staff put my face on every lamppost with a reward. Turned myself in at dinner. They cried and paid nothing.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), review, 'utf8');
