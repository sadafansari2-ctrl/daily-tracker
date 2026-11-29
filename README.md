# Tracker

A personal daily tracker (habits, weight, calories, namaz, water, mood, tasks, weekly reviews).
Works on iPhone and desktop, works offline, and syncs through a Google Sheet with a backup in Google Drive.

## Files in this repo

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `sw.js` | Lets the app open offline |
| `manifest.webmanifest`, `icon-180.png`, `icon-512.png` | Home Screen icon and app name |
| `google-apps-script.gs` | Code you paste into your Google Sheet (not used by the website itself) |

> Never commit your Apps Script URL or passcode to this repo. Enter them inside the app instead.

## Part 1: Google Sheet and Drive backup

1. Create a new Google Sheet, for example "Tracker Backup".
2. Open **Extensions → Apps Script**, delete the default code, and paste everything from `google-apps-script.gs`.
3. Change `change-this-passcode` on the `PASS` line to a passcode you choose.
4. Click **Deploy → New deployment → Web app**. Set **Execute as: Me** and **Who has access: Anyone**, then **Deploy**.
5. Click **Authorize access** and allow it with your Google account. If Google shows an unverified-app warning, choose **Advanced → Go to project**.
6. Copy the **Web app URL** (it ends in `/exec`).

If you change the script later, use **Deploy → Manage deployments → Edit → New version**.

## Part 2: Host the app on GitHub Pages

1. Upload every file in this repo to the repository root.
2. Open **Settings → Pages**. Under **Branch**, choose `main` and `/ (root)`, then **Save**.
3. After about a minute the app is live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## Part 3: Connect the app to Google

1. Open your GitHub Pages link and go to the **More** tab.
2. Paste the Web app URL and your passcode, then tap **Save & sync now**.
3. The status pill at the top should read "Backed up to Google". Your Sheet gets a **Days** tab and a **Tasks** tab, and a file called `tracker_store.json` appears in Drive.
4. Repeat step 2 once on each other device (desktop and iPhone). After that, changes sync automatically.

On iPhone, tap **Share → Add to Home Screen**, then enter the URL and passcode inside the Home Screen app itself, not in Safari. iOS keeps their storage separate.
