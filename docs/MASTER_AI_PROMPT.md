# AI Meeting Form Assistant (V1)

## Project Overview

Build a privacy-first AI web application that converts meeting transcripts into completed questionnaires/documents.

This is an MVP to validate the idea. The codebase should be designed so future versions can add meeting recording, website automation and enterprise workflows without major rewrites.

---

# Product Roadmap

## V1
- Upload meeting transcript (TXT, PDF, DOC, DOCX)
- Upload questionnaire (DOC/DOCX)
- Upload supporting documents
- Custom AI instructions
- AI completes questionnaire
- Download completed DOCX
- Download extracted JSON
- Show confidence score for each answer

## V2
- Record meetings
- Live transcription
- Speaker identification
- AI meeting summaries
- Automatic questionnaire completion

## V3
- Generic website autofill
- Login to websites
- Fill forms automatically
- Upload files
- Submit forms

## V4
Enterprise workflow automation

- CRM integrations
- ERP integrations
- HRMS
- Government portals
- Browser automation
- Workflow builder
- Knowledge base
- AI agents

---

# Tech Stack

Frontend
- Next.js 15 (App Router)
- TypeScript
- React
- Tailwind CSS v4
- shadcn/ui

Backend
- Next.js Route Handlers
- Server Actions

Database
- PostgreSQL
- Prisma ORM

Storage
- AWS S3

AI
- OpenAI Responses API

Deployment
- Docker
- GitHub
- GitHub Actions
- AWS EC2
- Nginx

Package Manager
- pnpm

---

# UI

Single page application.

No login.

Modern, minimal, Apple-inspired design.

Sections

1. Hero section
- Product description
- Features
- Privacy highlights

2. Upload Meeting Transcript

3. Upload Questionnaire

4. Upload Supporting Documents

5. AI Instructions textarea

6. Generate button

7. Progress section

8. Results
- Preview
- Confidence
- Missing information
- Download DOCX
- Download JSON

9. Footer

---

# Inputs

Meeting Transcript

Accept

- txt
- pdf
- doc
- docx

Questionnaire

Accept

- doc
- docx

Supporting Documents

Multiple uploads

Examples

- Previous questionnaires
- Attendance
- Fine registers
- Policies
- Contracts
- Company profile
- Customer documents
- Previous meeting notes

AI Instructions

Large textarea

Example

- Never guess answers
- Leave blank if missing
- Use DD/MM/YYYY
- Formal language
- Never use confidential information

---

# AI Flow

Upload Files

↓

Extract text

↓

Read supporting documents

↓

Read AI instructions

↓

Extract structured information

↓

Read questionnaire

↓

Map answers

↓

Generate completed DOCX

↓

Return JSON

↓

Display confidence

---

# AI Rules

Never hallucinate.

Never guess.

If information is missing:

- Leave blank
OR
- Write "Not Available"

depending on instructions.

Every answer should include

- Confidence
- Source
- Evidence

Return

Completed document

Structured JSON

Confidence report

---

# Privacy

Privacy is the highest priority.

Requirements

- HTTPS only
- Encrypt all files at rest
- Encrypt all communication
- Never log document contents
- Never log AI prompts
- Never log responses
- Delete uploaded files immediately after processing
- Delete generated files immediately after download
- Delete temporary files automatically
- Use signed URLs where required
- No analytics on uploaded content
- No third-party services except OpenAI
- Design AI layer so future self-hosted LLMs can replace OpenAI

---

# Architecture

Keep modules independent.

Modules

- Upload Engine
- Document Parser
- AI Extraction Engine
- Questionnaire Engine
- DOCX Generator
- Download Engine

Future modules should plug into this architecture without changes.

---

# Folder Structure

/app
/components
/lib
/services
/hooks
/types
/utils
/prisma
/public
/docs

---

# Coding Standards

- TypeScript only
- Reusable components
- Clean architecture
- No duplicated code
- Strong typing
- Modular services
- Environment variables only
- No hardcoded secrets

---

# Future Ready

Design interfaces for

- Meeting Recorder
- Browser Automation
- CRM
- ERP
- Workflow Engine
- AI Memory

Do not implement these yet.

---

# Goal

Build a production-quality MVP that demonstrates AI-powered questionnaire completion while maintaining enterprise-grade privacy, clean architecture and future scalability.