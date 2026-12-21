# Feedback dashboard

Reads learner feedback live from a Google Sheet through Google Apps Script, hosted on Vercel.

## 1. Apps Script (view access to the sheet is enough)
1. Go to https://script.google.com, click **New project** and paste in `apps-script/Code.gs`.
2. Change `TAB_NAME` if the tab is not called `Form responses`.
3. **Project Settings > Script properties**: add `API_TOKEN` (a long random value) and `SHEET_ID` (the part of the sheet link between `/d/` and `/edit`).
4. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**.
5. Approve the permissions and copy the URL ending in `/exec`.

## 2. Vercel
1. **Add New > Project** and import this repository. Framework preset: **Other**. Leave build settings empty.
2. Add these environment variables:

| Name | Value |
|---|---|
| `APPS_SCRIPT_URL` | the `/exec` URL |
| `API_TOKEN` | same value as in Apps Script |

3. Click **Deploy**, and open the site. There is no login: anyone with the link can see the data, including learner names and comments.

## Updating
- A push to `main` redeploys the site.
- After editing variables, redeploy from the Deployments tab.
- After editing the script: **Deploy > Manage deployments > Edit > New version**.

## Never commit
The token or exported response files.
