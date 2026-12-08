<div align="center">

# ⚡ opifex-ui-motion

**Stop shipping static AI-slop UIs. Give your coding agent 30 drop-in physics motions, WebGL/Canvas shaders &amp; synthesized Web Audio micro-SFX in one command.**

[![Live Playground](https://img.shields.io/badge/Live-Playground-7C6CFF?style=for-the-badge)](https://jalixreal.github.io/opifex-ui-motion/)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-38BDF8?style=for-the-badge)](#)
[![MCP Ready](https://img.shields.io/badge/MCP-Server%20Included-3DDC97?style=for-the-badge)](#mcp-server)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

<br />

<a href="https://jalixreal.github.io/opifex-ui-motion/">
  <img src="preview.svg" alt="Opifex UI Motion Showcase" width="100%" />
</a>

**[▶ Try the Live Interactive Playground](https://jalixreal.github.io/opifex-ui-motion/)** · **[Opifex Technologies](https://opifex.com.tr)**

</div>

---

## Why `opifex-ui-motion`?

Most AI coding agents (Claude Code, Cursor, Antigravity, Codex, Windsurf) default to flat, lifeless cards and jarring linear transitions. `opifex-ui-motion` gives your agent:

- **30 zero-dependency presets** across Physics, Surfaces, Kinetic Typography, Shaders, and Web Audio Micro-SFX.
- **Universal AI Agent Skill (`SKILL.md` + `plugin.json`)** enforcing GPU-only transforms, spring easings, and `prefers-reduced-motion`.
- **Built-in stdio MCP Server** (`mcp.mjs`) so your agent can search and pull exact CSS/JS code on demand.
- **Drop-in CLI** (`cli.mjs`) that works with vanilla HTML/CSS/JS, React, Next.js, Vue, Svelte, and Electron.

---

## Quick Start

### 1. Install the Agent Skill into your repo
```bash
node cli.mjs init
# or via npx once published:
npx opifex-ui-motion init
```

### 2. List or Add any of the 30 Presets
```bash
npx opifex-ui-motion list
npx opifex-ui-motion add spotlight-card
npx opifex-ui-motion add magnetic-button
npx opifex-ui-motion add sfx-click
```

### 3. Connect as an MCP Server (Claude Code / Cursor / Antigravity)
```json
{
  "mcpServers": {
    "opifex-ui-motion": {
      "command": "node",
      "args": ["./mcp.mjs"]
    }
  }
}
```

Exposed MCP tools: `list_presets`, `search_presets`, `get_preset`, `get_motion_rules`.

---

## 30 Built-In Presets

| Category | Presets |
| :--- | :--- |
| **Physics & Cursor (6)** | `magnetic-button`, `holo-tilt`, `spring-press`, `cursor-follower`, `inertia-drag`, `dock-magnify` |
| **Cards & Surfaces (6)** | `spotlight-card`, `specular-border`, `liquid-glass`, `bento-reveal`, `glow-beam`, `depth-stack` |
| **Kinetic Typography (6)** | `kinetic-split`, `cipher-scramble`, `blur-reveal`, `gradient-sweep`, `ticker-marquee`, `count-up` |
| **WebGL & Shaders (6)** | `webgl-aurora`, `dot-matrix-wave`, `starfield-warp`, `noise-grain`, `mesh-gradient`, `radar-pulse` |
| **Micro-SFX Audio (6)** | `sfx-click`, `sfx-hover`, `sfx-pop`, `sfx-whoosh`, `sfx-success`, `sfx-toggle` |

---

## License

MIT © 2026 [Opifex Technologies](https://opifex.com.tr/)
