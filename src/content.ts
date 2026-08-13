import type { BuiltinSkill, Surface } from './types'
import { BUILTIN_SKILLS } from './data/content'

export { CATEGORIES, FEATURES as features } from './data/features'
export {
  FILES as files,
  HABITS as habits,
  MODES as modes,
  PLANS as plans,
  SHORTCUTS as shortcuts,
  TIMELINE as timeline,
  WORKFLOWS as workflows,
} from './data/content'

export const GITHUB = 'https://github.com/Zach-Lee7/cursor-edge'
export const DOCS = 'https://cursor.com/docs'
export const CHANGELOG = 'https://cursor.com/changelog'
export const MARKETPLACE = 'https://cursor.com/marketplace'
export const CUSTOMIZE_DOCS = 'https://cursor.com/docs/customize-cursor'

const SKILL_DOES: Record<string, string> = {
  '/automate': 'Author a cloud automation from a plain-language workflow.',
  '/babysit': 'Watch a PR: comments, conflicts, failing checks, follow-ups.',
  '/canvas': 'Build an interactive artifact beside the chat.',
  '/create-hook': 'Add a lifecycle hook and update hooks.json.',
  '/create-rule': 'Write a scoped .mdc rule.',
  '/create-skill': 'Scaffold a SKILL.md package.',
  '/create-subagent': 'Define a custom subagent.',
  '/cursor-blame': 'Investigate which prompt produced an AI change.',
  '/loop': 'Re-run a prompt or skill on an interval.',
  '/migrate-to-skills': 'Convert dynamic rules and slash commands into skills.',
  '/review': 'Pick and run the right review agent.',
  '/review-bugbot': 'Bug-oriented review.',
  '/review-security': 'Security-oriented review.',
  '/sdk': 'Help building on @cursor/sdk / cursor-sdk.',
  '/shell': 'Run the following text as a literal shell command.',
  '/split-to-prs': 'Slice a large change into reviewable PRs.',
  '/statusline': 'Configure the CLI status line.',
  '/update-cli-config': 'Edit ~/.cursor/cli-config.json.',
  '/update-cursor-settings': 'Find and change the right setting.',
}

export const skills: BuiltinSkill[] = [
  ...BUILTIN_SKILLS.map((slash) => ({
    slash,
    does: SKILL_DOES[slash] ?? 'Built-in Agent skill.',
  })),
  { slash: '/worktree', does: 'Continue this chat in an isolated git checkout.' },
  { slash: '/best-of-n', does: 'Run the same task across models in isolated worktrees.' },
  { slash: '/agent-review', does: 'Review local changes vs main.' },
  { slash: '/in-cloud', does: 'Hand a subtask to a cloud subagent.' },
  { slash: '/plan', does: 'Switch to Plan (also Shift+Tab).' },
  { slash: '/ask', does: 'Switch to Ask.' },
]

export const surfaces: Surface[] = [
  {
    name: 'Agents Window',
    open: '⌘⇧P → Open Agents Window',
    bestFor: 'Dispatching and reviewing many agents; Design Mode; cloud handoff',
  },
  {
    name: 'Classic IDE',
    open: '⌘⇧P → Open IDE',
    bestFor: 'LSPs, extensions, dense file work, Tab, ⌘K',
  },
  {
    name: 'Web',
    open: 'cursor.com/agents',
    bestFor: 'Any browser, Android PWA, sharing a run',
  },
  {
    name: 'iPhone / iPad',
    open: 'Cursor app (paid)',
    bestFor: 'Inbox, PR review, markup, steering cloud agents',
  },
  {
    name: 'CLI',
    open: '`agent` after cursor.com/install',
    bestFor: 'SSH, tmux, scripts, CI',
  },
  {
    name: 'Slack',
    open: '@cursor',
    bestFor: 'Requests that are already a thread',
  },
  {
    name: 'GitHub',
    open: '@cursor on issue/PR',
    bestFor: 'Review comments that should become patches',
  },
  {
    name: 'Linear',
    open: '@cursor / automations',
    bestFor: 'Ticket-native kickoff',
  },
  {
    name: 'SDK',
    open: '@cursor/sdk · cursor-sdk',
    bestFor: 'Your own products and internal agents',
  },
]

export const week: { day: string; title: string; do: string }[] = [
  {
    day: 'Day 1',
    title: 'Change the surface',
    do: 'Open Agents Window. Run one real task there. Bookmark cursor.com/agents. Open Customize and see what is already on.',
  },
  {
    day: 'Day 2',
    title: 'Modes',
    do: 'Plan a non-trivial change. Debug one real bug with instrumentation. Use Ask once on a module you do not know.',
  },
  {
    day: 'Day 3',
    title: 'Compound',
    do: 'Write AGENTS.md. Convert one repeated prompt to a rule or skill. Disable one unused MCP. Glance at the context ring.',
  },
  {
    day: 'Day 4',
    title: 'Parallel',
    do: '/worktree a risky change. Start a second agent on something independent. Try /best-of-n on a gnarly function.',
  },
  {
    day: 'Day 5',
    title: 'Cloud',
    do: 'Set up the cloud environment until tests run. Kick off one cloud agent from GitHub or Slack. Watch artifacts instead of pulling.',
  },
  {
    day: 'Day 6',
    title: 'Review factory',
    do: 'Turn on Bugbot. Run /agent-review or /review-bugbot locally. /babysit a PR. Add .cursor/BUGBOT.md if you have house nits.',
  },
  {
    day: 'Day 7',
    title: 'Unattended',
    do: '/automate one thing you did manually this week. Install the CLI (`agent`). Skim cursor.com/changelog.',
  },
]
