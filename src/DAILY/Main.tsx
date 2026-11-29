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
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneSpring = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const phoneSlide = interpolate(phoneSpring, [0, 1], [300, 0]);
  const badgeR = spring({ frame: Math.max(0, frame - 30), fps, config: { damping: 10, stiffness: 200 } }) * 22;
  const textOpacity = interpolate(frame, [60, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ ...headline(52, ACCENT), marginBottom: 60 }}>THE $600 RULE</p>

        <svg width="220" height="380" viewBox="0 0 220 380" style={{ transform: `translateY(${phoneSlide}px)` }}>
          {/* Phone body */}
          <rect x="10" y="10" width="200" height="360" rx="30" ry="30" fill="#1E1E1E" stroke="#444" strokeWidth="3" />
          {/* Screen */}
          <rect x="25" y="50" width="170" height="270" rx="8" fill="#0A0A0A" />
          {/* Notch */}
          <rect x="80" y="20" width="60" height="20" rx="10" fill="#333" />
          {/* IRS notice card */}
          <rect x="40" y="80" width="140" height="90" rx="6" fill="#1a1a2e" stroke={ACCENT} strokeWidth="2" />
          <text x="110" y="130" textAnchor="middle" fill={ACCENT} fontFamily="Arial" fontSize="13" fontWeight="bold">IRS NOTICE</text>
          <text x="110" y="150" textAnchor="middle" fill="#888" fontFamily="Arial" fontSize="10">Form 1099-K Issued</text>
          {/* Amount on screen */}
          <text x="110" y="210" textAnchor="middle" fill={WHITE} fontFamily="Arial Black" fontSize="22">$3,200</text>
          <text x="110" y="233" textAnchor="middle" fill="#888" fontFamily="Arial" fontSize="11">reported to IRS</text>
          {/* Warning strip */}
          <rect x="40" y="255" width="140" height="30" rx="6" fill="#2a0000" />
          <text x="110" y="274" textAnchor="middle" fill={ACCENT} fontFamily="Arial" fontSize="11" fontWeight="bold">TAX DUE: $489</text>
          {/* Animated badge */}
          <circle cx="175" cy="85" r={badgeR} fill={ACCENT} />
          <text x="175" y="92" textAnchor="middle" fill="white" fontFamily="Arial Black" fontSize="20">!</text>
        </svg>

        <p style={{ ...headline(28, WHITE), opacity: textOpacity, marginTop: 50, letterSpacing: '0.08em' }}>
          50 MILLION PEOPLE MISSED THIS
        </p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slideIn = interpolate(frame, [0, 30], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const checkScale = spring({ frame: Math.max(0, frame - 60), fps, config: { damping: 12, stiffness: 150 } });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <p style={{ ...headline(44, BLACK), marginBottom: 16 }}>THE OLD RULE</p>
        <p style={{ fontFamily: 'Arial', fontSize: 26, color: '#666', marginBottom: 60, textAlign: 'center' as const }}>
          You were basically invisible
        </p>

        <div style={{ display: 'flex', gap: 40, alignItems: 'center', transform: `translateY(${slideIn}px)` }}>
          <div style={{ background: WHITE, border: `3px solid #10B981`, borderRadius: 20, padding: '30px 40px', textAlign: 'center' as const, minWidth: 220 }}>
            <p style={{ fontFamily: FONT, fontSize: 54, color: '#10B981', margin: 0 }}>$20K</p>
            <p style={{ fontFamily: 'Arial', fontSize: 20, color: BLACK, margin: '12px 0 0' }}>in earnings</p>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 36, color: '#888', margin: 0 }}>AND</p>
          <div style={{ background: WHITE, border: `3px solid #10B981`, borderRadius: 20, padding: '30px 40px', textAlign: 'center' as const, minWidth: 220 }}>
            <p style={{ fontFamily: FONT, fontSize: 54, color: '#10B981', margin: 0 }}>200+</p>
            <p style={{ fontFamily: 'Arial', fontSize: 20, color: BLACK, margin: '12px 0 0' }}>transactions</p>
          </div>
        </div>

        <div style={{ marginTop: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${checkScale})` }}>
          <svg width="80" height="90" viewBox="0 0 80 90">
            <path d="M40 5 L70 20 L70 50 Q70 72 40 85 Q10 72 10 50 L10 20 Z" fill="#10B981" />
            <polyline points="22,46 36,58 60,34" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p style={{ fontFamily: 'Arial', fontSize: 20, color: '#10B981', marginTop: 12 }}>Safe from IRS reporting</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const displayNumber = Math.round(
    interpolate(frame, [20, 80], [20000, 600], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    })
  );
  const fontSize = interpolate(frame, [60, 85], [90, 148], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labelOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const boxOpacity = interpolate(frame, [80, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const boxSlide = interpolate(frame, [80, 110], [40, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ ...headline(42, WHITE), marginBottom: 20 }}>NOW IT'S JUST</p>

        <p style={{ fontFamily: FONT, fontSize, color: ACCENT, margin: '10px 0' }}>
          ${displayNumber.toLocaleString()}
        </p>

        <p style={{ fontFamily: 'Arial', fontSize: 28, color: '#aaa', margin: 0, opacity: labelOpacity }}>
          PER PLATFORM, PER YEAR
        </p>

        <div style={{
          marginTop: 60,
          background: '#1a0505',
          border: `2px solid ${ACCENT}`,
          borderRadius: 16,
          padding: '24px 50px',
          maxWidth: 760,
          opacity: boxOpacity,
          transform: `translateY(${boxSlide}px)`,
        }}>
          <p style={{ fontFamily: 'Arial', fontSize: 26, color: WHITE, margin: 0, textAlign: 'center' as const, lineHeight: 1.5 }}>
            They send a <span style={{ color: ACCENT, fontWeight: 'bold' }}>1099-K</span> directly to the IRS the second you cross $600 on any single app
          </p>
        </div>

        <p style={{ fontFamily: FONT, fontSize: 22, color: '#555', marginTop: 36, letterSpacing: '0.3em' }}>IRS KNOWS NOW</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const platforms = [
    { name: 'VENMO', color: '#3D95CE' },
    { name: 'PAYPAL', color: '#003087' },
    { name: 'ETSY', color: '#F56400' },
    { name: 'EBAY', color: '#E53238' },
    { name: 'AIRBNB', color: '#FF385C' },
    { name: 'FB MARKET', color: '#1877F2' },
  ];

  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px' }}>
        <p style={{ ...headline(44, BLACK), marginBottom: 16, opacity: headerOpacity }}>EVERY ONE OF THESE</p>
        <p style={{ fontFamily: 'Arial', fontSize: 24, color: '#666', marginBottom: 50, opacity: headerOpacity }}>reports you to the IRS at $600</p>

        <div style={{ display: 'flex', flexWrap: 'wrap' as const, gap: 24, justifyContent: 'center', maxWidth: 820 }}>
          {platforms.map((p, idx) => {
            const sc = spring({ frame: Math.max(0, frame - idx * 20), fps, config: { damping: 12, stiffness: 180 } });
            return (
              <div key={p.name} style={{
                background: p.color,
                borderRadius: 20,
                padding: '28px 36px',
                minWidth: 210,
                textAlign: 'center' as const,
                transform: `scale(${sc})`,
                boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
              }}>
                <p style={{ fontFamily: FONT, fontSize: 26, color: 'white', margin: 0, letterSpacing: '0.08em' }}>{p.name}</p>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 50, display: 'flex', alignItems: 'center', gap: 16, opacity: headerOpacity }}>
          <svg width="50" height="34" viewBox="0 0 50 34">
            <ellipse cx="25" cy="17" rx="24" ry="16" fill="none" stroke={ACCENT} strokeWidth="3" />
            <circle cx="25" cy="17" r="8" fill={ACCENT} />
            <circle cx="25" cy="17" r="4" fill="white" />
          </svg>
          <p style={{ fontFamily: FONT, fontSize: 26, color: ACCENT, margin: 0 }}>IRS IS WATCHING</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const barProgress = interpolate(frame, [30, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const totalOpacity = interpolate(frame, [100, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const rows = [
    { label: 'Side hustle income', amount: '$3,200', barW: barProgress * 100, color: '#10B981' },
    { label: 'Self-employment tax (15.3%)', amount: '−$489', barW: barProgress * 48, color: ACCENT },
    { label: 'Income tax on top (22%)', amount: '−$704', barW: barProgress * 68, color: '#F97316' },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <p style={{ ...headline(44, WHITE), marginBottom: 50 }}>THE STING</p>

        <div style={{ width: '100%', maxWidth: 820 }}>
          {rows.map((row) => (
            <div key={row.label} style={{ marginBottom: 32 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <p style={{ fontFamily: 'Arial', fontSize: 22, color: WHITE, margin: 0 }}>{row.label}</p>
                <p style={{ fontFamily: FONT, fontSize: 22, color: row.color, margin: 0 }}>{row.amount}</p>
              </div>
              <div style={{ background: '#222', borderRadius: 8, height: 24, overflow: 'hidden' }}>
                <div style={{ background: row.color, width: `${row.barW}%`, height: '100%', borderRadius: 8 }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{
          background: '#1a0505',
          border: `2px solid ${ACCENT}`,
          borderRadius: 16,
          padding: '24px 60px',
          marginTop: 20,
          opacity: totalOpacity,
        }}>
          <p style={{ fontFamily: 'Arial', fontSize: 24, color: '#aaa', textAlign: 'center' as const, margin: '0 0 8px' }}>Total owed on $3,200</p>
          <p style={{ fontFamily: FONT, fontSize: 64, color: ACCENT, margin: 0, textAlign: 'center' as const }}>$1,193</p>
          <p style={{ fontFamily: 'Arial', fontSize: 20, color: '#666', textAlign: 'center' as const, margin: '8px 0 0' }}>that most people never budgeted for</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const steps = [
    { text: 'Track EVERY payment received', delay: 10 },
    { text: 'Save 25–30% from each payment', delay: 50 },
    { text: 'File quarterly if over $1,000 owed', delay: 90 },
    { text: 'Use a separate savings account', delay: 130 },
  ];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 80px' }}>
        <p style={{ ...headline(48, BLACK), marginBottom: 16, opacity: headerOpacity }}>DON&apos;T GET SURPRISED</p>
        <p style={{ fontFamily: 'Arial', fontSize: 26, color: '#666', marginBottom: 56, opacity: headerOpacity }}>Do these 4 things now</p>

        <div style={{ width: '100%', maxWidth: 780 }}>
          {steps.map((step, i) => {
            const sc = spring({ frame: Math.max(0, frame - step.delay), fps, config: { damping: 14, stiffness: 160 } });
            const slideX = interpolate(sc, [0, 1], [-80, 0]);
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 36, transform: `translateX(${slideX}px)`, opacity: sc }}>
                <svg width="52" height="52" viewBox="0 0 52 52">
                  <rect x="2" y="2" width="48" height="48" rx="12" fill={ACCENT} />
                  <polyline points="13,26 23,36 39,18" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p style={{ fontFamily: 'Arial', fontSize: 26, color: BLACK, margin: 0, lineHeight: 1.3 }}>{step.text}</p>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 20, opacity: headerOpacity }}>
          <svg width="90" height="80" viewBox="0 0 90 80">
            <ellipse cx="45" cy="50" rx="35" ry="27" fill={ACCENT} />
            <circle cx="75" cy="40" r="16" fill={ACCENT} />
            <ellipse cx="72" cy="27" rx="7" ry="5" fill="#b91c1c" />
            <circle cx="81" cy="37" r="3" fill="white" />
            <circle cx="81" cy="37" r="1.5" fill={BLACK} />
            <ellipse cx="88" cy="44" rx="6" ry="4" fill="#b91c1c" />
            <rect x="20" y="70" width="12" height="10" rx="4" fill="#b91c1c" />
            <rect x="36" y="70" width="12" height="10" rx="4" fill="#b91c1c" />
            <rect x="52" y="70" width="12" height="10" rx="4" fill="#b91c1c" />
            <rect x="38" y="25" width="14" height="4" rx="2" fill="#b91c1c" />
            <text x="45" y="55" textAnchor="middle" fill="white" fontFamily="Arial Black" fontSize="22" fontWeight="bold">$</text>
          </svg>
        </div>

        <p style={{ fontFamily: 'Arial', fontSize: 22, color: '#888', marginTop: 20, textAlign: 'center' as const, lineHeight: 1.4 }}>
          Follow for more money moves they don&apos;t teach in school
        </p>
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
