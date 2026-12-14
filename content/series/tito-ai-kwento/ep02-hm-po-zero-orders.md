# Tito AI Kwento EP2: "Thirty 'HM po?' messages, zero orders." (DRAFT, Dec 9, 2026)

Status: draft for Jeff's review. **Posts Tue Dec 15, 2026, 7:00 PM PHT** (Jeff, Dec 9: "put EP2 next week"; Tue evening is an open slot, so nothing scheduled moves). Timeline: Aling May clips Thu Dec 10 (Flow, 11:20 AM) · Jeff's Gemini recording by Fri Dec 11 · voice + render Sat Dec 12 · Jeff approves and schedules by Mon Dec 14.
Characters: Tito AI + **Aling May**, online seller (fictional; caption says so). Same soft 3D chibi style as Mia and Tito.
New angle (no repeat): W45 Mon taught one "HM po?" reply; W51 Fri taught fast customer replies with Claude. EP2 is about **turning inquiries into orders**: a saved reply with one clear "paano umorder" step, plus a polite follow-up for people who only "seen".
Job: follows + PACK. Length: about 42 s. Payoff: Jeff's real free Gemini recording.

## Beats

| Time | Picture | Voice | On screen |
|------|---------|-------|-----------|
| 0–5 s | Aling May, worried, scrolling her phone at her stall | **Aling May:** "Tito, tatlumpung 'HM po?' ngayong araw. Sinagot ko lahat. Pero zero orders!" | Hook: "30 'HM PO?' · 0 ORDERS 😩" + "Comment PACK o i-tap ang link sa bio" (not over her face) |
| 5–11 s | Tito chibi (point at laptop) | **Tito:** "Sinagot mo nga, pero hindi mo sinabi kung paano umorder. Tanungin natin si AI." | Badge "TITO AI KWENTO · EP2" after 2 s |
| 11–26 s | **Jeff's screen recording** (free Gemini) | **Tito:** "Ilagay mo ang presyo, flavors, at paano umorder. Tapos humingi ka rin ng follow-up para sa mga nag-seen lang. Tingnan mo: may presyo, may isang step, may follow-up bukas." | "PRESYO + 1 STEP + FOLLOW-UP" |
| 26–30 s | Aling May, delighted | **Aling May:** "Ay, ang linaw! Ise-save ko 'to sa quick replies." | "SAVED REPLY ✅" |
| 30–35 s | Aling May, pointing at phone | **Tito:** "Ikaw, ilang 'HM po?' ang natanggap mo ngayong linggo? I-type ang number." | "ILAN ANG HM PO MO?" |
| 35–42 s | Tito CTA clip | **Tito:** "Libreng prompt pack? Comment pack. Next episode: tinanong si Mia, magkano ang rate mo? Natulala siya." | PACK · "NEXT: MAGKANO RATE MO? 💸" |

## Voices (AI Studio, two speakers, disclosed)
- Tito: Finn (same style).
- Aling May: a free stock voice that's warm and approachable, older than Mia (a Filipina in her late 40s). Audition Jori ("Warm and approachable", medium-low) first.

## Recording prompt for Jeff (free Gemini or ChatGPT, phone screen recording)
```
Ako si Aling May, may maliit na tindahan online. Tatlumpu ang nag-"HM po?" ngayong araw pero walang umorder.
Ito ang paninda ko: banana chips, ₱45 bawat pouch, ₱120 kapag 3 pouch. Flavors: sweet at spicy. Pickup sa tindahan, o delivery via Lalamove (customer ang magbabayad ng delivery).

Gumawa ka ng:
1. Isang maikling Taglish na saved reply sa "HM po?" na may presyo, flavors, at isang malinaw na step kung paano umorder.
2. Isang magalang na follow-up message para sa mga nag-seen pero hindi sumagot, ipapadala kinabukasan.
Huwag mag-imbento ng ibang info.
```
Start recording, paste, send, let it finish, scroll slowly once, stop. (Sample shop; the caption labels it.)

## Clips needed (Gemini Work Pro or Flow, first frame = approved Aling May image)
- worried: scrolling her phone at her stall, frowns, sighs, looks at camera.
- delighted: reads phone, eyes widen, big smile, taps "save", happy nod.
- pointing: looks at camera, points at her phone, playful asking look.

## Build log
- Dec 9: Jeff picked Aling May Draft 2 (`brand/characters/aling-may/aling-may-approved.jpg`).
- Dec 9: worried-clip prompt sent in Gemini Work Pro; Gemini replied that the video limit is used up ("as soon as your limit resets"). No clip made. Next try: Flow after credits refresh (Dec 10, 11:12 AM PHT) or Gemini after its reset.
- Dec 10: Flow had 50 credits. Claude Code made 3 Aling May clips (Veo 3.1 Lite, 9:16, 8 s, approved image as first frame), all ✅ on frame check: `handoff/flow/aling-may-worried.mp4`, `aling-may-delighted.mp4`, `aling-may-pointing.mp4` (notes in same-name `.md`). Pointing failed once with "Audio generation failed"; Retry (refunded) worked. Clips carry a faint ambient track; use muted under the Finn voice.
- Dec 10, 12:18 PM: Jeff's free **Gemini** recording received → `ep02-raw/screen-recording.mp4` (14.4 s, 1080×2340). Free account (Upgrade visible in the same session). Output has the saved reply (₱45 / 3 for ₱120, sweet and spicy, pickup or Lalamove) and the follow-up for people who only "seen". Blur the profile photo like EP1. Recording is short, so hold the answer stills longer in the 11–26 s beat.
- Dec 10 PM: voices made in AI Studio (Aling May = **Jori**, custom style "warm Filipina seller, late 40s"; Tito = **Finn**), `ep02-raw/voice-dialogue-norm.wav` (43.0 s, whisper-checked: every line present). Remotion `src/KwentoEp2.tsx`. Stills from Jeff's recording: prompt 4.5 s (keyboard clipboard blacked out — it showed private codes; avatar blurred), saved reply 11.0 s, follow-up 13.9 s.
- **Draft v1:** `docs/media/kwento-ep2/kwento-ep2-draft-v1.mp4` (43.2 s, -14.3 LUFS) + cover. Captions `ep02-captions.md`. Approved by Jeff Dec 10.
- Dec 11: **draft v2** `docs/media/kwento-ep2/kwento-ep2-draft-v2.mp4`: opens on the real saved reply (0–1.6 s, "SAGOT SA 'HM PO?' NA NAGIGING ORDER ✅" + PACK), then Aling May worried. Why: EP1 TikTok avg watch 4.95 s, most left at 0:01. Audio and captions unchanged. Approved by Jeff Dec 11.
- Dec 11: v2 approved by Jeff.

- Dec 11: v3 rendered after the EP1 check: moving opener (punch-in, gold highlights on price + "To order"), headline matches the voice; first caption line now "Sagot sa HM po gamit ang AI (libre)". -14.3 LUFS. Waiting on Jeff.
- Dec 11: v3 approved by Jeff. Posts Tue Dec 15, 7 PM PHT.
