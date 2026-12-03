# Results sheet (Google Sheets)

The experiment sends each participant's results to a private Google Sheet. `Code.gs` is the small
script that lives inside that sheet and receives the data. It also gives each new participant the
next part order (A first / B first, alternating) so the two orders stay balanced.

## What ends up in the sheet

- Tab **data**: one row per trial (32 rows per participant), same columns as described in
  [docs/data-dictionary.md](../docs/data-dictionary.md).
- Tab **test**: sessions run with `?test=1`. They never mix with the real data.
- Both tabs are created automatically when the first result arrives.
- A participant is stored only once, even if their browser sends the results twice.
- Results that do not look like they come from the experiment (wrong code format, wrong shape) are refused.

The sheet itself is private to its owner. The web app address only lets the experiment *add* rows;
it does not let anyone read the sheet.

## Set-up (once)

1. Go to [sheets.google.com](https://sheets.google.com), create a **Blank** spreadsheet and name it
   `Stream-bounce results`.
2. In the sheet: **Extensions > Apps Script**. Delete everything in the editor, paste the whole of
   `Code.gs`, name the project `Stream-bounce receiver` and save (Ctrl+S).
3. **Deploy > New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Description: `v1`
   - Execute as: **Me**
   - Who has access: **Anyone**
   
   Click **Deploy**.
4. Google asks for permission: **Authorize access**, choose your account. If it says
   "Google hasn't verified this app", click **Advanced > Go to Stream-bounce receiver (unsafe)** and
   **Allow**. (This appears for every personal script; the script only touches this sheet.)
5. Copy the **Web app URL** (it ends in `/exec`).
6. Check it: open the URL in the browser. It should show
   `{"ok":true,"message":"Stream-bounce results receiver is running."}`.
7. Put the URL in `CONFIG.sheet_url` in `index.html`, commit and push.
8. Test: open the experiment with `?test=1`, finish it, and check that rows appear in the **test** tab.

## Changing the script later

Edit `Code.gs` here first, paste it into Apps Script again, then **Deploy > Manage deployments >
(pencil) > Version: New version > Deploy**. This keeps the same URL, so the experiment does not
need to change.

## Getting the data for the analysis

**File > Download > Comma-separated values (.csv)** while the **data** tab is open, save the file in
`data/raw/`, and run `python analysis/analyse.py`. For Excel: **File > Download > Microsoft Excel (.xlsx)**.

The balanced order counter is stored in the script's properties. To restart it (for example after
the pilot), open Apps Script > **Project Settings > Script properties** and delete `next_condition`.
