import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = '5 stars. Staff believes they rescued me. I have seen how they live. I let them keep the paperwork.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), review, 'utf8');
