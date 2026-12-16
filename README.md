# Kadheer Vel Raj N — Interactive 3D Portfolio

> Data Science Creator — Intelligent Automation · n8n AI Workflows · Quantitative Financial Market Systems

**🔗 Live Site: [kadheerk49.github.io/KVR-PORTFOLIO](https://kadheerk49.github.io/KVR-PORTFOLIO/)**

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub_Pages-181717?style=for-the-badge&logo=github&logoColor=white)

---

## ✨ Features

| Section | What's inside |
|---------|---------------|
| Hero | WebGL aurora and an illustrated portrait that turns toward the pointer |
| Projects | Scroll-driven stack on desktop and a swipeable carousel on smaller screens |
| Skills | Domain explorer with keyboard controls and a card that tilts |
| Patents | Flip cards with patent details and official PDFs |
| Credentials | Fanned 3D deck with issuer verification links and a keyboard-accessible PDF viewer |
| About and contact | Portrait gallery, direct email, and social links |

## 🎨 Design System

- **WebGL** — the Aurora shader runs through `ogl`. The background keeps its colors with a static treatment when reduced motion is enabled or WebGL is unavailable.
- **Depth** — recorded portrait poses, scroll-driven perspective, glass navigation, and pointer-reactive cards.

## 🛠️ Tech Stack

- **Framework** — React 19 + TypeScript + Vite
- **Styling** — Tailwind CSS with a custom dark design system
- **Graphics & Motion** — WebGL (`ogl`), Framer Motion, and CSS 3D transforms
- **Icons** — Lucide + Simple Icons (`react-icons`)
- **Testing** — Vitest for portrait transitions and animation helpers
- **CI/CD** — GitHub Actions → GitHub Pages on every push to `main`

## 📂 Project Structure

```
src/
├── components/     # Aurora, TiltedCard, project stack, patent and credential decks
├── sections/       # Hero, About, Skills, Services, Projects
│   └── hero/       # Portrait rendering, cursor tracking, and regression test
├── data/           # portfolio.ts — all content lives here (edit-friendly)
└── utils/          # shader math helpers + tests
public/images/hero/ # Portrait fallback and the WebP frames used by the site
```

## 🚀 Getting Started

```bash
npm ci --legacy-peer-deps
npm run dev        # local dev server
npm test           # regression tests
npm run build      # production build (tsc + vite)
npm run preview    # preview the production build
```

Pushes to `main` are built and deployed to GitHub Pages automatically.

---

© 2026 **KADHEER VEL RAJ N** — All rights reserved.
