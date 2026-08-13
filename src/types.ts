export type Era = '2023' | '2024' | '2025' | '2026'

export type Started = '2023' | '2024' | '2025' | 'now'

export type Category =
  | 'surface'
  | 'mode'
  | 'agent'
  | 'context'
  | 'customize'
  | 'edit'
  | 'review'
  | 'cloud'
  | 'program'
  | 'team'

export type Feature = {
  id: string
  name: string
  category: Category
  leverage: 1 | 2 | 3 | 4 | 5
  appeared: Era
  what: string
  why: string
  how: string
  missedIf: string
  docs: string
  shortcut?: string
  files?: string[]
}

export type Workflow = {
  id: string
  rank: number
  title: string
  when: string
  steps: string[]
  related: string[]
}

export type TimelineItem = {
  id: string
  when: string
  era: Era
  title: string
  body: string
}

export type Habit = {
  id: string
  old: string
  now: string
}

export type Shortcut = {
  keys: string
  action: string
  context: string
}

export type FileRow = {
  thing: string
  where: string
}

export type Mode = {
  id: string
  name: string
  shortcut: string
  what: string
  useWhen: string
  trap: string
}

export type Plan = {
  name: string
  price: string
  note: string
}

export type BuiltinSkill = {
  slash: string
  does: string
}

export type Surface = {
  name: string
  open: string
  bestFor: string
}
