# React Problems: Setup and Development Guide

This folder contains React exercises built with React 19 and Vite. Each exercise has a problem statement, and some exercises also include a runnable solution.

## Quick start

From the repository root:

```bash
cd React/problems/CartManagement-I/solution
npm ci
npm run dev
```

Vite prints a local URL, usually `http://localhost:5173/`. Open that URL in a browser. Keep the terminal running while working; Vite hot-module replacement updates the page after source-file changes.

To run another exercise, replace `CartManagement-I/solution` with the solution path below:

```bash
cd React/problems/<Exercise>/solution
npm ci
npm run dev
```

Use `npm install` instead of `npm ci` when you intentionally need to update dependencies or when a solution does not include a `package-lock.json`.

## Prerequisites

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+
- npm, included with Node.js
- A terminal and a code editor such as VS Code
- Git for cloning and repository updates

Check the installed tools:

```bash
node --version
npm --version
git --version
```

macOS users with Homebrew can install Node.js and then verify npm:

```bash
brew install node
node --version
npm --version
```

If a command reports `vite: command not found`, run `npm install` inside the solution directory before starting the app. Do not install Vite globally for these projects.

## Development flow

```mermaid
flowchart LR
    A[Choose problem] --> B[Read problem_statement.md]
    B --> C[Open solution directory]
    C --> D[npm ci or npm install]
    D --> E[npm run dev]
    E --> F[Edit src/App.jsx or assigned files]
    F --> G{Lint and build pass?}
    G -- No --> H[Fix console, ESLint, or build errors]
    H --> F
    G -- Yes --> I[npm run preview]
```

## React + Vite reference

![React and Vite quick guide](./react_vite.png)

The diagram summarizes project creation, navigation, development, production builds, and common Vite commands.

## Problem index

| Problem | Statement | Solution | Main topic |
| --- | --- | --- | --- |
| [CartManagement-I](./CartManagement-I/) | [Problem statement](./CartManagement-I/problem_statement.md) | [Solution](./CartManagement-I/solution/) | React state, cart logic, lists, derived totals |
| [CounterRedux-I](./CounterRedux-I/) | [Problem statement](./CounterRedux-I/problem_statement.md) | [Solution](./CounterRedux-I/solution/) | Redux Toolkit, slice state, React Redux |
| [FruitManagement-I](./FruitManagement-I/) | [Problem statement](./FruitManagement-I/problem_statement.md) | [Solution](./FruitManagement-I/solution/) | React state, conditional rendering, lists |
| [LazyDeveloper](./LazyDeveloper/) | [Problem statement](./LazyDeveloper/problem_statement.md) · [Learning guide](./LazyDeveloper/README.md) · [React DevTools guide](./LazyDeveloper/solution/lazydeveloper/DEVTOOLS_GUIDE.md) · [Verification checklist](./LazyDeveloper/solution/lazydeveloper/VERIFY.md) | [Vite project](./LazyDeveloper/solution/lazydeveloper/) | React.lazy, Suspense, useMemo, memo, React DevTools |
| [PasswordIndicators](./PasswordIndicators/) | [Problem statement](./PasswordIndicators/problem_statement.md) | No solution directory | Exercise prompt |
| [TaskManager](./TaskManager/) | [Problem statement](./TaskManager/problem_statement.md) | [Solution](./TaskManager/solution/) | React state, task UI, Redux/Chakra dependencies |

Some folders contain only a problem statement; check the linked solution column before looking for a runnable app.

## Running a solution

1. Open the repository in VS Code.
2. Open the terminal in the repository root.
3. Change into the solution directory.
4. Install dependencies.
5. Start Vite.

```bash
cd React/problems/FruitManagement-I/solution
npm ci
npm run dev
```

If dependencies have changed or there is no lockfile:

```bash
npm install
npm run dev
```

Stop the server with `Ctrl+C`. Restart it after installing or changing dependencies.

## Available npm scripts

Run these from inside a solution directory:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite's development server with hot reloading |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Serve the existing `dist/` build locally |

The usual validation sequence is:

```bash
npm run lint
npm run build
npm run dev
```

After a successful build, preview the production output:

```bash
npm run preview
```

Vite preview defaults to port `4173`; the terminal prints the exact URL.

## Project structure

A typical exercise solution has this shape:

```text
solution/
  index.html
  package.json
  package-lock.json
  vite.config.js
  eslint.config.js
  public/
  src/
    main.jsx
    App.jsx
    index.css
    App.css
    assets/
```

Important files:

- `index.html`: The browser entry document; Vite mounts the JavaScript application through `src/main.jsx`.
- `src/main.jsx`: Creates the React root and mounts `App`.
- `src/App.jsx`: The main component. Most exercise requirements are implemented here.
- `src/App.css` / `src/index.css`: Component and global styling.
- `vite.config.js`: Vite plugins and configuration.
- `eslint.config.js`: ESLint rules for the project.
- `package.json`: Dependencies and npm scripts.
- `public/`: Static files that are served directly.
- `dist/`: Generated production build. Do not edit this folder manually.

## Editing and testing an exercise

1. Read `problem_statement.md` completely before coding.
2. Identify the files named by the statement.
3. Check existing components and state shape first.
4. Implement one behavior at a time.
5. Run the app and test interactions in the browser.
6. Run `npm run lint` and `npm run build`.
7. Inspect the browser console and terminal for errors.

For state updates, prefer immutable React patterns:

```jsx
setItems(previousItems => previousItems.map(item =>
  item.id === id ? { ...item, completed: true } : item
));
```

Use stable unique keys when rendering lists:

```jsx
items.map(item => <Item key={item.id} item={item} />)
```

## Exercise-specific notes

### CartManagement-I

- Start with [the problem statement](./CartManagement-I/problem_statement.md).
- Use React `useState` for the cart.
- Keep product data separate from mutable cart state.
- Update quantities and totals immutably.
- Edit `src/App.jsx` in [the solution](./CartManagement-I/solution/).

### CounterRedux-I

- The exercise uses Redux Toolkit and React Redux.
- Keep count state in the Redux store rather than component `useState`.
- The main files are `src/count_redux.js`, `src/store.js`, and `src/Counter.jsx`.
- Review [the problem statement](./CounterRedux-I/problem_statement.md) before changing reducers or selectors.

### FruitManagement-I

- Start with [the problem statement](./FruitManagement-I/problem_statement.md).
- The exercise covers fruit status, list rendering, and conditional UI.
- Implement the main behavior in `src/App.jsx`.

### LazyDeveloper

- [The statement](./LazyDeveloper/problem_statement.md) and solution folder are not currently populated.
- Open the statement first and create an implementation according to the exercise requirements.

### PasswordIndicators

- [The statement](./PasswordIndicators/problem_statement.md) is currently empty.
- Confirm requirements with the course or problem owner before designing the implementation.

### TaskManager

- Start with [the problem statement](./TaskManager/problem_statement.md).
- The solution includes Chakra UI, Redux Toolkit, React Redux, and React Icons.
- Review `src/App.jsx` and the installed dependencies before replacing UI or state code.

## Create a new Vite React project

Only create a new project when an exercise calls for it or you are starting an independent demo.

Using npm:

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```

For TypeScript:

```bash
npm create vite@latest my-react-app -- --template react-ts
cd my-react-app
npm install
npm run dev
```

Alternative package managers:

```bash
yarn create vite my-react-app --template react
pnpm create vite my-react-app --template react
```

If `pnpm` or `yarn` is not already configured, prefer npm for repository consistency.

## Useful terminal commands

From a solution directory:

```bash
npm run dev -- --host       # expose Vite to devices on the local network
npm run dev -- --port 3000  # choose a custom development port
npm run build               # generate the production build
npm run preview -- --host   # expose the production preview locally
npm run lint                # run ESLint
npm install <package-name>  # add a runtime dependency
npm install -D <package-name> # add a development dependency
```

To expose the app on macOS:

```bash
npm run dev -- --host 0.0.0.0
```

Open the displayed network URL from another device on the same network. Firewall or network settings may block the connection.

## Troubleshooting

### `npm install` fails

- Confirm Node and npm versions with `node --version` and `npm --version`.
- Delete only `node_modules` and `package-lock.json` if dependencies are known to be stale, then reinstall.
- On macOS, an older Node/npm cache may need `npm cache verify`.
- Do not run `npm install` from the repository root unless that directory contains a relevant package manifest.

### Port 5173 is already in use

```bash
npm run dev -- --port 5174
```

Or stop the process currently using port 5173.

### Module cannot be found

- Confirm the import path and file name exactly, including capitalization.
- Confirm that the dependency is listed in `package.json`.
- Re-run `npm install` after changing dependencies.
- Restart the Vite server after adding a package.

### Browser shows stale UI

- Check that the terminal server is still running.
- Refresh the browser and hard-refresh if necessary.
- Verify that edits are in the file imported by `src/main.jsx`.
- Stop and restart Vite after changing `vite.config.js`.

### ESLint or build errors

```bash
npm run lint
npm run build
```

Fix the reported file and line first, then rerun both checks. Do not treat a successful development page as proof that the production build passes.

### Redux errors

- Confirm `Provider` wraps the React application.
- Confirm the store is exported and passed to `<Provider store={store}>`.
- Confirm reducer, action, and selector names match exactly.
- Check Redux state in DevTools or with a temporary `console.log` while debugging.
