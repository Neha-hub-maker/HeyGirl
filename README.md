# HeyGirl (Vera) — Privacy-First Daily Bestie & Chief of Staff

A privacy-first personal assistant designed for ambitious working women: effortless 6:00 AM gym & nutrition momentum, meeting-stakes outfit & beginner-friendly makeup guidance, discreet personal planning, and strict on-device privacy guardrails.

## Repository Layout

```text
HeyGirl/
├── app/                         # Tactile iOS 26 Liquid Glass interactive web prototype
│   ├── index.html               # Semantic 4-tab mobile UI (Today, Look, Bestie, Vault)
│   ├── styles.css               # Rose-blush, ruby-crimson & porcelain Liquid Glass tokens
│   ├── app.js                   # State controller, Smart Fusion styling, & bottom sheets
│   ├── vault-storage.js         # Tier-1 AES-256-GCM + IndexedDB persistent on-device vault
│   ├── vision-engine.js         # Open-source pure-JS on-device Closet Scan (K-means + mask)
│   ├── preview_server.py        # Auto-reloading local dev preview server
│   └── assets/                  # Optimized retina WebP editorial lookbook & ritual imagery
├── docs/
│   └── PRIVACY_ARCHITECTURE.md  # Zero-Intimacy-Leak 3-Tier Data & Boundary Spec
└── open-source-ml/
    └── README.md                # Open-source vision models & MediaPipe/ONNX roadmap
```

## Core Privacy Guarantees

- **Tier 0 — Intimacy & NDA Firewall (On-Device):** Blocks deeply intimate disclosures, third-party names, and confidential corporate secrets before storage or network transit.
- **Tier 1 — Encrypted On-Device Vault:** Closet scans, routine logs, and Glass-Box preferences persist locally via non-extractable **AES-256-GCM** keys in IndexedDB, with 24-hour auto-expiring chat TTL and one-tap cryptographic panic wipe.
- **Tier 2 — Anonymized Context Only:** Styling recommendations only require non-identifying structured tags (e.g., `day_stakes`, `style_lean`, `makeup_minutes`)—never raw photos, names, or calendar titles.

## Quick Local Run

```bash
python3 app/preview_server.py
```
