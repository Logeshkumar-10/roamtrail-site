---
title: 'Keep recording with the screen locked'
searchTitle: 'Keep RoamTrail recording with the screen locked'
description: 'Allow location all the time and turn off battery limits for RoamTrail, with extra switches for Samsung, Xiaomi, OnePlus, Oppo and Vivo phones.'
date: '2026-12-02'
updated: '2026-12-26'
order: 5
tags: ['battery', 'permissions', 'background recording']
cover: /assets/images/blog/keep-roamtrail-recording-cover.jpg
coverAlt: 'RoamTrail tracking settings with the battery buttons, beside the title Keep recording with the screen locked.'
docs: /docs/permissions-and-battery/
---

**RoamTrail records with the screen locked only if location is set to Allow all the time, with precise location on, and your phone does not stop the app to save battery.** Some phone brands close background apps. You may need to turn that off for RoamTrail.

<video class="wide" controls preload="none" playsinline poster="/assets/video/how-it-works.jpg" aria-label="Video: while it records, RoamTrail shows a small notification and keeps working with the screen locked.">
  <source src="/assets/video/how-it-works.mp4" type="video/mp4">
  <track kind="captions" src="/assets/video/how-it-works.vtt" srclang="en" label="English">
</video>

_How trip recording works. About 40 seconds, with music._

Open the [video page](/videos/how-it-works/) for chapters, captions, a transcript and credits.

## What does RoamTrail ask for, and why?

| Permission | Why | When you are asked |
| --- | --- | --- |
| Location, then **all the time** | To record trips with the phone locked | On the last setup screen |
| Notifications | The recording notification and reminders you switch on | When you start tracking |
| Camera | To scan a fuel receipt or read a note from a photo | Only when you use the camera |
| Microphone | To speak a note, in English | Only when you tap **Speak** |

If you refuse location, or allow only approximate location, the app still opens, but it cannot record.

## How do I allow location all the time later?

1. Open the phone's **Settings**, then **Apps**.
2. Tap **RoamTrail**.
3. Tap **Permissions**, then **Location**.
4. Choose **All the time**.
5. Turn on **Use precise location**. Approximate location is too rough to draw your trips.

If location still needs a change, RoamTrail says so on Home and in **Settings** > **Tracking**. Tap **Open app settings** there to skip the first steps.

## How do I stop my phone ending the recording?

Battery saving closes apps running in the background. It saves power, but it can cut a recording short.

1. In RoamTrail, open **Settings** > **Tracking**.
2. Tap **Open battery settings** or **Open app settings**.
3. Let RoamTrail run in the background without limits. The option may be called **Unrestricted** or **Don't optimise**.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/tracking-dark.webp">
  <img src="/assets/images/docs/tracking-light.webp" alt="Tracking status, permissions and battery help." width="320">
</picture>

_Settings, Tracking. Sample data. In the picture: (1) Start tracking, (2) battery help, (3) check past journeys._

## Are there extra switches on my phone brand?

These paths come from [dontkillmyapp.com](https://dontkillmyapp.com), a community site, not from the phone makers. I have not checked them on these phones, and they change between versions. Use the search box in your phone's Settings if a path is missing.

| Brand | Look for |
| --- | --- |
| Samsung | RoamTrail's **Battery** setting, **Background usage limits**, and turn off **Put unused apps to sleep** |
| Xiaomi, Redmi, POCO | **Autostart** for RoamTrail, and battery saver set to **No restrictions** |
| OnePlus | **Battery optimisation** set to **Don't optimise**, and **Auto-launch** |
| Oppo | **Battery usage** set to allow background running, and **Auto start-up** |
| Vivo | **Unrestricted battery usage**, and **Autostart** |
| Other brands | Anything named autostart, background activity or sleeping apps |

## What if the recording stopped?

Open RoamTrail. If Home shows a warning, tap **Battery help**. Or tap **Stop tracking**, then **Start tracking**. After a restart, open the app and check that it is recording.

## Questions people ask

### Do I need to keep the app open?

No. It records in the background and shows a small notification.

### Why does it need location all the time?

So it can record while the phone is locked. It is used only to record your trips after you tap Start tracking.

### Android will not ask for location again. What now?

Change it in the phone's app settings, as in the steps above.

## Next steps

Read [How RoamTrail works in 4 steps](/blog/roamtrail-workflow/) and the full [permissions guide](/docs/permissions-and-battery/). Which phone brand do you use?
