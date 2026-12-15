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
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const amountOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const amountY = interpolate(frame, [30, 55], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const countdownOpacity = interpolate(frame, [65, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const arrowY = interpolate(frame, [0, dur], [12, -12], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '0 80px' }}>

        <div style={{ transform: `scale(${badgeScale})`, transformOrigin: 'center' }}>
          <div style={{ background: ACCENT, borderRadius: 24, paddingTop: 16, paddingBottom: 16, paddingLeft: 56, paddingRight: 56 }}>
            <p style={headline(76, BLACK)}>2027</p>
          </div>
        </div>

        <div style={{ opacity: amountOpacity, transform: `translateY(${amountY}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <svg width={80} height={80} viewBox="0 0 80 80" style={{ transform: `translateY(${arrowY}px)` }}>
            <polygon points="40,4 72,52 56,52 56,76 24,76 24,52 8,52" fill={ACCENT} />
          </svg>
          <p style={headline(100, WHITE)}>$24,000</p>
          <p style={{ ...headline(32, ACCENT), marginTop: 4 }}>NEW 401K LIMIT</p>
        </div>

        <div style={{ opacity: countdownOpacity }}>
          <div style={{ border: `4px solid ${ACCENT}`, borderRadius: 18, paddingTop: 20, paddingBottom: 20, paddingLeft: 48, paddingRight: 48, background: 'rgba(16,185,129,0.12)' }}>
            <p style={headline(44, ACCENT)}>16 DAYS TO UPDATE</p>
          </div>
        </div>

        <div style={{ opacity: countdownOpacity }}>
          <p style={{ ...headline(24, WHITE), opacity: 0.65 }}>MOST WORKERS WILL MISS THIS</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const personScale = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const screenOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const badgeOpacity = interpolate(frame, [55, 85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: '0 80px' }}>

        <p style={{ ...headline(44, BLACK), lineHeight: 1.3 }}>SET IT AND FORGET IT</p>

        <div style={{ transform: `scale(${personScale})`, transformOrigin: 'center' }}>
          <svg width={340} height={280} viewBox="0 0 340 280">
            <rect x={30} y={190} width={280} height={18} rx={8} fill="#CBD5E1" />
            <rect x={60} y={208} width={16} height={60} rx={6} fill="#94A3B8" />
            <rect x={264} y={208} width={16} height={60} rx={6} fill="#94A3B8" />
            <rect x={100} y={110} width={140} height={88} rx={8} fill="#1E293B" />
            <rect x={108} y={118} width={124} height={70} rx={4} fill="#0F172A" />
            <rect x={118} y={128} width={70} height={7} rx={3} fill="#10B981" />
            <rect x={118} y={141} width={50} height={5} rx={3} fill="#475569" />
            <text x={118} y={168} fill="#F59E0B" fontSize="11" fontFamily="Arial" fontWeight="bold">CONTRIBUTION: 3%</text>
            <rect x={160} y={198} width={14} height={14} rx={2} fill="#CBD5E1" />
            <rect x={150} y={210} width={34} height={7} rx={3} fill="#94A3B8" />
            <circle cx={170} cy={66} r={34} fill="#64748B" />
            <rect x={134} y={98} width={72} height={72} rx={14} fill="#475569" />
            <rect x={96} y={108} width={40} height={20} rx={9} fill="#64748B" transform="rotate(-18 116 118)" />
            <rect x={204} y={108} width={40} height={20} rx={9} fill="#64748B" transform="rotate(18 224 118)" />
          </svg>
        </div>

        <div style={{ opacity: screenOpacity, background: '#FEF3C7', border: '3px solid #F59E0B', borderRadius: 14, paddingTop: 16, paddingBottom: 16, paddingLeft: 40, paddingRight: 40 }}>
          <p style={headline(38, '#92400E')}>73% NEVER UPDATE</p>
        </div>

        <div style={{ opacity: badgeOpacity }}>
          <p style={{ ...headline(30, BLACK), opacity: 0.65 }}>MISSING $500 IN TAX-FREE SPACE</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const years = ['2023', '2024', '2025', '2026', '2027'];
  const limits = [22500, 23000, 23500, 23500, 24000];
  const minVal = 20000;
  const maxVal = 24000;
  const maxBarH = 230;
  const barW = 110;
  const gap = 36;
  const totalW = years.length * barW + (years.length - 1) * gap;
  const startX = (1000 - totalW) / 2;
  const baseY = 300;

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subOpacity = interpolate(frame, [100, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 40px', gap: 24 }}>

        <div style={{ opacity: titleOpacity }}>
          <p style={headline(42, WHITE)}>401K LIMIT HISTORY</p>
        </div>

        <svg width={1000} height={380} viewBox="0 0 1000 380">
          {years.map((yr, i) => {
            const targetH = ((limits[i] - minVal) / (maxVal - minVal)) * maxBarH;
            const delay = i * 10;
            const h = interpolate(frame, [delay, delay + 55], [0, targetH], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });
            const x = startX + i * (barW + gap);
            const isLast = i === years.length - 1;
            const barColor = isLast ? ACCENT : '#374151';
            const textColor = isLast ? ACCENT : WHITE;
            const lbOpacity = interpolate(frame, [delay + 45, delay + 75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
            return (
              <g key={yr}>
                <rect x={x} y={baseY - h} width={barW} height={Math.max(0, h)} rx={8} fill={barColor} />
                <text x={x + barW / 2} y={baseY + 28} textAnchor="middle" fill={WHITE} fontSize={20} fontFamily="Arial Black">{yr}</text>
                <text x={x + barW / 2} y={baseY - h - 10} textAnchor="middle" fill={textColor} fontSize={17} fontFamily="Arial Black" opacity={lbOpacity}>${(limits[i] / 1000).toFixed(1)}K</text>
              </g>
            );
          })}
          <line x1={40} y1={baseY} x2={960} y2={baseY} stroke="#374151" strokeWidth={2} />
        </svg>

        <div style={{ opacity: subOpacity, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <p style={headline(34, ACCENT)}>$1,500 IN EXTRA SPACE SINCE 2023</p>
          <p style={{ ...headline(26, WHITE), opacity: 0.6 }}>HOW MUCH DID YOU CAPTURE?</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const checkOpacity = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labelOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const contributionVal = interpolate(frame, [60, 105], [23500, 24000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: '0 80px' }}>

        <p style={headline(44, BLACK)}>2-MINUTE FIX</p>

        <div style={{ transform: `scale(${phoneScale})`, transformOrigin: 'center' }}>
          <svg width={280} height={440} viewBox="0 0 280 440">
            <rect x={10} y={10} width={260} height={420} rx={32} fill="#1E293B" />
            <rect x={22} y={22} width={236} height={396} rx={24} fill="#0F172A" />
            <rect x={22} y={22} width={236} height={30} rx={24} fill="#1E293B" />
            <text x={140} y={80} textAnchor="middle" fill="#10B981" fontSize={14} fontFamily="Arial Black">HR PORTAL</text>
            <rect x={40} y={92} width={200} height={1} fill="#374151" />
            <text x={48} y={120} fill="#94A3B8" fontSize={12} fontFamily="Arial">ANNUAL CONTRIBUTION</text>
            <text x={48} y={150} fill="#6B7280" fontSize={18} fontFamily="Arial Black" textDecoration="line-through">$23,500</text>
            <rect x={40} y={162} width={200} height={36} rx={8} fill="rgba(16,185,129,0.15)" />
            <text x={140} y={188} textAnchor="middle" fill="#10B981" fontSize={22} fontFamily="Arial Black">${Math.round(contributionVal).toLocaleString()}</text>
            <rect x={40} y={214} width={200} height={40} rx={12} fill="#10B981" />
            <text x={140} y={240} textAnchor="middle" fill="#000" fontSize={16} fontFamily="Arial Black">SAVE CHANGES</text>
            <g opacity={checkOpacity}>
              <circle cx={140} cy={310} r={72} fill="rgba(16,185,129,0.92)" />
              <polyline points="104,310 128,338 176,282" fill="none" stroke="white" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
        </div>

        <div style={{ opacity: labelOpacity, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div style={{ background: ACCENT, borderRadius: 14, paddingTop: 16, paddingBottom: 16, paddingLeft: 40, paddingRight: 40 }}>
            <p style={headline(38, BLACK)}>UPDATE BEFORE JAN 1</p>
          </div>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const piggyScale = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 12, stiffness: 100 } });
  const lineProgress = interpolate(frame, [20, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const endLabelOpacity = interpolate(frame, [120, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const statOpacity = interpolate(frame, [80, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const chartW = 780;
  const chartH = 200;
  const chartX = 100;
  const chartY = 60;
  const nPts = 26;
  const pts = Array.from({ length: Math.max(0, Math.floor(nPts)) }, (_, i) => {
    const val = 500 * ((Math.pow(1.07, i) - 1) / 0.07);
    const px = chartX + (i / 25) * chartW;
    const py = chartY + chartH - (val / 33500) * chartH;
    return { px, py };
  });
  const drawCount = Math.max(2, Math.floor(lineProgress * (pts.length - 1)) + 1);
  const visPts = pts.slice(0, drawCount);
  const visPath = 'M ' + visPts.map(p => `${p.px},${p.py}`).join(' L ');

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '0 60px' }}>

        <p style={headline(42, WHITE)}>THE MATH</p>

        <svg width={980} height={320} viewBox="0 0 980 320">
          {[0, 1, 2, 3].map(i => {
            const y = chartY + chartH - (i / 3) * chartH;
            const val = Math.round((i / 3) * 33500);
            return (
              <g key={i}>
                <line x1={chartX} y1={y} x2={chartX + chartW} y2={y} stroke="#374151" strokeWidth={1} strokeDasharray="8 8" />
                <text x={chartX - 10} y={y + 5} textAnchor="end" fill="#6B7280" fontSize={14} fontFamily="Arial">${(val / 1000).toFixed(0)}K</text>
              </g>
            );
          })}
          <line x1={chartX} y1={chartY} x2={chartX} y2={chartY + chartH} stroke="#475569" strokeWidth={2} />
          <line x1={chartX} y1={chartY + chartH} x2={chartX + chartW} y2={chartY + chartH} stroke="#475569" strokeWidth={2} />
          <path d={visPath} fill="none" stroke={ACCENT} strokeWidth={4} strokeLinecap="round" />
          <text x={chartX + 8} y={chartY + chartH - 8} fill={WHITE} fontSize={14} fontFamily="Arial Black">$0</text>
          <g opacity={endLabelOpacity}>
            <circle cx={chartX + chartW} cy={chartY + 2} r={8} fill={ACCENT} />
            <text x={chartX + chartW - 8} y={chartY - 12} textAnchor="end" fill={ACCENT} fontSize={22} fontFamily="Arial Black">$33,000</text>
          </g>
          <text x={chartX} y={chartY + chartH + 28} fill="#6B7280" fontSize={14} fontFamily="Arial">Year 0</text>
          <text x={chartX + chartW} y={chartY + chartH + 28} textAnchor="end" fill="#6B7280" fontSize={14} fontFamily="Arial">Year 25</text>
        </svg>

        <div style={{ opacity: statOpacity, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 32 }}>
          <div style={{ transform: `scale(${piggyScale})`, transformOrigin: 'center' }}>
            <svg width={96} height={96} viewBox="0 0 96 96">
              <ellipse cx={46} cy={54} rx={32} ry={26} fill={ACCENT} />
              <circle cx={64} cy={34} r={18} fill={ACCENT} />
              <circle cx={72} cy={30} r={5} fill={BG_DARK} />
              <rect x={32} y={76} width={10} height={18} rx={4} fill={ACCENT} />
              <rect x={50} y={76} width={10} height={18} rx={4} fill={ACCENT} />
              <rect x={20} y={76} width={10} height={18} rx={4} fill={ACCENT} />
              <rect x={62} y={76} width={10} height={18} rx={4} fill={ACCENT} />
              <rect x={40} y={24} width={10} height={8} rx={3} fill={ACCENT} />
              <line x1={16} y1={50} x2={8} y2={58} stroke={ACCENT} strokeWidth={6} strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <p style={headline(30, WHITE)}>$42/MONTH EXTRA</p>
            <p style={headline(44, ACCENT)}>= $33,000 RICHER</p>
            <p style={{ ...headline(24, WHITE), opacity: 0.6 }}>IN 25 YEARS @ 7%</p>
          </div>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const calendarScale = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });
  const ctaOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const checkOpacity = interpolate(frame, [100, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '0 80px' }}>

        <p style={headline(44, BLACK)}>YOU HAVE 16 DAYS</p>

        <div style={{ transform: `scale(${calendarScale})`, transformOrigin: 'center' }}>
          <svg width={300} height={280} viewBox="0 0 300 280">
            <rect x={20} y={40} width={260} height={220} rx={18} fill="white" stroke="#E2E8F0" strokeWidth={3} />
            <rect x={20} y={40} width={260} height={56} rx={18} fill="#10B981" />
            <rect x={20} y={72} width={260} height={24} fill="#10B981" />
            <text x={150} y={76} textAnchor="middle" fill="white" fontSize={20} fontFamily="Arial Black">DECEMBER 2026</text>
            <rect x={78} y={28} width={16} height={28} rx={6} fill="#64748B" />
            <rect x={206} y={28} width={16} height={28} rx={6} fill="#64748B" />
            {(['S','M','T','W','T','F','S'] as const).map((d, i) => (
              <text key={i} x={52 + i * 32} y={120} textAnchor="middle" fill="#94A3B8" fontSize={12} fontFamily="Arial">{d}</text>
            ))}
            {[1,2,3,4,5,6,7].map(d => (
              <text key={d} x={52 + (d-1) * 32} y={148} textAnchor="middle" fill="#374151" fontSize={15} fontFamily="Arial">{d}</text>
            ))}
            {[8,9,10,11,12,13,14].map(d => (
              <text key={d} x={52 + (d-8) * 32} y={180} textAnchor="middle" fill="#374151" fontSize={15} fontFamily="Arial">{d}</text>
            ))}
            {[15,16,17,18,19,20,21].map(d => (
              <text key={d} x={52 + (d-15) * 32} y={212} textAnchor="middle" fill="#374151" fontSize={15} fontFamily="Arial">{d}</text>
            ))}
            {[29,30].map((d, i) => (
              <text key={d} x={52 + (i + 4) * 32} y={244} textAnchor="middle" fill="#374151" fontSize={15} fontFamily="Arial">{d}</text>
            ))}
            <circle cx={212} cy={237} r={20} fill="none" stroke="#EF4444" strokeWidth={4} />
            <text x={212} y={244} textAnchor="middle" fill="#EF4444" fontSize={17} fontFamily="Arial Black">31</text>
            <g opacity={checkOpacity}>
              <circle cx={150} cy={160} r={80} fill="rgba(16,185,129,0.93)" />
              <polyline points="110,160 136,190 190,122" fill="none" stroke="white" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
        </div>

        <div style={{ opacity: ctaOpacity, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
          <div style={{ background: ACCENT, borderRadius: 18, paddingTop: 20, paddingBottom: 20, paddingLeft: 56, paddingRight: 56 }}>
            <p style={headline(44, BLACK)}>OPEN YOUR HR APP</p>
          </div>
          <p style={{ ...headline(30, BLACK), opacity: 0.7 }}>UPDATE YOUR RATE NOW</p>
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
