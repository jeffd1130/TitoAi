import React from 'react';
import {Audio, Video} from '@remotion/media';
import {KwentoEp2} from './KwentoEp2';
import {KwentoEp3, EP3_S} from './KwentoEp3';
import {KwentoEp4, EP4_S} from './KwentoEp4';
import {KwentoS1P1, KwentoS1P2, S1P1_S, S1P2_S} from './KwentoS1';
import {AbsoluteFill, Composition, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

// Tito AI Kwento EP1 "Make it more professional." (draft Dec 9, 2026).
// Mia clips: Flow Veo 3.1 Lite (handoff/flow/mia-*.mp4). Voices: AI Studio two-speaker (Mia = Nika, Tito = Finn), -14 LUFS.
// 11.0–24.4 s is a PLACEHOLDER until Jeff sends the free ChatGPT screen recording (real output only).

const FPS = 30;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;
type Cue = [number, number, string];
const S = 43.0;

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
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>TITO AI KWENTO · EP1</div>;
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
    <div style={{position: 'absolute', left: 24, top: PY + PH - 150, width: PX - 44, color: '#ffffffc0', font: '600 27px/1.3 Arial, sans-serif'}}>Gemini (libre) · sample na message</div>
  </AbsoluteFill>;
};

const PACK = 'Comment PACK o i-tap ang link sa bio';

const CUES: Cue[] = [
  [0, 1.8, 'MIA: TITO, SABI NG CLIENT KO,'],
  [1.8, 3.8, 'MIA: "MAKE IT MORE PROFESSIONAL."'],
  [3.8, 5.4, "MIA: ANO BA TALAGA 'YUN?"],
  [5.4, 7.4, "TITO: AY, CLASSIC 'YAN."],
  [7.4, 9.1, 'TITO: HUWAG MONG HULAAN, MIA.'],
  [9.1, 11.0, 'TITO: IPAKITA NATIN KAY AI.'],
  [11.0, 13.0, "TITO: I-PASTE MO 'YUNG MESSAGE MO,"],
  [13.0, 15.8, 'TITO: TAPOS SABIHIN MO: AYUSIN MO PARA PROFESSIONAL,'],
  [15.8, 17.6, 'TITO: PERO FRIENDLY PA RIN.'],
  [17.6, 20.3, 'TITO: MAIKLI LANG, AT HUWAG BAGUHIN ANG MEANING.'],
  [20.3, 23.2, 'TITO: TINGNAN MO. MAS MALINAW, MAS MAGALANG,'],
  [23.2, 24.8, 'TITO: PERO IKAW PA RIN.'],
  [24.8, 26.4, 'MIA: WOW, TITO!'],
  [26.4, 28.6, 'MIA: PARANG AKO PA RIN, PERO NAKA-BLAZER!'],
  [28.6, 32.2, "TITO: IKAW, SEND MO NA BA 'TO, O REVISE PA?"],
  [32.2, 34.4, 'TITO: COMMENT SEND O REVISE.'],
  [34.4, 37.2, 'TITO: LIBRENG PROMPT PACK? COMMENT PACK.'],
  [37.2, 39.6, 'TITO: NEXT EPISODE: TATLUMPUNG "HM PO?"'],
  [39.6, 42.4, 'TITO: NA MESSAGE, PERO ZERO ORDERS.'],
];

export const KwentoEp1: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(S) - 9, f(S)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>
    <Seq a={0} b={5.4}><Clip src="kwento/mia-worried-v2.mp4" offset={2.5} /></Seq>
    <Seq a={5.4} b={11.0}><Clip src="fri/chibi-point.mp4" offset={0.3} /></Seq>
    <Seq a={11.0} b={13.0}><Shot src="kwento/rec-message.png" /></Seq>
    <Seq a={13.0} b={20.3}><Shot src="kwento/rec-prompt.png" /></Seq>
    <Seq a={20.3} b={24.8}><Shot src="kwento/rec-answer.png" /></Seq>
    <Seq a={24.8} b={28.6}><Clip src="kwento/mia-it-worked-v2.mp4" offset={4.8} /></Seq>
    <Seq a={28.6} b={34.4}><Clip src="kwento/mia-send-or-revise-v2.mp4" offset={0.8} /></Seq>
    <Seq a={34.4} b={S}><Clip src="fri/chibi-cta.mp4" /></Seq>

    <Audio src={staticFile('kwento/ep1-voice.wav')} />

    {/* text sits on her body/desk, never on the face */}
    <Top a={0} b={5.4} top={930}><Line bg={coral} size={96}>CLIENT: "MAKE IT MORE</Line><Line bg={coral} size={96}>PROFESSIONAL." 😩</Line><Small>{PACK}</Small></Top>
    <Top a={5.4} b={11.0} top={120}><Line size={92}>HUWAG HULAAN.</Line><Line bg={teal} size={92}>IPAKITA KAY AI.</Line></Top>
    <Top a={11.0} b={24.8} top={130}><Line bg={gold} c={navy} size={80}>PROFESSIONAL + FRIENDLY</Line><Line size={68}>MAIKLI · SAME MEANING</Line></Top>
    <Top a={24.8} b={28.6} top={1260}><Line bg={gold} c={navy} size={100}>NAKA-BLAZER NA! 💼</Line></Top>
    <Top a={28.6} b={34.4} top={900}><Line size={84}>IKAW?</Line>
      <div style={{display: 'flex', gap: 20}}><Line bg={teal} size={110}>SEND</Line><Line bg={coral} size={110}>REVISE</Line></div></Top>
    <Top a={34.4} b={37.2} top={1080}><Line size={96}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line><Small>o i-tap ang link sa bio</Small></Top>
    <Top a={37.2} b={S} top={1080}><Line size={72}>NEXT EPISODE:</Line><Line bg={coral} size={84}>30 "HM PO?" · ZERO ORDERS</Line></Top>

    <Badge />
    <Captions cues={CUES} />
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};

export const KwentoCompositions = () => <>
  <Composition id="KwentoEp1" component={KwentoEp1} durationInFrames={f(S)} fps={FPS} width={1080} height={1920} />
  <Composition id="KwentoEp2" component={KwentoEp2} durationInFrames={Math.round(43.2 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="KwentoEp4" component={KwentoEp4} durationInFrames={Math.round(EP4_S * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="KwentoS1P1" component={KwentoS1P1} durationInFrames={Math.round(S1P1_S * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="KwentoS1P2" component={KwentoS1P2} durationInFrames={Math.round(S1P2_S * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="KwentoEp3" component={KwentoEp3} durationInFrames={Math.round(EP3_S * FPS)} fps={FPS} width={1080} height={1920} />
</>;
