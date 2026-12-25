# React + Vite Command Cheat Sheet

> **Quick Start:** Run `npm create vite@latest my-react-app -- --template react` (with **Node.js 20.19+** or **22.12+** installed), install dependencies, and start the dev server.

---

## 1. Create and Run a React App

Run these commands in order to scaffold your project folder, install packages, and start the dev server:

```bash
# Check installed Node.js and npm versions (Vite requires Node 20.19+ or 22.12+)
node -v
npm -v

# Create a JavaScript React project
npm create vite@latest my-react-app -- --template react

# Or create a TypeScript React project
npm create vite@latest my-react-app -- --template react-ts

# Or enable the React Compiler preset (JS or TS)
npm create vite@latest my-react-app -- --template react-compiler
npm create vite@latest my-react-app -- --template react-compiler-ts

# Move into the project folder (use "." instead of a folder name above to scaffold in the current folder)
cd my-react-app

# Install dependencies and start the dev server
npm install
npm run dev
```

### Other Package Managers

| Tool | Scaffold Command |
| :--- | :--- |
| **Yarn** | `yarn create vite my-react-app --template react` |
| **pnpm** | `pnpm create vite my-react-app --template react` |
| **Bun** | `bun create vite my-react-app --template react` |
| **Deno** | `deno init --npm vite my-react-app --template react` |

---

## 2. Dev Server, Build, and Preview Commands

Use these day-to-day scripts inside your project folder:

```bash
# Start dev server on a custom port or expose it on your local network
npm run dev -- --port 3000
npm run dev -- --host

# Build optimized production files into the dist/ folder
npm run build

# Serve the production build locally to test before deploying
npm run preview
```

---

## 3. Add Styling and Popular Packages

Install common add-ons from the folder that contains `package.json`:

```bash
# Tailwind CSS v4 with the official Vite plugin (no config file or PostCSS needed)
npm install -D tailwindcss@4 @tailwindcss/vite@4

# Routing, server-state fetching, Redux Toolkit, and icons
npm install react-router-dom
npm install @tanstack/react-query
npm install @reduxjs/toolkit react-redux
npm install lucide-react
```

- **Finish Tailwind CSS v4 setup:** Register `tailwindcss()` inside `plugins` in `vite.config.js` alongside `react()`, and replace `src/index.css` with `@import "tailwindcss";`.

---

## 4. Package Management and Maintenance

Keep packages healthy and inspect what is installed:

```bash
# Check installed version of a package
npm ls tailwindcss @tailwindcss/vite

# List outdated packages and update within package.json ranges
npm outdated
npm update

# Remove a package you no longer need
npm uninstall package-name

# Open the current project folder in VS Code
code .
```
