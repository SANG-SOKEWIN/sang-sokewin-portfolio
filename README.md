# SANG Sokewin

Student builder and organizer based in Phnom Penh, Cambodia. This repository holds the source for my personal portfolio.

**Live site:** https://sang-sokewin.github.io/sang-sokewin-portfolio/

## About me

I build practical software, from language tools for Khmer speakers to business apps for small teams. Outside of code, I take on leadership and organizing roles in student government, startup communities, and charity events.

## Featured projects

- **Synctype**: converts Romanized Khmer into Khmer script using dictionary lookup and MarianMT translation. Built with FastAPI, React, and Vite.
- **Invoice Generator**: a desktop app for creating, managing, and tracking invoices, with customer, inventory, and tax workflows.

## Skills

- **Languages and databases:** Python, Java, C++, JavaScript, HTML, SQLite
- **Frameworks and tools:** FastAPI, React, Vite, customtkinter, docxtpl
- **Professional tools:** Microsoft Office, Excel, Google Workspace

## Contact

Email: sokewinsang@gmail.com

---

## Built with

React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide icons. Deployed to GitHub Pages with GitHub Actions.

## Run it locally

```bash
npm install
npm run dev
```

Build the production site into `dist/` and preview it:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  main.tsx       App entry point
  portfolio.tsx  Page layout and components
  content.ts     All text, projects, experience, and skills
  globals.css    Styles
public/assets/   Images (profile, projects, events, certificates)
```

## Updating content

Edit `src/content.ts` to change text, projects, experience, or skills. Put images in `public/assets/` and keep the paths in `src/content.ts` matching the file names.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
