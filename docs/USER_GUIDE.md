# User Guide — am-ai

| | |
|---|---|
| App | am-ai (`am-ai`) |
| Document | User Guide · pack item 9 · format v1 |
| App version | 1.0.0 (`package.json:3`) |
| Branch | To be confirmed by owner: branch not checked (git metadata was not read) |
| Last verified against code | 2026-11-17 |
| Status | Reviewed 2026-11-17 |
| Owner | To be confirmed by owner: name or role |

## 1. Who this is for
Visitors who read the portfolio, and the maintainer who keeps its content current.

## 2. Getting started
Open the site address (To be confirmed by owner: live address). The first screen shows the header with the brand "MAT" and links Academia, Research, Training, Development, Contact; below it, the line "Academia | AI Research | Training | Core Development", the heading "Dr. Mohmad Azhar Teli", and buttons Resume, Profile and Email, beside a portrait with a "Current focus" note.

## 3. Tasks
### Visitor: read the page
1. Scroll, or click a header link to jump to Academia, Research, Training, Development or Contact.
2. The sections Profile, Research identity, Publications, Skills and Experience are reached by scrolling.

### Visitor: get the Resume or Profile
1. Click "Resume" or "Profile" in the first screen.
2. The PDF opens or downloads, depending on the browser.

### Visitor: contact the owner
1. Click "Email" (first screen) or the button showing the email address (bottom block). Your mail program opens a new draft.
2. Or click "LinkedIn" in the bottom block; it opens in a new tab.

### Visitor: open a publication
1. In "Selected research output.", click the paper title. It opens in a new tab.

## 4. Content updates (maintainer)
All text lives in `app/src/main.jsx`. Work under a devhub claim and worktree (`AGENTS.md:11-14`).
1. Edit the matching array, keeping the same number of items per row: `links` (`:25`), `pillars` (`:33`), `academia` (`:56`), `identifiers` (`:63`), `research` (`:70`), `publications` (`:78`), `training` (`:87`), `development` (`:94`), `skills` (`:103`), `experience` (`:112`). Line numbers will shift as you edit.
2. Row shapes: academia, development, skills: [title, text]. identifiers: [label, value, link]. research, training: [title, text, icon]. publications: [venue, title, text, link]. experience: [date, title, text].
3. Skills icons are picked by position from a 6-item list (`:259`); adding a 7th skill needs a new icon there. Research and training icons are named in each row and must be among the imports at `:3-22`.
4. Heading texts and the hero paragraph are written directly in the JSX (`:161-165`, `:185-188`, `:279-283`).
5. To replace the Resume, Profile or portrait, overwrite the file with the same name in `app/public/assets/files/` or `app/public/assets/img/` (`Mohmad-Azhar-Teli-Resume.pdf`, `Mohmad-Azhar-Teli-Profile.pdf`, `azhar.jpeg`).
6. Run `npm.cmd run build`, then `npm.cmd run preview` and check the page (see ARCHITECTURE.md section 8).
7. Commit source and regenerated root files, then follow the devhub steps in OPERATIONS.md section 3.

Do not edit root `index.html` or `assets/index-*` by hand; they are overwritten by the build.

## 5. Troubleshooting
| Problem | What to do |
|---|---|
| Page blank after a change | Check the browser console; usually a syntax error or an icon not imported in `app/src/main.jsx` |
| Old content still shows on the live site | The build output was not regenerated or published; rebuild and republish. Browser cache may also need a hard refresh |
| A PDF or the portrait does not load | Confirm the file name and folder under `app/public/assets/`, then rebuild |
| A link does not open | Check the address in the data array |

## Open questions
- To be confirmed by owner: Q-12 the live address to give visitors.

## Sources
- `app/src/main.jsx`, `app/index.html`, `package.json`, `AGENTS.md`, `README.md`, `app/public/assets/` listing
