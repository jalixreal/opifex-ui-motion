#!/usr/bin/env node
// Zero-dependency MCP Server (JSON-RPC 2.0 over stdio) for opifex-ui-motion
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';
import { PRESETS, findPreset, searchPresets } from './presets.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const skillText = fs.readFileSync(path.resolve(__dirname, 'SKILL.md'), 'utf8');

const TOOLS = [
  {
    name: 'list_presets',
    description: 'List all 30 Opifex UI Motion presets with category and summary.',
    inputSchema: { type: 'object', properties: { category: { type: 'string' } } },
  },
  {
    name: 'search_presets',
    description: 'Search Opifex UI Motion presets by keyword (e.g. "magnetic", "shader", "audio", "text").',
    inputSchema: { type: 'object', properties: { query: { type: 'string' } }, required: ['query'] },
  },
  {
    name: 'get_preset',
    description: 'Return full zero-dependency CSS and JS source code for a specific preset id.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] },
  },
  {
    name: 'get_motion_rules',
    description: 'Return the Opifex UI Motion choreography guidelines and accessibility rules.',
    inputSchema: { type: 'object', properties: {} },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  if (!line.trim()) return;
  let req;
  try { req = JSON.parse(line); } catch { return; }
  const { id, method, params } = req;

  if (method === 'initialize') {
    return send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'opifex-ui-motion', version: '1.0.0' },
      },
    });
  }
  if (method === 'tools/list') {
    return send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
  }
  if (method === 'tools/call') {
    const name = params?.name;
    const args = params?.arguments || {};
    let text = '';
    if (name === 'list_presets') {
      const list = args.category ? PRESETS.filter((p) => p.category === args.category) : PRESETS;
      text = JSON.stringify(list.map(({ id, name, category, summary }) => ({ id, name, category, summary })), null, 2);
    } else if (name === 'search_presets') {
      text = JSON.stringify(searchPresets(args.query).map(({ id, name, category, summary }) => ({ id, name, category, summary })), null, 2);
    } else if (name === 'get_preset') {
      const p = findPreset(args.id);
      text = p ? JSON.stringify(p, null, 2) : `Preset "${args.id}" not found.`;
    } else if (name === 'get_motion_rules') {
      text = skillText;
    } else {
      return send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Unknown tool: ${name}` } });
    }
    return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text }] } });
  }
});
