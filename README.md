# Tracker

A personal daily tracker (habits, weight, calories, namaz, water, mood, tasks, weekly reviews).
Works on iPhone and desktop, works offline, and syncs through a Google Sheet that lives in your Google Drive.

## Files

`index.html` (the app), `sw.js` (offline), `manifest.webmanifest`, `icon-180.png`, `icon-512.png`.

## One-time Google setup

Use the same Google OAuth Client ID as your Kharcha app.

1. In Google Cloud Console open **APIs & Services → Credentials** and click your OAuth client.
2. Under **Authorized JavaScript origins**, add `https://sadafansari2-ctrl.github.io` and save.
3. Make sure the **Google Sheets API** is enabled for the project.

## Connect each device

1. Open the app and go to the **More** tab.
2. Paste the Client ID. On the first device leave the Sheet link blank to create a new "Tracker Backup" sheet. On every other device, paste that sheet's link.
3. Tap **Connect & Sync** and allow access in the Google window.

If the pill at the top says "Tap to reconnect Google", tap anywhere once. Google sign-in lasts about an hour, so the app asks again after that.
