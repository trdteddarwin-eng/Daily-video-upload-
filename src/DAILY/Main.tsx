import React from 'react';
import {
  AbsoluteFill,
  Series,
  useCurrentFrame,
  interpolate,
  spring,
  Easing,
} from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#EF4444';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const FONT = '"Arial Black", "Helvetica Neue", Arial, sans-serif';
const FONT_BODY = '"Arial", "Helvetica Neue", Arial, sans-serif';

const headline = (size: number, color: string): React.CSSProperties => ({
  fontFamily: FONT,
  fontSize: size,
  color,
  letterSpacing: '0.12em',
  textTransform: 'uppercase' as const,
  textAlign: 'center' as const,
  margin: 0,
  lineHeight: 1.1,
});

const FadeScene: React.FC<{ children: React.ReactNode; bg: string; dur: number }> = ({
  children,
  bg,
  dur,
}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 12, dur - 12, dur], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <AbsoluteFill style={{ background: bg, opacity }}>
      {children}
    </AbsoluteFill>
  );
};

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [10, 38], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const titleY = interpolate(frame, [10, 38], [50, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const personScale = spring({
    frame: frame - 18,
    fps: 30,
    config: { damping: 14, stiffness: 160, mass: 1 },
  });

  const dotCount = Math.max(0, Math.floor(10));
  const dotData = Array.from({ length: dotCount }, (_, i) => {
    const startF = 48 + i * 11;
    const prog = Math.max(0, frame - startF);
    const col = i % 5;
    const baseX = 540 + col * 60 - 120;
    const y = 1100 - prog * 4.2;
    const op = interpolate(prog, [0, 14, 55, 80], [0, 1, 1, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return { x: baseX, y, op };
  });

  const lineOp = interpolate(frame, [45, 68], [0, 0.5], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleOp = interpolate(frame, [72, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 140,
          left: 60,
          right: 60,
          opacity: titleOp,
          transform: `translateY(${titleY}px)`,
        }}
      >
        <p style={headline(70, WHITE)}>YOUR GROCERY</p>
        <p style={{ ...headline(70, ACCENT), marginTop: 8 }}>CARD IS</p>
        <p style={{ ...headline(70, WHITE), marginTop: 8 }}>WATCHING</p>
      </div>

      {/* SVG scene */}
      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        {/* Checkout counter */}
        <rect x="100" y="1255" width="880" height="68" rx="10" fill="#2A2A2A" />
        <rect x="100" y="1314" width="880" height="16" rx="4" fill="#333333" />

        {/* Card reader on counter */}
        <rect x="498" y="1192" width="130" height="72" rx="8" fill="#3A3A3A" />
        <rect x="514" y="1204" width="98" height="36" rx="4" fill={ACCENT} opacity={0.65} />

        {/* Person + loyalty card group, scaled from bottom */}
        <g transform={`translate(390, 1255) scale(${personScale}) translate(-390, -1255)`}>
          {/* Head */}
          <circle cx="390" cy="1072" r="66" fill="#666666" />
          {/* Body */}
          <rect x="314" y="1136" width="152" height="162" rx="18" fill="#666666" />
          {/* Arm extended toward reader */}
          <rect x="466" y="1150" width="128" height="28" rx="8" fill="#666666" />
          {/* Loyalty card in hand */}
          <rect x="574" y="1136" width="88" height="52" rx="6" fill={ACCENT} />
          <rect x="582" y="1146" width="28" height="16" rx="3" fill="#FFD700" />
          <line x1="582" y1="1166" x2="654" y2="1166" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
          <line x1="582" y1="1175" x2="638" y2="1175" stroke="rgba(255,255,255,0.5)" strokeWidth="3" />
        </g>

        {/* Data dots floating upward */}
        {dotData.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={9} fill={ACCENT} opacity={d.op} />
        ))}

        {/* Data lines from card upward */}
        <path
          d="M 605 1192 Q 660 1070 630 920"
          stroke={ACCENT}
          strokeWidth="2"
          fill="none"
          strokeDasharray="10 7"
          opacity={lineOp}
        />
        <path
          d="M 605 1192 Q 720 1060 740 900"
          stroke={ACCENT}
          strokeWidth="2"
          fill="none"
          strokeDasharray="10 7"
          opacity={lineOp}
        />
      </svg>

      {/* Subtitle */}
      <div
        style={{
          position: 'absolute',
          bottom: 210,
          left: 60,
          right: 60,
          opacity: subtitleOp,
        }}
      >
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 44,
            color: 'rgba(245,245,245,0.85)',
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.45,
          }}
        >
          {'That little card is worth\nway more to them than to you.'}
        </p>
      </div>
    </FadeScene>
  );
};
// SCENE1_END

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [10, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const items = [
    { label: 'WINE (3 bottles)', icon: 'wine', color: '#9B2335', startF: 28 },
    { label: 'ANTACIDS', icon: 'box', color: '#1565C0', startF: 60 },
    { label: 'PREGNANCY TEST', icon: 'test', color: '#2E7D32', startF: 92 },
    { label: 'PAIN MEDICATION', icon: 'pills', color: '#B71C1C', startF: 124 },
  ];

  const captionOp = interpolate(frame, [148, 170], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      {/* Title */}
      <div style={{ position: 'absolute', top: 120, left: 60, right: 60, opacity: titleOp }}>
        <p style={headline(68, BLACK)}>EVERY ITEM.</p>
        <p style={{ ...headline(68, ACCENT), marginTop: 8 }}>LOGGED.</p>
        <p style={{ ...headline(68, BLACK), marginTop: 8 }}>FOREVER.</p>
      </div>

      {/* Item list */}
      <div
        style={{
          position: 'absolute',
          top: 490,
          left: 60,
          right: 60,
          display: 'flex',
          flexDirection: 'column',
          gap: 26,
        }}
      >
        {items.map((item, idx) => {
          const rowOp = interpolate(frame - item.startF, [0, 18], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const rowX = interpolate(frame - item.startF, [0, 22], [-70, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 22,
                background: 'white',
                borderRadius: 16,
                padding: '18px 26px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                opacity: rowOp,
                transform: `translateX(${rowX}px)`,
              }}
            >
              <svg viewBox="0 0 60 60" width={60} height={60} style={{ flexShrink: 0 }}>
                {item.icon === 'wine' && (
                  <>
                    <ellipse cx="30" cy="52" rx="12" ry="5" fill={item.color} />
                    <rect x="22" y="22" width="16" height="30" rx="4" fill={item.color} />
                    <rect x="25" y="10" width="10" height="14" rx="3" fill={item.color} opacity={0.75} />
                    <ellipse cx="30" cy="10" rx="5" ry="3" fill={item.color} />
                  </>
                )}
                {item.icon === 'box' && (
                  <>
                    <rect x="8" y="14" width="44" height="36" rx="5" fill={item.color} />
                    <rect x="8" y="14" width="44" height="11" rx="5" fill={item.color} opacity={0.5} />
                    <rect x="22" y="30" width="16" height="3" rx="1" fill="white" />
                    <rect x="22" y="37" width="20" height="3" rx="1" fill="white" />
                    <rect x="22" y="44" width="12" height="3" rx="1" fill="white" />
                  </>
                )}
                {item.icon === 'test' && (
                  <>
                    <rect x="22" y="6" width="16" height="48" rx="8" fill={item.color} />
                    <rect x="27" y="20" width="6" height="8" rx="1" fill="white" />
                    <rect x="27" y="33" width="6" height="8" rx="1" fill="white" />
                  </>
                )}
                {item.icon === 'pills' && (
                  <>
                    <rect x="10" y="18" width="40" height="26" rx="10" fill={item.color} />
                    <line x1="30" y1="18" x2="30" y2="44" stroke="white" strokeWidth="3" />
                    <circle cx="20" cy="31" r="5" fill="white" opacity={0.3} />
                    <circle cx="40" cy="31" r="5" fill="white" opacity={0.3} />
                  </>
                )}
              </svg>
              <p
                style={{
                  fontFamily: FONT,
                  fontSize: 34,
                  color: BLACK,
                  margin: 0,
                  letterSpacing: '0.07em',
                  flex: 1,
                }}
              >
                {item.label}
              </p>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: ACCENT,
                  flexShrink: 0,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Caption */}
      <div
        style={{
          position: 'absolute',
          bottom: 170,
          left: 60,
          right: 60,
          opacity: captionOp,
        }}
      >
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 42,
            color: '#444444',
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          {'Every purchase tells a story\nabout your health.'}
        </p>
      </div>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [10, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const storeScale = spring({
    frame: frame - 18,
    fps: 30,
    config: { damping: 14, stiffness: 160, mass: 1 },
  });
  const arrow1 = interpolate(frame, [45, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const brokerScale = spring({
    frame: frame - 72,
    fps: 30,
    config: { damping: 14, stiffness: 160, mass: 1 },
  });
  const arrow2 = interpolate(frame, [104, 155], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const insurerScale = spring({
    frame: frame - 128,
    fps: 30,
    config: { damping: 14, stiffness: 160, mass: 1 },
  });
  const statOp = interpolate(frame, [158, 182], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const a1x = 295 + 190 * arrow1;
  const a2x = 596 + 188 * arrow2;

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      {/* Title */}
      <div style={{ position: 'absolute', top: 120, left: 60, right: 60, opacity: titleOp }}>
        <p style={headline(62, WHITE)}>WHERE YOUR</p>
        <p style={{ ...headline(62, ACCENT), marginTop: 8 }}>DATA GOES</p>
      </div>

      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        {/* Grocery store building */}
        <g transform={`translate(190, 1055) scale(${storeScale}) translate(-190, -1055)`}>
          <rect x="102" y="960" width="176" height="150" rx="6" fill="#3A3A3A" />
          <polygon points="92,960 190,882 288,960" fill="#555555" />
          <rect x="168" y="1056" width="44" height="54" rx="4" fill="#2A2A2A" />
          <rect x="118" y="988" width="38" height="30" rx="3" fill="#5B8DD9" opacity={0.8} />
          <rect x="224" y="988" width="38" height="30" rx="3" fill="#5B8DD9" opacity={0.8} />
          <text x="190" y="1136" textAnchor="middle" fontFamily={FONT} fontSize="21" fill={WHITE}>GROCERY</text>
        </g>

        {/* Arrow 1 */}
        <line
          x1="295" y1="1055"
          x2={a1x} y2="1055"
          stroke={ACCENT} strokeWidth="4" strokeLinecap="round"
        />
        {arrow1 > 0.88 && (
          <polygon
            points={`${a1x},1043 ${a1x + 20},1055 ${a1x},1067`}
            fill={ACCENT}
          />
        )}
        <text
          x="390" y="1032"
          textAnchor="middle"
          fontFamily={FONT_BODY}
          fontSize="26"
          fill={ACCENT}
          opacity={arrow1}
        >
          DATA
        </text>

        {/* Data broker (person) */}
        <g transform={`translate(540, 1055) scale(${brokerScale}) translate(-540, -1055)`}>
          <circle cx="540" cy="956" r="54" fill="#555555" />
          <rect x="492" y="1008" width="96" height="112" rx="14" fill="#555555" />
          <text x="540" y="1148" textAnchor="middle" fontFamily={FONT} fontSize="21" fill={WHITE}>DATA</text>
          <text x="540" y="1172" textAnchor="middle" fontFamily={FONT} fontSize="21" fill={WHITE}>BROKER</text>
        </g>

        {/* Arrow 2 */}
        <line
          x1="596" y1="1055"
          x2={a2x} y2="1055"
          stroke={ACCENT} strokeWidth="4" strokeLinecap="round"
        />
        {arrow2 > 0.88 && (
          <polygon
            points={`${a2x},1043 ${a2x + 20},1055 ${a2x},1067`}
            fill={ACCENT}
          />
        )}
        <text
          x="690" y="1032"
          textAnchor="middle"
          fontFamily={FONT_BODY}
          fontSize="26"
          fill={ACCENT}
          opacity={arrow2}
        >
          SOLD
        </text>

        {/* Insurance building */}
        <g transform={`translate(890, 1055) scale(${insurerScale}) translate(-890, -1055)`}>
          <rect x="802" y="960" width="176" height="150" rx="6" fill="#3A3A3A" />
          <polygon points="792,960 890,882 988,960" fill="#555555" />
          <rect x="868" y="1056" width="44" height="54" rx="4" fill="#2A2A2A" />
          <rect x="818" y="988" width="38" height="30" rx="3" fill="#5B8DD9" opacity={0.8} />
          <rect x="924" y="988" width="38" height="30" rx="3" fill="#5B8DD9" opacity={0.8} />
          <text x="890" y="1136" textAnchor="middle" fontFamily={FONT} fontSize="21" fill={WHITE}>INSURER</text>
        </g>

        {/* Stat overlay */}
        <g opacity={statOp}>
          <rect x="80" y="1240" width="920" height="124" rx="14" fill="#2A2A2A" />
          <text
            x="540" y="1296"
            textAnchor="middle"
            fontFamily={FONT}
            fontSize="32"
            fill={WHITE}
          >
            MOST MAJOR GROCERY CHAINS
          </text>
          <text
            x="540" y="1337"
            textAnchor="middle"
            fontFamily={FONT}
            fontSize="32"
            fill={ACCENT}
          >
            SELL YOUR PURCHASE DATA
          </text>
        </g>
      </svg>
    </FadeScene>
  );
};
// SCENE3_END

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [10, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardX = interpolate(frame, [22, 58], [280, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const premiumVal = Math.round(
    interpolate(frame, [65, 165], [280, 418], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  const annotationOp = interpolate(frame, [105, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const noteOp = interpolate(frame, [158, 182], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      {/* Title */}
      <div style={{ position: 'absolute', top: 120, left: 60, right: 60, opacity: titleOp }}>
        <p style={headline(62, BLACK)}>YOUR GROCERIES</p>
        <p style={{ ...headline(62, ACCENT), marginTop: 8 }}>SET YOUR RATE</p>
      </div>

      {/* Insurance card */}
      <div
        style={{
          position: 'absolute',
          top: 450,
          left: 90,
          right: 90,
          transform: `translateX(${cardX}px)`,
          background: 'white',
          borderRadius: 24,
          padding: '44px 52px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        }}
      >
        {/* Shield */}
        <svg
          viewBox="0 0 80 80"
          width={80}
          height={80}
          style={{ display: 'block', margin: '0 auto 22px' }}
        >
          <path
            d="M40 8 L70 22 L70 48 Q70 64 40 74 Q10 64 10 48 L10 22 Z"
            fill="#EEEEEE"
            stroke={ACCENT}
            strokeWidth="3"
          />
          <path
            d="M28 42 L36 50 L54 32"
            stroke={ACCENT}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 30,
            color: '#888888',
            textAlign: 'center',
            margin: '0 0 14px',
            letterSpacing: '0.08em',
          }}
        >
          MONTHLY PREMIUM
        </p>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 102,
            color: ACCENT,
            textAlign: 'center',
            margin: 0,
            letterSpacing: '0.04em',
          }}
        >
          ${premiumVal}
        </p>
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 28,
            color: '#888888',
            textAlign: 'center',
            margin: '8px 0 0',
          }}
        >
          per month
        </p>
      </div>

      {/* Annotation */}
      <div
        style={{
          position: 'absolute',
          top: 840,
          right: 100,
          opacity: annotationOp,
        }}
      >
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 32,
            color: ACCENT,
            margin: 0,
            textAlign: 'right',
            lineHeight: 1.3,
          }}
        >
          ← GROCERY DATA
          {'\n'}RAISED THIS
        </p>
      </div>

      {/* Bottom note */}
      <div
        style={{
          position: 'absolute',
          bottom: 170,
          left: 60,
          right: 60,
          opacity: noteOp,
        }}
      >
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 40,
            color: '#444444',
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          {"You'll never know why\nyour rate quietly went up."}
        </p>
      </div>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [10, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tilt = interpolate(frame, [62, 115], [0, 20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const labelsOp = interpolate(frame, [115, 142], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaOp = interpolate(frame, [158, 182], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tiltRad = (tilt * Math.PI) / 180;
  const beamHalf = 300;
  const pivotX = 540;
  const pivotY = 1050;
  const chainLen = 110;

  const leftEndX = pivotX - beamHalf * Math.cos(tiltRad);
  const leftEndY = pivotY + beamHalf * Math.sin(tiltRad);
  const rightEndX = pivotX + beamHalf * Math.cos(tiltRad);
  const rightEndY = pivotY - beamHalf * Math.sin(tiltRad);

  const leftPanCX = leftEndX;
  const leftPanCY = leftEndY + chainLen;
  const rightPanCX = rightEndX;
  const rightPanCY = rightEndY + chainLen;

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      {/* Title */}
      <div style={{ position: 'absolute', top: 120, left: 60, right: 60, opacity: titleOp }}>
        <p style={headline(62, WHITE)}>THE REAL</p>
        <p style={{ ...headline(62, ACCENT), marginTop: 8 }}>MATH</p>
      </div>

      <svg
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      >
        {/* Post */}
        <rect x="528" y="1050" width="24" height="230" rx="6" fill="#555555" />
        <ellipse cx="540" cy="1280" rx="80" ry="16" fill="#444444" />
        <circle cx="540" cy="1050" r="13" fill="#888888" />

        {/* Rotating beam */}
        <g transform={`rotate(${tilt}, ${pivotX}, ${pivotY})`}>
          <rect
            x={pivotX - beamHalf - 10}
            y={pivotY - 12}
            width={beamHalf * 2 + 20}
            height={24}
            rx="8"
            fill="#777777"
          />
        </g>

        {/* Left chain */}
        <line
          x1={leftEndX}
          y1={leftEndY}
          x2={leftPanCX}
          y2={leftPanCY - 20}
          stroke="#888888"
          strokeWidth="3"
        />
        {/* Left pan */}
        <ellipse cx={leftPanCX} cy={leftPanCY} rx={96} ry={15} fill="#888888" />
        <path
          d={`M ${leftPanCX - 96} ${leftPanCY} L ${leftPanCX - 106} ${leftPanCY + 52} L ${leftPanCX + 106} ${leftPanCY + 52} L ${leftPanCX + 96} ${leftPanCY}`}
          fill="#777777"
        />

        {/* Left pan labels */}
        <text
          x={leftPanCX}
          y={leftPanCY + 44}
          textAnchor="middle"
          fontFamily={FONT}
          fontSize="46"
          fill={ACCENT}
          opacity={labelsOp}
        >
          $312
        </text>
        <text
          x={leftPanCX}
          y={leftPanCY + 90}
          textAnchor="middle"
          fontFamily={FONT_BODY}
          fontSize="24"
          fill={WHITE}
          opacity={labelsOp}
        >
          DATA VALUE/YR
        </text>

        {/* Right chain */}
        <line
          x1={rightEndX}
          y1={rightEndY}
          x2={rightPanCX}
          y2={rightPanCY - 20}
          stroke="#888888"
          strokeWidth="3"
        />
        {/* Right pan */}
        <ellipse cx={rightPanCX} cy={rightPanCY} rx={96} ry={15} fill="#666666" />
        <path
          d={`M ${rightPanCX - 96} ${rightPanCY} L ${rightPanCX - 106} ${rightPanCY + 52} L ${rightPanCX + 106} ${rightPanCY + 52} L ${rightPanCX + 96} ${rightPanCY}`}
          fill="#555555"
        />

        {/* Right pan labels */}
        <text
          x={rightPanCX}
          y={rightPanCY + 44}
          textAnchor="middle"
          fontFamily={FONT}
          fontSize="46"
          fill={WHITE}
          opacity={labelsOp}
        >
          $60
        </text>
        <text
          x={rightPanCX}
          y={rightPanCY + 90}
          textAnchor="middle"
          fontFamily={FONT_BODY}
          fontSize="24"
          fill="rgba(245,245,245,0.6)"
          opacity={labelsOp}
        >
          YOUR SAVINGS/YR
        </text>
      </svg>

      {/* CTA text */}
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: 60,
          right: 60,
          opacity: ctaOp,
        }}
      >
        <p
          style={{
            fontFamily: FONT,
            fontSize: 54,
            color: ACCENT,
            textAlign: 'center',
            margin: 0,
            letterSpacing: '0.07em',
          }}
        >
          5-TO-1 RIPOFF
        </p>
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 38,
            color: 'rgba(245,245,245,0.82)',
            textAlign: 'center',
            margin: '16px 0 0',
            lineHeight: 1.4,
          }}
        >
          {'You give $312 in data.\nYou get $60 in coupons.'}
        </p>
      </div>
    </FadeScene>
  );
};
// SCENE5_END

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [10, 36], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const formOp = interpolate(frame, [32, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const formY = interpolate(frame, [32, 62], [38, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const emailFull = 'fakename@temp-mail.com';
  const typedCount = Math.floor(
    interpolate(frame, [72, 155], [0, emailFull.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const typedEmail = emailFull.slice(0, typedCount);
  const showCursor = typedCount < emailFull.length;

  const shieldScale = spring({
    frame: frame - 158,
    fps: 30,
    config: { damping: 12, stiffness: 180, mass: 1 },
  });
  const ctaOp = interpolate(frame, [168, 192], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      {/* Title */}
      <div style={{ position: 'absolute', top: 120, left: 60, right: 60, opacity: titleOp }}>
        <p style={headline(62, BLACK)}>HOW TO</p>
        <p style={{ ...headline(62, ACCENT), marginTop: 8 }}>PROTECT</p>
        <p style={{ ...headline(62, BLACK), marginTop: 8 }}>YOURSELF</p>
      </div>

      {/* Form card */}
      <div
        style={{
          position: 'absolute',
          top: 480,
          left: 86,
          right: 86,
          opacity: formOp,
          transform: `translateY(${formY}px)`,
          background: 'white',
          borderRadius: 20,
          padding: '34px 42px',
          boxShadow: '0 6px 24px rgba(0,0,0,0.10)',
        }}
      >
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 28,
            color: '#888888',
            margin: '0 0 20px',
            letterSpacing: '0.07em',
          }}
        >
          LOYALTY CARD SIGNUP
        </p>

        {/* Name field */}
        <div style={{ marginBottom: 18 }}>
          <p style={{ fontFamily: FONT_BODY, fontSize: 24, color: '#888888', margin: '0 0 8px' }}>
            Name
          </p>
          <div
            style={{
              background: '#F5F5F5',
              borderRadius: 10,
              padding: '12px 16px',
            }}
          >
            <p style={{ fontFamily: FONT_BODY, fontSize: 32, color: BLACK, margin: 0 }}>
              John Smith
            </p>
          </div>
        </div>

        {/* Email field */}
        <div>
          <p
            style={{
              fontFamily: FONT_BODY,
              fontSize: 24,
              color: ACCENT,
              margin: '0 0 8px',
              fontWeight: 'bold',
              letterSpacing: '0.04em',
            }}
          >
            Email ← USE A FAKE ONE
          </p>
          <div
            style={{
              background: '#FFF3F3',
              borderRadius: 10,
              padding: '12px 16px',
              border: `2px solid ${ACCENT}`,
            }}
          >
            <p
              style={{
                fontFamily: FONT_BODY,
                fontSize: 30,
                color: ACCENT,
                margin: 0,
              }}
            >
              {typedEmail}
              {showCursor ? '|' : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Shield */}
      <div
        style={{
          position: 'absolute',
          top: 990,
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          transform: `scale(${shieldScale})`,
        }}
      >
        <svg viewBox="0 0 120 120" width={120} height={120}>
          <path
            d="M60 10 L100 28 L100 60 Q100 86 60 100 Q20 86 20 60 L20 28 Z"
            fill={ACCENT}
          />
          <path
            d="M42 60 L54 72 L80 46"
            stroke="white"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 42,
            color: ACCENT,
            margin: '10px 0 0',
            letterSpacing: '0.08em',
          }}
        >
          PROTECTED
        </p>
      </div>

      {/* CTA */}
      <div
        style={{
          position: 'absolute',
          bottom: 130,
          left: 60,
          right: 60,
          opacity: ctaOp,
        }}
      >
        <p
          style={{
            fontFamily: FONT_BODY,
            fontSize: 40,
            color: '#444444',
            textAlign: 'center',
            margin: 0,
            lineHeight: 1.4,
          }}
        >
          {'You still get the discounts.\nYour real data stays private.'}
        </p>
        <p
          style={{
            fontFamily: FONT,
            fontSize: 34,
            color: ACCENT,
            textAlign: 'center',
            margin: '20px 0 0',
            letterSpacing: '0.06em',
          }}
        >
          FOLLOW FOR MORE MONEY HACKS
        </p>
      </div>
    </FadeScene>
  );
};

export default function DAILY() {
  return (
    <AbsoluteFill style={{ background: BG_DARK }}>
      <Series>
        <Series.Sequence durationInFrames={225}>
          <Scene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={225}>
          <Scene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={225}>
          <Scene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={225}>
          <Scene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={225}>
          <Scene5 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={225}>
          <Scene6 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
}
