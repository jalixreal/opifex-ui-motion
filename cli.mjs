#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PRESETS, findPreset } from './presets.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = __dirname;
const [cmd, arg] = process.argv.slice(2);

if (!cmd || cmd === 'help' || cmd === '--help') {
  console.log(`
⚡ opifex-ui-motion — 30 drop-in physics motions, shaders & micro-SFX for coding agents

Usage:
  opifex-ui-motion list              List all 30 presets by category
  opifex-ui-motion add <preset-id>   Write preset CSS/JS snippet into ./opifex-motion/
  opifex-ui-motion init              Install SKILL.md into .agents/skills/opifex-ui-motion/
`);
  process.exit(0);
}

if (cmd === 'list') {
  const byCat = {};
  for (const p of PRESETS) (byCat[p.category] ||= []).push(p);
  for (const [cat, items] of Object.entries(byCat)) {
    console.log(`\n[${cat.toUpperCase()}] (${items.length})`);
    for (const it of items) console.log(`  - ${it.id.padEnd(20)} ${it.summary}`);
  }
  console.log(`\nTotal: ${PRESETS.length} presets · https://opifex.com.tr`);
  process.exit(0);
}

if (cmd === 'add') {
  const preset = findPreset(arg);
  if (!preset) {
    console.error(`Preset not found: "${arg}". Run "opifex-ui-motion list" to see all 30 presets.`);
    process.exit(1);
  }
  const outDir = path.resolve(process.cwd(), 'opifex-motion');
  fs.mkdirSync(outDir, { recursive: true });
  if (preset.css) {
    const cssPath = path.join(outDir, `${preset.id}.css`);
    fs.writeFileSync(cssPath, preset.css + '\n', 'utf8');
    console.log(`✓ Created ${path.relative(process.cwd(), cssPath)}`);
  }
  if (preset.js) {
    const jsPath = path.join(outDir, `${preset.id}.js`);
    fs.writeFileSync(jsPath, preset.js + '\n', 'utf8');
    console.log(`✓ Created ${path.relative(process.cwd(), jsPath)}`);
  }
  process.exit(0);
}

if (cmd === 'init') {
  const target = path.resolve(process.cwd(), '.agents', 'skills', 'opifex-ui-motion');
  fs.mkdirSync(target, { recursive: true });
  fs.copyFileSync(path.join(pkgRoot, 'SKILL.md'), path.join(target, 'SKILL.md'));
  console.log(`✓ Installed Opifex UI Motion skill into ${path.relative(process.cwd(), target)}/SKILL.md`);
  process.exit(0);
}

console.error(`Unknown command: "${cmd}". Run "opifex-ui-motion help".`);
process.exit(1);
