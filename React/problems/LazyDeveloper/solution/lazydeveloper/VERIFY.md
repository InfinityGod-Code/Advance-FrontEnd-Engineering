# Verification guide

Use this checklist to confirm the lazy import, Suspense fallback, `useMemo`,
and `memo` behavior in a browser. For panel-by-panel learning steps, see
[`DEVTOOLS_GUIDE.md`](./DEVTOOLS_GUIDE.md).

## 1. Start the app

From the repository root:

```bash
cd React/problems/LazyDeveloper/solution/lazydeveloper
npm ci
npm run dev
```

Open the URL Vite prints. For code-quality and production-bundle checks, open a
second terminal in the same project directory and run:

```bash
npm run lint
npm run build
```

The build should complete successfully. Confirm that it emitted a separate
JavaScript asset for the lazy component:

```bash
find dist/assets -maxdepth 1 -name '*.js' -print
```

At least one generated JavaScript file should have a name other than the main
entry bundle. The lazy lesson is split into its own chunk.

## 2. Verify the lazy import and Suspense fallback

1. Install or open the **React Developer Tools** extension for your browser.
2. Open the running app and open the browser's developer tools.
3. In the **Network** panel, select **Disable cache** while DevTools is open,
   then clear the request list.
4. Confirm the page initially shows the two lab panels, but not the lazy lesson.
5. Click **Load lazy lesson**.
6. During the intentional delay, confirm the loading card says
   **“Suspense is showing this fallback.”**
7. Wait for the lesson card to appear. In Network, find the separate request
   for `LazyLesson.jsx` (Vite development server) or the lazy JavaScript chunk
   (production preview).
8. Open the React DevTools **Components** panel. Inspect `App`; after loading,
   the tree should include the lazy lesson component.
9. Click **Hide lesson**, then load it again. The import is cached, so the
   fallback may no longer be visible. This is expected.

If you want to inspect the production chunk in the browser, stop the dev
server, then run `npm run preview` from the project directory and open the URL
Vite prints.

## 3. Verify `useMemo` and `memo` with the Profiler

1. Open React Developer Tools **Profiler** and start recording.
2. Click **Trigger unrelated parent update** a few times.
3. Stop recording and inspect the commits or flamegraph.
   - `App` updates because its counter state changed.
   - `SummaryCard` should be skipped because the `summary` prop still has the
     same reference.
4. Start another recording and type a filter such as `Suspense`.
   - The memoized view-model calculation runs with the new filter.
   - `SummaryCard` updates because it receives a new summary.
   - The topic list shows only matching items.
5. Clear the filter. All four topics should return, and the summary should
   report four matching topics.

Use the Profiler's **Why did this render?** details when available. Depending
on the React DevTools version, a component that did not render may appear
dimmed or be absent from that commit's rendered-component view. Do not rely on
absolute render counts: development `StrictMode` can invoke render-related
work more than once.

The Profiler shows component renders, not whether a `useMemo` callback ran.
The [DevTools learning guide](./DEVTOOLS_GUIDE.md#c-understand-what-usememo-does)
explains how to inspect the cached value and temporarily instrument the
calculation for this exercise.

## 4. Quick acceptance checklist

- [ ] Initial page loads without showing the lesson component.
- [ ] Clicking **Load lazy lesson** displays a loading fallback, then the
  lesson.
- [ ] Browser Network shows a separate lazy module/chunk request.
- [ ] Hiding and showing the already-loaded lesson still works.
- [ ] Typing a filter updates both matching topics and the memoized summary.
- [ ] An unrelated parent update leaves the filter and summary unchanged.
- [ ] Profiler shows the `memo` child is skipped for an unchanged summary prop.
- [ ] `npm run lint` passes.
- [ ] `npm run build` passes and emits a separate lazy chunk.

## If something does not match

- **Fallback is too quick to notice:** Confirm the delay in the lazy loader is
  still `850` ms and reload the page before testing again.
- **No component appears in React DevTools:** Confirm the extension is enabled,
  the page is running React, and the correct browser tab is selected.
- **No separate request on the second click:** The module is cached after its
  first successful import. Reload the page and clear Network requests first.
- **Profiler shows `SummaryCard` rendering on each counter click:** Confirm
  `SummaryCard` is wrapped in `memo`, it receives only `viewModel.summary`, and
  `viewModel` is still created with `useMemo([searchText])`.
- **Build fails:** Read the first Vite or ESLint error in the terminal, fix
  that file, then rerun both validation commands.
