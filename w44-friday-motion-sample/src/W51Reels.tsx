import React from 'react';
import {Audio, Video} from '@remotion/media';
import {AbsoluteFill, Composition, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// W51 (Dec 14–18, 2026) screen-demo reels, built from WedEp5Reel.
// Mon: Legit Check Lunes, 13th month scam (Jeff's Gemini phone recording, Dec 9; "Upgrade" visible = free account; profile photo blurred).
// Fri: Claude sa Tagalog EP1, customer reply (Jeff's Claude app recording, Dec 9; "What's cooking, Jeff?" and the notify pop-up skipped; says "kasama si Claude", not "libre").
// Finn AI voice (Google AI Studio), -14 LUFS, captions timed to whisper segments. PACK on screen in the first 3 s, said at the end.

const FPS = 30;
const navy = '#0A0F1E';
const gold = '#F59E0B';
const teal = '#0D9488';
const coral = '#F2545B';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (s: number) => Math.round(s * FPS);
const useT = () => useCurrentFrame() / FPS;
const bg = {background: `linear-gradient(180deg, ${navy} 0%, #16203A 100%)`};
const PH = 1140, PW = Math.round(PH * 720 / 1560), PX = (1080 - PW) / 2, PY = 420; // phone recording card

type Cue = [number, number, string];

const Captions = ({cues}: {cues: Cue[]}) => {
  const t = useT();
  const cue = cues.find(([a, b]) => t >= a && t < b);
  if (!cue) return null;
  const o = cue[0] === 0 ? 1 : interpolate((t - cue[0]) * FPS, [0, 3], [0, 1], clamp);
  return <div style={{position: 'absolute', left: 60, right: 60, top: 1600, display: 'flex', justifyContent: 'center'}}>
    <div style={{backgroundColor: '#0A0F1Ee6', borderRadius: 14, padding: '14px 26px', color: '#fff',
      font: '900 48px/1.15 Arial, sans-serif', textAlign: 'center', opacity: o}}>{cue[2]}</div>
  </div>;
};

const Line = ({c = '#fff', bg: b = navy, size = 92, children}: {c?: string; bg?: string; size?: number; children: React.ReactNode}) =>
  <div style={{background: b, color: c, padding: '8px 28px 2px', borderRadius: 14, font: `${size}px/1.05 'Bebas Neue', Impact, sans-serif`,
    letterSpacing: 1, textAlign: 'center', boxShadow: '0 8px 24px #0005'}}>{children}</div>;

const Small = ({children}: {children: React.ReactNode}) =>
  <div style={{background: '#ffffff', color: navy, padding: '8px 22px', borderRadius: 30, font: '800 38px Arial, sans-serif'}}>{children}</div>;

const Top = ({a, b, top = 100, children}: {a: number; b: number; top?: number; children: React.ReactNode}) => {
  const t = useT();
  if (t < a || t >= b) return null;
  const o = a === 0 ? interpolate(t, [b - 0.15, b], [1, 0], clamp) : interpolate(t, [a, a + 0.2, b - 0.15, b], [0, 1, 1, 0], clamp);
  const y = a === 0 ? 0 : interpolate(t, [a, a + 0.25], [24, 0], clamp);
  return <div style={{position: 'absolute', left: 40, right: 40, top, opacity: o, transform: `translateY(${y}px)`,
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12}}>{children}</div>;
};

const Label = ({children}: {children: React.ReactNode}) =>
  <div style={{position: 'absolute', left: 24, top: PY + PH - 150, width: PX - 44, color: '#ffffffc0', font: '600 27px/1.3 Arial, sans-serif'}}>{children}</div>;

const Card = ({children}: {children: React.ReactNode}) => {
  const frame = useCurrentFrame();
  const pop = interpolate(frame, [0, 6], [0.95, 1], clamp);
  return <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, borderRadius: 28, overflow: 'hidden',
    boxShadow: '0 20px 60px #000a', outline: `5px solid ${gold}`, transform: `scale(${pop})`, background: '#000'}}>{children}</div>;
};

// whole phone screen, no crop, no zoom
const Shot = ({src, label}: {src: string; label: string}) =>
  <AbsoluteFill style={bg}><Card><Img src={staticFile(src)} style={{width: PW, height: PH, display: 'block'}} /></Card><Label>{label}</Label></AbsoluteFill>;

const ScreenVid = ({src, start, rate = 1, label}: {src: string; start: number; rate?: number; label: string}) =>
  <AbsoluteFill style={bg}><Card>
    <Video src={staticFile(src)} muted trimBefore={f(start)} playbackRate={rate} style={{width: PW, height: PH, display: 'block'}} />
  </Card><Label>{label}</Label></AbsoluteFill>;

const ChibiClip = ({src, offset = 0}: {src: string; offset?: number}) =>
  <AbsoluteFill>
    <Video src={staticFile(src)} muted trimBefore={f(offset)} style={{width: 1080, height: 1920, objectFit: 'cover'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0000 70%, #0A0F1E99 100%)'}} />
  </AbsoluteFill>;

const HookInset = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const sp = Math.max(0.85, spring({frame, fps, config: {damping: 12, stiffness: 150}}));
  return <div style={{position: 'absolute', right: 34, top: 1250, width: 220, height: 220, borderRadius: '50%', overflow: 'hidden',
    border: `6px solid ${gold}`, boxShadow: '0 16px 40px #000a', transform: `scale(${sp})`}}>
    <Video src={staticFile('fri/chibi-point.mp4')} muted style={{width: 420, height: 747, objectFit: 'cover', marginLeft: -100, marginTop: -200}} />
  </div>;
};

const Badge = ({text}: {text: string}) =>
  <div style={{position: 'absolute', left: 40, top: 40, background: gold, color: navy, borderRadius: 10,
    padding: '6px 18px 2px', font: "40px/1 'Bebas Neue', Impact, sans-serif", letterSpacing: 2}}>{text}</div>;

const Seq = ({a, b, children}: {a: number; b: number; children: React.ReactNode}) =>
  <Sequence from={f(a)} durationInFrames={f(b) - f(a)}>{children}</Sequence>;

const Shell = ({seconds, children}: {seconds: number; children: React.ReactNode}) => {
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [f(seconds) - 9, f(seconds)], [1, 0], clamp);
  return <AbsoluteFill style={{backgroundColor: navy}}>
    <style>{`@font-face{font-family:'Bebas Neue';src:url(${staticFile('fri/BebasNeue-Regular.ttf')})}`}</style>
    {children}
    <AbsoluteFill style={{backgroundColor: navy, opacity: 1 - fadeOut}} />
  </AbsoluteFill>;
};

const PACK = 'Comment PACK o i-tap ang link sa bio';

// ---------- Mon: 13th month scam ----------
const MON_S = 39.4;
const MON_CUES: Cue[] = [
  [0, 3.6, 'MAY TEXT NA I-CLICK DAW ANG LINK PARA MA-RELEASE ANG 13TH MONTH MO?'],
  [3.6, 5.1, "SCAM 'YAN."],
  [5.1, 7.4, "TINANONG KO SI GEMINI, 'YUNG LIBRE."],
  [7.4, 11.6, 'PINASTE KO ANG MESSAGE, TAPOS TINANONG KO: ANO ANG RED FLAGS,'],
  [11.6, 13.0, 'AT ANO ANG TAMANG GAWIN?'],
  [13.0, 15.5, 'SAGOT NIYA: HUWAG I-CLICK ANG LINK.'],
  [15.5, 19.3, 'HUWAG IBIGAY ANG BANK DETAILS, PASSWORD O OTP.'],
  [19.3, 22.4, 'HINDI KAILANGANG I-CLAIM ANG 13TH MONTH SA LINK.'],
  [22.4, 24.4, "DIRETSO 'YAN SA PAYROLL ACCOUNT MO."],
  [24.4, 27.0, 'TAWAGAN ANG HR SA NUMBER NA ALAM MO.'],
  [27.0, 30.3, 'AT I-REPORT SA CICC, 1326.'],
  [30.3, 34.4, 'LIBRENG PROMPT PACK? COMMENT PACK, O I-TAP ANG LINK SA BIO.'],
  [34.4, 36.6, 'IKAW, NAKATANGGAP KA NA BA NG GANITO?'],
  [36.6, 38.6, 'OO, O HINDI PA?'],
];
const GLABEL = 'Gemini (libre) · sample na message';

export const W51MonReel: React.FC = () => <Shell seconds={MON_S}>
  <Seq a={0} b={5.1}><Shot src="w51mon/f26.png" label={GLABEL} /></Seq>
  <Seq a={0} b={5.1}><HookInset /></Seq>
  <Seq a={5.1} b={7.4}><ChibiClip src="fri/chibi-surprised.mp4" /></Seq>
  <Seq a={7.4} b={13.0}><ScreenVid src="w51mon/screen.mp4" start={2.5} label={GLABEL} /></Seq>
  <Seq a={13.0} b={19.3}><Shot src="w51mon/f6.png" label={GLABEL} /></Seq>
  <Seq a={19.3} b={24.4}><Shot src="w51mon/f8.png" label={GLABEL} /></Seq>
  <Seq a={24.4} b={30.3}><ChibiClip src="fri/chibi-point.mp4" offset={0.5} /></Seq>
  <Seq a={30.3} b={MON_S}><ChibiClip src="fri/chibi-cta.mp4" /></Seq>

  <Audio src={staticFile('w51mon/voice.wav')} />

  <Top a={0} b={5.1}><Line bg={coral} size={110}>13TH MONTH SA LINK?</Line><Line bg={gold} c={navy} size={96}>SCAM 'YAN.</Line><Small>{PACK}</Small></Top>
  <Top a={5.1} b={7.4} top={1080}><Line size={96}>TINANONG KO SI GEMINI</Line><Line bg={teal} size={84}>'YUNG LIBRE</Line></Top>
  <Top a={7.4} b={13.0}><Line size={90}>ANG TANONG:</Line><Line bg={gold} c={navy} size={84}>RED FLAGS + TAMANG GAWIN</Line></Top>
  <Top a={13.0} b={19.3}><Line bg={coral} size={90}>HUWAG I-CLICK ANG LINK</Line><Line size={76}>BANK DETAILS · PASSWORD · OTP</Line></Top>
  <Top a={19.3} b={24.4}><Line size={88}>WALANG "CLAIM" SA LINK</Line><Line bg={teal} size={80}>DIRETSO SA PAYROLL MO</Line></Top>
  <Top a={24.4} b={30.3} top={1080}><Line size={96}>TAWAG SA HR</Line><Line bg={gold} c={navy} size={96}>REPORT: CICC 1326</Line></Top>
  <Top a={30.3} b={34.4} top={1080}><Line size={96}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line><Small>o i-tap ang link sa bio</Small></Top>
  <Top a={34.4} b={MON_S} top={1080}><Line size={84}>NAKATANGGAP KA NA?</Line>
    <div style={{display: 'flex', gap: 20}}><Line bg={teal} size={110}>OO</Line><Line bg={coral} size={110}>HINDI PA</Line></div></Top>

  <Badge text="LEGIT CHECK LUNES" />
  <Captions cues={MON_CUES} />
</Shell>;

// ---------- Fri: Claude customer reply ----------
const FRI_S = 34.4;
const FRI_CUES: Cue[] = [
  [0, 3.1, 'CUSTOMER: MAGKANO DELIVERY? KAILAN DARATING?'],
  [3.1, 6.1, 'ITO ANG SAGOT. WALA PANG SAMPUNG SEGUNDO.'],
  [6.1, 7.5, 'KASAMA SI CLAUDE.'],
  [7.5, 10.0, 'IBIGAY MO LANG ANG TOTOONG INFO NG TINDAHAN MO:'],
  [10.0, 14.4, 'DELIVERY ₱80, 2–3 DAYS, BUKAS 9 TO 6.'],
  [14.4, 17.9, 'TAPOS SABIHIN MO: GAMITIN LANG ANG INFO NA BINIGAY KO.'],
  [17.9, 19.7, 'PARA HINDI SIYA MAG-IMBENTO.'],
  [19.7, 23.3, 'AYAN. MAGALANG, MAIKLI, TAGLISH.'],
  [23.3, 25.5, 'PERO IKAW PA RIN ANG MAG-CHECK BAGO I-SEND.'],
  [25.5, 29.0, 'LIBRENG PROMPT PACK? COMMENT PACK, O I-TAP ANG LINK SA BIO.'],
  [29.0, 32.4, 'IKAW, ILANG CUSTOMER ANG SINASAGOT MO ARAW-ARAW?'],
  [32.4, 33.8, 'I-TYPE ANG NUMBER.'],
];
const CLABEL = 'Claude · sample na tindahan';

export const W51FriReel: React.FC = () => <Shell seconds={FRI_S}>
  <Seq a={0} b={6.1}><Shot src="w51fri/f10.png" label={CLABEL} /></Seq>
  <Seq a={0} b={6.1}><HookInset /></Seq>
  <Seq a={6.1} b={14.4}><Shot src="w51fri/f4.png" label={CLABEL} /></Seq>
  <Seq a={14.4} b={19.7}><ChibiClip src="fri/chibi-point.mp4" offset={0.5} /></Seq>
  <Seq a={19.7} b={25.5}><Shot src="w51fri/f10.png" label={CLABEL} /></Seq>
  <Seq a={25.5} b={FRI_S}><ChibiClip src="fri/chibi-cta.mp4" /></Seq>

  <Audio src={staticFile('w51fri/voice.wav')} />

  <Top a={0} b={6.1}><Line bg={gold} c={navy} size={100}>SAGOT SA CUSTOMER</Line><Line bg={coral} size={96}>WALA PANG 10 SEGUNDO</Line><Small>{PACK}</Small></Top>
  <Top a={6.1} b={7.5}><Line size={110}>KASAMA SI CLAUDE</Line></Top>
  <Top a={7.5} b={14.4}><Line size={84}>TOTOONG INFO MO:</Line><Line bg={gold} c={navy} size={80}>₱80 · 2–3 ARAW · 9AM–6PM</Line></Top>
  <Top a={14.4} b={19.7} top={1080}><Line size={92}>"GAMITIN LANG ANG INFO KO"</Line><Line bg={teal} size={84}>PARA HINDI MAG-IMBENTO</Line></Top>
  <Top a={19.7} b={23.3}><Line bg={teal} size={96}>MAGALANG · MAIKLI · TAGLISH</Line></Top>
  <Top a={23.3} b={25.5}><Line bg={coral} size={96}>I-CHECK BAGO I-SEND</Line></Top>
  <Top a={25.5} b={29.0} top={1080}><Line size={96}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line><Small>o i-tap ang link sa bio</Small></Top>
  <Top a={29.0} b={FRI_S} top={1080}><Line size={84}>ILANG CUSTOMER ARAW-ARAW?</Line><Line bg={gold} c={navy} size={96}>I-TYPE ANG NUMBER</Line></Top>

  <Badge text="CLAUDE SA TAGALOG · EP1" />
  <Captions cues={FRI_CUES} />
</Shell>;

// ---------- Wed: DLL (Gemini free, re-take with real MATATAG standards pasted) ----------
const WED_S = 46.2;
const WED_CUES: Cue[] = [
  [0, 2.7, 'BUONG LINGGONG DLL, ISANG PROMPT.'],
  [2.7, 6.5, 'LIMANG ARAW, MAY LAYUNIN, ACTIVITY AT ASSESSMENT.'],
  [6.5, 8.6, "SI GEMINI, 'YUNG LIBRE."],
  [8.6, 15.0, 'GANITO ANG PROMPT: GRADE 6 FILIPINO, 5 ARAW, 40 MINUTO BAWAT ARAW.'],
  [15.0, 20.3, 'ANG SIKRETO: I-PASTE MO ANG TOTOONG COMPETENCY MULA SA MATATAG CURRICULUM GUIDE.'],
  [20.3, 22.8, 'KAPAG WALA, MAG-IIMBENTO ANG AI.'],
  [22.8, 25.7, 'AYAN. MAY ARAW 1 HANGGANG ARAW 5,'],
  [25.7, 27.8, 'MAY ACTIVITY AT MAIKLING QUIZ.'],
  [27.8, 30.7, "PERO DRAFT LANG 'YAN. IKAW PA RIN ANG GURO:"],
  [30.7, 35.0, 'I-CHECK, AYUSIN, AT HUWAG MAGLAGAY NG PANGALAN NG ESTUDYANTE.'],
  [35.3, 40.0, 'LIBRENG PROMPT PACK? COMMENT PACK, O I-TAP ANG LINK SA BIO.'],
  [40.0, 44.2, 'IKAW, ILANG ORAS ANG NAUUBOS MO SA DLL BAWAT LINGGO?'],
  [44.2, 45.8, 'I-TYPE ANG NUMBER.'],
];
const WLABEL = 'Gemini (libre) · sample na klase';

export const W51WedReel: React.FC = () => <Shell seconds={WED_S}>
  <Seq a={0} b={6.5}><Shot src="w51wed/f81.png" label={WLABEL} /></Seq>
  <Seq a={0} b={6.5}><HookInset /></Seq>
  <Seq a={6.5} b={8.6}><ChibiClip src="fri/chibi-surprised.mp4" /></Seq>
  <Seq a={8.6} b={15.0}><ScreenVid src="w51wed/screen.mp4" start={0} label={WLABEL} /></Seq>
  <Seq a={15.0} b={22.8}><Shot src="w51wed/f3.png" label={WLABEL} /></Seq>
  <Seq a={22.8} b={27.8}><ScreenVid src="w51wed/screen.mp4" start={78} rate={4} label={WLABEL + ' · pinabilis'} /></Seq>
  <Seq a={27.8} b={35.3}><ChibiClip src="fri/chibi-point.mp4" offset={0.3} /></Seq>
  <Seq a={35.3} b={40.0}><ChibiClip src="fri/chibi-cta.mp4" /></Seq>
  <Seq a={40.0} b={WED_S}><ChibiClip src="fri/chibi-point.mp4" /></Seq>

  <Audio src={staticFile('w51wed/voice.wav')} />

  <Top a={0} b={6.5}><Line bg={gold} c={navy} size={104}>BUONG LINGGONG DLL</Line><Line bg={teal} size={100}>ISANG PROMPT</Line><Small>{PACK}</Small></Top>
  <Top a={6.5} b={8.6} top={1080}><Line size={96}>SI GEMINI</Line><Line bg={teal} size={84}>'YUNG LIBRE</Line></Top>
  <Top a={8.6} b={15.0}><Line size={84}>ANG PROMPT:</Line><Line bg={gold} c={navy} size={76}>GRADE 6 FILIPINO · 5 ARAW · 40 MIN</Line></Top>
  <Top a={15.0} b={20.3}><Line bg={gold} c={navy} size={84}>I-PASTE ANG TOTOONG</Line><Line size={84}>MATATAG COMPETENCY</Line></Top>
  <Top a={20.3} b={22.8}><Line bg={coral} size={84}>KUNG WALA:</Line><Line size={80}>MAG-IIMBENTO ANG AI</Line></Top>
  <Top a={22.8} b={27.8}><Line size={96}>ARAW 1 → ARAW 5</Line><Line bg={teal} size={84}>ACTIVITY + QUIZ</Line></Top>
  <Top a={27.8} b={30.7} top={1080}><Line size={100}>DRAFT LANG 'YAN</Line><Line bg={gold} c={navy} size={92}>IKAW ANG GURO</Line></Top>
  <Top a={30.7} b={35.3} top={1080}><Line bg={teal} size={92}>I-CHECK · AYUSIN</Line><Line bg={coral} size={76}>WALANG PANGALAN NG ESTUDYANTE</Line></Top>
  <Top a={35.3} b={40.0} top={1080}><Line size={96}>COMMENT:</Line><Line bg={gold} c={navy} size={150}>PACK</Line><Small>o i-tap ang link sa bio</Small></Top>
  <Top a={40.0} b={WED_S} top={1080}><Line size={84}>ILANG ORAS SA DLL?</Line><Line bg={gold} c={navy} size={96}>I-TYPE ANG NUMBER</Line></Top>

  <Badge text="GURO MIYERKULES" />
  <Captions cues={WED_CUES} />
</Shell>;

export const W51Compositions = () => <>
  <Composition id="W51MonReel" component={W51MonReel} durationInFrames={f(MON_S)} fps={FPS} width={1080} height={1920} />
  <Composition id="W51WedReel" component={W51WedReel} durationInFrames={f(WED_S)} fps={FPS} width={1080} height={1920} />
  <Composition id="W51FriReel" component={W51FriReel} durationInFrames={f(FRI_S)} fps={FPS} width={1080} height={1920} />
</>;
