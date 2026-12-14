import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

// Tito AI Kwento EP3 "Noche Buena sa Compound" (draft Dec 15, 2026).
// Clips: Flow Veo 3.1 Lite from brand/characters/noche-buena/noche-buena-draft-2.jpg (handoff/flow/noche-buena-*.mp4).
// Voices: AI Studio (Tito = Finn, Aling May = Jori, Tita Cora = Tova, Mang Ben = Mako), spliced, -14 LUFS.
// Payoff: Jeff's free Gemini phone recording (Dec 14, 11:43 PM).

const FPS = 30;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;
type Cue = [number, number, string];
export const EP3_S = 47.0;
const S = EP3_S;

const NAME_COLOR: Record<string, string> = {'ALING MAY': gold, 'TITA CORA': '#FDBA74', 'MANG BEN': '#93C5FD', TITO: '#5EEAD4'};

const Captions = ({cues}: {cues: Cue[]}) => {
  const t = useT();
  const cue = cues.find(([a, b]) => t >= a && t < b);
  if (!cue) return null;
  const o = cue[0] === 0 ? 1 : interpolate((t - cue[0]) * FPS, [0, 3], [0, 1], clamp);
  const [who, ...rest] = cue[2].split(': ');
  const text = rest.length ? rest.join(': ') : who;
  const name = rest.length ? who : null;
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1600, display: 'flex', justifyContent: 'center'}}>
    <div style={{backgroundColor: '#0A0F1Ee6', borderRadius: 14, padding: '14px 26px', color: '#fff',
      font: '900 48px/1.15 Arial, sans-serif', textAlign: 'center', opacity: o}}>
      {name && <span style={{color: NAME_COLOR[name] ?? '#fff'}}>{name}: </span>}{text}</div>
  </div>;
};

const Line = ({c = '#fff', bg = navy, size = 92, children}: {c?: string; bg?: string; size?: number; children: React.ReactNode}) =>
  <div style={{background: bg, color: c, padding: '8px 28px 2px', borderRadius: 14, font: `${size}px/1.05 'Bebas Neue', Impact, sans-serif`,
    letterSpacing: 1, textAlign: 'center', boxShadow: '0 8px 24px #0005'}}>{children}</div>;

const Small = ({children}: {children: React.ReactNode}) =>
  <div style={{background: '#fff', color: navy, padding: '8px 22px', borderRadius: 30, font: '800 38px Arial, sans-serif'}}>{children}</div>;

const Top = ({a, b, top = 100, children}: {a: number; b: number; top?: number; children: React.ReactNode}) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const o = a === 0 ? interpolate(t, [b - 0.15, b], [1, 0], clamp) : interpolate(t, [a, a + 0.2, b - 0.15, b], [0, 1, 1, 0], clamp);
  return <div style={{position: 'absolute', left: 40, right: 40, top, opacity: o,
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>{children}</div>;
};

const Clip = ({src, offset = 0}: {src: string; offset?: number}) =>
  <AbsoluteFill>
    <Video src={staticFile(src)} muted trimBefore={f(offset)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0000 70%, #0A0F1E99 100%)'}} />
  </AbsoluteFill>;

// moving Flow clip, cropped: zoom z around focus (cx, cy) in 0..1 to keep drifted characters out of frame
const CropClip = ({src, offset = 0, z, cx, cy}: {src: string; offset?: number; z: number; cx: number; cy: number}) => {
  const w = 1080 * z, h = 1920 * z;
  const left = Math.min(0, Math.max(1080 - w, 540 - cx * w));
  const top = Math.min(0, Math.max(1920 - h, 960 - cy * h));
  return <AbsoluteFill style={{overflow: 'hidden'}}>
    <Video src={staticFile(src)} muted trimBefore={f(offset)} style={{position: 'absolute', left, top, width: w, height: h}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0000 70%, #0A0F1E99 100%)'}} />
  </AbsoluteFill>;
};

// slow push-in on the approved scene image; (cx, cy) = focus point in 0..1, z0 -> z1 zoom
const Scene = ({z0, z1, cx, cy, dur}: {z0: number; z1: number; cx: number; cy: number; dur: number}) => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, f(dur)], [z0, z1], clamp);
  return <AbsoluteFill style={{overflow: 'hidden', background: navy}}>
    <Img src={staticFile('kwento/noche-buena-scene.jpg')} style={{width: 1080, height: 1920, objectFit: 'cover',
      transform: `scale(${z})`, transformOrigin: `${cx * 100}% ${cy * 100}%`}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0000 70%, #0A0F1E99 100%)'}} />
  </AbsoluteFill>;
};

const Seq = ({a, b, children}: {a: number; b: number; children: React.ReactNode}) =>
  <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{children}</Sequence>;

const Badge = () => {
  const t = useT();
  const o = interpolate(t, [2, 2.3], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 40, top: 40, opacity: o, background: gold, color: navy, borderRadius: 10,
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>TITO AI KWENTO · EP3</div>;
};

// whole phone screen, no crop
const PH = 1100, PW = Math.round(PH * 1080 / 2340), PX = (1080 - PW) / 2, PY = 400;
const Shot = ({src}: {src: string}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 6], [0.95, 1], clamp);
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${navy} 0%, #16203A 100%)`}}>
    <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 28, overflow: 'hidden',
      boxShadow: '0 20px 60px #000a', outline: `5px solid ${gold}`, transform: `scale(${pop})`, background: '#000'}}>
      <Img src={staticFile(src)} style={{width: PW, height: PH, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 24, top: PY + PH - 150, width: PX - 44, color: '#ffffffc0', font: '600 27px/1.3 Arial, sans-serif'}}>Gemini (libre) · sample na pamilya</div>
  </AbsoluteFill>;
};

const PACK = 'Comment PACK o i-tap ang link sa bio';

// result-first opener: the real plan table (who cooks what), punch-in from frame 0
const Opener = () => {
  const frame = useCurrentFrame();
  // punch-in on frame 0, slow push, second punch at 2.2 s when the voice says "isang prompt"
  const z = interpolate(frame, [0, 8, 64, 72, 126], [1.18, 1.0, 1.05, 1.12, 1.16], clamp);
  const h = interpolate(frame, [6, 12], [0, 1], clamp);
  const h2 = interpolate(frame, [66, 72], [0, 1], clamp);
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${navy} 0%, #16203A 100%)`}}>
    <div style={{position: 'absolute', left: 0, top: 560, width: 1080, height: 880, transform: `scale(${z})`, transformOrigin: '50% 40%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 24, overflow: 'hidden', outline: `6px solid ${gold}`, boxShadow: '0 20px 60px #000a'}}>
        <Img src={staticFile('kwento/ep3-plan-crop.png')} style={{width: 1080, display: 'block'}} /></div>
      <div style={{position: 'absolute', left: 520, top: 30, width: 420 * h, height: 760, border: `6px solid ${gold}`, borderRadius: 12, background: '#F59E0B22'}} />
      <div style={{position: 'absolute', left: 30, top: 30, width: 470 * h2, height: 760, border: `6px solid ${teal}`, borderRadius: 12, background: '#0D948822'}} />
    </div>
    <div style={{position: 'absolute', left: 40, top: 1460, color: '#ffffffc0', font: '600 30px/1.3 Arial, sans-serif'}}>Gemini (libre) · sample na pamilya</div>
  </AbsoluteFill>;
};

const CUES: Cue[] = [
  [0, 2.2, 'TITO: NOCHE BUENA PARA SA DALAWANG PAMILYA,'],
  [2.2, 4.1, 'TITO: PLANO NA SA ISANG PROMPT.'],
  [4.3, 6.4, "ALING MAY: CORA, SINO'NG MAGLULUTO NG HAM?"],
  [6.4, 7.6, 'ALING MAY: ISANG KALAN LANG AKO!'],
  [7.7, 9.4, "TITA CORA: AKO'NG BAHALA SA PANCIT."],
  [9.4, 11.1, 'TITA CORA: PERO ANG SPAGHETTI?'],
  [11.2, 12.7, 'TITO: TEKA LANG, MGA KAPITBAHAY.'],
  [12.7, 14.6, 'TITO: ILAGAY NATIN KAY GEMINI:'],
  [14.6, 18.0, "TITO: ILAN TAYO, BUDGET, AT SINO'NG MAY ANO."],
  [18.8, 20.6, 'TITO: AYAN: HATI-HATI ANG ULAM,'],
  [20.6, 22.4, 'TITO: MAY ORAS KUNG KAILAN LULUTUIN,'],
  [22.4, 24.2, 'TITO: AT MAY TASK ANG BAWAT ISA.'],
  [24.2, 26.7, 'TITO: SI LILLIE, SA KUTSARA AT NAPKINS,'],
  [26.7, 27.7, 'TITO: WALANG KUTSILYO.'],
  [27.7, 29.7, 'TITO: SI MIGUEL, TAGA-KUDKOD NG KESO.'],
  [29.7, 31.8, 'TITO: SI BEA, SA MANGO GRAHAM.'],
  [31.8, 33.2, 'TITO: TANTYA LANG ANG PRESYO,'],
  [33.2, 34.6, 'TITO: I-CHECK PA RIN SA PALENGKE.'],
  [34.8, 36.1, 'MANG BEN: KAKAIN NA BA?'],
  [36.1, 38.1, 'ALING MAY: MAMAYANG ALAS-DOSE PA, BEN!'],
  [38.1, 40.0, 'ALING MAY: IKAW RIN, TITO, BAWAL PA!'],
  [40.2, 43.3, 'TITO: KAYO, ILAN KAYO SA NOCHE BUENA NGAYONG TAON?'],
  [43.3, 44.6, 'TITO: I-TYPE ANG NUMBER.'],
  [44.6, 46.8, 'TITO: LIBRENG PROMPT PACK? COMMENT PACK.'],
];

export const KwentoEp3: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(S) - 9, f(S)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>
    {/* v4: real result held 0–4.2 s (EP1 lost viewers at 0:01 on a still scene) */}
    <Seq a={0} b={4.2}><Opener /></Seq>
    {/* cooks clip: only 1.2–4.0 s is clean (an extra girl appears later) */}
    {/* v2: scene v3 (fixed Tito face + laptop on the table); moving cooks clip dropped because it showed the old Tito */}
    <Seq a={4.2} b={7.6}><CropClip src="kwento/noche-buena-cooks.mp4" offset={1.3} z={1.3} cx={0.6} cy={0.55} /></Seq>
    <Seq a={7.6} b={11.1}><CropClip src="kwento/noche-buena-cooks.mp4" offset={4.4} z={1.35} cx={0.62} cy={0.55} /></Seq>
    <Seq a={11.1} b={18.8}><Clip src="kwento/noche-buena-tito-laptop-v3.mp4" /></Seq>
    <Seq a={18.8} b={20.6}><Shot src="kwento/ep3-still-26s.png" /></Seq>
    <Seq a={20.6} b={24.2}><Shot src="kwento/ep3-still-65s.png" /></Seq>
    <Seq a={24.2} b={31.8}><Shot src="kwento/ep3-still-86s.png" /></Seq>
    <Seq a={31.8} b={34.6}><Shot src="kwento/ep3-still-47s.png" /></Seq>
    <Seq a={34.6} b={36.1}><CropClip src="kwento/noche-buena-ham.mp4" offset={3.4} z={2.2} cx={0.8} cy={0.5} /></Seq>
    <Seq a={36.1} b={40.2}><CropClip src="kwento/noche-buena-ham.mp4" offset={0.9} z={2} cx={0.25} cy={0.5} /></Seq>
    <Seq a={40.2} b={S}><Clip src="fri/chibi-cta.mp4" /></Seq>

    <Audio src={staticFile('kwento/ep3-voice.wav')} />

    {/* headlines sit in the sky / on the yard floor, never on faces */}
    {/* v4: headline matches the voice ("Noche Buena para sa dalawang pamilya, plano na sa isang prompt") + search words */}
    <Top a={0} b={4.2} top={110}><Line bg={gold} c={navy} size={96}>NOCHE BUENA PLAN 🎄</Line><Line size={76}>2 PAMILYA · 1 PROMPT (LIBRE)</Line><Small>{PACK}</Small></Top>
    <Top a={4.2} b={11.1} top={140}><Line bg={coral} size={110}>2 PAMILYA. 1 KALAN. 😵</Line></Top>
    <Top a={11.1} b={18.8} top={140}><Line bg={teal} size={84}>ILAN · BUDGET · SINO'NG MAY ANO</Line></Top>
    <Top a={18.8} b={34.6} top={130}><Line bg={gold} c={navy} size={88}>MENU · ORAS · TASK</Line><Line size={64}>TANTYA LANG ANG PRESYO</Line></Top>
    <Top a={34.6} b={40.2} top={140}><Line bg={coral} size={104}>ALAS-DOSE PA, BEN 😂</Line></Top>
    <Top a={40.2} b={43.3} top={1080}><Line size={84}>ILAN KAYO SA</Line><Line bg={coral} size={100}>NOCHE BUENA? 🎄</Line></Top>
    <Top a={43.3} b={S} top={1080}><Line size={96}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line><Small>o i-tap ang link sa bio</Small></Top>

    <Badge />
    <Captions cues={CUES} />
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};
