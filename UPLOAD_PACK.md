# Maneno — Upload Pack (everything staged for the store sessions)

Pre-flight run 2026-06-16 — **all green**. This is the single sheet to work from once your
Play Console ($25) and Apple Developer ($99/yr) accounts are approved. Field → exact value.

## ✅ Pre-flight verification (re-run anytime)
| Item | Status |
|---|---|
| `maneno-android/maneno-release.aab` | **signed**, `jar verified`, 1,019,000 bytes |
| Upload-key SHA-256 | `B1:53:81:1D:49:DA:3D:7B:E9:8F:33:CC:34:D2:E7:0D:E4:12:0F:BD:00:89:34:ED:B5:15:DE:C4:28:6F:84:8E` |
| assetlinks.json fingerprint | **matches** the AAB ✓ |
| icon-1024 / feature-graphic / 3 screenshots | exact dimensions; icon alpha = none (Apple-safe) ✓ |
| Copy char limits | short 69/80 · subtitle 28/30 · keywords 92/100 ✓ |
| privacy.html · assetlinks.json · play.html | all HTTP **200** ✓ |

## ⚠️ Why the Android app still shows the address bar

Checked 2026-12-13 against the live site. Two separate things fail Digital Asset Links, and either one is enough to leave the browser bar up. The package name in `.well-known/assetlinks.json` is `com.kmunjy.maneno`, which matches the app id. The manifest `start_url` is `play.html` (inside `scope`) and `display` is `standalone`. Those are fine. They are not the cause.

**1. Android never sees this file on GitHub Pages.** Asset links are fetched from the **origin root**, `https://kmunjy.github.io/.well-known/assetlinks.json`. That URL is **404**. This repo is a project site, so the file is only published at `https://kmunjy.github.io/maneno/.well-known/assetlinks.json` (HTTP 200, `Content-Type: application/json`, no redirect). A project Pages repo cannot serve the user-domain root. The TWA was initialized from `https://kmunjy.github.io/maneno/manifest.json`, so its host is `kmunjy.github.io`.

What you need to do: host the PWA on an origin you control at the root (the Vercel project in `DEPLOY.md`, or a custom domain), **or** publish this same `assetlinks.json` from the `kmunjy.github.io` user site. Then point the TWA at that origin. Do not expect a path under `/maneno/` to satisfy the check.

**2. The fingerprint in the file is the upload key, not the Play signing key.** It matches the upload cert documented above (`B1:53:81:1D:…`). New Play apps are re-signed by Google. The installed app's certificate is the **App signing** key, and that SHA-256 is not in this file. It is not something that can be derived here.

After the first AAB upload:
1. Play Console → **Setup → App integrity → App signing** → copy the **"SHA-256 certificate fingerprint"** (App signing, not Upload).
2. Add it as a second fingerprint on the asset-links file that is actually served at `https://<the TWA host>/.well-known/assetlinks.json`.
3. Until both the file location and that fingerprint are right, the installed app keeps the URL bar.

---

## 🟢 GOOGLE PLAY — field-by-field

**Create app:** App name `Maneno — Bantu Crossword` · Default language English (US) · App · Free.

**Store listing**
| Field | Paste |
|---|---|
| App name | `Maneno — Bantu Crossword` |
| Short description (80) | `Crosswords in Shona, Swahili & Zulu — play, learn, and dig for words.` |
| Full description | the block in `STORE_LISTING.md` (≤4000) |
| App icon | `store-assets/icon-1024.png` |
| Feature graphic | `store-assets/feature-graphic-1024x500.png` |
| Phone screenshots (5, 1290×2796, **real app**) | `screen-1-grid.png` (grapheme grid), `screen-2-win.png` (WAKUNDA), `screen-3-learn.png` (Learn Mode), `screen-4-zulu.png` (3 languages), `screen-5-streak.png` (streak+achievements) |
| Category | Games → **Word** (secondary: Education) |
| Email | kkmunjeri83@gmail.com |
| Privacy policy | `https://kmunjy.github.io/maneno/privacy.html` |

**Release:** Testing → **Internal testing** → upload `maneno-android/maneno-release.aab` →
add 12+ testers (recruit from the diaspora FB groups per MARKETING.md) → run ~14 days → Production.

**Data safety:** *No data collected. No data shared.* (true — see privacy.html)
**Content rating:** questionnaire → expect **Everyone**.
**What's new:** `First release. Crosswords and word-learning in Shona, Swahili and Zulu.`

---

## 🍎 APPLE APP STORE — field-by-field  *(after Xcode archive; see BUILD_IOS.md)*

| Field | Paste |
|---|---|
| Name | `Maneno — Bantu Crossword` |
| Subtitle (30) | `Shona · Swahili · Zulu words` |
| Keywords (100) | `shona,swahili,zulu,crossword,bantu,african,language,learn,puzzle,word game,heritage,zimbabwe` |
| Description | full block from `STORE_LISTING.md` |
| Promotional text | `The first crossword built for Bantu languages.` |
| App icon | `store-assets/icon-1024.png` (no alpha ✓) |
| 6.7" screenshots | the five 1290×2796 PNGs in `store-assets/screen-*.png` |
| Bundle ID | `com.kmunjy.maneno` |
| Category | Games (Word) / secondary Education |
| Privacy policy | `https://kmunjy.github.io/maneno/privacy.html` |
| Privacy nutrition | **Data Not Collected** |
| Price | Free |

**4.2 note:** native Haptics + Share are wired (verified by QA's web-inertness test + code review).
If rejected, reply citing offline play + native haptics + native share + installable behaviour.

---

## Sequence
```
[YOU] sign up Play ($25) + Apple ($99) ──approved──┐
                                                    ├─► Play: I fill listing → you Submit → internal test 14d → Production
[YOU] install Xcode → I prep archive ──────────────┘   iOS: you sign+upload → I fill ASC listing → you Submit
```
The only blockers left are your account approvals and the two final Submit clicks. Everything
else is staged and verified.
