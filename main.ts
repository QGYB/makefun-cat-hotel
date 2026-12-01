import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const review = '5 stars. Staff got the flu: three days horizontal, warm and going nowhere. Finally the service I was promised. Praying for a relapse.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
