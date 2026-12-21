# Design debt

- 2026-12-21 src/lib/env.ts: `NEXT_PUBLIC_INQUIRY_MODE` is not registered in the env list `checkEnv`/`getEnvStatus` read, so the mode is read in two places with different blank-value rules and the startup check does not show which mode runs (from .scratch/2027-design/issues/01-inquiry-module.md)
- 2026-12-21 src/lib/inquiry.ts: no per-kind field list (names, required, labels) in the interface; each form will re-declare its fields by hand (from .scratch/2027-design/issues/01-inquiry-module.md)
- 2026-12-21 src/lib/inquiry.ts: the honeypot field rides in the clean `InquiryData`; the live wiring ticket must strip it (from .scratch/2027-design/issues/01-inquiry-module.md)
- 2026-12-21 .env.example: documents only the inquiry flag and points to README for Brain/Turso keys (handoff rule wants every key); does not say a `NEXT_PUBLIC_` value is baked in at build time; live wiring should weigh a server-only flag (from .scratch/2027-design/issues/01-inquiry-module.md)
