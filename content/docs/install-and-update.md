---
title: 'Install and update RoamTrail'
description: 'Download the RoamTrail APK, allow the install on Android, and update without losing your trips.'
updated: '1 December 2026'
author: 'Logeshkumar Sivakumar'
---

# Install and update RoamTrail

RoamTrail isn't on Google Play. Download one file (an APK) from the [releases page](https://github.com/Logeshkumar-10/roamtrail-releases/releases) and open it on your phone. You need Android 7.0 or newer and a 64-bit ARM phone, which most recent phones are. The download is about 61 MB.

## Install the app

An APK is the file that installs an Android app. Because RoamTrail isn't on Google Play, your phone asks for your permission before it installs one from a browser.

1. On your Android phone, open the [releases page](https://github.com/Logeshkumar-10/roamtrail-releases/releases) and download `RoamTrail-<version>.apk`. Use Wi-Fi if your mobile data is limited.
2. Open the downloaded file.
3. If Android says it can't install from this source, open the settings it offers and turn on **install unknown apps** for your browser or file manager. On Android 7.1 or older, this is **Unknown sources** under **Settings** > **Security**.
4. Open the file again and install it.
5. Google Play Protect may warn you or offer to scan the app, because it didn't come from the Play Store. Choose **Scan app** and follow the result. Only install a file from the releases page above.
6. Afterwards, turn **install unknown apps** off again.

## Update the app

An update is a newer version of the app, with new features or fixes. No app store updates RoamTrail, so you get new versions yourself.

Download the newer APK and install it over the old one. Your trips and settings stay. Don't uninstall first, because that removes your data from the phone.

## Check the download

A checksum is a fingerprint of a file. If yours matches the one on the release page, the file arrived complete and unchanged. This step is optional.

Each release page shows a SHA-256 checksum for its file. On Windows, run this in PowerShell in the folder with the file, and compare the result:

```powershell
Get-FileHash .\RoamTrail-<version>.apk -Algorithm SHA256
```

## If something goes wrong

- **"App not installed":** check you have free space, Android 7.0 or newer and a 64-bit ARM phone, then download the file again.
- **"Package appears to be invalid":** the download may be damaged. Delete it and download it again. If it fails again, try another browser.
- **"Restricted by Advanced Protection":** your phone has Advanced Protection turned on, which blocks installing apps from outside the Play Store. This is your own security setting. If you choose to turn it off to install or update, turn it on again afterwards.
- **Play Protect offers only to stop the install:** don't force it. Check that the file came from the releases page, and tell us using the contact on that page.

