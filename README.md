# Deepanshu · portfolio

Personal portfolio built with Angular and Tailwind CSS, prerendered to static files.
Visitors choose a profile (Recruiter, Developer, Collaborator, or just browsing) and
get a layout made for them.

The full plan, structure and edit guide are in [docs/PLAN.md](docs/PLAN.md).

## Run it

```bash
npm install
npm start          # http://localhost:4200
npm run build      # output: dist/deepanshu-portfolio/browser
```

## Make it yours

All the words live in `src/app/content/`. Start with `site.ts`, then:

```bash
npm run todo       # lists everything still using placeholder values
```

Also add your resume as `public/resume.pdf`.

## Where things are

| Folder | What it holds |
|---|---|
| `src/app/content/` | Your details, projects, skills, roadmap (edit these) |
| `src/app/pages/` | One file per page layout |
| `src/app/shared/` | Header, footer, project tile, icons |
| `src/styles.css` | Colours and fonts (design tokens) |
| `public/` | Files served as-is (favicon, resume.pdf) |
