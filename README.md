# AnchorYou — Releases

Public release distribution for **AnchorYou** (`com.anchoryou.app`), a local-first adaptive focus, app blocking, Pomodoro soundscapes, and Second Brain Android app.

> **Landing Page & Downloads:** https://puntusovdima.github.io/anchoryou-releases/
> **Privacy Policy:** https://puntusovdima.github.io/anchoryou-releases/privacy-policy.html

---

## Option 1: Obtainium (Recommended for Auto-Updates)

**[➕ One-Click Add to Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/puntusovdima/anchoryou-releases)**

Or configure manually in Obtainium:
1. Tap **Add App**.
2. Paste: `https://github.com/puntusovdima/anchoryou-releases`
3. Enable **Filter APKs by architecture** (`autoApkFilterByArch`) so Obtainium picks the right ABI for your phone.
4. Or import [`obtainium/anchoryou.json`](https://puntusovdima.github.io/anchoryou-releases/obtainium.json) directly inside Obtainium (**Import/Export → Import**).

---

## Option 2: Self-Hosted F-Droid Repository

**[➕ One-Click Add to F-Droid](fdroidrepos://puntusovdima.github.io/anchoryou-releases/fdroid/repo?fingerprint=FD7990058DE363645ADEE9F8C09611AE30AE91C07B6A2A1EBABCFCA14639634A)**

Or add manually in F-Droid / Droid-ify / Neo Store (**Settings → Repositories → Add**):
- **URL:** `https://puntusovdima.github.io/anchoryou-releases/fdroid/repo`
- **SHA-256 Fingerprint:**
  ```
  FD7990058DE363645ADEE9F8C09611AE30AE91C07B6A2A1EBABCFCA14639634A
  ```

---

## Option 3: Direct APK Download

Download from the **[Latest GitHub Release](https://github.com/puntusovdima/anchoryou-releases/releases/latest)**:

| File | Devices |
| --- | --- |
| `anchoryou-vX.Y.Z-arm64-v8a.apk` | Most modern Android phones (recommended) |
| `anchoryou-vX.Y.Z-armeabi-v7a.apk` | Older 32-bit Android phones |
| `anchoryou-vX.Y.Z-x86_64.apk` | x86_64 devices & emulators |
| `anchoryou-vX.Y.Z-universal.apk` | Works on all architectures (larger download) |

Verify checksums against `SHA256SUMS.txt` attached to each release.

---

## Option 4: Google Play (Closed Testing)

AnchorYou is in closed testing on Google Play. [Apply on the landing page](https://puntusovdima.github.io/anchoryou-releases/#google-play) with the Google account you use on Google Play; we add testers in batches and email the opt-in link once the account is active.

---

## Signing Certificate Verification

All official AnchorYou APKs in this repository are signed with the same release certificate:

- **App Signing Certificate SHA-256:**
  ```
  11:45:8C:45:7B:FB:3D:17:CB:04:D1:C6:B7:F7:C7:19:A4:00:8A:EF:1D:A3:6D:24:E4:1E:83:4A:F3:E7:3A:9E
  ```

Verify locally with `apksigner verify --print-certs anchoryou-v0.1.0-arm64-v8a.apk`.

## Support & Issues

Please report bugs or feature requests on the [Issues page](https://github.com/puntusovdima/anchoryou-releases/issues).
