# 22Monolith

## Goal
To build **22Monolith**: A private, HIG-compliant, multi-platform Sovereign AI Hub.

## Architectural Vision
22Monolith is built on a foundation of strict adherence to Apple's Human Interface Guidelines (HIG). Regardless of the platform, the user experience is designed to be clean, minimalist, and premium, mirroring the native feel of iOS and macOS.

## Tech Stack
- **Frontend:** React
- **Mobile Bridge:** Capacitor or Expo
- **Backend/Sync:** Firebase
- **AI Integration:** Direct REST APIs
- **Design System:** Apple Human Interface Guidelines (HIG)

## Deployment Strategy
We employ a split deployment architecture to optimize for each platform while maintaining a unified design language:

### iOS & macOS (PWA)
On Apple platforms, 22Monolith is deployed as a **Progressive Web App (PWA)**.
- Designed specifically to be "Saved to Home Screen."
- Must look and behave 100% like a native Apple app.
- Strictly follows native iOS paradigms (translucency, SF typography, native sheets).

### Android (Native APK)
On Android, 22Monolith is compiled into a **true, standalone Native APK** via Capacitor or Expo.
- Optimized specifically for **Oppo devices**.
- Maintains the Apple HIG aesthetic while respecting fundamental hardware-specific navigation (e.g., back buttons).

## Principles
- **Strict HIG Compliance:** No "hacker/cyber" aesthetics. Native iOS paradigms only.
- **No Mock Data:** Real-world integration from the start.
- **Lean Architecture:** Native JS and raw REST APIs preferred over bloated SDKs.
- **Modularity:** Single-purpose, modular React components.

---

*Refer to [AGENTS.md](./AGENTS.md) for detailed engineering and design directives.*
