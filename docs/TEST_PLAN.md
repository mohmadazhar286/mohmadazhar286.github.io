# Test Plan — am-ai

| | |
|---|---|
| App | am-ai (`am-ai`) |
| Document | Test Plan · pack item 5 · format v1 |
| App version | 1.0.0 (`package.json:3`) |
| Branch | To be confirmed by owner: branch not checked |
| Last verified against code | 2026-11-27 |
| Status | Draft |
| Owner | To be confirmed by owner: name or role |

## 1. Scope and levels
Static portfolio page. One automated level (static checks) plus a manual visual check after each build.

## 2. Test inventory
| What | Count | How to run |
|---|---|---|
| Static checks, `scripts/check.mjs` (no dependencies) | 14 checks | `npm.cmd run check` (`package.json:11`) |
| Unit or browser tests | 0 | none |
| Manual post-build check | 1 | ARCHITECTURE.md section 8 |

## 3. Cases
| ID | Case | Covers | Status |
|---|---|---|---|
| TC-001 | CSP meta present, no inline script, no `http://` resource in both `index.html` files | NFR security (SECURITY.md section 6) | Implemented |
| TC-002 | No `innerHTML`, `eval`, storage or `fetch` in `app/src/main.jsx` | SECURITY.md section 3 | Implemented |
| TC-003 | Every `target="_blank"` link has `rel="noopener noreferrer"` | SECURITY.md section 3 | Implemented |
| TC-004 | Resume, Profile PDFs and portrait exist in `assets/` | FR for downloads (SRS.md section 3) | Implemented |
| TC-005 | Manual: preview, scroll all sections, nav links, PDFs, outbound links | SRS.md section 3 | Planned (manual) |

## 4. Gaps
No rendering test, no accessibility test, no link check. Dependency audit not run (SECURITY.md R-04).

## 5. Last known result
2026-11-27: `scripts/check.mjs` 14 of 14 passed (run on a copy in a Linux container, Node only).

## Open questions
- To be confirmed by owner: Q-13 whether a browser-based smoke test is wanted.

## Sources
- `scripts/check.mjs`, `package.json`, `docs/ARCHITECTURE.md`
