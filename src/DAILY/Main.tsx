import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#10B981';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const RED = '#EF4444';
const AMBER = '#F59E0B';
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

const Calculator: React.FC<{ display: string; size?: number }> = ({ display, size = 1 }) => (
  <svg width={420 * size} height={560 * size} viewBox="0 0 420 560">
    <rect x="10" y="10" width="400" height="540" rx="36" fill="#2A2A2A" stroke={ACCENT} strokeWidth="6" />
    <rect x="40" y="40" width="340" height="110" rx="14" fill="#0B3B2C" />
    <text x="365" y="120" textAnchor="end" fontFamily={FONT} fontSize="60" fill={ACCENT}>{display}</text>
    {Array.from({ length: 4 }).map((_, r) =>
      Array.from({ length: 4 }).map((__, c) => (
        <rect key={`${r}-${c}`} x={40 + c * 87} y={185 + r * 85} width="72" height="68" rx="14" fill={c === 3 ? ACCENT : '#444'} />
      ))
    )}
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const numScale = spring({ frame, fps, config: { damping: 11, stiffness: 120 }, delay: 5 });
  const calcOp = interpolate(frame, [30, 55], [0, 1], clamp);
  const textOp = interpolate(frame, [80, 110], [0, 1], clamp);
  const textY = interpolate(frame, [80, 110], [40, 0], clamp);
  const badge = spring({ frame, fps, config: { damping: 12, stiffness: 130 }, delay: 130 });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: `scale(${numScale})`, fontFamily: FONT, fontSize: 420, color: ACCENT, lineHeight: 1 }}>72</div>
        <div style={{ opacity: calcOp, marginTop: 20 }}>
          <Calculator display="72" size={0.8} />
        </div>
        <div style={{ opacity: textOp, transform: `translateY(${textY}px)`, marginTop: 50 }}>
          <p style={headline(52, WHITE)}>÷ RATE = YEARS</p>
          <p style={{ ...headline(52, ACCENT), marginTop: 10 }}>TO DOUBLE</p>
        </div>
        <div style={{ transform: `scale(${badge})`, marginTop: 40, background: AMBER, padding: '16px 40px', borderRadius: 50 }}>
          <p style={headline(34, BLACK)}>2-SECOND MATH</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Bill: React.FC<{ x: number; y: number; label: string }> = ({ x, y, label }) => (
  <g>
    <rect x={x} y={y} width="220" height="90" rx="10" fill="#1F7A4F" stroke="#0B3B2C" strokeWidth="4" />
    <circle cx={x + 110} cy={y + 45} r="26" fill="#10B981" />
    <text x={x + 110} y={y + 56} textAnchor="middle" fontFamily={FONT} fontSize="30" fill="#0B3B2C">{label}</text>
  </g>
);

const CashStack: React.FC<{ count: number; label: string }> = ({ count, label }) => {
  const n = Math.max(0, Math.floor(count));
  return (
    <svg width="260" height="640" viewBox="0 0 260 640">
      {Array.from({ length: n }).map((_, i) => (
        <Bill key={i} x={20} y={520 - i * 38} label="$" />
      ))}
      <text x="130" y="620" textAnchor="middle" fontFamily={FONT} fontSize="44" fill={BLACK}>{label}</text>
    </svg>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleOp = interpolate(frame, [0, 20], [0, 1], clamp);
  const calcIn = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 10 });
  const result = interpolate(frame, [60, 90], [72, 10.3], clamp);
  const showResult = frame > 60;
  const stackA = interpolate(frame, [100, 130], [0, 6], clamp);
  const stackB = interpolate(frame, [130, 180], [0, 12], clamp);
  const years = Math.round(interpolate(frame, [130, 180], [0, 10], clamp));

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 90 }}>
        <p style={{ ...headline(46, BLACK), opacity: titleOp }}>NUMBER ONE: THE FORMULA</p>
        <div style={{ transform: `scale(${calcIn})`, marginTop: 20 }}>
          <Calculator display={showResult ? `≈ ${result.toFixed(1)}` : '72 ÷ 7'} size={0.85} />
        </div>
        <p style={{ ...headline(40, ACCENT), marginTop: 10 }}>7% RETURN ≈ {years} YEARS</p>
        <div style={{ display: 'flex', gap: 80, alignItems: 'flex-end', marginTop: -50 }}>
          <div style={{ transform: 'scale(0.6)', transformOrigin: 'bottom center', marginBottom: -150 }}>
            <CashStack count={stackA} label="$10,000" />
          </div>
          <div style={{ transform: 'scale(0.6)', transformOrigin: 'bottom center', marginBottom: -150 }}>
            <CashStack count={stackB} label="$20,000" />
          </div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const PiggyBank: React.FC = () => (
  <svg width="460" height="360" viewBox="0 0 460 360">
    <ellipse cx="220" cy="190" rx="170" ry="120" fill="#F9A8D4" stroke="#BE185D" strokeWidth="6" />
    <circle cx="370" cy="170" r="50" fill="#F9A8D4" stroke="#BE185D" strokeWidth="6" />
    <ellipse cx="410" cy="175" rx="22" ry="28" fill="#EC4899" />
    <polygon points="320,80 350,30 375,100" fill="#EC4899" />
    <circle cx="365" cy="150" r="8" fill={BLACK} />
    <rect x="130" y="290" width="40" height="60" rx="10" fill="#EC4899" />
    <rect x="250" y="290" width="40" height="60" rx="10" fill="#EC4899" />
    <rect x="170" y="85" width="90" height="12" rx="6" fill="#BE185D" />
    <path d="M50 160 Q20 130 50 110" stroke="#BE185D" strokeWidth="8" fill="none" />
  </svg>
);

const Elder: React.FC = () => (
  <svg width="220" height="420" viewBox="0 0 220 420">
    <circle cx="110" cy="70" r="55" fill="#E5E7EB" />
    <path d="M60 60 Q110 -10 160 60" fill="#9CA3AF" />
    <rect x="50" y="130" width="120" height="170" rx="40" fill="#6B7280" />
    <rect x="65" y="290" width="35" height="120" fill="#4B5563" />
    <rect x="120" y="290" width="35" height="120" fill="#4B5563" />
    <line x1="185" y1="160" x2="185" y2="410" stroke={AMBER} strokeWidth="10" />
  </svg>
);

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleOp = interpolate(frame, [0, 20], [0, 1], clamp);
  const pig = spring({ frame, fps, config: { damping: 13, stiffness: 100 }, delay: 10 });
  const prog = interpolate(frame, [50, 190], [0, 1], clamp);
  const yrs = Math.round(prog * 72);
  const circ = 2 * Math.PI * 130;
  const elder = spring({ frame, fps, config: { damping: 14, stiffness: 90 }, delay: 150 });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 100 }}>
        <p style={{ ...headline(46, WHITE), opacity: titleOp }}>NUMBER TWO: YOUR SAVINGS</p>
        <p style={{ ...headline(38, AMBER), marginTop: 14, opacity: titleOp }}>1% INTEREST</p>
        <div style={{ transform: `scale(${pig})`, marginTop: 50 }}>
          <PiggyBank />
        </div>
        <div style={{ position: 'relative', width: 320, height: 320, marginTop: 20 }}>
          <svg width="320" height="320" viewBox="0 0 320 320">
            <circle cx="160" cy="160" r="130" fill="none" stroke="#333" strokeWidth="24" />
            <circle cx="160" cy="160" r="130" fill="none" stroke={AMBER} strokeWidth="24" strokeLinecap="round"
              strokeDasharray={circ} strokeDashoffset={circ * (1 - prog)} transform="rotate(-90 160 160)" />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: FONT, fontSize: 96, color: WHITE }}>{yrs}</span>
            <span style={headline(26, AMBER)}>YEARS</span>
          </div>
        </div>
        <div style={{ position: 'absolute', right: 70, bottom: 130, transform: `scale(${elder})`, transformOrigin: 'bottom center' }}>
          <Elder />
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const CreditCard: React.FC = () => (
  <svg width="620" height="400" viewBox="0 0 620 400">
    <rect x="10" y="10" width="600" height="380" rx="36" fill="#7F1D1D" stroke={RED} strokeWidth="6" />
    <rect x="10" y="80" width="600" height="70" fill="#111" />
    <rect x="50" y="190" width="90" height="70" rx="12" fill={AMBER} />
    <rect x="50" y="300" width="300" height="20" rx="10" fill="#FCA5A5" />
    <circle cx="500" cy="320" r="40" fill="#EF4444" />
    <circle cx="540" cy="320" r="40" fill={AMBER} opacity="0.8" />
  </svg>
);

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleOp = interpolate(frame, [0, 20], [0, 1], clamp);
  const card = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 8 });
  const t = interpolate(frame, [50, 190], [0, 1], clamp);
  const bal = Math.round(5000 + 5000 * t);
  const angle = t * 360;
  const barW = interpolate(frame, [50, 190], [0, 100], clamp);

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 100 }}>
        <p style={{ ...headline(46, BLACK), opacity: titleOp }}>NUMBER THREE: DEBT</p>
        <p style={{ ...headline(38, RED), marginTop: 14, opacity: titleOp }}>24% CREDIT CARD</p>
        <div style={{ transform: `scale(${card})`, marginTop: 50 }}>
          <CreditCard />
        </div>
        <p style={{ fontFamily: FONT, fontSize: 130, color: RED, margin: '40px 0 0' }}>${bal.toLocaleString()}</p>
        <div style={{ width: 800, height: 36, background: '#DDD', borderRadius: 18, marginTop: 20 }}>
          <div style={{ width: `${barW}%`, height: '100%', background: RED, borderRadius: 18 }} />
        </div>
        <svg width="220" height="220" viewBox="0 0 220 220" style={{ marginTop: 40 }}>
          <circle cx="110" cy="110" r="95" fill="#FFF" stroke={BLACK} strokeWidth="10" />
          <line x1="110" y1="110" x2={110 + 70 * Math.sin((angle * Math.PI) / 180)} y2={110 - 70 * Math.cos((angle * Math.PI) / 180)} stroke={RED} strokeWidth="10" strokeLinecap="round" />
          <circle cx="110" cy="110" r="10" fill={BLACK} />
        </svg>
        <p style={{ ...headline(34, BLACK), marginTop: 10 }}>DOUBLES IN 3 YEARS</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const House: React.FC = () => (
  <svg width="360" height="320" viewBox="0 0 360 320">
    <polygon points="180,10 350,150 10,150" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="6" />
    <rect x="40" y="150" width="280" height="150" fill="#FDE68A" stroke="#92400E" strokeWidth="6" />
    <rect x="150" y="200" width="60" height="100" fill="#92400E" />
    <rect x="65" y="180" width="55" height="55" fill="#BFDBFE" stroke="#92400E" strokeWidth="4" />
    <rect x="245" y="180" width="55" height="55" fill="#BFDBFE" stroke="#92400E" strokeWidth="4" />
  </svg>
);

const Coffee: React.FC = () => (
  <svg width="240" height="240" viewBox="0 0 240 240">
    <path d="M30 70 H170 V150 Q170 210 100 210 Q30 210 30 150 Z" fill="#FFF" stroke={BLACK} strokeWidth="8" />
    <path d="M170 90 Q225 90 225 135 Q225 175 165 175" fill="none" stroke={BLACK} strokeWidth="8" />
    <rect x="42" y="82" width="116" height="24" fill="#78350F" />
    <path d="M80 50 Q70 30 85 15 M120 50 Q110 30 125 15" stroke="#999" strokeWidth="6" fill="none" />
  </svg>
);

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleOp = interpolate(frame, [0, 20], [0, 1], clamp);
  const houseIn = spring({ frame, fps, config: { damping: 13, stiffness: 100 }, delay: 10 });
  const coffeeIn = spring({ frame, fps, config: { damping: 13, stiffness: 100 }, delay: 30 });
  const t = interpolate(frame, [60, 190], [0, 1], clamp);
  const rent = Math.round(2000 + 2000 * t);
  const coffee = (4 + 4 * t).toFixed(2);
  const yr = Math.round(t * 24);
  const billScale = 1 - 0.5 * t;

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 100 }}>
        <p style={{ ...headline(46, WHITE), opacity: titleOp }}>NUMBER FOUR: INFLATION</p>
        <p style={{ ...headline(38, AMBER), marginTop: 14, opacity: titleOp }}>3% A YEAR</p>
        <div style={{ display: 'flex', gap: 60, alignItems: 'flex-end', marginTop: 50 }}>
          <div style={{ transform: `scale(${houseIn})`, textAlign: 'center' }}>
            <House />
            <p style={{ fontFamily: FONT, fontSize: 70, color: RED, margin: 0 }}>${rent.toLocaleString()}</p>
          </div>
          <div style={{ transform: `scale(${coffeeIn})`, textAlign: 'center' }}>
            <Coffee />
            <p style={{ fontFamily: FONT, fontSize: 60, color: RED, margin: 0 }}>${coffee}</p>
          </div>
        </div>
        <p style={{ ...headline(44, WHITE), marginTop: 50 }}>YEAR {yr} OF 24</p>
        <svg width="500" height="260" viewBox="0 0 500 260" style={{ marginTop: 30 }}>
          <g transform={`translate(250 130) scale(${billScale}) translate(-190 -90)`}>
            <rect x="0" y="0" width="380" height="180" rx="14" fill="#1F7A4F" stroke={ACCENT} strokeWidth="6" />
            <circle cx="190" cy="90" r="50" fill={ACCENT} />
            <text x="190" y="112" textAnchor="middle" fontFamily={FONT} fontSize="64" fill="#0B3B2C">$</text>
          </g>
        </svg>
        <p style={headline(34, AMBER)}>CASH LOSES HALF ITS POWER</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const titleOp = interpolate(frame, [0, 20], [0, 1], clamp);
  const bars = [
    { label: 'NOW', val: 10, h: 160, d: 20 },
    { label: '10 YRS', val: 20, h: 320, d: 60 },
    { label: '20 YRS', val: 40, h: 640, d: 100 },
  ];
  const cta = spring({ frame, fps, config: { damping: 12, stiffness: 120 }, delay: 150 });
  const sway = interpolate(frame, [0, 225], [-3, 3], clamp);

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', paddingTop: 100 }}>
        <p style={{ ...headline(46, BLACK), opacity: titleOp }}>AIM FOR ~7%</p>
        <p style={{ ...headline(34, ACCENT), marginTop: 12, opacity: titleOp }}>DOUBLE EVERY 10 YEARS</p>
        <div style={{ display: 'flex', gap: 50, alignItems: 'flex-end', height: 760, marginTop: 40 }}>
          {bars.map((b, i) => {
            const grow = interpolate(frame, [b.d, b.d + 40], [0, 1], clamp);
            return (
              <div key={i} style={{ textAlign: 'center', width: 230 }}>
                <p style={{ fontFamily: FONT, fontSize: 56, color: BLACK, margin: '0 0 8px', opacity: grow }}>${b.val}K</p>
                <div style={{ height: b.h * grow, background: ACCENT, borderRadius: '16px 16px 0 0' }} />
                <p style={{ ...headline(26, BLACK), marginTop: 10 }}>{b.label}</p>
              </div>
            );
          })}
        </div>
        <svg width="260" height="200" viewBox="0 0 260 200" style={{ marginTop: 10, transform: `rotate(${sway}deg)` }}>
          <ellipse cx="130" cy="175" rx="100" ry="20" fill="#92400E" />
          <path d="M130 170 Q130 100 130 60" stroke="#15803D" strokeWidth="10" fill="none" />
          <path d="M130 100 Q80 90 70 50 Q120 55 130 100 Z" fill={ACCENT} />
          <path d="M130 80 Q180 70 190 30 Q140 35 130 80 Z" fill="#34D399" />
          <circle cx="60" cy="170" r="16" fill={AMBER} />
          <circle cx="200" cy="170" r="16" fill={AMBER} />
        </svg>
        <div style={{ transform: `scale(${cta})`, marginTop: 20, background: BLACK, padding: '22px 50px', borderRadius: 24 }}>
          <p style={{ ...headline(28, WHITE), lineHeight: 1.3 }}>FOLLOW FOR DAILY<br />MONEY MOVES</p>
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
