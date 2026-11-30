import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#3B82F6';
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

  const houseScale = spring({ fps, frame, config: { stiffness: 60, damping: 14 }, delay: 15 });
  const tagOpacity = interpolate(frame, [45, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textY = interpolate(frame, [65, 95], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const textOpacity = interpolate(frame, [65, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const footerOpacity = interpolate(frame, [100, 125], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      {/* House SVG */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: '50%',
          transform: `translateX(-50%) scale(${houseScale})`,
          transformOrigin: 'center bottom',
        }}
      >
        <svg width="300" height="260" viewBox="0 0 300 260">
          <polygon points="150,20 15,130 285,130" fill={ACCENT} />
          <rect x="40" y="130" width="220" height="130" fill={WHITE} />
          <rect x="120" y="175" width="60" height="85" fill={ACCENT} rx="4" />
          <circle cx="172" cy="219" r="5" fill={BG_DARK} />
          <rect x="58" y="148" width="58" height="50" fill={ACCENT} opacity="0.35" rx="4" />
          <rect x="184" y="148" width="58" height="50" fill={ACCENT} opacity="0.35" rx="4" />
        </svg>
      </div>

      {/* December tag */}
      <div
        style={{
          position: 'absolute',
          top: 500,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: tagOpacity,
        }}
      >
        <div
          style={{
            background: ACCENT,
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: 36,
            paddingRight: 36,
            borderRadius: 10,
          }}
        >
          <p style={{ ...headline(38, WHITE) }}>DECEMBER</p>
        </div>
      </div>

      {/* Main text */}
      <div
        style={{
          position: 'absolute',
          top: 740,
          left: 60,
          right: 60,
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
        }}
      >
        <p style={{ ...headline(76, WHITE), lineHeight: 1.1 }}>THE RULE</p>
        <p style={{ ...headline(76, ACCENT), lineHeight: 1.1 }}>EVERYONE</p>
        <p style={{ ...headline(76, WHITE), lineHeight: 1.1 }}>FOLLOWS</p>
        <p style={{ ...headline(76, WHITE), lineHeight: 1.1 }}>IS WRONG</p>
      </div>

      {/* Footer */}
      <div
        style={{
          position: 'absolute',
          top: 1340,
          left: 60,
          right: 60,
          opacity: footerOpacity,
        }}
      >
        <p
          style={{
            fontFamily: FONT,
            fontSize: 36,
            color: WHITE,
            opacity: 0.65,
            textAlign: 'center' as const,
            margin: 0,
          }}
        >
          and the data proves it.
        </p>
      </div>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const juneSpring = spring({ fps, frame, config: { stiffness: 55, damping: 14 }, delay: 20 });
  const decSpring = spring({ fps, frame, config: { stiffness: 55, damping: 14 }, delay: 55 });

  const juneH = interpolate(juneSpring, [0, 1], [0, 440]);
  const decH = interpolate(decSpring, [0, 1], [0, 405]);

  const labelOpacity = interpolate(frame, [80, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const calloutOpacity = interpolate(frame, [115, 145], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      {/* Title */}
      <div style={{ position: 'absolute', top: 180, left: 60, right: 60 }}>
        <p style={{ ...headline(60, BLACK) }}>JUNE vs</p>
        <p style={{ ...headline(60, ACCENT) }}>DECEMBER</p>
      </div>

      {/* Bar chart */}
      <div
        style={{
          position: 'absolute',
          top: 480,
          left: 100,
          right: 100,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-around',
          height: 460,
        }}
      >
        {/* June bar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div
            style={{
              width: 210,
              height: juneH,
              background: '#EF4444',
              borderRadius: '10px 10px 0 0',
            }}
          />
          <p style={{ ...headline(34, BLACK), marginTop: 14 }}>JUNE</p>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 30,
              color: '#EF4444',
              margin: 0,
              opacity: labelOpacity,
            }}
          >
            $440K
          </p>
        </div>
        {/* December bar */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div
            style={{
              width: 210,
              height: decH,
              background: ACCENT,
              borderRadius: '10px 10px 0 0',
            }}
          />
          <p style={{ ...headline(34, BLACK), marginTop: 14 }}>DEC</p>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 30,
              color: ACCENT,
              margin: 0,
              opacity: labelOpacity,
            }}
          >
            $405K
          </p>
        </div>
      </div>

      {/* Savings callout */}
      <div
        style={{
          position: 'absolute',
          top: 1140,
          left: 60,
          right: 60,
          opacity: calloutOpacity,
        }}
      >
        <div
          style={{
            background: ACCENT,
            borderRadius: 18,
            paddingTop: 32,
            paddingBottom: 32,
            paddingLeft: 36,
            paddingRight: 36,
            textAlign: 'center' as const,
          }}
        >
          <p style={{ ...headline(76, WHITE) }}>8% LESS</p>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 34,
              color: WHITE,
              margin: 0,
              marginTop: 8,
            }}
          >
            = $32,000 on a $400K home
          </p>
        </div>
      </div>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [5, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const p1 = spring({ fps, frame, config: { stiffness: 80, damping: 14 }, delay: 22 });
  const p2 = spring({ fps, frame, config: { stiffness: 80, damping: 14 }, delay: 36 });
  const p3 = spring({ fps, frame, config: { stiffness: 80, damping: 14 }, delay: 50 });
  const p4 = spring({ fps, frame, config: { stiffness: 80, damping: 14 }, delay: 64 });
  const p5 = spring({ fps, frame, config: { stiffness: 80, damping: 14 }, delay: 78 });
  const p6 = spring({ fps, frame, config: { stiffness: 80, damping: 14 }, delay: 92 });
  const pYou = spring({ fps, frame, config: { stiffness: 60, damping: 12 }, delay: 118 });

  const summerSprings = [p1, p2, p3, p4, p5, p6];

  const decOpacity = interpolate(frame, [110, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const footerOpacity = interpolate(frame, [150, 175], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 160,
          left: 60,
          right: 60,
          opacity: titleOpacity,
        }}
      >
        <p style={{ ...headline(70, WHITE), lineHeight: 1.1 }}>50% FEWER</p>
        <p style={{ ...headline(70, ACCENT) }}>BUYERS</p>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 32,
            color: WHITE,
            opacity: 0.6,
            textAlign: 'center' as const,
            margin: 0,
            marginTop: 8,
          }}
        >
          competing against you in December
        </p>
      </div>

      {/* Summer — 6 people */}
      <div style={{ position: 'absolute', top: 530, left: 0, right: 0 }}>
        <p style={{ ...headline(30, WHITE), opacity: 0.5, marginBottom: 16 }}>SUMMER</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10 }}>
          {summerSprings.map((s, i) => (
            <div
              key={i}
              style={{
                transform: `scale(${s})`,
                transformOrigin: 'bottom center',
              }}
            >
              <svg width="78" height="130" viewBox="0 0 78 130">
                <circle cx="39" cy="24" r="22" fill="#EF4444" />
                <rect x="12" y="50" width="54" height="80" rx="12" fill="#EF4444" />
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* Divider */}
      <div
        style={{
          position: 'absolute',
          top: 850,
          left: 60,
          right: 60,
          height: 2,
          background: WHITE,
          opacity: 0.2,
        }}
      />

      {/* December — 1 person */}
      <div
        style={{
          position: 'absolute',
          top: 880,
          left: 0,
          right: 0,
          opacity: decOpacity,
        }}
      >
        <p style={{ ...headline(30, ACCENT), marginBottom: 16 }}>DECEMBER</p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              transform: `scale(${pYou})`,
              transformOrigin: 'bottom center',
            }}
          >
            <svg width="78" height="130" viewBox="0 0 78 130">
              <circle cx="39" cy="24" r="22" fill={ACCENT} />
              <rect x="12" y="50" width="54" height="80" rx="12" fill={ACCENT} />
            </svg>
          </div>
        </div>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 38,
            color: ACCENT,
            textAlign: 'center' as const,
            marginTop: 20,
            marginBottom: 0,
          }}
        >
          that&apos;s you.
        </p>
      </div>

      {/* Footer */}
      <div
        style={{
          position: 'absolute',
          top: 1420,
          left: 60,
          right: 60,
          opacity: footerOpacity,
        }}
      >
        <p
          style={{
            fontFamily: FONT,
            fontSize: 32,
            color: WHITE,
            opacity: 0.7,
            textAlign: 'center' as const,
            margin: 0,
          }}
        >
          less competition = more leverage
        </p>
      </div>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const houseScale = spring({ fps, frame, config: { stiffness: 50, damping: 14 }, delay: 10 });
  const days = Math.floor(
    interpolate(frame, [30, 165], [0, 147], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const daysProgress = interpolate(frame, [30, 165], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const textOpacity = interpolate(frame, [150, 180], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const months = ['AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      {/* Title */}
      <div style={{ position: 'absolute', top: 160, left: 60, right: 60 }}>
        <p style={{ ...headline(66, BLACK) }}>MOTIVATED</p>
        <p style={{ ...headline(66, ACCENT) }}>SELLERS</p>
      </div>

      {/* House with FOR SALE sign */}
      <div
        style={{
          position: 'absolute',
          top: 460,
          left: '50%',
          transform: `translateX(-50%) scale(${houseScale})`,
          transformOrigin: 'center bottom',
        }}
      >
        <svg width="320" height="300" viewBox="0 0 320 300">
          <polygon points="160,20 20,130 300,130" fill={ACCENT} />
          <rect x="40" y="130" width="240" height="150" fill={BLACK} />
          <rect x="120" y="185" width="80" height="95" fill={ACCENT} rx="4" />
          <circle cx="192" cy="233" r="6" fill={WHITE} />
          <rect x="58" y="148" width="65" height="55" fill={ACCENT} opacity="0.3" rx="4" />
          <rect x="197" y="148" width="65" height="55" fill={ACCENT} opacity="0.3" rx="4" />
          <rect x="222" y="208" width="90" height="56" fill={WHITE} rx="5" />
          <line x1="267" y1="264" x2="267" y2="295" stroke={BLACK} strokeWidth="4" />
          <text x="267" y="232" textAnchor="middle" fontFamily="Arial Black" fontSize="11" fill={BLACK}>FOR</text>
          <text x="267" y="250" textAnchor="middle" fontFamily="Arial Black" fontSize="11" fill={ACCENT}>SALE</text>
        </svg>
      </div>

      {/* Days counter */}
      <div
        style={{
          position: 'absolute',
          top: 850,
          left: 0,
          right: 0,
          textAlign: 'center' as const,
        }}
      >
        <p style={{ fontFamily: FONT, fontSize: 42, color: BLACK, margin: 0, opacity: 0.55 }}>
          listed for
        </p>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 148,
            color: '#EF4444',
            margin: 0,
            lineHeight: 1,
          }}
        >
          {days}
        </p>
        <p style={{ ...headline(44, BLACK) }}>DAYS</p>
      </div>

      {/* Month progress dots */}
      <div
        style={{
          position: 'absolute',
          top: 1210,
          left: 80,
          right: 80,
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        {months.map((month, i) => {
          const isActive = daysProgress >= i / 4;
          return (
            <div key={i} style={{ textAlign: 'center' as const }}>
              <div
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 25,
                  background: isActive ? ACCENT : '#ccc',
                  marginLeft: 'auto',
                  marginRight: 'auto',
                }}
              />
              <p
                style={{
                  fontFamily: FONT,
                  fontSize: 24,
                  color: isActive ? ACCENT : '#999',
                  margin: '8px 0 0 0',
                }}
              >
                {month}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom text */}
      <div
        style={{
          position: 'absolute',
          top: 1430,
          left: 60,
          right: 60,
          opacity: textOpacity,
        }}
      >
        <p
          style={{
            fontFamily: FONT,
            fontSize: 36,
            color: BLACK,
            textAlign: 'center' as const,
            margin: 0,
          }}
        >
          Waiting since summer.
        </p>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 36,
            color: ACCENT,
            textAlign: 'center' as const,
            fontWeight: 'bold',
            marginTop: 10,
            marginBottom: 0,
          }}
        >
          They&apos;ll negotiate on price.
        </p>
      </div>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dollarScale = spring({ fps, frame, config: { stiffness: 65, damping: 14 }, delay: 10 });
  const line1Opacity = interpolate(frame, [18, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2Opacity = interpolate(frame, [48, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const dividerWidth = interpolate(frame, [55, 85], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const resultScale = spring({ fps, frame, config: { stiffness: 100, damping: 12 }, delay: 88 });
  const calloutOpacity = interpolate(frame, [125, 155], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      {/* Dollar sign icon */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: '50%',
          transform: `translateX(-50%) scale(${dollarScale})`,
        }}
      >
        <svg width="200" height="200" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="88" fill="none" stroke={ACCENT} strokeWidth="8" />
          <text
            x="100"
            y="134"
            textAnchor="middle"
            fontFamily="Arial Black"
            fontSize="104"
            fill={ACCENT}
          >
            $
          </text>
        </svg>
      </div>

      {/* Math lines */}
      <div style={{ position: 'absolute', top: 560, left: 70, right: 70 }}>
        <div style={{ opacity: line1Opacity }}>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 50,
              color: WHITE,
              textAlign: 'center' as const,
              margin: 0,
            }}
          >
            $400,000 HOME
          </p>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 50,
              color: ACCENT,
              textAlign: 'center' as const,
              margin: 0,
              marginTop: 10,
            }}
          >
            × 8% DISCOUNT
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            height: 3,
            background: ACCENT,
            opacity: line2Opacity,
            marginTop: 26,
            marginBottom: 26,
            width: `${dividerWidth}%`,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        />

        <div style={{ opacity: line2Opacity }}>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 44,
              color: WHITE,
              textAlign: 'center' as const,
              margin: 0,
            }}
          >
            you save
          </p>
        </div>
      </div>

      {/* Result */}
      <div
        style={{
          position: 'absolute',
          top: 960,
          left: 60,
          right: 60,
          transform: `scale(${resultScale})`,
          transformOrigin: 'center',
        }}
      >
        <p
          style={{
            fontFamily: FONT,
            fontSize: 148,
            color: ACCENT,
            textAlign: 'center' as const,
            margin: 0,
            lineHeight: 1,
          }}
        >
          $32K
        </p>
      </div>

      {/* Salary callout */}
      <div
        style={{
          position: 'absolute',
          top: 1200,
          left: 60,
          right: 60,
          opacity: calloutOpacity,
        }}
      >
        <div
          style={{
            background: ACCENT,
            borderRadius: 18,
            paddingTop: 28,
            paddingBottom: 28,
            paddingLeft: 36,
            paddingRight: 36,
          }}
        >
          <p
            style={{
              fontFamily: FONT,
              fontSize: 36,
              color: WHITE,
              textAlign: 'center' as const,
              margin: 0,
            }}
          >
            a year&apos;s salary for most Americans
          </p>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', top: 1500, left: 60, right: 60 }}>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 32,
            color: WHITE,
            opacity: 0.6,
            textAlign: 'center' as const,
            margin: 0,
          }}
        >
          just for buying when no one else does.
        </p>
      </div>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneScale = spring({ fps, frame, config: { stiffness: 60, damping: 14 }, delay: 10 });
  const textOpacity = interpolate(frame, [45, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const barWidth = interpolate(frame, [80, 185], [100, 5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      {/* Phone SVG */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: '50%',
          transform: `translateX(-50%) scale(${phoneScale})`,
        }}
      >
        <svg width="220" height="380" viewBox="0 0 220 380">
          <rect x="10" y="10" width="200" height="360" rx="30" fill={BLACK} />
          <rect x="22" y="50" width="176" height="280" rx="8" fill="#1a3560" />
          <polygon points="110,78 62,128 158,128" fill={WHITE} />
          <rect x="76" y="128" width="68" height="58" fill={WHITE} />
          <rect x="99" y="152" width="22" height="34" fill={ACCENT} />
          <text x="110" y="225" textAnchor="middle" fontFamily="Arial Black" fontSize="20" fill={ACCENT}>$405,000</text>
          <text x="110" y="250" textAnchor="middle" fontFamily="Arial" fontSize="13" fill={WHITE}>3 bed · 2 bath</text>
          <circle cx="110" cy="350" r="12" fill="#333" />
        </svg>
      </div>

      {/* Main CTA text */}
      <div
        style={{
          position: 'absolute',
          top: 680,
          left: 60,
          right: 60,
          opacity: textOpacity,
        }}
      >
        <p style={{ ...headline(76, BLACK), lineHeight: 1.1 }}>SEARCH</p>
        <p style={{ ...headline(76, ACCENT), lineHeight: 1.1 }}>DECEMBER</p>
        <p style={{ ...headline(76, BLACK), lineHeight: 1.1 }}>LISTINGS</p>
        <p style={{ ...headline(76, BLACK), lineHeight: 1.1 }}>NOW</p>
      </div>

      {/* Window countdown bar */}
      <div
        style={{
          position: 'absolute',
          top: 1090,
          left: 70,
          right: 70,
          opacity: ctaOpacity,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
          <p style={{ fontFamily: FONT, fontSize: 26, color: BLACK, margin: 0 }}>TODAY</p>
          <p style={{ fontFamily: FONT, fontSize: 26, color: '#EF4444', margin: 0 }}>JAN 1</p>
        </div>
        <div
          style={{
            height: 18,
            background: '#ddd',
            borderRadius: 9,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${barWidth}%`,
              background: ACCENT,
              borderRadius: 9,
            }}
          />
        </div>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 28,
            color: BLACK,
            textAlign: 'center' as const,
            marginTop: 14,
            marginBottom: 0,
          }}
        >
          DECEMBER WINDOW CLOSING
        </p>
      </div>

      {/* Follow CTA */}
      <div
        style={{
          position: 'absolute',
          top: 1340,
          left: 60,
          right: 60,
          opacity: ctaOpacity,
        }}
      >
        <div
          style={{
            background: ACCENT,
            borderRadius: 18,
            paddingTop: 28,
            paddingBottom: 28,
            paddingLeft: 40,
            paddingRight: 40,
          }}
        >
          <p style={{ ...headline(44, WHITE) }}>FOLLOW FOR MORE</p>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 30,
              color: WHITE,
              textAlign: 'center' as const,
              margin: 0,
              marginTop: 8,
              opacity: 0.85,
            }}
          >
            money moves like this
          </p>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: 'absolute', top: 1580, left: 60, right: 60 }}>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 30,
            color: BLACK,
            opacity: 0.55,
            textAlign: 'center' as const,
            margin: 0,
          }}
        >
          the window closes January 1st.
        </p>
      </div>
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
