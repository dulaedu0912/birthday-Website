# 🌸 Immersive Floral Birthday Website


https://github.com/user-attachments/assets/92b94523-f766-45f2-bdcd-9198469543e4


An interactive, mobile-optimized birthday website built with React, Vite, Tailwind CSS v4, and Framer Motion. Features a romantic floral theme with animated petals, parallax scrolling, a flower garden, and a love letter section.

## ✨ Features

- **Hero Section** — animated title with rotating rings and floating petal emojis
- **Memories Collage** — scroll-driven parallax photo grid with tap-to-highlight
- **Flower Garden** — interactive flowers that reveal reasons on tap
- **Love Letter** — animated letter with staggered paragraph reveals
- **Finale** — confetti burst, heart pulse, and floating emoji celebration
- **Mobile-first** — touch ripples, swipe hints, and responsive layout throughout

## 🛠️ Built With

- [React 19](https://react.dev/)
- [Vite 7](https://vitejs.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion 12](https://motion.dev/)
- [vite-plugin-singlefile](https://github.com/richardtallent/vite-plugin-singlefile)

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production (single HTML file)
npm run build

# Preview production build
npm run preview
```

## 📸 Adding Photos

1. Place your images in `public/photos/`
2. Update the `PHOTOS` array in `src/components/MemoriesSection.tsx`
3. The grid supports portrait images with a 2-column masonry layout

## 🎨 Customization

- Edit text in the component files under `src/components/`
- Colors use CSS variables defined in `src/index.css`
- Replace the Memories section placeholders with your own photos

## 📄 License

MIT
