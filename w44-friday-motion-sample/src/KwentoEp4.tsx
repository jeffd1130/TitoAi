import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

// Tito AI Kwento EP4 "Magkano ang rate mo?" (draft Dec 15, 2026).
// Mia clips: Flow Veo 3.1 Lite, Dec 10 (handoff/flow/mia-nervous.mp4, mia-confident.mp4). Voices: AI Studio (Mia = Nika, Tito = Finn), -14 LUFS.
// Payoff: Jeff's free Gemini phone recording (Dec 10, "Upgrade" visible). Clipboard frame skipped (private codes); profile photo blurred.

const FPS = 30;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;
type Cue = [number, number, string];
export const EP4_S = 44.6;
const S = EP4_S;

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
      {name && <span style={{color: name === 'MIA' ? gold : '#5EEAD4'}}>{name}: </span>}{text}</div>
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

const Seq = ({a, b, children}: {a: number; b: number; children: React.ReactNode}) =>
  <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{children}</Sequence>;

const Badge = () => {
  const t = useT();
  const o = interpolate(t, [2, 2.3], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 40, top: 40, opacity: o, background: gold, color: navy, borderRadius: 10,
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>TITO AI KWENTO · EP4</div>;
};

// Jeff's free Gemini phone recording (Dec 9; "Upgrade" visible = free account; profile photo blurred). Whole screen, no crop.
const PH = 1100, PW = Math.round(PH * 1080 / 2340), PX = (1080 - PW) / 2, PY = 400;
const Shot = ({src}: {src: string}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 6], [0.95, 1], clamp);
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${navy} 0%, #16203A 100%)`}}>
    <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 28, overflow: 'hidden',
      boxShadow: '0 20px 60px #000a', outline: `5px solid ${gold}`, transform: `scale(${pop})`, background: '#000'}}>
      <Img src={staticFile(src)} style={{width: PW, height: PH, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 24, top: PY + PH - 150, width: PX - 44, color: '#ffffffc0', font: '600 27px/1.3 Arial, sans-serif'}}>Gemini (libre) · sample na rate lang</div>
  </AbsoluteFill>;
};

const PACK = 'Comment PACK o i-tap ang link sa bio';

const CUES: Cue[] = [
  [0, 1.6, 'MIA: TITO, TINANONG NG BAGONG CLIENT'],
  [1.6, 3.6, 'MIA: KUNG MAGKANO ANG RATE KO.'],
  [3.6, 4.9, 'MIA: NATULALA AKO!'],
  [4.9, 7.8, 'MIA: BAKA SOBRANG TAAS, O BAKA SOBRANG BABA.'],
  [7.8, 9.6, 'TITO: IKAW ANG MAGPAPASYA NG PRESYO,'],
  [9.6, 10.5, 'TITO: HINDI SI AI.'],
  [10.5, 13.6, "TITO: PERO TUTULUNGAN KA NIYANG SABIHIN 'YAN NANG MALINAW."],
  [13.6, 15.4, 'TITO: SA LIBRENG GEMINI,'],
  [15.4, 17.0, 'TITO: ILAGAY MO ANG RATE MO,'],
  [17.0, 19.4, 'TITO: ANG KASAMA SA TRABAHO, AT ANG HINDI KASAMA.'],
  [19.4, 21.5, 'TITO: TAPOS IPAGAWA MO ANG REPLY:'],
  [21.5, 24.6, 'TITO: MAGALANG, SIGURADO, WALANG SORRY.'],
  [24.6, 28.2, 'TITO: TINGNAN MO: MALINAW ANG PRESYO, MALINAW ANG SAKLAW.'],
  [28.4, 31.1, 'MIA: WOW! ANG CONFIDENT KO PAKINGGAN!'],
  [31.1, 33.4, "MIA: PARANG HINDI AKO 'YUNG NATULALA KANINA."],
  [33.6, 36.6, 'TITO: IKAW, NAHIHIYA KA RIN BANG MAGSABI NG RATE?'],
  [36.6, 38.3, 'TITO: COMMENT OO O HINDI.'],
  [38.4, 39.8, 'TITO: LIBRENG PROMPT PACK?'],
  [39.8, 42.4, 'TITO: COMMENT PACK, O I-TAP ANG LINK SA BIO.'],
  [42.4, 44.3, 'TITO: ABANGAN ANG SUSUNOD NA KWENTO.'],
];

export const KwentoEp4: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(S) - 9, f(S)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>
    <Seq a={0} b={7.8}><Clip src="kwento/mia-nervous.mp4" /></Seq>
    <Seq a={7.8} b={13.6}><Clip src="fri/chibi-point.mp4" offset={0.3} /></Seq>
    <Seq a={13.6} b={19.4}><Shot src="kwento/ep4-rec-prompt.png" /></Seq>
    <Seq a={19.4} b={21.5}><Shot src="kwento/ep4-rec-sent.png" /></Seq>
    <Seq a={21.5} b={28.3}><Shot src="kwento/ep4-rec-reply.png" /></Seq>
    <Seq a={28.3} b={33.5}><Clip src="kwento/mia-confident.mp4" offset={1.5} /></Seq>
    <Seq a={33.5} b={38.3}><Clip src="kwento/mia-asking.mp4" /></Seq>
    <Seq a={38.3} b={S}><Clip src="fri/chibi-cta.mp4" /></Seq>

    <Audio src={staticFile('kwento/ep4-voice.wav')} />

    {/* text sits on her body/desk, never on the face */}
    <Top a={0} b={7.8} top={930}><Line bg={coral} size={96}>CLIENT: "MAGKANO</Line><Line bg={coral} size={96}>RATE MO?" 😳</Line><Small>{PACK}</Small></Top>
    <Top a={7.8} b={13.6} top={120}><Line size={92}>IKAW ANG PRESYO.</Line><Line bg={teal} size={92}>SI AI ANG SALITA.</Line></Top>
    <Top a={13.6} b={28.3} top={130}><Line bg={gold} c={navy} size={76}>RATE + KASAMA + HINDI KASAMA</Line><Line size={68}>MAGALANG · WALANG SORRY</Line></Top>
    <Top a={28.3} b={33.5} top={1260}><Line bg={gold} c={navy} size={100}>CONFIDENT NA! 💪</Line></Top>
    <Top a={33.5} b={38.3} top={900}><Line size={84}>IKAW, NAHIHIYA RIN?</Line>
      <div style={{display: 'flex', gap: 20}}><Line bg={teal} size={110}>OO</Line><Line bg={coral} size={110}>HINDI</Line></div></Top>
    <Top a={38.3} b={S} top={1080}><Line size={96}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line><Small>o i-tap ang link sa bio</Small></Top>

    <Badge />
    <Captions cues={CUES} />
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};
