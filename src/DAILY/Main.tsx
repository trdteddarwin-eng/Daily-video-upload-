import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#3B82F6';
const GREEN = '#10B981';
const AMBER = '#F59E0B';
const RED = '#EF4444';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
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
  justifyContent: 'center', alignItems: 'center', flexDirection: 'column', display: 'flex', gap: 50,
};

const useSpr = (delay: number, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

// Flat-screen TV on a stand
const TV: React.FC<{ w?: number; screen?: string }> = ({ w = 520, screen = '#1E3A8A' }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 520 416">
    <rect x="10" y="10" width="500" height="310" rx="18" fill={BLACK} stroke={WHITE} strokeWidth="6" />
    <rect x="30" y="30" width="460" height="270" rx="8" fill={screen} />
    <path d="M30 240 L150 150 L240 220 L340 120 L490 230 L490 300 L30 300 Z" fill="#2563EB" opacity="0.6" />
    <circle cx="400" cy="90" r="26" fill={AMBER} />
    <rect x="235" y="320" width="50" height="50" fill="#444" />
    <rect x="150" y="370" width="220" height="24" rx="10" fill="#666" />
  </svg>
);

// Shield with check
const Shield: React.FC<{ w?: number; fill?: string }> = ({ w = 300, fill = ACCENT }) => (
  <svg width={w} height={w * 1.15} viewBox="0 0 260 300">
    <path d="M130 10 L245 50 L245 140 C245 220 190 270 130 292 C70 270 15 220 15 140 L15 50 Z" fill={fill} stroke={BLACK} strokeWidth="8" strokeLinejoin="round" />
    <path d="M80 150 L117 190 L185 105" fill="none" stroke={WHITE} strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Credit card
const Card: React.FC<{ w?: number; fill?: string }> = ({ w = 420, fill = '#1D4ED8' }) => (
  <svg width={w} height={w * 0.63} viewBox="0 0 420 264">
    <rect x="6" y="6" width="408" height="252" rx="26" fill={fill} stroke={WHITE} strokeWidth="6" />
    <rect x="6" y="50" width="408" height="48" fill={BLACK} />
    <rect x="40" y="130" width="64" height="48" rx="8" fill={AMBER} />
    <rect x="40" y="200" width="200" height="14" rx="7" fill={WHITE} opacity="0.8" />
    <circle cx="340" cy="210" r="26" fill={RED} opacity="0.9" />
    <circle cx="365" cy="210" r="26" fill={AMBER} opacity="0.9" />
  </svg>
);

// Glass jar; fill 0..1 of coins
const Jar: React.FC<{ w?: number; level: number; label?: string }> = ({ w = 380, level, label = '$' }) => {
  const h = 260 * level;
  return (
    <svg width={w} height={w * 1.2} viewBox="0 0 300 360">
      <rect x="70" y="10" width="160" height="40" rx="10" fill="#8B5E3C" stroke={BLACK} strokeWidth="6" />
      <rect x="30" y="50" width="240" height="300" rx="40" fill="#FFFFFF" fillOpacity="0.12" stroke={WHITE} strokeWidth="8" />
      <clipPath id="jarclip"><rect x="38" y="58" width="224" height="284" rx="34" /></clipPath>
      <g clipPath="url(#jarclip)">
        <rect x="38" y={342 - h} width="224" height={h} fill={GREEN} opacity="0.85" />
      </g>
      <text x="150" y="215" textAnchor="middle" fontFamily={FONT} fontSize="90" fill={WHITE}>{label}</text>
    </svg>
  );
};

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const tv = useSpr(0);
  const tag = useSpr(25);
  const bubble = useSpr(70, 9);
  const price = Math.round(interpolate(frame, [30, 70], [0, 499], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(54, AMBER)}>At checkout...</p>
        <div style={{ transform: `scale(${tv})` }}><TV w={760} /></div>
        <div style={{ transform: `scale(${tag})`, background: AMBER, padding: '14px 40px', borderRadius: 16 }}>
          <p style={headline(80, BLACK)}>${price}</p>
        </div>
        <div style={{ transform: `scale(${bubble})`, background: WHITE, padding: '30px 44px', borderRadius: 36, maxWidth: 800 }}>
          <p style={{ ...headline(46, BLACK), letterSpacing: '0.04em' }}>Protect it for $149?</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const tv = useSpr(0);
  const bar = interpolate(frame, [40, 110], [0, 1], clamp);
  const pct = Math.round(interpolate(frame, [40, 110], [0, 30], clamp));
  const label = useSpr(25);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(56, BLACK)}>Number one: the price</p>
        <div style={{ transform: `scale(${tv})` }}><TV w={520} /></div>
        <svg width="900" height="220" viewBox="0 0 900 220">
          <rect x="20" y="40" width="620" height="90" rx="14" fill={BLACK} />
          <text x="330" y="100" textAnchor="middle" fontFamily={FONT} fontSize="46" fill={WHITE} opacity={label}>TV $499</text>
          <rect x="640" y="40" width={190 * bar} height="90" rx="14" fill={RED} />
          <text x="735" y="190" textAnchor="middle" fontFamily={FONT} fontSize="44" fill={RED} opacity={bar > 0.9 ? 1 : 0}>+$149</text>
        </svg>
        <p style={headline(120, RED)}>+{pct}%</p>
        <p style={headline(40, BLACK)}>Mostly profit for the store</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const shield = useSpr(0);
  const yr1 = useSpr(30);
  const card = useSpr(80, 10);
  const yr2 = useSpr(110);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(56, WHITE)}>Number two: you're covered</p>
        <div style={{ transform: `scale(${shield})` }}><Shield w={320} /></div>
        <div style={{ transform: `scale(${yr1})`, background: GREEN, padding: '14px 40px', borderRadius: 16 }}>
          <p style={headline(52, BLACK)}>1 year free from the maker</p>
        </div>
        <div style={{ transform: `scale(${card}) rotate(-4deg)` }}><Card w={520} /></div>
        <div style={{ transform: `scale(${yr2})` }}>
          <p style={headline(56, AMBER)}>+1 year from your card</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [20, 120], [0, 1], clamp);
  const x1 = useSpr(50, 8);
  const x2 = useSpr(150, 8);
  const gap = useSpr(110);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(56, BLACK)}>Number three: the timing</p>
        <svg width="960" height="520" viewBox="0 0 960 520">
          <rect x="30" y="200" width={900 * grow} height="90" fill="#D1D5DB" />
          <rect x="30" y="200" width={Math.min(300, 900 * grow)} height="90" fill={GREEN} />
          <rect x="330" y="200" width={Math.max(0, Math.min(240, 900 * grow - 300))} height="90" fill={AMBER} />
          <rect x="30" y="200" width="900" height="90" rx="6" fill="none" stroke={BLACK} strokeWidth="6" />
          <text x="180" y="170" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK}>FREE FIX</text>
          <text x="450" y="170" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK} opacity={gap}>YOU PAY</text>
          <text x="750" y="170" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK}>WORN OUT</text>
          <g transform={`translate(${130} 360) scale(${x1})`}>
            <path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke={RED} strokeWidth="14" strokeLinecap="round" />
          </g>
          <g transform={`translate(${810} 360) scale(${x2})`}>
            <path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke={RED} strokeWidth="14" strokeLinecap="round" />
          </g>
          <text x="130" y="450" textAnchor="middle" fontFamily={FONT} fontSize="28" fill={BLACK}>DEFECT</text>
          <text x="810" y="450" textAnchor="middle" fontFamily={FONT} fontSize="28" fill={BLACK}>OLD AGE</text>
        </svg>
        <p style={headline(44, RED)}>You pay for the tiny gap</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const level = interpolate(frame, [30, 180], [0.05, 0.85], clamp);
  const total = Math.round(interpolate(frame, [30, 180], [0, 240], clamp));
  const t = useSpr(0);
  const coinY = interpolate(frame % 40, [0, 40], [-200, 60], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(56, GREEN)}>Your repair jar</p>
        <div style={{ position: 'relative', transform: `scale(${t})` }}>
          <svg width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', left: 130, top: coinY - 60 }}>
            <circle cx="60" cy="60" r="44" fill={AMBER} stroke={BLACK} strokeWidth="6" />
            <text x="60" y="76" textAnchor="middle" fontFamily={FONT} fontSize="46" fill={BLACK}>$</text>
          </svg>
          <Jar w={400} level={level} />
        </div>
        <p style={headline(52, WHITE)}>$20 a month</p>
        <p style={headline(100, GREEN)}>${total}/yr</p>
        <p style={headline(36, WHITE)}>Yours if nothing breaks</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const check = interpolate(useCurrentFrame(), [10, 50], [0, 1], clamp);
  const jar = useSpr(40);
  const cta = useSpr(110, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <svg width="220" height="220" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="70" fill={GREEN} stroke={BLACK} strokeWidth="6" />
          <path d="M45 82 L70 108 L118 56" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="130" strokeDashoffset={130 * (1 - check)} />
        </svg>
        <p style={headline(60, BLACK)}>"No thanks, I'll self-insure"</p>
        <div style={{ transform: `scale(${jar})` }}><Jar w={300} level={0.8} /></div>
        <p style={headline(52, BLACK)}>Keep the $149</p>
        <div style={{ transform: `scale(${cta})` }}>
          <p style={headline(46, ACCENT)}>Follow for daily money moves</p>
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
