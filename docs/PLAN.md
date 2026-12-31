# Portfolio site: plan

A personal portfolio in a streaming-app style. Visitors pick who they are
("Who's watching?") and get a layout made for them.

## 1. Goals

1. Show who I am and what I build within 10 seconds of landing.
2. Give three kinds of visitor a page that answers their question fast.
3. Stay easy to edit: changing text, projects or links should never mean touching layout code.
4. Cost nothing to host and load fast (static files, no server).

## 2. Visitors and their pages

| Visitor | Route | Question they have | Look |
|---|---|---|---|
| Just browsing | `/browse` | What is this person about? | Dark, streaming rows |
| Recruiter | `/recruiter` | Can they do the job? How do I reach them? | Light, resume-style |
| Developer | `/developer` | How do they build things? | Code editor |
| Collaborator | `/collaborator` | What are they working on? Can we team up? | Warm roadmap board |
| (any) | `/projects/:slug` | Tell me more about this project | Dark, "title page" |
| (first visit) | `/` | Who's watching? | Profile picker |

## 3. Stack, and why

| Piece | Choice | Why |
|---|---|---|
| Framework | Angular 22, standalone components, signals | Already your main front-end stack, so you can edit it comfortably. |
| Rendering | Prerendered to static HTML at build time (`outputMode: "static"`) | Fast first paint, good for search and link previews, hosts anywhere. |
| Styling | Tailwind CSS v4, design tokens in `src/styles.css` | Change a colour once and it changes everywhere. No CSS files per component. |
| Fonts | Self-hosted from npm (`@fontsource/*`) | No Google request at runtime, builds work offline. |
| Content | Typed TypeScript files in `src/app/content/` | Autocomplete and type errors catch typos. No CMS or database to run. |
| Hosting | Any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages) | Free tiers are enough. |

Not used on purpose: a CMS (overkill for one editor), a backend (nothing to store), a UI kit (the design is custom).

## 4. Structure

```
src/
  styles.css                 design tokens + a few shared classes
  index.html                 page title, description, share-preview tags
  app/
    app.routes.ts            the route map (every page is lazy-loaded)
    app.routes.server.ts     tells the build which pages to prerender
    content/                 <- the files you edit
      site.ts                name, contact links, status, headline
      projects.ts            projects (one object = one tile + one page)
      roadmap.ts             collaborator board + "Coming soon" row
      skills.ts              skill groups + the numbered stack row
      resume.ts              experience + education
      about.ts               "About me" chapters + testimonials
      profiles.ts            the picker tiles
      models.ts              the types (rarely touched)
    shared/                  icon, header, footer, project tile, row
    pages/                   one folder per route: picker, browse, project,
                             recruiter, developer, collaborator, not-found
public/                      files copied as they are (favicon, resume.pdf)
docs/PLAN.md                 this file
```

Rule of thumb: **content files hold words, `pages/` holds layout.** If you are editing text inside a page file, it probably belongs in `content/`.

## 5. What to edit for what

| I want to... | Edit |
|---|---|
| Change my name, headline, email, links, status | `content/site.ts` |
| Add a project | add an object in `content/projects.ts` (tile, page, recruiter list and developer file appear on their own) |
| Add a build-log step to a project | `buildLog` inside that project |
| Add a roadmap card | `content/roadmap.ts` |
| Change skills | `content/skills.ts` |
| Add a job or a degree | `content/resume.ts` |
| Add an "About" chapter or a testimonial | `content/about.ts` (the testimonials row stays hidden until one exists) |
| Change the brand colour | `--color-accent` in `src/styles.css` |
| Add a new profile | `content/profiles.ts` + a page + a route in `app.routes.ts` |

Everything that still needs your own details is marked `TODO`:

```
npm run todo
```

## 6. Design tokens

All colours and fonts live in `@theme` in `src/styles.css`, grouped by page style
(streaming, recruiter, developer, collaborator). Tailwind turns each token into
classes (`--color-hire` becomes `bg-hire`, `text-hire`, ...).

## 7. Status

Done
- Routes, prerendering, design tokens, self-hosted fonts
- All seven pages built from the approved designs
- Content layer with typed models
- Checked in a real browser at 1440px and 390px wide: no console errors, no sideways scrolling

Needs you
- Fill in the `TODO` values (email, GitHub, LinkedIn, role, notice period, job, degree)
- Add `public/resume.pdf` (the Download resume buttons point to it)
- Replace the remaining placeholder links in `content/projects.ts`

Not done yet / ideas for later
- Share-preview image (`og:image`) for links posted on LinkedIn or WhatsApp
- Remember the chosen profile so returning visitors skip the picker
- A notes/blog section
- Automated tests and an accessibility audit with real assistive tech
- Real-device testing (only checked in desktop Chromium so far)

## 8. Build and deploy

```
npm install
npm start          # dev server at http://localhost:4200
npm run build      # static site in dist/deepanshu-portfolio/browser
```

Upload the `browser` folder to any static host, or connect the repo and set:
build command `npm run build`, publish directory `dist/deepanshu-portfolio/browser`.

Unknown URLs: point the host's "not found" fallback at `index.csr.html`, the
client-rendered shell, so the site's own 404 page shows. (Host settings differ and
this has not been tested on a live host from here.)
