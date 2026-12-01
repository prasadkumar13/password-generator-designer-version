# Keycraft — Password Generator (Designer Version)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-motion%2Freact-FF0080)

A modern, **motion-driven password generator** — the designer reinterpretation of my vanilla-JS [password-generator](https://github.com/prasadkumar13/password-generator). Built with React, Vite, Tailwind CSS, and Motion (`motion/react`), it pairs a glassmorphic interface and a full-bleed ambient video hero with cryptographically secure password generation and a live entropy readout.

## ✨ Features

- **Cryptographically secure generation** — passwords built from `crypto.getRandomValues`, never `Math.random`
- **Live entropy readout** — see the strength of the current configuration in bits, as you change it
- **Configurable recipe** — length control plus toggles for uppercase, numbers, and symbols
- **Glassmorphic navigation bar** — fixed, blurred, and layered over the hero
- **Full-bleed ambient video hero** — motion-first layout with elegant entrance animations
- **One-click copy** — clipboard integration with animated feedback

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19, React DOM |
| Language | TypeScript 5.7 |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| Animation | Motion 12 (`motion/react`) |

## 🚀 Getting Started

```bash
git clone https://github.com/prasadkumar13/password-generator-designer-version.git
cd password-generator-designer-version
npm install
npm run dev
```

## 📜 Available Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build locally |

## 📁 Project Structure

```
├── index.html        # Entry HTML
├── src/
│   ├── App.tsx       # App composition
│   ├── components/   # Navbar, hero and generator UI
│   ├── index.css     # Fonts, theme tokens, global styles
│   └── main.tsx      # Entry point
├── vite.config.ts    # Vite + Tailwind configuration
└── tsconfig.json     # TypeScript configuration
```

## 👨‍💻 Author

**Prasad Kumar Pradhan** — CSE (AI & ML) undergraduate at GITA Autonomous College, Bhubaneswar.

- GitHub: [@prasadkumar13](https://github.com/prasadkumar13)
- LinkedIn: [prasad-kumar](https://www.linkedin.com/in/prasad-kumar-b47bb7378)
