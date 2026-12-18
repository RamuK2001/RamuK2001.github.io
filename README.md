# Ramakrishna Karnati | Data & AI Engineer

[Portfolio](https://ramuk2001.github.io/) built with React 18, Vite and Tailwind CSS. The site is a single page. Native hash links keep existing GitHub Pages URLs such as `#/experience`, `#/about`, `#/certifications` and `#/contact` working. Skills are at `#/skills`.

## Local development

Use Node.js and npm.

```sh
npm ci
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

Vite writes the production site to `docs/`. To publish an update, commit the source and rebuilt `docs/` together and push to the branch served by GitHub Pages. This repository uses `main` and `/docs`.

## Updating the portfolio

- Edit contact details, skills, employers, project details and credential links in `src/data/portfolio.js`.
- Edit the introduction and metrics in `src/pages/Home.jsx`, and the biography, education and awards in `src/pages/About.jsx`.
- Replace `public/Ramakrishna_Karnati_Data_and_AI_Engineer.pdf` to update both résumé downloads. The optional manual Overleaf workflow also writes to this path. Check its Overleaf project before using it to replace the local PDF.
- Edit the homepage technology diagram in `src/components/TechStack.jsx`. The product icons are local SVGs in `public/assets/logos/`. The social preview in `public/portfolio-preview.png` is a 1200 × 630 capture of the introduction and diagram.
- The eight career highlights count up once as they enter the viewport. With reduced motion enabled, visitors see the final values immediately.
- `src/components/BackgroundVisuals.jsx` draws the fixed data pipeline and neural network. The header button pauses both the background and the stack diagram. Visitors who prefer reduced motion get a still view by default.
- Fonts and their licenses are in `public/fonts/`. The contact form uses the existing Formspree endpoint in `src/pages/Contact.jsx`.

## Technology diagram credits

The diagram documents the platforms used in my data and AI work. Azure Data Factory, Azure Databricks and Azure DevOps use [Microsoft Azure architecture icons](https://learn.microsoft.com/en-us/azure/architecture/icons/). The Fabric icon comes from [Microsoft Fabric icons](https://learn.microsoft.com/en-us/fabric/fundamentals/icons). The [Azure mark from Devicon](https://github.com/devicons/devicon/blob/master/icons/azure/azure-original.svg) is distributed with its [license](public/assets/logos/devicon-LICENSE.txt). Agentic AI uses the Lucide BrainCircuit symbol.

## Before publishing

Check mobile navigation, hash links opened in a new tab, both themes, the animation toggle, experience accordions and the résumé download. The preview should serve the same PDF as the one in `public/`.
