# Data dictionary

The results are stored in the private results Google Sheet: real sessions in the **data** tab, test sessions (`?test=1`) in the **test** tab. Downloading the **data** tab as CSV gives one file with all participants. Each row is one trial: 32 rows per participant (2 parts × (2 warm-up + 14 main trials)). Columns from `session_start` onwards are the same in every row of one participant.

If saving to the sheet fails, the participant can download their own CSV file, named after their anonymous code (for example `261128-K7QM.csv`; test sessions start with `TEST_`). It has the same columns.

## Trial columns

| Column | Meaning | Values |
| --- | --- | --- |
| `participant_code` | Anonymous code: date (YYMMDD) + 4 random characters | e.g. `261128-K7QM` |
| `condition_order` | Order of the two parts for this participant | `AB` or `BA` |
| `order_source` | How the order was chosen | `sheet` (balanced by the results sheet), `random_fallback` (sheet not reached), `random` (test session, no sheet connected, or random order set), `fixed` |
| `block` | Part number | `1` (first part) or `2` (second part) |
| `condition` | Rule in this part | `A` = sound means bounce; `B` = sound means pass through |
| `trial_set` | Trial set used | `14+2`, or `demo` for a short demo session (`?demo=1`, 2 trials per part, saved as test data) |
| `phase` | Warm-up or main trial | `warmup` (remove before analysis) or `main` |
| `trial` | Trial number within the part | 1–16 |
| `target_index` | Starting position of the target ball (0 = leftmost) | `3` (moves right) or `4` (moves left) |
| `margin_lx` | Left margin of the picture in this trial (layout units; the right margin is 20 minus this), rounded to 2 decimals | 5–15 |
| `margin_top` | Top margin of the picture in this trial (layout units; the bottom margin is 38 minus this), rounded to 2 decimals | 14–18 |
| `target_direction` | Direction the target starts moving | `right` or `left` |
| `sound_pattern` | Sound at each of the target's 4 crossings, in order (1 = sound) | e.g. `0110`; read as text to keep leading zeros |
| `n_sounds` | Number of sounds in the trial | 1, 2 or 3 |
| `correct_if_A` | Correct landing position under rule A | 1–8 |
| `correct_if_B` | Correct landing position under rule B | 1–8 |
| `correct_answer` | Correct landing position under this part's rule | 1–8 |
| `response` | Landing position the participant chose (numbered from the left) | 1–8 |
| `is_correct` | Whether the response was correct | 1 or 0 |
| `rt_ms` | Response time: from the balls landing to the click, in milliseconds | number |
| `frame_ms_median` | Median time between animation frames during the trial (about 16.7 ms on a 60 Hz screen) | number |
| `frames_slow` | Number of frames that took more than 1.5 × the median (lag) | number |
| `audio_latency_ms` | Sound output delay reported by the browser, already corrected for | number |
| `timestamp` | Time of the response | ISO date and time (UTC) |

## Session columns

| Column | Meaning |
| --- | --- |
| `session_start` | Time the participant pressed "Start the experiment" (UTC) |
| `consent_time` | Time consent was given (same as `session_start`) |
| `is_test` | 1 if the session was run with `?test=1`; exclude these |
| `tech_problems` | Answer to "Did you have any technical problems?" (`yes` / `no`) |
| `tech_details` | Description of the problem, if any |
| `followed_rule` | Answer to "Did you follow the rule given at the start of each part?" (`yes` / `partly` / `no`) |
| `strategy` | Free text: how they decided where the ball landed (optional) |
| `stage_w_px`, `stage_h_px` | Size of the display area on the participant's screen, in pixels |
| `dot_px` | Ball diameter on the participant's screen, in pixels |
| `dot_size`, `dot_gap` | Ball size and spacing settings (layout units; proportions only) |
| `fall_s` | Time the balls take to fall, in seconds |
| `volume` | Volume chosen in the sound check (0–1) |
| `screen_w`, `screen_h`, `device_pixel_ratio` | Screen size and pixel density |
| `user_agent` | Browser and operating system |

## Notes for the analysis

- Remove `phase = warmup` rows and test sessions (`is_test = 1`, the **test** tab of the sheet, or file names starting with `TEST_`). `analysis/analyse.py` does both.
- Check `tech_problems`, `followed_rule` and `frames_slow` before deciding on exclusions; decide the rules before looking at the results.
- Chance level is about 1/8 for a random click, but can be higher for a participant using a strategy, because some sound patterns share a landing position.
