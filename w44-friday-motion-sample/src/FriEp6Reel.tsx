import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Composition, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// W49 Fri (Dec 4, 2026) EP6 "Cover Letter para sa BPO" — Jeff's own voice: "Akala mo / Hindi pala / Heto / Paano?" hook
// (ep6-hook.m4a, Dec 2) + his Nov 27 take from "Kopyahin mo ang job post" (gaps trimmed; unsourced "report" line cut).
// Real Gemini FREE run (phone screen recording, Dec 2 09:49; "Upgrade" button visible). Sample job post (fictional).
// Moving Flow chibi clips (approved chibi). CTA kept below the chibi's face. Built from WedEp5Reel.

const FPS = 30;
const SECONDS = 40.6;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;
const W = 1080, H = 2340; // phone screen-recording size
const PH = 1500, S = PH / H, PW = W * S, PL = (1080 - PW) / 2, PT = 250; // whole phone screen, no crop

type Cue = [number, number, string];
const CUES: Cue[] = [
  [0, 1.25, 'AKALA MO,'],
  [1.25, 2.5, 'KULANG KA SA EXPERIENCE'],
  [2.5, 4.0, 'KAYA WALANG TUMATAWAG.'],
  [4.0, 5.15, 'HINDI PALA.'],
  [5.15, 8.3, 'PARE-PAREHO LANG ANG COVER LETTER MO SA BAWAT APPLY.'],
  [8.3, 11.5, 'HETO ANG COVER LETTER NA TUGMA SA JOB POST,'],
  [11.5, 13.35, 'GALING SA CASHIER EXPERIENCE.'],
  [13.35, 14.45, 'PAANO?'],
  [14.45, 16.35, 'KOPYAHIN MO ANG JOB POST,'],
  [16.35, 18.2, 'TAPOS I-PASTE KAY GEMINI.'],
  [18.2, 20.2, 'ISULAT ANG TOTOONG EXPERIENCE MO,'],
  [20.2, 22.0, 'KAHIT CASHIER O SERVICE CREW.'],
  [22.0, 23.85, 'TAPOS SABIHIN: SIMPLE ENGLISH,'],
  [23.85, 26.7, 'HINDI OA, 150 WORDS LANG.'],
  [26.7, 27.75, 'TINGNAN MO.'],
  [27.75, 29.7, 'TINUGMA NIYA SA HINAHANAP NG EMPLOYER.'],
  [29.7, 32.65, 'AYUSIN ANG PANGALAN AT DETALYE BAGO I-SEND.'],
  [32.65, 35.95, 'KAYA MO RING GAMITIN ANG AI PARA UMANGAT.'],
  [35.95, 36.95, 'GUSTO MO NG PROMPT?'],
  [36.95, 38.2, 'COMMENT PROMPT.'],
];

type Rect = {x: number; y: number; w: number; h: number};
const R = {
  jobPost: {x: 200, y: 360, w: 830, h: 330},
  matches: {x: 50, y: 1170, w: 980, h: 380},
  experience: {x: 110, y: 1505, w: 880, h: 165},
  rules: {x: 110, y: 1795, w: 880, h: 150},
  name: {x: 60, y: 1470, w: 580, h: 230},
};
const AVATAR = {x: 895, y: 135, w: 130, h: 120}; // Jeff's account photo, frames before the answer

const bg = {background: `linear-gradient(180deg, ${navy} 0%, #16203A 100%)`};

const Captions = () => {
  const t = useT();
  const cue = CUES.find(([a, b]) => t >= a && t < b);
  if (!cue) return null;
  const o = cue[0] === 0 ? 1 : interpolate((t - cue[0]) * FPS, [0, 3], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1590, display: 'flex', justifyContent: 'center'}}>
    <div style={{backgroundColor: '#0A0F1Ee6', borderRadius: 14, padding: '14px 26px', color: '#fff',
      font: '900 50px/1.15 Arial, sans-serif', textAlign: 'center', opacity: o}}>{cue[2]}</div>
  </div>;
};

const Line = ({c = '#fff', bg: b = navy, size = 92, children}: {c?: string; bg?: string; size?: number; children: React.ReactNode}) =>
  <div style={{background: b, color: c, padding: '8px 28px 2px', borderRadius: 14, font: `${size}px/1.05 'Bebas Neue', Impact, sans-serif`,
    letterSpacing: 1, textAlign: 'center', boxShadow: '0 8px 24px #0005'}}>{children}</div>;

const Top = ({a, b, top = 130, children}: {a: number; b: number; top?: number; children: React.ReactNode}) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const o = a === 0 ? interpolate(t, [b - 0.15, b], [1, 0], clamp) : interpolate(t, [a, a + 0.2, b - 0.15, b], [0, 1, 1, 0], clamp);
  const y = a === 0 ? 0 : interpolate(t, [a, a + 0.25], [24, 0], clamp);
  return <div style={{position: 'absolute', left: 50, right: 50, top, opacity: o, transform: `translateY(${y}px)`,
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>{children}</div>;
};

const Label = () =>
  <div style={{position: 'absolute', left: 0, right: 0, top: PT + PH + 14, textAlign: 'center', color: '#ffffffb0',
    font: '600 28px Arial, sans-serif'}}>Gemini (libre) · sample na job post</div>;

const Box = ({r, o}: {r: Rect; o: number}) =>
  <div style={{position: 'absolute', left: r.x * S, top: r.y * S, width: r.w * S, height: r.h * S,
    border: `5px solid ${coral}`, borderRadius: 10, opacity: o, boxShadow: `0 0 26px ${coral}aa`}} />;

const Blur = ({r}: {r: Rect}) =>
  <div style={{position: 'absolute', left: r.x * S, top: r.y * S, width: r.w * S, height: r.h * S,
    background: '#2a2f3a', borderRadius: 999}} />;

const Phone = ({children}: {children: React.ReactNode}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 6], [0.96, 1], clamp);
  return <AbsoluteFill style={bg}>
    <div style={{position: 'absolute', left: PL, top: PT, width: PW, height: PH, borderRadius: 30, overflow: 'hidden',
      boxShadow: '0 20px 60px #000a', outline: `5px solid ${gold}`, transform: `scale(${pop})`, background: '#000'}}>
      {children}
    </div>
    <Label />
  </AbsoluteFill>;
};

// still frame of the real run. marks: [start s (local), rect]
const Shot = ({src, marks = [], blur = false}: {src: string; marks?: [number, Rect][]; blur?: boolean}) => {
  const t = useT();
  const cur = [...marks].reverse().find(([a]) => t >= a);
  const mo = cur ? interpolate((t - cur[0]) * FPS, [0, 5], [0, 1], clamp) : 0;
  return <Phone>
    <Img src={staticFile(src)} style={{width: PW, height: PH, display: 'block'}} />
    {blur && <Blur r={AVATAR} />}
    {cur && <Box r={cur[1]} o={mo} />}
  </Phone>;
};

const ScreenVid = ({start, rate = 1, blur = false}: {start: number; rate?: number; blur?: boolean}) =>
  <Phone>
    <Video src={staticFile('ep6/screen.mp4')} muted trimBefore={f(start)} playbackRate={rate}
      style={{width: PW, height: PH, display: 'block'}} />
    {blur && <Blur r={AVATAR} />}
  </Phone>;

const ChibiClip = ({src, offset}: {src: string; offset: number}) =>
  <AbsoluteFill>
    <Video src={staticFile(src)} muted trimBefore={f(offset)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0000 70%, #0A0F1E99 100%)'}} />
  </AbsoluteFill>;

const HookInset = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = Math.max(0.85, spring({frame, fps, config: {damping: 12, stiffness: 150}}));
  return <div style={{position: 'absolute', right: 30, top: 1290, width: 220, height: 220, borderRadius: '50%', overflow: 'hidden',
    border: `6px solid ${gold}`, boxShadow: '0 16px 40px #000a', transform: `scale(${sp})`}}>
    <Video src={staticFile('fri/chibi-point.mp4')} muted style={{width: 420, height: 747, objectFit: 'cover', marginLeft: -100, marginTop: -200}} />
  </div>;
};

const Badge = () =>
  <div style={{position: 'absolute', left: 40, top: 40, background: gold, color: navy, borderRadius: 10,
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>TITO AI · EP6</div>;

const Seq = ({a, b, children}: {a: number; b: number; children: React.ReactNode}) =>
  <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{children}</Sequence>;

export const FriEp6Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(SECONDS) - 9, f(SECONDS)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>

    {/* hook: the real finished letter on frame 0 */}
    <Seq a={0} b={4.0}><Shot src="ep6/f136.png" marks={[[1.3, R.matches]]} /></Seq>
    <Seq a={0} b={4.0}><HookInset /></Seq>
    <Seq a={4.0} b={8.3}><ChibiClip src="fri/chibi-surprised.mp4" offset={0} /></Seq>
    <Seq a={8.3} b={13.35}><Shot src="ep6/f136.png" marks={[[0.6, R.jobPost], [3.2, R.matches]]} /></Seq>
    <Seq a={13.35} b={14.45}><ChibiClip src="fri/chibi-point.mp4" offset={0.5} /></Seq>
    {/* how: the real run */}
    <Seq a={14.45} b={18.2}><ScreenVid start={0.3} blur /></Seq>
    <Seq a={18.2} b={22.0}><Shot src="ep6/f72.png" marks={[[0.3, R.experience]]} blur /></Seq>
    <Seq a={22.0} b={26.7}><Shot src="ep6/f72.png" marks={[[0.2, R.rules]]} blur /></Seq>
    <Seq a={26.7} b={28.3}><ScreenVid start={8.0} rate={3} /></Seq>
    <Seq a={28.3} b={29.7}><Shot src="ep6/f136.png" marks={[[0.1, R.matches]]} /></Seq>
    <Seq a={29.7} b={32.65}><Shot src="ep6/f254.png" marks={[[0.3, R.name]]} /></Seq>
    <Seq a={32.65} b={35.95}><ChibiClip src="fri/chibi-point.mp4" offset={2.5} /></Seq>
    <Seq a={35.95} b={SECONDS}><ChibiClip src="fri/chibi-cta.mp4" offset={0} /></Seq>

    <Audio src={staticFile('ep6/voice.wav')} />

    <Top a={0} b={4.0} top={110}><Line bg={gold} c={navy} size={100}>COVER LETTER, TAPOS NA</Line>
      {/* v3 (Dec 3): CTA up front, from frame 0 */}
      <Line bg={teal} size={64}>COMMENT "PROMPT" PARA SA PROMPT ▼</Line></Top>
    <Top a={4.0} b={5.15} top={1080}><Line bg={coral} size={130}>HINDI PALA.</Line></Top>
    <Top a={5.15} b={8.3} top={1080}><Line size={96}>PARE-PAREHO LANG</Line><Line bg={gold} c={navy} size={84}>ANG COVER LETTER MO</Line></Top>
    <Top a={8.3} b={13.35} top={110}><Line size={96}>TUGMA SA JOB POST</Line></Top>
    <Top a={13.35} b={14.45} top={1100}><Line bg={gold} c={navy} size={190}>PAANO?</Line></Top>
    <Top a={14.45} b={18.2} top={110}><Line bg={gold} c={navy} size={92}>JOB POST → GEMINI</Line></Top>
    <Top a={18.2} b={22.0} top={110}><Line size={92}>TOTOONG EXPERIENCE MO</Line></Top>
    <Top a={22.0} b={26.7} top={110}><Line bg={teal} size={84}>SIMPLE ENGLISH · 150 WORDS</Line></Top>
    <Top a={26.7} b={29.7} top={110}><Line bg={gold} c={navy} size={92}>TUGMA SA EMPLOYER</Line></Top>
    <Top a={29.7} b={32.65} top={110}><Line bg={coral} size={84}>AYUSIN BAGO I-SEND</Line></Top>
    <Top a={32.65} b={35.95} top={1080}><Line size={96}>GAMITIN ANG AI</Line><Line bg={teal} size={96}>PARA UMANGAT</Line></Top>
    {/* below the chibi's face */}
    <Top a={35.95} b={38.2} top={1080}><Line size={100}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PROMPT</Line></Top>
    <Top a={38.2} b={SECONDS} top={1080}><Line size={80}>IKAW, MAY COVER LETTER KA NA?</Line>
      <div style={{display: 'flex', gap: 20}}><Line bg={teal} size={110}>OO</Line><Line bg={coral} size={110}>WALA PA</Line></div></Top>

    <Badge />
    <Captions />
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};

export const FriEp6ReelComposition = () =>
  <Composition id="FriEp6Reel" component={FriEp6Reel} durationInFrames={f(SECONDS)} fps={FPS} width={1080} height={1920} />;
