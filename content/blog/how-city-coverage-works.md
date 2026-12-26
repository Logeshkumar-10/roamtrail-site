---
title: 'How city coverage works'
searchTitle: 'How much of my city have I travelled?'
description: 'The coverage percentage is the length of a city''s roads and railway lines you have travelled. How to add a city, what counts, and why the number can look wrong.'
date: '2026-12-02'
updated: '2026-12-26'
order: 7
tags: ['city coverage', 'OpenStreetMap', 'percentage']
cover: /assets/images/blog/how-city-coverage-works-cover.jpg
coverAlt: 'RoamTrail city page with a coverage ring, beside the title How city coverage works.'
docs: /docs/coverage/
---

**The coverage percentage is the length of a city's roads and railway lines you have travelled, divided by their total length.** It measures length, not area. Each stretch counts once, however often you pass it. It grows when you go somewhere new, not when you repeat a route.

<video controls muted loop playsinline preload="none" poster="/assets/video/coverage-poster.webp" aria-label="Animation: streets of a made-up town light up while a ring shows the share covered. Sample data.">
  <source src="/assets/video/coverage-web.webm" type="video/webm">
  <source src="/assets/video/coverage-web.mp4" type="video/mp4">
</video>

_Road by road, your percentage grows. Sample data._

## What does the percentage mean? An example

Take a made-up town with 100 km of roads and 10 km of railway line, 110 km in all.

| What you do | New length covered | Total covered | Coverage |
| --- | --- | --- | --- |
| Drive 20 km of its roads | 20 km | 20 km | 18% |
| Walk 2 km of lanes you had not used | 2 km | 22 km | 20% |
| Ride 5 km of the railway line | 5 km | 27 km | 25% |
| Drive the same 20 km again | 0 km | 27 km | 25% |

The last line is the important one. Your daily route counts the first time only. To move the number, take a road you have not used.

This is also why big cities grow slowly. Ten new kilometres are a large share of a village and a tiny share of a city, so a low figure does not mean you have seen little.

## How do I add a city?

You can add a city, town or village anywhere in the world that OpenStreetMap knows.

1. Open **Settings** > **Tracked cities and travel mode**.
2. Tap **Add a city, town or village**.
3. Type the name and tap **Search**.
4. Pick the entry whose size matches the place you mean.
5. Tap **Check download size**.
6. Tap **Download roads**. You can cancel and resume later.

Nothing is downloaded until you tap **Download roads**.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/city-add-dark.webp">
  <img src="/assets/images/docs/city-add-light.webp" alt="Search results to pick a city boundary." width="320">
</picture>

_Search, then pick the boundary. Sample data. In the picture: (1) type the name, (2) search, (3) pick the matching boundary._

## What counts towards coverage?

- **Roads:** covered by driving, riding as a passenger or walking.
- **Railway lines:** covered by train or metro rides only.
- **Roads that count:** roads open to motor vehicles. Footpaths and private roads do not count. Service lanes and dirt tracks are your choice, in the download settings.

Flights clear no fog and count towards no coverage.

## What if the official limit is not my idea of the city?

Official boundaries can be much bigger or smaller than the area you think of as your town. On the city page, use **Edit boundary** or **Draw a boundary**. Add as many corners as you need, for example to follow a river, a main road or the edge of your neighbourhood. Only the roads inside it count.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/boundary-dark.webp">
  <img src="/assets/images/docs/boundary-light.webp" alt="Map with a many-cornered boundary being drawn." width="320">
</picture>

_Drawing a boundary. Sample data. In the picture: (1) tap the map to add or move corners, (2) use this boundary._

A smaller boundary around your own neighbourhood is a good first target, because each new street moves the number more.

## What does the city page show?

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/city-dark.webp">
  <img src="/assets/images/docs/city-light.webp" alt="City page with a coverage ring and road figures." width="320">
</picture>

_A tracked city's page. Sample data. In the picture: (1) coverage percentage, (2) note on data quality._

- The percentage, and the length covered out of the total.
- **Distance within city** and **Area explored**.
- How far you walked there.
- **Most travelled roads:** the roads you have driven most. Roads inside a home zone are left out.

Walking distance and area explored are separate figures. They do not change the percentage: area is the ground you have been on by any means, while the percentage is about roads and railway lines.

<video controls preload="none" playsinline poster="/assets/video/short-city-coverage.jpg" aria-label="Video: how much of your city have you seen? A city coverage ring grows as roads are travelled. Sample data.">
  <source src="/assets/video/short-city-coverage.mp4" type="video/mp4">
  <track kind="captions" src="/assets/video/short-city-coverage.vtt" srclang="en" label="English">
</video>

_City coverage in 30 seconds, with music. Sample data._

Open the [video page](/videos/short-city-coverage/) for chapters, captions, a transcript and credits.

## Can it notice when I am in a new city?

Yes, if you switch on **Travel mode**. It is off at the start. When it is on and you are somewhere you do not track, the app asks whether to track that place. Choose **Yes, show the size** to see the download first, or **Not this place**. It never downloads without your yes. To do this, it sends your approximate position to OpenStreetMap services now and then, outside your tracked places.

## How much data and space does a city use?

It depends on the city, so the app shows the size before you agree. At the start, city maps download on Wi-Fi only, and one city can be up to 200 MB. You can change both. If your phone runs short of space, **Free space: clear road data** on the city page removes the roads and keeps what you covered.

## Why can the number look wrong?

The percentage depends on two things the app does not control: the map data for the place and your phone's location signal.

- **OpenStreetMap may be missing roads.** Missing roads are not counted, so the percentage can look higher than it really is. The city page shows a data note about this.
- **GPS accuracy varies.** A weak signal can leave a road uncovered.
- **The way of travel can be guessed wrong.** [Correct the journey](/blog/correct-a-journey-in-roamtrail/) if it is.

The figure is an estimate. Do not rely on it as proof of where you have been.

## How can I use it?

- **Set a small target.** One more percent of your neighbourhood is a pleasant weekend goal.
- **Change one road.** Take a different street on a trip you make anyway.
- **Look for gaps.** Open the [fog map](/blog/how-the-fog-map-works/) and pick a covered street near a road you use.
- **Compare with a friend.** Track the same town on both phones and compare figures. There is no shared map.

## Questions people ask

### Why is my coverage percentage low or high?

Low is normal in a big city, because the total is long. High can mean roads are missing in OpenStreetMap.

### A road I travelled is not covered. Why?

Check that the journey is in the Timeline with the right way of travel.

### An old download has no railway lines. What do I do?

Tap **Get railway lines** on the city page.

### Road data was cleared. Did I lose my coverage?

No. Download the roads again. What you covered is kept.

### What happens if I stop tracking a place?

The place and its coverage are removed. Your journeys and cleared fog stay.

## Next steps

Read the full [coverage guide](/docs/coverage/) and [Tracked cities and travel mode](/docs/cities-and-travel-mode/). Which city will you add first?
