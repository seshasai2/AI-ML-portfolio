# Portfolio — Dara Seshasai

Personal site for **AI / ML Engineer & Systems Builder** work: case studies, interactive demos, research notes, and resume.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4
- Static-first; no backend required for the portfolio itself

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Structure

| Route | Purpose |
|-------|---------|
| `/` | Homepage |
| `/work`, `/work/[slug]` | Featured case studies |
| `/demos/[slug]` | Seven flagship demos |
| `/research` | Research projects & experiments |
| `/how-i-think` | Engineering principles |
| `/kaggle` | Kaggle profile (no invented rankings) |
| `/resume` | Resume + PDF download (`/resume.pdf`) |
| `/about`, `/contact` | Profile & contact |

Project metadata lives in `src/data/` so content stays deterministic without depending on the GitHub API at runtime.

## Evidence policy

Claims are sourced from the resume PDF, repository audits, and committed experiment artifacts. Unsupported metrics are not invented. Demo UIs label provenance (live / interactive / precomputed / research in progress).

See `AUDIT_CONFLICTS.md` for resume vs repository notes.
