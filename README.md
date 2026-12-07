# Security Casebook

Shivprasad Gudimella’s cybersecurity engineering portfolio is an editorial-style single page built with Vite and vanilla JavaScript. Visitors can investigate a simulated three-host incident, open project files, and explore experience, focus areas, education, and contact information.

Portfolio content lives in `src/data/portfolio.js`. The incident exercise uses local sample logs in `src/ui/IncidentExercise.js`.

## Local development

```bash
npm install
npm run dev
```

## Production build and preview

```bash
npm run build
npm run preview
```

For Vercel or Netlify, use the Vite preset, `npm run build` as the build command, and `dist` as the output directory.

## GitHub Pages

The personal site serves the `docs/` directory on `main`. After changing portfolio content, run `npm run build:pages`, ensure `docs/.nojekyll` is present, and commit the updated source and generated site together.
