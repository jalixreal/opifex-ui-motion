---
name: opifex-ui-motion
description: Drop-in physics motions, cursor-tracked spotlights, kinetic typography, WebGL shaders, and Web Audio micro-SFX for web and Electron UIs. Use whenever a user wants Linear/Apple/Awwwards-level motion craft instead of static generic AI interfaces.
---

# Opifex UI Motion — Agent Motion Choreography Skill

Stop shipping static, flat AI-generated interfaces. Use this skill and the `opifex-ui-motion` catalog (30 zero-dependency presets) to add purposeful, GPU-accelerated motion, lighting, and tactile audio feedback.

## Core Motion Rules (Always Enforce)

1. **GPU-Only Properties:** Animate only `transform`, `opacity`, `clip-path`, and CSS custom properties (`--mx`, `--my`). Never animate `width`, `height`, `top`, `left`, or `box-shadow` in scroll/pointer loops.
2. **Spring & Natural Easing:** Never use `linear` for UI state changes. Use:
   - Crisp snap: `cubic-bezier(0.22, 1, 0.36, 1)` (220–450ms)
   - Tactile press: `scale(0.97)` on `:active` (100ms)
   - Modal/drawer entrance: `cubic-bezier(0.16, 1, 0.3, 1)` (320ms)
3. **One Hero Moment + Quiet Micro-Interactions:** Pick 1 centerpiece effect (e.g., `webgl-aurora` or `kinetic-split`) and pair it with 2–3 restrained tactile details (`spotlight-card`, `magnetic-button`, `sfx-click`). Never stack 6 loud effects on one screen.
4. **Always Respect Accessibility:** Wrap non-essential motion in `@media (prefers-reduced-motion: reduce)` so reduced-motion users get clean instant transitions.
5. **Zero External Bloat:** Every preset in `src/presets.mjs` works in vanilla HTML/CSS/JS, React, Next.js, Vue, Svelte, or Electron with **zero runtime dependencies**.

## CLI & MCP Usage

- List all 30 presets: `npx opifex-ui-motion list`
- Add a preset to current project: `npx opifex-ui-motion add spotlight-card`
- Install skill & motion tokens: `npx opifex-ui-motion init`
- Run MCP server: `npx opifex-ui-motion-mcp` (tools: `list_presets`, `search_presets`, `get_preset`, `get_motion_rules`)

## Preset Categories (30 Built-In)

- **Physics & Cursor (6):** `magnetic-button`, `holo-tilt`, `spring-press`, `cursor-follower`, `inertia-drag`, `dock-magnify`
- **Cards & Surfaces (6):** `spotlight-card`, `specular-border`, `liquid-glass`, `bento-reveal`, `glow-beam`, `depth-stack`
- **Kinetic Typography (6):** `kinetic-split`, `cipher-scramble`, `blur-reveal`, `gradient-sweep`, `ticker-marquee`, `count-up`
- **WebGL & Canvas Shaders (6):** `webgl-aurora`, `dot-matrix-wave`, `starfield-warp`, `noise-grain`, `mesh-gradient`, `radar-pulse`
- **Micro-SFX Audio (6):** `sfx-click`, `sfx-hover`, `sfx-pop`, `sfx-whoosh`, `sfx-success`, `sfx-toggle`
