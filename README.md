# Gowtham Arivarasan — Portfolio

A single-page portfolio website built with React + Vite + Tailwind CSS + Framer Motion.

## Tech Stack

- **React** 18.3.1
- **TypeScript** 5.5
- **Vite** 5.4
- **Tailwind CSS** 3.4
- **Framer Motion** 12.40

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
gowtham-portfolio/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tsconfig.node.json
├── postcss.config.js
├── tailwind.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.tsx
    ├── App.tsx
    └── index.css
```

## Deploy

### Vercel
```bash
npx vercel --prod
```

### Netlify
```bash
npx netlify-cli deploy --prod --dir=dist
```

### GitHub Pages
Push the `dist/` folder to the `gh-pages` branch after running `npm run build`.
