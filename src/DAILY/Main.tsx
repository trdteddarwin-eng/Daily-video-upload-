import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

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
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

// ─── SCENE 1 ────────────────────────────────────────────────────────────────
// Visual: Phone budget app — shopping bar in red, alert icon, text slides up
const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneScale = spring({ frame, fps, config: { damping: 14, stiffness: 120 }, from: 0, to: 1 });
  const textOpacity = interpolate(frame, [45, 75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [45, 75], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const alertR = interpolate(frame, [80, 95, 115], [18, 22, 18], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const bars = [
    { label: 'RENT', maxW: 110, color: '#10B981', amount: '$1,500' },
    { label: 'GROCERIES', maxW: 110, color: '#F59E0B', amount: '$600' },
    { label: 'SHOPPING', maxW: 148, color: ACCENT, amount: '$847' },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <p style={{ ...headline(50, WHITE), marginBottom: 44 }}>
          THE{' '}
          <span style={{ color: ACCENT }}>BUDGET</span>
          <br />SPIRAL
        </p>

        <svg width={220} height={390} viewBox="0 0 220 390" style={{ transform: 'scale(' + phoneScale + ')' }}>
          {/* Phone shell */}
          <rect x={5} y={5} width={210} height={380} rx={28} fill="#1C1C1C" stroke="#3A3A3A" strokeWidth={2} />
          {/* Screen */}
          <rect x={16} y={44} width={188} height={296} rx={8} fill="#0D0D0D" />
          {/* Top notch */}
          <rect x={80} y={12} width={60} height={10} rx={5} fill="#2A2A2A" />
          {/* App header */}
          <rect x={16} y={44} width={188} height={28} rx={0} fill="#1A1A1A" />
          <text x={110} y={62} textAnchor="middle" fontFamily="Arial" fontSize={11} fill="#999">BUDGET TRACKER — DECEMBER</text>

          {/* Budget bars */}
          {bars.map((bar, i) => {
            const barW = interpolate(frame, [15 + i * 10, 48 + i * 10], [0, bar.maxW], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <g key={i}>
                <text x={26} y={100 + i * 56} fontFamily="Arial" fontSize={10} fill="#777">{bar.label}</text>
                <rect x={26} y={104 + i * 56} width={120} height={16} rx={3} fill="#252525" />
                <rect x={26} y={104 + i * 56} width={Math.min(barW, 160)} height={16} rx={3} fill={bar.color} />
                <text x={152} y={117 + i * 56} fontFamily="Arial" fontSize={11} fill={bar.color}>{bar.amount}</text>
              </g>
            );
          })}

          {/* Divider */}
          <line x1={16} y1={280} x2={204} y2={280} stroke="#2A2A2A" strokeWidth={1} />
          <text x={26} y={302} fontFamily="Arial" fontSize={12} fill="#666">TOTAL OVERSPENT</text>
          <text x={204} y={302} textAnchor="end" fontFamily={FONT} fontSize={22} fill={ACCENT}>-$247</text>

          {/* Alert circle — pulses */}
          <circle cx={110} cy={334} r={alertR} fill={ACCENT} />
          <text x={110} y={341} textAnchor="middle" fontFamily={FONT} fontSize={22} fill="white">!</text>
        </svg>

        <div style={{ marginTop: 40, opacity: textOpacity, transform: 'translateY(' + textY + 'px)', textAlign: 'center' }}>
          <p style={{ ...headline(44, WHITE), lineHeight: 1.2, margin: 0 }}>
            "SCREW IT,
            <br />YEAR'S OVER."
          </p>
          <p style={{ fontFamily: 'Arial, sans-serif', fontSize: 22, color: '#888', margin: '14px 0 0 0', textAlign: 'center' }}>
            THE MOST EXPENSIVE 3 WORDS IN FINANCE
          </p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

// ─── SCENE 2 ────────────────────────────────────────────────────────────────
// Visual: Three labeled glass jars — October/November neat, December tilting + overflowing
const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const jar1Scale = spring({ frame, fps, config: { damping: 12, stiffness: 100 }, from: 0, to: 1 });
  const jar2Scale = spring({ frame: Math.max(0, frame - 15), fps, config: { damping: 12, stiffness: 100 }, from: 0, to: 1 });
  const jar3Scale = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 12, stiffness: 100 }, from: 0, to: 1 });
  const jar3Tilt = interpolate(frame, [65, 105], [0, -20], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const coinOpacity = interpolate(frame, [85, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bodyOpacity = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const jarScales = [jar1Scale, jar2Scale, jar3Scale];
  const jarData = [
    { label: 'OCTOBER', stroke: '#10B981', bg: '#D4F5E9', fillFrac: 0.72 },
    { label: 'NOVEMBER', stroke: '#3B82F6', bg: '#DBEAFE', fillFrac: 0.60 },
    { label: 'DECEMBER', stroke: ACCENT, bg: '#FEE2E2', fillFrac: 1.0 },
  ];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <div style={{ opacity: titleOpacity, textAlign: 'center', marginBottom: 48 }}>
          <p style={{ ...headline(44, BLACK), lineHeight: 1.2, margin: 0 }}>
            YOUR BRAIN SORTS
            <br />
            <span style={{ color: ACCENT }}>MONEY INTO BUCKETS</span>
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', gap: 20, alignItems: 'flex-end', justifyContent: 'center' }}>
          {jarData.map((jar, i) => {
            const sc = jarScales[i];
            const tilt = i === 2 ? jar3Tilt : 0;
            const fillH = jar.fillFrac * 120;

            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', transform: 'scale(' + sc + ') rotate(' + tilt + 'deg)' }}>
                <svg width={108} height={170} viewBox="0 0 108 170">
                  <rect x={14} y={32} width={80} height={120} rx={8} fill="white" stroke={jar.stroke} strokeWidth={3} />
                  <rect x={24} y={18} width={60} height={18} rx={4} fill="white" stroke={jar.stroke} strokeWidth={3} />
                  <rect x={19} y={10} width={70} height={12} rx={4} fill={jar.stroke} />
                  <rect x={17} y={32 + (120 - fillH)} width={74} height={fillH} rx={6} fill={jar.bg} />
                  <text x={54} y={163} textAnchor="middle" fontFamily="Arial" fontSize={9} fill={jar.stroke} fontWeight="bold">{jar.label}</text>
                  {i === 2 && (
                    <g opacity={coinOpacity}>
                      <circle cx={86} cy={8} r={7} fill={ACCENT} />
                      <circle cx={98} cy={24} r={5} fill={ACCENT} />
                      <circle cx={76} cy={16} r={5} fill={ACCENT} />
                      <circle cx={92} cy={38} r={4} fill="#F59E0B" />
                    </g>
                  )}
                </svg>
                <p style={{ fontFamily: 'Arial, sans-serif', fontSize: 14, color: jar.stroke, margin: '6px 0 0 0', fontWeight: 'bold', textAlign: 'center' }}>{jar.label}</p>
              </div>
            );
          })}
        </div>

        <div style={{ opacity: bodyOpacity, marginTop: 44, textAlign: 'center' }}>
          <p style={{ ...headline(32, BLACK), lineHeight: 1.3, margin: 0 }}>
            ONCE DECEMBER
            <br />
            <span style={{ color: ACCENT }}>OVERFLOWS</span>... YOUR BRAIN
            <br />STOPS PROTECTING IT
          </p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

// ─── SCENE 3 ────────────────────────────────────────────────────────────────
// Visual: December calendar grid — 2nd half highlighted red; bar chart spike; 71% counter
const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const calProgress = interpolate(frame, [15, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const chartProgress = interpolate(frame, [65, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pctValue = interpolate(frame, [115, 158], [0, 71], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bodyOpacity = interpolate(frame, [148, 178], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const totalDays = 31;
  const startOffset = 2;
  const cols = 7;

  const daySpend = Array.from({ length: Math.max(0, Math.floor(totalDays)) }, (_, i) => {
    const seed = ((i * 1664525 + 1013904223) & 0x7FFFFFFF);
    const noise = (seed / 0x7FFFFFFF) * 0.35;
    const trend = i >= 14 ? 0.38 + (i - 14) * 0.028 : 0.08 + noise * 0.4;
    return Math.min(noise * 0.5 + trend, 1);
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <div style={{ opacity: titleOpacity, textAlign: 'center', marginBottom: 28 }}>
          <p style={{ ...headline(44, WHITE), lineHeight: 1.2, margin: 0 }}>
            THE{' '}
            <span style={{ color: ACCENT }}>DECEMBER</span>
            <br />SPENDING SPIKE
          </p>
        </div>

        <svg width={352} height={176} viewBox="0 0 352 176">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, di) => (
            <text key={di} x={24 + di * 44} y={16} textAnchor="middle" fontFamily="Arial" fontSize={12} fill="#555">{d}</text>
          ))}
          {Array.from({ length: Math.max(0, Math.floor(totalDays)) }, (_, idx) => {
            const col = (idx + startOffset) % cols;
            const row = Math.floor((idx + startOffset) / cols);
            const cx = 24 + col * 44;
            const cy = 32 + row * 32;
            const isLate = idx >= 14;
            const appear = interpolate(calProgress, [idx / totalDays, Math.min((idx + 2) / totalDays, 1)], [0, 1], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });
            return (
              <g key={idx} opacity={appear}>
                <circle cx={cx} cy={cy} r={12} fill={isLate ? ACCENT : '#2A2A2A'} />
                <text x={cx} y={cy + 4} textAnchor="middle" fontFamily="Arial" fontSize={10} fill={isLate ? 'white' : '#888'}>{idx + 1}</text>
              </g>
            );
          })}
        </svg>

        <svg width={352} height={110} viewBox="0 0 352 110" style={{ marginTop: 12 }}>
          <line x1={18} y1={92} x2={334} y2={92} stroke="#333" strokeWidth={1} />
          <text x={24} y={105} fontFamily="Arial" fontSize={10} fill="#555">DEC 1</text>
          <text x={328} y={105} textAnchor="end" fontFamily="Arial" fontSize={10} fill="#555">DEC 31</text>
          {daySpend.map((val, i) => {
            const bh = val * 78 * chartProgress;
            return (
              <rect key={i} x={20 + i * 10} y={92 - bh} width={8} height={bh} rx={2} fill={i >= 14 ? ACCENT : '#3A3A3A'} opacity={0.9} />
            );
          })}
          <text x={334} y={28} textAnchor="end" fontFamily={FONT} fontSize={22} fill={ACCENT}>{Math.floor(pctValue)}%</text>
          <text x={334} y={48} textAnchor="end" fontFamily="Arial" fontSize={11} fill="#888">OVER BUDGET</text>
          <text x={334} y={64} textAnchor="end" fontFamily="Arial" fontSize={11} fill="#888">BY DEC 15TH</text>
        </svg>

        <div style={{ opacity: bodyOpacity, marginTop: 20, textAlign: 'center' }}>
          <p style={{ fontFamily: 'Arial, sans-serif', fontSize: 24, color: '#ccc', margin: 0 }}>
            THEN THEY SPEND{' '}
            <span style={{ color: ACCENT, fontFamily: FONT }}>$2,300 MORE</span>
          </p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

// ─── SCENE 4 ────────────────────────────────────────────────────────────────
// Visual: Phone filling with notifications; email envelopes flying in; 71% progress bar
const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const barProgress = interpolate(frame, [60, 115], [0, 0.71], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bodyOpacity = interpolate(frame, [125, 155], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const emailCount = 6;
  const emails = Array.from({ length: Math.max(0, Math.floor(emailCount)) }, (_, i) => {
    const sx = ((i * 1664525 + 1013904223) & 0x7FFFFFFF) / 0x7FFFFFFF;
    const startX = 50 + sx * 300;
    const delay = i * 16;
    const y = interpolate(frame, [delay, delay + 55], [-40, 220 + i * 30], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    const opacity = interpolate(frame, [delay, delay + 12, delay + 44, delay + 58], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    const wobble = interpolate(frame, [delay, delay + 28, delay + 55], [0, 7, -4], {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    });
    return { startX, y, opacity, wobble, color: i % 2 === 0 ? ACCENT : '#F59E0B' };
  });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <div style={{ opacity: titleOpacity, textAlign: 'center', marginBottom: 36 }}>
          <p style={{ ...headline(42, BLACK), lineHeight: 1.2, margin: 0 }}>
            RETAILERS KNOW
            <br />
            <span style={{ color: ACCENT }}>EXACTLY WHEN</span>
            <br />YOU'VE CRACKED
          </p>
        </div>

        <svg width={360} height={260} viewBox="0 0 360 260" overflow="hidden">
          <rect x={120} y={20} width={120} height={220} rx={16} fill="#E8E8E8" stroke="#CCC" strokeWidth={2} />
          <rect x={128} y={40} width={104} height={180} rx={4} fill="white" />
          <rect x={155} y={24} width={50} height={8} rx={4} fill="#CCC" />
          {[0, 1, 2].map((ni) => {
            const nOp = interpolate(frame, [25 + ni * 18, 48 + ni * 18], [0, 1], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });
            const bgColor = ni === 1 ? '#FEF3C7' : '#FEE2E2';
            return (
              <g key={ni} opacity={nOp}>
                <rect x={132} y={48 + ni * 56} width={96} height={42} rx={4} fill={bgColor} />
                <rect x={136} y={52 + ni * 56} width={12} height={12} rx={2} fill={ACCENT} />
                <rect x={152} y={54 + ni * 56} width={48} height={4} rx={2} fill="#AAA" />
                <rect x={152} y={62 + ni * 56} width={34} height={3} rx={2} fill="#CCC" />
                <rect x={136} y={72 + ni * 56} width={88} height={12} rx={3} fill={ACCENT} />
                <text x={180} y={82 + ni * 56} textAnchor="middle" fontFamily={FONT} fontSize={8} fill="white">SALE!</text>
              </g>
            );
          })}
          {emails.map((e, i) => (
            <g key={i} transform={'translate(' + e.startX + ',' + e.y + ') rotate(' + e.wobble + ')'} opacity={e.opacity}>
              <rect x={-16} y={-10} width={32} height={22} rx={3} fill={e.color} />
              <path d={'M-16,-10 L0,4 L16,-10'} fill="rgba(0,0,0,0.18)" />
            </g>
          ))}
        </svg>

        <div style={{ width: '100%', marginTop: 20 }}>
          <p style={{ fontFamily: 'Arial, sans-serif', fontSize: 18, color: BLACK, margin: '0 0 8px 0', textAlign: 'center', fontWeight: 'bold' }}>
            71% OF BUDGETS BREACHED BY DEC 15TH
          </p>
          <div style={{ background: '#DDD', borderRadius: 8, height: 22, width: '100%', overflow: 'hidden' }}>
            <div style={{ background: ACCENT, width: (barProgress * 100) + '%', height: '100%', borderRadius: 8 }} />
          </div>
        </div>

        <div style={{ opacity: bodyOpacity, marginTop: 24, textAlign: 'center' }}>
          <p style={{ fontFamily: 'Arial, sans-serif', fontSize: 20, color: '#666', margin: 0 }}>
            EMAIL CAMPAIGNS PEAK IN THE 2ND HALF OF DECEMBER
          </p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

// ─── SCENE 5 ────────────────────────────────────────────────────────────────
// Visual: $2,300 counting up; Dec vs Jan bar comparison chart
const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bigScale = spring({ frame, fps, config: { damping: 10, stiffness: 100 }, from: 0, to: 1 });
  const amount = interpolate(frame, [15, 85], [0, 2300], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const decBarH = interpolate(frame, [85, 140], [0, 160], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const janBarH = interpolate(frame, [115, 165], [0, 68], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bodyOpacity = interpolate(frame, [150, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <div style={{ transform: 'scale(' + bigScale + ')', textAlign: 'center', marginBottom: 16 }}>
          <p style={{ ...headline(94, ACCENT), lineHeight: 1, margin: 0 }}>
            {'$' + Math.floor(amount).toLocaleString()}
          </p>
          <p style={{ fontFamily: 'Arial, sans-serif', fontSize: 22, color: '#888', margin: '8px 0 0 0' }}>
            EXTRA SPENT AFTER BUDGET BREAKS
          </p>
        </div>

        <svg width={360} height={240} viewBox="0 0 360 240">
          <line x1={18} y1={202} x2={342} y2={202} stroke="#333" strokeWidth={1} />
          <rect x={55} y={202 - decBarH} width={80} height={decBarH} rx={6} fill={ACCENT} />
          {decBarH > 24 && (
            <text x={95} y={202 - decBarH - 10} textAnchor="middle" fontFamily={FONT} fontSize={16} fill={ACCENT}>$2,300</text>
          )}
          <text x={95} y={220} textAnchor="middle" fontFamily="Arial" fontSize={14} fill="#999">DECEMBER</text>
          <text x={95} y={236} textAnchor="middle" fontFamily="Arial" fontSize={11} fill="#666">AFTER BREACH</text>
          <rect x={225} y={202 - janBarH} width={80} height={janBarH} rx={6} fill="#10B981" />
          {janBarH > 24 && (
            <text x={265} y={202 - janBarH - 10} textAnchor="middle" fontFamily={FONT} fontSize={16} fill="#10B981">-34%</text>
          )}
          <text x={265} y={220} textAnchor="middle" fontFamily="Arial" fontSize={14} fill="#999">JANUARY</text>
          <text x={265} y={236} textAnchor="middle" fontFamily="Arial" fontSize={11} fill="#666">SPENDING DROPS</text>
        </svg>

        <div style={{ opacity: bodyOpacity, textAlign: 'center' }}>
          <p style={{ ...headline(30, WHITE), lineHeight: 1.3, margin: 0 }}>
            JANUARY PROVES YOUR BRAIN
            <br />
            <span style={{ color: '#10B981' }}>WAS ALWAYS IN CONTROL</span>
          </p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

// ─── SCENE 6 ────────────────────────────────────────────────────────────────
// Visual: Weekly grid with green checkmarks; person silhouette smiling; CTA box
const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const checkProgress = interpolate(frame, [30, 120], [0, 7], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const personScale = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 14, stiffness: 110 }, from: 0, to: 1 });
  const ctaOpacity = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const amounts = ['$0', '$14', '$0', '$28', '$11', '$42', '$3'];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <div style={{ opacity: titleOpacity, textAlign: 'center', marginBottom: 36 }}>
          <p style={{ ...headline(42, BLACK), lineHeight: 1.2, margin: 0 }}>
            THE FIX:
            <br />
            <span style={{ color: '#10B981' }}>WEEKLY BUCKETS,</span>
            <br />NOT YEARLY ONES
          </p>
        </div>

        {/* Weekly calendar with animated checkmarks */}
        <svg width={378} height={152} viewBox="0 0 378 152">
          {days.map((day, i) => {
            const x = 16 + i * 50;
            const hasCheck = i < checkProgress;
            const checkOp = Math.min(Math.max(checkProgress - i, 0), 1);
            return (
              <g key={i}>
                <text x={x + 18} y={16} textAnchor="middle" fontFamily="Arial" fontSize={14} fill="#666">{day}</text>
                <rect x={x} y={24} width={36} height={68} rx={6} fill={hasCheck ? '#D1FAE5' : '#E5E7EB'} />
                <text x={x + 18} y={62} textAnchor="middle" fontFamily="Arial" fontSize={11} fill={hasCheck ? '#065F46' : '#999'}>{amounts[i]}</text>
                <g opacity={checkOp}>
                  <circle cx={x + 18} cy={80} r={9} fill="#10B981" />
                  <path d={'M' + (x + 12) + ',80 L' + (x + 17) + ',85 L' + (x + 25) + ',74'} stroke="white" strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </g>
              </g>
            );
          })}
          <text x={189} y={116} textAnchor="middle" fontFamily={FONT} fontSize={15} fill="#10B981">WEEK TOTAL: $98</text>
          <text x={189} y={136} textAnchor="middle" fontFamily="Arial" fontSize={13} fill="#999">WEEKLY RESET — NOT YEARLY</text>
        </svg>

        {/* Person silhouette with green glow */}
        <svg width={110} height={140} viewBox="0 0 110 140" style={{ transform: 'scale(' + personScale + ')', marginTop: 16 }}>
          <circle cx={55} cy={50} r={48} fill="rgba(16,185,129,0.12)" />
          <circle cx={55} cy={36} r={22} fill="#10B981" />
          <path d="M22,110 Q22,72 55,72 Q88,72 88,110 Z" fill="#10B981" />
          <path d="M44,42 Q55,52 66,42" stroke="white" strokeWidth={2.8} fill="none" strokeLinecap="round" />
        </svg>

        {/* CTA */}
        <div style={{ opacity: ctaOpacity, marginTop: 20, textAlign: 'center' }}>
          <div style={{ background: BLACK, borderRadius: 20, padding: '18px 36px' }}>
            <p style={{ ...headline(28, WHITE), lineHeight: 1.3, margin: 0 }}>
              TRACK BY WEEK.
              <br />
              <span style={{ color: '#10B981' }}>NEVER GIVE UP</span> AGAIN.
            </p>
          </div>
        </div>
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
