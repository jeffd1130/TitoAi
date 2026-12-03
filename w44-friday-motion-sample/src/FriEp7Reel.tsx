import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Composition, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// W50 Fri (Dec 11, 2026) EP7 "Christmas Party Plan" — Jeff's own voice (Ep 7.1.m4a, Dec 3; denoised, repeated
// "at script" cut, gaps tightened, -14 LUFS). Real Gemini FREE run (phone recording Dec 3 14:58; "Upgrade" visible).
// Sample details (20 tao, 3 oras, P5,000) labeled. Moving Flow chibi clips; CTA kept below the chibi's face. Built from FriEp6Reel.

const FPS = 30;
const SECONDS = 36.4;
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
  [0, 2.9, 'CHRISTMAS PARTY NG OPISINA?'],
  [2.9, 5.2, "PLANO NA 'YAN SA ISANG PROMPT."],
  [5.2, 8.45, 'PROGRAM, GAMES, SCRIPT PA NG HOST.'],
  [8.45, 9.45, 'LIBRE.'],
  [9.45, 10.75, 'PAANO?'],
  [10.75, 12.7, 'SABIHIN MO KUNG ILAN KAYO,'],
  [12.7, 15.5, 'ILANG ORAS, AT MAGKANO ANG BUDGET.'],
  [15.5, 17.0, 'TAPOS ANG SIKRETO:'],
  [17.0, 20.0, 'SABIHIN MONG "HINDI NAKAKAHIYANG GAMES."'],
  [20.0, 22.2, 'TINGNAN MO. MAY ORAS BAWAT PART,'],
  [22.2, 23.4, 'MAY GAMES,'],
  [23.4, 25.15, 'MAY LINYA PA ANG HOST.'],
  [25.15, 26.6, 'IKAW PA RIN ANG MAG-AAYOS:'],
  [26.6, 29.8, "I-CHECK ANG BUDGET AT ILAGAY ANG PANGALAN N'YO."],
  [29.8, 30.7, 'GUSTO MO NG PROMPT?'],
  [30.7, 31.75, 'COMMENT PACK.'],
  [31.75, 34.5, 'IKAW, MAY CHRISTMAS PARTY BA KAYO NGAYONG TAON?'],
  [34.5, 35.8, 'MERON O WALA?'],
];

type Rect = {x: number; y: number; w: number; h: number};
const R = {
  upgrade: {x: 600, y: 125, w: 300, h: 140},
  details: {x: 100, y: 1612, w: 900, h: 180},
  secret: {x: 90, y: 1655, w: 940, h: 155},
  program: {x: 40, y: 810, w: 1010, h: 940},
  budget: {x: 40, y: 220, w: 1010, h: 1200},
  games: {x: 40, y: 1505, w: 1000, h: 280},
  host: {x: 40, y: 1700, w: 900, h: 200},
};
const AVATAR = {x: 895, y: 130, w: 125, h: 125}; // Jeff's account photo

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
    font: '600 28px Arial, sans-serif'}}>Gemini (libre) · sample: 20 tao, 3 oras, ₱5,000</div>;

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
    <Video src={staticFile('ep7/screen.mp4')} muted trimBefore={f(start)} playbackRate={rate}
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
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>TITO AI · EP7</div>;

const Seq = ({a, b, children}: {a: number; b: number; children: React.ReactNode}) =>
  <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{children}</Sequence>;

export const FriEp7Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(SECONDS) - 9, f(SECONDS)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>

    {/* hook: the real finished plan on frame 0 */}
    <Seq a={0} b={2.9}><Shot src="ep7/t10.5.png" marks={[[0.8, R.program]]} /></Seq>
    <Seq a={0} b={2.9}><HookInset /></Seq>
    <Seq a={2.9} b={5.2}><ChibiClip src="fri/chibi-surprised.mp4" offset={0} /></Seq>
    <Seq a={5.2} b={8.45}><ScreenVid start={9.0} rate={3} /></Seq>
    <Seq a={8.45} b={9.45}><Shot src="ep7/t0.5.png" marks={[[0.05, R.upgrade]]} blur /></Seq>
    <Seq a={9.45} b={10.75}><ChibiClip src="fri/chibi-point.mp4" offset={0.5} /></Seq>
    {/* how: the real prompt */}
    <Seq a={10.75} b={15.5}><Shot src="ep7/t0.5.png" marks={[[0.3, R.details]]} blur /></Seq>
    <Seq a={15.5} b={20.0}><Shot src="ep7/t2.5.png" marks={[[1.3, R.secret]]} blur /></Seq>
    {/* the real answer */}
    <Seq a={20.0} b={22.2}><Shot src="ep7/t10.5.png" marks={[[0.6, R.program]]} /></Seq>
    <Seq a={22.2} b={23.4}><Shot src="ep7/t22.5.png" marks={[[0.1, R.games]]} /></Seq>
    <Seq a={23.4} b={25.15}><Shot src="ep7/t34.5.png" marks={[[0.1, R.host]]} /></Seq>
    <Seq a={25.15} b={27.6}><Shot src="ep7/t22.5.png" marks={[[1.4, R.budget]]} /></Seq>
    <Seq a={27.6} b={29.8}><ChibiClip src="fri/chibi-point.mp4" offset={2.5} /></Seq>
    <Seq a={29.8} b={SECONDS}><ChibiClip src="fri/chibi-cta.mp4" offset={0} /></Seq>

    <Audio src={staticFile('ep7/voice.wav')} />

    <Top a={0} b={2.9} top={110}><Line bg={gold} c={navy} size={82}>CHRISTMAS PARTY, PLANADO NA</Line>
      <Line bg={teal} size={64}>COMMENT "PACK" PARA SA PROMPT PACK ▼</Line></Top>
    <Top a={2.9} b={5.2} top={1080}><Line size={100}>ISANG PROMPT</Line><Line bg={coral} size={100}>TAPOS NA</Line></Top>
    <Top a={5.2} b={8.45} top={110}><Line size={84}>PROGRAM · GAMES · HOST</Line></Top>
    <Top a={8.45} b={9.45} top={110}><Line bg={gold} c={navy} size={110}>LIBRENG GEMINI</Line></Top>
    <Top a={9.45} b={10.75} top={1100}><Line bg={gold} c={navy} size={190}>PAANO?</Line></Top>
    <Top a={10.75} b={15.5} top={110}><Line size={84}>ILAN · ILANG ORAS · BUDGET</Line></Top>
    <Top a={15.5} b={20.0} top={110}><Line bg={coral} size={92}>SIKRETO: "HINDI NAKAKAHIYA"</Line></Top>
    <Top a={20.0} b={22.2} top={110}><Line bg={gold} c={navy} size={92}>MAY ORAS BAWAT PART</Line></Top>
    <Top a={22.2} b={23.4} top={110}><Line bg={teal} size={92}>4 NA GAMES</Line></Top>
    <Top a={23.4} b={25.15} top={110}><Line size={92}>SCRIPT NG HOST</Line></Top>
    <Top a={25.15} b={27.6} top={110}><Line bg={coral} size={92}>I-CHECK ANG BUDGET</Line></Top>
    <Top a={27.6} b={29.8} top={1080}><Line size={92}>ILAGAY ANG</Line><Line bg={teal} size={92}>PANGALAN N'YO</Line></Top>
    {/* below the chibi's face */}
    <Top a={29.8} b={31.75} top={1080}><Line size={100}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line></Top>
    <Top a={31.75} b={SECONDS} top={1080}><Line size={80}>MAY CHRISTMAS PARTY BA KAYO?</Line>
      <div style={{display: 'flex', gap: 20}}><Line bg={teal} size={110}>MERON</Line><Line bg={coral} size={110}>WALA</Line></div></Top>

    <Badge />
    <Captions />
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};

export const FriEp7ReelComposition = () =>
  <Composition id="FriEp7Reel" component={FriEp7Reel} durationInFrames={f(SECONDS)} fps={FPS} width={1080} height={1920} />;
