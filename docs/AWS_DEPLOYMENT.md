# AWS Deployment

## Goal

Low-cost MVP with production-ready architecture.

---

## Services

Frontend & Backend

- EC2 (t4g.small)

Reverse Proxy

- Nginx

Storage

- AWS S3

Database

- PostgreSQL

SSL

- AWS Certificate Manager
or
- Let's Encrypt

DNS

- Route53

Secrets

- AWS Systems Manager Parameter Store

---

## CI/CD

GitHub

↓

GitHub Actions

↓

Build

↓

Run Tests

↓

Docker Image

↓

Deploy to EC2

↓

Restart Application

---

## Environment Variables

DATABASE_URL

OPENAI_API_KEY

AWS_REGION

AWS_ACCESS_KEY

AWS_SECRET_KEY

S3_BUCKET_NAME

NODE_ENV

---

## Deployment Goals

- Zero downtime deployments
- HTTPS only
- Automatic restart
- Daily backups (database only)
- Secure environment variables

---

## Future

Architecture should support migration to

- ECS
- EKS
- Lambda
- CloudFront
- RDS
without major changes.