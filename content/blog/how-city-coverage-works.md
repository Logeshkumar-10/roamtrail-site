---
title: 'How RoamTrail city coverage works'
description: 'The coverage percentage is the length of a city''s roads and railway lines you have travelled. What counts, and why the number can look wrong.'
date: '2026-12-02'
order: 7
tags: ['city coverage', 'OpenStreetMap', 'percentage']
cover: /assets/images/blog/how-city-coverage-works-cover.jpg
coverAlt: 'RoamTrail map with a drawn city boundary, beside the title How RoamTrail city coverage works.'
docs: /docs/coverage/
---

**The coverage percentage is the length of a city's roads and railway lines you have travelled, divided by their total length.** It measures length, not area. Each stretch counts once, however often you pass it. It grows when you go somewhere new, not when you repeat a route.

<video controls muted loop playsinline preload="none" poster="/assets/video/coverage-poster.webp" aria-label="Animation: streets of a made-up town light up while a ring shows the share covered. Sample data.">
  <source src="/assets/video/coverage-web.webm" type="video/webm">
  <source src="/assets/video/coverage-web.mp4" type="video/mp4">
</video>

_Road by road, your percentage grows. Sample data._

## How do I add a city?

Search for a city, town or village by name. RoamTrail shows the size of the download first and downloads only after you say yes. You can draw or edit the boundary yourself, with as many corners as you like, so only the roads inside it count. Read more in [Tracked cities and travel mode](/docs/cities-and-travel-mode/).

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/boundary-dark.webp">
  <img src="/assets/images/docs/boundary-light.webp" alt="Map with a many-cornered boundary being drawn." width="320">
</picture>

_Drawing a boundary. Sample data._

## What counts towards coverage?

- **Roads:** covered by driving, riding as a passenger or walking.
- **Railway lines:** covered by train or metro rides only.
- **Roads that count:** roads open to motor vehicles. Footpaths and private roads do not count. Service lanes and dirt tracks are your choice.

Flights clear no fog and count towards no coverage.

## What is the "walking and explored area" figure?

It is separate. It shows how far you walked there, and the ground you have been on by any means.

<video class="wide" controls preload="none" playsinline poster="/assets/video/short-city-coverage.jpg" aria-label="Video: how much of your city have you seen? A city coverage ring grows as roads are travelled. Sample data.">
  <source src="/assets/video/short-city-coverage.mp4" type="video/mp4">
</video>

_City coverage in 30 seconds, with music. Sample data._

Open the [video page](/videos/short-city-coverage/) for chapters, captions, a transcript and credits.

## Why can the number look wrong?

The percentage depends on two things the app does not control: the map data for the place and your phone's location signal.

- **OpenStreetMap may be missing roads.** Missing roads are not counted, so the percentage can look higher than it really is. The city page shows a data note about this.
- **GPS accuracy varies.** A weak signal can leave a road uncovered.
- **The way of travel can be guessed wrong.** [Correct the journey](/blog/correct-a-journey-in-roamtrail/) if it is.

The figure is an estimate. Do not rely on it as proof of where you have been.

## What can I do with it?

- Pick a city you know and set yourself a target.
- Take a road you have not tried.
- Check whether you have been down a street.

## Questions people ask

### Why is my coverage percentage low or high?

Missing roads in OpenStreetMap and weak GPS both affect it.

### A road I travelled is not covered. Why?

Check that the journey is in the Timeline with the right way of travel.

### An old download has no railway lines. What do I do?

Tap **Get railway lines** on the city page.

### Road data was cleared. Did I lose my coverage?

No. Download the roads again. What you covered is kept.

## Next steps

Read the full [coverage guide](/docs/coverage/) or [Key features](/blog/roamtrail-key-features/). Which city will you add first?
