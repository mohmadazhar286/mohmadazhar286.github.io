# Documentation Index — am-ai

| | |
|---|---|
| App | am-ai (`am-ai`) |
| Document | Documentation Index · pack item 11 · format v1 |
| App version | 1.0.0 (`package.json:3`) |
| Branch | To be confirmed by owner: branch not checked (git metadata was not read) |
| Last verified against code | 2026-11-17 |
| Status | Reviewed 2026-11-17 |
| Owner | To be confirmed by owner: name or role |

## 1. Profile
Profile: **Lite** (see `docs/standards/documentation-format.md` in the hub).

## 2. Pack coverage
| # | Item | File | Status | Last verified |
|---|---|---|---|---|
| 1 | Requirements | `SRS.md` | complete | 2026-11-17 |
| 2 | Design (with data sources, routes and screens, test notes) | `ARCHITECTURE.md` | complete | 2026-11-17 |
| 3 | Database | not applicable | The app has no database or data store (`app/src/main.jsx:25-119` holds content in code); covered by ARCHITECTURE.md section 7 | 2026-11-17 |
| 4 | API | not applicable | No API; pages and anchors in ARCHITECTURE.md section 8 | 2026-11-17 |
| 5 | Test plan | `TEST_PLAN.md` | complete (one zero-dependency check script, no unit tests) | 2026-11-27 |
| 6 | Installation | in `OPERATIONS.md` section 2 | complete; no separate INSTALLATION.md: static site, only `npm install` and build, nothing to configure | 2026-11-17 |
| 7 | Deployment and maintenance | `OPERATIONS.md` | complete, hosting details to confirm | 2026-11-17 |
| 8 | Security | `SECURITY.md` | complete, Baseline status added | 2026-11-27 |
| 9 | User guide (with content-update steps) | `USER_GUIDE.md` | complete | 2026-11-17 |
| 10 | Admin guide | not applicable | No admin area; maintainer steps in USER_GUIDE.md section 4 | 2026-11-17 |
| 11 | Index | `DOCUMENTATION_INDEX.md` | this file | 2026-11-17 |

## 3. Other documents
| File | What it is |
|---|---|
| `CHANGELOG.md` | Not present; the format says devhub rolls it up |
| `../changes/2026-11-27-improvements.md` | Log of the 2026-11-27 improvement pass |
| `../README.md`, `../AGENTS.md`, `../CLAUDE.md` | Project readme, agent rules (build command and devhub workflow), and a file that only imports AGENTS.md |

All documents were independently reviewed against the code on 2026-11-17 (format section 5).

## 4. Open questions across the pack
- To be confirmed by owner: Q-01 to Q-12 as listed in SRS.md (Q-01 to Q-03), ARCHITECTURE.md (Q-04, Q-05), OPERATIONS.md (Q-06 to Q-08), SECURITY.md (Q-09 to Q-11) and USER_GUIDE.md (Q-12).

## Sources
- The five documents in this folder; `README.md`, `AGENTS.md`, `CLAUDE.md`, `package.json`, `vite.config.js`
