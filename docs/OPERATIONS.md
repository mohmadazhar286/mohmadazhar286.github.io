# Operations, Deployment and Maintenance — am-ai

| | |
|---|---|
| App | am-ai (`am-ai`) |
| Document | Operations, Deployment and Maintenance · pack item 7 · format v1 |
| App version | 1.0.0 (`package.json:3`) |
| Branch | To be confirmed by owner: branch not checked (git metadata was not read) |
| Last verified against code | 2026-11-17 |
| Status | Reviewed 2026-11-17 |
| Owner | To be confirmed by owner: name or role |

## 1. Environments
| Environment | Host or port | Root | Purpose |
|---|---|---|---|
| Local dev | 127.0.0.1, port chosen by Vite (not set in config) | `C:\dev\apps\am-ai` | `npm run dev` (`package.json:8`) |
| Local preview | 127.0.0.1, port chosen by Vite | same | `npm run preview` (`package.json:10`) |
| Staging | None defined | n/a | To be confirmed by owner |
| Production | GitHub Pages per `README.md:3`; address not in code | repository root (`index.html`, `assets/`) | Live site |

## 2. Installation, build and configuration
Prerequisites: Node.js and npm. Required version is not declared (no `engines` field in `package.json`): To be confirmed by owner. The Vite 8 requirement is not verified here.

Install and run (PowerShell, `README.md:7-15`):
```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
```
Build steps (`package.json:9`): `vite build` writes `dist/` (`vite.config.js:9`), then `node scripts/copy-dist-to-root.mjs` copies `dist/index.html` to the root and `dist/assets` into root `assets/`, first deleting old `assets/index-*.js|css`. Output file names carry a content hash, so root `index.html` changes whenever the bundle content changes.

Configuration: there are no environment variables, no `.env` and no config keys read by the app (none referenced in `app/src/main.jsx`, `vite.config.js` or the script). Build settings are fixed in `vite.config.js`.

Setup, test and lint commands are "none" in `AGENTS.md:4-6`. Do not run the build or install as part of documentation work.

## 3. Deploy
1. Make changes under a devhub claim and worktree (`AGENTS.md:11-14`), never in `C:\dev\apps\am-ai` directly.
2. Run `npm.cmd run build`.
3. Check with `npm.cmd run preview`.
4. Commit source and the regenerated root files (`index.html`, `assets/`), then publish through devhub (`devhub done`, `devhub integrate`; `AGENTS.md:15`).
5. How the commit reaches GitHub Pages (remote, branch, folder) is not in the repository: To be confirmed by owner.

## 4. Backup and restore
- No mutable data exists; the source tree is the only asset. Git history (devhub) is the backup.
- The two PDFs and the portrait live in `app/public/assets/` and are copied to the root on build.
- Restore: check out the desired commit and rebuild. Off-machine backup arrangements: To be confirmed by owner.

## 5. Upgrade and rollback
- Upgrade dependencies with npm in a claimed worktree, rebuild, preview, then integrate. Ranges are caret ranges (`package.json:23-31`); a lockfile exists.
- Rollback: revert the commit that changed the root `index.html` and `assets/` (the previous hashed bundle names return with it).

## 6. Monitoring and logs
None in code: no health endpoint, analytics or logging. Hosting-side monitoring: To be confirmed by owner.

## 7. Routine maintenance
| Task | How often | How |
|---|---|---|
| Re-check that outbound links and DOIs open | Before each content update | Click each (links at `app/src/main.jsx:63-68`, `:79-84`) |
| Replace the Resume and Profile PDFs when revised | When they change | USER_GUIDE.md section 4 |
| Remove stale `assets/styles.css` | Once | Owner decision (ARCHITECTURE.md R-01) |
| Dependency update | To be confirmed by owner | npm in a claimed worktree |

## Open questions
- To be confirmed by owner: Q-06 supported Node.js version.
- To be confirmed by owner: Q-07 publishing path and any staging site.
- To be confirmed by owner: Q-08 off-machine backup of the repository.

## Sources
- `package.json`, `vite.config.js`, `scripts/copy-dist-to-root.mjs`, `README.md`, `AGENTS.md`, `.gitignore`, `.nojekyll`
