import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = "1 star. Staff leaves the radio on 'so I won't be lonely'. It's a man discussing mortgages. Nine hours. I'm still lonely, and now I have views on fixed rates.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), review, 'utf8');
