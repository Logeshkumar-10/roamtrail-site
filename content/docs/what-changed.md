---
title: 'Release notes'
description: 'What is in each RoamTrail release, from 0.1.1 to 0.1.10, with dates and download links.'
updated: '22 December 2026'
author: 'Logeshkumar Sivakumar'
---

# Release notes

What changed in each RoamTrail release, newest first. APK files and checksums are on the [releases page](https://github.com/Logeshkumar-10/roamtrail-releases/releases). To move to a newer version, see [Install and update](/docs/install-and-update/).

<div class="tablewrap" role="region" aria-label="Table" tabindex="0">

| Version | Released         | In short                                           |
| ------- | ---------------- | -------------------------------------------------- |
| 0.1.10  | 22 December 2026 | Location help, walking, restore and boundary fixes |
| 0.1.9   | 21 December 2026 | Change trip times, choose the account, fixes       |
| 0.1.8   | 12 December 2026 | Note dates and photos, fuel log and backup fixes   |
| 0.1.7   | 4 December 2026  | Updated software packages, no new features         |
| 0.1.6   | 1 December 2026  | A much smaller download, for 64-bit ARM phones     |
| 0.1.5   | 1 December 2026  | Flights, easier replay, live Timeline stretch      |
| 0.1.4   | 26 November 2026 | Terms of service and an updated Privacy Policy     |
| 0.1.3   | 26 November 2026 | Map, Timeline, typing and city download fixes      |
| 0.1.2   | 25 November 2026 | Start without a vehicle, replay and backup fixes   |
| 0.1.1   | 24 November 2026 | First public download                              |

</div>

## 0.1.10 (22 December 2026)

File: RoamTrail-0.1.10.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.10).

- Location: with only approximate location allowed, the app says what to change instead of showing that it is recording. If Android no longer asks for location, a button opens the app settings.
- Journeys: rides are no longer saved as Walking on phones that report speed 0 while moving, and a GPS position jump no longer adds distance or clears fog. Journeys already saved are not changed.
- Restore: restoring a backup again after changing a trip's times on another phone no longer counts a drive twice.
- Vehicles: archiving the vehicle in use switches to your primary vehicle.
- Cities: the Map shows the same city percentage as Home, and the download size is no longer far too big for places with far-apart parts.
- Drawing a boundary: every tap adds a corner, and the corner you pick turns amber.
- Saved trips: the buttons fit long words and large text.
- Install it over your current version. Your trips and settings stay.
- Not yet checked on a phone.

## 0.1.9 (21 December 2026)

File: RoamTrail-0.1.9.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.9).

- Trips: a running trip shows as one box, a saved trip's dates and times can be changed, and ending a trip counts the drive you just made.
- Replay: speed and speed colours no longer jump when the GPS position jumps.
- Timeline: the day view no longer misses journeys, and a lost GPS signal is only called Train/Metro when you walked into it.
- Sign-in: after signing out, you can choose which Google or Microsoft account to use.
- Location: the app explains why it needs location before Android asks.
- Safer restore and startup, and the notification switch shows when Android blocks notifications.
- Includes the 0.1.8 changes below.
- Install it over your current version. Your trips and settings stay.
- Checked in part, with test builds.

## 0.1.8 (12 December 2026)

This version was not published as a download. Its changes are in 0.1.9.

- Notes: save one for today or an earlier day, delete it from the Timeline, or read one from a photo.
- Speaking a note now works in English only. The app is still in English, Tamil, and Hindi.
- Fuel log: the odometer reading is now required, and mileage uses the fuel from the earlier fill.
- "1,000" is now read as one thousand.
- Every delete, remove, and sign out asks first.
- Home and privacy zones are a simple list, and All time comes first on the Fuel tab.
- During setup, Android Back goes to the previous step.
- The "Log fuel?" reminder is gone, and a new fill no longer saves your position.
- Fixes to backup and restore, a crash from an unknown link, and the fog brush width.
- New app icon.
- Install it over your current version. Your trips and settings stay.

## 0.1.7 (4 December 2026)

File: RoamTrail-0.1.7.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.7).

- Updated software packages. No new features, and the app works the same as 0.1.6.
- Install it over your current version. Your trips and settings stay.

## 0.1.6 (1 December 2026)

File: RoamTrail-0.1.6.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.6).

### Changed

- The download is about 61 MB instead of 194 MB. The app itself works the same as 0.1.5.
- It installs on 64-bit ARM phones only. 32-bit phones can stay on 0.1.5.

### Known limits

- Only installing and opening this version has been checked on a phone.

## 0.1.5 (1 December 2026)

File: RoamTrail-0.1.5.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.5).

### New

- Flights are recognised and shown with a plane icon in the Timeline and saved trips. A flight clears no fog and covers no road.
- Drag the replay bar to any moment and see the distance covered so far out of the total.
- **Create from dates** takes a start and end time. Trips may overlap, so a short outing can sit inside a longer trip.
- While you're still travelling, the Timeline shows the stretch being recorded.
- **Help guides** and **Website** buttons in Settings, About.
- Terms of service and a page on how to delete your data.

### Improved

- The Timeline has one date bar with a clearer date picker, and routes are drawn closer to the road.
- Passenger has its own icon.
- City downloads make fewer requests and cope better with a busy map server. Stopping tracking a place also stops its download.
- The map data credit shows on the map, trip maps and full screen replay.
- Status bar icons stay readable over every map style.
- "Driving or walking" is now "Way of travel".
- With the phone's Location off, the map's location button opens the phone's Location settings.

### Fixed

- Starting a trip while on the move keeps the part after you tap.
- A bus with regular stops is no longer guessed as a metro, and more underground rides are recognised when the city's railway lines are downloaded.
- A journey crossing midnight is split between the two days.
- The Home map picture and the boundary editor open on the right part of a place with far apart areas.

### Privacy

- Travel mode sends a less exact position.
- The unused "sex" profile field is removed, with any saved value.
- The Privacy Policy is corrected.

### Known limits

- A bus running beside a metro line can still be guessed as Train/Metro. You can correct it in the Timeline.
- Flight recognition has not been tried on a real flight.
- Only part of this version has been checked on a phone.

## 0.1.4 (26 November 2026)

File: RoamTrail-0.1.4.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.4).

- Terms of service added, on the first screen and in Settings, About. Starting the app means you are 18 or older and agree to them.
- The Privacy Policy now says that, by default, older journeys that are not in a saved trip are reduced.
- This version was tested on a computer only, not on a phone.

## 0.1.3 (26 November 2026)

File: RoamTrail-0.1.3.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.3).

- Following your location from a world view zooms in to your street.
- The half-hidden map logo is gone.
- The journey map opens on your route.
- Forms scroll so the field you're typing in stays above the keyboard.
- If you refuse location, the app says why it is needed and can open app settings.
- After drawing a city boundary, the download step appears at once. A slow road server is reported.
- Fuel shows cost per km and the distance your mileage is based on.
- These fixes were tested on a computer and partly on emulators, not on a phone.

## 0.1.2 (25 November 2026)

File: RoamTrail-0.1.2.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.2).

- No vehicle? Skip that step when you start. Journeys are saved as Passenger.
- Passenger can be picked as the active choice. It never counts towards fuel mileage or fuel reminders.
- The full screen replay card shows the RoamTrail logo.
- The **Create trip** button stays visible, and future days can't be chosen.
- Fixed: an edit made during a backup could be left out of the next one.
- Fixed: signing out of Microsoft forgets the old sign-in at once.
- Fixed: a problem saving GPS points is now logged.
- This version was tested on a computer only, not on a phone.

## 0.1.1 (24 November 2026)

File: RoamTrail-0.1.1.apk. [Download and checksum](https://github.com/Logeshkumar-10/roamtrail-releases/releases/tag/v0.1.1).

- First public download, with RoamTrail's own app icon and start screen.
- Fixed the earlier test file closing as soon as it opened, and a Microsoft sign-in problem.
- Checked on a Pixel 7 Pro: the app opens, all five tabs load, and sign-in and restore work with Microsoft and Google.

## If something goes wrong

If something worked before an update and not after, see [Troubleshooting](/docs/troubleshooting/).

