# Ganesh K, portfolio

React + Vite + three.js (react-three-fiber). No backend.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Editing content
Everything you'd want to change is in `src/data/cv.js`: roles, projects (with their diagram nodes), papers, certifications, skills and the "Ask my résumé" corpus, which is built automatically from the same data.

Replace `public/Ganesh_K_Resume.pdf` when you update the CV.

## Deploy to Vercel
Import the folder in Vercel (framework preset: Vite) or run `npx vercel` from this directory.
