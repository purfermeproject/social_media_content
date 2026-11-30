# Content Performance Tracker

Live dashboard: https://claude.ai/artifact/YDWVyz3CBbsThgPeathRjq

Tracks every post (Reel / Static / Carousel) across three content types
(Humor, Office vlog, Educational) and charts what works.

## Files

- `index.html` – the dashboard page. It runs inside a claude.ai Data (dashboard)
  artifact, which supplies `dash` (data, calcs, drawings) and `d3`; it is not a
  standalone web page.
- `sample_posts.csv` – 38 made-up demo posts, shown only until the first real
  post is logged.

## Data

Real posts are saved from the page's "Add a post" form into the artifact's
shared store at `data/team/posts`. Only editors of the artifact can save.

Fields per post: date, time, format, type, topic, hook (opening line),
hook style, audio, script link, length (s), views, likes, comments, shares,
saves, follows, average watch time (s), notes.

## Worked-out metrics

- Engagement rate = (likes + comments + shares + saves) / views
- Share rate = shares / views
- Save rate = saves / views
- Follows per 1,000 views = follows / views × 1000
- Retention = average watch time / reel length (reels only)
