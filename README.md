# AI Meeting Form Assistant (Aimefo)

> Privacy-first AI-powered meeting intelligence and document automation.

Convert meeting transcripts into completed questionnaires — no manual data entry.

---

## Quick Start

```bash
# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Repository Structure

```
apps/
  web/          # Next.js 15 application
packages/       # Shared packages (future)
docs/           # Product & architecture documentation
scripts/        # Utility scripts
docker/         # Docker config (deployment deferred)
```

---

## Documentation

| Document | Description |
|----------|-------------|
| [V1 Features (build plan)](docs/V1_FEATURES.md) | Phased feature breakdown with tests |
| [PRD](docs/PRD.md) | Product requirements |
| [Architecture](docs/ARCHITECTURE.md) | System design |
| [UI/UX](docs/UI_UX.md) | Design guidelines |
| [Security](docs/SECURITY.md) | Privacy & security rules |
| [Master AI Prompt](docs/MASTER_AI_PROMPT.md) | Full build specification |
| [AWS Deployment](docs/AWS_DEPLOYMENT.md) | Deployment guide (post-V1) |

---

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Production build |
| `pnpm test` | Unit + component + integration tests |
| `pnpm test:ci` | Tests with coverage |
| `pnpm test:e2e` | Playwright end-to-end tests |
| `pnpm lint` | ESLint |

---

## V1 Scope

- Upload transcript, questionnaire, supporting documents
- AI extraction and questionnaire autofill
- Download DOCX + JSON with confidence scores
- No authentication, privacy-first, automatic file cleanup

See [docs/V1_FEATURES.md](docs/V1_FEATURES.md) for the full phased build plan.

---

## Deployment

**Deployment is deferred** until V1 is fully built and tested. See [docs/AWS_DEPLOYMENT.md](docs/AWS_DEPLOYMENT.md) when ready.

---

## Tech Stack

- **Frontend:** Next.js 15, React, TypeScript, Tailwind CSS v4
- **Backend:** Next.js Route Handlers
- **AI:** OpenAI Responses API
- **Tests:** Vitest, Testing Library, Playwright
- **CI:** GitHub Actions (test only, no deploy)
