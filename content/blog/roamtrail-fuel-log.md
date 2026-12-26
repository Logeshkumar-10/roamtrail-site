---
title: 'Fuel log: mileage and cost'
searchTitle: 'Fuel log app: mileage and cost per km'
description: 'Log each fill, scan a receipt on your phone, and see fuel consumption and cost per kilometre for each vehicle in RoamTrail.'
date: '2026-12-02'
updated: '2026-12-26'
order: 10
tags: ['fuel log', 'mileage', 'receipt scan']
cover: /assets/images/blog/roamtrail-fuel-log-cover.jpg
coverAlt: 'RoamTrail fuel log totals, beside the title Fuel log: mileage and cost.'
docs: /docs/fuel-log/
---

**Add each fill on the Fuel tab, and RoamTrail shows your fuel consumption and cost per kilometre between fills.** You can type the values or read them from a photo of the receipt or pump.

<video controls preload="none" playsinline poster="/assets/video/short-fuel-log.jpg" aria-label="Video: logging a fuel fill, then seeing mileage and cost per kilometre. Sample data.">
  <source src="/assets/video/short-fuel-log.mp4" type="video/mp4">
  <track kind="captions" src="/assets/video/short-fuel-log.vtt" srclang="en" label="English">
</video>

_The fuel log in 30 seconds, with music. Sample data._

Open the [video page](/videos/short-fuel-log/) for chapters, captions, a transcript and credits.

## How do I add a fill?

A fill is one visit to the fuel pump.

1. Open **Fuel** and tap **Add a fill**.
2. Choose the vehicle, brand and fuel type.
3. Enter litres, amount, odometer reading, date and time. The odometer reading cannot be lower than your previous fill's. No location is saved with a fill.
4. Tap **Save fill**.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/fuel-add-dark.webp">
  <img src="/assets/images/docs/fuel-add-light.webp" alt="Form for litres, amount, vehicle and receipt scan." width="320">
</picture>

_Adding a fill. Sample data._

## How does the receipt scan work?

Tap **Scan receipt with camera** or **Read a receipt photo**. The app reads the numbers from the photo and fills in the form. You check every number, then save.

The photo is read on your phone and the temporary copy is deleted. A photo already in your gallery stays as it is. The reader is Google ML Kit, which sends Google some technical details. See [Privacy](/blog/roamtrail-privacy-and-your-data/). Numbers can be read wrongly, so always check them. A flat, well-lit, sharp photo helps.

## What does the Fuel tab show?

- Recent fills, and totals for **This month** or **All time**.
- Figures for each vehicle.
- The price per litre over time, and **Spending by brand**.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/fuel-dark.webp">
  <img src="/assets/images/docs/fuel-light.webp" alt="Fuel page with fills and mileage." width="320">
</picture>

_The Fuel tab. Sample data. In the picture: (1) mileage and cost per km, (2) add a fill._

Tap **See all fills** for the full list. Each finished fill shows the distance you drove on it and its mileage. Your latest fill is still in use, so it waits for the next one.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/fuel-list-dark.webp">
  <img src="/assets/images/docs/fuel-list-light.webp" alt="List of fuel fills." width="320">
</picture>

_All fills. Sample data. In the picture: (1) add a fill, (2) mileage of a finished fill._

## How are mileage and cost per kilometre worked out?

You need at least two fills. The distance between two fills counts against the earlier one, because that is the fuel you were driving on.

Here is a made-up example for a scooter:

| What you log | Driven until the next fill | Km per litre | Cost per km |
| --- | --- | --- | --- |
| **Fill 1:** 10,000 km, 5 litres, ₹500 | 225 km | 45 | ₹2.22 |
| **Fill 2:** 10,225 km, 4 litres, ₹400 | 176 km | 44 | ₹2.27 |
| **Fill 3:** 10,401 km, 5 litres, ₹505 | Not known yet | Later | Later |

Across the two finished fills, the scooter went 401 km on 9 litres for ₹900. That is about 44.6 km per litre and ₹2.24 per km. Fill 3 joins the figures when you add fill 4.

## Why does one fill look much better than another?

Fuel left in the tank from before is not measured. If you add only a little one day and fill up the next, one fill can look very good and the other very poor. The totals over several fills even this out, so trust those more than any single fill.

## Where does the distance come from?

From your odometer readings. Older fills saved without one use your recorded trips, and the app says which. GPS misses stretches that were not recorded, so the consumption can look better than it is. Only driving in your own vehicle counts, and Passenger journeys never do.

Choose the currency and the unit (kilometres per litre or litres per 100 km) in **Settings** > **Display, language and units**. Amounts are never converted.

## How does this help?

- **See where the money goes,** vehicle by vehicle and brand by brand.
- **Compare your vehicles.** Cost per kilometre lets you compare a car with a scooter fairly.
- **Notice a change.** If mileage drops over several fills, it may be worth asking your mechanic.
- **Keep your fills in one place,** on your phone.

## Questions people ask

### Does it save my receipt photos?

No. The photo is read on your phone and the temporary copy is deleted.

### Why does it say "Needs two fills"?

Mileage is worked out between fills. Add the next fill after you refuel.

### The camera permission is off. What now?

Read a photo from your gallery, or type the values.

### Can I change or delete a fill?

Yes. Tap the fill, change it and save, or tap **Delete this fill**. The app asks first, and you can undo straight away.

## Next steps

Read the full [fuel log guide](/docs/fuel-log/) and [Key features](/blog/roamtrail-key-features/). How far does your vehicle go on a litre?
