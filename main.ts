// Writes the entry line to entry.txt
const fs = require('node:fs');
const path = require('node:path');
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), "I'm not empty. I'm just resting my eyes. You ate the last pudding at 11:47.");
