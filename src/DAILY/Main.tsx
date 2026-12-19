import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const RED = '#EF4444';
const GREEN = '#10B981';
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

const GiftCard: React.FC<{ label?: string; color?: string; w?: number }> = ({ label = '$50', color = ACCENT, w = 420 }) => (
  <svg width={w} height={w * 0.64} viewBox="0 0 420 270">
    <rect x="6" y="6" width="408" height="258" rx="26" fill={color} stroke={BLACK} strokeWidth="6" />
    <rect x="6" y="100" width="408" height="30" fill="#FFFFFF" opacity="0.35" />
    <rect x="186" y="6" width="48" height="258" fill="#FFFFFF" opacity="0.35" />
    <path d="M210 60 Q170 10 150 40 Q140 70 210 60 Q280 70 270 40 Q250 10 210 60 Z" fill="#FFFFFF" stroke={BLACK} strokeWidth="4" />
    <text x="30" y="226" fontFamily={FONT} fontSize="56" fill={BLACK}>{label}</text>
    <text x="390" y="240" textAnchor="end" fontFamily={FONT} fontSize="22" fill={BLACK}>GIFT CARD</text>
  </svg>
);

const Drawer: React.FC<{ open: number }> = ({ open }) => (
  <svg width="760" height="420" viewBox="0 0 760 420">
    <rect x="20" y="40" width="720" height="340" rx="18" fill="#5B3A1E" stroke={BLACK} strokeWidth="6" />
    <rect x="50" y={70 + (1 - open) * 20} width="660" height="240" rx="12" fill="#2B1B0C" />
    <rect x="300" y="320" width="160" height="26" rx="13" fill={ACCENT} />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 120 }, delay: 5 });
  const count = Math.round(interpolate(frame, [20, 120], [0, 20], clamp));
  const tx = interpolate(frame, [110, 140], [0, 1], clamp);
  const cards = [0, 1, 2, 3];
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: `scale(${pop})`, fontFamily: FONT, fontSize: 300, color: ACCENT, lineHeight: 1 }}>${count}B</div>
        <p style={{ ...headline(40, WHITE), marginTop: 10 }}>IN UNUSED GIFT CARDS</p>
        <div style={{ position: 'relative', marginTop: 50, width: 760, height: 420 }}>
          <Drawer open={1} />
          {cards.map((i) => {
            const s = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 40 + i * 14 });
            return (
              <div key={i} style={{ position: 'absolute', left: 150 + i * 40, top: 80 - s * 70 + i * 10, transform: `rotate(${(i - 1.5) * 8}deg)`, opacity: s }}>
                <GiftCard label={`$${(i + 1) * 25}`} color={i % 2 ? '#FBBF24' : '#F97316'} w={320} />
              </div>
            );
          })}
        </div>
        <p style={{ ...headline(38, ACCENT), marginTop: 40, opacity: tx }}>PROBABLY IN YOUR DRAWER</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame, fps, config: { damping: 12, stiffness: 120 }, delay: 3 });
  const fade = interpolate(frame, [30, 110], [1, 0.25], clamp);
  const cardY = interpolate(frame, [30, 110], [0, 40], clamp);
  const people = Array.from({ length: Math.max(0, Math.floor(10)) });
  const reveal = interpolate(frame, [110, 150], [0, 1], clamp);
  const shop = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 150 });
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ ...headline(64, BLACK), transform: `scale(${title})` }}>NUMBER ONE</p>
        <p style={{ ...headline(40, RED), marginTop: 10 }}>THEY LOSE VALUE</p>
        <div style={{ opacity: fade, transform: `translateY(${cardY}px)`, marginTop: 40 }}>
          <GiftCard label="$100" w={520} />
        </div>
        <svg width="900" height="200" viewBox="0 0 900 200" style={{ marginTop: 30, opacity: reveal }}>
          {people.map((_, i) => (
            <g key={i} transform={`translate(${i * 88 + 20},20)`}>
              <circle cx="30" cy="30" r="20" fill={i === 0 ? RED : '#9CA3AF'} />
              <path d="M0 110 Q0 62 30 62 Q60 62 60 110 Z" fill={i === 0 ? RED : '#9CA3AF'} />
            </g>
          ))}
          <text x="450" y="170" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={BLACK}>1 IN 10 NEVER SPENT</text>
        </svg>
        <svg width="300" height="220" viewBox="0 0 300 220" style={{ transform: `scale(${shop})`, marginTop: 10 }}>
          <path d="M20 80 L40 20 L260 20 L280 80 Z" fill={RED} />
          <rect x="40" y="80" width="220" height="120" fill="#D1D5DB" stroke={BLACK} strokeWidth="5" />
          <rect x="120" y="120" width="60" height="80" fill="#6B7280" />
          <rect x="85" y="95" width="130" height="30" rx="6" fill={BLACK} />
          <text x="150" y="117" textAnchor="middle" fontFamily={FONT} fontSize="18" fill={WHITE}>CLOSED</text>
        </svg>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame, fps, config: { damping: 12, stiffness: 120 }, delay: 3 });
  const year = Math.min(5, Math.floor(interpolate(frame, [30, 130], [0, 5.99], clamp)));
  const bar = interpolate(frame, [30, 130], [0, 700], clamp);
  const fee = spring({ frame, fps, config: { damping: 11, stiffness: 110 }, delay: 140 });
  const bal = interpolate(frame, [150, 200], [100, 62], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ ...headline(64, WHITE), transform: `scale(${title})` }}>NUMBER TWO</p>
        <p style={{ ...headline(38, ACCENT), marginTop: 10 }}>THE LAW IS WEAK</p>
        <svg width="420" height="400" viewBox="0 0 420 400" style={{ marginTop: 40 }}>
          <rect x="20" y="40" width="380" height="340" rx="24" fill={WHITE} stroke={ACCENT} strokeWidth="8" />
          <path d="M20 64 Q20 40 44 40 L376 40 Q400 40 400 64 L400 130 L20 130 Z" fill={RED} />
          <rect x="100" y="10" width="20" height="60" rx="8" fill={BLACK} />
          <rect x="300" y="10" width="20" height="60" rx="8" fill={BLACK} />
          <text x="210" y="100" textAnchor="middle" fontFamily={FONT} fontSize="46" fill={WHITE}>YEAR</text>
          <text x="210" y="300" textAnchor="middle" fontFamily={FONT} fontSize="150" fill={BLACK}>{year}</text>
        </svg>
        <div style={{ width: 700, height: 26, background: '#333', borderRadius: 13, marginTop: 30 }}>
          <div style={{ width: bar, height: 26, background: ACCENT, borderRadius: 13 }} />
        </div>
        <p style={{ ...headline(34, WHITE), marginTop: 18 }}>5 YEARS MINIMUM</p>
        <div style={{ transform: `scale(${fee})`, marginTop: 40, background: RED, padding: '20px 44px', borderRadius: 20 }}>
          <p style={{ ...headline(34, WHITE), lineHeight: 1.3 }}>FEES + CLOSURES<br />BALANCE: ${Math.round(bal)}</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame, fps, config: { damping: 12, stiffness: 120 }, delay: 3 });
  const bal = Math.max(0, Math.round(interpolate(frame, [90, 160], [8, 0], clamp)));
  const cup = spring({ frame, fps, config: { damping: 11, stiffness: 100 }, delay: 40 });
  const steam = Math.sin(frame / 8) * 6;
  const done = spring({ frame, fps, config: { damping: 10, stiffness: 140 }, delay: 165 });
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ ...headline(64, BLACK), transform: `scale(${title})` }}>NUMBER THREE</p>
        <p style={{ ...headline(38, ACCENT), marginTop: 10 }}>SPEND SMALL ONES FIRST</p>
        <div style={{ marginTop: 50 }}>
          <GiftCard label={`$${bal}`} w={560} />
        </div>
        <svg width="320" height="300" viewBox="0 0 320 300" style={{ transform: `scale(${cup})`, marginTop: 30 }}>
          <path d={`M110 70 Q${100 + steam} 40 110 20`} stroke="#9CA3AF" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d={`M160 70 Q${150 - steam} 40 160 10`} stroke="#9CA3AF" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M60 90 L240 90 L220 250 Q150 280 80 250 Z" fill="#7C4A21" stroke={BLACK} strokeWidth="6" />
          <path d="M240 120 Q300 120 290 180 Q280 220 226 215" fill="none" stroke={BLACK} strokeWidth="14" />
          <rect x="60" y="90" width="180" height="26" fill="#A66A35" />
        </svg>
        <p style={{ ...headline(34, BLACK), marginTop: 20 }}>COFFEE. GROCERIES. THIS WEEK.</p>
        <div style={{ transform: `scale(${done})`, marginTop: 30, background: GREEN, padding: '18px 44px', borderRadius: 20 }}>
          <p style={{ ...headline(36, WHITE) }}>$0 LEFT = $0 LOST</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Bill: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect width="240" height="110" rx="10" fill="#34D399" stroke="#065F46" strokeWidth="5" />
    <circle cx="120" cy="55" r="32" fill="#10B981" stroke="#065F46" strokeWidth="4" />
    <text x="120" y="68" textAnchor="middle" fontFamily={FONT} fontSize="40" fill="#065F46">$</text>
  </g>
);

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const title = spring({ frame, fps, config: { damping: 12, stiffness: 120 }, delay: 3 });
  const cardOp = interpolate(frame, [70, 110], [1, 0.1], clamp);
  const arrow = interpolate(frame, [60, 100], [0, 1], clamp);
  const cash = spring({ frame, fps, config: { damping: 12, stiffness: 90 }, delay: 100 });
  const amt = Math.round(interpolate(frame, [100, 170], [0, 90], clamp));
  const pct = Math.round(interpolate(frame, [20, 60], [0, 90], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ ...headline(64, WHITE), transform: `scale(${title})` }}>NUMBER FOUR</p>
        <p style={{ ...headline(38, ACCENT), marginTop: 10 }}>SELL IT</p>
        <div style={{ opacity: cardOp, marginTop: 50 }}>
          <GiftCard label="$100" w={500} />
        </div>
        <svg width="120" height="140" viewBox="0 0 120 140" style={{ opacity: arrow, marginTop: 10 }}>
          <path d="M60 10 L60 100 M20 70 L60 120 L100 70" stroke={ACCENT} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <svg width="520" height="260" viewBox="0 0 520 260" style={{ transform: `scale(${cash})` }}>
          <Bill x={20} y={110} rot={-8} />
          <Bill x={140} y={90} rot={4} />
          <Bill x={260} y={120} rot={10} />
          <Bill x={100} y={30} rot={-3} />
        </svg>
        <p style={{ ...headline(120, GREEN), marginTop: 10 }}>${amt}</p>
        <p style={{ ...headline(34, WHITE), marginTop: 10 }}>{pct}¢ ON THE DOLLAR</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const open = interpolate(frame, [5, 40], [0, 1], clamp);
  const cta = spring({ frame, fps, config: { damping: 11, stiffness: 120 }, delay: 130 });
  const tally = Math.round(interpolate(frame, [80, 130], [0, 215], clamp));
  const stack = [0, 1, 2, 3, 4];
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ ...headline(46, BLACK), lineHeight: 1.3 }}>TONIGHT: EMPTY<br />THE DRAWER</p>
        <div style={{ position: 'relative', width: 760, height: 420, marginTop: 40 }}>
          <Drawer open={open} />
          {stack.map((i) => {
            const s = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, delay: 30 + i * 10 });
            return (
              <div key={i} style={{ position: 'absolute', left: 190 + i * 22, top: 110 - s * 80 - i * 6, opacity: s, transform: `rotate(${(i - 2) * 5}deg)` }}>
                <GiftCard label={`$${(i + 1) * 15}`} color={i % 2 ? '#FBBF24' : '#F97316'} w={300} />
              </div>
            );
          })}
        </div>
        <p style={{ ...headline(90, GREEN), marginTop: 30 }}>TOTAL ${tally}</p>
        <p style={{ ...headline(34, BLACK), marginTop: 10 }}>SPEND IT. SELL IT. PASS IT ON.</p>
        <svg width="220" height="200" viewBox="0 0 220 200" style={{ marginTop: 20 }}>
          <ellipse cx="110" cy="100" rx="85" ry="60" fill="#F9A8D4" stroke={BLACK} strokeWidth="5" />
          <circle cx="170" cy="85" r="8" fill={BLACK} />
          <path d="M50 52 L60 20 L85 45 Z" fill="#F472B6" />
          <rect x="85" y="38" width="50" height="10" rx="5" fill={BLACK} />
          <rect x="60" y="150" width="20" height="35" fill="#F472B6" />
          <rect x="140" y="150" width="20" height="35" fill="#F472B6" />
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
