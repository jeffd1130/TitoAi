import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Composition, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

// W50 Wed (Dec 9, 2026) "Seminar Diary" — Jeff's own voice (Dec 3, denoised, gaps tightened, -14 LUFS).
// Real CJEF Day 1 training footage (Jul 6, 2026); faces approved by CJEF (Jeff, Dec 3). School not named.
// Moving Flow chibi clips for the CTA; text kept below the chibi's face.

const FPS = 30;
const SECONDS = 36.4;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;

type Cue = [number, number, string];
const CUES: Cue[] = [
  [0, 2.3, 'MGA GURO, ADMIN,'],
  [2.3, 4.2, 'SCHOOL DIRECTORS.'],
  [4.2, 5.6, 'ISANG BUONG ARAW.'],
  [5.6, 7.0, 'LIBRENG AI LANG.'],
  [7.0, 8.7, 'NOONG JULY, NAG-TRAINING KAMI'],
  [8.7, 10.0, 'SA ISANG PAARALAN.'],
  [10.0, 11.3, 'HINDI PURO LECTURE.'],
  [11.3, 13.2, 'SILA MISMO NAGTA-TYPE,'],
  [13.2, 15.1, 'SILA MISMO NAGTATANONG.'],
  [15.1, 18.4, 'LIBRENG CLAUDE AT GEMINI ANG GAMIT,'],
  [18.4, 20.6, 'PARA KAYA NILANG ITULOY PAG\u2011UWI.'],
  [20.6, 23.4, 'AT LAGI KONG PAALALA:'],
  [23.4, 25.2, 'IKAW PA RIN ANG GURO.'],
  [25.2, 27.0, 'KATULONG LANG ANG AI.'],
  [27.0, 28.5, 'GUSTO MO MAGSIMULA?'],
  [28.5, 31.5, 'COMMENT PACK PARA SA LIBRENG PROMPT PACK.'],
  [31.6, 34.5, "GUSTO MO NG GANITONG TRAINING SA SCHOOL N'YO?"],
  [34.5, 35.8, 'OO O HINDI?'],
];

const Captions = () => {
  const t = useT();
  const cue = CUES.find(([a, b]) => t >= a && t < b);
  if (!cue) return null;
  const o = cue[0] === 0 ? 1 : interpolate((t - cue[0]) * FPS, [0, 3], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1600, display: 'flex', justifyContent: 'center'}}>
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

// real seminar footage (720×1280 phone video = 9:16, fills the frame)
const Clip = ({v, offset, zoom = true}: {v: number; offset: number; zoom?: boolean}) => {
  const frame = useCurrentFrame();
  const s = zoom ? interpolate(frame, [0, 150], [1.0, 1.06], clamp) : 1;
  return <AbsoluteFill>
    <Video src={staticFile(`w50wed/cjef-v${v}.mp4`)} muted trimBefore={f(offset)}
      style={{width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${s})`}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0A0F1E88 0%, #0000 22%, #0000 70%, #0A0F1Eaa 100%)'}} />
  </AbsoluteFill>;
};

const ChibiClip = ({src, offset}: {src: string; offset: number}) =>
  <AbsoluteFill>
    <Video src={staticFile(src)} muted trimBefore={f(offset)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0000 70%, #0A0F1E99 100%)'}} />
  </AbsoluteFill>;

const Badge = () =>
  <div style={{position: 'absolute', left: 40, top: 40, background: gold, color: navy, borderRadius: 10,
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>TITO AI · SEMINAR DIARY</div>;

const Seq = ({a, b, children}: {a: number; b: number; children: React.ReactNode}) =>
  <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{children}</Sequence>;

export const WedSeminarDiary: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(SECONDS) - 9, f(SECONDS)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>

    <Seq a={0} b={4.2}><Clip v={1} offset={0} /></Seq>
    <Seq a={4.2} b={7.0}><Clip v={3} offset={11.5} /></Seq>
    <Seq a={7.0} b={10.0}><Clip v={3} offset={0.5} /></Seq>
    <Seq a={10.0} b={12.6}><Clip v={2} offset={3.5} /></Seq>
    <Seq a={12.6} b={15.1}><Clip v={1} offset={16} /></Seq>
    <Seq a={15.1} b={18.2}><Clip v={2} offset={15.5} /></Seq>
    <Seq a={18.2} b={20.6}><Clip v={3} offset={19.5} /></Seq>
    <Seq a={20.6} b={23.4}><Clip v={1} offset={11} /></Seq>
    <Seq a={23.4} b={27.0}><Clip v={3} offset={24} /></Seq>
    <Seq a={27.0} b={31.6}><ChibiClip src="fri/chibi-cta.mp4" offset={0} /></Seq>
    <Seq a={31.6} b={SECONDS}><Clip v={2} offset={26} /></Seq>

    <Audio src={staticFile('w50wed/voice.wav')} />

    <Top a={0} b={4.2} top={120}><Line bg={gold} c={navy} size={104}>ISANG BUONG ARAW NG AI</Line>
      <Line bg={teal} size={64}>COMMENT "PACK" PARA SA PROMPT PACK ▼</Line></Top>
    <Top a={4.2} b={7.0} top={120}><Line size={100}>LIBRENG AI LANG</Line></Top>
    <Top a={7.0} b={10.0} top={120}><Line bg={gold} c={navy} size={92}>SEMINAR DIARY · JULY 2026</Line></Top>
    <Top a={10.0} b={15.1} top={120}><Line size={96}>SILA MISMO</Line><Line bg={teal} size={96}>ANG NAG-TYPE</Line></Top>
    <Top a={15.1} b={20.6} top={120}><Line bg={gold} c={navy} size={96}>LIBRENG CLAUDE + GEMINI</Line></Top>
    <Top a={23.4} b={27.0} top={120}><Line size={100}>IKAW PA RIN</Line><Line bg={coral} size={100}>ANG GURO</Line></Top>
    {/* below the chibi's face */}
    <Top a={27.0} b={31.6} top={1080}><Line size={100}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line></Top>
    <Top a={31.6} b={SECONDS} top={120}><Line size={78}>GANITONG TRAINING SA SCHOOL N'YO?</Line>
      <div style={{display: 'flex', gap: 20}}><Line bg={teal} size={110}>OO</Line><Line bg={coral} size={110}>HINDI PA</Line></div></Top>

    <Badge />
    <Captions />
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};

export const WedSeminarDiaryComposition = () =>
  <Composition id="WedSeminarDiary" component={WedSeminarDiary} durationInFrames={f(SECONDS)} fps={FPS} width={1080} height={1920} />;
