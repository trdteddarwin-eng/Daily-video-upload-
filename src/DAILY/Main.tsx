import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, interpolate, spring, Easing } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#EF4444';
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

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const monitorY = interpolate(frame, [0, 30], [100, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const monitorOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const numOpacity = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const xProgress = spring({ frame: Math.max(0, frame - 95), fps: 30, config: { stiffness: 120, damping: 14 } });
  const textY = interpolate(frame, [65, 100], [60, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const textOpacity = interpolate(frame, [65, 100], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px', gap: 48 }}>
        <svg width={440} height={330} viewBox="0 0 440 330"
          style={{ opacity: monitorOpacity, transform: `translateY(${monitorY}px)` }}>
          <rect x={10} y={10} width={420} height={260} rx={20} fill="#1E1E1E" stroke="#555" strokeWidth={3} />
          <rect x={28} y={28} width={384} height={224} rx={8} fill="#0A0A0A" />
          <text x={220} y={72} textAnchor="middle" fontFamily="Arial" fontSize={16} fill="#666" letterSpacing="3">PORTFOLIO</text>
          <text x={220} y={130} textAnchor="middle" fontFamily="Arial Black" fontSize={44} fill={ACCENT} opacity={numOpacity}>-$6,200</text>
          <text x={220} y={172} textAnchor="middle" fontFamily="Arial" fontSize={22} fill={ACCENT} opacity={numOpacity}>▼ 18.4%</text>
          <rect x={90} y={192} width={190} height={36} rx={9} fill="#10B981" opacity={numOpacity} />
          <text x={185} y={215} textAnchor="middle" fontFamily="Arial Black" fontSize={13} fill="white" opacity={numOpacity}>TAX SAVINGS: $1,540</text>
          <line x1={80} y1={185} x2={300} y2={244} stroke={ACCENT} strokeWidth={Math.max(0, xProgress * 8)} strokeLinecap="round" />
          <line x1={300} y1={185} x2={80} y2={244} stroke={ACCENT} strokeWidth={Math.max(0, xProgress * 8)} strokeLinecap="round" />
          <rect x={195} y={270} width={50} height={28} fill="#444" />
          <rect x={148} y={294} width={144} height={14} rx={7} fill="#444" />
        </svg>

        <div style={{ textAlign: 'center', transform: `translateY(${textY}px)`, opacity: textOpacity }}>
          <p style={headline(52, WHITE)}>THE IRS RULE</p>
          <p style={{ ...headline(52, ACCENT), marginTop: 12 }}>THAT VOIDS</p>
          <p style={{ fontFamily: FONT, fontSize: 26, color: '#AAAAAA', textAlign: 'center' as const, marginTop: 20, letterSpacing: '0.08em' }}>
            your december write-off
          </p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};
const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleY = interpolate(frame, [0, 25], [-60, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const lineProgress = interpolate(frame, [30, 110], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const arrowOpacity = interpolate(frame, [115, 145], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const counterVal = Math.floor(interpolate(frame, [145, 205], [0, 1540], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }));

  const pts = [
    { x: 0, y: 10 }, { x: 55, y: 22 }, { x: 110, y: 58 },
    { x: 170, y: 82 }, { x: 230, y: 118 }, { x: 295, y: 142 }, { x: 360, y: 158 },
  ];
  const totalLen = pts.length - 1;
  const visiblePts = Math.max(2, Math.floor(lineProgress * totalLen) + 1);
  const pathD = pts.slice(0, visiblePts).map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px', gap: 32 }}>
        <div style={{ transform: `translateY(${titleY}px)`, opacity: titleOpacity, textAlign: 'center' }}>
          <p style={headline(44, BLACK)}>TAX-LOSS</p>
          <p style={{ ...headline(44, '#10B981'), marginTop: 10 }}>HARVESTING</p>
        </div>

        <svg width={380} height={180} viewBox="0 0 380 180">
          <line x1={0} y1={50} x2={370} y2={50} stroke="#DDD" strokeWidth={1} strokeDasharray="4 4" />
          <line x1={0} y1={100} x2={370} y2={100} stroke="#DDD" strokeWidth={1} strokeDasharray="4 4" />
          <line x1={0} y1={150} x2={370} y2={150} stroke="#DDD" strokeWidth={1} strokeDasharray="4 4" />
          <text x={5} y={14} fontFamily="Arial" fontSize={13} fill="#999">$7,000</text>
          <text x={5} y={170} fontFamily="Arial" fontSize={13} fill="#999">$800</text>
          <path d={pathD} fill="none" stroke={ACCENT} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
          {lineProgress > 0.9 && (
            <circle cx={360} cy={158} r={8} fill={ACCENT} />
          )}
        </svg>

        <div style={{ opacity: arrowOpacity, textAlign: 'center' }}>
          <svg width={36} height={44} viewBox="0 0 36 44" style={{ display: 'block', margin: '0 auto 8px' }}>
            <line x1={18} y1={0} x2={18} y2={30} stroke={BLACK} strokeWidth={3} />
            <polygon points="8,24 28,24 18,42" fill={BLACK} />
          </svg>
          <p style={{ fontFamily: FONT, fontSize: 20, color: '#666', margin: 0 }}>TAX SAVINGS</p>
          <p style={{ fontFamily: 'Arial Black', fontSize: 60, color: '#10B981', margin: '4px 0 0' }}>${counterVal.toLocaleString()}</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const timelineOpacity = interpolate(frame, [25, 50], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const redW = interpolate(frame, [60, 135], [0, 165], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const stampScale = spring({ frame: Math.max(0, frame - 158), fps: 30, config: { stiffness: 200, damping: 15 } });
  const stampOpacity = interpolate(frame, [158, 173], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const labelOpacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px', gap: 32 }}>
        <div style={{ opacity: titleOpacity, textAlign: 'center' }}>
          <p style={headline(46, WHITE)}>THE WASH SALE</p>
          <p style={{ ...headline(46, ACCENT), marginTop: 10 }}>RULE</p>
        </div>

        <div style={{ opacity: timelineOpacity, position: 'relative' as const }}>
          <svg width={500} height={140} viewBox="0 0 500 140">
            <rect x={40} y={60} width={420} height={18} rx={9} fill="#333" />
            <rect x={Math.max(40, 250 - redW)} y={60} width={Math.min(redW, 210)} height={18} rx={0} fill={ACCENT} opacity={0.75} />
            <rect x={250} y={60} width={Math.min(redW, 210)} height={18} rx={0} fill={ACCENT} opacity={0.75} />
            <rect x={238} y={40} width={24} height={58} rx={4} fill={ACCENT} />
            <text x={250} y={34} textAnchor="middle" fontFamily="Arial Black" fontSize={13} fill={ACCENT}>SOLD</text>
            <text x={110} y={100} textAnchor="middle" fontFamily="Arial Black" fontSize={14} fill={ACCENT} opacity={labelOpacity}>← 30 DAYS</text>
            <text x={390} y={100} textAnchor="middle" fontFamily="Arial Black" fontSize={14} fill={ACCENT} opacity={labelOpacity}>30 DAYS →</text>
            <text x={250} y={130} textAnchor="middle" fontFamily="Arial" fontSize={16} fill="#888" opacity={labelOpacity}>buy back here = $0 deduction</text>
          </svg>
        </div>

        <div style={{
          transform: `rotate(-8deg) scale(${stampScale})`,
          opacity: stampOpacity,
          border: `5px solid ${ACCENT}`,
          borderRadius: 10,
          padding: '14px 32px',
          display: 'inline-block',
        }}>
          <p style={{ fontFamily: FONT, fontSize: 28, color: ACCENT, margin: 0, letterSpacing: '0.12em' }}>LOSS DISALLOWED</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};
const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleY = interpolate(frame, [0, 25], [-50, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const soldOpacity = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const rebuyOpacity = interpolate(frame, [80, 108], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const daysOpacity = interpolate(frame, [112, 142], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const xScale = spring({ frame: Math.max(0, frame - 158), fps: 30, config: { stiffness: 200, damping: 14 } });
  const xOpacity = interpolate(frame, [158, 173], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px', gap: 28 }}>
        <div style={{ transform: `translateY(${titleY}px)`, opacity: titleOpacity, textAlign: 'center' }}>
          <p style={headline(40, BLACK)}>68% TRIGGER THIS</p>
          <p style={{ ...headline(40, ACCENT), marginTop: 10 }}>BY ACCIDENT</p>
        </div>

        <svg width={520} height={190} viewBox="0 0 520 190">
          <line x1={40} y1={85} x2={480} y2={85} stroke="#CCC" strokeWidth={4} />

          <g opacity={soldOpacity}>
            <circle cx={80} cy={85} r={18} fill={ACCENT} />
            <text x={80} y={89} textAnchor="middle" fontFamily="Arial Black" fontSize={11} fill="white">SOLD</text>
            <text x={80} y={66} textAnchor="middle" fontFamily="Arial Black" fontSize={14} fill={ACCENT}>DEC 1</text>
            <rect x={56} y={108} width={48} height={34} rx={4} fill="none" stroke={ACCENT} strokeWidth={2} />
            <text x={80} y={130} textAnchor="middle" fontFamily="Arial Black" fontSize={11} fill={ACCENT}>AAPL</text>
          </g>

          <g opacity={rebuyOpacity}>
            <circle cx={340} cy={85} r={18} fill="#999" />
            <text x={340} y={81} textAnchor="middle" fontFamily="Arial Black" fontSize={9} fill="white">BUY</text>
            <text x={340} y={92} textAnchor="middle" fontFamily="Arial Black" fontSize={9} fill="white">BACK</text>
            <text x={340} y={66} textAnchor="middle" fontFamily="Arial Black" fontSize={14} fill="#666">JAN 3</text>
            <rect x={316} y={108} width={48} height={34} rx={4} fill="none" stroke="#999" strokeWidth={2} />
            <text x={340} y={130} textAnchor="middle" fontFamily="Arial Black" fontSize={11} fill="#999">AAPL</text>
          </g>

          <g opacity={daysOpacity}>
            <line x1={100} y1={85} x2={320} y2={85} stroke={ACCENT} strokeWidth={3} strokeDasharray="8 4" />
            <text x={210} y={76} textAnchor="middle" fontFamily="Arial Black" fontSize={30} fill={ACCENT}>14 DAYS</text>
            <text x={210} y={175} textAnchor="middle" fontFamily="Arial" fontSize={16} fill="#888">only 14 of 30 required</text>
          </g>
        </svg>

        <svg width={360} height={58} viewBox="0 0 360 58"
          style={{ transform: `scale(${xScale})`, opacity: xOpacity }}>
          <text x={180} y={42} textAnchor="middle" fontFamily="Arial Black" fontSize={34} fill="#AAA" letterSpacing="8">$1,540 SAVINGS</text>
          <line x1={4} y1={6} x2={356} y2={52} stroke={ACCENT} strokeWidth={6} strokeLinecap="round" />
          <line x1={356} y1={6} x2={4} y2={52} stroke={ACCENT} strokeWidth={6} strokeLinecap="round" />
        </svg>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const leftY = interpolate(frame, [20, 50], [80, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const leftOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const rightY = interpolate(frame, [60, 90], [80, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const rightOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const arrowOpacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const warnScale = spring({ frame: Math.max(0, frame - 152), fps: 30, config: { stiffness: 180, damping: 12 } });
  const warnOpacity = interpolate(frame, [152, 167], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const baseCard: React.CSSProperties = {
    background: '#1E1E1E',
    borderRadius: 16,
    padding: '20px 28px',
    width: 210,
    textAlign: 'center' as const,
  };

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px', gap: 24 }}>
        <div style={{ opacity: titleOpacity, textAlign: 'center' }}>
          <p style={headline(40, WHITE)}>THE HIDDEN</p>
          <p style={{ ...headline(40, ACCENT), marginTop: 10 }}>401K TRAP</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ ...baseCard, border: `2px solid ${ACCENT}`, transform: `translateY(${leftY}px)`, opacity: leftOpacity }}>
            <p style={{ fontFamily: FONT, fontSize: 14, color: '#888', margin: '0 0 10px 0' }}>BROKERAGE</p>
            <svg width={56} height={48} viewBox="0 0 56 48" style={{ display: 'block', margin: '0 auto 10px' }}>
              <rect x={2} y={2} width={52} height={44} rx={4} fill="none" stroke={ACCENT} strokeWidth={2} />
              <text x={28} y={28} textAnchor="middle" fontFamily="Arial Black" fontSize={13} fill={ACCENT}>AAPL</text>
              <line x1={2} y1={2} x2={54} y2={46} stroke={ACCENT} strokeWidth={2} />
            </svg>
            <p style={{ fontFamily: FONT, fontSize: 13, color: ACCENT, margin: 0 }}>SOLD ▼</p>
            <p style={{ fontFamily: 'Arial Black', fontSize: 24, color: ACCENT, margin: '4px 0 0' }}>-$6,200</p>
          </div>

          <div style={{ opacity: arrowOpacity }}>
            <svg width={72} height={56} viewBox="0 0 72 56">
              <line x1={0} y1={28} x2={54} y2={28} stroke={ACCENT} strokeWidth={3} strokeDasharray="6 3" />
              <polygon points="46,20 68,28 46,36" fill={ACCENT} />
              <text x={28} y={20} textAnchor="middle" fontFamily="Arial Black" fontSize={11} fill={ACCENT}>SAME</text>
              <text x={28} y={48} textAnchor="middle" fontFamily="Arial Black" fontSize={11} fill={ACCENT}>STOCK!</text>
            </svg>
          </div>

          <div style={{ ...baseCard, border: '2px solid #3B82F6', transform: `translateY(${rightY}px)`, opacity: rightOpacity }}>
            <p style={{ fontFamily: FONT, fontSize: 14, color: '#888', margin: '0 0 10px 0' }}>401K AUTO</p>
            <svg width={56} height={48} viewBox="0 0 56 48" style={{ display: 'block', margin: '0 auto 10px' }}>
              <ellipse cx={26} cy={30} rx={20} ry={14} fill="#3B82F6" />
              <ellipse cx={44} cy={25} rx={11} ry={9} fill="#3B82F6" />
              <ellipse cx={52} cy={28} rx={5} ry={4} fill="#2563EB" />
              <circle cx={46} cy={21} r={2} fill="white" />
              <rect x={20} y={16} width={12} height={3} rx={1} fill="#1D4ED8" />
              <rect x={10} y={42} width={6} height={8} rx={2} fill="#2563EB" />
              <rect x={20} y={42} width={6} height={8} rx={2} fill="#2563EB" />
              <rect x={30} y={42} width={6} height={8} rx={2} fill="#2563EB" />
            </svg>
            <p style={{ fontFamily: FONT, fontSize: 13, color: '#3B82F6', margin: 0 }}>AUTO-BOUGHT ▲</p>
            <p style={{ fontFamily: 'Arial Black', fontSize: 24, color: '#3B82F6', margin: '4px 0 0' }}>AAPL</p>
          </div>
        </div>

        <div style={{
          transform: `scale(${warnScale})`,
          opacity: warnOpacity,
          background: ACCENT,
          borderRadius: 12,
          padding: '14px 36px',
          textAlign: 'center' as const,
        }}>
          <p style={{ fontFamily: FONT, fontSize: 22, color: 'white', margin: 0, letterSpacing: '0.1em' }}>WASH SALE TRIGGERED</p>
          <p style={{ fontFamily: FONT, fontSize: 16, color: 'rgba(255,255,255,0.85)', margin: '6px 0 0' }}>deduction: $0</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};
const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleY = interpolate(frame, [0, 25], [-50, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const calProgress = interpolate(frame, [30, 100], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const calOpacity = interpolate(frame, [30, 55], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const fundsOpacity = interpolate(frame, [110, 145], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const checkScale = spring({ frame: Math.max(0, frame - 168), fps: 30, config: { stiffness: 200, damping: 14 } });
  const checkOpacity = interpolate(frame, [168, 183], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  const calDays = Math.max(1, Math.floor(calProgress * 31));

  const fundCard: React.CSSProperties = {
    background: '#E8F5E9',
    border: '2px solid #10B981',
    borderRadius: 14,
    padding: '16px 24px',
    textAlign: 'center' as const,
    minWidth: 128,
  };

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px', gap: 24 }}>
        <div style={{ transform: `translateY(${titleY}px)`, opacity: titleOpacity, textAlign: 'center' }}>
          <p style={headline(44, BLACK)}>THE SIMPLE</p>
          <p style={{ ...headline(44, '#10B981'), marginTop: 10 }}>FIX</p>
        </div>

        <div style={{ opacity: calOpacity, textAlign: 'center' }}>
          <p style={{ fontFamily: FONT, fontSize: 18, color: '#555', marginBottom: 10, letterSpacing: '0.08em' }}>WAIT 31 DAYS BEFORE REBUYING</p>
          <svg width={352} height={96} viewBox="0 0 352 96">
            {Array.from({ length: 31 }).map((_, i) => {
              const col = i % 11;
              const row = Math.floor(i / 11);
              const cx = col * 32 + 1;
              const cy = row * 32 + 1;
              const isChecked = i < calDays;
              return (
                <g key={i}>
                  <rect x={cx} y={cy} width={28} height={28} rx={4}
                    fill={isChecked ? '#10B981' : '#E0E0E0'}
                    stroke={isChecked ? '#059669' : '#CCC'}
                    strokeWidth={1}
                  />
                  <text x={cx + 14} y={cy + 18} textAnchor="middle" fontFamily="Arial Black" fontSize={11}
                    fill={isChecked ? 'white' : '#AAA'}>{i + 1}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: fundsOpacity }}>
          <div style={fundCard}>
            <p style={{ fontFamily: FONT, fontSize: 14, color: '#888', margin: '0 0 6px' }}>YOU SOLD</p>
            <p style={{ fontFamily: 'Arial Black', fontSize: 32, color: '#10B981', margin: 0 }}>VOO</p>
            <p style={{ fontFamily: FONT, fontSize: 12, color: '#888', margin: '4px 0 0' }}>S&amp;P 500</p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <p style={{ fontFamily: 'Arial Black', fontSize: 22, color: '#555', margin: 0 }}>OR</p>
            <svg width={36} height={28} viewBox="0 0 36 28">
              <line x1={0} y1={14} x2={26} y2={14} stroke="#555" strokeWidth={2} />
              <polygon points="20,8 34,14 20,20" fill="#555" />
            </svg>
          </div>

          <div style={fundCard}>
            <p style={{ fontFamily: FONT, fontSize: 14, color: '#888', margin: '0 0 6px' }}>BUY INSTEAD</p>
            <p style={{ fontFamily: 'Arial Black', fontSize: 32, color: '#10B981', margin: 0 }}>VTI</p>
            <p style={{ fontFamily: FONT, fontSize: 12, color: '#888', margin: '4px 0 0' }}>TOTAL MKT</p>
          </div>
        </div>

        <div style={{ transform: `scale(${checkScale})`, opacity: checkOpacity, textAlign: 'center' }}>
          <svg width={56} height={56} viewBox="0 0 56 56" style={{ display: 'block', margin: '0 auto 8px' }}>
            <circle cx={28} cy={28} r={26} fill="#10B981" />
            <polyline points="13,28 22,40 43,16" fill="none" stroke="white" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p style={{ fontFamily: FONT, fontSize: 20, color: BLACK, letterSpacing: '0.1em' }}>FOLLOW FOR MORE MONEY TRICKS</p>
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
