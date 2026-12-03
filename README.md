# Stream-bounce experiment

An online experiment on how sound changes the way people see moving objects. Eight identical balls fall along crossing paths, and the participant follows one marked ball and reports where it landed. At some crossings a short sound plays. In one part of the experiment a sound means the balls bounced off each other; in the other part it means they passed through each other. Comparing accuracy in the two parts shows how strongly sound shapes what people think they saw.

Research project at the American University of Armenia (AUA), Akian College of Science and Engineering.
Principal Investigator: Tadamasa Sawada.

> **Status: in development.** Real participants may take part only after the study is approved by the AUA Institutional Review Board (IRB). Until then, use the test link only.

## Links

| What | Link |
| --- | --- |
| Experiment (for participants) | `https://annamikayelyan.github.io/stream-bounce-experiment/` |
| Test link (results marked as test) | `https://annamikayelyan.github.io/stream-bounce-experiment/?test=1` |
| Demo and design tool (for the team) | `https://annamikayelyan.github.io/stream-bounce-experiment/demo/` |
| Results (Google Sheet, private) | Shared by the sheet's owner with the research team (see [google-sheet/README.md](google-sheet/README.md)) |

## How it works

```
Participant's browser  ──►  GitHub Pages            ──►  Google Apps Script web app  ──►  Google Sheet (private)
(runs the experiment)       (hosts index.html)           (google-sheet/Code.gs)            (tab "data"; test runs in tab "test")
```

1. The participant opens the experiment link. GitHub Pages serves `index.html`; everything runs in their browser.
2. At the start, the results sheet assigns the order of the two parts, alternating A-first and B-first so the orders stay balanced.
3. At the end, the results are sent to the sheet's web app, which adds the participant's trial rows to the private Google Sheet.
4. If saving fails (for example, no internet), the participant can download the file and email it.

No names or personal identifiers are collected. Each participant gets a random code such as `261128-K7QM`.

## Repository contents

```
stream-bounce-experiment/
├── index.html              The experiment (consent, sound check, 2 parts, end questions, saving)
├── demo/index.html         Interactive demo of the stimulus, with all design controls
├── google-sheet/
│   ├── Code.gs             Script inside the results Google Sheet that receives the data
│   └── README.md           How to set up the results sheet
├── analysis/
│   ├── analyse.py          Combines the CSV files and compares condition A with condition B
│   └── requirements.txt    Python packages needed for the analysis
├── docs/
│   ├── setup-guide.md      Step-by-step set-up: GitHub Pages, results Google Sheet
│   ├── data-dictionary.md  What every column in the results files means
│   └── design.md           Design of the experiment and the decisions behind it
├── data/raw/               Put downloaded CSV files here (never uploaded to GitHub)
└── results/                Output of the analysis (never uploaded to GitHub)
```

## Experiment design in short

- 8 balls, 4 crossings for the target ball; the target is one of the two middle balls, chosen at random (balanced).
- Two parts per participant, in balanced order:
  - **A**: sound = the balls bounce off each other; no sound = they pass through.
  - **B**: sound = the balls pass through each other; no sound = they bounce off.
- Each part: 2 warm-up trials (not analysed) + 14 main trials, one for each sound pattern with 1, 2 or 3 sounds (4C1 + 4C2 + 4C3 = 14).
- The correct answer is shown after each trial. About 7 minutes in total.

Details: [docs/design.md](docs/design.md).

## Changing settings

All settings are in the `CONFIG` block near the top of the script in `index.html`: fall time, sizes, warm-up trials, feedback, part order and the results sheet address (`sheet_url`). Change settings only before data collection starts, so that every participant gets the same version.

## Testing on your own computer

Download `index.html` and open it in Chrome, Edge or Firefox. Because `sheet_url` is filled in, the results are sent to the sheet, so add `?test=1` to the address (they then go to the **test** tab). To get the results file as a download instead, empty `sheet_url` in your local copy.

## Demo mode for presentations

To show the experiment in a talk or class, add `?demo=1` to the address:
`https://annamikayelyan.github.io/stream-bounce-experiment/?demo=1`

- Short version: 2 trials per part and no warm-up trials, so 4 trials in total (about 2 minutes).
- Always saved as test data: the results go to the **test** tab of the sheet, with `is_test = 1` and `trial_set = demo`, so they never mix with the real data.
- Does not affect the A/B balance: a demo gets a random part order and does not move the sheet's A-first/B-first counter.

## Analysis

```
pip install -r analysis/requirements.txt
python analysis/analyse.py
```

First open the results Google Sheet, go to the **data** tab and choose **File > Download > Comma-separated values (.csv)**, and save the file in `data/raw/`. Test sessions are skipped automatically. Results tables are written to `results/`.

## Credits

- Bounce sound from Michael Bach, *Motion-Bounce Illusion* (https://michaelbach.de/ot/aud-bounce/), used with credit.

## Contact

Tadamasa Sawada, tmsawada@aua.am
