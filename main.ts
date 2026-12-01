import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const bio = "Single robot vacuum. I bump into furniture, but that sock I ate? Deliberate. Now you have an excuse to come over.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), bio, 'utf8');
