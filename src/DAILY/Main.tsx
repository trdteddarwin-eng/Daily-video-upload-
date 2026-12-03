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

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const buildingSlide = interpolate(frame, [0, 30], [400, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const titleScale = spring({ frame: frame - 50, fps, config: { damping: 12, stiffness: 160, mass: 1 } });
  const subScale = spring({ frame: frame - 70, fps, config: { damping: 14, stiffness: 150, mass: 1 } });

  const bills = [
    { x: 80, delay: 10, rot: -18 },
    { x: 320, delay: 25, rot: 12 },
    { x: 580, delay: 18, rot: -6 },
    { x: 820, delay: 38, rot: 22 },
    { x: 180, delay: 55, rot: -14 },
    { x: 700, delay: 65, rot: 8 },
    { x: 450, delay: 80, rot: -20 },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ transform: `translateY(${buildingSlide}px)` }}>
          <svg width={700} height={460} viewBox="0 0 700 460">
            <rect x={30} y={420} width={640} height={20} fill="#2A2A2A" rx={4} />
            <rect x={10} y={408} width={680} height={18} fill="#222" rx={4} />
            <rect x={60} y={180} width={580} height={240} fill="#1A2A1A" rx={4} />
            {[110, 220, 330, 440, 550].map((cx, i) => (
              <rect key={i} x={cx} y={148} width={34} height={270} fill="#1E3A1E" rx={3} />
            ))}
            <rect x={40} y={170} width={620} height={28} fill={ACCENT} />
            <polygon points="20,172 350,70 680,172" fill="#0D5E3F" />
            <polyline points="20,172 350,70 680,172" stroke={ACCENT} strokeWidth={6} fill="none" />
            <rect x={170} y={240} width={360} height={72} fill="#0A1A0A" rx={6} />
            <text x={350} y={295} textAnchor="middle" fill={ACCENT} fontSize={46} fontWeight="900" fontFamily="Arial Black, sans-serif">BANK</text>
            <rect x={295} y={345} width={110} height={120} fill="#0D1A0D" rx={4} />
            <ellipse cx={350} cy={345} rx={55} ry={16} fill="#0D1A0D" />
            <circle cx={378} cy={408} r={7} fill={ACCENT} />
          </svg>
        </div>
        <div style={{ transform: `scale(${titleScale})`, transformOrigin: 'center center', marginTop: 40 }}>
          <p style={headline(84, WHITE)}>97% MISS THIS</p>
        </div>
        <div style={{ transform: `scale(${subScale})`, transformOrigin: 'center center', marginTop: 18 }}>
          <p style={{ ...headline(38, ACCENT) }}>FREE MONEY FROM BANKS</p>
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ pointerEvents: 'none' as const }}>
        {bills.map((b, i) => {
          const y = interpolate(frame - b.delay, [0, 100], [-120, 2100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          const opacity = interpolate(frame - b.delay, [0, 6, 90, 100], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
          return (
            <div key={i} style={{ position: 'absolute', left: b.x, top: y, opacity, transform: `rotate(${b.rot}deg)` }}>
              <svg width={110} height={56}>
                <rect width={110} height={56} rx={8} fill={ACCENT} opacity={0.9} />
                <rect x={4} y={4} width={102} height={48} rx={5} fill="none" stroke="#065F46" strokeWidth={2} />
                <text x={55} y={38} textAnchor="middle" fill={BG_DARK} fontSize={30} fontWeight="900" fontFamily="Arial Black, sans-serif">$</text>
              </svg>
            </div>
          );
        })}
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSlide = interpolate(frame, [0, 30], [-600, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const badgeScale = spring({ frame: frame - 45, fps, config: { damping: 10, stiffness: 200, mass: 1 } });
  const text1Scale = spring({ frame: frame - 70, fps, config: { damping: 12, stiffness: 160, mass: 1 } });
  const text2Scale = spring({ frame: frame - 90, fps, config: { damping: 12, stiffness: 150, mass: 1 } });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <div style={{ transform: `translateX(${cardSlide}px)` }}>
          <svg width={720} height={430} viewBox="0 0 720 430">
            <rect x={18} y={22} width={684} height={386} rx={38} fill="#C8C8C8" />
            <rect x={8} y={8} width={684} height={386} rx={38} fill={ACCENT} />
            <rect x={8} y={100} width={684} height={72} fill="#059669" />
            <rect x={56} y={160} width={80} height={62} rx={8} fill="#D4AF37" />
            <line x1={96} y1={160} x2={96} y2={222} stroke="#B8960C" strokeWidth={2} />
            <line x1={56} y1={191} x2={136} y2={191} stroke="#B8960C" strokeWidth={2} />
            {[0, 1, 2, 3].flatMap(g =>
              [0, 1, 2, 3].map(d => (
                <circle key={`${g}-${d}`} cx={180 + g * 140 + d * 18} cy={278} r={7} fill="rgba(0,0,0,0.5)" />
              ))
            )}
            <text x={56} y={358} fill="rgba(0,0,0,0.6)" fontSize={24} fontFamily="Arial, sans-serif" letterSpacing={4}>YOUR NAME</text>
            <text x={650} y={72} textAnchor="end" fill={BG_DARK} fontSize={34} fontWeight="900" fontFamily="Arial Black, sans-serif">NEW BANK</text>
          </svg>
        </div>
        <div style={{ marginTop: -48, transform: `scale(${badgeScale})`, transformOrigin: 'center center' }}>
          <svg width={340} height={340}>
            <circle cx={170} cy={170} r={162} fill={BG_DARK} />
            <circle cx={170} cy={170} r={154} fill="none" stroke={ACCENT} strokeWidth={6} />
            <text x={170} y={132} textAnchor="middle" fill={WHITE} fontSize={28} fontWeight="900" fontFamily="Arial Black, sans-serif">BONUS</text>
            <text x={170} y={225} textAnchor="middle" fill={ACCENT} fontSize={84} fontWeight="900" fontFamily="Arial Black, sans-serif">$400</text>
            <text x={170} y={272} textAnchor="middle" fill={WHITE} fontSize={22} fontFamily="Arial Black, sans-serif">JUST FOR SIGNING UP</text>
          </svg>
        </div>
        <div style={{ transform: `scale(${text1Scale})`, transformOrigin: 'center center', marginTop: 28 }}>
          <p style={headline(46, BLACK)}>NUMBER ONE</p>
        </div>
        <div style={{ transform: `scale(${text2Scale})`, transformOrigin: 'center center', marginTop: 12 }}>
          <p style={{ ...headline(32, ACCENT) }}>FIND THE OFFER</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSlide = interpolate(frame, [0, 30], [-500, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const arrowProgress = interpolate(frame, [40, 90], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  const bankScale = spring({ frame: frame - 95, fps, config: { damping: 12, stiffness: 160, mass: 1 } });
  const text1Scale = spring({ frame: frame - 110, fps, config: { damping: 12, stiffness: 150, mass: 1 } });
  const text2Scale = spring({ frame: frame - 130, fps, config: { damping: 12, stiffness: 140, mass: 1 } });
  const text3Scale = spring({ frame: frame - 150, fps, config: { damping: 12, stiffness: 130, mass: 1 } });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          <div style={{ transform: `translateX(${phoneSlide}px)` }}>
            <svg width={200} height={360} viewBox="0 0 200 360">
              <rect x={10} y={8} width={180} height={344} rx={28} fill="#222" />
              <rect x={18} y={18} width={164} height={324} rx={22} fill="#0A1F14" />
              <rect x={30} y={40} width={140} height={48} rx={8} fill="#059669" />
              <text x={100} y={72} textAnchor="middle" fill={WHITE} fontSize={22} fontWeight="900" fontFamily="Arial Black, sans-serif">VENMO</text>
              <text x={100} y={162} textAnchor="middle" fill={ACCENT} fontSize={50} fontWeight="900" fontFamily="Arial Black, sans-serif">$500</text>
              <text x={100} y={204} textAnchor="middle" fill={WHITE} fontSize={18} fontFamily="Arial, sans-serif">TO: NEW BANK</text>
              <rect x={30} y={244} width={140} height={48} rx={24} fill={ACCENT} />
              <text x={100} y={276} textAnchor="middle" fill={BG_DARK} fontSize={22} fontWeight="900" fontFamily="Arial Black, sans-serif">SEND</text>
              <rect x={70} y={326} width={60} height={6} rx={3} fill="#444" />
            </svg>
          </div>
          <svg width={280} height={80} viewBox="0 0 280 80" style={{ overflow: 'visible' as const }}>
            <line x1={0} y1={40} x2={260 * arrowProgress} y2={40} stroke={ACCENT} strokeWidth={6} strokeLinecap="round" />
            {arrowProgress > 0.9 ? <polygon points="260,40 238,22 238,58" fill={ACCENT} /> : null}
          </svg>
          <div style={{ transform: `scale(${bankScale})`, transformOrigin: 'center center' }}>
            <svg width={160} height={160} viewBox="0 0 160 160">
              <rect x={20} y={80} width={120} height={72} rx={4} fill="#1A2A1A" />
              {[42, 80, 118].map((cx, i) => (
                <rect key={i} x={cx - 8} y={68} width={16} height={84} rx={2} fill="#1E3A1E" />
              ))}
              <rect x={16} y={72} width={128} height={14} rx={3} fill={ACCENT} />
              <polygon points="8,74 80,30 152,74" fill="#0D5E3F" />
              <polyline points="8,74 80,30 152,74" stroke={ACCENT} strokeWidth={4} fill="none" />
            </svg>
          </div>
        </div>
        <div style={{ transform: `scale(${text1Scale})`, transformOrigin: 'center center', marginTop: 60 }}>
          <p style={headline(46, WHITE)}>NUMBER TWO</p>
        </div>
        <div style={{ transform: `scale(${text2Scale})`, transformOrigin: 'center center', marginTop: 12 }}>
          <p style={{ ...headline(34, ACCENT) }}>TRIGGER THE BONUS</p>
        </div>
        <div style={{ transform: `scale(${text3Scale})`, transformOrigin: 'center center', marginTop: 20 }}>
          <p style={{ ...headline(26, WHITE), opacity: 0.7 }}>VENMO COUNTS AS DIRECT DEPOSIT</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barData = [
    { label: 'CITI', amount: 700 },
    { label: 'CHASE', amount: 600 },
    { label: 'US BANK', amount: 500 },
    { label: 'WELLS', amount: 400 },
    { label: 'DISCOVER', amount: 300 },
    { label: 'BOA', amount: 200 },
  ];
  const totalTarget = 2700;
  const totalCount = interpolate(frame, [80, 180], [0, totalTarget], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const headerScale = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 160, mass: 1 } });
  const maxBarH = 360;
  const maxAmount = 700;

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '110px 60px 60px' }}>
        <div style={{ transform: `scale(${headerScale})`, transformOrigin: 'center center' }}>
          <p style={headline(54, BLACK)}>NUMBER THREE</p>
          <p style={{ ...headline(36, ACCENT), marginTop: 8 }}>STACK THE BONUSES</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'flex-end', gap: 18, marginTop: 60, height: maxBarH + 80 }}>
          {barData.map((bar, i) => {
            const grow = spring({ frame: frame - 20 - i * 12, fps, config: { damping: 14, stiffness: 120, mass: 1 } });
            const barH = Math.max(0, (bar.amount / maxAmount) * maxBarH * grow);
            const col = i % 2 === 0 ? '#059669' : ACCENT;
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 118 }}>
                <p style={{ fontFamily: FONT, fontSize: 26, color: BG_DARK, margin: '0 0 8px 0' }}>${bar.amount}</p>
                <div style={{ width: 118, height: barH, background: col, borderRadius: '8px 8px 0 0' }} />
                <p style={{ fontFamily: FONT, fontSize: 20, color: BLACK, margin: '8px 0 0 0', textAlign: 'center' as const, letterSpacing: '0.08em' }}>
                  {bar.label}
                </p>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 44, background: BG_DARK, borderRadius: 24, padding: '28px 56px', border: `4px solid ${ACCENT}` }}>
          <p style={{ ...headline(30, WHITE), marginBottom: 8 }}>TOTAL PER YEAR</p>
          <p style={headline(96, ACCENT)}>${Math.round(totalCount).toLocaleString()}</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 160, mass: 1 } });
  const days = Math.floor(interpolate(frame, [20, 110], [0, 90], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }));
  const lockScale = spring({ frame: frame - 120, fps, config: { damping: 10, stiffness: 180, mass: 1 } });
  const keyScale = spring({ frame: frame - 145, fps, config: { damping: 10, stiffness: 180, mass: 1 } });
  const ctaScale = spring({ frame: frame - 170, fps, config: { damping: 12, stiffness: 150, mass: 1 } });

  const cols = 10;
  const totalCells = 90;

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '90px 72px 60px' }}>
        <div style={{ transform: `scale(${titleScale})`, transformOrigin: 'center center' }}>
          <p style={headline(56, WHITE)}>THE ONLY CATCH</p>
          <p style={{ ...headline(38, ACCENT), marginTop: 12 }}>90-DAY MINIMUM BALANCE</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 8, marginTop: 56, width: 936 }}>
          {Array(Math.max(0, Math.floor(totalCells))).fill(null).map((_, i) => (
            <div key={i} style={{
              width: 76, height: 76, borderRadius: 12,
              background: i < days ? ACCENT : '#1E1E1E',
              border: `2px solid ${i < days ? '#059669' : '#333'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {i < days && (
                <svg width={36} height={36} viewBox="0 0 36 36">
                  <polyline points="6,18 14,27 30,10" fill="none" stroke={BG_DARK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 60, marginTop: 56 }}>
          <div style={{ transform: `scale(${lockScale})`, transformOrigin: 'center center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <svg width={110} height={130} viewBox="0 0 110 130">
              <path d="M22,60 L22,36 Q22,8 55,8 Q88,8 88,36 L88,60" fill="none" stroke={WHITE} strokeWidth={12} strokeLinecap="round" />
              <rect x={4} y={58} width={102} height={68} rx={12} fill="#444" />
              <circle cx={55} cy={88} r={13} fill={BG_DARK} />
              <rect x={48} y={92} width={14} height={24} rx={4} fill={BG_DARK} />
            </svg>
            <p style={{ ...headline(26, WHITE), marginTop: 8 }}>$1,500 MIN</p>
          </div>
          <div style={{ transform: `scale(${keyScale})`, transformOrigin: 'center center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <svg width={110} height={130} viewBox="0 0 110 130">
              <circle cx={40} cy={52} r={34} fill="none" stroke={ACCENT} strokeWidth={12} />
              <circle cx={40} cy={52} r={16} fill={ACCENT} />
              <rect x={70} y={46} width={44} height={12} rx={6} fill={ACCENT} />
              <rect x={100} y={58} width={12} height={22} rx={4} fill={ACCENT} />
              <rect x={84} y={58} width={12} height={16} rx={4} fill={ACCENT} />
            </svg>
            <p style={{ ...headline(26, ACCENT), marginTop: 8 }}>$400 BONUS</p>
          </div>
        </div>
        <div style={{ transform: `scale(${ctaScale})`, transformOrigin: 'center center', marginTop: 32 }}>
          <p style={{ ...headline(30, WHITE), opacity: 0.75 }}>PARK IT, COLLECT IT, ROTATE</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame: frame - 10, fps, config: { damping: 12, stiffness: 160, mass: 1 } });

  const steps = [
    'GOOGLE "BEST BANK BONUSES"',
    'OPEN ONE ACCOUNT TONIGHT',
    'SEND $500 VIA VENMO/PAYPAL',
    'WAIT 60-90 DAYS',
    'COLLECT $300-$500 CASH',
  ];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '100px 72px 80px' }}>
        <div style={{ transform: `scale(${titleScale})`, transformOrigin: 'center center' }}>
          <p style={headline(60, BLACK)}>START TONIGHT</p>
          <p style={{ ...headline(36, ACCENT), marginTop: 12 }}>$300-$500 PER ACCOUNT</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 56, width: '100%' }}>
          {steps.map((step, i) => {
            const itemScale = spring({ frame: frame - 50 - i * 18, fps, config: { damping: 12, stiffness: 160, mass: 1 } });
            return (
              <div key={i} style={{
                display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 24,
                transform: `scale(${itemScale})`,
                transformOrigin: 'left center',
                background: '#E8E8E8',
                borderRadius: 20,
                padding: '20px 28px',
                border: `3px solid ${ACCENT}`,
              }}>
                <svg width={52} height={52} viewBox="0 0 52 52">
                  <circle cx={26} cy={26} r={24} fill={ACCENT} />
                  <polyline points="13,26 21,35 39,17" fill="none" stroke={BG_DARK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p style={{ fontFamily: FONT, fontSize: 26, color: BLACK, margin: 0, letterSpacing: '0.08em' }}>{step}</p>
              </div>
            );
          })}
        </div>
        <div style={{ marginTop: 40, background: BG_DARK, borderRadius: 24, padding: '28px 48px', width: '100%', textAlign: 'center' as const }}>
          <p style={headline(30, WHITE)}>FOLLOW FOR MORE FREE MONEY MOVES</p>
          <p style={{ ...headline(24, ACCENT), marginTop: 10 }}>97% NEVER DO THIS</p>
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
