# Open-Source On-Device ML Workspace

All computer vision and natural-language privacy filtering in **HeyGirl (Vera)** is designed to run **100% on-device** using open-source toolkits—zero cloud photo uploads, zero per-scan API fees.

## Current Prototype Engine (`app/vision-engine.js`)
- **License:** MIT (zero external CDN dependencies)
- **Capabilities:** Border-ring background estimation, foreground garment pixel segmentation, K-means dominant Lab/RGB fashion shade clustering, occasion formality matching, and beginner lip/cheek shade harmony—running locally in ~20–35 ms.

## Native Mobile & Production Open-Source Stack
| Task | Open-Source Toolkit | License | Notes |
| :--- | :--- | :--- | :--- |
| Garment cutout / segmentation | **MediaPipe Image Segmenter** | Apache 2.0 | Runs on Web/WASM, iOS, Android |
| Skin undertone matching | **MediaPipe Face Landmarker** | Apache 2.0 | On-device cheek/jawline luminance sampling |
| Garment category & fusion tagging | **ONNX Runtime + MobileNetV3 / Fashion-CLIP (quantized)** | MIT / Apache 2.0 | CoreML / NNAPI hardware acceleration |
| On-device Tier-0 PII/NDA redaction | **Lightweight NER / Regex + Tiny Local Classifier** | Apache 2.0 | Runs before any text leaves device |

> **Storage Policy:** Lightweight scripts, manifests, and quantization configs live in this GitHub folder; large raw `.onnx` / `.tflite` weights and high-resolution editorial design packs live in Google Drive: **[HeyGirl — Assets & Open-Source ML](https://drive.google.com/drive/folders/1BBc415fdYql1SwH6OQBe1Te7n4ArgZ1P)** (excluded from Git via `.gitignore`).
