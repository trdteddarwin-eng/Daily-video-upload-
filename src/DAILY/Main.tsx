import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#10B981';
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
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boxSpring = spring({ frame, fps, config: { damping: 14, stiffness: 100, mass: 1 } });
  const boxY = interpolate(boxSpring, [0, 1], [-400, 0]);

  const text1Opacity = interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const text1Y = interpolate(frame, [30, 50], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const text2Opacity = interpolate(frame, [70, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const text2Y = interpolate(frame, [70, 90], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const billData = [
    { xOff: -60, startF: 20 },
    { xOff: 20, startF: 35 },
    { xOff: -20, startF: 50 },
    { xOff: 60, startF: 42 },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ transform: `translateY(${boxY}px)`, marginBottom: 32 }}>
          <svg width="200" height="170" viewBox="0 0 200 170">
            <rect x="15" y="75" width="170" height="85" rx="10" fill={ACCENT} />
            <rect x="5" y="55" width="190" height="28" rx="8" fill="#059669" />
            <rect x="82" y="62" width="36" height="8" rx="4" fill={BG_DARK} />
            <path d="M100 130 C100 130 76 118 76 104 C76 97 82 93 88 95 C92 96 98 101 100 104 C102 101 108 96 112 95 C118 93 124 97 124 104 C124 118 100 130 100 130Z" fill="white" />
            <text x="100" y="155" textAnchor="middle" fill="white" fontSize="13" fontFamily="Arial Black" letterSpacing="2">CHARITY</text>
          </svg>
        </div>

        {billData.map((b, i) => {
          const bf = Math.max(0, frame - b.startF);
          const by = interpolate(bf, [0, 45], [-100, 450], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const bo = interpolate(bf, [0, 5, 40, 45], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <svg
              key={i}
              width="56"
              height="28"
              viewBox="0 0 56 28"
              style={{ position: 'absolute', top: 0, left: `calc(50% + ${b.xOff}px - 28px)`, transform: `translateY(${by + 400}px)`, opacity: bo }}
            >
              <rect x="2" y="2" width="52" height="24" rx="4" fill="#16A34A" stroke="#15803D" strokeWidth="1.5" />
              <text x="28" y="17" textAnchor="middle" fill="white" fontSize="13" fontFamily="Arial Black">$</text>
            </svg>
          );
        })}

        <div style={{ ...headline(50, WHITE), opacity: text1Opacity, transform: `translateY(${text1Y}px)`, marginBottom: 20, lineHeight: 1.1 }}>
          YOU'RE DONATING<br />CASH TO CHARITY
        </div>

        <div style={{ ...headline(42, ACCENT), opacity: text2Opacity, transform: `translateY(${text2Y}px)`, lineHeight: 1.1 }}>
          THAT'S A<br />$4,700 MISTAKE
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const billSpring = spring({ frame, fps, config: { damping: 14, stiffness: 100, mass: 1 } });
  const billX = interpolate(billSpring, [0, 1], [-600, 0]);

  const stampFrame = Math.max(0, frame - 60);
  const stampSpring = spring({ frame: stampFrame, fps, config: { damping: 10, stiffness: 220, mass: 0.8 } });
  const stampY = interpolate(stampSpring, [0, 1], [-200, 0]);
  const stampOpacity = interpolate(stampFrame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const amountFrame = Math.max(0, frame - 90);
  const amountProgress = interpolate(amountFrame, [0, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const displayAmount = Math.round(10000 - amountProgress * 2400);

  const titleOpacity = interpolate(frame, [15, 35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subOpacity = interpolate(frame, [100, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ ...headline(44, BLACK), opacity: titleOpacity, marginBottom: 50, lineHeight: 1.1 }}>
          THE PROBLEM WITH<br />DONATING CASH
        </div>

        <div style={{ transform: `translateX(${billX}px)`, position: 'relative', marginBottom: 40 }}>
          <svg width="300" height="140" viewBox="0 0 300 140">
            <rect x="5" y="5" width="290" height="130" rx="10" fill="#16A34A" stroke="#15803D" strokeWidth="2" />
            <rect x="15" y="15" width="270" height="110" rx="6" fill="none" stroke="#22C55E" strokeWidth="1.5" />
            <circle cx="150" cy="65" r="30" fill="#15803D" />
            <text x="150" y="73" textAnchor="middle" fill="white" fontSize="28" fontFamily="Arial Black">$</text>
            <text x="150" y="122" textAnchor="middle" fill="white" fontSize="22" fontFamily="Arial Black">{`$${displayAmount.toLocaleString()}`}</text>
          </svg>
          <div style={{ position: 'absolute', top: -20, left: '50%', transform: `translateX(-50%) translateY(${stampY}px)`, opacity: stampOpacity }}>
            <svg width="140" height="62" viewBox="0 0 140 62">
              <rect x="2" y="2" width="136" height="58" rx="6" fill="#EF4444" stroke="#DC2626" strokeWidth="2" />
              <text x="70" y="28" textAnchor="middle" fill="white" fontSize="22" fontFamily="Arial Black" letterSpacing="4">TAX</text>
              <text x="70" y="50" textAnchor="middle" fill="white" fontSize="13" fontFamily="Arial Black">UP TO 24%</text>
            </svg>
          </div>
        </div>

        <div style={{ ...headline(36, '#EF4444'), opacity: titleOpacity, lineHeight: 1.2 }}>
          IRS TAKES 24% FIRST
        </div>
        <div style={{ ...headline(28, BLACK), opacity: subOpacity, marginTop: 20, lineHeight: 1.2 }}>
          YOU'RE GIVING SHRUNKEN DOLLARS
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stockSpring = spring({ frame, fps, config: { damping: 14, stiffness: 100, mass: 1 } });
  const stockX = interpolate(stockSpring, [0, 1], [-500, 0]);

  const arrowProgress = interpolate(frame, [40, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const heartFrame = Math.max(0, frame - 85);
  const heartSpring = spring({ frame: heartFrame, fps, config: { damping: 12, stiffness: 150, mass: 0.8 } });
  const heartScale = interpolate(heartSpring, [0, 1], [0, 1]);

  const zeroOpacity = interpolate(frame, [115, 135], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleOpacity = interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const arrowEndX = 80 * arrowProgress;

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <div style={{ ...headline(44, WHITE), opacity: titleOpacity, marginBottom: 50, lineHeight: 1.1 }}>
          DONATE THE STOCK<br />DIRECTLY
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 50 }}>
          <div style={{ transform: `translateX(${stockX}px)` }}>
            <svg width="160" height="120" viewBox="0 0 160 120">
              <rect x="5" y="5" width="150" height="110" rx="8" fill="#1E3A5F" stroke={ACCENT} strokeWidth="2" />
              <polyline points="20,85 40,70 60,75 80,55 100,60 120,40 140,45" stroke={ACCENT} strokeWidth="3" fill="none" strokeLinecap="round" />
              <text x="80" y="108" textAnchor="middle" fill={ACCENT} fontSize="12" fontFamily="Arial Black" letterSpacing="2">STOCK</text>
              <text x="80" y="30" textAnchor="middle" fill="white" fontSize="18" fontFamily="Arial Black">$20K</text>
            </svg>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <svg width="80" height="30" viewBox="0 0 80 30">
              <line x1="0" y1="15" x2={arrowEndX} y2="15" stroke={ACCENT} strokeWidth="4" strokeLinecap="round" />
              {arrowProgress > 0.88 && (
                <polygon points="70,8 80,15 70,22" fill={ACCENT} />
              )}
            </svg>
            <div style={{ ...headline(16, '#EF4444'), opacity: zeroOpacity }}>NO TAX</div>
          </div>

          <div style={{ transform: `scale(${heartScale})` }}>
            <svg width="130" height="120" viewBox="0 0 130 120">
              <circle cx="65" cy="52" r="50" fill={ACCENT} />
              <path d="M65 85 C65 85 36 68 36 47 C36 38 44 32 51 35 C55 37 62 44 65 49 C68 44 75 37 79 35 C86 32 94 38 94 47 C94 68 65 85 65 85Z" fill="white" />
              <text x="65" y="112" textAnchor="middle" fill={ACCENT} fontSize="12" fontFamily="Arial Black" letterSpacing="1">CHARITY</text>
            </svg>
          </div>
        </div>

        <div style={{ ...headline(44, ACCENT), opacity: zeroOpacity, lineHeight: 1.1 }}>
          IRS GETS ZERO<br />YOU DEDUCT FULL VALUE
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labelsOpacity = interpolate(frame, [100, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const savingsOpacity = interpolate(frame, [140, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const bar1Spring = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 18, stiffness: 100, mass: 1 } });
  const bar1H = interpolate(bar1Spring, [0, 1], [0, 200]);

  const bar2Spring = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 18, stiffness: 100, mass: 1 } });
  const bar2H = interpolate(bar2Spring, [0, 1], [0, 240]);

  const bar1Total = Math.max(0, Math.floor(bar1H));
  const bar1Tax = Math.max(0, Math.floor(bar1H * 0.24));
  const bar1Donated = Math.max(0, Math.floor(bar1H * 0.76));
  const bar2Total = Math.max(0, Math.floor(bar2H));

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <div style={{ ...headline(44, BLACK), opacity: titleOpacity, marginBottom: 40 }}>
          THE NUMBERS
        </div>

        <svg width="860" height="320" viewBox="0 0 860 320">
          <line x1="40" y1="300" x2="820" y2="300" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="100" y={300 - bar1Donated} width="180" height={bar1Donated} fill="#16A34A" rx="4" />
          <rect x="100" y={300 - bar1Total} width="180" height={bar1Tax} fill="#EF4444" rx="4" />
          <rect x="580" y={300 - bar2Total} width="180" height={bar2Total} fill={ACCENT} rx="4" />
          <text x="190" y="290" textAnchor="middle" fill="white" fontSize="16" fontFamily="Arial Black" opacity={labelsOpacity}>$17,600</text>
          <text x="670" y="290" textAnchor="middle" fill="white" fontSize="16" fontFamily="Arial Black" opacity={labelsOpacity}>$20,000</text>
        </svg>

        <div style={{ display: 'flex', gap: 220, marginBottom: 30, opacity: labelsOpacity }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ ...headline(26, '#EF4444') }}>CASH PATH</div>
            <div style={{ ...headline(18, BLACK) }}>$2,400 TO TAX</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ ...headline(26, ACCENT) }}>STOCK PATH</div>
            <div style={{ ...headline(18, BLACK) }}>ZERO TAX</div>
          </div>
        </div>

        <div style={{ opacity: savingsOpacity, background: ACCENT, borderRadius: 16, padding: '18px 44px' }}>
          <div style={{ ...headline(52, WHITE) }}>YOU SAVE $4,700</div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({ frame, fps, config: { damping: 14, stiffness: 100, mass: 1 } });
  const phoneY = interpolate(phoneSpring, [0, 1], [600, 0]);

  const step1Opacity = interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const step2Opacity = interpolate(frame, [80, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const step3Opacity = interpolate(frame, [120, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const titleOpacity = interpolate(frame, [10, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ ...headline(44, WHITE), opacity: titleOpacity, marginBottom: 40, lineHeight: 1.1 }}>
          HOW TO DO IT
        </div>

        <div style={{ transform: `translateY(${phoneY}px)`, marginBottom: 50 }}>
          <svg width="200" height="260" viewBox="0 0 200 260">
            <rect x="10" y="5" width="180" height="250" rx="22" fill="#1E1E2E" stroke={ACCENT} strokeWidth="3" />
            <rect x="20" y="25" width="160" height="210" rx="8" fill="#0F172A" />
            <rect x="75" y="10" width="50" height="10" rx="5" fill={ACCENT} />
            <text x="100" y="52" textAnchor="middle" fill={ACCENT} fontSize="12" fontFamily="Arial Black" letterSpacing="1">BROKERAGE APP</text>
            <line x1="100" y1="65" x2="100" y2="215" stroke="#334155" strokeWidth="2" strokeDasharray="6,4" />
            <circle cx="100" cy="90" r="14" fill={ACCENT} opacity={step1Opacity} />
            <text x="100" y="95" textAnchor="middle" fill="white" fontSize="13" fontFamily="Arial Black" opacity={step1Opacity}>1</text>
            <circle cx="100" cy="145" r="14" fill={ACCENT} opacity={step2Opacity} />
            <text x="100" y="150" textAnchor="middle" fill="white" fontSize="13" fontFamily="Arial Black" opacity={step2Opacity}>2</text>
            <circle cx="100" cy="200" r="14" fill={ACCENT} opacity={step3Opacity} />
            <text x="100" y="205" textAnchor="middle" fill="white" fontSize="13" fontFamily="Arial Black" opacity={step3Opacity}>3</text>
          </svg>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%' }}>
          <div style={{ ...headline(28, WHITE), opacity: step1Opacity }}>1 — SELECT YOUR SHARES</div>
          <div style={{ ...headline(28, WHITE), opacity: step2Opacity }}>2 — ENTER CHARITY DETAILS</div>
          <div style={{ ...headline(28, ACCENT), opacity: step3Opacity }}>3 — CONFIRM TRANSFER</div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const calSpring = spring({ frame, fps, config: { damping: 14, stiffness: 100, mass: 1 } });
  const calScale = interpolate(calSpring, [0, 1], [0.3, 1]);

  const text1Opacity = interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const text2Opacity = interpolate(frame, [80, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctaOpacity = interpolate(frame, [120, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const pulse = interpolate(Math.sin(frame * 0.15), [-1, 1], [1.0, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // December 2026 starts on Tuesday (index 2)
  const calDays: (number | null)[] = [
    null, null, 1, 2, 3, 4, 5,
    6, 7, 8, 9, 10, 11, 12,
    13, 14, 15, 16, 17, 18, 19,
    20, 21, 22, 23, 24, 25, 26,
    27, 28, 29, 30, 31, null, null,
  ];

  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ transform: `scale(${calScale})`, marginBottom: 40 }}>
          <svg width="300" height="270" viewBox="0 0 300 270">
            <rect x="5" y="5" width="290" height="260" rx="16" fill="white" stroke="#E2E8F0" strokeWidth="3" />
            <rect x="5" y="5" width="290" height="62" rx="16" fill="#EF4444" />
            <rect x="5" y="47" width="290" height="20" fill="#EF4444" />
            <text x="150" y="43" textAnchor="middle" fill="white" fontSize="22" fontFamily="Arial Black" letterSpacing="2">DECEMBER</text>
            {dayLabels.map((d, i) => (
              <text key={i} x={30 + i * 36} y={90} textAnchor="middle" fill="#94A3B8" fontSize="13" fontFamily="Arial Black">{d}</text>
            ))}
            {calDays.map((day, idx) => {
              if (day === null) return null;
              const col = idx % 7;
              const row = Math.floor(idx / 7);
              const cx = 30 + col * 36;
              const cy = 115 + row * 32;
              const isDeadline = day === 31;
              return (
                <g key={idx}>
                  {isDeadline && (
                    <circle cx={cx} cy={cy - 7} r={14 * pulse} fill="#EF4444" />
                  )}
                  <text
                    x={cx}
                    y={cy}
                    textAnchor="middle"
                    fill={isDeadline ? 'white' : '#1E293B'}
                    fontSize={isDeadline ? 15 : 13}
                    fontFamily="Arial Black"
                  >{day}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ ...headline(52, '#EF4444'), opacity: text1Opacity, lineHeight: 1.1, marginBottom: 20 }}>
          DEADLINE:<br />DECEMBER 31ST
        </div>

        <div style={{ ...headline(30, BLACK), opacity: text2Opacity, marginBottom: 30, lineHeight: 1.2 }}>
          TRANSFER MUST CLEAR<br />THIS YEAR
        </div>

        <div style={{ opacity: ctaOpacity, background: ACCENT, borderRadius: 50, padding: '20px 50px' }}>
          <div style={{ ...headline(30, WHITE) }}>IF YOU'RE GIVING ANYWAY,<br />GIVE SMARTER</div>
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
