import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

// Tito AI Kwento EP2 "30 'HM po?', zero orders." (draft Dec 10, 2026).
// Aling May clips: Flow Veo 3.1 Lite (handoff/flow/aling-may-*.mp4). Voices: AI Studio two-speaker (Aling May = Jori, Tito = Finn), -14 LUFS.
// Payoff: Jeff's free Gemini phone recording (Dec 10). Clipboard area blacked out (it showed private codes), profile photo blurred.

const FPS = 30;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;
type Cue = [number, number, string];
const S = 43.2;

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
      {name && <span style={{color: name === 'ALING MAY' ? gold : '#5EEAD4'}}>{name}: </span>}{text}</div>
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
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>TITO AI KWENTO · EP2</div>;
};

const PH = 1100, PW = Math.round(PH * 1080 / 2340), PX = (1080 - PW) / 2, PY = 400;
const Shot = ({src}: {src: string}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 6], [0.95, 1], clamp);
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${navy} 0%, #16203A 100%)`}}>
    <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 28, overflow: 'hidden',
      boxShadow: '0 20px 60px #000a', outline: `5px solid ${gold}`, transform: `scale(${pop})`, background: '#000'}}>
      <Img src={staticFile(src)} style={{width: PW, height: PH, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 24, top: PY + PH - 150, width: PX - 44, color: '#ffffffc0', font: '600 27px/1.3 Arial, sans-serif'}}>Gemini (libre) · sample na tindahan</div>
  </AbsoluteFill>;
};

const PACK = 'Comment PACK o i-tap ang link sa bio';

// v3 opener: real Gemini reply (crop 1080x610), punch-in zoom from frame 0, gold highlights on price and "To order" lines
const Opener = () => {
  const frame = useCurrentFrame();
  const z = interpolate(frame, [0, 8, 48], [1.18, 1.0, 1.04], clamp);
  const h1 = interpolate(frame, [4, 9], [0, 1], clamp);
  const h2 = interpolate(frame, [20, 25], [0, 1], clamp);
  const mark = (top: number, h: number, o: number, left = 56, w = 980) => <div style={{position: 'absolute', left, top, width: w * o, height: h,
    background: '#F59E0B55', borderBottom: `6px solid ${gold}`, borderRadius: 6}} />;
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${navy} 0%, #16203A 100%)`}}>
    <div style={{position: 'absolute', left: 0, top: 640, width: 1080, height: 610, transform: `scale(${z})`, transformOrigin: '50% 40%'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 24, overflow: 'hidden', outline: `6px solid ${gold}`, boxShadow: '0 20px 60px #000a'}}>
        <Img src={staticFile('kwento/ep2-reply-crop.png')} style={{width: 1080, display: 'block'}} /></div>
      {mark(162, 128, h1)}
      {mark(530, 72, h2, 395, 645)}
    </div>
    <div style={{position: 'absolute', left: 40, top: 1335, color: '#ffffffc0', font: '600 30px/1.3 Arial, sans-serif'}}>Gemini (libre) · sample na tindahan</div>
  </AbsoluteFill>;
};

const CUES: Cue[] = [
  [0, 2.2, 'ALING MAY: TITO, TATLUMPUNG "HM PO?"'],
  [2.2, 3.1, 'ALING MAY: NGAYONG ARAW.'],
  [3.1, 4.5, 'ALING MAY: SINAGOT KO LAHAT.'],
  [4.5, 6.4, 'ALING MAY: PERO ZERO ORDERS!'],
  [6.4, 8.0, 'TITO: SINAGOT MO NGA,'],
  [8.0, 10.6, 'TITO: PERO HINDI MO SINABI KUNG PAANO UMORDER.'],
  [10.6, 12.4, 'TITO: TANUNGIN NATIN SI AI.'],
  [12.4, 14.7, 'TITO: ILAGAY MO ANG PRESYO, FLAVORS,'],
  [14.7, 16.6, 'TITO: AT PAANO UMORDER.'],
  [16.6, 18.3, 'TITO: TAPOS HUMINGI KA RIN NG FOLLOW-UP'],
  [18.3, 20.3, 'TITO: PARA SA MGA NAG-SEEN LANG.'],
  [20.3, 22.3, 'TITO: TINGNAN MO: MAY PRESYO,'],
  [22.3, 23.5, 'TITO: MAY ISANG STEP,'],
  [23.5, 25.0, 'TITO: MAY FOLLOW-UP BUKAS.'],
  [25.0, 26.9, 'ALING MAY: AY, ANG LINAW!'],
  [26.9, 28.4, "ALING MAY: ISE-SAVE KO 'TO SA QUICK REPLIES."],
  [28.4, 31.3, 'TITO: IKAW, ILANG "HM PO?"'],
  [31.3, 33.3, 'TITO: ANG NATANGGAP MO NGAYONG LINGGO?'],
  [33.3, 34.6, 'TITO: I-TYPE ANG NUMBER.'],
  [34.6, 37.8, 'TITO: LIBRENG PROMPT PACK? COMMENT PACK.'],
  [37.8, 40.0, 'TITO: NEXT EPISODE: TINANONG SI MIA,'],
  [40.0, 41.9, 'TITO: MAGKANO ANG RATE MO?'],
  [41.9, 43.0, 'TITO: NATULALA SIYA.'],
];

export const KwentoEp2: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(S) - 9, f(S)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>
    <Seq a={1.6} b={6.4}><Clip src="kwento/aling-may-worried.mp4" offset={2.6} /></Seq>
    {/* v3 (Dec 11): moving result-first open. EP1 still lost viewers at 0:01 and FB only 48/240 reached 3 s, so frame 0 moves and the key lines are big + highlighted */}
    <Seq a={0} b={1.6}><Opener /></Seq>
    <Seq a={6.4} b={12.4}><Clip src="fri/chibi-point.mp4" offset={0.3} /></Seq>
    <Seq a={12.4} b={20.3}><Shot src="kwento/ep2-rec-prompt.png" /></Seq>
    <Seq a={20.3} b={23.5}><Shot src="kwento/ep2-rec-reply.png" /></Seq>
    <Seq a={23.5} b={25.0}><Shot src="kwento/ep2-rec-followup.png" /></Seq>
    <Seq a={25.0} b={28.4}><Clip src="kwento/aling-may-delighted.mp4" offset={3.0} /></Seq>
    <Seq a={28.4} b={34.6}><Clip src="kwento/aling-may-pointing.mp4" offset={1.0} /></Seq>
    <Seq a={34.6} b={S}><Clip src="fri/chibi-cta.mp4" /></Seq>

    <Audio src={staticFile('kwento/ep2-voice.wav')} />

    {/* text sits on her body/stall, never on the face */}
    <Top a={0} b={1.6} top={110}><Line bg={coral} size={92}>30 "HM PO?" · 0 ORDERS 😩</Line><Line bg={gold} c={navy} size={104}>ITO ANG SAGOT 👇</Line><Small>{PACK}</Small></Top>
    <Top a={1.6} b={6.4} top={930}><Line bg={coral} size={110}>30 "HM PO?" · 0 ORDERS 😩</Line><Small>{PACK}</Small></Top>
    <Top a={6.4} b={12.4} top={120}><Line size={92}>SINAGOT MO NGA...</Line><Line bg={teal} size={84}>PERO PAANO UMORDER?</Line></Top>
    <Top a={12.4} b={25.0} top={130}><Line bg={gold} c={navy} size={84}>PRESYO + 1 STEP</Line><Line size={72}>+ FOLLOW-UP BUKAS</Line></Top>
    <Top a={25.0} b={28.4} top={1260}><Line bg={gold} c={navy} size={100}>SAVED REPLY ✅</Line></Top>
    <Top a={28.4} b={34.6} top={1200}><Line size={84}>IKAW?</Line><Line bg={coral} size={100}>ILAN ANG "HM PO?" MO?</Line></Top>
    <Top a={34.6} b={37.8} top={1080}><Line size={96}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line><Small>o i-tap ang link sa bio</Small></Top>
    <Top a={37.8} b={S} top={1080}><Line size={72}>NEXT EPISODE:</Line><Line bg={coral} size={84}>MAGKANO RATE MO? 💸</Line></Top>

    <Badge />
    <Captions cues={CUES} />
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};
