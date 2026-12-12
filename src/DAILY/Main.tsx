import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F59E0B';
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
  lineHeight: 1.1,
});

const FadeScene: React.FC<{ children: React.ReactNode; bg: string; dur: number }> = ({ children, bg, dur }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, dur - 12, dur], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

// Scene 1: December calendar countdown — hook/setup
const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpr = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const titleY = interpolate(titleSpr, [0, 1], [70, 0]);
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  const crossedCount = Math.floor(
    interpolate(frame, [20, 110], [0, 30], { extrapolateRight: 'clamp' })
  );

  const ringOpacity = interpolate(
    frame % 28, [0, 14, 28], [0.45, 1, 0.45],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const badgeSpr = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 12, stiffness: 100 } });
  const badgeScale = interpolate(badgeSpr, [0, 1], [0.4, 1]);

  // Dec 2026 starts Tuesday → offset 2 (Sun=0)
  const offset = 2;
  const cw = 116;
  const ch = 72;
  const cg = 8;
  const svgW = 7 * cw + 6 * cg + 40;
  const rowCount = Math.ceil((31 + offset) / 7);
  const svgH = 90 + rowCount * (ch + cg);

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <div style={{
        position: 'absolute', top: 110, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        transform: `translateY(${titleY}px)`, opacity: titleOpacity,
      }}>
        <p style={{ ...headline(58, ACCENT), marginBottom: 8 }}>4 MONEY MOVES</p>
        <p style={{ ...headline(58, WHITE) }}>EXPIRE DEC 31</p>
      </div>

      <div style={{ position: 'absolute', top: 320, left: Math.round((1080 - svgW) / 2) }}>
        <svg width={svgW} height={svgH}>
          <rect x="0" y="0" width={svgW} height="78" rx="14" fill={ACCENT} />
          <text x={svgW / 2} y="50" textAnchor="middle" fontFamily={FONT} fontSize="34" fontWeight="900" fill={BLACK}>
            DECEMBER 2026
          </text>

          {Array.from({ length: Math.max(0, Math.floor(31)) }, (_, i) => {
            const day = i + 1;
            const cellIdx = i + offset;
            const col = cellIdx % 7;
            const row = Math.floor(cellIdx / 7);
            const x = 20 + col * (cw + cg);
            const y = 90 + row * (ch + cg);
            const isCrossed = day <= crossedCount;
            const is31 = day === 31;
            return (
              <g key={day}>
                <rect x={x} y={y} width={cw} height={ch} rx="10"
                  fill={is31 ? ACCENT : '#252525'} />
                {is31 && (
                  <rect x={x - 5} y={y - 5} width={cw + 10} height={ch + 10} rx="13"
                    fill="none" stroke={ACCENT} strokeWidth="4" opacity={ringOpacity} />
                )}
                <text x={x + cw / 2} y={y + ch / 2 + 10}
                  textAnchor="middle" fontFamily={FONT} fontSize="26" fontWeight="700"
                  fill={is31 ? BLACK : isCrossed ? '#3A3A3A' : '#D0D0D0'}>
                  {day}
                </text>
                {isCrossed && !is31 && (
                  <line x1={x + 10} y1={y + 10} x2={x + cw - 10} y2={y + ch - 10}
                    stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{
        position: 'absolute', bottom: 150, left: 0, right: 0,
        display: 'flex', justifyContent: 'center',
        transform: `scale(${badgeScale})`,
      }}>
        <div style={{ background: ACCENT, borderRadius: 20, padding: '18px 54px' }}>
          <span style={{ fontFamily: FONT, fontSize: 46, color: BLACK, fontWeight: 900 }}>
            $3,800 AT STAKE
          </span>
        </div>
      </div>
    </FadeScene>
  );
};
// ===== END_SCENE1 =====

// Scene 2: Tax loss harvesting — chart going down, money bag catching losses
const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelSpr = spring({ frame: Math.max(0, frame - 50), fps, config: { damping: 14, stiffness: 100 } });
  const labelScale = interpolate(labelSpr, [0, 1], [0, 1]);

  // Chart draws itself across frame 10-110
  const chartProgress = interpolate(frame, [10, 110], [0, 1], { extrapolateRight: 'clamp' });

  // Hardcoded downward chart points (no Math.random)
  const chartPts: [number, number][] = [
    [0, 50], [55, 68], [110, 60], [165, 95], [220, 82],
    [275, 118], [330, 108], [385, 148], [440, 134], [500, 172],
    [555, 160], [610, 200],
  ];
  const totalSegs = chartPts.length - 1;
  const shownIdx = Math.min(totalSegs, Math.floor(chartProgress * totalSegs));
  const frac = chartProgress * totalSegs - shownIdx;
  const pts: [number, number][] = [
    ...chartPts.slice(0, shownIdx + 1),
    ...(shownIdx < totalSegs ? [[
      chartPts[shownIdx][0] + (chartPts[shownIdx + 1][0] - chartPts[shownIdx][0]) * frac,
      chartPts[shownIdx][1] + (chartPts[shownIdx + 1][1] - chartPts[shownIdx][1]) * frac,
    ] as [number, number]] : []),
  ];
  const polyline = pts.map(p => `${p[0]},${p[1]}`).join(' ');

  // Money bag spring in after chart completes
  const bagSpr = spring({ frame: Math.max(0, frame - 110), fps, config: { damping: 12, stiffness: 90 } });
  const bagScale = interpolate(bagSpr, [0, 1], [0, 1]);

  // Falling coins
  const coinData = [
    { delay: 25, cx: 150 }, { delay: 42, cx: 260 }, { delay: 58, cx: 370 },
    { delay: 72, cx: 480 }, { delay: 86, cx: 540 },
  ];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: ACCENT, borderRadius: 50, width: 90, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: FONT, fontSize: 48, color: BLACK, fontWeight: 900 }}>1</span>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 220, left: 0, right: 0, textAlign: 'center' }}>
        <p style={{ ...headline(52, BLACK), marginBottom: 4 }}>TAX LOSS</p>
        <p style={{ ...headline(52, BLACK) }}>HARVESTING</p>
      </div>

      <div style={{ position: 'absolute', top: 420, left: 110 }}>
        <svg width="860" height="440">
          <rect x="0" y="0" width="650" height="240" rx="12" fill="#E8E8E8" />
          <line x1="0" y1="30" x2="650" y2="30" stroke="#CCC" strokeWidth="1.5" strokeDasharray="6 4" />
          <text x="8" y="22" fontFamily={FONT} fontSize="16" fill="#999" fontWeight="700">HIGH</text>
          {pts.length > 1 && (
            <polyline points={polyline} fill="none" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          )}
          <text x="20" y="265" fontFamily={FONT} fontSize="20" fill="#EF4444" fontWeight="700">▼ LOSS</text>

          {/* Falling coins into money bag */}
          {coinData.map((coin, i) => {
            const cf = Math.max(0, frame - coin.delay);
            const coinY = interpolate(cf, [0, 55], [210, 345], { extrapolateRight: 'clamp' });
            const coinOp = interpolate(cf, [0, 8, 50, 60], [0, 1, 1, 0], { extrapolateRight: 'clamp' });
            return (
              <g key={i} transform={`translate(${coin.cx}, ${coinY})`} opacity={coinOp}>
                <circle cx="0" cy="0" r="18" fill="#10B981" />
                <text x="0" y="6" textAnchor="middle" fontFamily={FONT} fontSize="14" fill={WHITE} fontWeight="900">$</text>
              </g>
            );
          })}

          {/* Money bag */}
          <g transform={`translate(260, 330) scale(${bagScale})`} style={{ transformOrigin: '60px 50px' }}>
            <ellipse cx="60" cy="52" rx="58" ry="50" fill="#10B981" />
            <rect x="36" y="4" width="48" height="16" rx="8" fill="#059669" />
            <path d="M 36 12 Q 60 -10 84 12" fill="none" stroke="#059669" strokeWidth="7" strokeLinecap="round" />
            <text x="60" y="62" textAnchor="middle" fontFamily={FONT} fontSize="34" fill={WHITE} fontWeight="900">$</text>
          </g>
        </svg>
      </div>

      <div style={{
        position: 'absolute', bottom: 150, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        transform: `scale(${labelScale})`,
      }}>
        <div style={{ background: '#10B981', borderRadius: 16, padding: '16px 48px' }}>
          <span style={{ fontFamily: FONT, fontSize: 42, color: WHITE, fontWeight: 900 }}>SAVE $3,000</span>
        </div>
        <p style={{ fontFamily: FONT, fontSize: 26, color: '#555', marginTop: 12, letterSpacing: '0.08em' }}>DEDUCTED FROM INCOME</p>
      </div>
    </FadeScene>
  );
};
// ===== END_SCENE2 =====

// Scene 3: Roth conversion — two jars, coins flow from traditional to Roth
const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flowProgress = interpolate(frame, [30, 140], [0, 1], { extrapolateRight: 'clamp' });
  const leftFillH = interpolate(flowProgress, [0, 1], [160, 20]);
  const rightFillH = interpolate(flowProgress, [0, 1], [20, 160]);

  const badgeSpr = spring({ frame: Math.max(0, frame - 110), fps, config: { damping: 12, stiffness: 100 } });
  const badgeScale = interpolate(badgeSpr, [0, 1], [0, 1]);

  const flowCoinData = [
    { delay: 30 }, { delay: 48 }, { delay: 64 }, { delay: 80 }, { delay: 96 }, { delay: 110 },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: ACCENT, borderRadius: 50, width: 90, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: FONT, fontSize: 48, color: BLACK, fontWeight: 900 }}>2</span>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 220, left: 0, right: 0, textAlign: 'center' }}>
        <p style={{ ...headline(52, WHITE), marginBottom: 4 }}>ROTH</p>
        <p style={{ ...headline(52, ACCENT) }}>CONVERSION</p>
      </div>

      <div style={{ position: 'absolute', top: 410, left: 50 }}>
        <svg width="980" height="430">
          {/* LEFT JAR — Traditional IRA */}
          <text x="200" y="28" textAnchor="middle" fontFamily={FONT} fontSize="21" fill="#AAA" fontWeight="700">TRADITIONAL IRA</text>
          <path d="M 110 58 L 80 58 L 80 355 Q 80 375 100 375 L 300 375 Q 320 375 320 355 L 320 58 L 290 58 Z"
            fill="#1E1E1E" stroke="#555" strokeWidth="3" />
          <rect x="90" y="38" width="220" height="28" rx="6" fill="#1E1E1E" stroke="#555" strokeWidth="3" />
          <defs>
            <clipPath id="s3leftClip">
              <path d="M 83 58 L 83 355 Q 83 372 100 372 L 300 372 Q 317 372 317 355 L 317 58 Z" />
            </clipPath>
          </defs>
          <rect x="83" y={375 - leftFillH} width="234" height={leftFillH} fill="#10B981" clipPath="url(#s3leftClip)" opacity="0.75" />
          <text x="200" y="415" textAnchor="middle" fontFamily={FONT} fontSize="18" fill="#888">PRE-TAX $$$</text>

          {/* ARROW */}
          <line x1="385" y1="215" x2="570" y2="215" stroke={ACCENT} strokeWidth="6" strokeLinecap="round" />
          <polygon points="568,200 598,215 568,230" fill={ACCENT} />
          <text x="490" y="254" textAnchor="middle" fontFamily={FONT} fontSize="18" fill={ACCENT} fontWeight="700">CONVERT</text>

          {/* RIGHT JAR — Roth IRA */}
          <text x="780" y="28" textAnchor="middle" fontFamily={FONT} fontSize="21" fill={ACCENT} fontWeight="700">ROTH IRA</text>
          <path d="M 690 58 L 660 58 L 660 355 Q 660 375 680 375 L 880 375 Q 900 375 900 355 L 900 58 L 870 58 Z"
            fill="#1E1E1E" stroke={ACCENT} strokeWidth="3" />
          <rect x="670" y="38" width="220" height="28" rx="6" fill="#1E1E1E" stroke={ACCENT} strokeWidth="3" />
          <defs>
            <clipPath id="s3rightClip">
              <path d="M 663 58 L 663 355 Q 663 372 680 372 L 880 372 Q 897 372 897 355 L 897 58 Z" />
            </clipPath>
          </defs>
          <rect x="663" y={375 - rightFillH} width="234" height={rightFillH} fill={ACCENT} clipPath="url(#s3rightClip)" opacity="0.85" />
          <text x="780" y="415" textAnchor="middle" fontFamily={FONT} fontSize="18" fill={ACCENT}>TAX-FREE GROWTH</text>

          {/* Flowing coins */}
          {flowCoinData.map((coin, i) => {
            const cf = Math.max(0, frame - coin.delay);
            const cx = interpolate(cf, [0, 60], [310, 660], { extrapolateRight: 'clamp' });
            const cy = interpolate(cf, [0, 30, 60], [215, 160, 215], { extrapolateRight: 'clamp' });
            const co = interpolate(cf, [0, 8, 54, 62], [0, 1, 1, 0], { extrapolateRight: 'clamp' });
            return (
              <g key={i} transform={`translate(${cx}, ${cy})`} opacity={co}>
                <circle cx="0" cy="0" r="17" fill="#10B981" />
                <text x="0" y="6" textAnchor="middle" fontFamily={FONT} fontSize="13" fill={WHITE} fontWeight="900">$</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{
        position: 'absolute', bottom: 140, left: 0, right: 0,
        display: 'flex', justifyContent: 'center',
        transform: `scale(${badgeScale})`,
      }}>
        <div style={{ background: ACCENT, borderRadius: 16, padding: '16px 48px' }}>
          <span style={{ fontFamily: FONT, fontSize: 42, color: BLACK, fontWeight: 900 }}>GROW TAX-FREE</span>
        </div>
      </div>
    </FadeScene>
  );
};
// ===== END_SCENE3 =====

// Scene 4: Defer bonus to January — person at desk + calendar flip
const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flipProgress = interpolate(frame, [40, 110], [0, 1], { extrapolateRight: 'clamp' });
  const decOpacity = interpolate(flipProgress, [0, 0.4, 0.6, 1], [1, 1, 0, 0], { extrapolateRight: 'clamp' });
  const janOpacity = interpolate(flipProgress, [0, 0.4, 0.6, 1], [0, 0, 1, 1], { extrapolateRight: 'clamp' });

  const moneyFloat = interpolate(frame % 60, [0, 30, 60], [0, -10, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const personSpr = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const personX = interpolate(personSpr, [0, 1], [-180, 0]);

  const badgeSpr = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 12, stiffness: 90 } });
  const badgeScale = interpolate(badgeSpr, [0, 1], [0, 1]);

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: ACCENT, borderRadius: 50, width: 90, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: FONT, fontSize: 48, color: BLACK, fontWeight: 900 }}>3</span>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 220, left: 0, right: 0, textAlign: 'center' }}>
        <p style={{ ...headline(52, BLACK), marginBottom: 4 }}>DEFER YOUR</p>
        <p style={{ ...headline(52, BLACK) }}>DECEMBER BONUS</p>
      </div>

      <div style={{ position: 'absolute', top: 430, left: 60, transform: `translateX(${personX}px)` }}>
        <svg width="960" height="460">
          {/* Person — circle head + body + desk */}
          <circle cx="130" cy="80" r="52" fill="#607D8B" />
          <path d="M 60 150 Q 60 280 130 280 Q 200 280 200 150 Q 200 125 130 125 Q 60 125 60 150 Z" fill="#607D8B" />
          <rect x="20" y="300" width="260" height="16" rx="4" fill="#90A4AE" />
          <rect x="40" y="316" width="20" height="70" rx="4" fill="#90A4AE" />
          <rect x="230" y="316" width="20" height="70" rx="4" fill="#90A4AE" />

          {/* Speech bubble */}
          <path d="M 215 50 Q 340 30 340 95 Q 340 155 215 155 L 220 175 L 190 155 Z" fill={ACCENT} />
          <text x="273" y="88" textAnchor="middle" fontFamily={FONT} fontSize="17" fill={BLACK} fontWeight="800">PAY ME</text>
          <text x="273" y="110" textAnchor="middle" fontFamily={FONT} fontSize="17" fill={BLACK} fontWeight="800">IN JAN!</text>

          {/* Calendar DEC */}
          <g opacity={decOpacity}>
            <rect x="430" y="55" width="195" height="235" rx="14" fill="#EF4444" />
            <rect x="430" y="55" width="195" height="58" rx="14" fill="#C53030" />
            <rect x="430" y="95" width="195" height="18" fill="#C53030" />
            <text x="527" y="93" textAnchor="middle" fontFamily={FONT} fontSize="21" fill={WHITE} fontWeight="800">DEC</text>
            <text x="527" y="210" textAnchor="middle" fontFamily={FONT} fontSize="80" fill={WHITE} fontWeight="900">31</text>
          </g>

          {/* Arrow */}
          <line x1="640" y1="175" x2="720" y2="175" stroke={ACCENT} strokeWidth="6" strokeLinecap="round" />
          <polygon points="718,160 748,175 718,190" fill={ACCENT} />

          {/* Calendar JAN */}
          <g opacity={janOpacity}>
            <rect x="760" y="55" width="195" height="235" rx="14" fill="#10B981" />
            <rect x="760" y="55" width="195" height="58" rx="14" fill="#059669" />
            <rect x="760" y="95" width="195" height="18" fill="#059669" />
            <text x="857" y="93" textAnchor="middle" fontFamily={FONT} fontSize="21" fill={WHITE} fontWeight="800">JAN</text>
            <text x="857" y="210" textAnchor="middle" fontFamily={FONT} fontSize="80" fill={WHITE} fontWeight="900">1</text>
          </g>
        </svg>
      </div>

      <div style={{
        position: 'absolute', bottom: 150, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        transform: `translateY(${moneyFloat}px) scale(${badgeScale})`,
      }}>
        <div style={{ background: '#10B981', borderRadius: 16, padding: '16px 48px' }}>
          <span style={{ fontFamily: FONT, fontSize: 40, color: WHITE, fontWeight: 900 }}>SAVE HUNDREDS</span>
        </div>
        <p style={{ fontFamily: FONT, fontSize: 24, color: '#555', marginTop: 12, letterSpacing: '0.08em', fontWeight: 700 }}>BY TIMING YOUR INCOME</p>
      </div>
    </FadeScene>
  );
};
// ===== END_SCENE4 =====

// Scene 5: Bunch donations — piggy bank + two coin stacks merging
const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stack1H = interpolate(frame, [15, 70], [20, 150], { extrapolateRight: 'clamp' });
  const stack2H = interpolate(frame, [30, 80], [20, 130], { extrapolateRight: 'clamp' });
  const mergeP = interpolate(frame, [100, 160], [0, 1], { extrapolateRight: 'clamp' });

  const st1X = interpolate(mergeP, [0, 1], [260, 480]);
  const st2X = interpolate(mergeP, [0, 1], [680, 480]);
  const bigH = interpolate(mergeP, [0, 1], [0, 280]);
  const bigOp = interpolate(mergeP, [0, 0.3, 1], [0, 0.5, 1]);

  const pigSpr = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const pigScale = interpolate(pigSpr, [0, 1], [0, 1]);

  const badgeSpr = spring({ frame: Math.max(0, frame - 155), fps, config: { damping: 12, stiffness: 90 } });
  const badgeScale = interpolate(badgeSpr, [0, 1], [0, 1]);

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <div style={{ position: 'absolute', top: 110, left: 0, right: 0, display: 'flex', justifyContent: 'center' }}>
        <div style={{ background: ACCENT, borderRadius: 50, width: 90, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: FONT, fontSize: 48, color: BLACK, fontWeight: 900 }}>4</span>
        </div>
      </div>

      <div style={{ position: 'absolute', top: 220, left: 0, right: 0, textAlign: 'center' }}>
        <p style={{ ...headline(52, WHITE), marginBottom: 4 }}>BUNCH YOUR</p>
        <p style={{ ...headline(52, ACCENT) }}>DONATIONS</p>
      </div>

      <div style={{ position: 'absolute', top: 390, left: 40, transform: `scale(${pigScale})`, transformOrigin: '500px 0px' }}>
        <svg width="1000" height="460">
          {/* Piggy bank */}
          <ellipse cx="200" cy="230" rx="130" ry="115" fill="#EC4899" />
          <circle cx="310" cy="195" r="78" fill="#EC4899" />
          <ellipse cx="362" cy="210" rx="32" ry="26" fill="#F9A8D4" />
          <circle cx="353" cy="205" r="7" fill="#BE185D" />
          <circle cx="371" cy="205" r="7" fill="#BE185D" />
          <circle cx="338" cy="172" r="9" fill={WHITE} />
          <circle cx="341" cy="172" r="4.5" fill={BLACK} />
          <ellipse cx="302" cy="136" rx="22" ry="28" fill="#F472B6" />
          <rect x="168" y="114" width="46" height="9" rx="4.5" fill="#BE185D" />
          <rect x="102" y="332" width="38" height="58" rx="11" fill="#EC4899" />
          <rect x="158" y="332" width="38" height="58" rx="11" fill="#EC4899" />
          <rect x="214" y="332" width="38" height="58" rx="11" fill="#EC4899" />
          <rect x="268" y="332" width="38" height="58" rx="11" fill="#EC4899" />
          {/* Heart on body */}
          <path d="M 165 198 C 165 183 180 173 195 188 C 210 173 225 183 225 198 C 225 218 195 238 195 238 C 195 238 165 218 165 198 Z" fill="#BE185D" />

          {/* Coin stack 2026 */}
          <g transform={`translate(${st1X}, 0)`}>
            <rect x="-55" y={400 - stack1H} width="110" height={stack1H} rx="8" fill={ACCENT} />
            <ellipse cx="0" cy={400 - stack1H} rx="55" ry="11" fill="#FCD34D" />
            <ellipse cx="0" cy="400" rx="55" ry="11" fill="#D97706" />
            <text x="0" y={403 - stack1H / 2} textAnchor="middle" fontFamily={FONT} fontSize="18" fill={BLACK} fontWeight="800">2026</text>
          </g>

          {/* Coin stack 2027 */}
          <g transform={`translate(${st2X}, 0)`}>
            <rect x="-55" y={400 - stack2H} width="110" height={stack2H} rx="8" fill="#D97706" />
            <ellipse cx="0" cy={400 - stack2H} rx="55" ry="11" fill={ACCENT} />
            <ellipse cx="0" cy="400" rx="55" ry="11" fill="#92400E" />
            <text x="0" y={403 - stack2H / 2} textAnchor="middle" fontFamily={FONT} fontSize="18" fill={WHITE} fontWeight="800">2027</text>
          </g>

          {/* Merged big stack */}
          <g opacity={bigOp}>
            <rect x="420" y={400 - bigH} width="120" height={bigH} rx="8" fill="#10B981" />
            <ellipse cx="480" cy={400 - bigH} rx="60" ry="12" fill="#34D399" />
            <ellipse cx="480" cy="400" rx="60" ry="12" fill="#059669" />
            <text x="480" y="430" textAnchor="middle" fontFamily={FONT} fontSize="17" fill={WHITE} fontWeight="800">COMBINED</text>
          </g>

          <line x1="40" y1="405" x2="960" y2="405" stroke="#333" strokeWidth="3" />
        </svg>
      </div>

      <div style={{
        position: 'absolute', bottom: 140, left: 0, right: 0,
        display: 'flex', justifyContent: 'center',
        transform: `scale(${badgeScale})`,
      }}>
        <div style={{ background: ACCENT, borderRadius: 16, padding: '16px 48px' }}>
          <span style={{ fontFamily: FONT, fontSize: 40, color: BLACK, fontWeight: 900 }}>ITEMIZE THIS YEAR</span>
        </div>
      </div>
    </FadeScene>
  );
};
// ===== END_SCENE5 =====

// Scene 6: 4 checkboxes + $3,800 saved — CTA
const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const moves = [
    { label: 'Tax Loss Harvesting', color: '#10B981' },
    { label: 'Roth Conversion', color: ACCENT },
    { label: 'Defer Bonus to January', color: '#3B82F6' },
    { label: 'Bunch Donations', color: '#EC4899' },
  ];

  const checkOpacities = moves.map((_, i) => {
    const start = 10 + i * 32;
    return interpolate(frame, [start, start + 18], [0, 1], { extrapolateRight: 'clamp' });
  });

  const checkScales = moves.map((_, i) => {
    const start = 18 + i * 32;
    const spr = spring({ frame: Math.max(0, frame - start), fps, config: { damping: 10, stiffness: 180 } });
    return interpolate(spr, [0, 1], [0, 1]);
  });

  const savedSpr = spring({ frame: Math.max(0, frame - 148), fps, config: { damping: 12, stiffness: 90 } });
  const savedScale = interpolate(savedSpr, [0, 1], [0.3, 1]);
  const savedOpacity = interpolate(frame, [148, 168], [0, 1], { extrapolateRight: 'clamp' });
  const stripOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      {/* Countdown strip */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 100,
        background: '#EF4444', display: 'flex', alignItems: 'center', justifyContent: 'center',
        opacity: stripOpacity,
      }}>
        <span style={{ fontFamily: FONT, fontSize: 36, color: WHITE, fontWeight: 900 }}>
          19 DAYS LEFT IN 2026
        </span>
      </div>

      <div style={{ position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center' }}>
        <p style={{ ...headline(50, BLACK) }}>YOUR 4 MOVES</p>
      </div>

      <div style={{
        position: 'absolute', top: 240, left: 80, right: 80,
        display: 'flex', flexDirection: 'column', gap: 38,
      }}>
        {moves.map((move, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 24,
            opacity: checkOpacities[i],
          }}>
            <div style={{
              width: 72, height: 72, borderRadius: 14,
              border: `4px solid ${move.color}`,
              background: WHITE,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
              transform: `scale(${checkScales[i]})`,
            }}>
              {checkScales[i] > 0.4 && (
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <polyline points="8,22 18,32 36,10" fill="none" stroke={move.color}
                    strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <span style={{ fontFamily: FONT, fontSize: 36, color: BLACK, fontWeight: 700 }}>
              {move.label}
            </span>
          </div>
        ))}
      </div>

      <div style={{
        position: 'absolute', bottom: 130, left: 0, right: 0,
        display: 'flex', justifyContent: 'center',
        transform: `scale(${savedScale})`, opacity: savedOpacity,
      }}>
        <div style={{ background: ACCENT, borderRadius: 24, padding: '22px 60px' }}>
          <span style={{ fontFamily: FONT, fontSize: 54, color: BLACK, fontWeight: 900 }}>$3,800 SAVED</span>
        </div>
      </div>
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
