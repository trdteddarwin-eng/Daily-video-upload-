import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#3B82F6';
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

const center: React.CSSProperties = {
  justifyContent: 'center', alignItems: 'center', flexDirection: 'column', display: 'flex',
};

const Tooth: React.FC<{ w?: number; color?: string }> = ({ w = 360, color = WHITE }) => (
  <svg width={w} height={w * 1.1} viewBox="0 0 200 220">
    <path d="M40 40 Q60 10 100 30 Q140 10 160 40 Q175 80 150 120 Q145 200 125 200 Q108 200 105 140 L95 140 Q92 200 75 200 Q55 200 50 120 Q25 80 40 40 Z" fill={color} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M70 55 Q85 45 95 60" fill="none" stroke="#BBB" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const InsCard: React.FC<{ w?: number }> = ({ w = 640 }) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 420 260">
    <rect x="6" y="6" width="408" height="248" rx="24" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
    <rect x="30" y="30" width="60" height="60" rx="12" fill={WHITE} />
    <path d="M60 40 L60 80 M40 60 L80 60" stroke={ACCENT} strokeWidth="12" strokeLinecap="round" />
    <text x="30" y="160" fontFamily={FONT} fontSize="36" fill={WHITE}>DENTAL PLAN</text>
    <text x="30" y="226" fontFamily={FONT} fontSize="24" fill={BLACK}>MAX $1,500 / YR</text>
  </svg>
);

const Piggy: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <ellipse cx="150" cy="130" rx="115" ry="80" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" />
    <path d="M70 70 L85 30 L115 60 Z" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="250" cy="125" rx="28" ry="22" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
    <circle cx="205" cy="100" r="8" fill={BLACK} />
    <rect x="115" y="190" width="24" height="40" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
    <rect x="180" y="190" width="24" height="40" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
    <rect x="125" y="62" width="60" height="10" rx="5" fill={BLACK} />
  </svg>
);

const Coin: React.FC<{ s?: number }> = ({ s = 60 }) => (
  <svg width={s} height={s} viewBox="0 0 60 60">
    <circle cx="30" cy="30" r="27" fill="#F59E0B" stroke={BLACK} strokeWidth="4" />
    <text x="30" y="40" textAnchor="middle" fontFamily={FONT} fontSize="28" fill={BLACK}>$</text>
  </svg>
);

const Person: React.FC<{ size?: number; color?: string }> = ({ size = 80, color = WHITE }) => (
  <svg width={size} height={size * 1.8} viewBox="0 0 80 144">
    <circle cx="40" cy="22" r="18" fill={color} />
    <path d="M10 140 L10 70 Q10 48 40 48 Q70 48 70 70 L70 140 Z" fill={color} />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 120 }, delay: 5 });
  const cap = Math.round(interpolate(frame, [20, 80], [0, 1500], clamp));
  const prem = Math.round(interpolate(frame, [90, 170], [0, 480], clamp));
  const showPrem = interpolate(frame, [85, 105], [0, 1], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(52, ACCENT)}>Your dental insurance</p>
        <div style={{ transform: `scale(${pop}) rotate(${-4 * pop}deg)` }}>
          <InsCard />
        </div>
        <p style={headline(80, WHITE)}>Cap ${cap}</p>
        <p style={{ ...headline(100, RED), opacity: showPrem }}>You pay ${prem}/yr</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 }, delay: 3 });
  const costH = interpolate(frame, [30, 150], [60, 700], clamp);
  const yr = Math.round(interpolate(frame, [20, 150], [1970, 2026], clamp));
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(56, BLACK)}>The cap never moved</p>
        <p style={{ ...headline(150, ACCENT), transform: `scale(${pop})` }}>{yr}</p>
        <div style={{ display: 'flex', gap: 80, alignItems: 'flex-end', height: 740 }}>
          <div style={{ ...center, justifyContent: 'flex-end', gap: 12 }}>
            <div style={{ width: 220, height: 300, background: ACCENT, borderRadius: 16 }} />
            <p style={headline(36, BLACK)}>Cap $1,500</p>
          </div>
          <div style={{ ...center, justifyContent: 'flex-end', gap: 12 }}>
            <div style={{ width: 220, height: costH, background: RED, borderRadius: 16 }} />
            <p style={headline(36, BLACK)}>Dental costs</p>
          </div>
        </div>
        <Tooth w={140} color="#DDD" />
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11 }, delay: 5 });
  const ticks = [0, 1, 2];
  const val = Math.round(interpolate(frame, [40, 140], [0, 100], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(56, ACCENT)}>Number one</p>
        <p style={headline(64, WHITE)}>Not insurance. A prepaid discount.</p>
        <div style={{ transform: `scale(${pop})` }}>
          <InsCard w={560} />
        </div>
        <div style={{ display: 'flex', gap: 40 }}>
          {ticks.map((i) => {
            const o = interpolate(frame, [30 + i * 25, 50 + i * 25], [0, 1], clamp);
            return (
              <div key={i} style={{ ...center, opacity: o, gap: 8 }}>
                <Tooth w={110} />
                <svg width="60" height="60" viewBox="0 0 60 60">
                  <circle cx="30" cy="30" r="27" fill={GREEN} />
                  <path d="M16 32 L26 42 L44 20" fill="none" stroke={WHITE} strokeWidth="6" strokeLinecap="round" />
                </svg>
              </div>
            );
          })}
        </div>
        <p style={headline(70, GREEN)}>Cleaning ~${val}</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 }, delay: 3 });
  const months = Math.round(interpolate(frame, [30, 170], [0, 12], clamp));
  const cells = Array(12).fill(0).map((_, i) => i);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(56, ACCENT)}>Number two</p>
        <p style={headline(64, BLACK)}>Waiting periods</p>
        <div style={{ position: 'relative', transform: `scale(${pop})` }}>
          <Tooth w={380} color="#DDD" />
          <svg width="150" height="170" viewBox="0 0 150 170" style={{ position: 'absolute', left: 115, top: 120 }}>
            <path d="M40 70 L40 45 Q40 10 75 10 Q110 10 110 45 L110 70" fill="none" stroke={BLACK} strokeWidth="14" />
            <rect x="20" y="70" width="110" height="90" rx="14" fill="#F59E0B" stroke={BLACK} strokeWidth="6" />
            <circle cx="75" cy="110" r="12" fill={BLACK} />
          </svg>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: 760, gap: 14, justifyContent: 'center' }}>
          {cells.map((i) => (
            <div key={i} style={{ width: 110, height: 90, borderRadius: 12, background: i < months ? RED : '#CCC' }} />
          ))}
        </div>
        <p style={headline(64, RED)}>{months} months, full price</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11 }, delay: 5 });
  const off = Math.round(interpolate(frame, [30, 130], [0, 20], clamp));
  const bills = [0, 1, 2];
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(56, ACCENT)}>Number three</p>
        <p style={headline(64, WHITE)}>Ask for the cash price</p>
        <div style={{ ...center, transform: `scale(${pop})` }}>
          <Person size={150} color={WHITE} />
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {bills.map((i) => {
            const o = interpolate(frame, [20 + i * 20, 45 + i * 20], [0, 1], clamp);
            return (
              <svg key={i} width="250" height="130" viewBox="0 0 250 130" style={{ opacity: o }}>
                <rect x="4" y="4" width="242" height="122" rx="10" fill={GREEN} stroke={BLACK} strokeWidth="5" />
                <circle cx="125" cy="65" r="34" fill="none" stroke={BLACK} strokeWidth="5" />
                <text x="125" y="78" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={BLACK}>$</text>
              </svg>
            );
          })}
        </div>
        <p style={headline(130, GREEN)}>{off}% off</p>
        <p style={headline(44, WHITE)}>Savings plan ~$100/yr</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 10 }, delay: 5 });
  const total = Math.round(interpolate(frame, [30, 130], [0, 380], clamp));
  const check = interpolate(frame, [140, 165], [0, 1], clamp);
  const coins = Array(Math.max(0, Math.floor(interpolate(frame, [20, 120], [0, 5], clamp)))).fill(0).map((_, i) => i);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(50, BLACK)}>$480 plan vs $100 plan</p>
        <div style={{ height: 90, display: 'flex', gap: 10 }}>
          {coins.map((i) => <Coin key={i} s={80} />)}
        </div>
        <div style={{ transform: `scale(${pop})` }}>
          <Piggy />
        </div>
        <p style={headline(130, GREEN)}>${total}</p>
        <p style={headline(48, BLACK)}>back in your pocket</p>
        <svg width="140" height="140" viewBox="0 0 140 140" style={{ opacity: check }}>
          <circle cx="70" cy="70" r="62" fill={GREEN} />
          <path d="M38 72 L62 96 L104 46" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" />
        </svg>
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
