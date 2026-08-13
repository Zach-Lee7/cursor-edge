# cursor-edge

A field manual for people who learned Cursor when it was Tab, ⌘K, and a chat sidebar — and then the product became an agent runtime.

Open the dashboard, set the year you started, and work the gaps. Checks stay in your browser.

**Not affiliated with Anysphere / Cursor.** Feature names and shortcuts are from public Cursor docs as of August 2026. When this page and the live docs disagree, trust [cursor.com/docs](https://cursor.com/docs) and [the changelog](https://cursor.com/changelog).

## Why this exists

Early Cursor was an editor with unusually good autocomplete. Current Cursor is:

- an **Agents Window** that runs many local, worktree, cloud, and SSH agents
- **Plan / Ask / Debug / Design** modes, not just Agent
- a compounding stack: **rules, AGENTS.md, skills, hooks, MCP, plugins, subagents**
- **cloud agents**, **automations**, **Bugbot**, iOS, Slack, GitHub `@cursor`, CLI, and an SDK

If you still paste diffs out of chat, you are leaving most of the product on the table. This repo is a working inventory, not a blog post.

## Run it

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

Static output is `dist/`. GitHub Pages, Netlify, or Cloudflare Pages: publish that folder. Vite is configured with a relative base, so it works as a project site.

## How to use the manual

1. Set **I started using Cursor in** in the left rail.
2. Open **Your gaps** — everything dated after that year you have not checked off.
3. Run the **7-day catch-up** instead of only reading.
4. Expand catalog rows for *why*, *how*, and *you are leaving this on the table if…*
5. `/` focuses search.

Source of truth for the copy is [`src/content.ts`](src/content.ts). Edit that file when Cursor ships something this page should absorb.

## GitHub

Repo: [github.com/Zach-Lee7/cursor-edge](https://github.com/Zach-Lee7/cursor-edge)

The Cursor GitHub App can be connected on this account so cloud agents and `@cursor` on issues/PRs work. That is a Cursor dashboard / GitHub settings concern, not something this static site does at runtime.
