# Learning guide: React Developer Tools

Use this guide with the LazyDeveloper app to observe the lazy component and
compare `memo` and `useMemo`. It explains what to look for in the React
Developer Tools **Components** and **Profiler** panels.

## Open the app and React Developer Tools

From the repository root:

```bash
cd React/problems/LazyDeveloper/solution/lazydeveloper
npm ci
npm run dev
```

Open the URL Vite prints. Install the **React Developer Tools** browser
extension if you do not already have it. Open the browser's developer tools;
the extension adds **Components** and **Profiler** panels. The browser's
regular **Network** and **Console** panels are useful too.

Vite 8 requires Node.js 20.19+ or 22.12+. See the
[project README](./README.md) for setup notes.

## A. See the lazy component load

1. In React Developer Tools **Components**, select `App`.
2. Before clicking the app's **Load lazy lesson** button, check that the
   component tree does not contain `LazyLesson`.
3. In the browser's **Network** panel, enable **Disable cache** and clear the
   request list.
4. Click **Load lazy lesson** in the app.
5. Observe the loading card first. It is the fallback passed to `Suspense`.
   After the intentionally delayed import resolves, the lesson replaces it.
6. Return to **Components**. The tree now contains `LazyLesson`.
7. In **Network**, look for `/src/components/LazyLesson.jsx` in development.
   In a production preview, look for a separate JavaScript chunk instead.

The delay makes the fallback visible during this exercise; the import is
cached after it succeeds. Hiding and loading the lesson again may therefore
skip the fallback. Reload the page to repeat the first-load experiment.

## B. See `memo` skip a child render

`SummaryCard` is wrapped with `memo` and receives one prop: `summary`. The
`summary` object is returned by `useMemo`, so its reference remains the same
while the filter text is unchanged.

1. Open React Developer Tools **Profiler** and start recording.
2. Click **Trigger unrelated parent update** two or three times.
3. Stop recording and inspect the commits or flamegraph.
4. `App` should render for each counter update. `SummaryCard` should not
   render, because its prop is unchanged. Depending on the DevTools version,
   the skipped child may be dimmed or omitted from the rendered components.
5. Record again, then type `Suspense` into **Filter the topic list**.
   `SummaryCard` should render with `1 matching topics`, because the filter
   changed and produced a new `summary` object.

If available, enable **Record why each component rendered while profiling**
in the Profiler settings. Select a commit and inspect the render details.
Setting names and visualization vary between React Developer Tools versions.

By default, `memo` compares each prop with `Object.is`. It is not a deep
comparison. A newly created object or function prop can make a memoized child
render again even when its contents look unchanged.

### Compare by temporarily removing `memo`

In `src/App.jsx`, temporarily change:

```jsx
const SummaryCard = memo(function SummaryCard({ summary }) {
```

to:

```jsx
function SummaryCard({ summary }) {
```

Change the component's final `})` to `}`, save, and repeat the unrelated
parent-update recording. `SummaryCard` should now render along with `App`.
Restore the `memo` version after the experiment.

## C. Understand what `useMemo` does

In the **Components** panel, select `App` and expand its Hooks section. Some
React Developer Tools versions show the memoized hook value there. The value
is the cached view model used for the topic list and summary.

The Profiler measures component renders; it does **not** directly report
whether a `useMemo` calculation function ran. To observe recalculation for
this learning exercise, temporarily add a counter inside the `useMemo`
callback in `src/App.jsx`:

```jsx
const viewModel = useMemo(() => {
  console.count('useMemo: viewModel recalculated')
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
```

Then:

1. Open the browser's **Console** and clear it.
2. Click **Trigger unrelated parent update**. `App` renders, but the
   `useMemo` callback should not run because `searchText` did not change.
3. Type or change the filter. The callback runs because its dependency
   changed. The filtered topics and summary should update.
4. Remove the temporary `console.count` line when finished.

The app uses React `StrictMode`. In development, React may call a
`useMemo` calculation more than once to detect impure calculations. Compare
whether the count changes between interactions; do not treat the exact
development count as a production render count. Keep side effects such as
logging out of memo calculations in normal application code.

`useMemo` caches a calculation result; it does not prevent `App` from
rendering. `memo` can skip rendering a child when its props are unchanged.
Here, the stable object from `useMemo` makes the `memo` example observable.

### Compare by temporarily removing `useMemo`

Restore `memo` first. Then temporarily remove `useMemo` from the view model
calculation by replacing the `useMemo` block with this equivalent calculation:

```jsx
const query = searchText.trim().toLowerCase()
const visibleTopics = TOPICS.filter((topic) =>
  `${topic.title} ${topic.detail}`.toLowerCase().includes(query),
)
const viewModel = {
  visibleTopics,
  summary: {
    count: visibleTopics.length,
    query: query || 'all topics',
  },
}
```

This creates a new view model and `summary` object on every `App` render.
Repeat the unrelated parent-update recording: `SummaryCard` should render
because it receives a new `summary` reference. Restore the original `useMemo`
block afterward.

## What this example should teach

- `lazy` defers loading a component; `Suspense` displays a fallback while the
  component's import is pending.
- `memo` can skip a child render when its props are unchanged.
- `useMemo` reuses a calculated value while its dependencies are unchanged.
- `useMemo` does not stop its component from rendering, and the Profiler does
  not directly display the memo callback's execution count.
- These APIs are optimizations, not requirements for correct output.
