# Zero-Intimacy-Leak Privacy & Security Architecture

## 1. Three-Tier Data Classification

| Tier | Data Examples | Storage & Transit Policy |
| :--- | :--- | :--- |
| **Tier 0 (Red-Line)** | Romantic/intimate confessions, trauma/mental-health disclosures, third-party names, employer/client NDA info, live GPS | **Never stored**, never indexed, never transmitted to cloud AI. Intercepted on-device with warm boundary redirection. |
| **Tier 1 (On-Device Vault)** | Closet photos, local color extraction, raw calendar event titles, 6 AM workout/breakfast logs, Glass-Box preferences, ephemeral chat (<24h) | Encrypted strictly on-device (`AES-256-GCM` + IndexedDB in web prototype; Apple Secure Enclave / Android Keystore + SQLCipher in native builds). |
| **Tier 2 (Anonymized Context)** | `{ "day_stakes": "client", "style_lean": "sharp", "makeup_minutes": "5min", "post_workout_morning": true, "names_or_photos_sent": false }` | Only layer permitted to cross HTTPS to Zero-Data-Retention (ZDR) styling endpoints. |

## 2. Core Controls

- **Local Calendar Stakes Mapping:** Calendar titles and attendees are dropped locally; only generic stakes (`normal`, `client`, `project`, `personal`) enter recommendations.
- **Discretion Mode:** Users plan personal outings by setting vibe only—never naming who or where.
- **Distill-and-Forget:** Ephemeral Bestie chats expire automatically after 24 hours (`expiresAt` TTL).
- **Glass-Box Memory & Panic Wipe:** Every remembered fact is visible and deletable individually, plus one-tap cryptographic wipe of the local database and encryption key.
