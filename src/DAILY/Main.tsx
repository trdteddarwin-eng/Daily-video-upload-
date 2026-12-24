import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const GREEN = '#10B981';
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

const useSpring = (delay: number, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

const Card: React.FC<{ w?: number; color?: string; label?: string }> = ({ w = 640, color = BLUE, label = 'OLDEST CARD' }) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 420 260">
    <rect x="6" y="6" width="408" height="248" rx="24" fill={color} stroke={WHITE} strokeWidth="6" />
    <rect x="30" y="50" width="70" height="52" rx="8" fill={ACCENT} stroke={BLACK} strokeWidth="4" />
    <rect x="6" y="120" width="408" height="30" fill={BLACK} opacity="0.35" />
    <text x="30" y="200" fontFamily={FONT} fontSize="30" fill={WHITE}>**** **** **** 2009</text>
    <text x="30" y="236" fontFamily={FONT} fontSize="18" fill={WHITE}>{label}</text>
  </svg>
);

const Scissors: React.FC<{ w?: number; open: number }> = ({ w = 300, open }) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    <g transform={`rotate(${-open} 100 100)`}>
      <path d="M100 100 L185 40" stroke={WHITE} strokeWidth="12" strokeLinecap="round" />
      <circle cx="40" cy="160" r="22" fill="none" stroke={RED} strokeWidth="10" />
    </g>
    <g transform={`rotate(${open} 100 100)`}>
      <path d="M100 100 L185 160" stroke={WHITE} strokeWidth="12" strokeLinecap="round" />
      <circle cx="40" cy="40" r="22" fill="none" stroke={RED} strokeWidth="10" />
    </g>
    <circle cx="100" cy="100" r="9" fill={ACCENT} />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cardIn = useSpring(0);
  const open = 8 + Math.abs(Math.sin(frame * 0.12)) * 22;
  const stamp = useSpring(110, 8);
  const drop = interpolate(frame, [60, 150], [0, 100], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 60 }}>
        <p style={headline(60, ACCENT)}>Thinking of closing it?</p>
        <div style={{ position: 'relative', transform: `translateY(${(1 - cardIn) * 300}px)` }}>
          <Card />
          <div style={{ position: 'absolute', right: -60, top: -150, transform: 'rotate(100deg)' }}>
            <Scissors open={open} />
          </div>
        </div>
        <div style={{ transform: `scale(${stamp}) rotate(-6deg)` }}>
          <p style={headline(80, RED)}>Don't cut it</p>
        </div>
        <p style={{ ...headline(46, WHITE), opacity: interpolate(frame, [60, 90], [0, 1], clamp) }}>
          Score drop: up to -{Math.round(drop)} pts
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cardIn = useSpring(0);
  const pie = interpolate(frame, [40, 110], [0, 0.15], clamp);
  const years = Math.round(interpolate(frame, [30, 150], [0, 17], clamp));
  const R = 120;
  const C = 2 * Math.PI * R;
  const tag = useSpring(20, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 60 }}>
        <p style={headline(64, BLACK)}>Number one: age</p>
        <div style={{ transform: `scale(${cardIn})` }}>
          <Card w={560} />
        </div>
        <div style={{ transform: `scale(${tag})` }}>
          <p style={headline(52, ACCENT)}>{years} years old</p>
        </div>
        <svg width="320" height="320" viewBox="0 0 320 320">
          <circle cx="160" cy="160" r={R} fill="none" stroke="#D1D5DB" strokeWidth="44" />
          <circle cx="160" cy="160" r={R} fill="none" stroke={ACCENT} strokeWidth="44"
            strokeDasharray={`${C * pie} ${C}`} transform="rotate(-90 160 160)" />
          <text x="160" y="176" textAnchor="middle" fontFamily={FONT} fontSize="56" fill={BLACK}>
            {Math.round(pie * 100)}%
          </text>
        </svg>
        <p style={headline(36, BLACK)}>of your FICO score</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const slide = useSpring(0);
  const limit = interpolate(frame, [70, 120], [10000, 5000], clamp);
  const util = Math.round((2000 / limit) * 100);
  const needle = interpolate(util, [0, 100], [-90, 90], clamp);
  const barW = (limit / 10000) * 760;
  const utilColor = util > 30 ? RED : GREEN;
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 56, transform: `translateY(${(1 - slide) * 200}px)` }}>
        <p style={headline(64, ACCENT)}>Number two: limit</p>
        <p style={headline(40, WHITE)}>Total credit limit</p>
        <div style={{ width: 800, height: 70, background: '#2A2A2A', borderRadius: 35, padding: 20, boxSizing: 'border-box' }}>
          <div style={{ width: barW, height: 30, background: BLUE, borderRadius: 15 }} />
        </div>
        <p style={headline(56, WHITE)}>${Math.round(limit).toLocaleString()}</p>
        <svg width="560" height="320" viewBox="0 0 400 230">
          <path d="M40 200 A160 160 0 0 1 360 200" fill="none" stroke="#2A2A2A" strokeWidth="36" />
          <path d="M40 200 A160 160 0 0 1 120 61" fill="none" stroke={GREEN} strokeWidth="36" />
          <path d="M120 61 A160 160 0 0 1 360 200" fill="none" stroke={RED} strokeWidth="36" opacity="0.7" />
          <g transform={`rotate(${needle} 200 200)`}>
            <path d="M200 200 L200 70" stroke={WHITE} strokeWidth="10" strokeLinecap="round" />
          </g>
          <circle cx="200" cy="200" r="14" fill={ACCENT} />
        </svg>
        <p style={headline(52, utilColor)}>Utilization {util}%</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Car: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 320 160">
    <path d="M20 100 L40 70 L90 50 L200 50 L255 75 L300 90 L305 120 L20 120 Z" fill={BLUE} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M100 58 L195 58 L235 78 L95 78 Z" fill="#BFDBFE" stroke={BLACK} strokeWidth="4" />
    <circle cx="80" cy="122" r="26" fill={BLACK} />
    <circle cx="80" cy="122" r="10" fill={WHITE} />
    <circle cx="245" cy="122" r="26" fill={BLACK} />
    <circle cx="245" cy="122" r="10" fill={WHITE} />
  </svg>
);

const Dial: React.FC<{ score: number; color: string }> = ({ score, color }) => (
  <svg width="300" height="230" viewBox="0 0 200 150">
    <path d="M20 120 A80 80 0 0 1 180 120" fill="none" stroke="#D1D5DB" strokeWidth="22" />
    <path d="M20 120 A80 80 0 0 1 180 120" fill="none" stroke={color} strokeWidth="22"
      strokeDasharray={`${((score - 300) / 550) * 251} 251`} />
    <text x="100" y="118" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={BLACK}>{score}</text>
  </svg>
);

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const carIn = useSpring(0);
  const second = useSpring(50, 10);
  const interest = Math.round(interpolate(frame, [100, 180], [0, 3000], clamp));
  const drive = interpolate(frame, [0, 40], [-500, 0], clamp);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(56, BLACK)}>$25K car loan</p>
        <div style={{ transform: `translateX(${drive}px) scale(${carIn})` }}>
          <Car />
        </div>
        <div style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
          <Dial score={760} color={GREEN} />
          <p style={headline(60, BLACK)}>→</p>
          <div style={{ transform: `scale(${second})` }}>
            <Dial score={660} color={RED} />
          </div>
        </div>
        <p style={headline(44, BLACK)}>Extra interest</p>
        <p style={headline(100, RED)}>+${interest.toLocaleString()}</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cardIn = useSpring(0);
  const charge = useSpring(40, 9);
  const toggle = interpolate(frame, [100, 125], [0, 1], clamp);
  const check = useSpring(130, 8);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 56 }}>
        <p style={headline(60, ACCENT)}>Keep it alive</p>
        <div style={{ transform: `scale(${cardIn})` }}>
          <Card w={560} label="STILL OPEN" />
        </div>
        <div style={{ transform: `scale(${charge})`, display: 'flex', gap: 24, alignItems: 'center' }}>
          <svg width="110" height="110" viewBox="0 0 100 100">
            <rect x="8" y="14" width="84" height="60" rx="8" fill={RED} stroke={WHITE} strokeWidth="5" />
            <path d="M42 30 L66 44 L42 58 Z" fill={WHITE} />
            <rect x="32" y="82" width="36" height="8" rx="4" fill={WHITE} />
          </svg>
          <p style={headline(44, WHITE)}>One $12 charge</p>
        </div>
        <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
          <p style={headline(44, WHITE)}>Autopay</p>
          <div style={{ width: 160, height: 80, borderRadius: 40, background: toggle > 0.5 ? GREEN : '#444', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 8, left: 8 + toggle * 80, width: 64, height: 64, borderRadius: 32, background: WHITE }} />
          </div>
        </div>
        <div style={{ transform: `scale(${check})` }}>
          <svg width="150" height="150" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="44" fill={GREEN} stroke={WHITE} strokeWidth="5" />
            <path d="M28 52 L44 68 L74 34" fill="none" stroke={WHITE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cardIn = useSpring(0);
  const fee = useSpring(20, 9);
  const strike = interpolate(frame, [70, 100], [0, 1], clamp);
  const shield = useSpring(110, 9);
  const cta = useSpring(150, 10);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(50, BLACK)}>Annual fee? Downgrade</p>
        <div style={{ position: 'relative', transform: `scale(${cardIn})` }}>
          <Card w={540} label="FREE VERSION" />
          <div style={{ position: 'absolute', top: -60, right: -40, transform: `scale(${fee}) rotate(10deg)` }}>
            <svg width="260" height="150" viewBox="0 0 220 120">
              <path d="M10 60 L45 15 H205 V105 H45 Z" fill={ACCENT} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
              <circle cx="48" cy="60" r="9" fill={BLACK} />
              <text x="125" y="72" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK}>FEE</text>
              <path d="M30 100 L200 25" stroke={RED} strokeWidth="10" strokeLinecap="round" strokeDasharray={`${strike * 190} 190`} />
            </svg>
          </div>
        </div>
        <p style={headline(40, BLACK)}>Keep the age. Lose the fee.</p>
        <div style={{ transform: `scale(${shield})` }}>
          <svg width="240" height="280" viewBox="0 0 200 230">
            <path d="M100 8 L185 40 V110 C185 165 145 205 100 222 C55 205 15 165 15 110 V40 Z" fill={BLUE} stroke={BLACK} strokeWidth="7" strokeLinejoin="round" />
            <path d="M60 112 L90 142 L145 78" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ transform: `scale(${cta})` }}>
          <p style={headline(52, ACCENT)}>Don't cut it</p>
          <p style={{ ...headline(40, BLACK), marginTop: 14 }}>Follow for daily money moves</p>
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
