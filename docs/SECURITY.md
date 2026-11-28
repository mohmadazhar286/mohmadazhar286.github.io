# Security — am-ai

| | |
|---|---|
| App | am-ai (`am-ai`) |
| Document | Security · pack item 8 · format v1 |
| App version | 1.0.0 (`package.json:3`) |
| Branch | To be confirmed by owner: branch not checked (git metadata was not read) |
| Last verified against code | 2026-11-27 |
| Status | Reviewed 2026-11-17 |
| Owner | To be confirmed by owner: name or role |

## 1. Authentication and sessions
None. The site is public and static: no sign-in, sessions, cookies, local storage or forms in `app/src/main.jsx`.

## 2. Roles and permissions
| Permission or action | Visitor | Maintainer | Source |
|---|---|---|---|
| Read the page and download the PDFs | Yes | Yes | `app/src/main.jsx:167-168` |
| Change content | No | Yes, by editing source and publishing | `AGENTS.md:11-14` |

Who may publish depends on repository and hosting permissions, which are outside the code: To be confirmed by owner.

## 3. Input and output handling
- Input: the app accepts none (no form, no query-string or storage reads).
- Output: React escapes text rendered from the data arrays; no `dangerouslySetInnerHTML` in `app/src/main.jsx`.
- External links open with `target="_blank" rel="noopener noreferrer"` (`app/src/main.jsx:211`, `:231`, `:286`). The `mailto:` links do not need it. The published bundle in `assets/` still has the older `rel="noreferrer"` (which implies noopener in current browsers) until the next `npm run build`.
- A Content-Security-Policy `<meta>` tag and a referrer policy are set in `app/index.html:5-6` and `index.html:5-6` (self-only scripts, `style-src` allows inline styles because React writes style attributes; `object-src 'none'`; `form-action 'none'`). `frame-ancestors` and other headers cannot be set by a meta tag and come from the host: To be confirmed by owner.
- No upload feature.

## 4. Secrets
The app reads no secrets and no environment keys. `.gitignore:5-18` excludes `.env*`, key and certificate files, and service-account files; per `AGENTS.md:16` secrets would live in `C:\dev\secrets\am-ai\`. No secret scan was run for this document beyond reading the app source and configuration files; no secrets were seen there.

Personal data is published on purpose as site content: a public email address (`app/src/main.jsx:169`, `:285`), research identifiers, a place line in the footer (`:292`) and two PDFs. They are not repeated here. Any change to that content is an owner decision.

## 5. Known risks
| ID | Risk | Where | Effect | Status |
|---|---|---|---|---|
| R-01 | Stale `assets/styles.css` is served from the published folder | `assets/styles.css`; `scripts/copy-dist-to-root.mjs:12-16` | Unneeded public file; contents not reviewed | Confirmed |
| R-02 | Email address in plain text in the page source | `app/src/main.jsx:169`, `:285` | Open to address harvesters (intentional contact route) | Confirmed |
| R-03 | PDFs (Resume, Profile) may carry more personal data than the page; contents not inspected | `app/public/assets/files/` | Unreviewed public data | Uncertain |
| R-04 | Dependency vulnerabilities not scanned: `npm audit` could not reach the registry in the 2026-11-27 session. Installed per lockfile: react 19.2.6, react-dom 19.2.6, lucide-react 1.16.0, vite 8.0.14, @vitejs/plugin-react 6.0.2; latest versions not checked | `package-lock.json`, `package.json` | Unknown | Uncertain |
| R-05 | The vendored template folder contains its own scripts and Dockerfile; it is git-ignored and not deployed from this repository | `academicpages.github.io/`, `.gitignore:1` | Low; keep it out of any publish step | Uncertain |
| R-06 | Hosting headers and HTTPS settings are not in the repository | n/a | Unknown | Uncertain |

## 6. Baseline status
Checked 2026-11-27 against the hardening checklist (the full fleet baseline is not on this PC).

| # | Checklist item | Status | Evidence |
|---|---|---|---|
| 1 | No secrets or keys in source or git | Implemented | No key-like literals in `app/src/main.jsx` (`scripts/check.mjs:27-28`); `.gitignore:5-18` baseline. Git history not scanned: run `devhub secscan` |
| 2 | Content-Security-Policy, no inline script | Implemented | `app/index.html:5`, `index.html:5`; no inline script (`scripts/check.mjs:19`). Delivered by meta tag, enforcing, not report-only |
| 3 | No `innerHTML` with untrusted data | Implemented | None used (`scripts/check.mjs:21`) |
| 4 | External links `rel=noopener noreferrer` | Partial | Source done (`app/src/main.jsx:211`, `:231`, `:286`); published bundle updates on next build |
| 5 | SRI or local copies of third-party scripts | Implemented | No third-party scripts or CDN; everything is bundled (`index.html:12-13` is replaced by hashed local files) |
| 6 | No `http://` resources | Implemented | `scripts/check.mjs:18, :23`; only `https://` links in `app/src/main.jsx:64-67` |
| 7 | Form handling with validation | Implemented (not applicable) | No form or input (`app/src/main.jsx`); `form-action 'none'` in CSP |
| 8 | No sensitive data in localStorage | Implemented | No storage use (`scripts/check.mjs:22`) |
| 9 | Browser calls to AI or third-party APIs | Implemented (not applicable) | No `fetch` and no API key; `connect-src 'self'` blocks any. If an AI feature is added, call it through a server-side proxy that holds the key |
| 10 | Dependencies audited | Planned | See R-04; run `npm audit --omit=dev` and `npm outdated` on a networked PC |
| 11 | Documented limits | Implemented | Section 5 and open questions below |

Run `npm run check` (`package.json:11`) to repeat the checks marked in the table.

## Open questions
- To be confirmed by owner: Q-09 who has write access to the publishing repository.
- To be confirmed by owner: Q-10 are the contents of both PDFs approved for public release?
- To be confirmed by owner: Q-11 HTTPS enforcement and headers at the host.

## Sources
- `scripts/check.mjs`, `app/index.html`, `index.html`, `app/src/main.jsx`, `.gitignore`, `AGENTS.md`, `scripts/copy-dist-to-root.mjs`, `package.json`, directory listing of `assets/` and `app/public/`
