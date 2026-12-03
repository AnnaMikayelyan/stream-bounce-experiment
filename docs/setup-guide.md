# Set-up guide

This guide takes you from nothing to a working online experiment that saves every participant's results. No programming is needed. Plan about one hour.

You will set up two free services:

| Service | What it does here |
| --- | --- |
| **GitHub** | Stores all project files and publishes the experiment as a web page (GitHub Pages) |
| **Google Sheets** (with a small Apps Script) | Receives the results from the participant's browser and stores them in a private sheet for the research team; also balances the order of the two parts |

> Do not share the experiment link with real participants until the AUA IRB has approved the study. Until then, test with `?test=1` (Step 5).

---

## Step 1. Create the GitHub repository

A *repository* ("repo") is a project folder on GitHub that keeps every version of every file.

1. Sign in at https://github.com.
2. Click **+** (top right) → **New repository**.
3. Fill in:
   - **Repository name:** `stream-bounce-experiment`
   - **Description:** `Online stream-bounce experiment (AUA)`
   - **Public** (free GitHub Pages needs a public repository; the results are never stored here, only in the private Google Sheet)
   - Leave "Add a README" **unticked**: the files you upload include one.
4. Click **Create repository**.

## Step 2. Upload the project files

1. Unzip `stream-bounce-experiment.zip` on your computer.
2. On the new repository's page, click the link **uploading an existing file**.
3. Open the unzipped `stream-bounce-experiment` folder, select **everything inside it** (the files and the folders `analysis`, `data`, `demo`, `docs`, `results`), and drag it into the browser window.
   - The file `.gitignore` is hidden on most computers. Show hidden files to include it (Mac: in Finder press Cmd + Shift + . ; Windows: File Explorer → View → Show → Hidden items).
4. At the bottom, under **Commit changes**, write a message such as `Add experiment, demo, analysis and documentation`, and click **Commit changes**.

A *commit* is a saved version with a short note about what changed. Every later change is a new commit, so you can always go back.

## Step 3. Publish the experiment with GitHub Pages

1. In the repository, click **Settings** → **Pages** (left menu).
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. Under **Branch**, choose `main` and `/ (root)`, then click **Save**.
4. Wait 1–2 minutes and refresh the page. A message shows your site address, for example `https://your-username.github.io/stream-bounce-experiment/`.
5. Open it: the experiment's first page should appear. The demo is at the same address plus `demo/`.

## Step 4. Create the results Google Sheet

The results go to a private Google Sheet. A small script inside the sheet (`google-sheet/Code.gs`) receives each participant's results and gives each new participant the next part order (A first / B first, alternating), so the two orders stay balanced.

Follow the steps in [google-sheet/README.md](../google-sheet/README.md), section **Set-up (once)**. In short:

1. Create a blank Google Sheet named `Stream-bounce results`.
2. **Extensions** → **Apps Script**, paste the whole of `Code.gs`, save.
3. **Deploy** → **New deployment** → **Web app**, Execute as **Me**, Who has access **Anyone**, and authorize it.
4. Copy the **Web app URL** (it ends in `/exec`). Opening it in the browser should show `{"ok":true,"message":"Stream-bounce results receiver is running."}`.
5. Share the sheet (the **Share** button) with your teammates and the professor so that everyone can see the data. Keep **General access** set to **Restricted**.

The web app address only lets the experiment *add* rows; it does not let anyone read the sheet.

## Step 5. Connect the experiment to the sheet

1. In GitHub, open `index.html` and click the pencil icon (**Edit this file**).
2. Search (Ctrl + F or Cmd + F) for `sheet_url`.
3. Paste the Web app URL between the quotes: `sheet_url: 'https://script.google.com/macros/s/…/exec',`
4. Click **Commit changes**, with the message `Save results to a private Google Sheet`.
5. After about 1 minute, test it: open your site address with `?test=1` at the end, for example
   `https://your-username.github.io/stream-bounce-experiment/?test=1`, and complete the experiment.
6. At the end you should see "Your results have been saved." In the sheet, a **test** tab should now contain 32 rows with your code.
7. Do a few test runs on different computers (Windows, Mac; Chrome, Firefox, Edge). Test runs always go to the **test** tab, never to **data**, and the analysis skips them.

## Step 6. Before real participants

- [ ] IRB approval received.
- [ ] Settings in `CONFIG` final and agreed with the professor (they must not change during data collection).
- [ ] Test runs saved correctly in the sheet's **test** tab.
- [ ] Order counter restarted if you want the first real participant to start with A (see "Getting the data for the analysis" in [google-sheet/README.md](../google-sheet/README.md)).
- [ ] Share only the plain link, without `?test=1`.

## Step 7. Getting the data

1. Open the results Google Sheet and click the **data** tab.
2. **File** → **Download** → **Comma-separated values (.csv)**. This gives one file with all participants.
3. Save it in `data/raw/` in your local copy of the repository (replace any older download, so no one is counted twice). If a participant emailed their own results file because saving failed, put it in `data/raw/` too.
4. Run the analysis (see the README). The data files are never uploaded to GitHub: `.gitignore` excludes them.

## Making changes later

- To edit a file: open it on GitHub → pencil icon → change → **Commit changes**. The site updates within a minute or two.
- To see the history: click **History** (clock icon) on any file. Every earlier version can be viewed and restored.
- To give teammates access: **Settings** → **Collaborators** → **Add people**.
- For larger changes, consider GitHub Desktop (https://desktop.github.com), which syncs a folder on your computer with the repository.

## Things to decide with the professor

- **Licence:** without a licence file, the code is visible but others may not reuse it. Many research projects use the MIT licence for code.
- **Where the data is shared afterwards:** the results sheet stays private during collection. If the IRB plan says the anonymized data will be shared publicly (for example on OSF), download the **data** tab as CSV after collection and publish that file.
