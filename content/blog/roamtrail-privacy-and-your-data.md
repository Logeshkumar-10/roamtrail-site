---
title: 'Where your travel history is kept'
searchTitle: 'Private travel tracker: where history is kept'
description: 'Your travel history stays on your phone, and in your own cloud drive only if you turn on backup. What leaves the phone, and how to export or delete it.'
date: '2026-12-02'
updated: '2026-12-26'
order: 12
tags: ['privacy', 'your data', 'privacy zones']
cover: /assets/images/blog/roamtrail-privacy-and-your-data-cover.jpg
coverAlt: 'RoamTrail storage settings, beside the title Where your travel history is kept.'
docs: /docs/privacy/
---

**Your history stays on your phone and, only if you sign in for backup, in your own cloud drive.** RoamTrail has no server of its own, and it adds no advertising or analytics of its own. The official text is the [Privacy Policy](/privacy/). This post explains it in plain words.

## What is stored, and where?

On your phone: your recorded trips, your fog map, vehicles, fuel fills, notes, trips, zones and settings. If you turn on backup, a copy goes to your own OneDrive (Microsoft account) or Google Drive (Google account), in a private space for this app. Without a backup, losing or wiping the phone loses your history.

## What is never saved?

Receipt photos, note photos and voice recordings. A receipt or note photo is read on your phone and not kept. A note you type, speak or read from a photo is saved as text only.

## What leaves my phone?

Some features need the internet. This table lists what each sends, and when.

| When | What goes out | To |
| --- | --- | --- |
| The map is open | The part of the map you view, and your IP address | OpenFreeMap |
| You search for a place or add a city | The name you typed, or the city's area | OpenStreetMap services |
| Travel mode is on (off at the start) | Your approximate position, now and then, outside tracked places | OpenStreetMap services |
| You turn on backup | Your backup | Your own OneDrive or Google Drive |
| You scan a receipt or read a note from a photo | Technical details about the phone and the scan, not listed as including the photo or its text | Google (ML Kit) |

## How can I protect places that matter to me?

With a zone, a circle you place on the map. There are two kinds:

| | Home zone | Never-record zone |
| --- | --- | --- |
| Are journeys recorded inside? | Yes | No, nothing is saved while you are inside |
| Heat colour on roads | Not shown inside | Nothing new to show |
| Fog | You choose whether it stays cleared | Does not clear inside |
| Good for | Your own home, which would otherwise stand out on the map | A place you want no record of at all |

A never-record zone works from the moment you add it. Points already saved are not deleted.

To add one, open **Settings** > **Home and privacy zones**, then tap **Use last position** or **Pick on map**. You can change its name and size later, or remove it.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/zones-dark.webp">
  <img src="/assets/images/docs/zones-light.webp" alt="Home and never record zones." width="320">
</picture>

_Home and privacy zones. Sample data. In the picture: (1) homes, (2) never-record zones._

<video class="wide" controls preload="none" playsinline poster="/assets/video/settings.jpg" aria-label="Video: a tour of RoamTrail Settings, including home and never record zones, backup, export and delete.">
  <source src="/assets/video/settings.mp4" type="video/mp4">
  <track kind="captions" src="/assets/video/settings.vtt" srclang="en" label="English">
</video>

_A tour of Settings, including privacy zones. About 55 seconds, with music._

Open the [video page](/videos/settings/) for chapters, captions, a transcript and credits.

## What are my choices?

You decide what is recorded, whether anything is backed up, and when your data is removed. You can:

- refuse location, though then the app cannot record;
- use never record zones;
- leave backup and Travel mode off;
- export your trips as GPX or GeoJSON, in **Settings** > **Storage**;
- [delete your data](/delete-data/) at any time.

## Questions people ask

### Does RoamTrail have a server?

No. It has no server of its own and adds no advertising or analytics. The table above lists the other services it contacts, and why.

### Who can see my map?

Only you. There is no shared or team map. Backup goes to your own drive.

### How do I delete everything?

In **Settings** > **Storage**, choose **Delete my data**. See [How to delete your data](/delete-data/).

### Where do I ask a privacy question?

Use the email on the [Contact page](/contact/).

## Next steps

Read the full [Privacy and data](/privacy-and-data/) page and [Back up and restore RoamTrail](/blog/back-up-and-restore-roamtrail/). What would you want to keep private first?
