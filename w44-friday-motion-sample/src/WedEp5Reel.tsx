import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Composition, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// W49 Wed (Dec 2, 2026) EP5 "13th Month? Huwag Muna Gastusin" — Jeff's own voice: new "Akala mo / Hindi pala / Heto / Paano?" hook
// (ep5-hook.m4a, Dec 1) + his Nov take from "Simple lang 'to" (gaps trimmed, unclear "Bonus… sargalo" cut).
// Real Claude FREE-plan run (Snagit, Dec 1 17:01; source 0:00–0:12 skipped: it shows Jeff's desktop app). Sample numbers only.
// Moving Flow chibi clips (approved chibi). CTA kept below the chibi's face. Built from MonEp4Reel.

const FPS = 30;
const SECONDS = 46.2;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;
const W = 1182, H = 740; // screen-recording size

type Cue = [number, number, string];
const CUES: Cue[] = [
  [0, 2.95, 'AKALA MO, KULANG LANG TALAGA ANG 13TH MONTH MO.'],
  [2.95, 4.36, 'HINDI PALA.'],
  [4.36, 6.75, 'WALA LANG PLANO BAGO PA DUMATING ANG PERA.'],
  [6.75, 7.94, 'HETO:'],
  [7.94, 11.4, 'LABING-WALONG LIBO, MAY UTANG, MAY IPON,'],
  [11.4, 12.5, 'MAY PANG-PASKO PA.'],
  [12.5, 13.6, 'PAANO?'],
  [13.6, 15.1, "SIMPLE LANG 'TO."],
  [15.1, 18.2, '₱18,000 ANG 13TH MONTH.'],
  [18.2, 20.55, '₱5,000 ANG UTANG SA CREDIT CARD.'],
  [20.55, 22.6, 'SABIHIN MO KAY CLAUDE:'],
  [22.6, 25.0, 'UTANG MUNA, TAPOS IPON,'],
  [25.0, 26.4, 'TAPOS PANG-PASKO,'],
  [26.4, 27.7, 'NA MAY LIMIT.'],
  [27.7, 29.05, 'IPAKITA SA TABLE.'],
  [29.05, 31.4, 'AYAN, MAY PLANO NA.'],
  [31.4, 32.8, 'MAY TOTAL PA.'],
  [32.8, 35.25, 'PERO IKAW PA RIN ANG NAGCHE-CHECK NG NUMBERS.'],
  [35.25, 36.95, 'CALCULATOR PA RIN ANG FINAL.'],
  [40.85, 42.5, 'GUSTO MO NG PROMPT?'],
  [42.5, 44.05, 'MAG-COMMENT KA NG PROMPT.'],
];

// table rows in the f36 frame (source px)
const ROW = {
  utang: {x: 215, y: 360, w: 755, h: 38},
  ipon: {x: 215, y: 398, w: 755, h: 38},
  pasko: {x: 215, y: 435, w: 755, h: 38},
  total: {x: 215, y: 472, w: 755, h: 38},
};
type Rect = {x: number; y: number; w: number; h: number};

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

const Top = ({a, b, top = 150, children}: {a: number; b: number; top?: number; children: React.ReactNode}) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const o = a === 0 ? interpolate(t, [b - 0.15, b], [1, 0], clamp) : interpolate(t, [a, a + 0.2, b - 0.15, b], [0, 1, 1, 0], clamp);
  const y = a === 0 ? 0 : interpolate(t, [a, a + 0.25], [24, 0], clamp);
  return <div style={{position: 'absolute', left: 50, right: 50, top, opacity: o, transform: `translateY(${y}px)`,
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>{children}</div>;
};

const Label = ({top, children}: {top: number; children: React.ReactNode}) =>
  <div style={{position: 'absolute', left: 60, top, color: '#ffffffb0', font: '600 28px Arial, sans-serif'}}>{children}</div>;

// Whole Claude window (no crop, no zoom) in a card. marks: [start s (local), rect]
const Shot = ({src, top = 640, label = 'Claude (libre) · sample na numbers', marks = []}: {src: string; top?: number; label?: string; marks?: [number, Rect][]}) => {
  const frame = useCurrentFrame();
  const s = 1000 / W, Hh = H * s;
  const pop = interpolate(frame, [0, 6], [0.95, 1], clamp);
  const t = frame / FPS;
  const cur = [...marks].reverse().find(([a]) => t >= a);
  const mo = cur ? interpolate((t - cur[0]) * FPS, [0, 5], [0, 1], clamp) : 0;
  return <AbsoluteFill style={bg}>
    <div style={{position: 'absolute', left: 40, top, width: 1000, height: Hh, borderRadius: 24, overflow: 'hidden',
      boxShadow: '0 20px 60px #000a', outline: `5px solid ${gold}`, transform: `scale(${pop})`, background: '#000'}}>
      <Img src={staticFile(src)} style={{width: 1000, display: 'block'}} />
      {cur && <div style={{position: 'absolute', left: cur[1].x * s, top: cur[1].y * s, width: cur[1].w * s, height: cur[1].h * s,
        border: `5px solid ${coral}`, borderRadius: 10, opacity: mo, boxShadow: `0 0 26px ${coral}aa`}} />}
    </div>
    <Label top={top + Hh + 18}>{label}</Label>
  </AbsoluteFill>;
};

const ScreenVid = ({start, rate = 1, top = 640}: {start: number; rate?: number; top?: number}) => {
  const frame = useCurrentFrame();
  const s = 1000 / W;
  const pop = interpolate(frame, [0, 6], [0.95, 1], clamp);
  return <AbsoluteFill style={bg}>
    <div style={{position: 'absolute', left: 40, top, width: 1000, height: H * s, borderRadius: 24, overflow: 'hidden',
      boxShadow: '0 20px 60px #000a', outline: `5px solid ${gold}`, transform: `scale(${pop})`, background: '#000'}}>
      <Video src={staticFile('ep5/screen.mp4')} muted trimBefore={f(start)} playbackRate={rate}
        style={{width: 1000, height: H * s, display: 'block'}} />
    </div>
    <Label top={top + H * s + 18}>Claude (libre) · sample na numbers{rate > 1 ? ' · pinabilis' : ''}</Label>
  </AbsoluteFill>;
};

const ChibiClip = ({src, offset}: {src: string; offset: number}) =>
  <AbsoluteFill>
    <Video src={staticFile(src)} muted trimBefore={f(offset)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0000 70%, #0A0F1E99 100%)'}} />
  </AbsoluteFill>;

const HookInset = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = Math.max(0.85, spring({frame, fps, config: {damping: 12, stiffness: 150}}));
  return <div style={{position: 'absolute', right: 50, top: 1300, width: 220, height: 220, borderRadius: '50%', overflow: 'hidden',
    border: `6px solid ${gold}`, boxShadow: '0 16px 40px #000a', transform: `scale(${sp})`}}>
    <Video src={staticFile('fri/chibi-point.mp4')} muted style={{width: 420, height: 747, objectFit: 'cover', marginLeft: -100, marginTop: -200}} />
  </div>;
};

const ScamCard = () => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [0, 6], [0, 1], clamp);
  return <AbsoluteFill style={{...bg, opacity: o, alignItems: 'center', justifyContent: 'center', gap: 34, padding: 70}}>
    <Line bg={coral} size={120}>INGAT SA 13TH MONTH SCAM</Line>
    <div style={{color: '#fff', font: '800 60px/1.3 Arial, sans-serif', textAlign: 'center'}}>Huwag ibigay ang OTP o PIN.</div>
    <div style={{color: '#fff', font: '800 60px/1.3 Arial, sans-serif', textAlign: 'center'}}>Kahina-hinala? Tawag sa <span style={{color: gold}}>1326</span></div>
    <Img src={staticFile('fri/tito-ai-chibi-surprised.png')} style={{height: 560, marginTop: 20}} />
  </AbsoluteFill>;
};

const Badge = () =>
  <div style={{position: 'absolute', left: 40, top: 56, background: gold, color: navy, borderRadius: 10,
    padding: '6px 18px 2px', font: "44px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>TITO AI · EP5</div>;

// fictional-numbers tag: whole video, readable, above the caption box, left side (clear of TikTok's right buttons)
const SampleTag = () =>
  <div style={{position: 'absolute', left: 40, top: 1500, background: '#0A0F1Ed9', color: '#fff', borderRadius: 30,
    padding: '8px 22px', font: '700 34px Arial, sans-serif'}}>Sample numbers lang (fictional)</div>;

const Seq = ({a, b, children}: {a: number; b: number; children: React.ReactNode}) =>
  <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{children}</Sequence>;

export const WedEp5Reel: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(SECONDS) - 9, f(SECONDS)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>

    {/* hook: the real finished table on frame 0 */}
    <Seq a={0} b={2.95}><Shot src="ep5/f36.png" marks={[[0.3, ROW.ipon]]} /></Seq>
    <Seq a={0} b={2.95}><HookInset /></Seq>
    <Seq a={2.95} b={6.75}><ChibiClip src="fri/chibi-surprised.mp4" offset={0} /></Seq>
    <Seq a={6.75} b={12.5}><Shot src="ep5/f36.png" marks={[[1.4, ROW.utang], [2.6, ROW.ipon], [4.7, ROW.pasko]]} /></Seq>
    <Seq a={12.5} b={13.6}><ChibiClip src="fri/chibi-point.mp4" offset={0.5} /></Seq>
    {/* how: the real run (source 0:12 → 0:44 of the Snagit file) */}
    <Seq a={13.6} b={20.55}><ScreenVid start={1.0} /></Seq>
    <Seq a={20.55} b={25.0}><Shot src="ep5/f20.png" marks={[[0.3, {x: 262, y: 330, w: 664, h: 122}]]} label="Ang prompt (sample na numbers)" /></Seq>
    <Seq a={25.0} b={29.05}><ScreenVid start={14.0} rate={1.5} /></Seq>
    <Seq a={29.05} b={32.8}><Shot src="ep5/f36.png" marks={[[0.2, ROW.pasko], [2.4, ROW.total]]} /></Seq>
    <Seq a={32.8} b={36.95}><ChibiClip src="fri/chibi-point.mp4" offset={2.5} /></Seq>
    {/* silent beats: bonus Excel file, then the scam safety card */}
    <Seq a={36.95} b={38.85}><Shot src="ep5/f72.png" label="Claude (libre) · ginawa pang Excel file" /></Seq>
    <Seq a={38.85} b={40.85}><ScamCard /></Seq>
    <Seq a={40.85} b={SECONDS}><ChibiClip src="fri/chibi-cta.mp4" offset={0} /></Seq>

    <Audio src={staticFile('ep5/voice.wav')} />

    <Top a={0} b={2.95} top={140}><Line bg={coral} size={84}>SAMPLE: ₱18,000 NA 13TH MONTH</Line><Line bg={gold} c={navy} size={124}>MAY ₱8,000 IPON PA</Line></Top>
    <Top a={2.95} b={4.36} top={1080}><Line bg={coral} size={130}>HINDI PALA.</Line></Top>
    <Top a={4.36} b={6.75} top={1080}><Line size={100}>WALA LANG PLANO</Line><Line bg={gold} c={navy} size={84}>BAGO DUMATING ANG PERA</Line></Top>
    <Top a={6.75} b={12.5} top={170}><Line size={110}>₱18,000</Line><Line bg={gold} c={navy} size={92}>UTANG · IPON · PANG-PASKO</Line></Top>
    <Top a={12.5} b={13.6} top={1100}><Line bg={gold} c={navy} size={190}>PAANO?</Line></Top>
    <Top a={13.6} b={20.55} top={190}><Line bg={coral} size={96}>SAMPLE LANG</Line><Line size={88}>₱18,000 · ₱5,000 UTANG</Line></Top>
    <Top a={20.55} b={25.0} top={190}><Line size={88}>UTANG → IPON → PANG-PASKO</Line><Line bg={teal} size={84}>MAY LIMIT · SA TABLE</Line></Top>
    <Top a={25.0} b={29.05} top={190}><Line bg={gold} c={navy} size={100}>ENTER, TAPOS HINTAY</Line></Top>
    <Top a={29.05} b={32.8} top={190}><Line size={104}>MAY PLANO NA</Line><Line bg={gold} c={navy} size={100}>TOTAL: ₱18,000</Line></Top>
    <Top a={32.8} b={36.95} top={1080}><Line size={96}>IKAW ANG MAG-CHECK</Line><Line bg={teal} size={96}>CALCULATOR ANG FINAL</Line></Top>
    <Top a={36.95} b={38.85} top={190}><Line size={100}>BONUS:</Line><Line bg={gold} c={navy} size={96}>GINAWA PANG EXCEL FILE</Line></Top>
    {/* below the chibi's face */}
    <Top a={40.85} b={44.05} top={1080}><Line size={100}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PROMPT</Line></Top>
    <Top a={44.05} b={SECONDS} top={1080}><Line size={84}>IKAW, MAY PLANO NA BA?</Line>
      <div style={{display: 'flex', gap: 20}}><Line bg={teal} size={110}>OO</Line><Line bg={coral} size={110}>WALA PA</Line></div></Top>

    <Badge />
    <SampleTag />
    <Captions />
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};

export const WedEp5ReelComposition = () =>
  <Composition id="WedEp5Reel" component={WedEp5Reel} durationInFrames={f(SECONDS)} fps={FPS} width={1080} height={1920} />;
