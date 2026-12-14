# Tito AI Kwento EP1: "Make it more professional." (DRAFT, Dec 9, 2026)

Status: draft for Jeff's review. Pilot: 4 weekly episodes from January (with Class #1). Not on the calendar yet.
Characters: Tito AI (approved chibi) + Mia the VA (approved Dec 9, `brand/characters/mia/`). Mia is a fictional character; the caption says so.
Job: follows + PACK sign-ups. Hypothesis: a named recurring character + a real AI payoff holds viewers longer than Tito-only tips.
Length: about 40 s.

## Beats

| Time | Picture | Voice (two speakers) | On screen |
|------|---------|---------------------|-----------|
| 0–3 s | `mia-worried.mp4` | **Mia:** "Tito, sabi ng client ko, 'make it more professional.' Ano ba talaga 'yun?" | Hook: "Client: 'Make it more professional.' 😩" + small line "Comment PACK o i-tap ang link sa bio" (not over her face) |
| 3–8 s | Tito chibi clip (point at laptop) | **Tito:** "Ay, classic 'yan. Huwag mong hulaan, Mia. Ipakita natin kay AI." | Badge "TITO AI KWENTO · EP1" after 2 s |
| 8–25 s | **Jeff's screen recording** (the payoff): paste Mia's casual message + the prompt, AI answers with the rewrite | **Tito:** reads the prompt in short pieces; "Tingnan mo: mas malinaw, mas magalang, pero ikaw pa rin." | Prompt shown big while he says it |
| 25–31 s | `mia-it-worked.mp4` | **Mia:** "Wow, Tito, parang ako pa rin pero naka-blazer!" | — |
| 31–37 s | `mia-send-or-revise.mp4` | **Tito:** "Ikaw, send mo na ba 'to, o revise pa? Comment SEND o REVISE." | "SEND o REVISE?" |
| 37–40 s | Tito CTA clip (points down) | **Tito:** "Libreng prompt pack: comment PACK. Next episode: 30 'HM po?' messages, zero orders." | "Next: Aling May 🛒" + PACK |

## Voices (Google AI Studio, free stock voices, AI voice disclosed)
- Tito: Finn (same style as always).
- Mia: a free female stock voice with Finn's warm, natural Taglish feel. Audition Leda, Aoede and Kore; send Jeff a 10 s sample to pick before building.
- Multi-speaker mode in AI Studio, one take for the whole dialogue.

## Recording prompt for Jeff (free ChatGPT or Gemini; phone or laptop screen recording)
1. Open a new chat in free ChatGPT (or Gemini). Make sure it shows the free plan.
2. Paste this, then send:

```
Ako si Mia, isang VA. Ito ang message ko sa client, pero sabi niya "make it more professional."
Ayusin mo para professional pero friendly pa rin, maikli, at huwag baguhin ang meaning.
Bigyan mo ako ng 1 version lang, tapos sabihin mo sa 2 bullet points kung ano ang binago mo.

Message ko:
"hi po sir! tapos na po yung report, sorry late ng konti kasi nag brownout po samin hehe. pa check na lang po if ok, pwede ko pa po ayusin if may gusto kayo baguhin. thank u po!!"
```
3. Let the answer finish, scroll slowly once to the end, stop. Send the file here.

## Captions (draft later, after Jeff OKs the beats)
Rules: PACK in the first line; "(AI voice ang gamit dito.)"; label "Si Mia ay kathang-isip na karakter"; TikTok AI-generated label ON; 5 hashtags.

## Build log (Dec 9, 2026)
- Jeff OK'd the script and the "asking" clip (stranger at the edge reads as Tito listening).
- Voices made: AI Studio two-speaker, Mia = **Nika** ("Warm and approachable", medium pitch: Tito's personality, younger), Tito = **Finn**. File `ep01-raw/voice-dialogue-norm.wav` (42.2 s, -14 LUFS, whisper-checked).
- Draft video: `docs/media/kwento-ep1/kwento-ep1-draft-v1.mp4` (43.1 s). Remotion `src/KwentoEp1.tsx` (composition `KwentoEp1`).
- **Still needed:** Jeff's free ChatGPT screen recording for 11.0–24.8 s (currently a dashed placeholder). Then re-render, captions, Studio entry, approval.
- Dec 9 PM: Jeff's free **Gemini** phone recording is in `ep01-raw/screen-recording.mp4` (Upgrade visible = free; profile photo blurred). Stills: message 2.5 s, prompt 3.5 s, answer 12 s, label "Gemini (libre) · sample na message".
- Tito explains at 5.4–11 s (`fri/chibi-point.mp4`). The Mia v2 clips (Jeff's look) came from Gemini Work Pro.
- **Draft v3:** `docs/media/kwento-ep1/kwento-ep1-draft-v3.mp4` (43.1 s, cover `-cover.jpg`). Waiting on Jeff's approval; then captions + Studio entry.
