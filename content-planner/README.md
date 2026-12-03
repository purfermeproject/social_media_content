# Reels Planner

Live page: https://claude.ai/artifact/SQKbkrPbDH4YiKvUR7GQHi

A shared planner for Instagram reels across four pillars: Informative, Humor,
Office vlog and Product.

- **Runway**: this week plus the next 3, one row per pillar. Each slot is
  coloured by how ready the reel is. Dashed red slots are empty.
- **Weeks ready**: reels that are Edited or Scheduled ÷ reels per week. The goal is 3.
- **Key moments**: sales days, holidays and social media days with a "start planning by"
  date. Moments with no reel linked inside that window are flagged red at the top.
- **Weekly mix**: how many reels per pillar per week (sets the slots).
- **Pipeline**: Idea → Scripted → Shot → Edited → Scheduled → Posted.
- **What's working**: median results per pillar from posted reels
  (views, watch %, skip rate, shares/saves/follows per 1k views, non-follower %).
- **The numbers to watch**: which metrics matter most, with rough targets.

`index.html` runs inside a claude.ai artifact, which stores the data
(`pieces` and `events` collections, `plan/settings` doc). It is not a standalone web page.
