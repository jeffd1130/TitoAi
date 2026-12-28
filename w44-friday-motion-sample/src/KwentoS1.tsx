import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';

// Tito AI Kwento Season 1 "Ang Sikreto ni Mia", Parts 1 and 2 (drafts, Dec 28, 2026).
// Clips: Flow Veo 3.1 Lite from Nano Banana 3 stills (notes in handoff/flow/s1-*.md), slowed with interpolated frames.
// Voices: AI Studio (Mia = Nika, Lillie = Sola, Aling May = Jori, Tito = Finn), -14 LUFS.
// Gemini card in Part 2: exact text of a real free Gemini run (content/2027-W01/04-sun-kwento-s1p2/raw/gemini-output.md).

const FPS = 30;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;
type Cue = [number, number, string];
export const S1P1_S = 31.6;
export const S1P2_S = 54.6;
const COLORS: Record<string, string> = {MIA: gold, LILLIE: '#F9A8D4', NANAY: '#FCA5A5', TITO: '#5EEAD4'};

const Captions = ({cues}: {cues: Cue[]}) => {
  const t = useT();
  const cue = cues.find(([a, b]) => t >= a && t < b);
  if (!cue) return null;
  const i = cue[2].indexOf(': ');
  const name = cue[2].slice(0, i), text = cue[2].slice(i + 2);
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1600, display: 'flex', justifyContent: 'center'}}>
    <div style={{backgroundColor: '#0A0F1Ee6', borderRadius: 14, padding: '14px 26px', color: '#fff', font: '900 48px/1.15 Arial, sans-serif', textAlign: 'center'}}>
      <span style={{color: COLORS[name]}}>{name}: </span>{text}</div>
  </div>;
};

const Line = ({c = '#fff', bg = navy, size = 92, children}: {c?: string; bg?: string; size?: number; children: React.ReactNode}) =>
  <div style={{background: bg, color: c, padding: '8px 28px 2px', borderRadius: 14, font: `${size}px/1.05 'Bebas Neue', Impact, sans-serif`,
    letterSpacing: 1, textAlign: 'center', boxShadow: '0 8px 24px #0005'}}>{children}</div>;
const Small = ({children}: {children: React.ReactNode}) =>
  <div style={{background: '#fff', color: navy, padding: '8px 22px', borderRadius: 30, font: '800 38px Arial, sans-serif', textAlign: 'center'}}>{children}</div>;

const Box = ({a, b, top, children}: {a: number; b: number; top: number; children: React.ReactNode}) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const o = a === 0 ? interpolate(t, [b - 0.15, b], [1, 0], clamp) : interpolate(t, [a, a + 0.2, b - 0.15, b], [0, 1, 1, 0], clamp);
  return <div style={{position: 'absolute', left: 50, right: 50, top, opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>{children}</div>;
};

const Shade = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, #0000 62%, #0A0F1E99 100%)'}} />;
// Plays [from, to] seconds of the clip between a and b (rate worked out from both).
const Clip = ({src, a, b, from, to, z = 1, ox = 50, oy = 30}: {src: string; a: number; b: number; from: number; to: number; z?: number; ox?: number; oy?: number}) =>
  <Sequence from={f(a)} durationInFrames={f(b) - f(a)}><AbsoluteFill style={{overflow: 'hidden'}}>
    <Video src={staticFile(`kwento/${src}`)} muted trimBefore={f(from)} playbackRate={(to - from) / (b - a)}
      style={{width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: `${ox}% ${oy}%`}} /><Shade />
  </AbsoluteFill></Sequence>;
const Still = ({src, a, b, z0, z1, ox = 50, oy = 40}: {src: string; a: number; b: number; z0: number; z1: number; ox?: number; oy?: number}) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const z = interpolate(t, [a, b], [z0, z1], {...clamp, easing: Easing.inOut(Easing.sin)});
  return <AbsoluteFill style={{overflow: 'hidden'}}><Img src={staticFile(`kwento/${src}`)} style={{width: 1080, height: 1920, objectFit: 'cover', transform: `scale(${z})`, transformOrigin: `${ox}% ${oy}%`}} /><Shade /></AbsoluteFill>;
};

const Badge = ({part}: {part: number}) => {
  const o = interpolate(useT(), [2, 2.3], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 40, top: 150, opacity: o, background: gold, color: navy, borderRadius: 10,
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>ANG SIKRETO NI MIA · PART {part}</div>;
};

const Card = ({children, w = 900}: {children: React.ReactNode; w?: number}) =>
  <div style={{width: w, background: '#fff', borderRadius: 26, padding: '28px 34px', color: navy, boxShadow: '0 16px 50px #0008', boxSizing: 'border-box'}}>{children}</div>;

const End = ({a, b, q, next}: {a: number; b: number; q: string; next?: string}) => <>
  <Box a={a} b={b + 1} top={1130}>
    <Line size={80}>{q}</Line>
    <div style={{display: 'flex', gap: 20}}><Line bg={teal} size={84}>OO</Line><Line bg={coral} size={84}>HINDI</Line></div>
  </Box>
  <Box a={a + 1.3} b={b + 1} top={1390}>
    <Line bg={gold} c={navy} size={150}>I-FOLLOW</Line>
    <Line size={62}>PARA MALAMAN ANG SUSUNOD NA MANGYAYARI</Line>
    {next ? <Small>{next}</Small> : null}
  </Box></>;

const Shell = ({s, voice, cues, part, children}: {s: number; voice: string; cues: Cue[]; part: number; children: React.ReactNode}) => {
  const o = interpolate(useT(), [s - 0.25, s], [0, 1], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>
    {children}
    <Audio src={staticFile(voice)} /><Badge part={part} /><Captions cues={cues} />
    <AbsoluteFill style={{backgroundColor: navy, opacity: o}} />
  </AbsoluteFill>;
};

const DRAFT = 'Paano ko sasabihin sa nanay ko na wala na akong trabaho';
const Typing = () => {
  const t = useT();
  if (t < 11 || t >= 17.8) return null;
  const n = t < 15.9 ? interpolate(t, [11.3, 13.6], [0, DRAFT.length], clamp) : interpolate(t, [15.9, 17.1], [DRAFT.length, 0], clamp);
  return <Box a={11} b={17.8} top={1230}><Card>
    <div style={{font: '700 30px Arial, sans-serif', color: '#64748B', marginBottom: 12}}>Ask Gemini</div>
    <div style={{font: '600 46px/1.25 Arial, sans-serif', minHeight: 116}}>{DRAFT.slice(0, Math.round(n))}<span style={{color: teal, opacity: Math.floor(t * 2) % 2 ? 0.2 : 1}}>|</span></div>
  </Card></Box>;
};

const P1: Cue[] = [
  [0.1, 3.4, 'MIA: TATLONG TAON... ISANG EMAIL LANG.'],
  [3.8, 7.75, 'NANAY: ANAK, HANGGANG KATAPUSAN NA LANG ANG BAYAD NI MIGUEL, HA?'],
  [7.95, 10.8, 'MIA: OPO, NAY. AKO NA PO ANG BAHALA.'],
  [13.7, 16.3, 'MIA: PAANO KO SASABIHIN KAY NANAY...'],
  [18.3, 21.1, 'LILLIE: ATE... WALA KA NANG WORK?'],
  [21.9, 25.1, 'MIA: LILLIE... HUWAG NA HUWAG MONG SASABIHIN KAY NANAY.'],
];

export const KwentoS1P1: React.FC = () => <Shell s={S1P1_S} voice="kwento/s1p1-voice.wav" cues={P1} part={1}>
  <Clip src="s1-cry.mp4" a={0} b={3.6} from={0} to={3} />
  <Clip src="s1-slip.mp4" a={3.6} b={7.8} from={0} to={2.4} />
  <Clip src="s1-slip.mp4" a={7.8} b={11} from={5.5} to={6.9} z={1.6} ox={0} oy={25} />
  <Clip src="s1-cry.mp4" a={11} b={17.8} from={3.6} to={7.9} />
  <Clip src="s1-doorway.mp4" a={17.8} b={21.6} from={0.3} to={2.6} z={1.5} ox={92} oy={38} />
  <Clip src="s1-doorway.mp4" a={21.6} b={26} from={3.3} to={6} z={1.1} ox={50} oy={35} />
  <Clip src="s1-doorway.mp4" a={26} b={S1P1_S} from={5.9} to={7.9} />
  <Box a={0} b={3.6} top={1030}><Line bg={coral} size={130}>NATANGGAL SI MIA 💔</Line>
    <Card w={860}><div style={{font: '700 30px Arial, sans-serif', color: '#64748B', marginBottom: 8}}>New email</div>
      <div style={{font: '700 48px/1.2 Arial, sans-serif'}}>“We're ending your contract today.”</div></Card></Box>
  <Box a={4.2} b={7.8} top={1280}><Line bg="#FBCFE8" c={navy} size={84}>BAYAD SA SCHOOL: JAN 31</Line></Box>
  <Box a={9.2} b={11} top={1280}><Line bg={coral} size={104}>HINDI NIYA SINABI.</Line></Box>
  <Typing />
  <End a={26} b={S1P1_S} q="SASABIHIN BA NI LILLIE?" />
</Shell>;

const PROMPT = 'Ilista ang mga ginawa ko sa trabaho bilang malinaw na experience para sa resume. Huwag magdagdag ng hindi ko ginawa: Tatlong taon akong virtual assistant. Sumasagot lang ng email araw-araw, nag-aayos lang ng calendar ng boss ko, nag-e-encode lang ng data sa Google Sheets.';
const OUT = ["Managed and responded to daily emails.", "Organized and maintained the boss's calendar.", 'Encoded data into Google Sheets.'];
const Gemini = () => {
  const t = useT();
  if (t < 21.2 || t >= 30) return null;
  const n = Math.round(interpolate(t, [21.4, 24.9], [0, PROMPT.length], clamp));
  const show = (at: number) => ({opacity: interpolate(t, [at, at + 0.25], [0, 1], clamp), transform: `translateY(${interpolate(t, [at, at + 0.25], [16, 0], clamp)}px)`});
  return <AbsoluteFill style={{background: `linear-gradient(180deg, ${navy} 0%, #16203A 100%)`, alignItems: 'center', paddingTop: 260}}>
    <Card w={960}>
      <div style={{font: '700 30px Arial, sans-serif', color: '#64748B', marginBottom: 12}}>Ang tinype ni Mia</div>
      <div style={{font: '600 38px/1.32 Arial, sans-serif', minHeight: 355}}>{PROMPT.slice(0, n).split(/(\blang\b)/).map((w, i) => w === 'lang' ? <b key={i} style={{color: coral}}>lang</b> : <React.Fragment key={i}>{w}</React.Fragment>)}</div>
    </Card>
    <div style={{height: 36}} />
    <div style={show(25.2)}><Card w={960}>
      <div style={{font: '700 30px Arial, sans-serif', color: teal, marginBottom: 14}}>Ang sagot ni Gemini</div>
      <div style={{font: '800 48px/1.2 Arial, sans-serif', marginBottom: 16}}>Virtual Assistant (3 Years)</div>
      {OUT.map((l, i) => <div key={i} style={{...show(25.8 + i * 0.7), font: '600 42px/1.3 Arial, sans-serif', padding: '9px 0'}}>• {l}</div>)}
    </Card></div>
    <div style={{...show(25.2), color: '#ffffffc0', font: '600 30px Arial, sans-serif', marginTop: 22}}>Totoong Gemini output (libre) · kathang-isip na detalye</div>
  </AbsoluteFill>;
};
const Later = () => {
  const t = useT();
  if (t < 38 || t >= 39.4) return null;
  return <AbsoluteFill style={{background: navy, alignItems: 'center', justifyContent: 'center'}}>
    <div style={{color: '#fff', font: "110px/1.1 'Bebas Neue', Impact, sans-serif", textAlign: 'center', opacity: interpolate(t, [38, 38.2], [0, 1], clamp)}}>MAKALIPAS ANG<br /><span style={{color: gold}}>DALAWANG ARAW</span></div></AbsoluteFill>;
};

const P2: Cue[] = [
  [0.1, 4.0, 'LILLIE: TITO, MAY SIKRETO SI ATE.'],
  [4.2, 6.4, 'TITO: EH KUNG SIKRETO, BAKIT MO SINASABI?'],
  [6.6, 9.0, 'LILLIE: KASI UMIIYAK PO SIYA.'],
  [9.4, 10.9, 'MIA: TATLONG TAON, TITO.'],
  [10.9, 14.7, 'MIA: EMAIL LANG. CALENDAR LANG. ENCODE LANG.'],
  [14.9, 18.8, "TITO: TATLONG TAON 'YUN, MIA. HINDI 'YUN MALIIT."],
  [19.0, 20.6, 'TITO: ISULAT MO LAHAT.'],
  [20.6, 25.0, 'TITO: EMAIL LANG, CALENDAR LANG, ENCODE LANG. LAHAT.'],
  [30.2, 32.1, "MIA: AKO... 'TO?"],
  [32.3, 34.2, "TITO: HINDI 'YAN GAWA NG AI."],
  [34.2, 36.2, 'TITO: IKAW ANG GUMAWA NIYAN.'],
  [36.2, 38.0, 'TITO: ISINULAT LANG NIYA.'],
  [39.7, 44.2, 'MIA: "ARE YOU FREE FOR AN INTERVIEW TOMORROW, 9 PM?"'],
  [44.3, 45.7, 'MIA: MAY INTERVIEW AKO!'],
  [45.8, 48.6, 'NANAY: INTERVIEW? PARA SAAN, ANAK?'],
];

export const KwentoS1P2: React.FC = () => <Shell s={S1P2_S} voice="kwento/s1p2-voice.wav" cues={P2} part={2}>
  <Clip src="s1-lillieyard.mp4" a={0} b={4.1} from={0} to={2.45} z={1.3} ox={48} oy={45} />
  <Clip src="s1-titoyard.mp4" a={4.1} b={6.5} from={2.2} to={3.9} z={1.3} ox={45} oy={35} />
  <Clip src="s1-lillieyard.mp4" a={6.5} b={9.1} from={5.3} to={7.6} />
  <Clip src="s1-bench2.mp4" a={9.1} b={14.8} from={0.6} to={4.1} z={1.45} ox={55} oy={62} />
  <Clip src="s1-bench-titoa.mp4" a={14.8} b={17.2} from={0.05} to={1.1} />
  <Clip src="s1-bench2.mp4" a={17.2} b={18.9} from={1.6} to={2.6} z={1.9} ox={52} oy={66} />
  <Clip src="s1-bench-titob.mp4" a={18.9} b={21.2} from={0} to={0.9} />
  <Gemini />
  <Clip src="s1-bench2.mp4" a={30} b={32.2} from={6.15} to={7} z={1.2} ox={70} oy={62} />
  <Clip src="s1-bench-titob.mp4" a={32.2} b={34.2} from={0} to={0.85} />
  <Clip src="s1-bench2.mp4" a={34.2} b={36.2} from={7} to={7.9} z={1.1} ox={75} oy={55} />
  <Clip src="s1-bench-titoa.mp4" a={36.2} b={38} from={0.05} to={0.85} />
  <Later />
  <Clip src="s1-end.mp4" a={39.4} b={45.7} from={0} to={3} />
  <Clip src="s1-end.mp4" a={45.7} b={48.7} from={3} to={4.7} />
  <Clip src="s1-end.mp4" a={48.7} b={S1P2_S} from={4.9} to={7.4} />
  <Box a={0} b={4.1} top={1200}><Line bg={coral} size={120}>MAY SIKRETO SI ATE 🤫</Line><Small>Natanggal si Mia. Hindi alam ni Nanay.</Small></Box>
  <Box a={11} b={14.8} top={1290}><Line bg={gold} c={navy} size={120}>PURO “LANG”</Line></Box>
  <Box a={34.2} b={38} top={1290}><Line bg={gold} c={navy} size={104}>IKAW ANG GUMAWA NIYAN.</Line></Box>
  <Box a={39.6} b={45.6} top={1230}><Card w={860}><div style={{font: '700 30px Arial, sans-serif', color: '#64748B', marginBottom: 8}}>New message</div>
    <div style={{font: '700 46px/1.2 Arial, sans-serif'}}>Are you free for an interview tomorrow, 9 PM?</div></Card></Box>
  <End a={49} b={S1P2_S} q="AAMIN NA BA SI MIA?" next="Part 3 · Abangan" />
</Shell>;
