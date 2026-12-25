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

const House: React.FC<{ w?: number; color?: string }> = ({ w = 520, color = BLUE }) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 300 270">
    <path d="M150 15 L285 120 H15 Z" fill={RED} stroke={WHITE} strokeWidth="7" strokeLinejoin="round" />
    <rect x="40" y="120" width="220" height="140" fill={color} stroke={WHITE} strokeWidth="7" />
    <rect x="125" y="170" width="50" height="90" rx="6" fill={GOLD} stroke={BLACK} strokeWidth="5" />
    <rect x="62" y="150" width="40" height="40" fill={WHITE} stroke={BLACK} strokeWidth="5" />
    <rect x="198" y="150" width="40" height="40" fill={WHITE} stroke={BLACK} strokeWidth="5" />
    <rect x="205" y="40" width="26" height="55" fill={color} stroke={WHITE} strokeWidth="5" />
  </svg>
);

const Coin: React.FC<{ w?: number; label?: string }> = ({ w = 160, label = '$500' }) => (
  <svg width={w} height={w} viewBox="0 0 120 120">
    <circle cx="60" cy="60" r="54" fill={GOLD} stroke={BLACK} strokeWidth="6" />
    <circle cx="60" cy="60" r="40" fill="none" stroke={BLACK} strokeWidth="3" />
    <text x="60" y="72" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK}>{label}</text>
  </svg>
);

const Piggy: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <ellipse cx="140" cy="130" rx="105" ry="75" fill="#F9A8D4" stroke={BLACK} strokeWidth="7" />
    <path d="M65 75 L80 35 L110 65 Z" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="248" cy="135" rx="32" ry="26" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
    <circle cx="240" cy="132" r="4" fill={BLACK} />
    <circle cx="258" cy="132" r="4" fill={BLACK} />
    <circle cx="205" cy="105" r="8" fill={BLACK} />
    <rect x="95" y="196" width="26" height="36" rx="6" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
    <rect x="165" y="196" width="26" height="36" rx="6" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
    <rect x="115" y="62" width="50" height="9" rx="4" fill={BLACK} />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const houseIn = useSpr(0);
  const coinY = interpolate(frame, [20, 80], [-500, 80], clamp);
  const coinOp = interpolate(frame, [70, 90], [1, 0], clamp);
  const tag = useSpr(60, 9);
  const lost = Math.round(interpolate(frame, [90, 190], [0, 35000], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(56, GOLD)}>Extra $500 a month</p>
        <div style={{ position: 'relative', transform: `scale(${houseIn})` }}>
          <House />
          <div style={{ position: 'absolute', left: 180, top: -300, transform: `translateY(${coinY}px)`, opacity: coinOp }}>
            <Coin />
          </div>
          <div style={{ position: 'absolute', right: -70, top: -40, transform: `scale(${tag}) rotate(8deg)` }}>
            <p style={{ ...headline(64, BLACK), background: GOLD, padding: '10px 24px', borderRadius: 16 }}>4%</p>
          </div>
        </div>
        <p style={{ ...headline(78, RED), opacity: interpolate(frame, [90, 110], [0, 1], clamp) }}>
          -${lost.toLocaleString()}
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const houseIn = useSpr(0);
  const badge = useSpr(30, 8);
  const bar = interpolate(frame, [60, 150], [0, 1], clamp);
  const pct = (4 * bar).toFixed(1);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 56 }}>
        <p style={headline(64, BLACK)}>Number one</p>
        <div style={{ transform: `scale(${houseIn})` }}>
          <House w={460} />
        </div>
        <div style={{ transform: `scale(${badge})` }}>
          <p style={headline(56, ACCENT)}>Guaranteed {pct}% return</p>
        </div>
        <svg width="800" height="90" viewBox="0 0 800 90">
          <rect x="0" y="20" width="800" height="50" rx="25" fill="#D1D5DB" />
          <rect x="0" y="20" width={800 * 0.4 * bar} height="50" rx="25" fill={BLUE} />
        </svg>
        <p style={headline(40, BLACK)}>Your extra cash earns your rate</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const pig = useSpr(0);
  const g4 = interpolate(frame, [30, 110], [0, 1], clamp);
  const g7 = interpolate(frame, [50, 140], [0, 1], clamp);
  const total = Math.round(interpolate(frame, [60, 170], [0, 158], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(64, WHITE)}>Number two</p>
        <div style={{ transform: `scale(${pig})` }}>
          <Piggy />
        </div>
        <svg width="800" height="520" viewBox="0 0 800 520">
          <line x1="40" y1="480" x2="760" y2="480" stroke={WHITE} strokeWidth="6" />
          <rect x="140" y={480 - 200 * g4} width="200" height={200 * g4} fill={BLUE} stroke={WHITE} strokeWidth="5" />
          <rect x="460" y={480 - 350 * g7} width="200" height={350 * g7} fill={ACCENT} stroke={WHITE} strokeWidth="5" />
          <text x="240" y="515" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={WHITE}>4%</text>
          <text x="560" y="515" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={WHITE}>7%</text>
        </svg>
        <p style={headline(60, ACCENT)}>${total}K in 15 years</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const tilt = interpolate(frame, [30, 120], [0, 14], clamp);
  const gap = Math.round(interpolate(frame, [80, 180], [0, 35], clamp));
  const pop = useSpr(80, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(64, BLACK)}>Number three</p>
        <svg width="900" height="620" viewBox="0 0 900 620">
          <rect x="430" y="140" width="40" height="420" fill={BLACK} />
          <rect x="300" y="545" width="300" height="40" rx="10" fill={BLACK} />
          <g transform={`rotate(${tilt} 450 140)`}>
            <rect x="80" y="130" width="740" height="20" rx="10" fill={BLACK} />
            <g transform={`rotate(${-tilt} 100 150)`}>
              <path d="M100 150 L20 330 H180 Z" fill="none" stroke={BLACK} strokeWidth="5" />
              <path d="M100 215 L55 245 V310 H145 V245 Z" fill={RED} />
              <text x="100" y="300" textAnchor="middle" fontFamily={FONT} fontSize="26" fill={WHITE}>$123K</text>
            </g>
            <g transform={`rotate(${-tilt} 800 150)`}>
              <path d="M800 150 L720 330 H880 Z" fill="none" stroke={BLACK} strokeWidth="5" />
              <circle cx="800" cy="285" r="48" fill={ACCENT} stroke={BLACK} strokeWidth="5" />
              <text x="800" y="296" textAnchor="middle" fontFamily={FONT} fontSize="28" fill={WHITE}>$158K</text>
            </g>
          </g>
        </svg>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(88, ACCENT)}>${gap}K gap</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const person = useSpr(0);
  const shield = useSpr(90, 9);
  const draw = interpolate(frame, [20, 140], [0, 1], clamp);
  const pts = [0, 60, 20, 110, 70, 180, 140, 150, 210, 230, 90, 300, 40];
  const path = 'M0 200 L60 150 L120 170 L180 100 L240 140 L300 40 L360 90 L420 20';
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(60, GOLD)}>The catch: risk</p>
        <svg width="840" height="280" viewBox="0 0 440 240">
          <path d={path} fill="none" stroke={ACCENT} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="800" strokeDashoffset={800 * (1 - draw)} />
          <text x="10" y="236" fontFamily={FONT} fontSize="16" fill={WHITE}>{pts.length > 0 ? 'some years drop' : ''}</text>
        </svg>
        <div style={{ ...center, flexDirection: 'row', gap: 60, transform: `scale(${person})` }}>
          <svg width="220" height="360" viewBox="0 0 120 200">
            <circle cx="60" cy="35" r="28" fill={WHITE} />
            <path d="M15 190 V110 C15 80 35 70 60 70 C85 70 105 80 105 110 V190 Z" fill={BLUE} stroke={WHITE} strokeWidth="5" />
          </svg>
          <House w={380} />
        </div>
        <div style={{ transform: `scale(${shield})` }}>
          <p style={headline(44, WHITE)}>Peace of mind has value</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const pig = useSpr(0);
  const cta = useSpr(150, 9);
  const items = ['Under 5% rate?', 'Fill retirement first', 'Then extra payments'];
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(60, BLACK)}>The rule</p>
        <div style={{ transform: `scale(${pig})` }}>
          <Piggy w={380} />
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
                <p style={{ ...headline(44, BLACK), textAlign: 'left' }}>{t}</p>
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
