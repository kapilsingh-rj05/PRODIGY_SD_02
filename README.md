# Electron + Vite + React + Tailwind CSS App

A desktop application built with **Electron**, bundled using **Vite**, styled with **Tailwind CSS**, and powered by **React** for the UI. This project also includes a native **C++** helper component (`code.cpp` / `code.exe`).

---

## 🧱 Tech Stack

- **Electron** – Cross-platform desktop app framework
- **Electron Forge** – Tooling for packaging and building Electron apps
- **Vite** – Fast build tool and dev server
- **React** – UI library for building components
- **Tailwind CSS** – Utility-first CSS framework
- **C++** – Native helper program (`code.cpp` compiled to `code.exe`)

---

## 📁 Project Structure

```
LEARN-ELECTRON/
├── .git/
├── .vite/                      # Vite build cache/output
├── .vscode/
│   └── tasks.json              # VS Code task configuration
├── node_modules/
├── src/
│   ├── App.jsx                 # Root React component
│   ├── index.css               # Tailwind CSS entry file
│   ├── main.js                 # Electron main process
│   ├── preload.js              # Electron preload script
│   └── renderer.jsx            # React entry point for renderer process
├── .gitignore
├── code.cpp                     # Native C++ source (helper/utility program)
├── code.exe                      # Compiled C++ executable
├── forge.config.js               # Electron Forge configuration
├── index.html                    # HTML entry point loaded by renderer
├── package.json
├── package-lock.json
├── vite.main.config.mjs          # Vite config for Electron main process
├── vite.preload.config.mjs       # Vite config for Electron preload script
└── vite.renderer.config.mjs      # Vite config for renderer (React + Tailwind)
```

> **Note:** Update the `code.cpp` / `code.exe` description above with the actual purpose of that native component in your app (e.g., a helper utility invoked via `child_process`).

---

## ⚙️ Prerequisites

Make sure you have the following installed on your **Windows** machine:

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) (comes with Node.js)
- [VS Code](https://code.visualstudio.com/)
- A C++ compiler (e.g., MinGW/g++ or MSVC) if you plan to rebuild `code.cpp`

---

## 🚀 Getting Started

### 1. Scaffold the Electron + Vite app

```bash
npx create-electron-app@latest my-app --template=vite
```

### 2. Install React

```bash
npm install react react-dom
```

### 3. Install Vite's React plugin

```bash
npm install @vitejs/plugin-react
```

### 4. Install Tailwind CSS (Vite plugin)

```bash
npm install @tailwindcss/vite
```

### 5. Configure Vite plugins

In `vite.renderer.config.mjs`, register both plugins:

```js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

### 6. Import Tailwind in your CSS

In `src/index.css`:

```css
@import "tailwindcss";
```

### 7. Run the app

```bash
npm start
```

This launches the Electron app with Vite-powered hot reload for the renderer process.

---

## 📦 Building for Production

To package the app into a distributable executable:

```bash
npm run make
```

The packaged app will be output to the `out/` directory (created by Electron Forge).

---

## 🧩 Available Scripts

| Command         | Description                                  |
|-----------------|-----------------------------------------------|
| `npm start`     | Runs the app in development mode              |
| `npm run package` | Packages the app without creating installers |
| `npm run make`  | Builds distributables/installers for the app  |
| `npm run lint`  | Runs linting (if configured)                   |

---

## 🖥️ Native C++ Component

This project includes a native C++ program:

- `code.cpp` — source file
- `code.exe` — compiled Windows executable

To rebuild it after making changes (using g++ on Windows):

```bash
g++ code.cpp -o code.exe
```

> Update this section with how `code.exe` is invoked from the Electron app (e.g., via Node's `child_process.exec`/`spawn`), and what functionality it provides.

---

## 📝 Notes

- Developed and tested on **Windows** using **VS Code**.
- `.vite/` is a build cache directory and should typically be excluded via `.gitignore`.
- Make sure `node_modules/`, `.vite/`, and `out/` are included in `.gitignore` to keep the repo clean.

---
