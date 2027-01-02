---
title: 'Fuel log and receipt scanning'
description: 'Record fuel fills, scan a receipt on your phone, and see mileage and cost per km.'
updated: '2 January 2027'
author: 'Logeshkumar Sivakumar'
---

# Fuel log and receipt scanning

Add each fill on the **Fuel** tab, and RoamTrail shows your fuel consumption and cost per km between fills. Type the values, or read them from a photo of the receipt or pump.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/fuel-dark.webp">
  <img src="/assets/images/docs/fuel-light.webp" alt="Fuel page with fills and mileage." width="320">
</picture>

_The Fuel tab._

In the picture: (1) Mileage and cost per km, (2) Add a fill.

## Add a fill

A fill is one visit to the fuel pump. The fuel log keeps what you bought, what you paid, and when.

1. Open **Fuel** and tap **Add a fill**.
2. Choose the vehicle, brand, and fuel type.
3. Enter litres, amount, odometer reading, date, and time. The odometer reading can't be lower than your previous fill's. No location is saved with a fill.
4. Turn on **Filled to full tank** if you filled the tank to the top.
5. Tap **Save fill**.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/fuel-add-dark.webp">
  <img src="/assets/images/docs/fuel-add-light.webp" alt="Form for litres, amount, vehicle and receipt scan." width="320">
</picture>

_Adding a fill._

In the picture: (1) Scan receipt with camera, (2) Check each value before saving.

## Scan a receipt

Scanning saves typing. The app reads the numbers from a photo of your receipt or the pump display, and fills in the form for you to check.

1. Tap **Scan receipt with camera** or **Read a receipt photo**.
2. Check every number, then save.

The photo is read on your phone and the temporary copy is deleted. A photo already in your gallery stays as it is. The reader is Google ML Kit, which sends Google some technical details (see [Privacy](/docs/privacy/)).

## Change or delete a fill

A saved fill can be corrected at any time.

1. On **Fuel**, tap a recent fill, or **See all fills** and tap one.
2. Change it and tap **Save fill**, or tap **Delete this fill**. The app asks first, and you can **Undo** straight away.

## The Fuel tab

It sums up your fills so you can see where the money goes.

- Recent fills, and totals for **All time** or **This month**.
- Figures for each vehicle.
- The price per litre over time, and **Spending by brand**.

## How the figures are worked out

Fuel consumption tells you how far a vehicle goes on its fuel, and cost per km tells you what that distance costs you.

You need at least two fills. The figures cover the distance from one fill to the next:

- **The later fill is marked Filled to full tank:** its litres and amount are used, so it counts straight away.
- **It isn't:** the earlier fill's litres and amount are used, so your latest fill counts after you add the next one.

Distance comes from your odometer readings. Fills saved without one use GPS instead. The app says which. GPS misses stretches that weren't recorded, so consumption may look better than it is. Only driving in your own vehicle counts.

<picture>
  <source media="not all" data-dark srcset="/assets/images/docs/fuel-list-dark.webp">
  <img src="/assets/images/docs/fuel-list-light.webp" alt="List of fuel fills." width="320">
</picture>

_All fills._

In the picture: (1) Add a fill, (2) Mileage of a finished fill.

Choose the currency symbol and the unit (km per litre or litres per 100 km) in **Settings** > **Display, language and units**. Amounts are never converted.

## If something goes wrong

- **Numbers read wrongly:** edit them before saving. A flat, well-lit, sharp photo helps.
- **Camera permission off:** read a photo from your gallery, or type the values.
- **"Needs two fills":** add the next fill after you refuel.

