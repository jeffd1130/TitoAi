# EP5 Wed Dec 2: "13th Month? Huwag Muna Gastusin" (Claude): on-screen text

**Scope:** overlays only. Jeff's voice (`raw/voice-jeff-clean.wav`) is unchanged. Timings below are on the **original voice timeline** (m:ss, from `raw/voice-jeff-words.json`). After the cuts in `edit-notes.md`, use the re-anchored times there.
**Revision (Dec 1):** added the scam safety card at 0:44–0:47 (trend scan: scams using AI deepfakes and voice clones target 13th-month pay).
**Revision (Lola Suri QA, Nov 29):** frame-0 headline now says SAMPLE; closing is one ask only; timestamps use the 0:02–0:06 format; no free-tier wording and no series title on screen.
**Note:** there is no `brief.md` in this slot. This was built from the voice transcript, the series files and the W48 report.

## Overlays

| Time | On-screen text | Purpose |
|---|---|---|
| **0:00–0:02 (frame 0)** | **SAMPLE: ₱18,000 NA 13TH MONTH, MAY PLANO NA** (8 words) | Result first, and it can't read as Jeff's real money. Behind it: the finished budget table (utang / ipon / pang-Pasko) filling the frame. |
| **0:02–0:06** | Utang muna → Ipon → Pang-Pasko | Supporting line: what the table does. Pairs with "Bago mo gastusin... panorin mo muna to" (1.7–6.2 s). |
| **0:00–end (small tag, bottom corner)** | Sample numbers lang (fictional) | Label for the practice numbers. Must stay on screen the whole video, same spot, readable (see rules below). |
| **0:44–0:47 (silent gap)** | **INGAT SA 13TH MONTH SCAM** / Huwag ibigay ang OTP o PIN · Kahina-hinala? Tawag sa **1326** | Safety beat (brief step 1, Dec 1). Full-width card on the silent gap, no voice needed. 1326 = CICC Inter-Agency Response Center, toll-free 24/7. Not a CTA. |
| **0:47–0:51** | **Comment PROMPT** | Closing, the only ask on screen. Starts on "Gusto mo ng PROMPT?" (47.76 s), holds to the last frame (voice ends 51.22 s). No save line (one ask max). |

### Corner tag rules
- Keep it for the **entire** video, including over the closing overlay. Never fade it out, never cover it with the closing text.
- Readable on a phone: at least ~34 px at 1080 wide, white text on a dark pill, ~85% opacity or higher.
- Place it above TikTok's bottom caption/UI zone (about 300 px from the bottom) and clear of the right-hand button column.

### Never on screen
- No free-tier wording and no series title. The recording's account type is unknown. If it is a paid account, any tool mention is "kasama si Claude".
- No "saved / ipon ₱X" total unless it is visible in Claude's real table. (The W48 report's ₱9,500 was only an example.)

### [confirm vs recording]
- Frame 0 can only show the finished table if the recording contains the **final table**. Pull that frame from the end of the Claude run and place it at 0:00. Don't use a mock-up.
- "₱18,000" and "₱5,000" come from Jeff's voice ("18,000 ang 13th month. 5,000 ang utang sa credit card"). [confirm vs recording] that the table on screen uses the same figures.
- The three rows "utang / ipon / pang-Pasko" match the spoken prompt. [confirm vs recording] that Claude's output actually has those three sections, in that order.

## Optional timed callouts (use only if they help; all lifted from the voice)
| Time | Text | [confirm vs recording] |
|---|---|---|
| 0:09–0:11 | ₱18,000 ang 13th month | n/a (spoken) |
| 0:12–0:14 | ₱5,000 utang sa credit card | n/a (spoken) |
| 0:29–0:31 | Ayan, may plano na. May total pa. | Highlight the totals row only if the table shows one. |
| 0:32–0:38 | Ikaw ang mag-check. Calculator ang final. | n/a (spoken) |

## Flags for Jeff
1. **Lead silence, the repeated "ipakita at ipakita", the unclear "Bonus… sargalo" line:** handled as edit instructions in `edit-notes.md` (voice file itself untouched). If you do know the "sargalo" words and want the bonus line kept, tell me and I'll restore it and add it to the captions.
2. Long silent gaps in the track (0:34–0:37, 0:38–0:41, 0:44–0:47) are good places for the screen to show Claude's table, with no extra text.
3. TikTok: no AI voice here, so don't turn on the AI-generated label for the voice.
