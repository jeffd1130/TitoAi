# aling-may-pointing.mp4

- **Purpose:** Tito AI Kwento EP2 ("HM po?" zero orders), Aling May — ending question / CTA beat
- **Made:** Dec 10, 2026, Claude Code in Google Flow (project "Dec 09 - 11:18"), Jeff's run approved Dec 9
- **Model:** Veo 3.1 - Lite, 9:16, 8 s, x1, 720p Original size; `brand/characters/aling-may/aling-may-approved.jpg` as first frame (Flow confirmed "attached image as the first frame")
- **Audio:** Flow still returned a faint ambient track (max about -19 to -23 dB). Use muted; Finn voiceover goes on top.

## Prompt
> Make 1 video: Veo 3.1 - Lite, 9:16 portrait, 8 seconds, 1 output, silent (no audio, no music, no speech). Use the attached image aling-may-approved.jpg as the FIRST FRAME / start image (image-to-video). If a start frame isn't possible, use it as the character and scene ingredient. Keep her exactly as in the image: same soft 3D chibi Aling May (short wavy black hair with grey strands, gold hoop earrings, coral-pink floral blouse, teal apron, dark slacks, sandals, smartphone in hand), same store (wooden counter, shelves with jars of banana chips and snacks, window, plant). Static camera, no text, no other people. Action: she looks at the camera with a playful, asking smile and points at her phone screen.

## Frame check (ffmpeg fps=0.75 tile sheet vs approved image)
✅ PASS. On-model and same store; playful look, index finger points at the phone in her other hand. Mouth moves a little as if talking (fine under voiceover). First generation failed with 'Audio generation failed'; Retry (refunded) succeeded. No extra person, no text.
