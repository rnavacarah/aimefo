# Privacy & Security

Privacy is the highest priority.

## Requirements

- HTTPS only
- Encrypt files in transit
- Encrypt files at rest
- Never log uploaded content
- Never log AI prompts
- Never log AI responses
- Never expose API keys
- Use environment variables only

---

## File Lifecycle

Upload

↓

Temporary Storage

↓

Processing

↓

Generate DOCX

↓

Download

↓

Delete Generated File

↓

Delete Uploaded Files

↓

Delete Temporary Files

No document should remain on the server after processing.

---

## AI

Only OpenAI receives document content.

No other third-party services may access uploaded files.

The AI provider should be abstracted so future self-hosted models can replace OpenAI without changing business logic.

---

## Logging

Allowed

- Errors
- Timing
- Health checks

Never log

- Meeting content
- Personal information
- Company information
- Generated answers
- Uploaded file contents