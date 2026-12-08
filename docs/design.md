# Design of the experiment

## Question

How much does a short sound at the moment two moving balls overlap change whether people see them bounce off or pass through each other? Earlier studies used a single crossing and asked what people saw (Sekuler, Sekuler & Lau, 1997). Here the target ball passes four crossings and the participant reports where it landed, which gives an objective accuracy score.

## Stimulus

- 8 identical black balls on a neutral grey background. The 4 on the left fall to the right, the 4 on the right fall to the left, so their paths form a lattice of crossings.
- An arrow marks the target: one of the two middle balls (index 3 moves right, index 4 moves left), chosen at random and balanced within each part.
- The target passes 4 crossings. At each crossing a short bounce sound may play, timed to the moment of overlap.
- Fall time: 4.2 s. The display scales to fill the participant's screen, keeping its proportions.
- The position of the display is varied at random from trial to trial (left margin 5–15 and top margin 14–18 layout units, with fixed totals), so that participants cannot use fixed screen locations to judge or remember where the target landed.
- Landing positions are numbered 1–8 from the left; the participant clicks one (or presses 1–8).

## Conditions (within participants)

| Part | Rule shown to the participant |
| --- | --- |
| A | Sound → the balls bounce off each other; no sound → they pass through |
| B | Sound → the balls pass through each other; no sound → they bounce off |

The displays are identical in both parts; only the rule, and therefore the correct answer, differs. Every participant does both parts. The order is balanced across participants by the results Google Sheet, which alternates A-first and B-first for each new participant (falls back to random if the sheet cannot be reached).

## Trials

- Sound patterns with 1, 2 or 3 sounds at the 4 crossings: 4C1 + 4C2 + 4C3 = 4 + 6 + 4 = **14 patterns**. The trivial cases (no sound, or sound at all 4 crossings) are left out.
- Each part: **2 warm-up trials** (random copies of two different main trials, not marked to the participant, removed from the analysis) + **the 14 patterns once each**, in random order.
- The correct answer is shown after each trial (1.4 s).
- 32 trials in total, about 7 minutes including the first page and sound check.

## Participants and consent

- University students aged 18–30 who read English well, have normal or corrected vision and normal hearing, use a laptop or desktop computer with headphones or speakers, and have not taken part before. Confirmed by ticking statements on the first page, which also holds the consent information. Touch-only devices are refused.
- No names or identifiers: an anonymous code (date + 4 random characters) is created for each participant and shown at the end, so they can ask for their data to be removed.
- Consent follows the AUA IRB requirements; the study runs only after IRB approval.

## Decisions taken

| Date | Decision |
| --- | --- |
| Nov 2026 | Keep reporting the landing position, even though some sound patterns share a landing position: the main interest is the difference between A and B. |
| Nov 2026 | 8 balls and 4 crossing rows (integrated from Group 3); correct answers for A and B in the demo. |
| 28 Nov 2026 | Both parts for every participant, in varying order; 14 + 2 trials per part; no participant ID or name; consent and eligibility as checkboxes on the first page; no gender question; age 18–30, university students. |
| 28 Nov 2026 | Fall time 4.2 s (a faster 2.1 s was tried and judged too fast); correct answer shown after each trial. |
| 28 Nov 2026 | Hosting on GitHub Pages; results saved to OSF through DataPipe. |
| 3 Dec 2026 | Results saved to a private Google Sheet through a Google Apps Script web app instead of DataPipe and OSF; the sheet also balances the order of the parts. |
| 8 Dec 2026 | Position of the picture randomized on every trial, including warm-up and demo trials (MARGIN_LX + MARGIN_RX = 20, TOP_MARGIN + BOTTOM_MARGIN = 38; left margin 5–15, top margin 14–18, range to be confirmed); `margin_lx` and `margin_top` saved with each trial. |

## Open points

- Confirm the range of the position randomization with the professor.
- Replace the recorded sound with the original file from Bach's demo.

## References

- Sekuler, R., Sekuler, A. B., & Lau, R. (1997). Sound alters visual motion perception. *Nature, 385*, 308.
- Grassi, M., & Casco, C. (2009). Audiovisual bounce-inducing effect: Attention alone does not explain why the discs are bouncing. *Journal of Experimental Psychology: Human Perception and Performance, 35*(1), 235–243.
