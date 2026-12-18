# LazyDeveloper: Lazy Imports and Suspense

## Learning goal

Explore how React can defer loading a component until it is needed, show a
loading state while it is being loaded, and avoid unnecessary child renders
when props are unchanged.

## What to explore

- Use `lazy()` with a dynamic `import()` to load a separate component on
  demand.
- Wrap the lazy component in `Suspense` and provide an observable fallback.
- Use `useMemo` to reuse a filtered view model until its dependencies change.
- Wrap a child component in `memo` and observe which parent updates it can
  skip.
- Use React Developer Tools to inspect the component tree and profile updates.

## Try it

Start with the runnable Vite project in
[`solution/lazydeveloper/`](./solution/lazydeveloper/). Follow the
[learning guide](./README.md) to understand the concepts and the
[React Developer Tools guide](./solution/lazydeveloper/DEVTOOLS_GUIDE.md) to
inspect the components and renders. Use the
[verification checklist](./solution/lazydeveloper/VERIFY.md) to check the
expected results in the browser.

Then change one optimization at a time: remove `useMemo`, remove `memo`, or
change the lazy-loading delay. Use the Profiler and Network panel to compare
the result.