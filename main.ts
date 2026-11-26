// Tactile details like a cold thumb on a lapel anchor the sudden realization in immediate physical reality.
// The tactile friction of a cold thumb against a wool lapel grounds the fleeting sense of wonder in immediate bodily awareness.
// The closing image of the morning resting heavily in the jaw captures the physical weight of time and lands the surprise with quiet resonance.
import * as fs from 'node:fs';
import * as path from 'node:path';

const entryText = 'The elevator mirror catches your cold thumb buttoning a wool lapel, surprised by how much of the morning is already heavy in your jaw.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), entryText, 'utf8');
