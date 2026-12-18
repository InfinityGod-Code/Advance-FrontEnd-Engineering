# LazyDeveloper: a React lazy-loading lab

This tiny React + Vite app makes four ideas observable: `lazy`, `Suspense`,
`useMemo`, and `memo`. It is designed to be explored in the browser and React
Developer Tools, not just read as a code sample.

## Run it

From the repository root:

```bash
cd React/problems/LazyDeveloper/solution/lazydeveloper
npm ci
npm run dev
```

Open the local URL printed by Vite. Leave the dev server running while you
experiment. This project also supports:

```bash
npm run lint
npm run build
npm run preview
```

Vite 8 requires Node.js **20.19+** or **22.12+**. Check your version with
`node --version` if the server prints an engine warning.

## What happens when you click “Load lazy lesson”

```mermaid
sequenceDiagram
    actor Learner
    participant App
    participant Suspense
    participant Vite as Dynamic module
    Learner->>App: Click "Load lazy lesson"
    App->>Suspense: Render LazyLesson
    Suspense->>Vite: Request import('./components/LazyLesson.jsx')
    Suspense-->>Learner: Show loading fallback while pending
    Vite-->>Suspense: Resolve the component module
    Suspense-->>Learner: Replace fallback with the lesson
```

In [`src/App.jsx`](./solution/lazydeveloper/src/App.jsx), `lazy()` wraps a
dynamic `import()`. Vite can put that module in a separate chunk, so it is
requested when the component is first rendered instead of being part of the
initial JavaScript bundle. The button controls whether that component is
rendered. `Suspense` shows its fallback while the lazy component's import is
pending.

The loader deliberately waits about 850 ms **for this lesson only**. Local
modules can load too quickly to notice the fallback otherwise. Real apps do
not need this artificial delay. After the first successful load, the browser
and React cache the module, so hiding and showing the lesson again may not show
the fallback.

`Suspense` handles the pending state, not a failed import. A production app
should pair lazy loading with an Error Boundary so a chunk-load error has a
helpful recovery UI.

## How `useMemo` and `memo` work in this example

- `useMemo` in `App` filters the topic list and returns a small view model.
  Typing in the filter changes its dependency and recalculates that value.
- The view model also contains a `summary` object. As long as the filter is
  unchanged, `useMemo` returns the same object reference.
- `SummaryCard` is wrapped with `memo`. Clicking **Trigger unrelated parent
  update** changes the parent's counter but leaves the `summary` prop
  unchanged, so the child can skip rendering.
- Editing the filter creates a new summary object. The changed prop means
  `SummaryCard` should render with the new result.

`memo` compares props; it does not stop updates caused by a component's own
state or context. `useMemo` caches a calculation result, not a component.
Neither is required for correctness here: these are small examples meant to
show when the APIs can help.

The Vite starter originally enabled the React Compiler. It is intentionally
not enabled in this lab, so you can observe the explicit `memo` and `useMemo`
examples without the compiler adding automatic memoization.

## Check it with React Developer Tools

Install the **React Developer Tools** browser extension, open the Vite page,
then use the [DevTools learning guide](./solution/lazydeveloper/DEVTOOLS_GUIDE.md)
to inspect the lazy component, `memo`, and `useMemo`. Use the separate
[verification checklist](./solution/lazydeveloper/VERIFY.md) to check the
expected results and production chunk.

React's development `StrictMode` can invoke render-related functions more than
once to help expose impure code. Compare what changes between interactions
rather than treating a development render count as a production count.

## File map

```text
solution/lazydeveloper/
  src/
    App.jsx                     # lazy boundary, filter, memo, useMemo
    App.css                     # lab layout and loading states
    components/LazyLesson.jsx   # imported only after clicking the button
    main.jsx                    # React root and StrictMode
    index.css                   # global styles
  VERIFY.md                     # concise browser/build verification checklist
  DEVTOOLS_GUIDE.md             # step-by-step Components, Profiler, and Console
```

### Try changing the example

1. Change the delay in `App.jsx` to `0` and observe how hard it is to catch the
   fallback.
2. Remove the `useMemo` around the view model and profile the unrelated parent
   update again. The summary object is now new on each parent render, so
   `memo` cannot skip it.
3. Remove `memo` from `SummaryCard` and compare the same Profiler interaction.
4. Read the dependencies of `useMemo` carefully: every value used by its
   calculation that can change should be represented there.
