# Improvements 2026-11-27 — am-ai

Applied in place, no commits. Backups: `C:\dev\archive\improve-20261127\am-ai\`.

| Change | File | Behaviour change |
|---|---|---|
| Content-Security-Policy and referrer-policy meta tags | `app/index.html`, `index.html` | Browsers now block any non-self script, connection or object. Visible page unchanged (inline styles still allowed) |
| `rel="noopener noreferrer"` on external links | `app/src/main.jsx` | None visible; published bundle updates on next `npm run build`. A rebuild regenerates `index.html` from `app/index.html`, so the CSP persists |
| New zero-dependency checks | `scripts/check.mjs`, `package.json` script `check` | None for visitors |
| Test command recorded | `AGENTS.md` | None |
| Baseline status table, R-04 update | `docs/SECURITY.md` | Docs only |
| TEST_PLAN.md added; index updated | `docs/` | Docs only. INSTALLATION.md not added: static site, install steps live in OPERATIONS.md section 2 |

## Checks run (Linux container copy)
`node --check` on both scripts, `package.json` parse, `node scripts/check.mjs`: all passed.

## Not done
- `npm audit` and `npm outdated`: registry unreachable from the container. Nothing installed or changed.
- Git history secret scan: use `devhub secscan`.
- Stale `assets/styles.css` (R-01), PDF content review (R-03), and header-level CSP (frame-ancestors) left to the owner.
- Build not re-run (no installs); the CSP could not be verified in a browser. If the page ever fails to render, remove the CSP meta line first.
