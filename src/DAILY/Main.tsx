import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';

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
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleY = interpolate(frame, [0, 28], [-60, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const lineWidth = interpolate(frame, [30, 100], [0, 560], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dotLeft = spring({ frame: Math.max(0, frame - 30), fps, config: { mass: 0.6, damping: 16 } });
  const dotRight = spring({ frame: Math.max(0, frame - 90), fps, config: { mass: 0.6, damping: 16 } });
  const rawCount = interpolate(frame, [60, 160], [0, 105], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const count = Math.round(rawCount);
  const numberScale = spring({ frame: Math.max(0, frame - 155), fps, config: { mass: 0.7, damping: 14 } });
  const jarOpacity = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '100px 60px 60px' }}>

        <div style={{ transform: `translateY(${titleY}px)`, marginBottom: 60 }}>
          <p style={{ ...headline(44, BLACK), marginBottom: 8 }}>THE REAL DEADLINE</p>
          <p style={{ ...headline(38, ACCENT), marginBottom: 0 }}>APRIL 15, 2027</p>
        </div>

        {/* Timeline */}
        <div style={{ width: '100%', maxWidth: 560, position: 'relative', marginBottom: 56 }}>
          <svg width="560" height="80" viewBox="0 0 560 80">
            {/* Track */}
            <rect x="40" y="36" width="480" height="8" rx="4" fill="#ddd" />
            {/* Fill */}
            <rect x="40" y="36" width={Math.min(480, lineWidth)} height="8" rx="4" fill={ACCENT} />
            {/* Dec 31 dot */}
            <circle cx="40" cy="40" r={16 * dotLeft} fill="#EF4444" />
            <text x="40" y="72" textAnchor="middle" fontFamily={FONT} fontSize="13" fill={BLACK}>DEC 31</text>
            {/* April 15 dot */}
            <circle cx="520" cy="40" r={16 * dotRight} fill={ACCENT} />
            <text x="520" y="72" textAnchor="middle" fontFamily={FONT} fontSize="13" fill={BLACK}>APR 15</text>
          </svg>
        </div>

        {/* Counter */}
        <div style={{ transform: `scale(${numberScale})`, transformOrigin: 'center', textAlign: 'center', marginBottom: 48 }}>
          <p style={{ ...headline(140, ACCENT), lineHeight: 1, marginBottom: 0 }}>{count}</p>
          <p style={{ ...headline(44, BLACK), marginBottom: 0 }}>EXTRA DAYS</p>
        </div>

        {/* IRA Jar */}
        <svg width="140" height="140" viewBox="0 0 140 140" style={{ opacity: jarOpacity }}>
          {/* Jar body */}
          <rect x="30" y="50" width="80" height="70" rx="10" fill={ACCENT} opacity={0.9} />
          {/* Jar shine */}
          <rect x="38" y="58" width="14" height="40" rx="7" fill="white" opacity={0.3} />
          {/* Lid */}
          <rect x="22" y="38" width="96" height="18" rx="6" fill="#047857" />
          {/* IRA label */}
          <text x="70" y="92" textAnchor="middle" fontFamily={FONT} fontSize="20" fill="white" fontWeight="bold">IRA</text>
          {/* Dollar coin */}
          <circle cx="70" cy="42" r="10" fill="#fcd34d" />
          <text x="70" y="47" textAnchor="middle" fontFamily={FONT} fontSize="13" fill="#78350f" fontWeight="bold">$</text>
        </svg>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { mass: 0.8, damping: 20 } });
  const box1In = spring({ frame: Math.max(0, frame - 20), fps, config: { mass: 0.7, damping: 18 } });
  const box2In = spring({ frame: Math.max(0, frame - 50), fps, config: { mass: 0.7, damping: 18 } });
  const box3In = spring({ frame: Math.max(0, frame - 80), fps, config: { mass: 0.7, damping: 18 } });
  const alertOpacity = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const boxes = [
    { label: '401(k)', deadline: 'JAN 1', dimmed: true, scale: box1In },
    { label: 'HSA', deadline: 'JAN 1', dimmed: true, scale: box2In },
    { label: 'IRA', deadline: 'APR 15', dimmed: false, scale: box3In },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '100px 50px 60px' }}>

        <div style={{ transform: `scale(${titleScale})`, transformOrigin: 'center', marginBottom: 70 }}>
          <p style={{ ...headline(48, WHITE), marginBottom: 8 }}>NOT ALL</p>
          <p style={{ ...headline(48, ACCENT), marginBottom: 0 }}>THE SAME</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28, width: '100%', maxWidth: 560 }}>
          {boxes.map((box, i) => (
            <div key={i} style={{
              transform: `scaleX(${box.scale})`, transformOrigin: 'center',
              borderRadius: 20,
              border: box.dimmed ? '3px solid #333' : `3px solid ${ACCENT}`,
              background: box.dimmed ? '#1a1a1a' : '#052e16',
              padding: '28px 36px',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              opacity: box.dimmed ? 0.5 : 1,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                <svg width="48" height="48" viewBox="0 0 48 48">
                  {box.dimmed ? (
                    <rect x="4" y="4" width="40" height="40" rx="8" fill="#444" />
                  ) : (
                    <rect x="4" y="4" width="40" height="40" rx="8" fill={ACCENT} />
                  )}
                  <text x="24" y="30" textAnchor="middle" fontFamily={FONT} fontSize="14" fill={box.dimmed ? '#888' : '#052e16'} fontWeight="bold">
                    {box.label === 'HSA' ? 'H' : box.label === '401(k)' ? '4' : '$'}
                  </text>
                </svg>
                <p style={{ ...headline(36, box.dimmed ? '#555' : WHITE), margin: 0 }}>{box.label}</p>
              </div>
              <div style={{
                background: box.dimmed ? '#333' : ACCENT,
                borderRadius: 10, padding: '10px 20px',
              }}>
                <p style={{ ...headline(26, box.dimmed ? '#666' : '#052e16'), margin: 0 }}>{box.deadline}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ opacity: alertOpacity, marginTop: 48, textAlign: 'center' }}>
          <p style={{ ...headline(32, ACCENT), margin: 0 }}>1 IN 3 CONTRIBUTORS CONFUSED</p>
          <p style={{ ...headline(26, WHITE), opacity: 0.7, marginTop: 8, margin: 0 }}>SKIP THEIR IRA BECAUSE OF THIS</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleY = interpolate(frame, [0, 28], [-50, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const barsProgress = interpolate(frame, [30, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const totalOpacity = interpolate(frame, [155, 185], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const totalScale = spring({ frame: Math.max(0, frame - 155), fps, config: { mass: 0.6, damping: 14 } });

  const NUM_BARS = 25;
  const BAR_W = 16;
  const BAR_GAP = 5;
  const MAX_H = 220;
  const chartW = NUM_BARS * (BAR_W + BAR_GAP) - BAR_GAP;

  // Compound growth: $7000/yr at 7% for n years
  const values: number[] = [];
  let acc = 0;
  for (let i = 0; i < NUM_BARS; i++) {
    acc = acc * 1.07 + 7000;
    values.push(acc);
  }
  const maxVal = values[values.length - 1];

  const visibleBars = Math.max(0, Math.floor(barsProgress * NUM_BARS));

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '90px 60px 60px' }}>

        <div style={{ transform: `translateY(${titleY}px)`, marginBottom: 50, textAlign: 'center' }}>
          <p style={{ ...headline(48, BLACK), marginBottom: 8 }}>THE REAL COST</p>
          <p style={{ ...headline(32, '#6b7280'), marginBottom: 0 }}>$7,000/YR × 25 YEARS × 7%</p>
        </div>

        <svg width={chartW + 40} height={MAX_H + 50} viewBox={`0 0 ${chartW + 40} ${MAX_H + 50}`} style={{ marginBottom: 32 }}>
          {/* Baseline */}
          <line x1="20" y1={MAX_H + 10} x2={chartW + 30} y2={MAX_H + 10} stroke="#ccc" strokeWidth="2" />
          {Array.from({ length: visibleBars }).map((_, i) => {
            const h = (values[i] / maxVal) * MAX_H;
            const x = 20 + i * (BAR_W + BAR_GAP);
            const y = MAX_H + 10 - h;
            const isLast = i === NUM_BARS - 1;
            return (
              <g key={i}>
                <rect x={x} y={y} width={BAR_W} height={h} rx={3}
                  fill={isLast ? ACCENT : '#a7f3d0'} />
                {isLast && (
                  <text x={x + BAR_W / 2} y={y - 8} textAnchor="middle"
                    fontFamily={FONT} fontSize="11" fill={ACCENT} fontWeight="bold">
                    YR 25
                  </text>
                )}
              </g>
            );
          })}
          <text x="20" y={MAX_H + 36} fontFamily={FONT} fontSize="12" fill="#999">YR 1</text>
        </svg>

        <div style={{ transform: `scale(${totalScale})`, opacity: totalOpacity, textAlign: 'center' }}>
          <p style={{ ...headline(100, ACCENT), lineHeight: 1, marginBottom: 4 }}>$450K</p>
          <p style={{ ...headline(30, BLACK), marginBottom: 0 }}>GONE FOREVER</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { mass: 0.8, damping: 20 } });
  const checkIn = spring({ frame: Math.max(0, frame - 30), fps, config: { mass: 0.6, damping: 16 } });
  const arrowProgress = interpolate(frame, [60, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const jarScale = spring({ frame: Math.max(0, frame - 90), fps, config: { mass: 0.7, damping: 14 } });
  const ctaOpacity = interpolate(frame, [150, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const arrowX = Math.round(arrowProgress * 160);

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '100px 60px 60px' }}>

        <div style={{ transform: `scale(${titleScale})`, transformOrigin: 'center', marginBottom: 60 }}>
          <p style={{ ...headline(44, WHITE), marginBottom: 6 }}>YOUR REFUND =</p>
          <p style={{ ...headline(44, ACCENT), marginBottom: 0 }}>HALF AN IRA</p>
        </div>

        {/* Refund check → Arrow → IRA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 48 }}>

          {/* Check */}
          <div style={{ transform: `scale(${checkIn})`, transformOrigin: 'center' }}>
            <svg width="200" height="130" viewBox="0 0 200 130">
              <rect x="4" y="4" width="192" height="122" rx="12" fill="#1e1e1e" stroke="#333" strokeWidth="2" />
              <rect x="4" y="4" width="192" height="32" rx="12" fill="#1f2d1f" />
              <rect x="4" y="24" width="192" height="12" rx="0" fill="#1f2d1f" />
              <text x="100" y="28" textAnchor="middle" fontFamily={FONT} fontSize="13" fill={ACCENT}>IRS TAX REFUND</text>
              <text x="100" y="82" textAnchor="middle" fontFamily={FONT} fontSize="40" fill="white" fontWeight="bold">$3,100</text>
              <line x1="20" y1="100" x2="180" y2="100" stroke="#333" strokeWidth="1" />
              <text x="100" y="118" textAnchor="middle" fontFamily={FONT} fontSize="12" fill="#555">ARRIVES FEB–MAR</text>
            </svg>
          </div>

          {/* Arrow */}
          <svg width="80" height="40" viewBox="0 0 80 40">
            <line x1="0" y1="20" x2={arrowX} y2="20" stroke={ACCENT} strokeWidth="4" strokeLinecap="round" />
            {arrowProgress > 0.9 && (
              <polyline points="60,8 76,20 60,32" stroke={ACCENT} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </svg>

          {/* IRA Jar */}
          <div style={{ transform: `scale(${jarScale})`, transformOrigin: 'center' }}>
            <svg width="130" height="150" viewBox="0 0 130 150">
              <rect x="20" y="55" width="90" height="85" rx="12" fill={ACCENT} />
              <rect x="28" y="65" width="16" height="50" rx="8" fill="white" opacity={0.25} />
              <rect x="12" y="40" width="106" height="22" rx="8" fill="#047857" />
              <text x="65" y="106" textAnchor="middle" fontFamily={FONT} fontSize="22" fill="white" fontWeight="bold">IRA</text>
              <circle cx="65" cy="46" r="12" fill="#fcd34d" />
              <text x="65" y="51" textAnchor="middle" fontFamily={FONT} fontSize="15" fill="#78350f" fontWeight="bold">$</text>
              {/* Coin drop animation */}
              <circle cx="65" cy={Math.max(10, 46 - arrowProgress * 30)} r={6 * arrowProgress} fill="#fcd34d" opacity={arrowProgress} />
            </svg>
          </div>
        </div>

        <div style={{ opacity: ctaOpacity, textAlign: 'center' }}>
          <div style={{ background: '#052e16', borderRadius: 16, padding: '24px 40px', border: `3px solid ${ACCENT}` }}>
            <p style={{ ...headline(30, WHITE), marginBottom: 8 }}>APR 15 DEADLINE</p>
            <p style={{ ...headline(26, ACCENT), marginBottom: 0 }}>YOUR REFUND FUNDS YOUR IRA</p>
          </div>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { mass: 0.7, damping: 18 } });
  const phoneIn = spring({ frame: Math.max(0, frame - 20), fps, config: { mass: 0.8, damping: 16 } });
  const calIn = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const checkScale = spring({ frame: Math.max(0, frame - 100), fps, config: { mass: 0.5, damping: 12 } });
  const ctaY = interpolate(frame, [140, 170], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctaOpacity = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pulseBadge = interpolate(frame, [100, 160], [0.9, 1.1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '90px 60px 60px' }}>

        <div style={{ transform: `scale(${titleScale})`, transformOrigin: 'center', marginBottom: 44 }}>
          <p style={{ ...headline(42, BLACK), marginBottom: 6 }}>DON'T PANIC.</p>
          <p style={{ ...headline(42, ACCENT), marginBottom: 0 }}>YOU'VE GOT TIME.</p>
        </div>

        {/* Phone with IRA app */}
        <div style={{ transform: `scale(${phoneIn})`, transformOrigin: 'center', position: 'relative', marginBottom: 32 }}>
          <svg width="200" height="300" viewBox="0 0 200 300">
            {/* Phone shell */}
            <rect x="10" y="4" width="180" height="292" rx="24" fill={BLACK} />
            <rect x="16" y="10" width="168" height="280" rx="20" fill="#1a1a1a" />
            {/* Screen content */}
            <rect x="20" y="14" width="160" height="272" rx="17" fill="#0f172a" />
            {/* App header */}
            <rect x="20" y="14" width="160" height="44" rx="17" fill="#052e16" />
            <rect x="20" y="38" width="160" height="20" rx="0" fill="#052e16" />
            <text x="100" y="42" textAnchor="middle" fontFamily={FONT} fontSize="13" fill={ACCENT}>MY IRA</text>
            {/* Account line */}
            <text x="100" y="88" textAnchor="middle" fontFamily={FONT} fontSize="12" fill="#6b7280">2026 CONTRIBUTION</text>
            <text x="100" y="116" textAnchor="middle" fontFamily={FONT} fontSize="30" fill="white" fontWeight="bold">$7,000</text>
            {/* Progress bar */}
            <rect x="30" y="130" width="140" height="10" rx="5" fill="#1e3a2f" />
            <rect x="30" y="130" width="70" height="10" rx="5" fill={ACCENT} />
            <text x="100" y="158" textAnchor="middle" fontFamily={FONT} fontSize="11" fill="#6b7280">DEADLINE: APR 15, 2027</text>
            {/* Fund button */}
            <rect x="30" y="168" width="140" height="36" rx="10" fill={ACCENT} />
            <text x="100" y="191" textAnchor="middle" fontFamily={FONT} fontSize="14" fill="#052e16" fontWeight="bold">FUND NOW</text>
            {/* Bottom nav */}
            <line x1="20" y1="230" x2="180" y2="230" stroke="#1e293b" strokeWidth="1" />
            <circle cx="60" cy="250" r="8" fill="#1e293b" />
            <circle cx="100" cy="250" r="8" fill={ACCENT} />
            <circle cx="140" cy="250" r="8" fill="#1e293b" />
          </svg>

          {/* Calendar badge */}
          <div style={{
            position: 'absolute', top: -10, right: -20,
            opacity: calIn, transform: `scale(${pulseBadge})`,
            background: ACCENT, borderRadius: 14, padding: '8px 14px',
          }}>
            <p style={{ ...headline(16, '#052e16'), margin: 0 }}>APR 15</p>
          </div>

          {/* Check badge */}
          <div style={{
            position: 'absolute', bottom: 0, left: -24,
            transform: `scale(${checkScale})`,
          }}>
            <svg width="60" height="60" viewBox="0 0 60 60">
              <circle cx="30" cy="30" r="28" fill={ACCENT} />
              <polyline points="14,30 24,40 46,18" stroke="white" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        {/* 105 days badge */}
        <div style={{ marginBottom: 36, transform: `scale(${pulseBadge})`, transformOrigin: 'center' }}>
          <div style={{ background: '#052e16', borderRadius: 50, padding: '14px 36px', border: `3px solid ${ACCENT}` }}>
            <p style={{ ...headline(32, ACCENT), margin: 0 }}>105 DAYS LEFT</p>
          </div>
        </div>

        {/* CTA */}
        <div style={{ transform: `translateY(${ctaY}px)`, opacity: ctaOpacity, textAlign: 'center' }}>
          <p style={{ ...headline(38, BLACK), marginBottom: 10 }}>SHARE THIS.</p>
          <p style={{ ...headline(30, '#6b7280'), marginBottom: 0 }}>SOMEONE THINKS IT'S TOO LATE.</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { mass: 0.7, damping: 18 } });
  const calIn = interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const xOpacity = interpolate(frame, [60, 85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const xScale = spring({ frame: Math.max(0, frame - 60), fps, config: { mass: 0.5, damping: 12 } });
  const aprIn = interpolate(frame, [100, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const aprY = interpolate(frame, [100, 130], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const personOpacity = interpolate(frame, [5, 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '100px 60px 60px' }}>

        {/* Title */}
        <div style={{ transform: `scale(${titleScale})`, transformOrigin: 'center', marginBottom: 60 }}>
          <p style={{ ...headline(54, WHITE), marginBottom: 6 }}>THE IRA</p>
          <p style={{ ...headline(54, '#EF4444'), marginBottom: 6 }}>DEADLINE LIE</p>
          <p style={{ ...headline(32, ACCENT), marginBottom: 0 }}>COSTS YOU $450,000</p>
        </div>

        {/* Person at laptop */}
        <svg width="180" height="140" viewBox="0 0 180 140" style={{ opacity: personOpacity, marginBottom: 32 }}>
          {/* Laptop base */}
          <rect x="20" y="90" width="140" height="8" rx="4" fill="#444" />
          <rect x="30" y="50" width="120" height="44" rx="6" fill="#333" />
          <rect x="34" y="54" width="112" height="36" rx="3" fill="#1a1a2e" />
          {/* Screen glow */}
          <rect x="34" y="54" width="112" height="36" rx="3" fill={ACCENT} opacity={0.15} />
          {/* Dollar sign on screen */}
          <text x="90" y="78" textAnchor="middle" fontFamily={FONT} fontSize="20" fill="#EF4444" fontWeight="bold">$$$</text>
          {/* Person head */}
          <circle cx="90" cy="30" r="18" fill="#C0A080" />
          {/* Person body */}
          <path d="M66 50 Q90 42 114 50 L118 90 L62 90 Z" fill="#555" />
          {/* Stress lines */}
          <line x1="118" y1="22" x2="130" y2="16" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" opacity={xOpacity} />
          <line x1="120" y1="28" x2="134" y2="26" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" opacity={xOpacity} />
          <line x1="116" y1="16" x2="124" y2="8" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" opacity={xOpacity} />
        </svg>

        {/* Calendar Dec 31 with X */}
        <div style={{ position: 'relative', opacity: calIn }}>
          <svg width="260" height="160" viewBox="0 0 260 160">
            {/* Calendar body */}
            <rect x="10" y="30" width="240" height="120" rx="12" fill="#1e1e1e" stroke="#333" strokeWidth="2" />
            <rect x="10" y="30" width="240" height="40" rx="12" fill="#EF4444" />
            <rect x="10" y="58" width="240" height="12" rx="0" fill="#EF4444" />
            {/* Tabs */}
            <rect x="60" y="18" width="16" height="22" rx="4" fill="#888" />
            <rect x="184" y="18" width="16" height="22" rx="4" fill="#888" />
            {/* Month label */}
            <text x="130" y="58" textAnchor="middle" fontFamily={FONT} fontSize="18" fill="white" fontWeight="bold">DECEMBER</text>
            {/* Day number */}
            <text x="130" y="118" textAnchor="middle" fontFamily={FONT} fontSize="52" fill="white" fontWeight="bold">31</text>
          </svg>
          {/* Red X overlay */}
          <div style={{
            position: 'absolute', top: 0, left: 0, width: 260, height: 160,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: xOpacity, transform: `scale(${xScale})`,
          }}>
            <svg width="200" height="150" viewBox="0 0 200 150">
              <line x1="20" y1="20" x2="180" y2="130" stroke="#EF4444" strokeWidth="18" strokeLinecap="round" />
              <line x1="180" y1="20" x2="20" y2="130" stroke="#EF4444" strokeWidth="18" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* April 15 reveal */}
        <div style={{
          opacity: aprIn, transform: `translateY(${aprY}px)`,
          display: 'flex', alignItems: 'center', gap: 16, marginTop: 24,
        }}>
          <svg width="44" height="44" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="20" fill={ACCENT} />
            <polyline points="10,22 18,30 34,14" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p style={{ ...headline(42, ACCENT), margin: 0 }}>APRIL 15</p>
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
