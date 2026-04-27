# 22Monolith Constitution

This document serves as the unbreakable directive for all AI agents working on the 22Monolith repository.

## 1. Frontend Architecture & Design Philosophy

### Strict HIG Compliance
Absolutely all frontend code generated or modified in this repository MUST strictly adhere to Apple's **Human Interface Guidelines (HIG)** without deviation. You must enforce native iOS paradigms regardless of the underlying technology:

- **Typography:** Use San Francisco (SF Pro) typography. On platforms where SF Pro is unavailable, use Inter as the primary fallback.
- **Layout:** Standard 16pt/20pt margins must be maintained.
- **Color System:** Utilize Apple semantic system colors.
- **UI Components:** Implement translucent navigation bars, native modal sheets, and iOS-standard interactions.
- **Aesthetic:** Do **NOT** use "hacker/cyber" aesthetics. The hub must feel clean, minimalist, and premium.

### Multi-Platform Application
While the design language is Apple HIG, the deployment architecture varies by platform:

- **iOS & macOS:** Deployed as Progressive Web Apps (PWAs). These must be designed strictly for "Save to Home Screen" usage but must look and behave 100% like native Apple apps.
- **Android:** Deployed as a true, standalone Native APK (via Capacitor or Expo). This must be optimized specifically for Oppo devices, while still maintaining the core Apple HIG aesthetic.
- **Web:** Apply the Apple ethos—clean minimalism, translucent surfaces, and semantic spacing.

## 2. Engineering Standards

### No Mock Data
Never write "dummy" functions, hardcoded mock responses, or `console.log` placeholders for backend logic unless explicitly instructed. Code must be written with the intent of real-world data integration.

### Lean Architecture
Prefer native JavaScript and raw REST APIs over bloated third-party SDKs whenever possible. Maintain a small, performant footprint.

### Modularity
React components must be strictly modular, single-purpose, and reusable. Follow a clear separation of concerns between UI presentation and business logic.

---

*Any deviation from these rules is considered a violation of the 22Monolith core architecture.*
