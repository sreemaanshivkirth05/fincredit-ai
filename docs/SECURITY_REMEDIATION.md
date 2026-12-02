# Security remediation (December 2026)

This branch updates the dependencies and HTTP response controls identified in the November 2026 security review. It does not contain credentials, change stored user records, or deploy the Hugging Face Space.

## Changes

- Upgrade Next.js and the frontend dependency tree, including overrides for patched `cross-spawn` and the selector parser used by Tailwind Typography.
- Upgrade fixed backend packages. Replace `python-jose` with PyJWT and restrict the JWT algorithm to HS256.
- Upgrade the Hugging Face Space's Transformers requirement. The separate Space repository must be updated and smoke-tested before its running version changes.
- Add CSP, clickjacking, MIME-sniffing, referrer, and permissions headers. Disable FastAPI interactive docs in production; keep them available for local development.
- Pin GitHub Actions to immutable commit IDs; run app containers as non-root and add image health checks.
- Clear frontend lint errors and retain the existing naive UTC database timestamp format using an explicit UTC clock helper.

## Verification

- Backend: 71 unittest cases passed; three opt-in PostgreSQL cases skipped because an isolated PostgreSQL test server was unavailable.
- Frontend: ESLint, TypeScript, and the production Next.js build passed.
- `npm audit`: zero vulnerabilities.
- Trivy filesystem scan with the December 2 vulnerability database: zero dependency vulnerabilities. One low-severity devcontainer image `HEALTHCHECK` advisory remains. The devcontainer is an interactive development shell, not a long-running service.
- Semgrep: five existing findings in migration and local verification scripts; review confirmed their dynamic values are fixed internal strings, not user-controlled input.
- Gitleaks: one historical false positive in architecture prose; no exposed secret was confirmed.
- Built frontend: CSP, `X-Frame-Options`, `X-Content-Type-Options`, and `Referrer-Policy` present; `X-Powered-By` absent.

## Further validation

- Run the authenticated Playwright journeys in Codespaces or local Docker. Chromium cannot launch in the restricted test environment used for this branch.
- Verify the separate Hugging Face Space after publishing its dependency change. The live Space was not modified by this repository update.
- Rerun the opt-in PostgreSQL tests against an isolated database. Do not use the application's live database for destructive testing.
- Rotate any Hugging Face token that was previously pasted into chat, and update the private Codespaces secret.
