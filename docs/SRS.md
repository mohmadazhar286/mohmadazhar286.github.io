# Software Requirements Specification — am-ai

| | |
|---|---|
| App | am-ai (`am-ai`) |
| Document | Software Requirements Specification · pack item 1 · format v1 |
| App version | 1.0.0 (`package.json:3`) |
| Branch | To be confirmed by owner: branch not checked (git metadata was not read) |
| Last verified against code | 2026-11-17 |
| Status | Reviewed 2026-11-17 |
| Owner | To be confirmed by owner: name or role |

## 1. Purpose and scope
am-ai is the personal academic and professional portfolio website of Dr. Mohmad Azhar Teli (`app/index.html:10`, `app/src/main.jsx:162`). It is a single static page built with React and Vite and published as static files (`README.md:3`, `README.md:18`). Stack: React 19, Vite 8, `@vitejs/plugin-react` 6, `lucide-react` 1, plain CSS, JavaScript (JSX), Node ES modules (`package.json:23-31`).

In scope: the one-page site, its build, and the copy step that places the build at the repository root. Out of scope: a back end, a database, accounts, forms, a CMS. None exist in the code.

`academicpages.github.io/` is a vendored, unmodified copy of the public "Academic Pages" Jekyll template (default `_config.yml` values such as `title: "Your Name / Site Title"` at `academicpages.github.io/_config.yml:12`). It is git-ignored (`.gitignore:1`), has its own git metadata, and is not used by the build or by the live page. See ARCHITECTURE.md section 2.

## 2. Users and roles
| Role | Who | Can do |
|---|---|---|
| Visitor | Anyone with the site address | Read the page, follow links, download two PDFs, open an email draft |
| Maintainer | Site owner or delegate | Edit `app/src/main.jsx`, rebuild, publish (USER_GUIDE.md section 4) |

The code has no sign-in and no roles (SECURITY.md section 1).

## 3. Functional requirements
| ID | Requirement | Status | Source |
|---|---|---|---|
| FR-NAV-001 | A header shows a brand link "MAT" (aria-label "Home") to `#top` and a navigation (aria-label "Main navigation") with links Academia, Research, Training, Development, Contact to `#academia`, `#research`, `#training`, `#development`, `#contact`. | Implemented | `app/src/main.jsx:25-31`, `:121-132` |
| FR-NAV-002 | The brand link points to `#top`, which is the `main` element. | Implemented | `app/src/main.jsx:124`, `:158` |
| FR-NAV-003 | Sections Profile, Research identity, Publications, Skills and Experience have no header link; they are reached by scrolling. | Implemented | `app/src/main.jsx:185`, `:208`, `:226`, `:256`, `:265` |
| FR-HERO-001 | The hero shows the eyebrow "Academia \| AI Research \| Training \| Core Development", the heading "Dr. Mohmad Azhar Teli" and an introductory paragraph. | Implemented | `app/src/main.jsx:161-165` |
| FR-HERO-002 | The hero has three buttons: "Resume" (opens `assets/files/Mohmad-Azhar-Teli-Resume.pdf`), "Profile" (opens `assets/files/Mohmad-Azhar-Teli-Profile.pdf`) and "Email" (opens a `mailto:` draft to the owner). | Implemented | `app/src/main.jsx:167-169` |
| FR-HERO-003 | A portrait panel shows `assets/img/azhar.jpeg` (alt "Dr. Mohmad Azhar Teli") and a "Current focus" note. | Implemented | `app/src/main.jsx:172-178` |
| FR-SEC-001 | Four pillar cards (Academia, AI Research, Training, Core Development) are shown below the hero. | Implemented | `app/src/main.jsx:33-54`, `:181-183` |
| FR-SEC-002 | Section "Profile" with heading "I move between research, code, training, and academic systems." and three paragraphs. | Implemented | `app/src/main.jsx:185-195` |
| FR-SEC-003 | Section "Academia" lists 4 entries (3 degrees and academic service). | Implemented | `app/src/main.jsx:56-61`, `:197-206` |
| FR-SEC-004 | Section "Research identity" (heading "Identifiers and research profiles.") lists 4 profile links (ORCID, Scopus Author ID, ResearchGate, LinkedIn) that open in a new tab with `rel="noreferrer"`. | Implemented | `app/src/main.jsx:63-68`, `:208-218` |
| FR-SEC-005 | Section "Research" shows 5 icon cards. | Implemented | `app/src/main.jsx:70-76`, `:220-224` |
| FR-SEC-006 | Section "Publications" ("Selected research output.") lists 6 items, each title a link opening in a new tab. Items 5 and 6 link to a ResearchGate profile, not to the paper. | Implemented | `app/src/main.jsx:78-85`, `:226-236` |
| FR-SEC-007 | Section "Tutoring and training" shows 4 icon cards. | Implemented | `app/src/main.jsx:87-92`, `:238-242` |
| FR-SEC-008 | Section "Core development" ("Systems I can plan, build, and hand over.") shows 6 project cards. | Implemented | `app/src/main.jsx:94-101`, `:244-254` |
| FR-SEC-009 | Section "Skills" shows 6 icon cards; icons are assigned by position in a fixed 6-icon array. | Implemented | `app/src/main.jsx:103-110`, `:256-263` |
| FR-SEC-010 | Section "Experience" shows a timeline of 6 entries (date, title, text). | Implemented | `app/src/main.jsx:112-119`, `:265-277` |
| FR-CON-001 | A contact block has two buttons: one labelled with the owner's email address (opens a `mailto:` draft) and "LinkedIn" (new tab). | Implemented | `app/src/main.jsx:279-288` |
| FR-CON-002 | A footer shows the owner's name and a place line. | Implemented | `app/src/main.jsx:290-293` |
| FR-META-001 | The page title is "Dr. Mohmad Azhar Teli \| AI Researcher and Developer" and a meta description is set. | Implemented | `app/index.html:10`, `:6-9` |
| FR-BLD-001 | `npm run build` runs the Vite build into `dist/` then copies `dist/index.html` to the repository root and `dist/assets` into root `assets/`. | Implemented | `package.json:9`, `vite.config.js:9`, `scripts/copy-dist-to-root.mjs:9-18` |
| FR-BLD-002 | The build removes old root `assets/index-*.js` and `assets/index-*.css` before copying the new ones. | Implemented | `scripts/copy-dist-to-root.mjs:12-16` |
| FR-BLD-003 | Files placed in `app/public/` (two PDFs and one image) are published under `assets/`. | Implemented | `app/public/assets/`, `scripts/copy-dist-to-root.mjs:18` |
| FR-DEV-001 | `npm run dev` serves the site locally on 127.0.0.1; `npm run preview` previews a build on 127.0.0.1. | Implemented | `package.json:8`, `:10` |
| FR-HOST-001 | The built files at the repository root are meant for GitHub Pages hosting. | Partial | `README.md:3`, `README.md:18`, `.nojekyll`; the host, repository wiring and live address are not in the code |
| FR-SEC-011 | The README lists the sections Academia, Research, Training and tutoring, Core development and AI skills, Experience, Publications. | Partial | `README.md:20-27`; the page also has Profile, Research identity and Skills sections, so the README list is incomplete |

## 4. Non-functional requirements
| ID | Requirement | Status | Source |
|---|---|---|---|
| NFR-PORT-001 | Output uses relative paths (`base: './'`) so it works from a sub-path. | Implemented | `vite.config.js:6` |
| NFR-ACC-001 | Landmarks and labels exist: header, nav, main, footer, aria-labels on brand, nav, portrait panel and pillar grid, image alt text. Contrast and keyboard behaviour were not tested. | Partial | `app/src/main.jsx:124-125`, `:172-173`, `:181` |
| NFR-RESP-001 | The stylesheet has two breakpoints (max-width 980px and 680px). Not tested on devices. | Partial | `app/src/styles.css:416`, `:437` |
| NFR-SEC-001 | No back end, no storage, no third-party scripts or calls at runtime; external links are plain anchors. | Implemented | `app/src/main.jsx` (whole file), SECURITY.md |
| NFR-QA-001 | Automated tests and lint. | Planned | None exist: `AGENTS.md:5-6` states Test and Lint as "none"; `package.json:7-11` has no test script |
| NFR-REL-001 | Source of truth is `C:\dev\apps\am-ai`, changed through devhub claims and worktrees. | Implemented | `AGENTS.md:11-14` |

## 5. Constraints and assumptions
- All site content is hard-coded in `app/src/main.jsx`; there is no content file or CMS.
- Built files are committed at the repository root, because GitHub Pages serves them from there (`README.md:18`). `dist/` is git-ignored (`.gitignore:3`).
- Commands use `npm.cmd` on Windows PowerShell (`README.md:8-15`, `AGENTS.md:7`).
- Assumption: the live address is derived from the repository `mohmadazhar286.github.io` named in `package.json:14`; not proven by code.

## 6. Traceability index
| Area | IDs | Test cases |
|---|---|---|
| Navigation | FR-NAV-001 to 003 | None (no tests exist) |
| Hero | FR-HERO-001 to 003 | None |
| Sections | FR-SEC-001 to 011 | None |
| Contact and meta | FR-CON-001, 002, FR-META-001 | None |
| Build and hosting | FR-BLD-001 to 003, FR-DEV-001, FR-HOST-001 | None; manual checks in ARCHITECTURE.md section 8 |
| Non-functional | NFR-* | None |

## Open questions
- To be confirmed by owner: Q-01 the live address and the exact GitHub Pages configuration (branch and folder served).
- To be confirmed by owner: Q-02 who is the document owner and which git branch is current.
- To be confirmed by owner: Q-03 should the README section list be updated, or is the page the authority?

## Sources
- `README.md`, `AGENTS.md`, `CLAUDE.md` (only imports AGENTS.md), `package.json`, `vite.config.js`, `index.html`, `.gitignore`
- `app/index.html`, `app/src/main.jsx`, `scripts/copy-dist-to-root.mjs`
- `academicpages.github.io/_config.yml`, `academicpages.github.io/README.md`, `academicpages.github.io/package.json`
