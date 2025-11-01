# 🚀 React + Vite + MUI + Biome.js Project

This project is built using [Vite](https://vitejs.dev/) for a fast and modern development experience, integrated with [Material UI (MUI)](https://mui.com/) for UI components, and [Biome.js](https://biomejs.dev/) for linting and formatting.

---

## 🔄 Migrating from Create React App (CRA)

This project was originally created using [Create React App (CRA)](https://create-react-app.dev/) and has now been migrated to **Vite** for better performance, faster builds, and modern configuration options.

## 📦 Getting Started

### 🧩 Prerequisites

Ensure you have the following installed:

- **Node.js** ≥ 18.x
- **npm** (recommended) or **yarn**

---

## ⚙️ Installation

Install dependencies:

```bash
npm install
```

---

## 🏃 Available Scripts

In the project directory, you can run the following commands:

### `npm run dev`

Runs the app in development mode using **Vite**.  
By default, it will be available at [http://localhost:3000](http://localhost:3000).

```bash
npm run dev
```

---

### `npm run build`

Builds the app for production.  
The build output is generated in the `dist` directory.

```bash
npm run build
```

---

### `npm run preview`

Previews the production build locally.  
Useful for testing before deployment.

```bash
npm run preview
```

---

## 🧹 Biome.js Commands

[Biome.js](https://biomejs.dev/) is used for **linting** and **formatting** the codebase.  
It ensures consistent code style and enforces project-wide standards.

### `npm run biome:check`

Checks the code for linting and formatting issues without modifying any files.

```bash
npm run biome:check
```

---

### `npm run biome:fix`

Automatically fixes linting and formatting issues wherever possible.

```bash
npm run biome:fix
```

---

## 🧠 Additional Biome Commands

If you wish to run individual commands, the following are also available:

- **Lint only:**

  ```bash
  npm run biome:lint
  ```

- **Format only:**
  ```bash
  npm run biome:format
  ```

These are optional and primarily covered by `biome:check` and `biome:fix`.

---

## 📁 Project Structure

```plaintext
.
├── public/             # Static assets
├── src/
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page-level components
│   ├── hooks/          # Custom React hooks
│   ├── store/          # State management (Redux/Zustand)
│   ├── utils/          # Helper and utility functions
│   ├── App.tsx         # Root App component
│   ├── main.tsx        # Vite entry file
│   └── index.css       # Global styles
├── vite.config.ts     # Vite configuration
├── biome.json          # Biome configuration
├── package.json        # Project dependencies and scripts
└── README.md           # Documentation
```

---

## 🎨 Styling and Theming

This project uses **Material UI (MUI)** for component styling.

You can customize your theme inside `theme.js` or directly in your `ThemeProvider` setup.

Refer to the official [MUI Theming Guide](https://mui.com/material-ui/customization/theming/) for more details.

---

## 🧪 Running Tests

If Jest or Vitest is configured, you can run:

```bash
npm test
```

or for Vitest:

```bash
npm run test
```

---

## 🚀 Deployment

After building the project:

```bash
npm run build
```

The output folder `dist` contains all production-ready files.  
You can deploy this folder to any static hosting service such as:

- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)
- [GitHub Pages](https://pages.github.com/)
- [Firebase Hosting](https://firebase.google.com/docs/hosting)

---

## 📚 Learn More

- [Vite Documentation](https://vitejs.dev/guide/)
- [MUI Documentation](https://mui.com/material-ui/getting-started/)
- [Biome Documentation](https://biomejs.dev/guides/getting-started/)
- [React Documentation](https://react.dev/)
