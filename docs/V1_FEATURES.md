# V1 Features — Build Plan

> AI Meeting Form Assistant · Transcript Upload + Questionnaire Autofill  
> Each feature is independently buildable, testable, and mergeable.

---

## Overview

| Metric | Target |
|--------|--------|
| Field extraction accuracy | ≥ 90% |
| Processing time | < 60 seconds |
| Data retention after processing | None |
| Auth | None (single-page MVP) |

---

## Build Order

Features are numbered `F{phase}.{n}`. Build in order within a phase; phases can overlap only where dependencies allow.

```
Phase 0 ─ Foundation & Tooling
Phase 1 ─ UI Shell & Upload
Phase 2 ─ Document Parsing
Phase 3 ─ AI Extraction
Phase 4 ─ Questionnaire Mapping & DOCX
Phase 5 ─ Results, Download & Cleanup
Phase 6 ─ Polish & Hardening
```

---

## Phase 0 — Foundation & Tooling

### F0.1 — Monorepo & Project Scaffold
**Status:** Done  
**Scope:** pnpm workspace, Next.js 15 app, TypeScript, Tailwind v4, folder layout.

**Acceptance criteria**
- [x] `apps/web` runs with `pnpm dev`
- [x] Shared `packages/` directory exists
- [x] Root scripts: `dev`, `build`, `test`, `lint`

**Tests**
- `pnpm build` succeeds
- `pnpm test` runs (even if minimal)

---

### F0.2 — Environment & Config
**Scope:** `.env.example`, typed config module, no secrets in code.

**Acceptance criteria**
- [ ] `.env.example` documents all required vars
- [ ] `lib/config.ts` validates env at startup
- [ ] Missing required vars throw clear errors in dev

**Tests**
- Unit: config throws when `OPENAI_API_KEY` missing
- Unit: config loads valid env without error

**Env vars**
```
OPENAI_API_KEY
DATABASE_URL          # optional for V1 MVP
AWS_REGION              # optional until S3 wired
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
S3_BUCKET_NAME
NODE_ENV
```

---

### F0.3 — Health Endpoint
**Scope:** `GET /api/health` returns `{ status, version, timestamp }`.

**Acceptance criteria**
- [ ] Returns 200 with JSON body
- [ ] No sensitive data in response
- [ ] Used by monitoring / CI smoke checks

**Tests**
- Integration: `GET /api/health` → 200 + `status: "ok"`

---

### F0.4 — CI Test Pipeline (No Deploy)
**Scope:** GitHub Actions runs lint + test on PR/push. No deployment step.

**Acceptance criteria**
- [ ] Workflow runs on `push` and `pull_request`
- [ ] Installs deps, runs `pnpm test` and `pnpm lint`
- [ ] Fails on test or lint errors

**Tests**
- Meta: workflow file is valid YAML

---

## Phase 1 — UI Shell & Upload

### F1.1 — Landing Page Shell
**Scope:** Single-page layout: hero, upload sections, footer. No backend yet.

**Acceptance criteria**
- [ ] Hero: product name, description, privacy message
- [ ] Placeholder sections for transcript, questionnaire, supporting docs, instructions
- [ ] Footer: privacy, roadmap link, version
- [ ] Mobile responsive, accessible landmarks

**Tests**
- Component: hero renders title and CTA
- E2E: page loads without console errors

---

### F1.2 — File Upload Component (Drag & Drop)
**Scope:** Reusable `FileUploadZone` with drag-drop, click-to-browse, file list, remove.

**Acceptance criteria**
- [ ] Accepts `accept` prop for MIME/extensions
- [ ] Shows selected file name and size
- [ ] Remove clears selection
- [ ] Keyboard accessible

**Tests**
- Unit: rejects files outside `accept`
- Unit: displays selected file metadata
- Component: drop zone renders and fires `onFileSelect`

---

### F1.3 — Transcript Upload Section
**Scope:** Wire `FileUploadZone` for transcript. Accept: `.txt`, `.pdf`, `.doc`, `.docx`.

**Acceptance criteria**
- [ ] Only allowed extensions accepted
- [ ] Clear error for invalid type
- [ ] Required before generate

**Tests**
- Unit: validation for each allowed/disallowed extension
- E2E: upload `.txt` shows success state

---

### F1.4 — Questionnaire Upload Section
**Scope:** Single file upload for questionnaire. Accept: `.doc`, `.docx`.

**Acceptance criteria**
- [ ] Required before generate
- [ ] Validation messages match UI_UX spec

**Tests**
- Unit: accepts `.docx`, rejects `.pdf`
- E2E: questionnaire section visible and functional

---

### F1.5 — Supporting Documents Upload
**Scope:** Multi-file upload with add/remove list.

**Acceptance criteria**
- [ ] Multiple files allowed
- [ ] Optional (not required for generate)
- [ ] Each file removable independently

**Tests**
- Unit: maintains file list on add/remove
- E2E: add two files, remove one, one remains

---

### F1.6 — AI Instructions Textarea
**Scope:** Large textarea with placeholder examples from PRD.

**Acceptance criteria**
- [ ] Optional field
- [ ] Character limit (e.g. 10,000) with counter
- [ ] Persists in form state until submit

**Tests**
- Unit: enforces max length
- Component: placeholder text visible

---

### F1.7 — Generate Button & Form Validation
**Scope:** Primary CTA disabled until transcript + questionnaire present.

**Acceptance criteria**
- [ ] Disabled when required files missing
- [ ] Enabled when valid
- [ ] Shows inline validation summary

**Tests**
- Unit: `canGenerate()` logic
- E2E: button disabled → enabled after uploads

---

## Phase 2 — Document Parsing

### F2.1 — Upload Engine (Server)
**Scope:** `POST /api/upload` accepts multipart, stores temporarily (memory or `/tmp`).

**Acceptance criteria**
- [ ] Validates file types server-side
- [ ] Returns upload session ID
- [ ] Max file size enforced (e.g. 25 MB per file)

**Tests**
- Integration: valid upload → 200 + session ID
- Integration: invalid type → 400

---

### F2.2 — Text Extraction — TXT
**Scope:** Parse plain text transcripts.

**Acceptance criteria**
- [ ] UTF-8 text returned as string
- [ ] Empty file handled gracefully

**Tests**
- Unit: sample `.txt` → expected string

---

### F2.3 — Text Extraction — PDF
**Scope:** Extract text from PDF using `pdf-parse` or equivalent.

**Acceptance criteria**
- [ ] Multi-page PDF supported
- [ ] Scanned PDF (no text layer) returns clear error

**Tests**
- Unit: fixture PDF → non-empty text
- Unit: image-only PDF → structured error

---

### F2.4 — Text Extraction — DOC/DOCX
**Scope:** Extract text from Word documents via `mammoth` or `docx` lib.

**Acceptance criteria**
- [ ] Preserves paragraph breaks
- [ ] Handles tables (text only for V1)

**Tests**
- Unit: fixture `.docx` → expected paragraphs

---

### F2.5 — Document Parser Service
**Scope:** Unified `parseDocument(buffer, mimeType)` → `{ text, metadata }`.

**Acceptance criteria**
- [ ] Routes to correct extractor by MIME
- [ ] Never logs document content
- [ ] Typed errors for unsupported formats

**Tests**
- Unit: each format through unified interface
- Unit: unknown MIME → `UnsupportedFormatError`

---

## Phase 3 — AI Extraction

### F3.1 — AI Provider Abstraction
**Scope:** `AIProvider` interface; OpenAI implementation behind it.

**Acceptance criteria**
- [ ] Interface: `extractStructuredInfo(context) → ExtractionResult`
- [ ] Swappable for future self-hosted LLM
- [ ] API key from env only

**Tests**
- Unit: mock provider satisfies interface
- Unit: OpenAI provider called with correct shape (mocked HTTP)

---

### F3.2 — Prompt Builder
**Scope:** Build system + user prompts from transcript, supporting docs, instructions.

**Acceptance criteria**
- [ ] Includes AI rules: no hallucination, leave blank if missing
- [ ] Instructions injected when provided
- [ ] Prompt never logged in production

**Tests**
- Unit: prompt contains instructions when set
- Unit: prompt omits instructions when empty

---

### F3.3 — Structured Extraction Call
**Scope:** Call OpenAI Responses API; return typed JSON schema.

**Acceptance criteria**
- [ ] Response schema: fields with `value`, `confidence`, `source`, `evidence`
- [ ] Timeout handling (e.g. 55s)
- [ ] Rate limit / API error → user-friendly message

**Tests**
- Integration: mocked OpenAI → parsed `ExtractionResult`
- Unit: timeout returns `ProcessingError`

---

### F3.4 — Confidence Scoring
**Scope:** Per-field confidence 0–1; aggregate score for UI.

**Acceptance criteria**
- [ ] Each answer has confidence
- [ ] Low-confidence fields flagged in UI
- [ ] Missing info listed separately

**Tests**
- Unit: aggregate score calculation
- Unit: fields below threshold flagged

---

## Phase 4 — Questionnaire Mapping & DOCX

### F4.1 — Questionnaire Parser
**Scope:** Read questionnaire DOCX; detect fields/questions (placeholders or form fields).

**Acceptance criteria**
- [ ] Extracts field identifiers and labels
- [ ] Handles common questionnaire patterns

**Tests**
- Unit: fixture questionnaire → `QuestionnaireField[]`

---

### F4.2 — Answer Mapper
**Scope:** Map `ExtractionResult` fields to questionnaire fields.

**Acceptance criteria**
- [ ] Fuzzy match labels when IDs differ
- [ ] Unmapped questionnaire fields left blank
- [ ] Unmapped extractions listed as warnings

**Tests**
- Unit: exact and fuzzy mapping cases
- Unit: unmapped fields reported

---

### F4.3 — DOCX Generator
**Scope:** Produce completed DOCX with answers filled in.

**Acceptance criteria**
- [ ] Output opens in Word/LibreOffice
- [ ] Blank for missing answers (per instructions)
- [ ] Returns buffer + filename

**Tests**
- Unit: generated DOCX contains expected text (zip/XML parse)
- Integration: end-to-end with fixture data

---

### F4.4 — JSON Export Builder
**Scope:** Structured JSON download matching extraction + mapping.

**Acceptance criteria**
- [ ] Schema documented in `types/export.ts`
- [ ] Includes confidence report section

**Tests**
- Unit: JSON schema validation
- Snapshot: fixture output structure

---

## Phase 5 — Results, Download & Cleanup

### F5.1 — Processing Pipeline Orchestrator
**Scope:** Server action or `POST /api/process` tying parse → extract → map → generate.

**Acceptance criteria**
- [ ] Single entry point from Generate button
- [ ] Progress stages emitted (SSE or polling)
- [ ] Fails fast with clear errors

**Tests**
- Integration: full pipeline with mocked AI
- Unit: stage order and error propagation

---

### F5.2 — Progress UI
**Scope:** Show stages: uploading → reading → extracting → filling → generating.

**Acceptance criteria**
- [ ] Matches UI_UX.md stage list
- [ ] Spinner / progress bar during processing
- [ ] Error state with retry option

**Tests**
- Component: renders each stage state
- E2E: progress visible during mocked slow process

---

### F5.3 — Results Panel
**Scope:** Preview summary, confidence, missing fields, warnings.

**Acceptance criteria**
- [ ] Confidence per field or section
- [ ] Missing fields highlighted
- [ ] Download buttons enabled when ready

**Tests**
- Component: renders confidence badges
- Component: missing fields list

---

### F5.4 — Download DOCX & JSON
**Scope:** `GET /api/download/:id?type=docx|json` with correct headers.

**Acceptance criteria**
- [ ] `Content-Disposition: attachment`
- [ ] Correct MIME types
- [ ] File deleted after download (or TTL)

**Tests**
- Integration: download returns valid file
- Integration: second download after cleanup → 404

---

### F5.5 — File Cleanup Service
**Scope:** Delete uploads, temp files, generated outputs after processing/download.

**Acceptance criteria**
- [ ] All temp files removed within 5 minutes of completion
- [ ] Cleanup runs on success and failure
- [ ] No document content in cleanup logs

**Tests**
- Unit: cleanup removes all session files
- Integration: no files remain after full flow

---

## Phase 6 — Polish & Hardening

### F6.1 — Privacy Hardening
**Scope:** Audit logging rules per SECURITY.md.

**Acceptance criteria**
- [ ] No document content in logs
- [ ] No AI prompts/responses logged
- [ ] HTTPS enforced in production config

**Tests**
- Unit: logger redacts sensitive fields
- Manual checklist in SECURITY.md

---

### F6.2 — Error Boundaries & UX
**Scope:** Global error handling, toast notifications, retry flows.

**Acceptance criteria**
- [ ] Network errors show friendly message
- [ ] Validation errors inline
- [ ] No stack traces in production UI

**Tests**
- Component: error boundary renders fallback
- E2E: API failure shows retry

---

### F6.3 — Performance & Limits
**Scope:** File size limits, request timeout, loading states.

**Acceptance criteria**
- [ ] Processing < 60s for typical inputs
- [ ] Large file rejected before upload completes

**Tests**
- Integration: oversized file → 413
- Benchmark: fixture pipeline < 60s (mocked AI)

---

### F6.4 — Accessibility Pass
**Scope:** WCAG 2.1 AA basics: focus, labels, contrast, keyboard nav.

**Acceptance criteria**
- [ ] All interactive elements keyboard reachable
- [ ] Form fields have labels
- [ ] Color contrast meets AA

**Tests**
- E2E: axe-core scan passes on main page

---

## Test Suite Map

| Layer | Tool | Location | Covers |
|-------|------|----------|--------|
| Unit | Vitest | `apps/web/**/*.test.ts`, `packages/**/*.test.ts` | Parsers, mappers, config, validation |
| Component | Vitest + RTL | `apps/web/components/**/*.test.tsx` | Upload zones, results, progress |
| Integration | Vitest | `apps/web/__tests__/integration/` | API routes, pipeline |
| E2E | Playwright | `apps/web/e2e/` | Full user flows |
| CI | GitHub Actions | `.github/workflows/ci.yml` | Lint + all tests |

### Parallel test strategy

Build each feature with its tests in the same PR:

1. Write failing test for acceptance criteria
2. Implement minimum code to pass
3. Merge feature branch

Run locally:
```bash
pnpm test          # unit + component + integration
pnpm test:e2e      # Playwright (requires dev server)
pnpm test:ci       # full suite for CI
```

---

## Definition of Done (V1)

- [ ] All Phase 0–6 features marked complete
- [ ] `pnpm test:ci` green
- [ ] Manual QA on Chrome, Safari, mobile viewport
- [ ] `.env.example` documented
- [ ] README updated with local dev instructions
- [ ] **No deployment** until sign-off (see AWS_DEPLOYMENT.md later)

---

## Out of Scope (V1)

- Authentication / multi-user
- Meeting recording (V2)
- Browser automation (V3)
- CRM/ERP integrations (V4)
- Persistent database storage of documents
- Analytics on uploaded content
