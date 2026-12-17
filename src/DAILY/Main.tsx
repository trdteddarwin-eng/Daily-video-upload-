import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const GREEN = '#10B981';
const RED = '#EF4444';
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

const CAL_DAYS = [17,18,19,20,21,22,23,24,25,26,27,28,29,30,31];

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleY = interpolate(frame, [0, 25], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleOp = interpolate(frame, [0, 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const calScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 25 });
  const badgeScale = spring({ frame, fps, config: { damping: 12, stiffness: 130 }, delay: 65 });
  const subOp = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: '0 80px' }}>

        <div style={{ opacity: titleOp, transform: `translateY(${titleY}px)` }}>
          <p style={{ ...headline(64, WHITE), lineHeight: 1.1 }}>THE CLOCK<br />IS TICKING</p>
        </div>

        <div style={{ transform: `scale(${calScale})`, transformOrigin: 'center' }}>
          <svg width="300" height="262" viewBox="0 0 300 262">
            <rect x="8" y="28" width="284" height="226" rx="14" fill={WHITE} />
            <rect x="8" y="28" width="284" height="56" rx="14" fill={ACCENT} />
            <rect x="8" y="68" width="284" height="16" fill={ACCENT} />
            <text x="150" y="62" textAnchor="middle" fill={BLACK} fontSize="22" fontFamily="Arial Black">DECEMBER 2026</text>
            <rect x="80" y="18" width="12" height="26" rx="6" fill="#999" />
            <rect x="208" y="18" width="12" height="26" rx="6" fill="#999" />
            {CAL_DAYS.map((d, i) => {
              const col = i % 5;
              const row = Math.floor(i / 5);
              const cx = 40 + col * 56;
              const cy = 112 + row * 54;
              const isFinal = d === 31;
              const isToday = d === 17;
              return (
                <g key={d}>
                  <circle cx={cx} cy={cy} r={20} fill={isFinal ? ACCENT : isToday ? '#333' : 'transparent'} />
                  <text x={cx} y={cy + 7} textAnchor="middle" fill={isFinal ? BLACK : isToday ? ACCENT : '#666'} fontSize="18" fontFamily="Arial Black">{d}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ transform: `scale(${badgeScale})`, transformOrigin: 'center', background: ACCENT, borderRadius: 20, paddingTop: 18, paddingBottom: 18, paddingLeft: 56, paddingRight: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <p style={{ ...headline(96, BLACK), lineHeight: 1 }}>14</p>
          <p style={headline(28, BLACK)}>DAYS LEFT</p>
        </div>

        <div style={{ opacity: subOp }}>
          <p style={{ ...headline(32, ACCENT), lineHeight: 1.3 }}>TO SAVE $38,000<br />TAX-FREE</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const leftScale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 20 });
  const arrowScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 60 });
  const rightScale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 90 });
  const labelOp = interpolate(frame, [115, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '0 60px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(44, BLACK), lineHeight: 1.2 }}>WHAT IS A<br />ROTH CONVERSION?</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 16 }}>

          <div style={{ transform: `scale(${leftScale})`, transformOrigin: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <svg width="110" height="120" viewBox="0 0 110 120">
              <path d="M18 28 L8 100 Q8 112 55 112 Q102 112 102 100 L92 28 Z" fill="#444" />
              <ellipse cx="55" cy="28" rx="37" ry="11" fill="#555" />
              <text x="55" y="68" textAnchor="middle" fill={WHITE} fontSize="11" fontFamily="Arial Black">TAXED</text>
              <text x="55" y="83" textAnchor="middle" fill={WHITE} fontSize="11" fontFamily="Arial Black">LATER</text>
              <circle cx="55" cy="16" r="8" fill={ACCENT} />
              <text x="55" y="20" textAnchor="middle" fill={BLACK} fontSize="10" fontFamily="Arial Black">$</text>
            </svg>
            <p style={headline(20, BLACK)}>TRADITIONAL</p>
            <div style={{ background: RED, borderRadius: 8, paddingTop: 6, paddingBottom: 6, paddingLeft: 14, paddingRight: 14 }}>
              <p style={headline(16, WHITE)}>PAY TAX LATER</p>
            </div>
          </div>

          <div style={{ transform: `scaleX(${arrowScale})`, transformOrigin: 'left center' }}>
            <svg width="80" height="40" viewBox="0 0 80 40">
              <line x1="0" y1="20" x2="58" y2="20" stroke={ACCENT} strokeWidth="5" />
              <polygon points="80,20 56,8 56,32" fill={ACCENT} />
            </svg>
          </div>

          <div style={{ transform: `scale(${rightScale})`, transformOrigin: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <svg width="110" height="120" viewBox="0 0 110 120">
              <path d="M18 28 L8 100 Q8 112 55 112 Q102 112 102 100 L92 28 Z" fill={GREEN} />
              <ellipse cx="55" cy="28" rx="37" ry="11" fill="#0d9f72" />
              <text x="55" y="62" textAnchor="middle" fill={WHITE} fontSize="11" fontFamily="Arial Black">NEVER</text>
              <text x="55" y="77" textAnchor="middle" fill={WHITE} fontSize="11" fontFamily="Arial Black">TAXED</text>
              <text x="55" y="92" textAnchor="middle" fill={WHITE} fontSize="11" fontFamily="Arial Black">AGAIN</text>
            </svg>
            <p style={headline(20, BLACK)}>ROTH IRA</p>
            <div style={{ background: GREEN, borderRadius: 8, paddingTop: 6, paddingBottom: 6, paddingLeft: 14, paddingRight: 14 }}>
              <p style={headline(16, WHITE)}>TAX FREE</p>
            </div>
          </div>

        </div>

        <div style={{ opacity: labelOp, background: BLACK, borderRadius: 18, paddingTop: 20, paddingBottom: 20, paddingLeft: 48, paddingRight: 48 }}>
          <p style={headline(28, ACCENT)}>PAY TAX ONCE — NEVER AGAIN</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const BRACKET_ROWS = [
  { label: '10%', widthPct: 0.28 },
  { label: '12%', widthPct: 0.52 },
  { label: '22%', widthPct: 0.78 },
  { label: '24%', widthPct: 1.0 },
];

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const barsReveal = interpolate(frame, [15, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const markerOp = interpolate(frame, [65, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fillProg = interpolate(frame, [100, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctaOp = interpolate(frame, [165, 195], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const maxW = 500;
  const barH = 44;

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '0 80px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(44, WHITE), lineHeight: 1.2 }}>DECEMBER IS THE<br />PERFECT TIME</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {BRACKET_ROWS.map((b) => {
            const isTarget = b.label === '22%';
            const baseW = Math.max(0, maxW * b.widthPct * barsReveal);
            const fillW = isTarget ? Math.max(0, baseW * fillProg * 0.75) : 0;
            return (
              <div key={b.label} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 16 }}>
                <p style={{ fontFamily: FONT, fontSize: 26, color: isTarget ? ACCENT : '#888', margin: 0, width: 64, textAlign: 'right' as const }}>{b.label}</p>
                <div style={{ position: 'relative' as const, width: maxW, height: barH, background: '#222', borderRadius: 6, overflow: 'hidden' as const }}>
                  <div style={{ width: baseW, height: barH, background: isTarget ? '#2a2a2a' : '#1a1a1a', borderRadius: 6 }} />
                  {isTarget && (
                    <div style={{ position: 'absolute' as const, top: 0, left: 0, width: fillW, height: barH, background: ACCENT, borderRadius: 6, opacity: 0.9 }} />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ opacity: markerOp, background: ACCENT, borderRadius: 14, paddingTop: 14, paddingBottom: 14, paddingLeft: 40, paddingRight: 40 }}>
          <p style={headline(26, BLACK)}>YOU CAN SEE YOUR BRACKET ROOM</p>
        </div>

        <div style={{ opacity: ctaOp }}>
          <p style={{ ...headline(30, GREEN), lineHeight: 1.3 }}>FILL IT UP WITH<br />ROTH DOLLARS NOW</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const row1Scale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 20 });
  const row2Scale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 60 });
  const row3Scale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 100 });
  const badgeScale = spring({ frame, fps, config: { damping: 12, stiffness: 130 }, delay: 145 });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '0 80px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(44, BLACK), lineHeight: 1.2 }}>THE MATH IS<br />UNDENIABLE</p>
        </div>

        <div style={{ transform: `scale(${row1Scale})`, transformOrigin: 'center', background: BLACK, borderRadius: 16, paddingTop: 18, paddingBottom: 18, paddingLeft: 44, paddingRight: 44, display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg width="40" height="40" viewBox="0 0 40 40">
            <rect x="4" y="8" width="32" height="28" rx="4" fill="none" stroke={ACCENT} strokeWidth="2.5" />
            <line x1="4" y1="16" x2="36" y2="16" stroke={ACCENT} strokeWidth="2.5" />
            <text x="20" y="30" textAnchor="middle" fill={ACCENT} fontSize="12" fontFamily="Arial Black">$</text>
          </svg>
          <p style={headline(28, WHITE)}>CONVERT $47,000 → ROTH</p>
        </div>

        <div style={{ transform: `scale(${row2Scale})`, transformOrigin: 'center', background: '#1a1a1a', borderRadius: 16, paddingTop: 18, paddingBottom: 18, paddingLeft: 44, paddingRight: 44, display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg width="40" height="40" viewBox="0 0 40 40">
            <polyline points="4,32 12,22 20,18 28,12 36,4" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
            <polygon points="36,4 30,8 36,10" fill={GREEN} />
          </svg>
          <p style={headline(28, WHITE)}>GROWS TO $199,000</p>
          <p style={{ ...headline(22, '#888'), marginLeft: 8 }}>30 YRS</p>
        </div>

        <div style={{ transform: `scale(${row3Scale})`, transformOrigin: 'center', display: 'flex', flexDirection: 'row', gap: 16 }}>
          <div style={{ background: RED, borderRadius: 14, paddingTop: 16, paddingBottom: 16, paddingLeft: 28, paddingRight: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <p style={headline(18, WHITE)}>TRADITIONAL</p>
            <p style={{ ...headline(32, WHITE), lineHeight: 1 }}>−$44K</p>
            <p style={headline(16, WHITE)}>IN TAXES</p>
          </div>
          <div style={{ background: GREEN, borderRadius: 14, paddingTop: 16, paddingBottom: 16, paddingLeft: 28, paddingRight: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <p style={headline(18, WHITE)}>ROTH</p>
            <p style={{ ...headline(32, WHITE), lineHeight: 1 }}>$0</p>
            <p style={headline(16, WHITE)}>IN TAXES</p>
          </div>
        </div>

        <div style={{ transform: `scale(${badgeScale})`, transformOrigin: 'center', background: ACCENT, borderRadius: 18, paddingTop: 16, paddingBottom: 16, paddingLeft: 48, paddingRight: 48 }}>
          <p style={headline(30, BLACK)}>AVERAGE LIFETIME GAIN: $38K</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const phoneScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 20 });
  const step1Scale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 65 });
  const step2Scale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 95 });
  const badgeOp = interpolate(frame, [125, 155], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 80px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(44, WHITE), lineHeight: 1.2 }}>TAKES 10<br />MINUTES</p>
        </div>

        <div style={{ transform: `scale(${phoneScale})`, transformOrigin: 'center' }}>
          <svg width="200" height="300" viewBox="0 0 200 300">
            <rect x="6" y="6" width="188" height="288" rx="24" fill={BLACK} />
            <rect x="14" y="14" width="172" height="272" rx="18" fill="#0a0a0a" />
            <rect x="14" y="14" width="172" height="48" rx="18" fill="#1a3a1a" />
            <rect x="14" y="44" width="172" height="18" fill="#1a3a1a" />
            <text x="100" y="43" textAnchor="middle" fill={GREEN} fontSize="15" fontFamily="Arial Black">My Brokerage</text>
            <rect x="24" y="72" width="152" height="36" rx="8" fill="#111" />
            <text x="100" y="95" textAnchor="middle" fill={WHITE} fontSize="13" fontFamily="Arial Black">Roth Conversion</text>
            <rect x="24" y="116" width="152" height="1" fill="#222" />
            <text x="34" y="136" fill="#888" fontSize="11" fontFamily="Arial">Amount</text>
            <rect x="24" y="140" width="152" height="28" rx="6" fill="#161616" />
            <text x="100" y="159" textAnchor="middle" fill={ACCENT} fontSize="14" fontFamily="Arial Black">$47,000</text>
            <rect x="34" y="192" width="132" height="30" rx="8" fill={ACCENT} />
            <text x="100" y="211" textAnchor="middle" fill={BLACK} fontSize="13" fontFamily="Arial Black">CONVERT NOW</text>
            <rect x="80" y="260" width="40" height="6" rx="3" fill="#333" />
          </svg>
        </div>

        <div style={{ transform: `scale(${step1Scale})`, transformOrigin: 'center', background: '#1a1a1a', borderRadius: 14, paddingTop: 16, paddingBottom: 16, paddingLeft: 36, paddingRight: 36 }}>
          <p style={headline(26, WHITE)}>LOG IN → FIND "ROTH CONVERSION"</p>
        </div>

        <div style={{ transform: `scale(${step2Scale})`, transformOrigin: 'center', background: '#1a1a1a', borderRadius: 14, paddingTop: 16, paddingBottom: 16, paddingLeft: 36, paddingRight: 36 }}>
          <p style={headline(26, WHITE)}>ENTER AMOUNT → CONFIRM</p>
        </div>

        <div style={{ opacity: badgeOp, background: RED, borderRadius: 14, paddingTop: 14, paddingBottom: 14, paddingLeft: 36, paddingRight: 36 }}>
          <p style={headline(26, WHITE)}>72% WHO QUALIFY NEVER DO THIS</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const step1Scale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 20 });
  const step2Scale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 60 });
  const step3Scale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 100 });
  const checkScale = spring({ frame, fps, config: { damping: 12, stiffness: 130 }, delay: 145 });
  const ctaOp = interpolate(frame, [165, 190], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '0 80px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(52, BLACK), lineHeight: 1.2 }}>DO THIS<br />THIS WEEK</p>
        </div>

        <div style={{ transform: `scale(${step1Scale})`, transformOrigin: 'center', background: BLACK, borderRadius: 16, paddingTop: 18, paddingBottom: 18, paddingLeft: 36, paddingRight: 36, display: 'flex', alignItems: 'center', gap: 20, width: '100%' }}>
          <div style={{ background: ACCENT, borderRadius: 50, width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <p style={{ ...headline(30, BLACK), lineHeight: 1 }}>1</p>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 26, color: WHITE, textTransform: 'uppercase' as const, margin: 0, letterSpacing: '0.04em' }}>CHECK YOUR 2026 INCOME</p>
        </div>

        <div style={{ transform: `scale(${step2Scale})`, transformOrigin: 'center', background: BLACK, borderRadius: 16, paddingTop: 18, paddingBottom: 18, paddingLeft: 36, paddingRight: 36, display: 'flex', alignItems: 'center', gap: 20, width: '100%' }}>
          <div style={{ background: ACCENT, borderRadius: 50, width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <p style={{ ...headline(30, BLACK), lineHeight: 1 }}>2</p>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 26, color: WHITE, textTransform: 'uppercase' as const, margin: 0, letterSpacing: '0.04em' }}>CALL YOUR CUSTODIAN</p>
        </div>

        <div style={{ transform: `scale(${step3Scale})`, transformOrigin: 'center', background: BLACK, borderRadius: 16, paddingTop: 18, paddingBottom: 18, paddingLeft: 36, paddingRight: 36, display: 'flex', alignItems: 'center', gap: 20, width: '100%' }}>
          <div style={{ background: ACCENT, borderRadius: 50, width: 52, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <p style={{ ...headline(30, BLACK), lineHeight: 1 }}>3</p>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 26, color: WHITE, textTransform: 'uppercase' as const, margin: 0, letterSpacing: '0.04em' }}>CONVERT BEFORE JAN 1</p>
        </div>

        <div style={{ transform: `scale(${checkScale})`, transformOrigin: 'center' }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="37" fill={GREEN} />
            <polyline points="22,40 34,52 58,28" fill="none" stroke={WHITE} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div style={{ opacity: ctaOp }}>
          <p style={{ ...headline(28, BLACK), lineHeight: 1.3 }}>FOLLOW FOR DAILY<br />MONEY MOVES</p>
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



