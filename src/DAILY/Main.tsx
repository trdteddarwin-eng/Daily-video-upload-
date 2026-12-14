import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';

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

const InsuranceCard: React.FC<{ scale: number }> = ({ scale }) => (
  <svg width={320 * scale} height={190 * scale} viewBox="0 0 320 190">
    <rect x="0" y="0" width="312" height="182" rx="16" fill="#1A1A2E" />
    <rect x="0" y="55" width="312" height="8" fill={ACCENT} opacity="0.3" />
    <rect x="130" y="80" width="52" height="16" rx="3" fill={ACCENT} />
    <rect x="148" y="62" width="16" height="52" rx="3" fill={ACCENT} />
    <text x="20" y="40" fill={WHITE} fontFamily="Arial" fontSize="12" opacity="0.7">HEALTH INSURANCE</text>
    <text x="20" y="155" fill={WHITE} fontFamily="Arial" fontSize="11" opacity="0.5">•••• •••• •••• 2026</text>
    <text x="230" y="155" fill={ACCENT} fontFamily="Arial Black" fontSize="11">ACTIVE</text>
    <rect x="0" y="0" width="312" height="182" rx="16" fill="none" stroke={ACCENT} strokeWidth="2.5" />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardScale = spring({ frame, fps, config: { damping: 14, stiffness: 120, mass: 1 } });
  const cardY = interpolate(cardScale, [0, 1], [80, 0]);
  const textOpacity = interpolate(frame, [15, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const calOpacity = interpolate(frame, [45, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const calY = interpolate(frame, [45, 70], [60, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic),
  });
  const warningPulse = interpolate(
    frame, [100, 130, 160, 190], [1, 1.06, 1, 1.06],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: '0 60px' }}>
        <div style={{ ...headline(26, ACCENT), opacity: textOpacity, letterSpacing: '0.3em' }}>
          YOUR INSURER WON'T TELL YOU THIS
        </div>
        <div style={{ transform: `translateY(${cardY}px) scale(${cardScale})` }}>
          <InsuranceCard scale={1} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: calOpacity, transform: `translateY(${calY}px)` }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <rect x="4" y="12" width="72" height="62" rx="8" fill="none" stroke={ACCENT} strokeWidth="3" />
            <rect x="4" y="12" width="72" height="22" rx="8" fill={ACCENT} />
            <rect x="4" y="22" width="72" height="12" fill={ACCENT} />
            <text x="40" y="31" textAnchor="middle" fill={WHITE} fontFamily="Arial Black" fontSize="10">RESET</text>
            <text x="40" y="62" textAnchor="middle" fill={ACCENT} fontFamily="Arial Black" fontSize="20">JAN 1</text>
            <line x1="22" y1="4" x2="22" y2="24" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
            <line x1="58" y1="4" x2="58" y2="24" stroke={WHITE} strokeWidth="4" strokeLinecap="round" />
          </svg>
          <div style={{ ...headline(22, WHITE) }}>DEDUCTIBLE RESETS</div>
          <div style={{ transform: `scale(${warningPulse})` }}>
            <div style={{ ...headline(44, ACCENT) }}>JANUARY 1ST</div>
          </div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const PiggyBank: React.FC = () => (
  <svg width="130" height="110" viewBox="0 0 130 110">
    <ellipse cx="60" cy="68" rx="42" ry="32" fill="#F9A8D4" stroke={ACCENT} strokeWidth="2" />
    <ellipse cx="100" cy="72" rx="13" ry="11" fill="#F9A8D4" stroke={ACCENT} strokeWidth="1.5" />
    <circle cx="96" cy="72" r="2.5" fill={ACCENT} />
    <circle cx="104" cy="72" r="2.5" fill={ACCENT} />
    <circle cx="84" cy="56" r="4" fill={WHITE} />
    <circle cx="85" cy="56" r="2" fill={BLACK} />
    <ellipse cx="40" cy="40" rx="11" ry="13" fill="#F9A8D4" stroke={ACCENT} strokeWidth="1.5" />
    <rect x="50" y="34" width="20" height="4" rx="2" fill={ACCENT} />
    <rect x="32" y="94" width="11" height="15" rx="4" fill="#F9A8D4" stroke={ACCENT} strokeWidth="1.5" />
    <rect x="49" y="96" width="11" height="13" rx="4" fill="#F9A8D4" stroke={ACCENT} strokeWidth="1.5" />
    <rect x="68" y="96" width="11" height="13" rx="4" fill="#F9A8D4" stroke={ACCENT} strokeWidth="1.5" />
    <rect x="85" y="94" width="11" height="15" rx="4" fill="#F9A8D4" stroke={ACCENT} strokeWidth="1.5" />
    <path d="M18 65 Q7 59 10 50 Q13 42 22 48" fill="none" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bigNumScale = spring({ frame, fps, config: { damping: 12, stiffness: 100, mass: 1 } });
  const piggyScale = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 120, mass: 1 } });
  const countdownOpacity = interpolate(frame, [40, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const countdownScale = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 10, stiffness: 90, mass: 1 } });
  const circleProgress = interpolate(frame, [60, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const circumference = 2 * Math.PI * 60;
  const dashOffset = circumference * (1 - circleProgress);

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, padding: '0 60px' }}>
        <div style={{ transform: `scale(${bigNumScale})`, textAlign: 'center' as const }}>
          <div style={{ ...headline(110, ACCENT) }}>72%</div>
          <div style={{ ...headline(20, BLACK), letterSpacing: '0.1em' }}>HIT DEDUCTIBLE BEFORE DEC</div>
        </div>
        <div style={{ transform: `scale(${piggyScale})` }}>
          <PiggyBank />
        </div>
        <div style={{ opacity: countdownOpacity, transform: `scale(${countdownScale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <div style={{ position: 'relative' as const, width: 140, height: 140 }}>
            <svg width="140" height="140" viewBox="0 0 140 140" style={{ position: 'absolute' as const, top: 0, left: 0 }}>
              <circle cx="70" cy="70" r="60" fill="none" stroke="#E5E7EB" strokeWidth="8" />
              <circle cx="70" cy="70" r="60" fill="none" stroke={ACCENT} strokeWidth="8" strokeDasharray={circumference} strokeDashoffset={dashOffset} strokeLinecap="round" transform="rotate(-90 70 70)" />
            </svg>
            <div style={{ position: 'absolute' as const, top: 0, left: 0, width: 140, height: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ ...headline(42, ACCENT) }}>18</div>
              <div style={{ ...headline(14, BLACK) }}>DAYS LEFT</div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({ frame, fps, config: { damping: 14, stiffness: 100, mass: 1 } });
  const item1Opacity = interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const item2Opacity = interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const item3Opacity = interpolate(frame, [100, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const check1 = spring({ frame: Math.max(0, frame - 40), fps, config: { damping: 12, stiffness: 180, mass: 0.5 } });
  const check2 = spring({ frame: Math.max(0, frame - 80), fps, config: { damping: 12, stiffness: 180, mass: 0.5 } });
  const check3 = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 12, stiffness: 180, mass: 0.5 } });

  const items = [
    { label: 'DENTAL CLEANING', num: '1', opacity: item1Opacity, check: check1 },
    { label: '90-DAY PRESCRIPTIONS', num: '2', opacity: item2Opacity, check: check2 },
    { label: 'SPECIALIST VISIT', num: '3', opacity: item3Opacity, check: check3 },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 36, padding: '0 60px' }}>
        <div style={{ transform: `scale(${titleScale})` }}>
          <div style={{ ...headline(30, ACCENT), letterSpacing: '0.2em' }}>USE BEFORE IT'S GONE</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, width: '100%' }}>
          {items.map((item) => (
            <div key={item.num} style={{ opacity: item.opacity, display: 'flex', alignItems: 'center', gap: 20 }}>
              <div style={{ width: 50, height: 50, borderRadius: 25, background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontFamily: FONT, fontSize: 22, color: WHITE, fontWeight: 900 }}>#{item.num}</span>
              </div>
              <div style={{ flex: 1, fontFamily: FONT, fontSize: 24, color: WHITE, letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>{item.label}</div>
              <div style={{ transform: `scale(${item.check})`, width: 42, height: 42, borderRadius: 21, background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="24" height="24" viewBox="0 0 24 24">
                  <polyline points="4,12 9,17 20,6" fill="none" stroke={WHITE} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const countedValue = Math.floor(interpolate(frame, [0, 100], [0, 2800], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const coin1Scale = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 10, stiffness: 80, mass: 1 } });
  const coin2Scale = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 10, stiffness: 80, mass: 1 } });
  const coin3Scale = spring({ frame: Math.max(0, frame - 80), fps, config: { damping: 10, stiffness: 80, mass: 1 } });

  const coin1Y = interpolate(frame, [30, 120], [0, -180], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const coin2Y = interpolate(frame, [55, 140], [0, -150], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const coin3Y = interpolate(frame, [80, 160], [0, -120], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const coin1X = interpolate(frame, [30, 120], [0, -65], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const coin2X = interpolate(frame, [55, 140], [0, 15], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const coin3X = interpolate(frame, [80, 160], [0, 70], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const coin1Opacity = interpolate(frame, [30, 55, 110, 120], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const coin2Opacity = interpolate(frame, [55, 75, 130, 140], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const coin3Opacity = interpolate(frame, [80, 100, 150, 160], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20, padding: '0 60px' }}>
        <div style={{ ...headline(24, BLACK), opacity: titleOpacity }}>AVERAGE LEFT ON TABLE EACH DECEMBER</div>
        <div style={{ position: 'relative' as const, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: 180 }}>
          <div style={{ ...headline(118, ACCENT) }}>${countedValue.toLocaleString()}</div>
          <div style={{ position: 'absolute' as const, top: '50%', left: '50%', transform: `translate(${-30 + coin1X}px, ${-20 + coin1Y}px) scale(${coin1Scale})`, opacity: coin1Opacity }}>
            <svg width="44" height="44" viewBox="0 0 44 44">
              <circle cx="22" cy="22" r="20" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
              <text x="22" y="28" textAnchor="middle" fill={WHITE} fontFamily="Arial Black" fontSize="16">$</text>
            </svg>
          </div>
          <div style={{ position: 'absolute' as const, top: '50%', left: '50%', transform: `translate(${10 + coin2X}px, ${-10 + coin2Y}px) scale(${coin2Scale})`, opacity: coin2Opacity }}>
            <svg width="36" height="36" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="16" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
              <text x="18" y="23" textAnchor="middle" fill={WHITE} fontFamily="Arial Black" fontSize="13">$</text>
            </svg>
          </div>
          <div style={{ position: 'absolute' as const, top: '50%', left: '50%', transform: `translate(${50 + coin3X}px, ${-5 + coin3Y}px) scale(${coin3Scale})`, opacity: coin3Opacity }}>
            <svg width="52" height="52" viewBox="0 0 52 52">
              <circle cx="26" cy="26" r="24" fill="#F59E0B" stroke="#D97706" strokeWidth="2" />
              <text x="26" y="33" textAnchor="middle" fill={WHITE} fontFamily="Arial Black" fontSize="20">$</text>
            </svg>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: subtitleOpacity }}>
          <div style={{ ...headline(24, BLACK) }}>IN COVERED CARE</div>
          <div style={{ ...headline(16, ACCENT) }}>YOU ALREADY PAID FOR WITH PREMIUMS</div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneScale = spring({ frame, fps, config: { damping: 14, stiffness: 110, mass: 1 } });
  const doctorOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const doctorX = interpolate(frame, [30, 55], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const notifScale = spring({ frame: Math.max(0, frame - 80), fps, config: { damping: 10, stiffness: 200, mass: 0.4 } });
  const notifOpacity = interpolate(frame, [80, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 60px' }}>
        <div style={{ ...headline(28, ACCENT), letterSpacing: '0.2em' }}>CALL TODAY, NOT NEXT WEEK</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 36, justifyContent: 'center' }}>
          <div style={{ transform: `scale(${phoneScale})` }}>
            <svg width="88" height="150" viewBox="0 0 88 150">
              <rect x="4" y="4" width="80" height="142" rx="14" fill="#1E293B" stroke={ACCENT} strokeWidth="2.5" />
              <rect x="10" y="14" width="68" height="110" rx="6" fill="#0F172A" />
              <rect x="10" y="14" width="68" height="14" rx="6" fill={ACCENT} opacity="0.9" />
              <text x="44" y="23.5" textAnchor="middle" fill={WHITE} fontFamily="Arial" fontSize="8">DECEMBER</text>
              {[0,1,2,3,4,5,6].map((i) => (
                <rect key={i} x={12 + i * 10} y="32" width="8" height="8" rx="1" fill={i === 4 ? ACCENT : '#374151'} />
              ))}
              {[0,1,2,3,4,5,6].map((i) => (
                <rect key={i} x={12 + i * 10} y="43" width="8" height="8" rx="1" fill={i === 1 ? ACCENT : '#374151'} />
              ))}
              {[0,1,2,3,4,5,6].map((i) => (
                <rect key={i} x={12 + i * 10} y="54" width="8" height="8" rx="1" fill="#374151" />
              ))}
              <circle cx="44" cy="100" r="17" fill="#10B981" />
              <path d="M34 100 Q38 112 44 110 Q50 108 54 100 L50 94 Q48 90 44 93 Q40 93 38 97 Z" fill={WHITE} />
              <circle cx="44" cy="135" r="6" fill="#374151" />
            </svg>
          </div>
          <svg width="36" height="36" viewBox="0 0 36 36" style={{ opacity: doctorOpacity }}>
            <path d="M4 18 L26 18 M18 8 L30 18 L18 28" fill="none" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ opacity: doctorOpacity, transform: `translateX(${doctorX}px)` }}>
            <svg width="88" height="150" viewBox="0 0 88 150">
              <rect x="18" y="55" width="52" height="70" rx="8" fill="white" />
              <circle cx="44" cy="38" r="22" fill="#FBBF24" />
              <ellipse cx="44" cy="18" rx="20" ry="8" fill="#92400E" />
              <circle cx="36" cy="37" r="3" fill={BLACK} />
              <circle cx="52" cy="37" r="3" fill={BLACK} />
              <path d="M36 46 Q44 52 52 46" fill="none" stroke={BLACK} strokeWidth="2" strokeLinecap="round" />
              <path d="M28 72 Q26 84 30 89 Q34 94 38 90" fill="none" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="38" cy="92" r="5" fill="#374151" />
              <rect x="52" y="66" width="20" height="28" rx="3" fill="#E5E7EB" />
              <rect x="56" y="62" width="12" height="6" rx="2" fill="#9CA3AF" />
              <line x1="55" y1="76" x2="69" y2="76" stroke="#9CA3AF" strokeWidth="1.5" />
              <line x1="55" y1="82" x2="69" y2="82" stroke="#9CA3AF" strokeWidth="1.5" />
              <line x1="55" y1="88" x2="66" y2="88" stroke="#9CA3AF" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
        <div style={{ transform: `scale(${notifScale})`, opacity: notifOpacity, background: '#10B981', borderRadius: 16, padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 12 }}>
          <svg width="26" height="26" viewBox="0 0 26 26">
            <polyline points="3,13 10,20 23,6" fill="none" stroke={WHITE} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div style={{ ...headline(20, WHITE), letterSpacing: '0.1em' }}>APPOINTMENT AVAILABLE</div>
        </div>
        <div style={{ ...headline(16, WHITE), opacity: 0.7 }}>DECEMBER HAS LAST-MINUTE OPENINGS</div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneScale = spring({ frame, fps, config: { damping: 14, stiffness: 110, mass: 1 } });
  const textOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const checkScale = spring({ frame: Math.max(0, frame - 55), fps, config: { damping: 8, stiffness: 220, mass: 0.4 } });
  const ctaScale = spring({ frame: Math.max(0, frame - 90), fps, config: { damping: 12, stiffness: 150, mass: 0.6 } });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, padding: '0 60px' }}>
        <div style={{ transform: `scale(${phoneScale})` }}>
          <svg width="200" height="320" viewBox="0 0 200 320">
            <rect x="5" y="5" width="190" height="310" rx="20" fill="#1E293B" stroke="#E5E7EB" strokeWidth="2" />
            <rect x="12" y="18" width="176" height="280" rx="12" fill="white" />
            <rect x="12" y="18" width="176" height="40" rx="12" fill="#0EA5E9" />
            <rect x="12" y="40" width="176" height="18" fill="#0EA5E9" />
            <text x="100" y="43" textAnchor="middle" fill={WHITE} fontFamily="Arial Black" fontSize="12">MY HEALTH PLAN</text>
            <text x="24" y="80" fill="#374151" fontFamily="Arial" fontSize="11">Annual Deductible</text>
            <rect x="24" y="85" width="152" height="12" rx="6" fill="#E5E7EB" />
            <rect x="24" y="85" width="152" height="12" rx="6" fill="#10B981" />
            <text x="100" y="109" textAnchor="middle" fill="#10B981" fontFamily="Arial Black" fontSize="11">$1,644 / $1,644 MET</text>
            <circle cx="100" cy="175" r="45" fill="#10B981" />
            <polyline points="78,175 94,195 125,155" fill="none" stroke={WHITE} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <text x="100" y="237" textAnchor="middle" fill="#10B981" fontFamily="Arial Black" fontSize="12">DEDUCTIBLE MET</text>
            <text x="100" y="255" textAnchor="middle" fill="#374151" fontFamily="Arial" fontSize="10">Covered at 100% until Dec 31</text>
            <rect x="75" y="286" width="50" height="4" rx="2" fill="#9CA3AF" />
          </svg>
        </div>
        <div style={{ transform: `scale(${checkScale})`, opacity: textOpacity }}>
          <div style={{ ...headline(44, '#10B981'), letterSpacing: '0.1em' }}>18 DAYS FREE</div>
        </div>
        <div style={{ transform: `scale(${ctaScale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div style={{ background: ACCENT, borderRadius: 14, padding: '14px 36px' }}>
            <div style={{ ...headline(26, WHITE), letterSpacing: '0.2em' }}>FOLLOW FOR MORE</div>
          </div>
          <div style={{ ...headline(16, BLACK), opacity: 0.6 }}>CHECK YOUR INSURANCE APP TODAY</div>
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
