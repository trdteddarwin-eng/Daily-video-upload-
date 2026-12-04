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

  const houseScale = spring({ frame, fps, config: { damping: 14, stiffness: 100, mass: 1 } });
  const personX = interpolate(frame, [15, 60], [-180, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textOpacity = interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const pctNum = Math.floor(interpolate(frame, [70, 160], [60, 92], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        {/* House */}
        <svg width="300" height="260" viewBox="0 0 300 260" style={{ transform: `scale(${houseScale})`, transformOrigin: 'center bottom' }}>
          <rect x="55" y="120" width="190" height="130" fill={ACCENT} rx="6" />
          <polygon points="30,120 150,20 270,120" fill={WHITE} />
          <rect x="115" y="185" width="70" height="65" fill={BG_DARK} rx="4" />
          <rect x="70" y="145" width="48" height="40" fill={WHITE} opacity={0.85} rx="3" />
          <rect x="182" y="145" width="48" height="40" fill={WHITE} opacity={0.85} rx="3" />
          <circle cx="175" cy="220" r="5" fill={ACCENT} />
        </svg>

        {/* Person walking toward house */}
        <svg
          width="90"
          height="140"
          viewBox="0 0 90 140"
          style={{
            position: 'absolute',
            bottom: 340,
            left: `calc(50% + ${personX}px)`,
            transform: 'translateX(-50%)',
          }}
        >
          <circle cx="45" cy="26" r="20" fill={WHITE} />
          <path d="M24 50 Q45 44 66 50 L72 102 Q45 110 18 102 Z" fill={WHITE} />
          <rect x="28" y="100" width="14" height="34" fill={WHITE} rx="5" />
          <rect x="48" y="100" width="14" height="34" fill={WHITE} rx="5" />
        </svg>

        {/* Stat counter */}
        <div style={{ marginTop: 24, opacity: textOpacity, textAlign: 'center' }}>
          <p style={{ ...headline(148, ACCENT), lineHeight: 1 }}>{pctNum}%</p>
          <p style={{ ...headline(30, WHITE), marginTop: 10, letterSpacing: '0.08em' }}>of renters never ask</p>
        </div>

        {/* Bottom caption */}
        <div style={{ position: 'absolute', bottom: 100, left: 60, right: 60, opacity: textOpacity }}>
          <p style={{ fontFamily: FONT, fontSize: 34, color: WHITE, textAlign: 'center', lineHeight: 1.35, margin: 0 }}>
            That 5-minute call is worth <span style={{ color: ACCENT }}>$14,000</span>
          </p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const labels = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'];
  const rents = [1800, 1950, 2100, 2250, 2400];
  const maxH = 360;
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const tagOpacity = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '100px 60px 60px' }}>
        <div style={{ opacity: titleOpacity, textAlign: 'center' }}>
          <p style={{ ...headline(48, BLACK), marginBottom: 6 }}>Rent Goes Up $150/Mo</p>
          <p style={{ ...headline(48, '#EF4444'), marginBottom: 50 }}>Every Year You Stay Silent</p>
        </div>
        <svg width="900" height="500" viewBox="0 0 900 500">
          {labels.map((label, i) => {
            const targetH = (rents[i] / 2400) * maxH;
            const barH = interpolate(frame, [20 + i * 18, 20 + i * 18 + 45], [0, targetH], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });
            const bx = 60 + i * 164;
            const barColor = i >= 3 ? '#EF4444' : ACCENT;
            return (
              <g key={i}>
                <rect x={bx} y={420 - barH} width={120} height={barH} fill={barColor} rx={7} />
                <text x={bx + 60} y={412 - barH} textAnchor="middle" fill={barColor} fontSize={26} fontFamily="Arial" fontWeight="bold">
                  ${rents[i]}
                </text>
                <text x={bx + 60} y={460} textAnchor="middle" fill={BLACK} fontSize={22} fontFamily="Arial">
                  {label}
                </text>
              </g>
            );
          })}
          <line x1="40" y1="425" x2="880" y2="425" stroke={BLACK} strokeWidth={2} opacity={0.2} />
        </svg>
        <p style={{ fontFamily: FONT, fontSize: 40, color: '#EF4444', textAlign: 'center', margin: 0, fontWeight: 'bold', opacity: tagOpacity }}>
          +$600/month in just 4 years
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const items = [
    { label: 'Listing & marketing', value: '$800' },
    { label: 'Lost rent (2 weeks vacant)', value: '$1,000' },
    { label: 'Cleaning & turnover', value: '$650' },
    { label: 'Background checks & fees', value: '$200' },
  ];
  const totalOpacity = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <p style={{ ...headline(44, WHITE), marginBottom: 8 }}>What It Costs Your Landlord</p>
        <p style={{ ...headline(44, ACCENT), marginBottom: 50 }}>To Replace You</p>
        <div style={{
          background: WHITE, borderRadius: 24, padding: '50px 70px', width: '100%',
          maxWidth: 860, boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
        }}>
          {items.map((item, i) => {
            const rowOpacity = interpolate(frame, [20 + i * 28, 20 + i * 28 + 30], [0, 1], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });
            return (
              <div key={i} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                borderBottom: '2px solid #E5E5E5', padding: '22px 0', opacity: rowOpacity,
              }}>
                <span style={{ fontFamily: FONT, fontSize: 30, color: BLACK }}>{item.label}</span>
                <span style={{ fontFamily: FONT, fontSize: 36, color: '#EF4444', fontWeight: 'bold' }}>{item.value}</span>
              </div>
            );
          })}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 28, opacity: totalOpacity }}>
            <span style={{ fontFamily: FONT, fontSize: 40, color: BLACK, letterSpacing: '0.1em', textTransform: 'uppercase' as const }}>TOTAL</span>
            <span style={{ fontFamily: FONT, fontSize: 54, color: ACCENT, fontWeight: 'bold' }}>$2,650</span>
          </div>
        </div>
        <p style={{ fontFamily: FONT, fontSize: 36, color: WHITE, textAlign: 'center', marginTop: 40, lineHeight: 1.3 }}>
          They'd rather keep you at <span style={{ color: ACCENT }}>current rent</span>
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneScale = spring({ frame, fps, config: { damping: 12, stiffness: 90, mass: 1 } });
  const bubbleOpacity = interpolate(frame, [40, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const textOpacity = interpolate(frame, [100, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        {/* Phone */}
        <svg width="220" height="380" viewBox="0 0 220 380" style={{ transform: `scale(${phoneScale})` }}>
          <rect x="10" y="10" width="200" height="360" rx="30" fill={BLACK} />
          <rect x="22" y="22" width="176" height="336" rx="22" fill="#1A1A1A" />
          <rect x="70" y="20" width="80" height="8" rx="4" fill="#333" />
          <circle cx="110" cy="190" r="58" fill={ACCENT} opacity={0.9} />
          <rect x="88" y="168" width="8" height="40" rx="4" fill={WHITE} />
          <rect x="102" y="168" width="8" height="40" rx="4" fill={WHITE} />
          <path d="M82 215 Q110 230 138 215" fill="none" stroke={WHITE} strokeWidth="5" strokeLinecap="round" />
        </svg>
        {/* Speech bubble */}
        <div style={{
          opacity: bubbleOpacity,
          background: ACCENT,
          borderRadius: 28,
          padding: '36px 48px',
          maxWidth: 820,
          marginTop: 36,
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute',
            top: -20,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 0,
            height: 0,
            borderLeft: '18px solid transparent',
            borderRight: '18px solid transparent',
            borderBottom: `22px solid ${ACCENT}`,
          }} />
          <p style={{ fontFamily: FONT, fontSize: 40, color: WHITE, textAlign: 'center', margin: 0, lineHeight: 1.35 }}>
            "I love it here. Can we keep the same rate?"
          </p>
        </div>
        <p style={{ ...headline(34, BLACK), marginTop: 44, opacity: textOpacity, letterSpacing: '0.08em' }}>
          That's the whole script
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const totalSaved = Math.floor(interpolate(frame, [30, 165], [0, 14000], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  }));
  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <p style={{ ...headline(42, WHITE), marginBottom: 50, opacity: headerOpacity }}>7 Years. 7 Calls. One Result.</p>
        {/* Stacked bills */}
        <svg width="420" height="260" viewBox="0 0 420 260">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const billOpacity = interpolate(frame, [i * 16, i * 16 + 28], [0, 1], {
              extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
            });
            const yOff = 220 - i * 28;
            return (
              <g key={i} opacity={billOpacity}>
                <rect x="40" y={yOff} width="340" height="46" rx="8" fill={ACCENT} opacity={0.7 + i * 0.04} />
                <rect x="52" y={yOff + 8} width="68" height="30" rx="4" fill={WHITE} opacity={0.4} />
                <text x="210" y={yOff + 30} textAnchor="middle" fill={WHITE} fontSize="22" fontFamily="Arial" fontWeight="bold">$2,000</text>
              </g>
            );
          })}
        </svg>
        {/* Counter */}
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <p style={{ fontFamily: FONT, fontSize: 44, color: WHITE, margin: 0, letterSpacing: '0.05em' }}>Total Saved</p>
          <p style={{ fontFamily: FONT, fontSize: 124, color: ACCENT, margin: 0, lineHeight: 1, fontWeight: 'bold' }}>
            ${totalSaved.toLocaleString()}
          </p>
          <p style={{ fontFamily: FONT, fontSize: 32, color: WHITE, margin: 0, opacity: 0.75, marginTop: 10 }}>
            From one 15-minute call per year
          </p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerScale = spring({ frame, fps, config: { damping: 14, stiffness: 120, mass: 1 } });
  const iconOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctaOpacity = interpolate(frame, [80, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const footerOpacity = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 70px' }}>
        {/* House + phone combo */}
        <svg width="400" height="280" viewBox="0 0 400 280" style={{ opacity: iconOpacity }}>
          {/* House */}
          <rect x="40" y="130" width="190" height="140" fill={ACCENT} rx="8" />
          <polygon points="20,130 135,30 250,130" fill={BLACK} />
          <rect x="100" y="195" width="70" height="75" fill={BG_LIGHT} rx="4" />
          <circle cx="162" cy="232" r="6" fill={ACCENT} />
          <rect x="52" y="150" width="45" height="38" fill={WHITE} opacity={0.8} rx="3" />
          <rect x="168" y="150" width="45" height="38" fill={WHITE} opacity={0.8} rx="3" />
          {/* Phone */}
          <rect x="285" y="80" width="80" height="140" rx="14" fill={BLACK} />
          <rect x="295" y="90" width="60" height="120" rx="8" fill="#1A1A1A" />
          <rect x="308" y="88" width="34" height="6" rx="3" fill="#333" />
          <circle cx="325" cy="152" r="28" fill={ACCENT} opacity={0.9} />
          <polyline points="313,152 322,162 338,142" fill="none" stroke={WHITE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {/* CTA headline */}
        <div style={{ transform: `scale(${headerScale})`, textAlign: 'center', marginTop: 20 }}>
          <p style={{ ...headline(68, BLACK), marginBottom: 10 }}>Before You Sign</p>
          <p style={{ ...headline(68, ACCENT), marginBottom: 0 }}>Make One Call</p>
        </div>
        {/* Script card */}
        <div style={{
          opacity: ctaOpacity, marginTop: 44, background: BLACK,
          borderRadius: 20, padding: '36px 56px', maxWidth: 860,
        }}>
          <p style={{ fontFamily: FONT, fontSize: 36, color: WHITE, textAlign: 'center', margin: 0, lineHeight: 1.4 }}>
            "I love it here. Can we keep the same rate?"
          </p>
          <p style={{ fontFamily: FONT, fontSize: 32, color: ACCENT, textAlign: 'center', marginTop: 24, marginBottom: 0 }}>
            Worst they say: no. Most say: yes.
          </p>
        </div>
        <div style={{ opacity: footerOpacity, marginTop: 36 }}>
          <p style={{ ...headline(30, BLACK), letterSpacing: '0.05em' }}>Follow for more money moves →</p>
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



