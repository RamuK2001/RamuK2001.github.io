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
- Edit `columns` for the two desktop columns and `coreStack` for the mobile diagram in `src/components/TechStack.jsx`. Both use the same logo map. The social preview in `public/portfolio-preview.png` is a 1200 × 630 capture of the desktop introduction and stack.
- The name and section headings type out once as they enter the viewport. The rest of the text appears immediately. The eight career highlights count up independently. Reduced motion shows complete headings and final values right away.
- A light traces one tool group at a time. Hovering keeps the trace on that group until the pointer leaves. On touch screens, tapping a group brings it forward in the sequence. The mobile diagram sends a signal to the selected row first.
- Experience tags and buttons catch the light on hover. Certification badges replay their reflection when the card receives keyboard focus or the pointer enters it. The experience timeline follows scroll progress in browsers that support view timelines.
- `src/components/Motion.jsx` connects the header control and the system’s reduced motion preference. Pausing stops the background and tool animations, finishes headings and counters, and makes navigation and project panels instant. Resuming keeps completed content in place.
- Fonts and their licenses are in `public/fonts/`. The contact form uses the existing Formspree endpoint in `src/pages/Contact.jsx`.

## Logo and icon credits

The site serves its images from `public/assets/logos/` and bundles the remaining icons with the app.

- The employer logos come from [Tiger Analytics](https://www.tigeranalytics.com/wp-content/uploads/2023/09/favicon-Tiger-Analytics_-300x300.png), [Infosys via Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Infosys_logo.svg) and [Capgemini](https://www.capgemini.com/wp-content/themes/capgemini2025/resources/assets/images/capgemini-mobile-logo-blue.svg).
- Microsoft provides the [Azure architecture icons](https://learn.microsoft.com/en-us/azure/architecture/icons/) and [Fabric icons](https://learn.microsoft.com/en-us/fabric/fundamentals/icons).
- The Azure mark comes from [Devicon](https://github.com/devicons/devicon) under its [license](public/assets/logos/devicon-LICENSE.txt).
- The Amazon EC2, RDS and ECS icons and the PostgreSQL and Redis logos come from the [SVG Logos collection](https://github.com/gilbarbara/logos).
- The Spark SQL icon comes from the [Apache Spark website](https://github.com/apache/spark-website/blob/asf-site/images/sql-analytics-icon.svg) under the [Apache License](public/assets/logos/spark-LICENSE.txt).
- Agentic AI uses the Lucide BrainCircuit symbol. Font Awesome and Simple Icons supply the remaining icons via React Icons.

## Before publishing

Check mobile navigation, hash links opened in a new tab, both themes, the animation toggle, experience accordions and the résumé download. The preview should serve the same PDF as the one in `public/`.
