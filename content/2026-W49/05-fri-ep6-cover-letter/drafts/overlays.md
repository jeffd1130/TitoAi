# EP6 Fri Dec 4: "Cover Letter para sa BPO" (Gemini): on-screen text

**Scope:** overlays only. Jeff's voice (`raw/voice-jeff-clean.wav`) is unchanged. Timings below are on the **original voice timeline** (m:ss, from `raw/voice-jeff-words.json`). After the cuts in `edit-notes.md`, use the re-anchored times there.
**Revision (Lola Suri QA, Nov 29):** the full prompt moved from the closing to the typing moment; closing is "Comment PROMPT" only; the "tapos sa isang minuto" claim is flagged; timestamps use the 0:02–0:06 format.
**Note:** there is no `brief.md` in this slot. This was built from the voice transcript, the series files and the W48 report.

## Hook update (Dec 1, from the FB reel review)
- Jeff's new hook (`raw/ep6-hook.m4a`, lines in `../voice-lines-jeff.md`) goes **in front** of his full take: "Akala mo, kulang ka sa experience… / Hindi pala… / Heto ang cover letter… Paano?"
- Frame 0 stays the **real finished letter** (names blurred) with the headline while he says the "Akala mo" line.
- Add **PAANO?** (big, center, ~1 s) on the word "Paano?", then the take starts.
- Optional: if "Cover letter para sa call center" right after the hook feels repetitive, start the take at "Kopyahin mo ang job post". Shift later overlays by the hook's length. Target total: **under 45 s**.

## Overlays

| Time | On-screen text | Purpose |
|---|---|---|
| **0:00–0:02 (frame 0)** | **150-WORD COVER LETTER, TAPOS NA** (5 words) — *conditional, see below.* Fallback: **COVER LETTER, TAPOS NA** | Result first. Behind it: Gemini's finished cover letter filling the frame. |
| **0:02–0:06** | Job post + experience mo = tugmang letter | Supporting line: what goes in and what comes out. Runs over "cover letter para sa call center... [?] minuto, libre" (1.3–5.4 s). |
| **0:12–0:22 (typing moment)** | The exact prompt as typed in the Gemini recording **[PLACEHOLDER — paste exact prompt text as typed in the recording]** | Prompt on screen while Jeff says "Isulat mong totoong experience mo... simple English, hindi OA, 150 words lang" (12.0–21.9 s). Lower-third, readable, doesn't cover the typing box. Do not paraphrase. |
| **0:42–0:45** | **Comment PROMPT** | Closing, the only ask on screen. Starts on "Gusto mo ng PROMPT?" (42.82 s), holds to the end (45.24 s). No prompt text, no save line. |

### Conditional headline
- Use **150-WORD COVER LETTER, TAPOS NA** only if Gemini's letter in the recording really is about 150 words [confirm vs recording: count the words].
- If it is not, use **COVER LETTER, TAPOS NA** (4 words).

### [confirm vs recording]
- **"tapos sa isang minuto" claim** [confirm vs recording + Jeff's opening word]: the voice at 4.2–4.9 s transcribes as "saan minuto", probably "isang minuto". Listen to the first 5 s, then check the recording shows the letter done in about a minute. If either fails, don't put "isang minuto" in any overlay or caption.
- Frame 0 only works with the **finished letter** from the recording. Use that frame, not a mock-up.
- The typing-moment prompt text must be **copied from what is actually typed in the recording**, because the spoken version is a paraphrase.
- [confirm vs recording] the letter shows the match to the job post, which the voice says at 25.1 s ("tinugman niya sa hinahanap ng employer"). Highlight it only if visible.
- Blur any name, phone number or address in the recorded letter (or use sample-only details).
- **"Libre"** is in the voice at 5.14 s. [keep only if recording is a free account]. No overlay uses it.

## Optional timed callouts (use only if they help; all lifted from the voice)
| Time | Text | [confirm vs recording] |
|---|---|---|
| 0:07–0:11 | Kopyahin ang job post → i-paste kay Gemini | Job post visible on screen. |
| 0:12–0:16 | Isulat ang totoong experience mo (kahit cashier o service crew) | Skip if it clashes with the typing-moment prompt overlay. |
| 0:27–0:32 | Ayusin ang pangalan at detalye bago i-send | n/a (spoken) |

## Flags for Jeff
1. **"Libre" in the voice (5.1 s):** keep only if the recording is a free Gemini account. If it's paid, the word has to be cut from the audio (a 5.14–5.42 s cut, edit only) or re-recorded; overlays can't fix it. [keep only if recording is a free account]
2. **First word clipped / unclear** ("[?] minuto"): please listen to the first 5 s.
3. **"Sabi ng isang report..." (34.12–37.52 s):** unsourced, so it is **cut** in `edit-notes.md` and appears in no overlay or caption.
4. After that cut, "Kaya mo rin gamitin ang AI para umangat" (38.52–41.6 s) still opens with "rin" referring to the cut report. It still plays as "you can use it too", so I left it. Your call if you'd rather cut it as well.
5. No AI voice, so no AI-generated label for the voice.
