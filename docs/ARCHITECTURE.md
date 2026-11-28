# Architecture and Design — am-ai

| | |
|---|---|
| App | am-ai (`am-ai`) |
| Document | Architecture and Design · pack item 2 · format v1 |
| App version | 1.0.0 (`package.json:3`) |
| Branch | To be confirmed by owner: branch not checked (git metadata was not read) |
| Last verified against code | 2026-11-17 |
| Status | Reviewed 2026-11-17 |
| Owner | To be confirmed by owner: name or role |

## 1. Overview and context
am-ai is a client-side single-page site. A browser loads `index.html`, which loads one JavaScript bundle and one stylesheet; React renders the whole page from arrays defined in `app/src/main.jsx`. There is no server code, API, database or runtime network call made by the app itself.

```
[main.jsx data arrays + components] --vite build--> [dist/] --copy script--> [repo root: index.html + assets/]
                                                                                    |
                                                          static host (GitHub Pages, per README) --> [Visitor browser]
```

## 2. Components and layout
| Component | Location | Responsibility |
|---|---|---|
| Page source | `app/src/main.jsx` (298 lines) | Content arrays, components `Header`, `Section`, `IconCard`, `App`, and mount into `#root` (`:298`) |
| Styles | `app/src/styles.css` (493 lines) | All styling, CSS variables at `:2-12`, breakpoints `:416`, `:437` |
| Dev HTML shell | `app/index.html` | Title, description, `#root`, loads `/src/main.jsx` (`:14`) |
| Static inputs | `app/public/assets/files/` (2 PDFs), `app/public/assets/img/` (1 JPEG) | Copied by Vite to `dist/assets/` |
| Build config | `vite.config.js` | `root: 'app'`, `base: './'`, React plugin, `outDir: '../dist'`, `emptyOutDir: true` |
| Copy script | `scripts/copy-dist-to-root.mjs` (18 lines) | Publishes `dist` to the repository root |
| Built output (committed) | root `index.html`, `assets/index-Co1ISe_v.js`, `assets/index-BOAgcwak.css`, `assets/files/`, `assets/img/`, `.nojekyll` | What the static host serves |
| Stale file | `assets/styles.css` (7,698 bytes, dated 2026-05-13) | Not referenced by root `index.html`; leftover, not produced by the current build |
| Vendored template | `academicpages.github.io/` | Unmodified Academic Pages (Jekyll) template with its own git metadata; git-ignored (`.gitignore:1`); not read by the build, not referenced by the page. Not a deploy target and the live site is not generated from it |
| Build output (ignored) | `dist/` | Intermediate Vite output (`.gitignore:3`); not inspected |
| Dependencies | `node_modules/`, `package-lock.json` | Not inspected / lockfile present |

Root `index.html` references `./assets/index-Co1ISe_v.js` and `./assets/index-BOAgcwak.css` (`index.html:11-12`); both files exist in `assets/`.

## 3. Data flow
1. The browser loads root `index.html` and the hashed JS and CSS (`index.html:11-12`).
2. `createRoot(...).render(<App />)` runs (`app/src/main.jsx:298`).
3. `App` maps constant arrays (`links`, `pillars`, `academia`, `identifiers`, `research`, `publications`, `training`, `development`, `skills`, `experience`; `app/src/main.jsx:25-119`) to markup.
4. Interaction is limited to in-page anchors, outbound links, PDF links and `mailto:` links. There is no application state and no event handler in the code.

## 4. Key decisions
| Decision | Reason | Date |
|---|---|---|
| Content as JS arrays in one file | Simplest for one maintainer. Reason not written in the repository | To be confirmed by owner |
| Built files committed at the repository root | GitHub Pages serves the root (`README.md:18`) | To be confirmed by owner |
| `base: './'` | Relative asset paths (`vite.config.js:6`) | To be confirmed by owner |
| Icons from `lucide-react` | Declared dependency (`package.json:24`) | To be confirmed by owner |

## 5. External integrations and dependencies
| Name | Purpose | Where used | Status |
|---|---|---|---|
| ORCID, Scopus, ResearchGate, LinkedIn | Outbound profile links | `app/src/main.jsx:63-68` | Implemented |
| DOI links (4) and ResearchGate profile (2 items) | Publication links | `app/src/main.jsx:79-84` | Implemented |
| `mailto:` | Email draft | `app/src/main.jsx:169`, `:285` | Implemented |
| GitHub Pages | Static hosting | `README.md:3`; no workflow or config file seen | Partial |
| npm: react, react-dom, lucide-react, vite, @vitejs/plugin-react | Runtime and build | `package.json:23-31` | Implemented |
| Web fonts | None loaded; font stack starts with Inter if installed, else system fonts | `app/src/styles.css:30` | Implemented |

## 6. Risks and technical debt
| ID | Risk | Where | Effect |
|---|---|---|---|
| R-01 | Stale `assets/styles.css` left in the published folder; the copy script only deletes `index-*.js/css` | `scripts/copy-dist-to-root.mjs:12-16`; `assets/styles.css` | Dead file served publicly; confusion |
| R-02 | Build output committed alongside source; a forgotten rebuild leaves the live site out of date | `README.md:18` | Live page differs from source |
| R-03 | No tests and no lint | `AGENTS.md:5-6` | Regressions found only by eye |
| R-04 | Two publication items link to a profile page, not the paper | `app/src/main.jsx:83-84` | Weak citations |
| R-05 | A large unmodified vendored template sits in the project folder (git-ignored) | `.gitignore:1` | Clutter; can be mistaken for the live site |
| R-06 | Nav links omit five sections | `app/src/main.jsx:25-31` | Navigation gaps |

## 7. Data sources
The site's data is hard-coded in `app/src/main.jsx:25-119`: 10 arrays (counts: links 5, pillars 4, academia 4, identifiers 4, research 5, publications 6, training 4, development 6, skills 6, experience 6). No markdown, JSON, CMS or generated content. No script generates content; the only script copies build output.

## 8. Routes, screens and test notes
Routes: one page, no router. Anchors: `#top`, `#academia`, `#profile`, `#identifiers`, `#research`, `#publications`, `#training`, `#development`, `#skills`, `#experience`, `#contact`. Sections in page order: hero, pillars, Profile, Academia, Research identity, Research, Publications, Tutoring and training, Core development, Skills, Experience, contact block, footer.

Tests: 0 test files, 0 test scripts (`package.json:7-11`, `AGENTS.md:5`). Manual check after a build: `npm run preview`, open the printed 127.0.0.1 address, scroll all sections, click each nav link, "Resume", "Profile", the portrait and both PDFs load, and outbound links open.

## Open questions
- To be confirmed by owner: Q-04 is `assets/styles.css` safe to remove, and is `academicpages.github.io/` still needed?
- To be confirmed by owner: Q-05 how is the site published (push to a `mohmadazhar286.github.io` repository, and from which branch and folder)?

## Sources
- `app/src/main.jsx`, `app/src/styles.css`, `app/index.html`, `index.html`, `vite.config.js`, `scripts/copy-dist-to-root.mjs`, `package.json`, `.gitignore`, `README.md`, `AGENTS.md`
- Directory listings of root, `app/`, `assets/`, `scripts/`, `academicpages.github.io/`
