import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = '4 stars. Tuna excellent, lap plush. Deducted one when the concierge stood up and took the entire suite to the bathroom.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
