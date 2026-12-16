import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#10B981';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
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

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleY = interpolate(frame, [0, 25], [50, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleOp = interpolate(frame, [0, 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const personOp = interpolate(frame, [15, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const badgeScale = spring({ frame, fps, config: { damping: 14, stiffness: 120 }, delay: 40 });
  const subOp = interpolate(frame, [70, 95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: '0 80px' }}>

        <div style={{ opacity: titleOp, transform: `translateY(${titleY}px)` }}>
          <p style={{ ...headline(68, WHITE), lineHeight: 1.1 }}>YOUR SSA<br />RECORD</p>
        </div>

        <svg width="150" height="210" viewBox="0 0 150 210" style={{ opacity: personOp }}>
          <circle cx="75" cy="50" r="40" fill={WHITE} />
          <path d="M20 110 Q20 90 75 90 Q130 90 130 110 L136 205 Q136 210 75 210 Q14 210 14 205 Z" fill={WHITE} />
          <path d="M20 112 L4 162 Q2 168 12 170 L32 138" fill={WHITE} />
          <path d="M130 112 L146 162 Q148 168 138 170 L118 138" fill={WHITE} />
          <circle cx="75" cy="160" r="26" fill={RED} />
          <text x="75" y="168" textAnchor="middle" fill={WHITE} fontSize="28" fontFamily="Arial Black" fontWeight="bold">!</text>
        </svg>

        <div style={{ transform: `scale(${badgeScale})`, transformOrigin: 'center', background: RED, borderRadius: 20, paddingTop: 20, paddingBottom: 20, paddingLeft: 56, paddingRight: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <p style={{ ...headline(100, WHITE), lineHeight: 1 }}>4%</p>
          <p style={headline(28, WHITE)}>OF RECORDS</p>
          <p style={headline(28, WHITE)}>HAVE ERRORS</p>
        </div>

        <div style={{ opacity: subOp }}>
          <p style={{ ...headline(32, ACCENT), letterSpacing: '0.08em' }}>YOURS MIGHT BE ONE OF THEM</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const box1Op = interpolate(frame, [5, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const arrow1Scale = spring({ frame, fps, config: { damping: 15, stiffness: 80 }, delay: 35 });
  const box2Op = interpolate(frame, [45, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const arrow2Scale = spring({ frame, fps, config: { damping: 15, stiffness: 80 }, delay: 70 });
  const box3Op = interpolate(frame, [80, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const warnY = interpolate(frame, [110, 140], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const warnOp = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 70px', gap: 20 }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(44, BLACK), lineHeight: 1.2 }}>HOW ERRORS<br />GET INSIDE</p>
        </div>

        <div style={{ opacity: box1Op, background: BLACK, borderRadius: 16, paddingTop: 20, paddingBottom: 20, paddingLeft: 48, paddingRight: 48, display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="48" height="48" viewBox="0 0 48 48">
            <rect x="6" y="20" width="36" height="26" rx="2" fill="none" stroke={WHITE} strokeWidth="3" />
            <polygon points="24,4 2,22 46,22" fill={WHITE} />
            <rect x="16" y="30" width="8" height="16" fill={ACCENT} />
            <rect x="28" y="30" width="8" height="16" fill={ACCENT} />
          </svg>
          <p style={{ fontFamily: FONT, fontSize: 32, color: WHITE, textTransform: 'uppercase' as const, margin: 0 }}>YOUR EMPLOYER</p>
        </div>

        <div style={{ transform: `scaleY(${arrow1Scale})`, transformOrigin: 'top', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <p style={{ fontFamily: FONT, fontSize: 20, color: RED, textTransform: 'uppercase' as const, margin: 0, letterSpacing: '0.08em' }}>FILES W-2 (SOMETIMES WRONG)</p>
          <svg width="28" height="36" viewBox="0 0 28 36">
            <line x1="14" y1="0" x2="14" y2="26" stroke={BLACK} strokeWidth="4" />
            <polygon points="14,36 4,20 24,20" fill={BLACK} />
          </svg>
        </div>

        <div style={{ opacity: box2Op, background: '#1E40AF', borderRadius: 16, paddingTop: 20, paddingBottom: 20, paddingLeft: 48, paddingRight: 48, display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="48" height="48" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="21" fill="none" stroke={WHITE} strokeWidth="3" />
            <text x="24" y="29" textAnchor="middle" fill={WHITE} fontSize="16" fontFamily="Arial Black">SSA</text>
          </svg>
          <p style={{ fontFamily: FONT, fontSize: 32, color: WHITE, textTransform: 'uppercase' as const, margin: 0 }}>SOCIAL SECURITY</p>
        </div>

        <div style={{ transform: `scaleY(${arrow2Scale})`, transformOrigin: 'top', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <p style={{ fontFamily: FONT, fontSize: 20, color: RED, textTransform: 'uppercase' as const, margin: 0, letterSpacing: '0.08em' }}>RECORDS IT AS-IS</p>
          <svg width="28" height="36" viewBox="0 0 28 36">
            <line x1="14" y1="0" x2="14" y2="26" stroke={BLACK} strokeWidth="4" />
            <polygon points="14,36 4,20 24,20" fill={BLACK} />
          </svg>
        </div>

        <div style={{ opacity: box3Op, background: RED, borderRadius: 16, paddingTop: 20, paddingBottom: 20, paddingLeft: 48, paddingRight: 48, display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="48" height="48" viewBox="0 0 48 48">
            <rect x="8" y="4" width="32" height="40" rx="3" fill="none" stroke={WHITE} strokeWidth="3" />
            <line x1="14" y1="16" x2="34" y2="16" stroke={WHITE} strokeWidth="2.5" />
            <line x1="14" y1="24" x2="34" y2="24" stroke={WHITE} strokeWidth="2.5" />
            <line x1="14" y1="32" x2="24" y2="32" stroke={WHITE} strokeWidth="2.5" />
          </svg>
          <p style={{ fontFamily: FONT, fontSize: 32, color: WHITE, textTransform: 'uppercase' as const, margin: 0 }}>YOUR RECORD</p>
        </div>

        <div style={{ transform: `translateY(${warnY}px)`, opacity: warnOp, background: RED, borderRadius: 14, paddingTop: 16, paddingBottom: 16, paddingLeft: 36, paddingRight: 36 }}>
          <p style={headline(26, WHITE)}>NO ERROR CHECKING — EVER</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const BAR_HEIGHTS_S3 = [75, 82, 68, 90, 78, 85, 92, 70, 88, 95, 83, 76, 91, 87, 94, 89, 96, 82, 93, 85, 97, 90, 88, 93, 86, 91, 95, 88, 92, 97, 94, 90, 96, 93, 89];

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const barsReveal = interpolate(frame, [15, 75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const errorOp = interpolate(frame, [85, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const statScale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 115 });

  const chartW = 900;
  const chartH = 280;
  const errorIndex = 12;
  const barW = Math.floor(chartW / (BAR_HEIGHTS_S3.length * 1.6));
  const gap = Math.floor(chartW / BAR_HEIGHTS_S3.length) - barW;

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 80px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(48, WHITE), lineHeight: 1.2 }}>YOUR 35 HIGHEST<br />EARNING YEARS</p>
        </div>

        <svg width={chartW} height={chartH} viewBox={`0 0 ${chartW} ${chartH}`}>
          {BAR_HEIGHTS_S3.map((h, i) => {
            const isError = i === errorIndex;
            const rawH = (h / 100) * (chartH - 20) * barsReveal;
            const finalH = isError
              ? Math.max(0, rawH * (1 - errorOp * 0.9))
              : Math.max(0, rawH);
            const x = i * (barW + gap);
            const y = chartH - finalH;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={barW}
                height={Math.max(0, finalH)}
                fill={isError ? RED : ACCENT}
                opacity={isError ? 1 : 0.8}
              />
            );
          })}
        </svg>

        <div style={{ opacity: errorOp, background: RED, borderRadius: 16, paddingTop: 18, paddingBottom: 18, paddingLeft: 44, paddingRight: 44, display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg width="30" height="30" viewBox="0 0 30 30">
            <circle cx="15" cy="15" r="13" fill="none" stroke={WHITE} strokeWidth="2.5" />
            <text x="15" y="20" textAnchor="middle" fill={WHITE} fontSize="18" fontFamily="Arial Black">!</text>
          </svg>
          <p style={headline(28, WHITE)}>ONE MISSING YEAR = ZERO</p>
        </div>

        <div style={{ transform: `scale(${statScale})`, transformOrigin: 'center' }}>
          <p style={{ ...headline(34, ACCENT), textAlign: 'center', lineHeight: 1.3 }}>THAT ZERO LOWERS YOUR CHECK<br />FOR THE REST OF YOUR LIFE</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const phoneScale = spring({ frame, fps, config: { damping: 14, stiffness: 100 }, delay: 20 });
  const urlScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 70 });
  const badgeOp = interpolate(frame, [100, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const years = [2024, 2023, 2022, 2021];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: '0 80px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(48, BLACK), lineHeight: 1.2 }}>THE FIX IS<br />FREE &amp; FAST</p>
        </div>

        <div style={{ transform: `scale(${phoneScale})`, transformOrigin: 'center' }}>
          <svg width="240" height="360" viewBox="0 0 240 360">
            <rect x="8" y="8" width="224" height="344" rx="28" fill={BLACK} />
            <rect x="18" y="18" width="204" height="324" rx="20" fill="#0d1117" />
            <rect x="18" y="18" width="204" height="52" rx="20" fill="#1E40AF" />
            <rect x="18" y="52" width="204" height="18" fill="#1E40AF" />
            <text x="120" y="50" textAnchor="middle" fill={WHITE} fontSize="17" fontFamily="Arial Black">Social Security</text>
            <rect x="28" y="82" width="184" height="26" rx="8" fill="#1a1a2a" />
            <text x="120" y="99" textAnchor="middle" fill={ACCENT} fontSize="12" fontFamily="Arial Black">ssa.gov/myaccount</text>
            <text x="38" y="128" fill="#888" fontSize="11" fontFamily="Arial">Earnings Record</text>
            <rect x="28" y="136" width="184" height="2" fill="#222" />
            {years.map((yr, i) => {
              const yPos = 148 + i * 34;
              const isErr = yr === 2022;
              return (
                <g key={yr}>
                  <text x="38" y={yPos + 14} fill={isErr ? RED : WHITE} fontSize="13" fontFamily="Arial Black">{yr}</text>
                  <text x="202" y={yPos + 14} textAnchor="end" fill={isErr ? RED : ACCENT} fontSize="13" fontFamily="Arial Black">
                    {isErr ? '!! MISSING' : '$58,420'}
                  </text>
                  <rect x="28" y={yPos + 20} width="184" height="1" fill="#222" />
                </g>
              );
            })}
            <rect x="48" y="300" width="144" height="34" rx="10" fill={ACCENT} />
            <text x="120" y="321" textAnchor="middle" fill={BLACK} fontSize="14" fontFamily="Arial Black">SIGN IN FREE</text>
          </svg>
        </div>

        <div style={{ transform: `scale(${urlScale})`, transformOrigin: 'center', background: BLACK, borderRadius: 18, paddingTop: 20, paddingBottom: 20, paddingLeft: 48, paddingRight: 48 }}>
          <p style={{ ...headline(36, ACCENT), letterSpacing: '0.08em' }}>SSA.GOV/MYACCOUNT</p>
        </div>

        <div style={{ opacity: badgeOp, background: ACCENT, borderRadius: 16, paddingTop: 16, paddingBottom: 16, paddingLeft: 44, paddingRight: 44 }}>
          <p style={headline(30, BLACK)}>5 MINUTES · COMPLETELY FREE</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bar1Grow = interpolate(frame, [20, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bar2Grow = interpolate(frame, [30, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gapOp = interpolate(frame, [85, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const piggyScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 }, delay: 110 });

  const maxH = 260;
  const correctH = Math.max(0, maxH * bar1Grow);
  const errorH = Math.max(0, maxH * 0.68 * bar2Grow);

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 80px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(44, WHITE), lineHeight: 1.2 }}>CATCH ONE ERROR —<br />RESTORE THIS</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'center', gap: 60 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <p style={{ ...headline(26, ACCENT), marginBottom: 8 }}>CORRECTED</p>
            <div style={{ width: 140, height: correctH, background: ACCENT, borderRadius: '8px 8px 0 0' }} />
            <p style={{ ...headline(32, ACCENT), marginTop: 8 }}>$1,850/mo</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <p style={{ ...headline(26, RED), marginBottom: 8 }}>WITH ERROR</p>
            <div style={{ width: 140, height: errorH, background: RED, borderRadius: '8px 8px 0 0' }} />
            <p style={{ ...headline(32, RED), marginTop: 8 }}>$1,256/mo</p>
          </div>
        </div>

        <div style={{ opacity: gapOp, background: ACCENT, borderRadius: 18, paddingTop: 20, paddingBottom: 20, paddingLeft: 56, paddingRight: 56, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <p style={headline(28, BLACK)}>LIFETIME DIFFERENCE</p>
          <p style={{ ...headline(80, BLACK), lineHeight: 1 }}>$78K</p>
        </div>

        <div style={{ transform: `scale(${piggyScale})`, transformOrigin: 'center' }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <ellipse cx="40" cy="50" rx="28" ry="22" fill={ACCENT} />
            <circle cx="62" cy="38" r="14" fill={ACCENT} />
            <ellipse cx="58" cy="28" rx="6" ry="8" fill={ACCENT} />
            <ellipse cx="58" cy="29" rx="3.5" ry="5" fill="#F9A825" />
            <ellipse cx="72" cy="42" rx="8" ry="6" fill="#F9A825" />
            <circle cx="70" cy="42" r="1.5" fill={BLACK} />
            <circle cx="74" cy="42" r="1.5" fill={BLACK} />
            <circle cx="66" cy="34" r="2.5" fill={BLACK} />
            <rect x="33" y="30" width="14" height="4" rx="2" fill={BLACK} opacity={0.4} />
            <rect x="22" y="66" width="10" height="14" rx="4" fill={ACCENT} />
            <rect x="36" y="68" width="10" height="12" rx="4" fill={ACCENT} />
            <rect x="50" y="68" width="10" height="12" rx="4" fill={ACCENT} />
          </svg>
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
  const checkScale = spring({ frame, fps, config: { damping: 12, stiffness: 130 }, delay: 140 });
  const ctaOp = interpolate(frame, [160, 185], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 80px' }}>

        <div style={{ opacity: titleOp }}>
          <p style={{ ...headline(52, BLACK), lineHeight: 1.2 }}>DO THIS<br />RIGHT NOW</p>
        </div>

        <div style={{ transform: `scale(${step1Scale})`, transformOrigin: 'center', background: BLACK, borderRadius: 16, paddingTop: 20, paddingBottom: 20, paddingLeft: 40, paddingRight: 40, display: 'flex', alignItems: 'center', gap: 24, width: '100%' }}>
          <div style={{ background: ACCENT, borderRadius: 50, width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <p style={{ ...headline(32, BLACK), lineHeight: 1 }}>1</p>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 26, color: WHITE, textTransform: 'uppercase' as const, margin: 0, letterSpacing: '0.04em' }}>GO TO SSA.GOV/MYACCOUNT</p>
        </div>

        <div style={{ transform: `scale(${step2Scale})`, transformOrigin: 'center', background: BLACK, borderRadius: 16, paddingTop: 20, paddingBottom: 20, paddingLeft: 40, paddingRight: 40, display: 'flex', alignItems: 'center', gap: 24, width: '100%' }}>
          <div style={{ background: ACCENT, borderRadius: 50, width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <p style={{ ...headline(32, BLACK), lineHeight: 1 }}>2</p>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 26, color: WHITE, textTransform: 'uppercase' as const, margin: 0, letterSpacing: '0.04em' }}>CHECK EVERY EARNING YEAR</p>
        </div>

        <div style={{ transform: `scale(${step3Scale})`, transformOrigin: 'center', background: BLACK, borderRadius: 16, paddingTop: 20, paddingBottom: 20, paddingLeft: 40, paddingRight: 40, display: 'flex', alignItems: 'center', gap: 24, width: '100%' }}>
          <div style={{ background: RED, borderRadius: 50, width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <p style={{ ...headline(32, WHITE), lineHeight: 1 }}>3</p>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 26, color: WHITE, textTransform: 'uppercase' as const, margin: 0, letterSpacing: '0.04em' }}>DISPUTE ANYTHING WRONG</p>
        </div>

        <div style={{ transform: `scale(${checkScale})`, transformOrigin: 'center' }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="37" fill={ACCENT} />
            <polyline points="22,40 34,52 58,28" fill="none" stroke={BLACK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div style={{ opacity: ctaOp }}>
          <p style={{ ...headline(30, BLACK), textAlign: 'center', lineHeight: 1.3 }}>5 MINUTES TO PROTECT<br />YOUR WHOLE RETIREMENT</p>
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
