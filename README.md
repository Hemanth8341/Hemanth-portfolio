# Bhooreddy Gari Hemanth Reddy — Portfolio

A modern, high-performance portfolio website built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Three.js**.  
Features a sleek dark-and-crimson cybernetic aesthetic, an interactive 3D particle constellation background, smooth scroll animations, and a fully responsive layout across mobile, tablet, and desktop.

## Live Demo
Deployed on Vercel: `[Your Vercel URL Here]`

## Features
- **3D Interactive Particle Constellation:** Built with Three.js (`@react-three/fiber` & `@react-three/drei`) that reacts dynamically to mouse movement.
- **Cinematic Circular Preloader:** Mobile-responsive intro featuring a circular `HR` emblem with dual rotating gradient orbital rings and live progress counter.
- **Dynamic Hero Section:** Typewriter role switcher, animated stats counters (`11+` Projects, `4+` Internships, `120+` Students Trained), and resume view/download actions.
- **Floating Glass Navbar:** Centered, mobile-friendly capsule navigation with real-time scroll progress bar and active section indicator.
- **Interactive Cursor Glow & Section Dividers:** Ambient crimson cursor spotlight (desktop) and animated section transitions.
- **Complete Portfolio Sections:** Experience & Education, Filterable Featured Projects, Tech Stack & Proficiency Meters, Achievements & Certifications, and Direct Contact Form.

## Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS, Framer Motion
- **3D & Graphics:** Three.js, React Three Fiber, Drei, Bootstrap Icons
- **Deployment:** Vercel

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run client
   ```
   *(Or run `npm run dev` to start both the Vite frontend and Express backend together.)*

3. **Build for production:**
   ```bash
   npm run build
   ```

## Deployment (Vercel)
This project is configured for seamless deployment on Vercel:
1. Push your code to GitHub (`git push origin master`).
2. Import the repository in the [Vercel Dashboard](https://vercel.com/dashboard).
3. Vercel automatically detects **Vite** (`npm run build` → `dist`).
4. Click **Deploy**.
