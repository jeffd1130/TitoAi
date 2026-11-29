# EP6 edit notes (for Claude Code's video edit)

**Rule:** Jeff's recorded words are not rewritten or re-recorded. This is a trim/cut list on `raw/voice-jeff-clean.wav` plus overlay re-anchoring. All source times are from `raw/voice-jeff-words.json`.

## Cuts (source timeline)
| # | Cut | Why | Note |
|---|---|---|---|
| 1 | **0.00–1.34 s** (lead silence) | Voice should start at 0:00. | First word "cover" starts 1.34 s (low-confidence start, so listen: keep ~0.05 s of lead and check the first word isn't clipped). |
| 2 | **34.12–37.52 s** ("Sabi ng isang report, kaya ng AI ilang BPO tasks") | Unsourced claim; the last word is also unclear. | Cut the whole sentence. Not in any caption or overlay. |
| 3 | **Dead air 31.86–38.52 s → about 0.7 s** | After cut 2 the whole 31.86–38.52 s span is silence (31.86–34.12 plus 37.52–38.52, plus the cut). | Remove 31.86–38.52 and leave ~0.7 s of room tone (net removal 5.96 s). Joins "…bago may send." to "Kaya mo rin gamitin ang AI para umangat." Short crossfades. |

The video then **ends on "Gusto mo ng PROMPT? Comment PROMPT."**

## Edited timeline (after cuts 1–3)
| Segment | Source | Edited |
|---|---|---|
| A | 1.34–31.86 | 0.00–30.52 |
| gap | (room tone) | 30.52–31.22 |
| B | 38.52–45.24 | 31.22–37.94 (total length 37.9 s) |

Mapping: source 1.34–31.86 → minus 1.34; source 38.52–45.24 → minus 7.30.

## Overlays, re-anchored to the edited timeline
| Edited time | Text | Source it came from |
|---|---|---|
| 0:00–0:02 | **150-WORD COVER LETTER, TAPOS NA** (if the letter is ~150 words) else **COVER LETTER, TAPOS NA** | frame 0 |
| 0:02–0:05 | Job post + experience mo = tugmang letter | was 0:02–0:06 |
| **0:10.7–0:20.7** | The exact prompt as typed in the recording **[PLACEHOLDER — paste exact prompt]** | was 0:12–0:22 (the typing moment, 12.0–21.9 s source) |
| 0:05.7–0:09.4 | Kopyahin ang job post → i-paste kay Gemini (optional) | was 6.9–10.7 s |
| 0:25.3–0:30.5 | Ayusin ang pangalan at detalye bago i-send (optional) | was 27.6–31.9 s |
| **0:35.5–0:37.9** | **Comment PROMPT** (only ask on screen) | starts on "Gusto mo ng PROMPT?" (source 42.82 → edited 35.52), holds to the last frame |

The closing overlay is only ~2.4 s long. That is fine for two words, but keep it large and clear of the TikTok UI.

## Recording checks
- **Blur** any name, phone number, email or address visible in the recorded letter (use a solid blur box, tracked if the screen moves). Check the end-of-run frame used at 0:00.
- **"Libre" at 5.14 s (edited ~3.80 s):** stays **only if the Gemini recording is a free account**. If it's paid, cut 5.14–5.42 s from the audio (the word) or ask Jeff to re-record that phrase; do not leave it in.
- **"tapos sa isang minuto"** (voice 4.2–4.9 s): [confirm vs recording + Jeff's opening word]. The first word is unclear ("saan minuto"). Check that the recording shows the letter done in about a minute. If it can't be confirmed, tell Jeff before posting; do not repeat the claim in overlays/captions.
- **150 words:** count Gemini's letter in the recording. About 150 → keep the "150-WORD" headline. Otherwise use "COVER LETTER, TAPOS NA".
- Show the **whole screen-recording window** (no crop, no zoom), and pick frames that aren't mid-scroll.
- Normalize to -14 LUFS. No AI voice (Jeff's own), so no AI-generated label.

## Flag for Jeff
After cut 2, "Kaya mo rin gamitin ang AI para umangat" (source 38.52–41.6) starts with "rin", which refers to the cut report. It still plays as "you can use it too", so I kept it. If it sounds odd to you, also cut it and go straight to "Gusto mo ng PROMPT?" (then all later anchors shift earlier by about 4.3 s).
