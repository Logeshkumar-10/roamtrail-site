---
title: 'How to install RoamTrail on Android'
description: 'RoamTrail is not on Google Play. Download the APK, allow the install, answer the Play Protect warning, and fix "App not installed" if it appears.'
date: '2026-12-02'
order: 3
tags: ['install', 'APK', 'Android']
cover: /assets/images/blog/install-roamtrail-on-android-cover.jpg
coverAlt: 'RoamTrail first start screen with two choices, beside the title How to install RoamTrail on Android.'
docs: /docs/install-and-update/
---

**To install RoamTrail, download one file (an APK) from the releases page and open it on your phone.** RoamTrail is not on Google Play, so Android asks for your permission first. You need Android 7.0 or newer and a 64-bit ARM phone, which most recent phones are. The download is about 61 MB.

<video class="wide" controls preload="none" playsinline poster="/assets/video/app-resources.jpg" aria-label="Video: where to read the guides and download RoamTrail at roamtrail.in. It is not on Google Play.">
  <source src="/assets/video/app-resources.mp4" type="video/mp4">
</video>

_Guides and download, at roamtrail.in. About 30 seconds, with music._

Open the [video page](/videos/app-resources/) for chapters, captions, a transcript and credits.

## How do I install it?

1. On your phone, open the [download page](/download/) and download `RoamTrail-<version>.apk`. Use Wi-Fi if your mobile data is limited.
2. Open the downloaded file.
3. If Android says it cannot install from this source, open the settings it offers and turn on **install unknown apps** for your browser or file manager. On Android 7.1 or older this is **Unknown sources** under **Settings** > **Security**.
4. Open the file again and install it.
5. If Google Play Protect warns you, choose **Scan app** and follow the result.
6. Afterwards, turn **install unknown apps** off again.

Only install a file from the official releases page.

## Why does Play Protect warn me?

RoamTrail did not come from the Play Store, so Play Protect treats it as an unknown source. If it offers only to stop the install, do not force it. Check that the file came from the releases page, and use the contact on that page.

## How do I update RoamTrail?

No app store updates it, so you get new versions yourself. Download the newer APK and install it over the old one. Your trips and settings stay. **Do not uninstall first**, because that removes your data from the phone.

## What if the install fails?

- **"App not installed":** check you have free space, Android 7.0 or newer and a 64-bit ARM phone. Then download the file again.
- **"App not installed as package appears to be invalid":** the download may be damaged. A file can have the right size and still be incomplete. Delete it and download it again. If it fails again, try another browser or another network.

## How can I check that the file arrived whole?

Each release page shows a **SHA-256 checksum**, a fingerprint of the file. If yours matches, the file arrived complete and unchanged. On Windows, run this in PowerShell in the folder with the file:

```powershell
Get-FileHash .\RoamTrail-<version>.apk -Algorithm SHA256
```

This step is optional.

## Questions people ask

### Is RoamTrail on Google Play?

No. Download the APK from the releases page. See [Install and update](/docs/install-and-update/).

### Will I lose my trips when I update?

No, if you install the new file over the old one without uninstalling.

### Does it work on my phone?

It needs Android 7.0 or newer and a 64-bit ARM processor. From version 0.1.6, 32-bit phones are not supported.

### Is it free?

Yes, and for people aged 18 or older.

## Next steps

After installing, follow [Getting started with RoamTrail](/blog/getting-started-with-roamtrail/), or go to the [download page](/download/). Did the file install on your first try?
