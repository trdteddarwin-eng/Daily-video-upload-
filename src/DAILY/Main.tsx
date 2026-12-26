import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#10B981';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const GOLD = '#F59E0B';
const RED = '#EF4444';
const BLUE = '#3B82F6';
const FONT = '"Arial Black", "Helvetica Neue", Arial, sans-serif';

const headline = (size: number, color: string): React.CSSProperties => ({
  fontFamily: FONT,
  fontSize: size,
  color,
  letterSpacing: '0.15em',
  textTransform: 'uppercase' as const,
  textAlign: 'center' as const,
  margin: 0,
});

const FadeScene: React.FC<{ children: React.ReactNode; bg: string; dur: number }> = ({ children, bg, dur }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, dur - 12, dur], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

const center: React.CSSProperties = {
  justifyContent: 'center', alignItems: 'center', flexDirection: 'column', display: 'flex',
};

const useSpr = (delay: number, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

const CreditCard: React.FC<{ w?: number; color?: string; label?: string }> = ({ w = 620, color = BLUE, label = '$4,000' }) => (
  <svg width={w} height={w * 0.63} viewBox="0 0 320 200">
    <rect x="6" y="6" width="308" height="188" rx="22" fill={color} stroke={WHITE} strokeWidth="6" />
    <rect x="6" y="40" width="308" height="34" fill={BLACK} />
    <rect x="30" y="92" width="52" height="40" rx="8" fill={GOLD} stroke={BLACK} strokeWidth="3" />
    <text x="30" y="168" fontFamily={FONT} fontSize="18" fill={WHITE} letterSpacing="3">4821 •••• •••• 0099</text>
    <text x="290" y="125" textAnchor="end" fontFamily={FONT} fontSize="34" fill={WHITE}>{label}</text>
  </svg>
);

const Meter: React.FC<{ w?: number; pct: number }> = ({ w = 820, pct }) => {
  const col = pct > 30 ? RED : pct > 10 ? GOLD : ACCENT;
  return (
    <svg width={w} height="120" viewBox="0 0 820 120">
      <rect x="10" y="30" width="800" height="60" rx="30" fill="#374151" stroke={WHITE} strokeWidth="5" />
      <rect x="10" y="30" width={Math.max(0, 8 * pct)} height="60" rx="30" fill={col} />
      <text x="410" y="78" textAnchor="middle" fontFamily={FONT} fontSize="38" fill={WHITE}>{Math.round(pct)}% used</text>
    </svg>
  );
};

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const card = useSpr(0);
  const pct = interpolate(frame, [40, 140], [0, 80], clamp);
  const warn = useSpr(120, 8);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 56 }}>
        <p style={headline(56, GOLD)}>You pay in full</p>
        <div style={{ transform: `scale(${card}) rotate(${interpolate(frame, [0, 40], [-8, 0], clamp)}deg)` }}>
          <CreditCard />
        </div>
        <Meter pct={pct} />
        <div style={{ transform: `scale(${warn})` }}>
          <p style={headline(60, RED)}>Looks maxed out?</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Calendar: React.FC<{ w?: number; hi1: number; hi2: number }> = ({ w = 760, hi1, hi2 }) => {
  const cells = Array.from({ length: Math.max(0, Math.floor(28)) }, (_, i) => i + 1);
  return (
    <svg width={w} height={w * 0.85} viewBox="0 0 400 340">
      <rect x="5" y="20" width="390" height="310" rx="16" fill={WHITE} stroke={BLACK} strokeWidth="6" />
      <path d="M5 36 Q5 20 21 20 H379 Q395 20 395 36 V70 H5 Z" fill={RED} stroke={BLACK} strokeWidth="6" />
      <rect x="80" y="4" width="14" height="30" rx="6" fill={BLACK} />
      <rect x="306" y="4" width="14" height="30" rx="6" fill={BLACK} />
      {cells.map((n, i) => {
        const cx = 40 + (i % 7) * 53;
        const cy = 105 + Math.floor(i / 7) * 56;
        const isS = n === 3;
        const isD = n === 24;
        const on = (isS && hi1 > 0) || (isD && hi2 > 0);
        return (
          <g key={n}>
            {on ? <circle cx={cx} cy={cy - 6} r={22 * (isS ? hi1 : hi2)} fill={isS ? GOLD : ACCENT} stroke={BLACK} strokeWidth="3" /> : null}
            <text x={cx} y={cy} textAnchor="middle" fontFamily={FONT} fontSize="18" fill={BLACK}>{n}</text>
          </g>
        );
      })}
    </svg>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cal = useSpr(0);
  const s1 = useSpr(30, 9);
  const s2 = useSpr(110, 9);
  const arrow = interpolate(frame, [60, 120], [0, 1], clamp);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(64, BLACK)}>Number one</p>
        <div style={{ transform: `scale(${cal})` }}>
          <Calendar hi1={s1} hi2={s2} />
        </div>
        <svg width="820" height="90" viewBox="0 0 820 90">
          <line x1="40" y1="45" x2={40 + 700 * arrow} y2="45" stroke={BLACK} strokeWidth="8" strokeLinecap="round" />
          <path d={`M${40 + 700 * arrow} 20 L${70 + 700 * arrow} 45 L${40 + 700 * arrow} 70 Z`} fill={BLACK} />
        </svg>
        <p style={headline(44, GOLD)}>Statement date: reported</p>
        <p style={headline(40, ACCENT)}>Due date: ~3 weeks later</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const pct = interpolate(frame, [30, 160], [80, 8], clamp);
  const slice = interpolate(frame, [20, 100], [0, 0.3], clamp);
  const ang = slice * Math.PI * 2;
  const x = 150 + 120 * Math.sin(ang);
  const y = 150 - 120 * Math.cos(ang);
  const big = slice > 0.5 ? 1 : 0;
  const pop = useSpr(150, 9);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(64, WHITE)}>Number two</p>
        <svg width="520" height="520" viewBox="0 0 300 300">
          <circle cx="150" cy="150" r="120" fill="#374151" stroke={WHITE} strokeWidth="5" />
          <path d={`M150 150 L150 30 A120 120 0 ${big} 1 ${x} ${y} Z`} fill={GOLD} stroke={WHITE} strokeWidth="4" />
          <text x="150" y="165" textAnchor="middle" fontFamily={FONT} fontSize="46" fill={WHITE}>30%</text>
        </svg>
        <p style={headline(40, WHITE)}>of your score: amounts owed</p>
        <Meter pct={pct} />
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(56, ACCENT)}>Aim under 10%</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const card = useSpr(0);
  const coinY = interpolate(frame, [30, 80], [-600, 0], clamp);
  const coinOp = interpolate(frame, [80, 95], [1, 0], clamp);
  const bal = Math.round(interpolate(frame, [80, 150], [4000, 200], clamp));
  const check = useSpr(150, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(64, BLACK)}>Number three</p>
        <p style={headline(44, GOLD)}>Pay 2 days before statement</p>
        <div style={{ position: 'relative', transform: `scale(${card})` }}>
          <CreditCard color={ACCENT} label={`$${bal.toLocaleString()}`} />
          <div style={{ position: 'absolute', left: 230, top: -260, transform: `translateY(${coinY}px)`, opacity: coinOp }}>
            <svg width="170" height="170" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="54" fill={GOLD} stroke={BLACK} strokeWidth="6" />
              <text x="60" y="72" textAnchor="middle" fontFamily={FONT} fontSize="28" fill={BLACK}>PAY</text>
            </svg>
          </div>
        </div>
        <Meter pct={interpolate(frame, [80, 150], [80, 4], clamp)} />
        <div style={{ transform: `scale(${check})` }}>
          <p style={headline(52, ACCENT)}>Bureaus see $200</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Dial: React.FC<{ score: number }> = ({ score }) => {
  const t = (score - 600) / 250;
  const a = Math.PI * (1 - t);
  const nx = 200 + 130 * Math.cos(a);
  const ny = 220 - 130 * Math.sin(a);
  return (
    <svg width="760" height="460" viewBox="0 0 400 240">
      <path d="M40 220 A160 160 0 0 1 360 220" fill="none" stroke={RED} strokeWidth="26" strokeLinecap="round" />
      <path d="M120 82 A160 160 0 0 1 280 82" fill="none" stroke={GOLD} strokeWidth="26" />
      <path d="M290 90 A160 160 0 0 1 360 220" fill="none" stroke={ACCENT} strokeWidth="26" strokeLinecap="round" />
      <line x1="200" y1="220" x2={nx} y2={ny} stroke={WHITE} strokeWidth="8" strokeLinecap="round" />
      <circle cx="200" cy="220" r="14" fill={WHITE} />
    </svg>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const score = Math.round(interpolate(frame, [20, 140], [680, 720], clamp));
  const car = useSpr(110, 9);
  const home = useSpr(130, 9);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(56, GOLD)}>Score payoff</p>
        <Dial score={score} />
        <p style={headline(110, ACCENT)}>{score}</p>
        <div style={{ ...center, flexDirection: 'row', gap: 60 }}>
          <div style={{ transform: `scale(${car})` }}>
            <svg width="360" height="190" viewBox="0 0 300 160">
              <path d="M20 110 V80 L70 70 L100 30 H190 L225 70 L280 80 V110 Z" fill={BLUE} stroke={WHITE} strokeWidth="6" strokeLinejoin="round" />
              <path d="M108 40 H185 L210 70 H90 Z" fill={WHITE} />
              <circle cx="75" cy="115" r="26" fill={BLACK} stroke={WHITE} strokeWidth="6" />
              <circle cx="225" cy="115" r="26" fill={BLACK} stroke={WHITE} strokeWidth="6" />
            </svg>
          </div>
          <div style={{ transform: `scale(${home})` }}>
            <svg width="300" height="270" viewBox="0 0 300 270">
              <path d="M150 15 L285 120 H15 Z" fill={RED} stroke={WHITE} strokeWidth="7" strokeLinejoin="round" />
              <rect x="40" y="120" width="220" height="140" fill={BLUE} stroke={WHITE} strokeWidth="7" />
              <rect x="125" y="170" width="50" height="90" rx="6" fill={GOLD} stroke={BLACK} strokeWidth="5" />
            </svg>
          </div>
        </div>
        <p style={headline(44, WHITE)}>Better loan rates</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const phone = useSpr(0);
  const cta = useSpr(150, 9);
  const items = ['Find statement date', 'Pay 2 days before', 'Still pay in full by due date'];
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(60, BLACK)}>Your move</p>
        <div style={{ transform: `scale(${phone})` }}>
          <svg width="260" height="440" viewBox="0 0 130 220">
            <rect x="8" y="6" width="114" height="208" rx="20" fill={BLACK} stroke={BLUE} strokeWidth="6" />
            <rect x="20" y="30" width="90" height="150" rx="8" fill={WHITE} />
            <rect x="30" y="50" width="70" height="40" rx="6" fill={ACCENT} />
            <rect x="30" y="104" width="50" height="8" rx="4" fill="#9CA3AF" />
            <rect x="30" y="124" width="70" height="8" rx="4" fill="#9CA3AF" />
            <circle cx="65" cy="198" r="7" fill={WHITE} />
          </svg>
        </div>
        <div style={{ ...center, gap: 28, alignItems: 'flex-start' }}>
          {items.map((t, i) => {
            const s = spring({ frame: frame - (30 + i * 30), fps: 30, config: { damping: 10 } });
            return (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 24, transform: `translateX(${(1 - s) * 400}px)`, opacity: s }}>
                <svg width="64" height="64" viewBox="0 0 64 64">
                  <rect x="4" y="4" width="56" height="56" rx="12" fill={ACCENT} stroke={BLACK} strokeWidth="5" />
                  <path d="M16 34 L28 46 L48 20" fill="none" stroke={WHITE} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p style={{ ...headline(38, BLACK), textAlign: 'left' }}>{t}</p>
              </div>
            );
          })}
        </div>
        <div style={{ transform: `scale(${cta})` }}>
          <p style={headline(48, ACCENT)}>Follow for daily money moves</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

export default function DAILY() {
  return (
    <AbsoluteFill style={{ background: BG_DARK }}>
      <Series>
        <Series.Sequence durationInFrames={225}><Scene1 /></Series.Sequence>
        <Series.Sequence durationInFrames={225}><Scene2 /></Series.Sequence>
        <Series.Sequence durationInFrames={225}><Scene3 /></Series.Sequence>
        <Series.Sequence durationInFrames={225}><Scene4 /></Series.Sequence>
        <Series.Sequence durationInFrames={225}><Scene5 /></Series.Sequence>
        <Series.Sequence durationInFrames={225}><Scene6 /></Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
}
