# EP5 Wed Dec 2: "13th Month? Huwag Muna Gastusin" (Claude): on-screen text

**Scope:** overlays only. Jeff's voice (`raw/voice-jeff-clean.wav`) is unchanged. Timings are from `raw/voice-jeff-words.json`.
**Source of the fix:** `reports/2026-11-29-weekly-checkbalance.md`, action "Test, EP5": show the result first, add a save ask. The last 13th Month reel lost 48% of TikTok viewers by 0:02 (sched note).
**Note:** there is no `brief.md` in this slot. This was built from the voice transcript, the series files and the W48 report.

## Overlays

| Time | On-screen text | Purpose |
|---|---|---|
| **0:00–2:00 (frame 0)** | **₱18,000 13TH MONTH: MAY PLANO NA** (6 words) | Result first. Behind it: the finished budget table (utang / ipon / pang-Pasko) filling the frame. |
| **2:00–6:00** | Utang muna → Ipon → Pang-Pasko | Supporting line: what the table does. Pairs with "Bago mo gastusin... panorin mo muna to" (1.7–6.2 s). |
| **0:00–end (small tag, bottom corner)** | Sample numbers lang (fictional) | Label for the practice numbers. |
| **47:7–51:2 → written as 0:47.7–0:51.2** | **I-SAVE MO 'TO** + smaller: Comment PROMPT | Closing. Starts on "Gusto mo ng PROMPT?" (47.76 s). |

Closing overlay holds to the last frame (voice ends 51.22 s).

### [confirm vs recording]
- Frame 0 can only show the finished table if the recording contains the **final table**. Pull that frame from the end of the Claude run and place it at 0:00. Don't use a mock-up.
- "₱18,000" and "₱5,000" come from Jeff's voice ("18,000 ang 13th month. 5,000 ang utang sa credit card"). [confirm vs recording] that the table on screen uses the same figures.
- The three rows "utang / ipon / pang-Pasko" match the spoken prompt. [confirm vs recording] that Claude's output actually has those three sections, in that order.
- Do **not** put any "saved/ipon ₱X" total on the overlay unless it is visible in Claude's real table. (The W48 report's ₱9,500 was only an example; nothing in the voice or files confirms it.)

## Optional timed callouts (use only if they help; all lifted from the voice)
| Time | Text | [confirm vs recording] |
|---|---|---|
| 9.7–11.6 s | ₱18,000 ang 13th month | n/a (spoken) |
| 12.8–14.9 s | ₱5,000 utang sa credit card | n/a (spoken) |
| 29.0–31.8 s | Ayan, may plano na. May total pa. | Highlight the totals row only if the table shows one. |
| 32.5–38.7 s | Ikaw ang mag-check. Calculator ang final. | n/a (spoken) |

## Flags for Jeff (nothing changed, for your call)
1. **Voice starts at 1.66 s.** Frame 0 has 1.6 s of silence. The report asked for voice on frame 0. Trimming the lead-in is an edit, not a script change. Your call.
2. **Repeated "ipakita at ipakita sa table"** at 25–26.8 s. The report suggested cutting it. I left the lines alone as you asked; a 0.5 s trim of the repeat is optional.
3. **"sargalo"** at 44.2 s ("itanong mo kung saan makakatipid na sa sargalo") is transcribed with 0.78 confidence, so I'm not sure of the word. I did not quote the bonus line in any overlay or caption. Please check what you said.
4. Long silent gaps in the track (34.4–37.2 s, 38.6–41.2 s, 44.7–47.8 s) are good places for the screen to show Claude's table, with no extra text.
5. TikTok: no AI voice here, so don't turn on the AI-generated label for the voice.
