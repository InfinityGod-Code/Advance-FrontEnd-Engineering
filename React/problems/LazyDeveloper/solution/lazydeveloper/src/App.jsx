import { lazy, memo, Suspense, useMemo, useState } from 'react'
import './App.css'

const LazyLesson = lazy(() =>
  Promise.all([
    import('./components/LazyLesson.jsx'),
    new Promise((resolve) => setTimeout(resolve, 850)),
  ]).then(([module]) => module),
)

const SummaryCard = memo(function SummaryCard({ summary }) {
  return (
    <aside className="summary-card" aria-label="Memoized topic summary">
      <span className="eyebrow">MEMOIZED CHILD</span>
      <strong>{summary.count} matching topics</strong>
      <span>Filter: {summary.query}</span>
    </aside>
  )
})

const TOPICS = [
  {
    title: 'lazy()',
    detail: 'Load a component with a dynamic import when it is first needed.',
  },
  {
    title: '<Suspense>',
    detail: 'Show a fallback while a child is waiting for its lazy module.',
  },
  {
    title: 'useMemo()',
    detail: 'Reuse a calculated value until one of its dependencies changes.',
  },
  {
    title: 'memo()',
    detail: 'Skip a child render when its props are unchanged.',
  },
]

function App() {
  const [searchText, setSearchText] = useState('')
  const [parentUpdates, setParentUpdates] = useState(0)
  const [showLesson, setShowLesson] = useState(false)

  const viewModel = useMemo(() => {
    const query = searchText.trim().toLowerCase()
    const visibleTopics = TOPICS.filter((topic) =>
      `${topic.title} ${topic.detail}`.toLowerCase().includes(query),
    )

    return {
      visibleTopics,
      summary: {
        count: visibleTopics.length,
        query: query || 'all topics',
      },
    }
  }, [searchText])

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">A SMALL REACT PERFORMANCE LAB</p>
        <h1>Lazy loading, made visible.</h1>
        <p className="hero-copy">
          Open the lesson on demand, watch Suspense bridge the wait, then use
          React DevTools to see when memoized work runs.
        </p>
        <div className="concept-pills" aria-label="Concepts in this demo">
          <span>React.lazy</span>
          <span>Suspense</span>
          <span>useMemo</span>
          <span>memo</span>
        </div>
      </header>

      <section className="lab-grid" aria-label="Interactive React examples">
        <article className="panel lazy-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">01 / CODE SPLITTING</p>
              <h2>Load a lesson only when asked</h2>
            </div>
            <span className="status-dot" aria-label="Ready to load" />
          </div>
          <p>
            The lesson component is imported with <code>import()</code>, so it
            stays out of the initial app bundle until this button is clicked.
          </p>
          <button
            className="button button-primary"
            type="button"
            onClick={() => setShowLesson((isVisible) => !isVisible)}
          >
            {showLesson ? 'Hide lesson' : 'Load lazy lesson'}
            <span aria-hidden="true">{showLesson ? '−' : '↗'}</span>
          </button>

          {showLesson && (
            <Suspense
              fallback={
                <div className="loading-card" role="status" aria-live="polite">
                  <span className="spinner" aria-hidden="true" />
                  <span>
                    <strong>Loading the lesson module…</strong>
                    <small>Suspense is showing this fallback.</small>
                  </span>
                </div>
              }
            >
              <LazyLesson />
            </Suspense>
          )}
          <p className="hint">
            The short demo delay makes the fallback easy to see. Real network
            and device speeds vary.
          </p>
        </article>

        <article className="panel memo-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">02 / MEMOIZATION</p>
              <h2>Change what the child receives</h2>
            </div>
            <span className="code-chip">useMemo + memo</span>
          </div>
          <label className="search-label" htmlFor="topic-search">
            Filter the topic list
          </label>
          <input
            id="topic-search"
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Try “Suspense” or “memo”"
          />

          <SummaryCard summary={viewModel.summary} />

          <ul className="topic-list">
            {viewModel.visibleTopics.map((topic) => (
              <li key={topic.title}>
                <strong>{topic.title}</strong>
                <span>{topic.detail}</span>
              </li>
            ))}
            {viewModel.visibleTopics.length === 0 && (
              <li className="empty-state">No topics match that filter.</li>
            )}
          </ul>

          <button
            className="button button-secondary"
            type="button"
            onClick={() => setParentUpdates((count) => count + 1)}
          >
            Trigger unrelated parent update
            <span className="update-count">{parentUpdates}</span>
          </button>
          <p className="hint">
            This button changes parent state, not the filter. The memoized
            summary receives the same object and can skip rendering.
          </p>
        </article>
      </section>

      <footer className="footer-note">
        Open the project’s <code>README.md</code> for the lesson and{' '}
        <code>VERIFY.md</code> for a guided DevTools check.
      </footer>
    </main>
  )
}

export default App
