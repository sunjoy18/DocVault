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

## Auto sync to Google Drive (set up once, by one person)
1. Open https://script.google.com, create a project and paste in `Code.gs`.
2. Set `VAULT_NAME` to your family's vault name in the script editor (do not commit the real name).
3. **Deploy > New deployment > Web app**, Execute as **Me**, access **Anyone**. Approve the permission.
4. Copy the URL ending in `/exec` into `SYNC_URL=''` in `index.html` and commit.
5. Straight away, open the app on your main phone and unlock with the vault name and passphrase. The first sync claims the vault.

Family members open the same link and enter the **vault name and passphrase** (twice on a new phone). Documents sync when you unlock, add or delete. The whole vault is best kept under about 30 MB with sync (an estimate), so use small files.

## Important
- A forgotten passphrase **cannot be recovered**.
- Clearing browser data can erase the vault, so keep backups and your original documents.
- Saved copies are **not encrypted**. Delete them after use, especially on shared devices.
- Tap **Lock vault** when you finish. It also locks after 5 minutes of inactivity.

## Update the app
Commit changes to `main`. GitHub deploys them automatically.
