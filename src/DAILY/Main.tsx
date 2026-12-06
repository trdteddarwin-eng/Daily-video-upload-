import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';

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
});

const FadeScene: React.FC<{ children: React.ReactNode; bg: string; dur: number }> = ({ children, bg, dur }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, dur - 12, dur], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleY = interpolate(frame, [0, 30], [-80, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  const batteryFill = interpolate(frame, [30, 95], [0, 0.72], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const item1 = interpolate(frame, [75, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const item2 = interpolate(frame, [105, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const item3 = interpolate(frame, [135, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const fillW = Math.max(0, batteryFill * 224);

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 60px 60px' }}>

        <div style={{ transform: `translateY(${titleY}px)`, marginBottom: 44 }}>
          <p style={{ ...headline(52, BLACK), marginBottom: 8 }}>RULE #3</p>
          <p style={{ ...headline(44, ACCENT), marginBottom: 0 }}>BATTERY SOURCING</p>
        </div>

        <svg width="300" height="160" viewBox="0 0 300 160" style={{ marginBottom: 32 }}>
          <rect x="10" y="20" width="250" height="120" rx="14" fill="none" stroke={BLACK} strokeWidth="8" />
          <rect x="260" y="58" width="28" height="44" rx="6" fill={BLACK} />
          <rect x="18" y="28" width={fillW} height="104" rx="8" fill={ACCENT} />
          <rect x="18" y="28" width={fillW} height="20" rx="4" fill="#EF4444" opacity={Math.min(1, batteryFill * 2)} />
          <rect x="18" y="62" width={fillW} height="16" rx="0" fill="white" opacity={Math.min(0.4, batteryFill * 0.8)} />
          <rect x="18" y="92" width={fillW} height="20" rx="0" fill="#EF4444" opacity={Math.min(1, batteryFill * 2)} />
        </svg>

        <p style={{ ...headline(34, BLACK), marginBottom: 36 }}>MUST BE NORTH AMERICAN-MADE</p>

        <div style={{ width: '100%', maxWidth: 520 }}>
          {([
            { label: 'BATTERY COMPONENTS ≥ 50%', pass: true, opacity: item1 },
            { label: 'CRITICAL MINERALS ≥ 40%', pass: true, opacity: item2 },
            { label: 'MOST EVs STILL FAIL', pass: false, opacity: item3 },
          ] as Array<{ label: string; pass: boolean; opacity: number }>).map((item, i) => (
            <div key={i} style={{
              opacity: item.opacity,
              display: 'flex', alignItems: 'center', gap: 20,
              background: item.pass ? '#d1fae5' : '#fee2e2',
              borderRadius: 14, padding: '18px 24px', marginBottom: 18,
            }}>
              <svg width="40" height="40" viewBox="0 0 40 40">
                {item.pass ? (
                  <>
                    <rect x="2" y="2" width="36" height="36" rx="6" fill="#10B981" />
                    <polyline points="8,20 16,28 32,12" stroke="white" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </>
                ) : (
                  <>
                    <rect x="2" y="2" width="36" height="36" rx="6" fill="#EF4444" />
                    <line x1="10" y1="10" x2="30" y2="30" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
                    <line x1="30" y1="10" x2="10" y2="30" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
                  </>
                )}
              </svg>
              <p style={{ fontFamily: FONT, fontSize: 24, color: item.pass ? '#065f46' : '#991b1b', margin: 0 }}>{item.label}</p>
            </div>
          ))}
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const creditScale = spring({ frame: frame - 22, fps, config: { damping: 14, stiffness: 160 } });
  const formOpacity = interpolate(frame, [65, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const resultScale = spring({ frame: frame - 95, fps, config: { damping: 11, stiffness: 200 } });
  const statOpacity = interpolate(frame, [145, 175], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 60px' }}>

        <div style={{ opacity: titleOpacity, marginBottom: 44 }}>
          <p style={{ ...headline(44, WHITE), marginBottom: 8 }}>THE CATCH NOBODY SEES</p>
          <p style={{ ...headline(38, ACCENT), marginBottom: 0 }}>IT'S NOT A REFUND</p>
        </div>

        <div style={{
          transform: `scale(${creditScale})`,
          background: '#1e1e1e',
          border: `4px solid ${ACCENT}`,
          borderRadius: 20,
          padding: '24px 56px',
          marginBottom: 28,
        }}>
          <p style={{ fontFamily: FONT, fontSize: 26, color: '#aaa', textAlign: 'center', margin: '0 0 8px' }}>YOU QUALIFY FOR</p>
          <p style={{ ...headline(84, ACCENT), marginBottom: 0 }}>$7,500</p>
        </div>

        <div style={{ opacity: formOpacity, marginBottom: 28 }}>
          <p style={{ fontFamily: FONT, fontSize: 30, color: WHITE, textAlign: 'center', margin: '0 0 16px' }}>BUT YOUR TAX BILL IS:</p>
          <svg width="340" height="120" viewBox="0 0 340 120">
            <rect x="10" y="10" width="320" height="100" rx="10" fill="#1e1e1e" stroke="#444" strokeWidth="2" />
            <rect x="30" y="28" width="180" height="10" rx="4" fill="#333" />
            <rect x="30" y="46" width="140" height="10" rx="4" fill="#333" />
            <rect x="30" y="64" width="200" height="10" rx="4" fill="#333" />
            <rect x="30" y="82" width="120" height="10" rx="4" fill="#333" />
            <text x="288" y="85" fontFamily="Arial Black" fontSize="30" fill="#EF4444" textAnchor="middle">$0</text>
          </svg>
        </div>

        <div style={{ transform: `scale(${resultScale})`, background: '#EF4444', borderRadius: 20, padding: '22px 56px', marginBottom: 32 }}>
          <p style={{ ...headline(64, WHITE), marginBottom: 0 }}>CREDIT: $0</p>
        </div>

        <div style={{ opacity: statOpacity }}>
          <p style={{ fontFamily: FONT, fontSize: 26, color: '#aaa', textAlign: 'center', margin: 0 }}>42% of Americans owe $0 in federal tax</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleX = interpolate(frame, [0, 30], [-220, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  const bar1H = interpolate(frame, [30, 85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bar2H = interpolate(frame, [60, 115], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const xOpacity = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const barMaxH = 300;

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '90px 60px 60px' }}>

        <div style={{ transform: `translateX(${titleX}px)`, marginBottom: 60 }}>
          <p style={{ ...headline(52, BLACK), marginBottom: 8 }}>RULE #1</p>
          <p style={{ ...headline(48, ACCENT), marginBottom: 0 }}>INCOME TEST</p>
        </div>

        <div style={{ display: 'flex', gap: 80, alignItems: 'flex-end', marginBottom: 48 }}>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <svg width="80" height="120" viewBox="0 0 80 120">
              <circle cx="40" cy="22" r="20" fill="#333" />
              <rect x="20" y="48" width="40" height="52" rx="8" fill="#333" />
              <rect x="10" y="52" width="20" height="36" rx="6" fill="#333" />
              <rect x="50" y="52" width="20" height="36" rx="6" fill="#333" />
            </svg>
            <p style={{ ...headline(28, BLACK), marginBottom: 0 }}>SINGLE</p>
            <div style={{ width: 100, height: barMaxH, background: '#e0e0e0', borderRadius: 8, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <div style={{ height: `${bar1H * 100}%`, background: ACCENT, borderRadius: 8 }} />
              <div style={{ position: 'absolute', top: '33%', left: 0, right: 0, height: 4, background: '#EF4444' }} />
            </div>
            <p style={{ ...headline(36, '#EF4444'), marginBottom: 0 }}>$150K</p>
            <p style={{ fontFamily: FONT, fontSize: 22, color: '#555', textAlign: 'center', margin: 0 }}>max income</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="35" cy="22" r="18" fill="#333" />
              <rect x="17" y="46" width="36" height="48" rx="8" fill="#333" />
              <rect x="7" y="50" width="18" height="34" rx="6" fill="#333" />
              <rect x="49" y="50" width="18" height="34" rx="6" fill="#333" />
              <circle cx="85" cy="22" r="18" fill="#555" />
              <rect x="67" y="46" width="36" height="48" rx="8" fill="#555" />
              <rect x="57" y="50" width="18" height="34" rx="6" fill="#555" />
              <rect x="97" y="50" width="18" height="34" rx="6" fill="#555" />
            </svg>
            <p style={{ ...headline(28, BLACK), marginBottom: 0 }}>MARRIED</p>
            <div style={{ width: 100, height: barMaxH, background: '#e0e0e0', borderRadius: 8, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <div style={{ height: `${bar2H * 100}%`, background: ACCENT, borderRadius: 8 }} />
              <div style={{ position: 'absolute', top: '33%', left: 0, right: 0, height: 4, background: '#EF4444' }} />
            </div>
            <p style={{ ...headline(36, '#EF4444'), marginBottom: 0 }}>$300K</p>
            <p style={{ fontFamily: FONT, fontSize: 22, color: '#555', textAlign: 'center', margin: 0 }}>max income</p>
          </div>

        </div>

        <div style={{ opacity: xOpacity }}>
          <p style={{ ...headline(38, '#EF4444'), marginBottom: 0 }}>ABOVE LIMIT = DISQUALIFIED</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const car1Scale = spring({ frame: frame - 20, fps, config: { damping: 14, stiffness: 180 } });
  const car2Scale = spring({ frame: frame - 60, fps, config: { damping: 14, stiffness: 180 } });
  const xOpacity1 = interpolate(frame, [65, 95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const xOpacity2 = interpolate(frame, [105, 135], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 50px 60px' }}>

        <div style={{ opacity: titleOpacity, marginBottom: 50 }}>
          <p style={{ ...headline(52, WHITE), marginBottom: 8 }}>RULE #2</p>
          <p style={{ ...headline(48, ACCENT), marginBottom: 0 }}>PRICE CAPS</p>
        </div>

        <div style={{ display: 'flex', gap: 48, justifyContent: 'center', width: '100%' }}>

          <div style={{ transform: `scale(${car1Scale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <svg width="260" height="150" viewBox="0 0 260 150">
              <rect x="20" y="88" width="220" height="48" rx="12" fill="#3B82F6" />
              <polygon points="60,88 88,42 172,42 200,88" fill="#3B82F6" />
              <polygon points="70,83 93,48 128,48 128,83" fill="#1a2550" />
              <polygon points="132,83 132,48 167,48 190,83" fill="#1a2550" />
              <circle cx="68" cy="136" r="20" fill="#222" />
              <circle cx="68" cy="136" r="11" fill="#444" />
              <circle cx="192" cy="136" r="20" fill="#222" />
              <circle cx="192" cy="136" r="11" fill="#444" />
            </svg>
            <p style={{ fontFamily: FONT, fontSize: 26, color: WHITE, textAlign: 'center', margin: 0 }}>SEDAN</p>
            <div style={{ background: ACCENT, borderRadius: 14, padding: '14px 28px', textAlign: 'center' }}>
              <p style={{ ...headline(44, BLACK), marginBottom: 4 }}>$55,000</p>
              <p style={{ fontFamily: FONT, fontSize: 20, color: BLACK, margin: 0 }}>MAX MSRP</p>
            </div>
            <div style={{ opacity: xOpacity1, background: '#EF4444', borderRadius: 12, padding: '10px 20px' }}>
              <p style={{ ...headline(26, WHITE), marginBottom: 0 }}>MOST TOO PRICEY</p>
            </div>
          </div>

          <div style={{ transform: `scale(${car2Scale})`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
            <svg width="260" height="150" viewBox="0 0 260 150">
              <rect x="20" y="72" width="220" height="64" rx="12" fill="#8B5CF6" />
              <rect x="38" y="30" width="184" height="46" rx="8" fill="#8B5CF6" />
              <rect x="52" y="36" width="72" height="34" rx="4" fill="#1a0d35" />
              <rect x="136" y="36" width="72" height="34" rx="4" fill="#1a0d35" />
              <circle cx="68" cy="136" r="20" fill="#222" />
              <circle cx="68" cy="136" r="11" fill="#444" />
              <circle cx="192" cy="136" r="20" fill="#222" />
              <circle cx="192" cy="136" r="11" fill="#444" />
            </svg>
            <p style={{ fontFamily: FONT, fontSize: 26, color: WHITE, textAlign: 'center', margin: 0 }}>TRUCK / SUV</p>
            <div style={{ background: ACCENT, borderRadius: 14, padding: '14px 28px', textAlign: 'center' }}>
              <p style={{ ...headline(44, BLACK), marginBottom: 4 }}>$80,000</p>
              <p style={{ fontFamily: FONT, fontSize: 20, color: BLACK, margin: 0 }}>MAX MSRP</p>
            </div>
            <div style={{ opacity: xOpacity2, background: '#EF4444', borderRadius: 12, padding: '10px 20px' }}>
              <p style={{ ...headline(26, WHITE), marginBottom: 0 }}>MOST TOO PRICEY</p>
            </div>
          </div>

        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleY = interpolate(frame, [0, 30], [-70, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });

  const item1Scale = spring({ frame: frame - 30, fps, config: { damping: 14, stiffness: 180 } });
  const item2Scale = spring({ frame: frame - 65, fps, config: { damping: 14, stiffness: 180 } });
  const item3Scale = spring({ frame: frame - 100, fps, config: { damping: 14, stiffness: 180 } });
  const finalScale = spring({ frame: frame - 145, fps, config: { damping: 10, stiffness: 220 } });

  const checklistItems = [
    { text: 'CHECK IRS.GOV QUALIFIED VEHICLE LIST', scale: item1Scale },
    { text: 'VERIFY INCOME IS UNDER LIMIT', scale: item2Scale },
    { text: 'ASK ABOUT POINT-OF-SALE DISCOUNT', scale: item3Scale },
  ];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '80px 60px 60px' }}>

        <div style={{ transform: `translateY(${titleY}px)`, marginBottom: 44 }}>
          <p style={{ ...headline(52, BLACK), marginBottom: 8 }}>DO THIS FIRST</p>
          <p style={{ ...headline(42, ACCENT), marginBottom: 0 }}>BEFORE YOU BUY</p>
        </div>

        <div style={{ width: '100%', maxWidth: 560, marginBottom: 44 }}>
          {checklistItems.map((item, i) => (
            <div key={i} style={{
              transform: `scale(${item.scale})`,
              display: 'flex', alignItems: 'center', gap: 20,
              background: '#f0fdf4', border: '3px solid #10B981',
              borderRadius: 16, padding: '20px 24px', marginBottom: 20,
            }}>
              <svg width="40" height="40" viewBox="0 0 40 40">
                <rect x="2" y="2" width="36" height="36" rx="6" fill="#10B981" />
                <polyline points="8,20 16,28 32,12" stroke="white" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p style={{ fontFamily: FONT, fontSize: 22, color: '#065f46', margin: 0, lineHeight: 1.3 }}>{item.text}</p>
            </div>
          ))}
        </div>

        <div style={{ transform: `scale(${finalScale})`, textAlign: 'center' }}>
          <p style={{ ...headline(100, '#10B981'), marginBottom: 8 }}>$7,500</p>
          <p style={{ ...headline(38, BLACK), marginBottom: 24 }}>COULD BE YOURS</p>
          <div style={{ background: BLACK, borderRadius: 50, padding: '16px 44px' }}>
            <p style={{ ...headline(28, WHITE), marginBottom: 0 }}>FOLLOW FOR MORE MONEY TRAPS</p>
          </div>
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

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const carX = interpolate(frame, [0, 45], [-500, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const creditScale = spring({ frame: frame - 55, fps, config: { damping: 12, stiffness: 180 } });

  const statY = interpolate(frame, [90, 120], [120, 0], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const statOpacity = interpolate(frame, [90, 120], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>

        <p style={{ ...headline(54, WHITE), marginBottom: 32 }}>EV TAX CREDIT</p>

        <svg width="560" height="260" viewBox="0 0 560 260" style={{ transform: `translateX(${carX}px)`, marginBottom: 36, overflow: 'visible' }}>
          <rect x="40" y="140" width="480" height="80" rx="18" fill={ACCENT} />
          <polygon points="140,140 182,68 378,68 420,140" fill={ACCENT} />
          <polygon points="158,135 192,80 268,80 268,135" fill="#1a1a2e" />
          <polygon points="276,135 276,80 368,80 400,135" fill="#1a1a2e" />
          <circle cx="145" cy="220" r="38" fill="#222" />
          <circle cx="145" cy="220" r="22" fill="#444" />
          <circle cx="415" cy="220" r="38" fill="#222" />
          <circle cx="415" cy="220" r="22" fill="#444" />
          <polygon points="275,88 262,120 272,120 259,152 284,112 274,112" fill="white" />
        </svg>

        <div style={{
          transform: `scale(${creditScale})`,
          background: WHITE,
          borderRadius: 24,
          padding: '24px 56px',
          marginBottom: 44,
          boxShadow: `0 0 40px ${ACCENT}66`,
        }}>
          <p style={{ ...headline(84, ACCENT), marginBottom: 4 }}>$7,500</p>
          <p style={{ ...headline(28, BLACK), marginBottom: 0 }}>FEDERAL TAX CREDIT</p>
        </div>

        <div style={{ transform: `translateY(${statY}px)`, opacity: statOpacity, textAlign: 'center' }}>
          <p style={{ ...headline(108, '#EF4444'), marginBottom: 8 }}>68%</p>
          <p style={{ ...headline(44, WHITE), marginBottom: 0 }}>QUALIFY FOR $0</p>
        </div>

      </AbsoluteFill>
    </FadeScene>
  );
};
