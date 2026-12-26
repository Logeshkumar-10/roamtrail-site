---
title: 'RoamTrail key features'
searchTitle: 'RoamTrail key features: map, coverage and trips'
description: 'City coverage, journey types, vehicles, fuel mileage, most used roads and trip replay: what RoamTrail does and how each feature helps.'
date: '2026-12-02'
order: 6
tags: ['features', 'city coverage', 'fuel log']
cover: /assets/images/blog/roamtrail-key-features-cover.jpg
coverAlt: 'RoamTrail city page with a coverage ring, beside the title RoamTrail key features.'
docs: /docs/coverage/
---

**RoamTrail turns your travel into a few clear things: city coverage, sorted journeys, vehicles, fuel mileage, most used roads and trip replay.** Each one is described below by what it gives you. Numbers on screen are from sample data.

## What is city coverage?

Add a city, town or village by name, and RoamTrail shows how much of its roads and railway lines you have covered. The figure is a share of length, never of area. Walking, driving and passenger journeys cover roads, and train or metro rides cover railway lines. A road counts once, however often you use it.

You draw or edit the boundary yourself, so only the roads inside it count. The app asks before it downloads a city and shows the size first. A data note on the page reminds you that missing roads in OpenStreetMap change the percentage.

<video controls muted loop playsinline preload="none" poster="/assets/video/coverage-poster.webp" aria-label="Animation: streets of a made-up town light up while a ring shows the share covered. Sample data.">
  <source src="/assets/video/coverage-web.webm" type="video/webm">
  <source src="/assets/video/coverage-web.mp4" type="video/mp4">
</video>

_Road by road, your percentage grows. Sample data._

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/city-dark.webp">
  <img src="/assets/images/docs/city-light.webp" alt="City page with a coverage ring and road figures." width="320">
</picture>

**What you gain:** a clear target, and a fair picture of how well you know your city. See [How coverage works](/docs/coverage/).

## How are journeys sorted?

RoamTrail sorts what it records into walking, driving, train or metro, and flights. It is a guess, and you can correct a single journey or a whole day, with undo. Flights clear no fog and count towards no road coverage. Buses and trams are not detected as a separate type.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/journey-edit-dark.webp">
  <img src="/assets/images/docs/journey-edit-light.webp" alt="Choices for vehicle and way of travel." width="320">
</picture>

**What you gain:** a timeline that matches how you really travelled. See [Vehicles and journeys](/docs/journeys-and-vehicles/).

## How do vehicles work?

Add each vehicle with a type, a name, a map icon and colour, and a fuel type. Pick the one you are using, or Passenger, from the Map. Each vehicle keeps its own distance, time and fuel history. Archived vehicles keep their past journeys.

<video controls muted loop playsinline preload="none" poster="/assets/video/vehicle-poster.webp" aria-label="Animation: the map marker and four sample figures change as a scooter, car and cycle are picked. Sample data.">
  <source src="/assets/video/vehicle-web.webm" type="video/webm">
  <source src="/assets/video/vehicle-web.mp4" type="video/mp4">
</video>

_Each vehicle keeps its own history. Sample data._

## What does the fuel log do?

Log a fill with litres, amount, odometer reading, date and vehicle. You can scan a receipt or pump photo: the photo is read on your phone, you check the values, and the photo is not kept. RoamTrail then shows mileage and cost per kilometre. Distance comes from your odometer readings, and older fills without one use your recorded trips.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/fuel-dark.webp">
  <img src="/assets/images/docs/fuel-light.webp" alt="Fuel page with fills and mileage." width="320">
</picture>

**What you gain:** what each vehicle costs you, in one place. See the [Fuel log](/docs/fuel-log/).

## Can I add notes?

Yes. Add a note to today or to an earlier day from the Timeline. Type it, speak it in English, or read it from a photo. Only the text is kept, never audio or pictures. See [Notes](/docs/notes/).

## What are most used roads?

Turn on the heat layer and the roads you drove most turn darker. Your home zones show none. See [Map styles and options](/blog/roamtrail-map-options/).

## What are trips and replay?

Save a holiday as a trip, start it before you leave or create it later from past dates, then press play to watch the route again. See [Saved trips and replay](/docs/saved-trips-and-replay/).

## Who benefits and how

These are possible uses, not claims about current users. RoamTrail is built for one person's own map.

| User group | Need | How RoamTrail helps | What you gain |
| --- | --- | --- | --- |
| Travellers and commuters | Know how much of a city they have seen | City coverage, fog of war map and trip replay | A reason to try new roads, and memories to replay |
| Vehicle owners and families | Know what each vehicle costs | Vehicles, fuel log, mileage and cost per kilometre | Clear running costs |
| Delivery and field-service riders | Review their own days on the road | Timeline by day with vehicle, distance and time | A personal record of each day |
| Survey and sales field workers | Check which streets they have covered | City coverage and a GPX or GeoJSON export | Their own coverage, in a file they keep |
| City-exploration and tourism groups | A shared goal | Each member tracks the same town and compares figures | A friendly challenge |
| Researchers | One person's movement record | Export of trips | A simple file, with the limits of GPS in mind |

**Who it is not for.** RoamTrail is a personal tracker, not a fleet management product. It has no team map, no live view of other people and no navigation. Coverage depends on how complete OpenStreetMap is, and GPS accuracy varies.

## Can I see it in action?

<video class="wide" controls preload="none" playsinline poster="/assets/video/key-features.jpg" aria-label="Video: city coverage, vehicles, fuel mileage, most used roads and correcting a journey.">
  <source src="/assets/video/key-features.mp4" type="video/mp4">
  <track kind="captions" src="/assets/video/key-features.vtt" srclang="en" label="English">
</video>

_Key features. About 55 seconds, with music._

Open the [video page](/videos/key-features/) for chapters, captions, a transcript and credits.

## Questions people ask

### Why is my coverage percentage low or high?

Missing roads in OpenStreetMap and weak GPS both affect it. See [How coverage works](/docs/coverage/).

### Can I correct a journey that was labelled wrongly?

Yes. Change the vehicle or the way of travel on one journey or on a whole day.

### Does it save my receipt photos?

No. The photo is read on your phone and the temporary copy is deleted.

### Does it work for trains?

Train and metro rides are recognised in a tracked city that has railway lines. The guess can be wrong, and you can correct it.

## Next steps

Read [Getting started](/blog/getting-started-with-roamtrail/) or get RoamTrail on [Google Play](https://play.google.com/store/apps/details?id=com.logesh.roamtrail&utm_source=site_blog&utm_campaign=roamtrail_site). Which city will you add first?

Related posts: [How city coverage works](/blog/how-city-coverage-works/), [Correct a journey](/blog/correct-a-journey-in-roamtrail/), [The fuel log](/blog/roamtrail-fuel-log/), [Save a trip and replay it](/blog/save-and-replay-trips/).
