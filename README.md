# Family Vault

A simple, encrypted place to keep your family's photos and PDFs.

## Set up (once)
1. Create a GitHub repository (it must be **public** on the free plan).
2. Add `index.html`, `README.md` and `.github/workflows/deploy.yml` to the `main` branch.
3. Go to **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and run **Deploy Family Vault** if it has not run.
5. Open `https://sunjoy18.github.io/DocVault/` and create a passphrase (at least 12 characters). Write it down.

**Never upload documents, `.vault` backups or your passphrase to GitHub.**

## Add a document
1. Choose a photo or PDF (up to 10 MB).
2. Pick a name, or choose **Other** and type one.
3. Enter whose it is and the type.
4. Tap **Save document**.

## Find a document
Type in the search box, for example `PAN` or `Mum`. Tap **View**, then **Save a copy to this device** if you need the file.

## Back up
Tap **Download backup** after adding documents. Keep the `.vault` file in Google Drive or on a pen drive.

## Use another phone
Open the same link, choose your backup file under **restore**, then enter the passphrase. This works only before a vault exists on that phone. For Google Drive sync, see below.

## Google Drive sync (optional, set up once)
1. Open https://console.cloud.google.com and create a project.
2. Enable the **Google Drive API**.
3. In **Google Auth Platform**, fill in the app name and email, choose **External**, add the scope `drive.appdata`, and publish the app (or add your Google account as a test user).
4. Under **Clients**, create a **Web application** client. In **Authorized JavaScript origins** add your site, e.g. `https://sunjoy18.github.io` (no repository name, no slash).
5. In the app, open **Google Drive settings** and paste the client ID (once on each phone).

**Use:** tap **Sync with Google Drive** after adding or deleting. On a new phone, tap **Get vault from Google Drive** first. Everyone uses the same family Google account and passphrase.

The Drive copy is encrypted and kept in a hidden app folder, so you will not see it among your files.

## Important
- A forgotten passphrase **cannot be recovered**.
- Clearing browser data can erase the vault, so keep backups and your original documents.
- Saved copies are **not encrypted**. Delete them after use, especially on shared devices.
- Tap **Lock vault** when you finish. It also locks after 5 minutes of inactivity.

## Update the app
Commit changes to `main`. GitHub deploys them automatically.
