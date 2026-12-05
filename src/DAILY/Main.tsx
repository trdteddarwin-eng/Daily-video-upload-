import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F97316';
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

  const kitchenSpring = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const priceSlide = interpolate(frame, [20, 55], [1100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const arrowOp = interpolate(frame, [65, 85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const counterP = interpolate(frame, [90, 165], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.quad),
  });
  const counterVal = Math.floor(27000 * counterP);
  const lossOp = interpolate(frame, [175, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 150, paddingLeft: 60, paddingRight: 60 }}>
        <p style={{ ...headline(52, ACCENT), marginBottom: 50 }}>KITCHEN REMODEL TRUTH</p>

        <svg width={960} height={330} style={{ transform: `scale(${kitchenSpring})`, transformOrigin: 'center center', flexShrink: 0 }}>
          <rect x="40" y="30" width="140" height="110" fill="#2a2a2a" stroke={ACCENT} strokeWidth="3" rx="6" />
          <rect x="200" y="30" width="140" height="110" fill="#2a2a2a" stroke={ACCENT} strokeWidth="3" rx="6" />
          <rect x="360" y="30" width="140" height="110" fill="#2a2a2a" stroke={ACCENT} strokeWidth="3" rx="6" />
          <rect x="520" y="30" width="140" height="110" fill="#2a2a2a" stroke={ACCENT} strokeWidth="3" rx="6" />
          <rect x="680" y="30" width="140" height="110" fill="#2a2a2a" stroke={ACCENT} strokeWidth="3" rx="6" />
          <rect x="840" y="30" width="80" height="110" fill="#2a2a2a" stroke={ACCENT} strokeWidth="3" rx="6" />
          <rect x="98" y="82" width="24" height="6" fill={ACCENT} rx="3" />
          <rect x="258" y="82" width="24" height="6" fill={ACCENT} rx="3" />
          <rect x="418" y="82" width="24" height="6" fill={ACCENT} rx="3" />
          <rect x="578" y="82" width="24" height="6" fill={ACCENT} rx="3" />
          <rect x="738" y="82" width="24" height="6" fill={ACCENT} rx="3" />
          <rect x="30" y="160" width="900" height="62" fill={ACCENT} rx="6" />
          <rect x="30" y="206" width="900" height="28" fill="#c95810" rx="0" />
          <rect x="290" y="150" width="160" height="58" fill="#1a1a1a" stroke="#aaa" strokeWidth="2" rx="6" />
          <rect x="308" y="162" width="124" height="36" fill="#111" stroke="#888" strokeWidth="1.5" rx="4" />
          <rect x="366" y="142" width="10" height="22" fill="#bbb" rx="5" />
          <rect x="354" y="142" width="34" height="10" fill="#bbb" rx="5" />
          <rect x="530" y="152" width="170" height="78" fill="#1a1a1a" stroke="#555" strokeWidth="2" rx="4" />
          <circle cx="560" cy="178" r="18" fill="#222" stroke="#999" strokeWidth="2" />
          <circle cx="610" cy="178" r="18" fill="#222" stroke="#999" strokeWidth="2" />
          <circle cx="560" cy="216" r="18" fill="#222" stroke="#999" strokeWidth="2" />
          <circle cx="610" cy="216" r="18" fill="#222" stroke="#999" strokeWidth="2" />
          <rect x="30" y="232" width="900" height="80" fill="#181818" />
        </svg>

        <div style={{ transform: `translateX(${priceSlide}px)`, background: '#2a2a2a', border: `4px solid ${ACCENT}`, borderRadius: 20, padding: '28px 70px', marginTop: 55 }}>
          <p style={{ ...headline(76, WHITE), margin: 0 }}>SPENT: $45,000</p>
        </div>

        <svg width={80} height={70} style={{ opacity: arrowOp, marginTop: 18, flexShrink: 0 }}>
          <polygon points="40,8 72,42 55,42 55,68 25,68 25,42 8,42" fill={ACCENT} />
        </svg>

        <div style={{ background: '#1a1a1a', border: `4px solid ${WHITE}`, borderRadius: 20, padding: '28px 70px' }}>
          <p style={{ ...headline(76, WHITE), margin: 0 }}>BACK: ${counterVal.toLocaleString()}</p>
        </div>

        <p style={{ ...headline(58, '#EF4444'), marginTop: 30, opacity: lossOp }}>LOST: $18,000</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });

  const renovations = [
    { label: 'Major Kitchen Remodel', pct: 60 },
    { label: 'Master Suite Addition', pct: 50 },
    { label: 'Mid-Range Bathroom', pct: 62 },
    { label: 'Home Office Addition', pct: 52 },
    { label: 'Sunroom Addition', pct: 49 },
  ];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 120, paddingLeft: 80, paddingRight: 80 }}>
        <p style={{ ...headline(50, BLACK), transform: `translateY(${(1 - titleSpring) * -60}px)`, marginBottom: 10 }}>
          WHAT YOU ACTUALLY GET BACK
        </p>
        <p style={{ fontFamily: FONT, fontSize: 34, color: '#888', textAlign: 'center' as const, margin: '0 0 50px' }}>
          $500 BILLION SPENT EVERY YEAR
        </p>

        {renovations.map((r, idx) => {
          const barP = interpolate(frame, [30 + idx * 22, 90 + idx * 22], [0, 1], {
            extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
          });
          const barWidthPct = r.pct * barP;
          const displayPct = Math.floor(r.pct * barP);
          return (
            <div key={idx} style={{ width: '100%', marginBottom: 34 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontFamily: FONT, fontSize: 28, color: BLACK, textTransform: 'uppercase' as const }}>{r.label}</span>
                <span style={{ fontFamily: FONT, fontSize: 34, color: '#EF4444', fontWeight: 'bold' }}>{displayPct}¢</span>
              </div>
              <div style={{ background: '#DDD', height: 46, borderRadius: 12, overflow: 'hidden' }}>
                <div style={{ background: '#EF4444', height: '100%', width: `${barWidthPct}%`, borderRadius: 12 }} />
              </div>
            </div>
          );
        })}

        <p style={{ fontFamily: FONT, fontSize: 28, color: '#999', textAlign: 'center' as const, marginTop: 20 }}>
          Source: Remodeling Cost vs. Value Report
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const card0Spring = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const card1Spring = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 14, stiffness: 100 } });
  const card2Spring = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 14, stiffness: 100 } });
  const cardSprings = [card0Spring, card1Spring, card2Spring];

  const cards = [
    { label: 'SUNROOM ADDITION', pct: 49, icon: 'sunroom' },
    { label: 'LUXURY BATHROOM', pct: 41, icon: 'bathtub' },
    { label: 'HOME OFFICE', pct: 52, icon: 'desk' },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 130, paddingLeft: 60, paddingRight: 60 }}>
        <p style={{ ...headline(58, '#EF4444'), marginBottom: 16 }}>WORST PERFORMERS</p>
        <p style={{ ...headline(32, '#888'), marginBottom: 60 }}>CENTS BACK PER DOLLAR SPENT</p>

        {cards.map((card, idx) => (
          <div key={idx} style={{
            background: '#1e1e1e',
            border: '3px solid #333',
            borderRadius: 20,
            padding: '38px 55px',
            width: '100%',
            marginBottom: 38,
            display: 'flex',
            alignItems: 'center',
            gap: 40,
            transform: `scale(${cardSprings[idx]})`,
          }}>
            <svg width={96} height={96}>
              {card.icon === 'sunroom' && (
                <>
                  <rect x="8" y="38" width="80" height="54" fill="#333" stroke="#666" strokeWidth="2" rx="4" />
                  <polygon points="48,4 92,38 4,38" fill="#444" stroke="#666" strokeWidth="2" />
                  <rect x="28" y="48" width="40" height="44" fill="#222" stroke="#888" strokeWidth="1.5" rx="2" />
                  <line x1="48" y1="48" x2="48" y2="92" stroke="#888" strokeWidth="1.5" />
                  <line x1="28" y1="70" x2="68" y2="70" stroke="#888" strokeWidth="1.5" />
                </>
              )}
              {card.icon === 'bathtub' && (
                <>
                  <ellipse cx="48" cy="68" rx="40" ry="20" fill="#333" stroke="#666" strokeWidth="2" />
                  <rect x="8" y="50" width="80" height="20" fill="#444" stroke="#666" strokeWidth="2" rx="4" />
                  <rect x="12" y="30" width="12" height="24" fill="#555" stroke="#888" strokeWidth="2" rx="6" />
                  <rect x="32" y="22" width="8" height="12" fill="#888" rx="4" />
                  <rect x="28" y="22" width="16" height="6" fill="#888" rx="3" />
                </>
              )}
              {card.icon === 'desk' && (
                <>
                  <rect x="8" y="38" width="80" height="54" fill="#333" stroke="#666" strokeWidth="2" rx="6" />
                  <rect x="20" y="48" width="56" height="34" fill="#222" stroke="#888" strokeWidth="1.5" rx="3" />
                  <rect x="28" y="8" width="40" height="30" fill="#444" stroke="#888" strokeWidth="1.5" rx="3" />
                  <rect x="42" y="88" width="12" height="8" fill="#555" />
                  <rect x="32" y="94" width="32" height="4" fill="#666" rx="2" />
                  <circle cx="48" cy="23" r="4" fill={ACCENT} />
                </>
              )}
            </svg>
            <div style={{ flex: 1 }}>
              <p style={{ ...headline(36, WHITE), margin: 0, textAlign: 'left' as const }}>{card.label}</p>
            </div>
            <div style={{ background: '#2a0000', border: '3px solid #EF4444', borderRadius: 16, padding: '18px 28px', textAlign: 'center' as const }}>
              <p style={{ ...headline(68, '#EF4444'), margin: 0 }}>{card.pct}¢</p>
              <p style={{ fontFamily: FONT, fontSize: 22, color: '#ccc', margin: 0 }}>BACK</p>
            </div>
          </div>
        ))}
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = spring({ frame, fps, config: { damping: 12, stiffness: 100 } });
  const leftSpring = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 100 } });
  const rightSpring = spring({ frame: Math.max(0, frame - 50), fps, config: { damping: 14, stiffness: 100 } });
  const footerOp = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 120, paddingLeft: 60, paddingRight: 60 }}>
        <p style={{ ...headline(52, BLACK), transform: `scale(${titleSpring})`, marginBottom: 14 }}>ONLY 2 BEAT 100%</p>
        <p style={{ ...headline(34, '#888'), marginBottom: 70 }}>BEST RETURN ON INVESTMENT</p>

        <div style={{ display: 'flex', gap: 55, width: '100%' }}>
          <div style={{ flex: 1, background: BG_DARK, borderRadius: 24, padding: '50px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${leftSpring})`, border: '4px solid #10B981' }}>
            <svg width={260} height={200}>
              <rect x="10" y="10" width="240" height="180" fill="#2a2a2a" stroke="#555" strokeWidth="3" rx="4" />
              <rect x="15" y="15" width="230" height="38" fill="#333" stroke="#555" strokeWidth="1.5" rx="2" />
              <rect x="15" y="58" width="230" height="38" fill="#333" stroke="#555" strokeWidth="1.5" rx="2" />
              <rect x="15" y="101" width="230" height="38" fill="#333" stroke="#555" strokeWidth="1.5" rx="2" />
              <rect x="15" y="144" width="230" height="40" fill="#333" stroke="#555" strokeWidth="1.5" rx="2" />
              <rect x="40" y="22" width="45" height="24" fill="#4a7a9b" stroke="#888" strokeWidth="1" rx="3" />
              <rect x="107" y="22" width="45" height="24" fill="#4a7a9b" stroke="#888" strokeWidth="1" rx="3" />
              <rect x="174" y="22" width="45" height="24" fill="#4a7a9b" stroke="#888" strokeWidth="1" rx="3" />
              <rect x="110" y="162" width="40" height="8" fill="#aaa" rx="4" />
            </svg>
            <p style={{ ...headline(42, WHITE), margin: '28px 0 10px' }}>GARAGE DOOR</p>
            <p style={{ ...headline(76, '#10B981'), margin: 0 }}>103%</p>
            <p style={{ fontFamily: FONT, fontSize: 28, color: '#aaa', margin: '8px 0 0' }}>RETURN</p>
          </div>

          <div style={{ flex: 1, background: BG_DARK, borderRadius: 24, padding: '50px 36px', display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${rightSpring})`, border: '4px solid #10B981' }}>
            <svg width={260} height={200}>
              <rect x="10" y="10" width="70" height="45" fill="#666" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="88" y="10" width="90" height="45" fill="#777" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="186" y="10" width="64" height="45" fill="#5a5a5a" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="10" y="63" width="100" height="40" fill="#6a6a6a" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="118" y="63" width="60" height="40" fill="#737373" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="186" y="63" width="64" height="40" fill="#606060" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="10" y="111" width="55" height="45" fill="#5e5e5e" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="73" y="111" width="85" height="45" fill="#6e6e6e" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="166" y="111" width="84" height="45" fill="#646464" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="10" y="164" width="110" height="30" fill="#6a6a6a" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="128" y="164" width="80" height="30" fill="#5a5a5a" stroke="#888" strokeWidth="1.5" rx="3" />
              <rect x="216" y="164" width="34" height="30" fill="#707070" stroke="#888" strokeWidth="1.5" rx="3" />
            </svg>
            <p style={{ ...headline(42, WHITE), margin: '28px 0 10px' }}>STONE VENEER</p>
            <p style={{ ...headline(76, '#10B981'), margin: 0 }}>102%</p>
            <p style={{ fontFamily: FONT, fontSize: 28, color: '#aaa', margin: '8px 0 0' }}>RETURN</p>
          </div>
        </div>

        <p style={{ fontFamily: FONT, fontSize: 32, color: '#555', textAlign: 'center' as const, marginTop: 50, opacity: footerOp }}>
          EVERYTHING ELSE IS A FINANCIAL LOSS
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftSpring = spring({ frame, fps, config: { damping: 14, stiffness: 100 } });
  const rightSpring = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 14, stiffness: 100 } });
  const footerOp = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 130, paddingLeft: 60, paddingRight: 60 }}>
        <p style={{ ...headline(52, ACCENT), marginBottom: 60 }}>THE PSYCHOLOGY TRAP</p>

        <div style={{ display: 'flex', gap: 44, width: '100%', alignItems: 'center' }}>
          <div style={{ flex: 1, background: '#0d1f10', border: '3px solid #10B981', borderRadius: 20, padding: '50px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${leftSpring})` }}>
            <svg width={180} height={260}>
              <circle cx="90" cy="55" r="45" fill="#10B981" />
              <path d="M50,110 Q90,95 130,110 L145,240 L35,240 Z" fill="#10B981" />
              <path d="M50,130 Q20,170 30,210" stroke="#10B981" strokeWidth="22" strokeLinecap="round" fill="none" />
              <path d="M130,130 Q160,170 150,210" stroke="#10B981" strokeWidth="22" strokeLinecap="round" fill="none" />
              <path d="M74,65 Q90,82 106,65" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" />
              <circle cx="77" cy="50" r="6" fill="#fff" />
              <circle cx="103" cy="50" r="6" fill="#fff" />
            </svg>
            <p style={{ ...headline(32, '#10B981'), margin: '20px 0 0' }}>YOU LOVE IT</p>
            <p style={{ fontFamily: FONT, fontSize: 26, color: '#aaa', textAlign: 'center' as const }}>PERSONAL ENJOYMENT</p>
          </div>

          <p style={{ ...headline(48, WHITE), flexShrink: 0 }}>VS</p>

          <div style={{ flex: 1, background: '#1f0d0d', border: '3px solid #EF4444', borderRadius: 20, padding: '50px 28px', display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${rightSpring})` }}>
            <svg width={160} height={260}>
              <rect x="10" y="10" width="140" height="240" fill="#2a2a2a" stroke="#EF4444" strokeWidth="3" rx="12" />
              <rect x="22" y="22" width="116" height="55" fill="#111" stroke="#555" strokeWidth="2" rx="8" />
              <rect x="22" y="90" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="52" y="90" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="82" y="90" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="112" y="90" width="22" height="34" fill="#EF4444" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="22" y="132" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="52" y="132" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="82" y="132" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="112" y="132" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="22" y="174" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="52" y="174" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="82" y="174" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="112" y="174" width="22" height="34" fill="#333" stroke="#555" strokeWidth="1" rx="4" />
              <rect x="22" y="230" width="116" height="8" fill="#EF4444" rx="4" />
              <text x="130" y="60" textAnchor="end" fontSize={28} fill="#EF4444" fontFamily="Arial" fontWeight="bold">-$18K</text>
            </svg>
            <p style={{ ...headline(32, '#EF4444'), margin: '20px 0 0', textAlign: 'center' as const }}>BUYERS DON'T CARE</p>
            <p style={{ fontFamily: FONT, fontSize: 26, color: '#aaa', textAlign: 'center' as const }}>FINANCIAL REALITY</p>
          </div>
        </div>

        <p style={{ ...headline(42, WHITE), opacity: footerOp, marginTop: 50, textAlign: 'center' as const }}>
          BOTH VALID — KNOW THE DIFFERENCE
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const boardSpring = spring({ frame, fps, config: { damping: 14, stiffness: 90 } });
  const q1Op = interpolate(frame, [40, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const q1Y = interpolate(frame, [40, 70], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const q2Op = interpolate(frame, [80, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const q2Y = interpolate(frame, [80, 110], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctaOp = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 130, paddingLeft: 80, paddingRight: 80 }}>
        <p style={{ ...headline(52, BLACK), marginBottom: 60 }}>BEFORE YOU REMODEL</p>

        <div style={{ background: WHITE, border: '4px solid #333', borderRadius: 20, padding: '70px 65px 60px', width: '100%', position: 'relative' as const, transform: `scale(${boardSpring})`, boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}>
          <div style={{ position: 'absolute' as const, top: -28, left: '50%', transform: 'translateX(-50%)', background: '#888', width: 120, height: 48, borderRadius: '12px 12px 0 0' }} />
          <div style={{ position: 'absolute' as const, top: -12, left: '50%', transform: 'translateX(-50%)', background: '#bbb', width: 60, height: 24, borderRadius: 12 }} />

          <div style={{ opacity: q1Op, transform: `translateY(${q1Y}px)`, display: 'flex', alignItems: 'flex-start', gap: 28, marginBottom: 55 }}>
            <div style={{ width: 60, height: 60, background: ACCENT, borderRadius: 12, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: FONT, fontSize: 30, color: WHITE, fontWeight: 'bold' }}>1</span>
            </div>
            <p style={{ fontFamily: FONT, fontSize: 36, color: BLACK, margin: 0, lineHeight: 1.3 }}>
              WILL YOU STAY LONG ENOUGH TO ENJOY THIS?
            </p>
          </div>

          <div style={{ opacity: q2Op, transform: `translateY(${q2Y}px)`, display: 'flex', alignItems: 'flex-start', gap: 28 }}>
            <div style={{ width: 60, height: 60, background: ACCENT, borderRadius: 12, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontFamily: FONT, fontSize: 30, color: WHITE, fontWeight: 'bold' }}>2</span>
            </div>
            <p style={{ fontFamily: FONT, fontSize: 36, color: BLACK, margin: 0, lineHeight: 1.3 }}>
              CAN YOU AFFORD TO NEVER SEE THAT MONEY AGAIN?
            </p>
          </div>
        </div>

        <div style={{ marginTop: 70, opacity: ctaOp, background: ACCENT, borderRadius: 20, padding: '40px 80px' }}>
          <p style={{ ...headline(46, WHITE), margin: 0 }}>RUN THE NUMBERS FIRST</p>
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
