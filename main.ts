import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = '2 stars. Human provides turndown service. Screamed at the mouse I left on the pillow. Fine. Next time I won’t tip.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
