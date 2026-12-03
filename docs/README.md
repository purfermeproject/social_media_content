# Content Performance Tracker (website)

A standalone website that reads your posts from a Google Sheet and draws the
charts. Hosted free with GitHub Pages.

Site address once Pages is on: https://purfermeproject.github.io/social_media_content/

## 1. Make the Google Sheet

1. Create a new Google Sheet, e.g. "Content tracker".
2. File > Import > Upload `sheet_template.csv` (in this folder) > "Replace current sheet".
   This gives you the header row. Keep the headers exactly as they are.
3. Select the `date` column > Format > Number > Custom date and time > `yyyy-mm-dd`
   (other formats like 25/11/2026 also work; see `dateOrder` in `config.js`).
4. One row per post:

| Column | What to put |
|---|---|
| date | Day it was posted |
| time | Time posted, e.g. 18:00 |
| format | Reel, Static or Carousel |
| type | Humor, Office vlog or Educational |
| topic | Short name for the post |
| hook_line | The actual opening line / first 3 seconds |
| hook | Hook style: Question, Bold claim, Relatable POV, Trend audio, Behind the scenes, List / numbers, Story, Other |
| audio | Trending, Original or Voiceover |
| script_link | Link to the script |
| duration_s | Reel length in seconds (reels only) |
| views, likes, comments, shares, saves, follows | Numbers from Instagram insights |
| retention_s | Average watch time in seconds (reels only) |
| notes | What you learned |

Tip: log each post about 7 days after it goes up so posts compare fairly.

## 2. Publish the sheet so the site can read it

File > Share > **Publish to web** > choose the tab with your posts >
**Comma-separated values (.csv)** > Publish. Copy the link.

Note: anyone with that link can see the sheet's data, and the website is public.
Don't put private information in the sheet.

## 3. Connect it

Edit `config.js` in this folder:

- `sheetCsvUrl`: the "Publish to web" CSV link
- `sheetEditUrl`: the normal sheet link from your browser's address bar
  (used by the "Add a post" button; only people you share the sheet with can edit)

Commit the change. The site picks it up within a minute or two.
Google refreshes published data every few minutes, so new rows can take up to
about 5 minutes to appear. Press Refresh on the site to re-read.

## 4. Turn on GitHub Pages (one time)

Repo > Settings > Pages > Build and deployment > Source: **Deploy from a branch** >
Branch: `claude/zen-keller-8fkh4v` (or `main` after merging), folder **/docs** > Save.

## Files

- `index.html` – the site
- `config.js` – your sheet links
- `sample_posts.csv` – made-up demo posts shown until the sheet has posts
- `sheet_template.csv` – header row for the Google Sheet

## Reels Planner

A weekly reels planner with key moments lives in [`planner/`](planner/).
See [`planner/README.md`](planner/README.md) to set it up.
