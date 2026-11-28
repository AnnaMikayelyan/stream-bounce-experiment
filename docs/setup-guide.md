# Set-up guide

This guide takes you from nothing to a working online experiment that saves every participant's results. No programming is needed. Plan about one hour.

You will set up three free services:

| Service | What it does here |
| --- | --- |
| **GitHub** | Stores all project files and publishes the experiment as a web page (GitHub Pages) |
| **OSF** (Open Science Framework) | Stores the results files, privately, for the research team |
| **DataPipe** | Receives the results from the participant's browser and saves them in OSF; also balances the order of the two parts |

> Do not share the experiment link with real participants until the AUA IRB has approved the study. Until then, test with `?test=1` (Step 6).

---

## Step 1. Create the GitHub repository

A *repository* ("repo") is a project folder on GitHub that keeps every version of every file.

1. Sign in at https://github.com.
2. Click **+** (top right) → **New repository**.
3. Fill in:
   - **Repository name:** `stream-bounce-experiment`
   - **Description:** `Online stream-bounce experiment (AUA)`
   - **Public** (free GitHub Pages needs a public repository; the results are never stored here, only on OSF)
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

## Step 4. Create the OSF project

1. Create a free account at https://osf.io (or sign in).
2. Click **Create new project**. Title: `Stream-bounce experiment`. Keep it **Private**.
3. In the project, open **Components** → **Add component**, name it `Data`, and create it. The results files will go into this component.
4. Add your teammates and the professor under **Contributors** so that everyone can see the data.

## Step 5. Set up DataPipe

1. Go to https://pipe.jspsych.org and sign up or sign in.
2. Connect your OSF account when asked. DataPipe needs an OSF *token* to save files: in OSF go to **Settings** → **Personal access tokens** → **Create token**, tick the `osf.full_write` scope, copy the token, and paste it into DataPipe.
3. In DataPipe, create a **new experiment**:
   - Title: `Stream-bounce experiment`
   - OSF project: choose your project and the `Data` component.
4. On the experiment's page, set the switches (the exact names may differ slightly):
   - **Data collection: enabled**
   - **Condition assignment: enabled**, with **2 conditions**. (0 = part A first, 1 = part B first.)
   - **Data validation: enabled**, file type **CSV**. This makes DataPipe reject anything that is not a proper results file.
5. Copy the **Experiment ID** shown on the page (a code of letters and numbers).

## Step 6. Connect the experiment to DataPipe

1. In GitHub, open `index.html` and click the pencil icon (**Edit this file**).
2. Search (Ctrl + F or Cmd + F) for `datapipe_experiment_id`.
3. Paste your Experiment ID between the quotes: `datapipe_experiment_id: 'abc123XYZ',`
4. Click **Commit changes**, with the message `Connect to DataPipe`.
5. After about 1 minute, test it: open your site address with `?test=1` at the end, for example
   `https://your-username.github.io/stream-bounce-experiment/?test=1`, and complete the experiment.
6. At the end you should see "Your results have been saved." In OSF, the `Data` component should now contain a file named `TEST_…csv`.
7. Do a few test runs on different computers (Windows, Mac; Chrome, Firefox, Edge). Delete the `TEST_` files from OSF afterwards, or leave them: the analysis skips them.

## Step 7. Before real participants

- [ ] IRB approval received.
- [ ] Settings in `CONFIG` final and agreed with the professor (they must not change during data collection).
- [ ] Test runs saved correctly on OSF.
- [ ] Share only the plain link, without `?test=1`.

## Step 8. Getting the data

1. In OSF, open the `Data` component → **Files** → select all → **Download** (as a zip file).
2. Unzip the CSV files into `data/raw/` in your local copy of the repository.
3. Run the analysis (see the README). The data files are never uploaded to GitHub: `.gitignore` excludes them.

## Making changes later

- To edit a file: open it on GitHub → pencil icon → change → **Commit changes**. The site updates within a minute or two.
- To see the history: click **History** (clock icon) on any file. Every earlier version can be viewed and restored.
- To give teammates access: **Settings** → **Collaborators** → **Add people**.
- For larger changes, consider GitHub Desktop (https://desktop.github.com), which syncs a folder on your computer with the repository.

## Things to decide with the professor

- **Licence:** without a licence file, the code is visible but others may not reuse it. Many research projects use the MIT licence for code.
- **When the OSF data becomes public:** the IRB plan says the anonymized data will be shared on OSF. Keep the `Data` component private during collection and make it public afterwards.
