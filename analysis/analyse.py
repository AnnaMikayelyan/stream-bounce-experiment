"""
Summarise the stream-bounce experiment.

Usage (from the repository folder):
    pip install -r analysis/requirements.txt
    python analysis/analyse.py

Put the results in data/raw/ first: open the results Google Sheet, go to the "data" tab and
choose File > Download > Comma-separated values (.csv). That one file holds every participant.
Files that participants downloaded and emailed (when saving failed) can go there too.
The script:
  1. reads every CSV in data/raw/ and skips test sessions (TEST_ files or is_test = 1),
  2. removes the warm-up trials,
  3. computes each participant's accuracy and median response time in condition A and B,
  4. compares A with B (paired t-test and Wilcoxon signed-rank test),
  5. writes the tables to results/.
"""

from pathlib import Path
import sys

import pandas as pd
from scipy import stats

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "results"

# Read sound patterns as text so that "0101" keeps its leading zero
TEXT_COLUMNS = {"sound_pattern": str, "participant_code": str, "condition_order": str}


def load_sessions(folder: Path) -> pd.DataFrame:
    files = sorted(p for p in folder.glob("*.csv") if not p.name.startswith("TEST_"))
    if not files:
        sys.exit(f"No CSV files found in {folder}. Download the sheet's data tab as CSV into data/raw/ first.")
    frames = []
    for f in files:
        df = pd.read_csv(f, dtype=TEXT_COLUMNS)
        df["source_file"] = f.name
        frames.append(df)
    data = pd.concat(frames, ignore_index=True)
    if "is_test" in data.columns:
        data = data[data["is_test"] != 1]
    return data


def main() -> None:
    OUT.mkdir(exist_ok=True)
    data = load_sessions(RAW)
    main_trials = data[data["phase"] == "main"].copy()

    n_people = main_trials["participant_code"].nunique()
    print(f"Participants: {n_people}  |  main trials: {len(main_trials)}")
    print("Part order:", main_trials.groupby("participant_code")["condition_order"].first().value_counts().to_dict())

    # Things to check before deciding whom to exclude (nothing is excluded automatically)
    session = data.groupby("participant_code").first()
    checks = pd.DataFrame({
        "tech_problems": session.get("tech_problems"),
        "tech_details": session.get("tech_details"),
        "followed_rule": session.get("followed_rule"),
        "slow_frames_total": data.groupby("participant_code")["frames_slow"].sum(),
        "main_trials": main_trials.groupby("participant_code").size(),
    })
    checks.to_csv(OUT / "session_checks.csv")
    flagged = checks[(checks["tech_problems"] == "yes") | (checks["followed_rule"] == "no")]
    if len(flagged):
        print("\nSessions to look at before the analysis (technical problems or rule not followed):")
        print(flagged.to_string())

    # Accuracy and median response time per participant and condition
    per_person = (
        main_trials.groupby(["participant_code", "condition"])
        .agg(accuracy=("is_correct", "mean"), median_rt_ms=("rt_ms", "median"), trials=("is_correct", "size"))
        .reset_index()
    )
    per_person.to_csv(OUT / "accuracy_by_participant.csv", index=False)

    wide = per_person.pivot(index="participant_code", columns="condition", values="accuracy").dropna()
    print("\nMean accuracy (chance is about 1/8 = 0.125):")
    print(per_person.groupby("condition")["accuracy"].agg(["mean", "std", "count"]).round(3).to_string())

    # Extra breakdowns: by number of sounds and by part (first or second)
    by_sounds = main_trials.groupby(["condition", "n_sounds"])["is_correct"].mean().unstack().round(3)
    by_part = main_trials.groupby(["condition", "block"])["is_correct"].mean().unstack().round(3)
    by_sounds.to_csv(OUT / "accuracy_by_number_of_sounds.csv")
    by_part.to_csv(OUT / "accuracy_by_part.csv")
    print("\nAccuracy by number of sounds:\n" + by_sounds.to_string())
    print("\nAccuracy by part (1 = first, 2 = second):\n" + by_part.to_string())

    # Main comparison: condition A against condition B, within participants
    if {"A", "B"} <= set(wide.columns) and len(wide) >= 3:
        diff = wide["A"] - wide["B"]
        t = stats.ttest_rel(wide["A"], wide["B"])
        print(f"\nA minus B: mean {diff.mean():.3f} (n = {len(wide)})")
        print(f"Paired t-test: t({len(wide) - 1}) = {t.statistic:.2f}, p = {t.pvalue:.4f}")
        if (diff != 0).any():
            w = stats.wilcoxon(wide["A"], wide["B"])
            print(f"Wilcoxon signed-rank test: W = {w.statistic:.1f}, p = {w.pvalue:.4f}")
    else:
        print("\nNot enough participants with both conditions yet for the A versus B test (need at least 3).")

    print(f"\nTables written to {OUT}")


if __name__ == "__main__":
    main()
