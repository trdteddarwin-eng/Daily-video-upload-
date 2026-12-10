import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#3B82F6';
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

// ─── SCENES ────────────────────────────────────────────────────────────────
// Scene 1: Hook — secret December pay raise, $183K wage cap
const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const personScale = spring({ frame, fps, config: { damping: 12, stiffness: 180 } });
  const titleOpacity = interpolate(frame, [20, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const capSlide = interpolate(frame, [60, 110], [120, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const coinCount = Math.max(0, Math.floor(7));
  const coinXArr = [120, 300, 500, 680, 850, 200, 760];
  const coinDelayArr = [0, 15, 8, 20, 5, 25, 12];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {Array.from({ length: coinCount }, (_, i) => {
            const coinY = interpolate(
              frame,
              [coinDelayArr[i], coinDelayArr[i] + 110],
              [-60, 1980],
              { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
            );
            return (
              <g key={i} transform={`translate(${coinXArr[i]}, ${coinY})`}>
                <circle r="22" fill={ACCENT} opacity="0.55" />
                <text y="8" textAnchor="middle" fill={WHITE} fontSize="20" fontFamily={FONT} fontWeight="bold">$</text>
              </g>
            );
          })}

          <text x="540" y="260" textAnchor="middle" fill={WHITE} fontSize="66" fontFamily={FONT} fontWeight="900" opacity={titleOpacity}>THE SECRET</text>
          <text x="540" y="360" textAnchor="middle" fill={ACCENT} fontSize="82" fontFamily={FONT} fontWeight="900" opacity={titleOpacity}>DECEMBER</text>
          <text x="540" y="450" textAnchor="middle" fill={WHITE} fontSize="66" fontFamily={FONT} fontWeight="900" opacity={titleOpacity}>PAY RAISE</text>

          {/* Person silhouette — celebration pose */}
          <g transform={`translate(540, 980) scale(${personScale})`}>
            <circle cx="0" cy="-150" r="65" fill={WHITE} />
            <rect x="-45" y="-80" width="90" height="130" rx="12" fill={WHITE} />
            {/* Arms raised */}
            <rect x="-130" y="-130" width="90" height="22" rx="10" fill={WHITE} transform="rotate(-40, -85, -119)" />
            <rect x="40" y="-130" width="90" height="22" rx="10" fill={WHITE} transform="rotate(40, 85, -119)" />
            {/* Legs */}
            <rect x="-40" y="50" width="32" height="85" rx="10" fill={WHITE} />
            <rect x="8" y="50" width="32" height="85" rx="10" fill={WHITE} />
          </g>

          {/* Dollar sign above person */}
          <text x="540" y={790} textAnchor="middle" fill={ACCENT} fontSize="88" fontFamily={FONT} fontWeight="900" opacity={personScale}>$</text>

          {/* Wage cap badge slides up */}
          <rect x="130" y={1530 + capSlide} width="820" height="190" rx="22" fill={ACCENT} opacity="0.14" />
          <text x="540" y={1620 + capSlide} textAnchor="middle" fill={ACCENT} fontSize="90" fontFamily={FONT} fontWeight="900">$183,000</text>
          <text x="540" y={1700 + capSlide} textAnchor="middle" fill={WHITE} fontSize="40" fontFamily={FONT}>SOCIAL SECURITY WAGE CAP</text>
        </svg>
      </AbsoluteFill>
    </FadeScene>
  );
};

// Scene 2: Pay stub with 6.2% highlighted, STOP sign for the cap
const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stubSlide = interpolate(frame, [0, 45], [-220, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const highlightOpacity = interpolate(frame, [55, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const stopScale = spring({ frame: Math.max(0, frame - 100), fps, config: { damping: 10, stiffness: 200 } });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Animated pay stub */}
          <g transform={`translate(0, ${stubSlide})`}>
            <rect x="90" y="280" width="900" height="640" rx="24" fill={WHITE} stroke={BLACK} strokeWidth="3" />
            <rect x="90" y="280" width="900" height="80" rx="12" fill={BLACK} />
            <text x="540" y="334" textAnchor="middle" fill={WHITE} fontSize="38" fontFamily={FONT} fontWeight="900">PAY STUB</text>

            <text x="150" y="430" fill={BLACK} fontSize="32" fontFamily={FONT}>Gross Pay</text>
            <text x="930" y="430" textAnchor="end" fill={BLACK} fontSize="32" fontFamily={FONT}>$8,333</text>
            <line x1="150" y1="448" x2="930" y2="448" stroke={BLACK} strokeWidth="1" opacity="0.15" />

            <text x="150" y="502" fill={BLACK} fontSize="32" fontFamily={FONT}>Federal Income Tax</text>
            <text x="930" y="502" textAnchor="end" fill={BLACK} fontSize="32" fontFamily={FONT}>-$1,750</text>
            <line x1="150" y1="520" x2="930" y2="520" stroke={BLACK} strokeWidth="1" opacity="0.15" />

            {/* Highlighted Social Security row */}
            <rect x="100" y="532" width="880" height="64" rx="8" fill={ACCENT} opacity={0.18 * highlightOpacity} />
            <text x="150" y="574" fill={ACCENT} fontSize="36" fontFamily={FONT} fontWeight="900" opacity={highlightOpacity}>Social Security</text>
            <text x="930" y="574" textAnchor="end" fill={ACCENT} fontSize="36" fontFamily={FONT} fontWeight="900" opacity={highlightOpacity}>−6.2%</text>
            <line x1="150" y1="600" x2="930" y2="600" stroke={BLACK} strokeWidth="1" opacity="0.15" />

            <text x="150" y="650" fill={BLACK} fontSize="32" fontFamily={FONT}>Medicare</text>
            <text x="930" y="650" textAnchor="end" fill={BLACK} fontSize="32" fontFamily={FONT}>−1.45%</text>
            <line x1="150" y1="668" x2="930" y2="668" stroke={BLACK} strokeWidth="1" opacity="0.15" />

            <rect x="90" y="824" width="900" height="96" rx="12" fill={BLACK} />
            <text x="150" y="880" fill={WHITE} fontSize="36" fontFamily={FONT} fontWeight="900">NET PAY</text>
            <text x="930" y="880" textAnchor="end" fill={WHITE} fontSize="36" fontFamily={FONT} fontWeight="900">$5,862</text>
          </g>

          {/* Stop sign springs in */}
          <g transform={`translate(540, 1230) scale(${stopScale})`}>
            <polygon
              points="0,-100 71,-71 100,0 71,71 0,100 -71,71 -100,0 -71,-71"
              fill="#EF4444"
              stroke={WHITE}
              strokeWidth="8"
            />
            <text y="8" textAnchor="middle" fill={WHITE} fontSize="44" fontFamily={FONT} fontWeight="900">STOPS</text>
            <text y="54" textAnchor="middle" fill={WHITE} fontSize="30" fontFamily={FONT} fontWeight="900">HERE</text>
          </g>

          <text x="540" y={1390 + (1 - stopScale) * 40} textAnchor="middle" fill={BLACK} fontSize="58" fontFamily={FONT} fontWeight="900" opacity={stopScale}>AT $183,000</text>
          <text x="540" y={1460 + (1 - stopScale) * 40} textAnchor="middle" fill={BLACK} fontSize="36" fontFamily={FONT} opacity={stopScale}>once you hit the wage cap for the year</text>
        </svg>
      </AbsoluteFill>
    </FadeScene>
  );
};

// Scene 3: 12-month bar chart — cap hit in October, bonus bars after
const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const barProgress = interpolate(frame, [15, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bonusProgress = interpolate(frame, [100, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labelOpacity = interpolate(frame, [140, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const months = ['J','F','M','A','M','J','J','A','S','O','N','D'];
  const capMonth = 9;
  const barW = 72;
  const barSpacing = 84;
  const startX = 60;
  const baseH = 230;
  const extraH = 90;
  const baseY = 1620;

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <text x="540" y="200" textAnchor="middle" fill={WHITE} fontSize="52" fontFamily={FONT} fontWeight="900">$220K EARNER</text>
          <text x="540" y="275" textAnchor="middle" fill={ACCENT} fontSize="44" fontFamily={FONT} fontWeight="900">HITS THE CAP IN OCTOBER</text>

          {months.map((m, i) => {
            const x = startX + i * barSpacing;
            const isPost = i >= capMonth;
            const h = baseH * barProgress;
            const eH = isPost ? extraH * bonusProgress : 0;
            return (
              <g key={i}>
                <rect x={x} y={baseY - h} width={barW} height={h} rx="6"
                  fill={isPost ? ACCENT : WHITE} opacity={isPost ? 1 : 0.4} />
                {isPost && eH > 0 && (
                  <rect x={x} y={baseY - h - eH} width={barW} height={eH} rx="6" fill="#10B981" />
                )}
                <text x={x + barW / 2} y={baseY + 44} textAnchor="middle"
                  fill={isPost ? ACCENT : WHITE}
                  fontSize="27" fontFamily={FONT}
                  fontWeight={isPost ? '900' : '400'}>
                  {m}
                </text>
              </g>
            );
          })}

          {/* Cap indicator */}
          <line
            x1={startX + capMonth * barSpacing - 8}
            y1={1310}
            x2={startX + capMonth * barSpacing - 8}
            y2={baseY + 60}
            stroke={ACCENT} strokeWidth="3" strokeDasharray="10 6"
            opacity={labelOpacity}
          />
          <text x={startX + capMonth * barSpacing - 18} y={1290} fill={ACCENT} fontSize="28" fontFamily={FONT} textAnchor="end" opacity={labelOpacity}>CAP HIT</text>

          {/* Legend */}
          <rect x="80" y="1720" width="34" height="34" rx="5" fill="#10B981" opacity={labelOpacity} />
          <text x="130" y="1745" fill={WHITE} fontSize="30" fontFamily={FONT} opacity={labelOpacity}>+$1,100 / MONTH TAKE-HOME BOOST</text>
        </svg>
      </AbsoluteFill>
    </FadeScene>
  );
};

// Scene 4: Two-person comparison — $60K pays all year, $220K stops at cap
const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftFill = interpolate(frame, [15, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rightFill = interpolate(frame, [15, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const freeBadgeScale = spring({ frame: Math.max(0, frame - 115), fps, config: { damping: 12, stiffness: 220 } });
  const labelOpacity = interpolate(frame, [30, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const barH = 760;
  const barW = 160;
  const barTopY = 700;

  const capRatio = 0.83;
  const leftBarFill = barH * leftFill;
  const rightBarFill = barH * Math.min(rightFill, capRatio);
  const freeBarFill = barH * Math.max(0, rightFill - capRatio);

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <text x="540" y="175" textAnchor="middle" fill={BLACK} fontSize="58" fontFamily={FONT} fontWeight="900">THE UNFAIR</text>
          <text x="540" y="255" textAnchor="middle" fill={ACCENT} fontSize="58" fontFamily={FONT} fontWeight="900">TRUTH</text>

          {/* Left person — $60K */}
          <circle cx="270" cy="380" r="55" fill={BLACK} />
          <rect x="230" y="440" width="80" height="110" rx="10" fill={BLACK} />
          <text x="270" y="600" textAnchor="middle" fill={BLACK} fontSize="38" fontFamily={FONT} fontWeight="900">$60K</text>
          <text x="270" y="640" textAnchor="middle" fill={BLACK} fontSize="28" fontFamily={FONT}>EARNER</text>

          {/* Left bar bg */}
          <rect x="190" y={barTopY} width={barW} height={barH} rx="12" fill={BLACK} opacity="0.08" />
          {/* Left bar fill — 100% red */}
          <rect x="190" y={barTopY + barH - leftBarFill} width={barW} height={leftBarFill} rx="12" fill="#EF4444" />
          <text x="270" y={barTopY + barH + 52} textAnchor="middle" fill="#EF4444" fontSize="28" fontFamily={FONT} fontWeight="900" opacity={labelOpacity}>6.2% ALL YEAR</text>

          {/* Right person — $220K */}
          <circle cx="810" cy="380" r="55" fill={BLACK} />
          <rect x="770" y="440" width="80" height="110" rx="10" fill={BLACK} />
          <text x="810" y="600" textAnchor="middle" fill={BLACK} fontSize="38" fontFamily={FONT} fontWeight="900">$220K</text>
          <text x="810" y="640" textAnchor="middle" fill={BLACK} fontSize="28" fontFamily={FONT}>EARNER</text>

          {/* Right bar bg */}
          <rect x="730" y={barTopY} width={barW} height={barH} rx="12" fill={BLACK} opacity="0.08" />
          {/* Right bar — capped portion */}
          <rect x="730" y={barTopY + barH - rightBarFill} width={barW} height={rightBarFill} rx="12" fill="#EF4444" />
          {/* Free / no-SS-tax portion */}
          {freeBarFill > 0 && (
            <rect x="730" y={barTopY + barH - rightBarFill - freeBarFill} width={barW} height={freeBarFill} rx="12" fill="#10B981" />
          )}

          {/* FREE badge */}
          <g transform={`translate(810, ${barTopY + barH * (1 - capRatio) / 2}) scale(${freeBadgeScale})`}>
            <rect x="-62" y="-28" width="124" height="56" rx="28" fill="#10B981" />
            <text y="10" textAnchor="middle" fill={WHITE} fontSize="30" fontFamily={FONT} fontWeight="900">FREE!</text>
          </g>

          <text x="810" y={barTopY + barH + 52} textAnchor="middle" fill="#10B981" fontSize="28" fontFamily={FONT} fontWeight="900" opacity={labelOpacity}>STOPS AT CAP</text>

          {/* VS divider */}
          <line x1="540" y1={barTopY - 20} x2="540" y2={barTopY + barH + 70} stroke={BLACK} strokeWidth="2" opacity="0.15" />
          <text x="540" y={barTopY + barH / 2 + 10} textAnchor="middle" fill={BLACK} fontSize="38" fontFamily={FONT} fontWeight="900" opacity="0.2">VS</text>
        </svg>
      </AbsoluteFill>
    </FadeScene>
  );
};

// Scene 5: Coverage arcs — 90% (1935) vs 83% (today)
const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const leftPct = interpolate(frame, [15, 100], [0, 0.9], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const rightPct = interpolate(frame, [60, 160], [0, 0.83], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textOpacity = interpolate(frame, [110, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const arcPath = (cx: number, cy: number, r: number, pct: number): string => {
    const p = Math.min(pct, 0.9999);
    if (p <= 0) return '';
    const startA = -Math.PI / 2;
    const endA = startA + p * 2 * Math.PI;
    const x1 = cx + r * Math.cos(startA);
    const y1 = cy + r * Math.sin(startA);
    const x2 = cx + r * Math.cos(endA);
    const y2 = cy + r * Math.sin(endA);
    const lg = p > 0.5 ? 1 : 0;
    return `M ${x1} ${y1} A ${r} ${r} 0 ${lg} 1 ${x2} ${y2}`;
  };

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <text x="540" y="195" textAnchor="middle" fill={WHITE} fontSize="50" fontFamily={FONT} fontWeight="900">WAGES COVERED</text>
          <text x="540" y="265" textAnchor="middle" fill={WHITE} fontSize="38" fontFamily={FONT}>by Social Security tax</text>

          {/* Left arc — 90% (1935) */}
          <circle cx="270" cy="650" r="200" fill="none" stroke={WHITE} strokeWidth="4" opacity="0.18" />
          {arcPath(270, 650, 200, leftPct) && (
            <path d={arcPath(270, 650, 200, leftPct)} fill="none" stroke={ACCENT} strokeWidth="26" strokeLinecap="round" />
          )}
          <text x="270" y="634" textAnchor="middle" fill={WHITE} fontSize="84" fontFamily={FONT} fontWeight="900">{Math.round(leftPct * 100)}%</text>
          <text x="270" y="720" textAnchor="middle" fill={ACCENT} fontSize="38" fontFamily={FONT} fontWeight="900">1935</text>
          <text x="270" y="910" textAnchor="middle" fill={WHITE} fontSize="30" fontFamily={FONT}>When SS was created</text>

          {/* Right arc — 83% (today) */}
          <circle cx="810" cy="650" r="200" fill="none" stroke={WHITE} strokeWidth="4" opacity="0.18" />
          {arcPath(810, 650, 200, rightPct) && (
            <path d={arcPath(810, 650, 200, rightPct)} fill="none" stroke="#EF4444" strokeWidth="26" strokeLinecap="round" />
          )}
          <text x="810" y="634" textAnchor="middle" fill={WHITE} fontSize="84" fontFamily={FONT} fontWeight="900">{Math.round(rightPct * 100)}%</text>
          <text x="810" y="720" textAnchor="middle" fill="#EF4444" fontSize="38" fontFamily={FONT} fontWeight="900">TODAY</text>
          <text x="810" y="910" textAnchor="middle" fill={WHITE} fontSize="30" fontFamily={FONT}>Coverage has shrunk</text>

          <text x="540" y="650" textAnchor="middle" fill={WHITE} fontSize="72" fontFamily={FONT} opacity={textOpacity}>→</text>

          {/* Explanation box */}
          <rect x="80" y="1060" width="920" height="230" rx="20" fill={ACCENT} opacity="0.1" />
          <text x="540" y="1140" textAnchor="middle" fill={WHITE} fontSize="36" fontFamily={FONT} opacity={textOpacity}>High earners pay SS tax on</text>
          <text x="540" y="1200" textAnchor="middle" fill={ACCENT} fontSize="54" fontFamily={FONT} fontWeight="900" opacity={textOpacity}>LESS OF THEIR INCOME</text>
          <text x="540" y="1256" textAnchor="middle" fill={WHITE} fontSize="36" fontFamily={FONT} opacity={textOpacity}>every single decade</text>
        </svg>
      </AbsoluteFill>
    </FadeScene>
  );
};

// Scene 6: CTA — share and follow
const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 14, stiffness: 200 } });
  const shareScale = spring({ frame: Math.max(0, frame - 35), fps, config: { damping: 12, stiffness: 180 } });
  const followScale = spring({ frame: Math.max(0, frame - 65), fps, config: { damping: 12, stiffness: 180 } });
  const ctaOpacity = interpolate(frame, [100, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          {/* Title */}
          <g transform={`translate(540, 310) scale(${titleScale})`}>
            <text y="-40" textAnchor="middle" fill={BLACK} fontSize="72" fontFamily={FONT} fontWeight="900">NOW YOU</text>
            <text y="58" textAnchor="middle" fill={ACCENT} fontSize="90" fontFamily={FONT} fontWeight="900">KNOW.</text>
          </g>

          {/* Share icon — phone with upload arrow */}
          <g transform={`translate(295, 850) scale(${shareScale})`}>
            <rect x="-52" y="-108" width="104" height="186" rx="18" fill={BLACK} />
            <rect x="-38" y="-92" width="76" height="148" rx="8" fill={BG_LIGHT} />
            <circle cy="62" r="12" fill={BLACK} />
            {/* Upload arrow */}
            <circle cx="62" cy="-72" r="38" fill={ACCENT} />
            <text x="62" y="-58" textAnchor="middle" fill={WHITE} fontSize="38" fontFamily={FONT} fontWeight="bold">↑</text>
          </g>
          <text x="295" y="1004" textAnchor="middle" fill={BLACK} fontSize="36" fontFamily={FONT} fontWeight="900">SHARE THIS</text>

          {/* Follow badge */}
          <g transform={`translate(785, 850) scale(${followScale})`}>
            <rect x="-82" y="-46" width="164" height="92" rx="46" fill={ACCENT} />
            <text y="14" textAnchor="middle" fill={WHITE} fontSize="36" fontFamily={FONT} fontWeight="900">+ FOLLOW</text>
          </g>
          <text x="785" y="1004" textAnchor="middle" fill={BLACK} fontSize="36" fontFamily={FONT} fontWeight="900">FOR MORE</text>

          {/* CTA block */}
          <text x="540" y="1180" textAnchor="middle" fill={BLACK} fontSize="42" fontFamily={FONT} fontWeight="900" opacity={ctaOpacity}>The tax code is packed with</text>
          <text x="540" y="1248" textAnchor="middle" fill={ACCENT} fontSize="56" fontFamily={FONT} fontWeight="900" opacity={ctaOpacity}>HIDDEN RULES</text>
          <text x="540" y="1308" textAnchor="middle" fill={BLACK} fontSize="42" fontFamily={FONT} fontWeight="900" opacity={ctaOpacity}>most people never learn.</text>

          {/* Bottom banner */}
          <rect x="80" y="1460" width="920" height="130" rx="20" fill={ACCENT} opacity={ctaOpacity} />
          <text x="540" y="1540" textAnchor="middle" fill={WHITE} fontSize="40" fontFamily={FONT} fontWeight="900" opacity={ctaOpacity}>FOLLOW FOR DAILY MONEY FACTS</text>
        </svg>
      </AbsoluteFill>
    </FadeScene>
  );
};

// ─── COMPOSITION ────────────────────────────────────────────────────────────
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
