# How to delete your RoamTrail data

RoamTrail has no server, so we have nothing to delete on our side. Your data is on your phone and, only if you signed in to back up, in your own OneDrive or Google Drive. Delete it yourself with the steps below.

## What is on the phone, and what is in your drive?

| Where                                     | What                                                                                                   | How it goes away                                         |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------- |
| Your phone                                | Your history, journeys, vehicles, fuel fills, notes, trips, zones, settings, and downloaded city roads | Delete my data, or uninstall the app                     |
| Your drive (only if you turned on backup) | The backup                                                                                             | Delete my data with the drive option, or by hand (below) |
| Files you exported or shared              | GPX or GeoJSON files, pictures or screen recordings                                                    | Delete them wherever you saved or sent them              |

## Delete in the app

1. Open RoamTrail, then **Settings** > **Storage**.
2. Under **Delete my data**, if you're signed in, leave **Also delete my backup from my drive** turned on to remove the backup too. Turn it off to keep the backup.
3. Type **DELETE**.
4. Tap **Delete everything**.

This stops tracking, removes your data from this phone and signs you out. You can't undo it. Removing the drive backup needs an internet connection. If that fails, nothing is deleted, and you can try again. It removes the backups of every phone that used the same account.

Other phones keep their own copy of your data until you delete it on each of them.

## If you only uninstall

Uninstalling removes the data on the phone. A backup in your drive stays.

## If you've already uninstalled and want the backup gone

**OneDrive:** you can delete it by hand.

1. Open OneDrive in a web browser.
2. Sign in with the same Microsoft account.
3. Open the **Apps** folder.
4. Select the **RoamTrail** folder, then choose **Delete**.
5. Open **Recycle bin**.
6. Select the same items, then choose **Delete** to remove them for good.

**Google Drive:** the backup is in a hidden folder that you can't open in Google Drive. Install the app again and sign in with the same account. Then use **Delete my data** with the drive option on.

This install-again way also works for OneDrive.

<!-- TODO(verify): on a phone, reinstall, sign in (choose Start fresh), then Delete my data removes the old backup. The OneDrive folder name "RoamTrail" comes from the app registration. Google may offer other ways to delete hidden app data; no official page with the steps was found. -->

## Remove the app's access to your account

Removing access stops the app from reaching your drive. **It doesn't delete the backup**, so delete the backup first.

**Google account:**

1. Open [myaccount.google.com/linkedapps](https://myaccount.google.com/linkedapps).
2. Open the access list, choose **RoamTrail**, then **See details**.
3. Choose **Remove access** and confirm.

**Microsoft account:**

1. Open [account.live.com/consent/Manage](https://account.live.com/consent/Manage) and sign in.
2. Choose **RoamTrail** and remove its permissions.

<!-- TODO(verify): the Microsoft steps and button names are not confirmed by an official page. -->

## Questions

Use the contact on the [releases page](README.md#contact).
