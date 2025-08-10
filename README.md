# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

/*
MovieLanding.jsx
A single-file React + Tailwind + Framer Motion + GSAP demo landing page.

Dependencies:
  - react
  - react-dom
  - framer-motion
  - gsap
  - tailwindcss (already configured in your project)

How to use:
1. Place this file in your React app (e.g. src/components/MovieLanding.jsx).
2. Add assets to public/assets: movie-night.jpg, couple.jpg, phone-mock.png
3. Install dependencies: npm i gsap framer-motion
4. Import and render <MovieLanding /> in your app.

This file includes:
- Parallax hero using GSAP + ScrollTrigger
- Sections demonstrating skeuomorphism, claymorphism, neumorphism
- Romantic palette couples section
- Glassmorphism pricing cards
- Morphing SVG shapes
- Framer Motion fade/slide animations for smooth reveals
- Micro-interactions (hover/press)
- CSS-based 3D pop and subtle 3D card tilt

Note: tweak breakpoints, image sizes and animation values to taste.
*/

/*
MovieLanding.jsx — FULL UPGRADE
ALKE — Premium landing page demo for "watch together" app

This single-file component is intended as a high-fidelity demo / playground for your landing page.
It includes:
 - GSAP parallax + ScrollTrigger
 - Framer Motion micro-interactions & reveals
 - React-Three-Fiber 3D scene (morphing blob + floating phone) using @react-three/fiber + @react-three/drei
 - Glassmorphism pricing cards, skeuomorphic/claymorphic/neumorphic samples
 - Romantic palette couples section, morphing SVG shapes
 - More sections: Features, Social Proof, Testimonials, FAQ, Footer
 - Helpful comments and asset suggestions (Unsplash search queries and local asset filenames)

HOW TO USE
1. Install deps:
   npm install gsap framer-motion three @react-three/fiber @react-three/drei

2. Tailwind CSS: ensure Tailwind is configured in your app.

3. Assets: create a folder public/assets and add the following files (suggested Unsplash queries in the comments below):
   - movie-night.jpg          (Unsplash query: "cinema night couple")
   - couple.jpg               (Unsplash query: "couple watching movie")
   - phone-mock.png           (create or download a phone mock image; Unsplash: "phone mockup")
   - poster1.jpg/poster2.jpg  (movie posters: "movie poster minimal")
   - avatar1.jpg/avatar2.jpg  (testimonial avatars: "portrait smiling")

4. Run the app. If you get errors about three/drei use the latest compatible versions.


IMPORTANT: This is a demo. For production, split into smaller components, lazy-load heavy assets and 3D, and optimize images (next/image or similar).
*/