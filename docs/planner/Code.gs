/**
 * Reels Planner backend (Google Apps Script).
 * Paste this whole file into Extensions > Apps Script of your Google Sheet.
 * See docs/planner/README.md for the steps.
 */

// 1. Pick a passcode for your team (at least 8 characters) and put it here.
//    Everyone who opens the planner website types it once.
const PASSCODE = 'CHANGE-ME';

const TABS = {
  pieces: ['id', 'date', 'title', 'pillar', 'status', 'owner', 'updated', 'json'],
  events: ['id', 'date', 'name', 'kind', 'lead', 'json'],
  settings: ['id', 'json'],
};

/** Run this once from the editor (select "setup" and press Run). */
function setup() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(TABS).forEach(function (kind) {
    let sh = ss.getSheetByName(kind);
    if (!sh) sh = ss.insertSheet(kind);
    if (sh.getLastRow() === 0) {
      sh.appendRow(TABS[kind]);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, TABS[kind].length).setFontWeight('bold');
    }
    if (sh.getLastRow() === 1) {
      (SEED[kind] || []).forEach(function (item) { sh.appendRow(toRow(kind, item)); });
    }
  });
  Logger.log('Setup done. Now Deploy > New deployment > Web app.');
}

function doGet() {
  return out({ ok: true, message: 'Reels Planner API is running. Use the planner website to open it.' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'bad_request' }); }
  if (!PASSCODE || PASSCODE === 'CHANGE-ME' || PASSCODE.length < 8) return out({ ok: false, error: 'passcode_not_set' });
  if (req.pass !== PASSCODE) { Utilities.sleep(800); return out({ ok: false, error: 'wrong_passcode' }); }
  if (req.action === 'all') return out(Object.assign({ ok: true }, readAll()));
  if (!TABS[req.kind] || !req.item || !/^[A-Za-z0-9_-]{1,64}$/.test(String(req.item.id || ''))) return out({ ok: false, error: 'bad_request' });
  if (JSON.stringify(req.item).length > 40000) return out({ ok: false, error: 'too_large' });
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const sh = SpreadsheetApp.getActive().getSheetByName(req.kind);
    const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(function (r) { return String(r[0]); }) : [];
    const i = ids.indexOf(String(req.item.id));
    if (req.action === 'upsert') {
      const row = toRow(req.kind, req.item);
      if (i >= 0) sh.getRange(i + 2, 1, 1, row.length).setValues([row]);
      else sh.appendRow(row);
    } else if (req.action === 'delete') {
      if (i >= 0) sh.deleteRow(i + 2);
    } else {
      return out({ ok: false, error: 'bad_request' });
    }
  } finally {
    lock.releaseLock();
  }
  return out(Object.assign({ ok: true }, readAll()));
}

function toRow(kind, item) {
  const json = JSON.stringify(item);
  return TABS[kind].map(function (col) {
    if (col === 'json') return json;
    const v = item[col];
    return v === undefined || v === null ? '' : String(v);
  });
}

function readAll() {
  const ss = SpreadsheetApp.getActive();
  const res = {};
  Object.keys(TABS).forEach(function (kind) {
    const sh = ss.getSheetByName(kind);
    res[kind] = [];
    if (!sh || sh.getLastRow() < 2) return;
    const col = TABS[kind].indexOf('json') + 1;
    sh.getRange(2, col, sh.getLastRow() - 1, 1).getValues().forEach(function (r) {
      try { res[kind].push(JSON.parse(r[0])); } catch (err) {}
    });
  });
  return res;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Starter data, used only by setup() when a tab is empty.
const SEED = {
 "pieces": [
  {
   "created": 1,
   "date": "2026-12-08",
   "format": "Reel",
   "hook": "Stop believing this one.",
   "hookStyle": "Bold claim",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "info",
   "script": "",
   "status": "Idea",
   "title": "3 myths in our field, busted",
   "updated": 1,
   "id": "s01"
  },
  {
   "created": 1,
   "date": "2026-12-09",
   "format": "Reel",
   "hook": "POV: it's 9:01 and your camera is still off",
   "hookStyle": "Relatable POV",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "humor",
   "script": "",
   "status": "Idea",
   "title": "POV: Monday standup",
   "updated": 1,
   "id": "s02"
  },
  {
   "created": 1,
   "date": "2026-12-10",
   "format": "Reel",
   "hook": "You asked how this works. Here it is in 15 seconds.",
   "hookStyle": "Demo",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "product",
   "script": "",
   "status": "Idea",
   "title": "Product in 15 seconds: the feature people ask about most",
   "updated": 1,
   "id": "s03"
  },
  {
   "created": 1,
   "date": "2026-12-11",
   "format": "Reel",
   "hook": "Come spend a day with us",
   "hookStyle": "Behind the scenes",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "vlog",
   "script": "",
   "status": "Idea",
   "title": "A day in our office",
   "updated": 1,
   "id": "s04"
  },
  {
   "created": 1,
   "date": "2026-12-15",
   "format": "Reel",
   "hook": "Do this in 3 steps",
   "hookStyle": "List / numbers",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "info",
   "script": "",
   "status": "Idea",
   "title": "How-to in 30 seconds",
   "updated": 1,
   "id": "s05"
  },
  {
   "created": 1,
   "date": "2026-12-16",
   "format": "Reel",
   "hook": "\"Can you make it pop?\"",
   "hookStyle": "Relatable POV",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "humor",
   "script": "",
   "status": "Idea",
   "title": "What clients say vs what they mean",
   "updated": 1,
   "id": "s06"
  },
  {
   "created": 1,
   "date": "2026-12-17",
   "format": "Reel",
   "hook": "This used to take us an hour.",
   "hookStyle": "Story",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "product",
   "script": "",
   "status": "Idea",
   "title": "Before and after using the product",
   "updated": 1,
   "id": "s07"
  },
  {
   "created": 1,
   "date": "2026-12-18",
   "format": "Reel",
   "hook": "What's the weirdest thing on your desk?",
   "hookStyle": "Question",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "vlog",
   "script": "",
   "status": "Idea",
   "title": "Meet the team: one person, 3 questions",
   "updated": 1,
   "id": "s08"
  },
  {
   "created": 1,
   "date": "2026-12-22",
   "format": "Reel",
   "hook": "Do you actually know what this means?",
   "hookStyle": "Question",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "info",
   "script": "",
   "status": "Idea",
   "title": "Explain one term everyone gets wrong",
   "updated": 1,
   "id": "s09"
  },
  {
   "created": 1,
   "date": "2026-12-23",
   "format": "Reel",
   "hook": "Everyone on the last working day before the break",
   "hookStyle": "Trend audio",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "humor",
   "script": "",
   "status": "Idea",
   "title": "Office before the holidays (trend audio)",
   "updated": 1,
   "id": "s10"
  },
  {
   "created": 1,
   "date": "2026-12-24",
   "format": "Reel",
   "hook": "Everything we did this year in 30 seconds",
   "hookStyle": "Behind the scenes",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "vlog",
   "script": "",
   "status": "Idea",
   "title": "Behind the scenes: our year-end wrap",
   "updated": 1,
   "id": "s11"
  },
  {
   "created": 1,
   "date": "2026-12-26",
   "format": "Reel",
   "hook": "\"Can it do this?\" Let's find out.",
   "hookStyle": "Question",
   "m": {},
   "notes": "Starter idea. Edit or replace.",
   "owner": "",
   "pillar": "product",
   "script": "",
   "status": "Idea",
   "title": "Customer question answered with the product",
   "updated": 1,
   "id": "s12"
  }
 ],
 "events": [
  {
   "angle": "Missed this year. Product offer reel + countdown teasers the week before.",
   "date": "2026-11-27",
   "kind": "Sale",
   "lead": 4,
   "name": "Black Friday",
   "id": "bf26"
  },
  {
   "angle": "Last-chance offer reel.",
   "date": "2026-11-30",
   "kind": "Sale",
   "lead": 4,
   "name": "Cyber Monday",
   "id": "cm26"
  },
  {
   "angle": "Office holiday party vlog, secret Santa, gift guide using the product.",
   "date": "2026-12-25",
   "kind": "Holiday",
   "lead": 3,
   "name": "Christmas",
   "id": "xmas26"
  },
  {
   "angle": "Our year in 30 seconds: wins, bloopers, best moments.",
   "date": "2026-12-31",
   "kind": "Holiday",
   "lead": 3,
   "name": "New Year's Eve",
   "id": "nye26"
  },
  {
   "angle": "New-year resolutions, office edition (humor) or goals for 2027.",
   "date": "2027-01-01",
   "kind": "Holiday",
   "lead": 3,
   "name": "New Year",
   "id": "ny27"
  },
  {
   "angle": "Introverts vs extroverts at the office (humor).",
   "date": "2027-01-02",
   "kind": "Social trend",
   "lead": 2,
   "name": "World Introvert Day",
   "id": "introvert27"
  },
  {
   "angle": "Clearance offer reel; 'last chance' countdown stories.",
   "date": "2027-01-15",
   "kind": "Season",
   "lead": 3,
   "name": "Winter end-of-season sale",
   "id": "eoss-w27"
  },
  {
   "angle": "\"Most depressing day of the year\" office humor.",
   "date": "2027-01-18",
   "kind": "Social trend",
   "lead": 2,
   "name": "Blue Monday",
   "id": "bluemon27"
  },
  {
   "angle": "Team in tricolour; Republic Day sale if you run one.",
   "date": "2027-01-26",
   "kind": "Holiday",
   "lead": 3,
   "name": "Republic Day (IN)",
   "id": "repday27"
  },
  {
   "angle": "Only if you have a US audience and something real to say.",
   "date": "2027-02-01",
   "kind": "Awareness day",
   "lead": 3,
   "name": "Black History Month starts (US)",
   "id": "bhm27"
  },
  {
   "angle": "Only if relevant to your audience.",
   "date": "2027-02-06",
   "kind": "Holiday",
   "lead": 3,
   "name": "Lunar New Year",
   "id": "lny27"
  },
  {
   "angle": "Office pizza party, ranking toppings (humor/vlog).",
   "date": "2027-02-09",
   "kind": "Social trend",
   "lead": 2,
   "name": "National Pizza Day",
   "id": "pizza27"
  },
  {
   "angle": "Ad-reaction reel or 'our Super Bowl ad' parody. Check the date; US audience.",
   "date": "2027-02-14",
   "kind": "Pop culture",
   "lead": 3,
   "name": "Super Bowl",
   "id": "superbowl27"
  },
  {
   "angle": "\"Things we love\" at work, or a product gift angle.",
   "date": "2027-02-14",
   "kind": "Holiday",
   "lead": 3,
   "name": "Valentine's Day",
   "id": "val27"
  },
  {
   "angle": "Office vlog: shout-outs to the team.",
   "date": "2027-03-05",
   "kind": "Awareness day",
   "lead": 2,
   "name": "Employee Appreciation Day",
   "id": "emp27"
  },
  {
   "angle": "Feature the women on the team.",
   "date": "2027-03-08",
   "kind": "Awareness day",
   "lead": 3,
   "name": "International Women's Day",
   "id": "iwd27"
  },
  {
   "angle": "Festive greeting reel. Approximate date: check the moon sighting.",
   "date": "2027-03-10",
   "kind": "Holiday",
   "lead": 3,
   "name": "Eid al-Fitr",
   "id": "eidfitr27"
  },
  {
   "angle": "Fun number facts about the product or team.",
   "date": "2027-03-14",
   "kind": "Social trend",
   "lead": 2,
   "name": "Pi Day (3.14)",
   "id": "pi27"
  },
  {
   "angle": "What makes the team happy at work.",
   "date": "2027-03-20",
   "kind": "Awareness day",
   "lead": 2,
   "name": "International Day of Happiness",
   "id": "happy27"
  },
  {
   "angle": "Colour-play office vlog; festive offer. Check the date.",
   "date": "2027-03-22",
   "kind": "Holiday",
   "lead": 3,
   "name": "Holi",
   "id": "holi27"
  },
  {
   "angle": "Lights-off office moment.",
   "date": "2027-03-27",
   "kind": "Awareness day",
   "lead": 2,
   "name": "Earth Hour",
   "id": "earthhour27"
  },
  {
   "angle": "Hidden-feature 'egg hunt' in the product.",
   "date": "2027-03-28",
   "kind": "Holiday",
   "lead": 3,
   "name": "Easter",
   "id": "easter27"
  },
  {
   "angle": "Fake product launch reel. A high-share humor opportunity.",
   "date": "2027-04-01",
   "kind": "Social trend",
   "lead": 3,
   "name": "April Fools' Day",
   "id": "april27"
  },
  {
   "angle": "Healthy desk habits (informative).",
   "date": "2027-04-07",
   "kind": "Awareness day",
   "lead": 2,
   "name": "World Health Day",
   "id": "health27"
  },
  {
   "angle": "How the office cuts waste.",
   "date": "2027-04-22",
   "kind": "Awareness day",
   "lead": 3,
   "name": "Earth Day",
   "id": "earth27"
  },
  {
   "angle": "Books the team recommends (carousel or reel).",
   "date": "2027-04-23",
   "kind": "Awareness day",
   "lead": 2,
   "name": "World Book Day",
   "id": "book27"
  },
  {
   "angle": "Thank the people behind the brand.",
   "date": "2027-05-01",
   "kind": "Holiday",
   "lead": 2,
   "name": "Labour Day / May Day",
   "id": "labour27"
  },
  {
   "angle": "Office 'red carpet' with desk props (humor). Trend-jack the day after.",
   "date": "2027-05-03",
   "kind": "Pop culture",
   "lead": 2,
   "name": "Met Gala",
   "id": "metgala27"
  },
  {
   "angle": "Pun reel. Avoid official logos and music.",
   "date": "2027-05-04",
   "kind": "Social trend",
   "lead": 2,
   "name": "Star Wars Day (May the 4th)",
   "id": "starwars27"
  },
  {
   "angle": "Team members call their moms; gift angle.",
   "date": "2027-05-09",
   "kind": "Holiday",
   "lead": 3,
   "name": "Mother's Day (US/IN)",
   "id": "mom27"
  },
  {
   "angle": "Festive greeting. Approximate date: check.",
   "date": "2027-05-17",
   "kind": "Holiday",
   "lead": 3,
   "name": "Eid al-Adha",
   "id": "eidadha27"
  },
  {
   "angle": "Only with genuine action behind it; tokenism backfires.",
   "date": "2027-06-01",
   "kind": "Awareness day",
   "lead": 4,
   "name": "Pride Month starts",
   "id": "pride27"
  },
  {
   "angle": "Sustainability steps you actually take.",
   "date": "2027-06-05",
   "kind": "Awareness day",
   "lead": 3,
   "name": "World Environment Day",
   "id": "env27"
  },
  {
   "angle": "Summer offer campaign: teaser, launch, last-chance reels.",
   "date": "2027-06-15",
   "kind": "Season",
   "lead": 4,
   "name": "Summer sale season",
   "id": "summer27"
  },
  {
   "angle": "Dad jokes at the office (humor).",
   "date": "2027-06-20",
   "kind": "Holiday",
   "lead": 3,
   "name": "Father's Day (US/IN)",
   "id": "dad27"
  },
  {
   "angle": "Team selfie challenge; same day as Yoga Day.",
   "date": "2027-06-21",
   "kind": "Social trend",
   "lead": 2,
   "name": "National Selfie Day",
   "id": "selfie27"
  },
  {
   "angle": "Desk stretches in 30 seconds (informative).",
   "date": "2027-06-21",
   "kind": "Awareness day",
   "lead": 2,
   "name": "International Yoga Day",
   "id": "yoga27"
  },
  {
   "angle": "Behind the scenes of how we make our reels.",
   "date": "2027-06-30",
   "kind": "Social trend",
   "lead": 2,
   "name": "World Social Media Day",
   "id": "smd27"
  },
  {
   "angle": "Clearance offer reel.",
   "date": "2027-07-01",
   "kind": "Season",
   "lead": 3,
   "name": "Summer end-of-season sale",
   "id": "eoss-s27"
  },
  {
   "angle": "'Signs you're a workaholic' (humor).",
   "date": "2027-07-05",
   "kind": "Social trend",
   "lead": 2,
   "name": "Workaholics Day",
   "id": "workaholic27"
  },
  {
   "angle": "Only if you sell on marketplaces. Dates are announced in June.",
   "date": "2027-07-13",
   "kind": "Sale",
   "lead": 4,
   "name": "Amazon Prime Day (approx.)",
   "id": "primeday27"
  },
  {
   "angle": "The team as emojis (humor).",
   "date": "2027-07-17",
   "kind": "Social trend",
   "lead": 2,
   "name": "World Emoji Day",
   "id": "emoji27"
  },
  {
   "angle": "Work besties. Built to be shared.",
   "date": "2027-08-01",
   "kind": "Holiday",
   "lead": 2,
   "name": "Friendship Day (IN)",
   "id": "friend27"
  },
  {
   "angle": "Student offers; 'first day' parallels with the office's new-joiner day.",
   "date": "2027-08-02",
   "kind": "Season",
   "lead": 4,
   "name": "Back-to-school / college season",
   "id": "bts27"
  },
  {
   "angle": "Office superstitions / 'unlucky' bloopers (humor).",
   "date": "2027-08-13",
   "kind": "Social trend",
   "lead": 2,
   "name": "Friday the 13th",
   "id": "fri13-27"
  },
  {
   "angle": "Freedom sale or a team tribute.",
   "date": "2027-08-15",
   "kind": "Holiday",
   "lead": 3,
   "name": "Independence Day (IN)",
   "id": "indep27"
  },
  {
   "angle": "Sibling banter at the office; gifting angle. Check the date.",
   "date": "2027-08-17",
   "kind": "Holiday",
   "lead": 3,
   "name": "Raksha Bandhan",
   "id": "rakhi27"
  },
  {
   "angle": "How we shoot our product photos (behind the scenes).",
   "date": "2027-08-19",
   "kind": "Social trend",
   "lead": 2,
   "name": "World Photography Day",
   "id": "photo27"
  },
  {
   "angle": "Office celebration vlog. Check the date.",
   "date": "2027-09-04",
   "kind": "Holiday",
   "lead": 3,
   "name": "Ganesh Chaturthi",
   "id": "ganesh27"
  },
  {
   "angle": "The mentor who taught us most; or teach something (informative).",
   "date": "2027-09-05",
   "kind": "Awareness day",
   "lead": 2,
   "name": "Teachers' Day (IN)",
   "id": "teachers27"
  },
  {
   "angle": "Meet the people who build the product.",
   "date": "2027-09-15",
   "kind": "Awareness day",
   "lead": 2,
   "name": "Engineers' Day (IN)",
   "id": "engineers27"
  },
  {
   "angle": "9-day colour-of-the-day series. Check the date.",
   "date": "2027-09-30",
   "kind": "Holiday",
   "lead": 4,
   "name": "Navratri begins",
   "id": "navratri27"
  },
  {
   "angle": "Everyone's coffee order, ranked.",
   "date": "2027-10-01",
   "kind": "Social trend",
   "lead": 2,
   "name": "International Coffee Day",
   "id": "coffee27"
  },
  {
   "angle": "Biggest shopping window in India, through Diwali. Plan the whole run of offers.",
   "date": "2027-10-01",
   "kind": "Season",
   "lead": 6,
   "name": "Festive sale season (IN)",
   "id": "festive27"
  },
  {
   "angle": "A respectful note; skip humor.",
   "date": "2027-10-02",
   "kind": "Holiday",
   "lead": 2,
   "name": "Gandhi Jayanti",
   "id": "gandhi27"
  },
  {
   "angle": "Meet the support team; real customer questions answered.",
   "date": "2027-10-04",
   "kind": "Awareness day",
   "lead": 3,
   "name": "Customer Service Week",
   "id": "csweek27"
  },
  {
   "angle": "Our first post vs now (glow-up reel).",
   "date": "2027-10-06",
   "kind": "Social trend",
   "lead": 2,
   "name": "Instagram's birthday",
   "id": "igbday27"
  },
  {
   "angle": "'Burning' our worst work habits (humor). Check the date.",
   "date": "2027-10-09",
   "kind": "Holiday",
   "lead": 3,
   "name": "Dussehra",
   "id": "dussehra27"
  },
  {
   "angle": "How we avoid burnout (informative).",
   "date": "2027-10-10",
   "kind": "Awareness day",
   "lead": 3,
   "name": "World Mental Health Day",
   "id": "mh27"
  },
  {
   "angle": "Team roasts (kindly) the boss. Very shareable.",
   "date": "2027-10-16",
   "kind": "Social trend",
   "lead": 2,
   "name": "Boss's Day",
   "id": "boss27"
  },
  {
   "angle": "Office decorations vlog + festive offer. Check the date.",
   "date": "2027-10-29",
   "kind": "Holiday",
   "lead": 4,
   "name": "Diwali",
   "id": "diwali27"
  },
  {
   "angle": "Office costumes; 'scariest things clients say'.",
   "date": "2027-10-31",
   "kind": "Social trend",
   "lead": 3,
   "name": "Halloween",
   "id": "hallo27"
  },
  {
   "angle": "Moustache challenge across the team; men's health.",
   "date": "2027-11-01",
   "kind": "Awareness day",
   "lead": 3,
   "name": "Movember starts",
   "id": "movember27"
  },
  {
   "angle": "Early sale teaser.",
   "date": "2027-11-11",
   "kind": "Sale",
   "lead": 4,
   "name": "Singles' Day (11.11)",
   "id": "singles27"
  },
  {
   "angle": "Small acts of kindness in the office.",
   "date": "2027-11-13",
   "kind": "Awareness day",
   "lead": 2,
   "name": "World Kindness Day",
   "id": "kindness27"
  },
  {
   "angle": "Team baby photos: guess who (high comments).",
   "date": "2027-11-14",
   "kind": "Holiday",
   "lead": 2,
   "name": "Children's Day (IN)",
   "id": "children27"
  },
  {
   "angle": "What we're grateful for; customer thank-you.",
   "date": "2027-11-25",
   "kind": "Holiday",
   "lead": 3,
   "name": "Thanksgiving (US)",
   "id": "thanks27"
  },
  {
   "angle": "Biggest sale of the year. Start teasers 2 weeks before; offer reel on the day.",
   "date": "2027-11-26",
   "kind": "Sale",
   "lead": 6,
   "name": "Black Friday",
   "id": "bf27"
  },
  {
   "angle": "Founder story; support-small angle.",
   "date": "2027-11-27",
   "kind": "Sale",
   "lead": 4,
   "name": "Small Business Saturday",
   "id": "sbs27"
  },
  {
   "angle": "Last-chance offer reel.",
   "date": "2027-11-29",
   "kind": "Sale",
   "lead": 6,
   "name": "Cyber Monday",
   "id": "cm27"
  },
  {
   "angle": "A cause the team supports.",
   "date": "2027-11-30",
   "kind": "Awareness day",
   "lead": 3,
   "name": "Giving Tuesday",
   "id": "gt27"
  },
  {
   "angle": "Wrapped-style recap of the year, top reels, bloopers.",
   "date": "2027-12-01",
   "kind": "Season",
   "lead": 4,
   "name": "Year-in-review season",
   "id": "recap27"
  },
  {
   "angle": "Office party vlog, secret Santa, gift guide.",
   "date": "2027-12-25",
   "kind": "Holiday",
   "lead": 4,
   "name": "Christmas",
   "id": "xmas27"
  },
  {
   "angle": "Our year in 30 seconds.",
   "date": "2027-12-31",
   "kind": "Holiday",
   "lead": 3,
   "name": "New Year's Eve",
   "id": "nye27"
  }
 ],
 "settings": [
  {
   "id": "plan",
   "mix": {
    "info": 1,
    "humor": 1,
    "vlog": 1,
    "product": 1
   }
  }
 ]
};
