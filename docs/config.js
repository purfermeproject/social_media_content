// Content Performance Tracker settings.
// Fill these in once your Google Sheet is set up (see README.md).
window.TRACKER_CONFIG = {
  // File > Share > Publish to web > pick the posts tab > "Comma-separated values (.csv)" > Publish, then paste the link here.
  sheetCsvUrl: '',
  // The normal link to the sheet (from the browser address bar), used by the "Add a post" button.
  sheetEditUrl: '',
  // The number after "gid=" in the sheet's address, so "Open" links jump to the right tab. 0 for the first tab.
  sheetGid: 0,
  // How dates like 05/11/2026 are read if the date column isn't set to YYYY-MM-DD: 'DMY' (5 Nov) or 'MDY' (May 11).
  dateOrder: 'DMY',
};
