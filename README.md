# AnchorYou — Releases

Public release distribution for **AnchorYou** (`com.anchoryou.app`), a local-first adaptive focus, app blocking, Pomodoro soundscapes, and Second Brain Android app.

> **Landing Page & Downloads:** https://puntusovdima.github.io/anchoryou-releases/
> **Privacy Policy:** https://puntusovdima.github.io/anchoryou-releases/privacy-policy.html

---

## Option 1: Google Play (Closed Testing)

AnchorYou is in closed testing on Google Play. [Apply on the landing page](https://puntusovdima.github.io/anchoryou-releases/#google-play) with the Google account you use on Google Play; we add testers in batches and email the opt-in link once the account is active.

---

## Option 2: Direct APK Download

Download from the **[Latest GitHub Release](https://github.com/puntusovdima/anchoryou-releases/releases/latest)**:

| File | Devices |
| --- | --- |
| `anchoryou-vX.Y.Z-arm64-v8a.apk` | Most modern Android phones (recommended) |
| `anchoryou-vX.Y.Z-armeabi-v7a.apk` | Older 32-bit Android phones |
| `anchoryou-vX.Y.Z-x86_64.apk` | x86_64 devices & emulators |
| `anchoryou-vX.Y.Z-universal.apk` | Works on all architectures (larger download) |

Verify checksums against `SHA256SUMS.txt` attached to each release.

---

## Option 3: Obtainium (Auto-Updates)

**[➕ Add to Obtainium (with settings)](https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/puntusovdima/anchoryou-releases)**

The landing page also has an **Add with settings** link that carries the architecture filter. Or set it up manually:

1. Install [Obtainium](https://github.com/ImranR98/Obtainium) and tap **Add App**.
2. Paste: `https://github.com/puntusovdima/anchoryou-releases`
3. Enable **Filter APKs by architecture** (`autoApkFilterByArch`) so Obtainium picks the right ABI for your phone.
4. Or download [`obtainium.json`](https://puntusovdima.github.io/anchoryou-releases/obtainium.json) and import it inside Obtainium via **Import/Export → Obtainium import**. It uses Obtainium's export format (`{"apps":[…],"settings":null}`); the one-click redirect only pre-fills the repo URL and does not apply settings.

---

## Option 4: Self-Hosted F-Droid Repository

**[➕ One-Click Add to F-Droid](fdroidrepos://puntusovdima.github.io/anchoryou-releases/fdroid/repo?fingerprint=FD7990058DE363645ADEE9F8C09611AE30AE91C07B6A2A1EBABCFCA14639634A)**

Or add manually in F-Droid / Droid-ify / Neo Store (**Settings → Repositories → Add**):
- **URL:** `https://puntusovdima.github.io/anchoryou-releases/fdroid/repo`
- **SHA-256 Fingerprint:**
  ```
  FD7990058DE363645ADEE9F8C09611AE30AE91C07B6A2A1EBABCFCA14639634A
  ```

---

## Signing Certificate Verification

All official AnchorYou APKs in this repository are signed with the same release certificate:

- **App Signing Certificate SHA-256:**
  ```
  11:45:8C:45:7B:FB:3D:17:CB:04:D1:C6:B7:F7:C7:19:A4:00:8A:EF:1D:A3:6D:24:E4:1E:83:4A:F3:E7:3A:9E
  ```

Verify locally with `apksigner verify --print-certs anchoryou-vX.Y.Z-arm64-v8a.apk` (use the current release tag).

## Support & Issues

Please report bugs or feature requests on the [Issues page](https://github.com/puntusovdima/anchoryou-releases/issues).
