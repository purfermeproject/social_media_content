# Reels Planner (website)

Hosted on Vercel at `https://<your-vercel-domain>/planner`
(GitHub Pages also works, see step 4).

Plans reels by week across four pillars (Informative, Humor, Office vlog,
Product), tracks key moments (sales, holidays, social media days), and shows
which content works. Data is saved in a Google Sheet through a small Google
Apps Script. Editing needs a team passcode.

Until step 3 is done the site runs in **demo mode** (changes are not saved).

## 1. Make the Google Sheet and backend (about 5 minutes)

1. Create a new Google Sheet, e.g. "Reels Planner data".
2. In the sheet: **Extensions > Apps Script**.
3. Delete what's in `Code.gs` and paste the whole of [`Code.gs`](Code.gs) from this folder.
4. On the line `const PASSCODE = 'CHANGE-ME';` put your own team passcode
   (at least 8 characters). Save (Ctrl/Cmd + S).
   Don't commit your real passcode to this repo; it only lives in Apps Script.
5. In the toolbar, choose the function **setup** and press **Run**.
   Approve the permission prompt (it asks to edit this one spreadsheet).
   The sheet now has three tabs, `pieces`, `events` and `settings`, filled with the
   starter reels and 74 key moments.

## 2. Publish the backend

1. **Deploy > New deployment** > gear icon > **Web app**.
2. Execute as: **Me**. Who has access: **Anyone**.
   (The passcode is what protects the data; "Anyone" just lets the website reach it.)
3. **Deploy**, then copy the **Web app URL** (ends in `/exec`).

If you later change `Code.gs`, use **Deploy > Manage deployments > Edit >
Version: New version** so the URL stays the same.

## 3. Connect the website

Edit [`config.js`](config.js) and paste the URL:

```js
window.PLANNER_CONFIG = {
  apiUrl: 'https://script.google.com/macros/s/XXXX/exec',
};
```

Commit. The site picks it up in a minute or two.

## 4. Host it

**Vercel (current):** import the repo, keep the defaults (`vercel.json` at the repo
root serves the `docs` folder with no build step). Production branch: `main`.
Every push to `main` redeploys.

**GitHub Pages (alternative):**

Repo **Settings > Pages > Build and deployment**: Source **Deploy from a branch**,
branch `claude/dreamy-maxwell-izo9zr` (or `main` after merging), folder **/docs** > Save.

The same setting also publishes the older performance tracker at
`https://purfermeproject.github.io/social_media_content/`.

## Using it

- Open the site, enter the passcode once per device (the **Lock** button forgets it).
- Everyone sees the same data. The page refreshes every minute, or press **Refresh**.
- You can also read or fix data directly in the sheet; the `json` column is what
  the site uses, so edit through the site where possible.

## Files

- `index.html` – the site
- `config.js` – the Apps Script URL
- `Code.gs` – the Google Apps Script backend (copy into the sheet)
- `seed.json` – starter data, used for demo mode
