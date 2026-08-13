import { useEffect, useMemo, useState } from 'react'
import {
  CATEGORIES,
  CHANGELOG,
  CUSTOMIZE_DOCS,
  DOCS,
  GITHUB,
  MARKETPLACE,
  features,
  files,
  habits,
  modes,
  plans,
  shortcuts,
  skills,
  surfaces,
  timeline,
  week,
  workflows,
} from './content'
import { likelyMissed, nextEdge, useHashView, useProgress } from './progress'
import type { Category, Feature, Started } from './types'

const VIEWS = [
  { id: 'overview', label: 'Overview' },
  { id: 'shift', label: 'Mental shift' },
  { id: 'week', label: '7-day catch-up' },
  { id: 'gap', label: 'Your gaps' },
  { id: 'catalog', label: 'Capability catalog' },
  { id: 'modes', label: 'Modes' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'stack', label: 'Files & skills' },
  { id: 'shortcuts', label: 'Shortcuts' },
  { id: 'timeline', label: 'What you missed' },
  { id: 'stay', label: 'Stay current' },
] as const

const VIEW_IDS = VIEWS.map((v) => v.id)

const STARTED: { id: Started; label: string }[] = [
  { id: '2023', label: '2023' },
  { id: '2024', label: '2024' },
  { id: '2025', label: '2025' },
  { id: 'now', label: 'Recent' },
]

function searchHay(f: Feature) {
  return [f.name, f.what, f.why, f.how, f.missedIf, f.category, f.shortcut, ...(f.files ?? [])]
    .join(' ')
    .toLowerCase()
}

export default function App() {
  const { view, go } = useHashView(VIEW_IDS, 'overview')
  const { progress, setStarted, toggle, isAdopted, reset } = useProgress()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<Category | 'all'>('all')
  const [open, setOpen] = useState<string | null>(null)

  const query = q.trim().toLowerCase()

  const filtered = useMemo(() => {
    return features.filter((f) => {
      if (cat !== 'all' && f.category !== cat) return false
      if (!query) return true
      return searchHay(f).includes(query)
    })
  }, [cat, query])

  const adoptedCount = progress.adopted.filter((id) => features.some((f) => f.id === id)).length
  const pct = Math.round((adoptedCount / features.length) * 100)
  const missed = features.filter(
    (f) => likelyMissed(f.appeared, progress.started) && !isAdopted(f.id),
  )
  const next = nextEdge(features, progress.adopted, progress.started, 5)
  const high = features.filter((f) => f.leverage >= 5 && !isAdopted(f.id))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault()
        document.getElementById('search')?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (query) go('catalog')
  }, [query, go])

  return (
    <div className="shell">
      <aside className="rail">
        <a className="brand" href="#overview" onClick={() => go('overview')}>
          <span className="brand-mark">ce</span>
          <span>
            <strong>cursor-edge</strong>
            <em>field manual</em>
          </span>
        </a>

        <div className="meter">
          <div className="meter-top">
            <span>Adopted</span>
            <b>
              {adoptedCount}/{features.length}
            </b>
          </div>
          <div className="bar" aria-hidden="true">
            <i style={{ width: `${pct}%` }} />
          </div>
          <p className="hint">Checks save in this browser.</p>
        </div>

        <label className="sr" htmlFor="search">
          Search
        </label>
        <input
          id="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search  /"
          autoComplete="off"
        />

        <nav>
          {VIEWS.map((v) => (
            <button
              key={v.id}
              className={view === v.id ? 'on' : ''}
              onClick={() => go(v.id)}
              type="button"
            >
              {v.label}
              {v.id === 'gap' && missed.length > 0 ? <span>{missed.length}</span> : null}
            </button>
          ))}
        </nav>

        <div className="era">
          <p>I started using Cursor in</p>
          <div className="seg">
            {STARTED.map((s) => (
              <button
                key={s.id}
                type="button"
                className={progress.started === s.id ? 'on' : ''}
                onClick={() => setStarted(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <a className="ext" href={GITHUB}>
          github.com/Zach-Lee7
        </a>
      </aside>

      <main>
        {view === 'overview' && (
          <Overview
            pct={pct}
            adoptedCount={adoptedCount}
            next={next}
            high={high}
            missed={missed.length}
            started={progress.started}
            onOpen={(id) => {
              setOpen(id)
              go('catalog')
            }}
            go={go}
          />
        )}
        {view === 'shift' && <Shift />}
        {view === 'week' && <Week />}
        {view === 'gap' && (
          <Gap
            items={missed}
            started={progress.started}
            isAdopted={isAdopted}
            toggle={toggle}
            open={open}
            setOpen={setOpen}
          />
        )}
        {view === 'catalog' && (
          <Catalog
            items={filtered}
            cat={cat}
            setCat={setCat}
            isAdopted={isAdopted}
            toggle={toggle}
            open={open}
            setOpen={setOpen}
            started={progress.started}
          />
        )}
        {view === 'modes' && <Modes />}
        {view === 'workflows' && <Workflows />}
        {view === 'stack' && <Stack />}
        {view === 'shortcuts' && <Shortcuts />}
        {view === 'timeline' && <Timeline started={progress.started} />}
        {view === 'stay' && <Stay reset={reset} />}
      </main>
    </div>
  )
}

function Overview({
  pct,
  adoptedCount,
  next,
  high,
  missed,
  started,
  onOpen,
  go,
}: {
  pct: number
  adoptedCount: number
  next: Feature[]
  high: Feature[]
  missed: number
  started: Started
  onOpen: (id: string) => void
  go: (id: string) => void
}) {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">For early users who drifted</p>
        <h1>Cursor is no longer an editor with a chat panel.</h1>
        <p className="lede">
          It is an agent runtime: local, cloud, mobile, Slack, GitHub, CLI. This dashboard is the
          catch-up — every surface, mode, and compounding lever that changed outcomes after the
          Tab-and-chat years. Mark what you already use. Work the gaps.
        </p>
      </header>

      <div className="statrow">
        <div className="stat">
          <b>{pct}%</b>
          <span>of the catalog marked adopted</span>
        </div>
        <div className="stat">
          <b>{adoptedCount}</b>
          <span>capabilities in play</span>
        </div>
        <div className="stat">
          <b>{missed}</b>
          <span>likely missed since {started === 'now' ? 'you started' : started}</span>
        </div>
        <div className="stat">
          <b>{features.length}</b>
          <span>entries in the catalog</span>
        </div>
      </div>

      <section className="split">
        <div>
          <h2>Do these next</h2>
          <p className="muted">
            Ranked by whether your start year implies a miss, then by leverage. Five is “this
            changes how you ship.”
          </p>
          <ol className="next">
            {next.map((f) => (
              <li key={f.id}>
                <button type="button" onClick={() => onOpen(f.id)}>
                  <em>L{f.leverage}</em>
                  <strong>{f.name}</strong>
                  <span>{f.why}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2>Still-unused 5s</h2>
          <p className="muted">Highest-leverage items you have not checked off.</p>
          <ul className="plain">
            {high.length === 0 ? (
              <li>All leverage-5 items are marked. Hunt the 4s in the catalog.</li>
            ) : (
              high.map((f) => (
                <li key={f.id}>
                  <button type="button" className="linkish" onClick={() => onOpen(f.id)}>
                    {f.name}
                  </button>
                </li>
              ))
            )}
          </ul>
          <div className="cta-row">
            <button type="button" className="btn" onClick={() => go('week')}>
              7-day catch-up
            </button>
            <button type="button" className="btn ghost" onClick={() => go('gap')}>
              Year-based gaps
            </button>
          </div>
        </div>
      </section>

      <section>
        <h2>The product you actually have</h2>
        <div className="surface-grid">
          {surfaces.map((s) => (
            <div key={s.name} className="card tight">
              <h3>{s.name}</h3>
              <code>{s.open}</code>
              <p>{s.bestFor}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}

function Shift() {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">01 — Mental shift</p>
        <h1>Outdated models from early Cursor.</h1>
        <p className="lede">
          If you learned Cursor in 2023–early 2024, several instincts now cost you. The left column
          is the old habit. The right is the current one.
        </p>
      </header>
      <div className="habit-table">
        <div className="habit-head">
          <span>Then</span>
          <span>Now</span>
        </div>
        {habits.map((h) => (
          <div className="habit" key={h.id}>
            <p>{h.old}</p>
            <p>{h.now}</p>
          </div>
        ))}
      </div>
    </article>
  )
}

function Week() {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">02 — Catch-up</p>
        <h1>Seven days to close the gap.</h1>
        <p className="lede">
          Do not read the catalog once and feel informed. Install the new defaults. Each day is one
          real change in how you work.
        </p>
      </header>
      <ol className="week">
        {week.map((d) => (
          <li key={d.day}>
            <span>{d.day}</span>
            <div>
              <h2>{d.title}</h2>
              <p>{d.do}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}

function FeatureList({
  items,
  isAdopted,
  toggle,
  open,
  setOpen,
  started,
  empty,
}: {
  items: Feature[]
  isAdopted: (id: string) => boolean
  toggle: (id: string) => void
  open: string | null
  setOpen: (id: string | null) => void
  started: Started
  empty: string
}) {
  if (items.length === 0) return <p className="muted">{empty}</p>
  return (
    <ul className="feat">
      {items.map((f) => {
        const expanded = open === f.id
        const miss = likelyMissed(f.appeared, started)
        return (
          <li key={f.id} className={isAdopted(f.id) ? 'done' : ''}>
            <div className="feat-top">
              <label>
                <input
                  type="checkbox"
                  checked={isAdopted(f.id)}
                  onChange={() => toggle(f.id)}
                />
                <span className="check" />
              </label>
              <button type="button" className="feat-btn" onClick={() => setOpen(expanded ? null : f.id)}>
                <span className="feat-name">
                  {f.name}
                  {miss && !isAdopted(f.id) ? <i>missed</i> : null}
                </span>
                <span className="meta">
                  <em>L{f.leverage}</em>
                  <em>{f.appeared}</em>
                  {f.shortcut ? <kbd>{f.shortcut}</kbd> : null}
                </span>
                <span className="sum">{f.what}</span>
              </button>
            </div>
            {expanded && (
              <div className="feat-body">
                <p>
                  <strong>Why it matters. </strong>
                  {f.why}
                </p>
                <p>
                  <strong>How. </strong>
                  {f.how}
                </p>
                <p className="edge">
                  <strong>Leaving it on the table if </strong>
                  {f.missedIf}
                </p>
                {f.files && (
                  <p className="files">
                    {f.files.map((p) => (
                      <code key={p}>{p}</code>
                    ))}
                  </p>
                )}
                <a href={f.docs} target="_blank" rel="noreferrer">
                  Docs →
                </a>
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function Gap({
  items,
  started,
  ...rest
}: {
  items: Feature[]
  started: Started
  isAdopted: (id: string) => boolean
  toggle: (id: string) => void
  open: string | null
  setOpen: (id: string | null) => void
}) {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">03 — Gaps</p>
        <h1>Shipped after you started.</h1>
        <p className="lede">
          Based on “started in {started === 'now' ? 'the current era' : started}.” Uncheck nothing —
          only unadopted items that appeared later. Adjust the year in the rail if this is wrong.
        </p>
      </header>
      <FeatureList
        items={[...items].sort((a, b) => b.leverage - a.leverage)}
        started={started}
        empty="Nothing in the catalog is dated after your start year. Use the full catalog."
        {...rest}
      />
    </article>
  )
}

function Catalog({
  items,
  cat,
  setCat,
  ...rest
}: {
  items: Feature[]
  cat: Category | 'all'
  setCat: (c: Category | 'all') => void
  isAdopted: (id: string) => boolean
  toggle: (id: string) => void
  open: string | null
  setOpen: (id: string | null) => void
  started: Started
}) {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">04 — Catalog</p>
        <h1>Everything that still gives an edge.</h1>
        <p className="lede">
          Not a changelog dump — a working inventory. Check off what you actually use. Expand for
          how, why, and the failure mode of skipping it.
        </p>
      </header>
      <div className="filters">
        <button type="button" className={cat === 'all' ? 'on' : ''} onClick={() => setCat('all')}>
          All {features.length}
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={cat === c.id ? 'on' : ''}
            onClick={() => setCat(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <FeatureList items={items} empty="No matches." {...rest} />
    </article>
  )
}

function Modes() {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">05 — Modes</p>
        <h1>Stop using Agent for everything.</h1>
        <p className="lede">
          Shift+Tab cycles Agent, Ask, Plan, Debug. Design Mode is separate, inside the Agents
          Window browser. The trap is staying in 2024 Agent for problems the other modes were built
          to kill.
        </p>
      </header>
      <div className="mode-grid">
        {modes.map((m) => (
          <section key={m.id} className="card">
            <header>
              <h2>{m.name}</h2>
              <kbd>{m.shortcut}</kbd>
            </header>
            <p>{m.what}</p>
            <p>
              <strong>Use when. </strong>
              {m.useWhen}
            </p>
            <p className="edge">
              <strong>Trap. </strong>
              {m.trap}
            </p>
          </section>
        ))}
      </div>
    </article>
  )
}

function Workflows() {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">06 — Workflows</p>
        <h1>Plays that change the outcome, not the vibe.</h1>
        <p className="lede">
          Ranked. These are the loops power users actually run — not feature tourism.
        </p>
      </header>
      <ol className="plays">
        {workflows.map((w) => (
          <li key={w.id} className="card">
            <h2>
              <span>{String(w.rank).padStart(2, '0')}</span>
              {w.title}
            </h2>
            <p className="muted">{w.when}</p>
            <ol>
              {w.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
    </article>
  )
}

function Stack() {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">07 — Stack</p>
        <h1>Files the agent will actually read.</h1>
        <p className="lede">
          If it is not in git (or Customize / dashboard), it is not compounding. Slash commands
          below are built-in skills — type / in Agent.
        </p>
      </header>
      <table>
        <thead>
          <tr>
            <th>What</th>
            <th>Where</th>
          </tr>
        </thead>
        <tbody>
          {files.map((r) => (
            <tr key={r.thing}>
              <td>{r.thing}</td>
              <td>
                <code>{r.where}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h2 className="sub">Built-in skills</h2>
      <ul className="skill-list">
        {skills.map((s) => (
          <li key={s.slash}>
            <code>{s.slash}</code>
            <span>{s.does}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}

function Shortcuts() {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">08 — Hands</p>
        <h1>macOS defaults worth muscle memory.</h1>
        <p className="lede">
          Remap in ⌘R then ⌘S. Windows/Linux: swap ⌘ for Ctrl. Design Mode only exists in the
          Agents Window browser.
        </p>
      </header>
      <table>
        <thead>
          <tr>
            <th>Keys</th>
            <th>Action</th>
            <th>Where</th>
          </tr>
        </thead>
        <tbody>
          {shortcuts.map((s) => (
            <tr key={s.keys + s.action}>
              <td>
                <kbd>{s.keys}</kbd>
              </td>
              <td>{s.action}</td>
              <td className="muted">{s.context}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  )
}

function Timeline({ started }: { started: Started }) {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">09 — Timeline</p>
        <h1>What shipped while you were “already a user.”</h1>
        <p className="lede">
          Compressed history. Items after your start year are the ones to treat as unread.
        </p>
      </header>
      <ol className="time">
        {timeline.map((t) => (
          <li key={t.id} className={likelyMissed(t.era, started) ? 'new' : ''}>
            <time>{t.when}</time>
            <div>
              <h2>{t.title}</h2>
              <p>{t.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </article>
  )
}

function Stay({ reset }: { reset: () => void }) {
  return (
    <article>
      <header className="pagehead">
        <p className="kicker">10 — Cadence</p>
        <h1>How not to fall behind again.</h1>
        <p className="lede">
          The catalog here is a snapshot (Aug 2026). Cursor moves. These are the official pipes —
          not Twitter threads.
        </p>
      </header>
      <h2 className="sub">Plans (rough, Aug 2026)</h2>
      <table>
        <thead>
          <tr>
            <th>Plan</th>
            <th>Price</th>
            <th>Note</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p) => (
            <tr key={p.name}>
              <td>{p.name}</td>
              <td>
                <code>{p.price}</code>
              </td>
              <td className="muted">{p.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="muted">Confirm on cursor.com/pricing. Token pools and included models change.</p>
      <ul className="stay">
        <li>
          <a href={CHANGELOG}>cursor.com/changelog</a>
          <span>Primary. Read it when you notice the product feels different, and on a weekly skim.</span>
        </li>
        <li>
          <a href={DOCS}>cursor.com/docs</a>
          <span>Agents Window, skills, hooks, MCP, cloud, CLI, SDK. Search, do not wander.</span>
        </li>
        <li>
          <a href={CUSTOMIZE_DOCS}>Customize page</a>
          <span>In the app sidebar. This is now the control plane for plugins, skills, MCP, rules, hooks.</span>
        </li>
        <li>
          <a href={MARKETPLACE}>Marketplace</a>
          <span>Official plugins (reviewed, open source). cursor.directory for community MCP.</span>
        </li>
        <li>
          <a href="https://cursor.com/blog">cursor.com/blog</a>
          <span>Interface and model shifts (Cursor 3, Composer) show up here first as essays.</span>
        </li>
        <li>
          <span className="fake-a">Nightly / early access</span>
          <span>Consolidated behind Nightly in 3.0. Only if you want breakage for a week of lead time.</span>
        </li>
      </ul>
      <div className="danger">
        <p>Reset adopted checks in this browser.</p>
        <button type="button" className="btn ghost" onClick={reset}>
          Reset progress
        </button>
      </div>
      <p className="foot">
        Maintained as a public field manual at{' '}
        <a href={GITHUB}>github.com/Zach-Lee7/cursor-edge</a>. Not affiliated with Anysphere.
        Verify against live docs when something disagrees.
      </p>
    </article>
  )
}
