# EP5 edit notes (for Claude Code's video edit)

**Rule:** Jeff's recorded words are not rewritten or re-recorded. This is a trim/cut list on `raw/voice-jeff-clean.wav` plus overlay re-anchoring. All source times are from `raw/voice-jeff-words.json`.

## Cuts (source timeline)
| # | Cut | Why | Note |
|---|---|---|---|
| 1 | **0.00–1.66 s** (lead silence) | Voice should start at 0:00. | First word "Bago" starts 1.66 s. Keep ~0.05 s of lead so the first consonant isn't clipped. |
| 2 | **24.18–25.94 s** ("ipakita at") | Repeated "ipakita at ipakita sa table". | Leaves "...na may limit, ipakita sa table." Cut is exactly between "limit" (ends 24.18) and the second "ipakita" (starts 25.94). Use a 20–30 ms crossfade. |
| 3 | **41.10–44.80 s** ("Bonus, itanong mo kung saan makakatipid na sa sargalo") | Unclear last word (0.78 confidence), so we don't post words nobody confirmed. | Asked range was 41.2–44.7; "Bonus" starts 41.16 and "sargalo" ends 44.74, so the cut is nudged ~0.1 s each side to land in silence and leave no word stub. **Skip this cut only if Jeff confirms the words** (then also add the bonus line to the captions). |

The video then **ends on "Gusto mo ng PROMPT? Magcomment ka ng PROMPT."**

## Edited timeline (after cuts 1–3)
| Segment | Source | Edited |
|---|---|---|
| A | 1.66–24.18 | 0.00–22.52 |
| B | 25.94–41.10 | 22.52–37.68 |
| C | 44.80–51.22 | 37.68–44.10 (total length 44.1 s) |

Mapping: source 1.66–24.18 → minus 1.66; source 25.94–41.10 → minus 3.42; source 44.80–51.22 → minus 7.12.

## Overlays, re-anchored to the edited timeline
| Edited time | Text | Source it came from |
|---|---|---|
| 0:00–0:02 | **SAMPLE: ₱18,000 NA 13TH MONTH, MAY PLANO NA** | frame 0 |
| 0:02–0:05 | Utang muna → Ipon → Pang-Pasko | was 0:02–0:06; "panorin mo muna to" now ends 4.50 s |
| 0:00–44.10 | Sample numbers lang (fictional), corner tag | whole video, never hidden |
| 0:08–0:10 | ₱18,000 ang 13th month (optional) | was 9.7–11.6 |
| 0:11–0:13 | ₱5,000 utang sa credit card (optional) | was 12.8–14.9 |
| 0:25.6–0:28.4 | Ayan, may plano na. May total pa. (optional) | was 29.0–31.8 |
| 0:29–0:35 | Ikaw ang mag-check. Calculator ang final. (optional) | was 32.5–38.7 |
| **0:40.6–0:44.1** | **Comment PROMPT** (only ask on screen) | starts on "Gusto mo ng PROMPT?" (source 47.76 → edited 40.64), holds to the last frame |

## Dead air to watch (Jeff's/Claude Code's call, not required)
After the cuts there are still ~2.5 s of silence after "Calculator pa rin ang final" (edited ~35.2–37.7) and ~3.0 s before "Gusto mo ng PROMPT?" (edited ~37.7–40.6). Fill it with the finished Claude table on screen. If it still drags, shorten the combined ~5.4 s to ~1.5 s and shift the closing overlay earlier by the same amount (it must still start on "Gusto mo ng PROMPT?").

## Overlay rules
- Corner tag stays readable the whole video (≥34 px at 1080 wide, dark pill, ~300 px above the bottom, clear of the right-hand buttons) and is never covered by the closing text.
- One ask max on screen. Closing = "Comment PROMPT" only; no save line.
- Do **not** burn the series title into the video, and no free-tier wording anywhere. Only if the Claude recording is confirmed a free account may that change, and then only by Jeff's OK. If paid, say "kasama si Claude".
- Frame 0 uses the **real finished table** from the recording, never a mock-up; table figures must match ₱18,000 / ₱5,000 [confirm vs recording].
- Re-check lip/word clipping at each cut, then normalize to -14 LUFS.
- No AI voice (Jeff's own), so no AI-generated label.
