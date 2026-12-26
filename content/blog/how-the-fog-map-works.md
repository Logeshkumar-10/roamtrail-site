---
title: 'How the fog map works'
searchTitle: 'How a fog of war travel map works'
description: 'A fog of war map starts covered, and each journey clears a path. What clears it, what does not, and how to check whether you know a street.'
date: '2026-12-26'
order: 6.5
tags: ['fog map', 'live map', 'explore your city']
cover: /assets/images/blog/how-the-fog-map-works-cover.jpg
coverAlt: 'RoamTrail map with cleared paths through the fog, beside the title How the fog map works.'
docs: /docs/map/
---

**RoamTrail uses a fog of war map: it starts covered in fog. When you travel with recording on, the fog clears along your path and stays cleared.** Over time the clear parts show where you have been, and the covered parts show what is left to explore.

<video controls muted loop playsinline preload="none" poster="/assets/video/fog-poster.webp" aria-label="Animation: the fog on a map clears along a travelled path. Sample data.">
  <source src="/assets/video/fog-web.webm" type="video/webm">
  <source src="/assets/video/fog-web.mp4" type="video/mp4">
</video>

_The fog clears where you go. Sample data._

## Why cover the map in fog?

A normal map shows every street the same way, whether you know it or not. A fog map shows only your own travel. That makes two things easy to see:

- **What you know.** The routes you use every week stand out as clear lines.
- **What you have missed.** A covered patch between two clear roads is often a street you pass by but never enter.

It turns an ordinary errand into a small choice: the usual road, or the one still under fog?

## What clears the fog?

The fog follows the path your phone recorded, not only the roads on the map.

| What you do | Does the fog clear? |
| --- | --- |
| Drive, or ride as a passenger | Yes |
| Walk on a road, a trail or open ground | Yes |
| Take a train or metro | Yes |
| Take a flight | No. Flights clear no fog |
| Look at the map without recording | No. Only **Start tracking** records |
| Travel inside a never-record zone | No. Nothing is recorded there |

Travelling the same road again changes nothing in the fog, because that road is already clear. To see how often you use a road, switch on the [heat layer](/blog/roamtrail-map-options/).

## How much does each journey clear?

A strip along your path. You choose how wide it is, with one width for walking and one for driving, in **Settings** > **Map**. A narrow strip follows your route closely. A wide one makes your travel easier to see from further out. A new width applies to new tracks only.

## Can I see myself on the map?

Yes. While the map is open and Location is on, you are shown live as the marker of what you are travelling in: your vehicle's icon and colour, or a walker.

- **The marker moves with you.** Tap **Follow my location** to keep the map on you.
- **A small pointer** shows which way you are heading, in North-up or Free.
- **A faded marker** means the position is old or not exact.

Seeing yourself on the map records nothing. Only **Start tracking** does.

<video controls preload="none" playsinline poster="/assets/video/short-live-map.jpg" aria-label="Video: your marker moves on the map, with a pointer for the way you are heading. Sample data.">
  <source src="/assets/video/short-live-map.mp4" type="video/mp4">
  <track kind="captions" src="/assets/video/short-live-map.vtt" srclang="en" label="English">
</video>

_The live map in 30 seconds, with music. Sample data._

Open the [video page](/videos/short-live-map/) for chapters, captions, a transcript and credits.

## How do I check whether I have been down a street?

1. Open **Map**.
2. Move the map to the street and zoom in.
3. Look at the fog. If the street is clear, you have recorded a journey along it. If it is covered, you have not.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/map-mint-breeze-dark.webp">
  <img src="/assets/images/docs/map-mint-breeze-light.webp" alt="Map with cleared paths through a mint coloured fog." width="320">
</picture>

_The Map screen. Sample data. In the picture: (1) your vehicle, tap to change it, (2) Map settings, (3) go to your location._

A covered street means no recording there, which is not always the same as never having been there. Travel from before you installed the app, or while recording was off, is not on the map. [How to see everywhere you have been on a map](/blog/see-everywhere-you-have-been-on-a-map/) shows how to build a complete picture from today.

## What is the difference between fog and city coverage?

The fog map shows **where** you have been, anywhere in the world. City coverage gives a **number** for one place: the share of its roads and railway lines you have travelled. When a tracked place is in view, its label on the map shows that percentage. Tap it for **Show the whole place** or **Place details**. See [How city coverage works](/blog/how-city-coverage-works/).

## Why did the fog not clear?

- **Recording was off.** Check that Home says it is recording.
- **Your phone stopped the app.** Some phone brands do this to save battery. See [Keep recording with the screen locked](/blog/keep-roamtrail-recording/).
- **The GPS signal was weak.** Accuracy varies, especially indoors and between tall buildings.

## Questions people ask

### Does cleared fog ever come back?

No. Older journeys can be simplified to save space, but cleared fog is never removed. It is also part of your backup, if you turn backup on.

### Does walking clear the fog away from roads?

Yes. The fog clears along any path you record, on roads, trails and grounds.

### Can other people see my map?

No. There is no shared map. Your history stays on your phone, and in your own cloud drive only if you turn on backup.

### Is there a satellite or 3D view?

No. The map is flat (2D).

## Next steps

Read the full [map guide](/docs/map/), or choose your colours in [Map styles and options](/blog/roamtrail-map-options/). Which covered street is nearest to your home?
