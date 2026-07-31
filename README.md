# Aakarsh muskan - Portfolio

A modern, animated portfolio website built with React 19, TypeScript, GSAP, and TailwindCSS v4.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1-06B6D4?logo=tailwindcss)
![GSAP](https://img.shields.io/badge/GSAP-3.14-88CE02?logo=greensock)
![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite)

## ✨ Features

-   **Smooth Animations** - Powered by GSAP with ScrollTrigger for scroll-based animations
-   **Modern UI** - Clean, responsive design with TailwindCSS v4
-   **Loading Screen** - Custom loading screen with asset preloading
-   **Custom Cursor** - Interactive target cursor effect
-   **Smooth Scrolling** - Lenis smooth scroll integration
-   **Morphing Text** - Dynamic text animations
-   **Icon Cloud** - 3D animated technology icon cloud
-   **Optimized Performance** - Asset preloading, code splitting, and modern build tooling

## 🛠️ Tech Stack

### Core

-   **React 19** - Latest React with React Compiler
-   **TypeScript** - Type-safe development
-   **Vite 7** - Next-gen frontend tooling

### Styling

-   **TailwindCSS v4** - Utility-first CSS framework
-   **tw-animate-css** - Animation utilities

### Animations

-   **GSAP** - Professional-grade animations
-   **@gsap/react** - React hooks for GSAP
-   **Motion** - Animation library
-   **Lenis** - Smooth scroll library

### UI Components

-   **Lucide React** - Icon library
-   **class-variance-authority** - Component variants
-   **clsx & tailwind-merge** - Class utilities

## 📁 Project Structure

```
src/
├── assets/
│   ├── fonts/           # Custom web fonts (woff2)
│   └── webpImages/      # Optimized WebP images
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── LoadingScreen.tsx
│   │   ├── targetCursor.tsx
│   │   ├── morphing-text.tsx
│   │   ├── typing-animation.tsx
│   │   ├── icon-cloud.tsx
│   │   └── cardAnimated.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Achivements.tsx
│   └── Contact.tsx
├── sub_components/
│   └── navBar.tsx
├── lib/
│   └── utils.ts         # Utility functions
├── App.tsx              # Main app component
├── constants.ts         # Project data & constants
├── gsap.config.ts       # GSAP configuration
├── types.ts             # TypeScript types
├── index.css            # Global styles
└── main.tsx             # Entry point
```

## 🚀 Getting Started

### Prerequisites

-   Node.js 18+
-   npm or yarn

### Installation

1. Clone the repository:

    ```bash
    git clone https://github.com/Prithvi824/Portfolio-Source-Code.git
    cd Portfolio-Source-Code
    ```

2. Install dependencies:

    ```bash
    npm install
    ```

3. Start the development server:

    ```bash
    npm run dev
    ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 📜 Available Scripts

| Script            | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start development server with hot reload |
| `npm run build`   | Type-check and build for production      |
| `npm run lint`    | Run ESLint for code quality              |
| `npm run preview` | Preview production build locally         |

## 🎨 Sections

1. **Hero** - Landing section with animated background
2. **About** - Personal introduction with tech stack icon cloud
3. **Projects** - Featured projects showcase
4. **Achievements** - Certifications and accomplishments
5. **Contact** - Contact form and social links

## ⚡ Performance Optimizations

-   **Asset Preloading** - Images, videos, and fonts are preloaded during the loading screen
-   **WebP Images** - All images optimized in WebP format
-   **WOFF2 Fonts** - Compressed web font format
-   **Vendor Chunking** - React and GSAP split into separate chunks for better caching

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Aakarsh muskan**

-   GitHub: [@Prithvi824](https://github.com/Prithvi824)

---

Built with ❤️ using React & GSAP
