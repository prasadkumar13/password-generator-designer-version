# Keycraft — Password Generator (Designer Version)

A modern, motion-driven password generator built with **React**, **Vite**, **Tailwind CSS**, and **Motion** (`motion/react`), featuring a glassmorphic navigation bar, full-bleed ambient video hero, live entropy readout, and cryptographically secure password generation.

## Features

- **Cryptographic Randomness**: Uses `crypto.getRandomValues` instead of `Math.random` to pull from the OS entropy source.
- **Interactive Capsule & Controls**: Adjustable length slider (`8–32` characters, default `16`), toggles for uppercase, numbers, and symbols (lowercase always enabled), live bit-entropy badge, and one-click clipboard copy with `"Copied!"` feedback.
- **Designer Aesthetic**: Built on `#EDEEF5` base with `#9fff00` brand accents, `Outfit` display typography, `Inter` UI typography, and `motion/react` entrance & mobile drawer animations.

## Getting Started

```bash
npm install
npm run dev
```

Open the local Vite URL in your browser to use the app.
