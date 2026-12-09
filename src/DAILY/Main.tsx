import React from 'react';
import {
  AbsoluteFill,
  Series,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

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
  return <AbsoluteFill style={{ background: bg, opacity }}>{children}</AbsoluteFill>;
};

const BILLS = [
  { x: 220, delay: 0 },
  { x: 400, delay: 18 },
  { x: 620, delay: 8 },
  { x: 800, delay: 28 },
  { x: 500, delay: 42 },
];

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const piggyScale = spring({ frame, fps, config: { damping: 14, stiffness: 60 }, from: 0, to: 1 });
  const badgeScale = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 12, stiffness: 80 },
    from: 0,
    to: 1,
  });
  const warnOpacity = interpolate(frame, [70, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill>
        {/* Falling dollar bills */}
        <svg
          width={1080}
          height={1920}
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {BILLS.map((bill, i) => {
            const elapsed = Math.max(0, frame - bill.delay);
            const billY = interpolate(elapsed, [0, 200], [-80, 2100], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const rot = (elapsed * 1.8) % 24 - 12;
            return (
              <g key={i} transform={`translate(${bill.x}, ${billY}) rotate(${rot})`}>
                <rect x={-32} y={-16} width={64} height={32} rx={4} fill="#1a4a1a" opacity={0.6} />
                <text
                  x={0}
                  y={7}
                  textAnchor="middle"
                  fontFamily={FONT}
                  fontSize={22}
                  fill="#6aad6a"
                >
                  $
                </text>
              </g>
            );
          })}
        </svg>

        {/* Piggy bank */}
        <div
          style={{
            position: 'absolute',
            top: 260,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${piggyScale})`,
          }}
        >
          <svg width={420} height={370} viewBox="0 0 420 370">
            <ellipse cx={190} cy={210} rx={158} ry={132} fill="#F4A0A0" />
            <circle cx={315} cy={162} r={76} fill="#F4A0A0" />
            <ellipse cx={298} cy={99} rx={20} ry={28} fill="#F08080" />
            <ellipse cx={362} cy={185} rx={34} ry={26} fill="#E07070" />
            <circle cx={352} cy={183} r={9} fill="#B05050" />
            <circle cx={372} cy={183} r={9} fill="#B05050" />
            <circle cx={326} cy={138} r={10} fill="#333" />
            <circle cx={329} cy={135} r={3} fill="#fff" />
            <rect x={170} y={72} width={52} height={12} rx={6} fill="#B05050" />
            <rect x={68} y={308} width={44} height={50} rx={9} fill="#F08080" />
            <rect x={138} y={312} width={44} height={46} rx={9} fill="#F08080" />
            <rect x={218} y={312} width={44} height={46} rx={9} fill="#F08080" />
            <rect x={288} y={308} width={44} height={50} rx={9} fill="#F08080" />
            <path
              d="M 36 198 Q 8 178 18 152 Q 28 128 44 150"
              stroke="#F08080"
              strokeWidth={9}
              fill="none"
              strokeLinecap="round"
            />
            <line x1={176} y1={128} x2={158} y2={172} stroke={ACCENT} strokeWidth={4} />
            <line x1={200} y1={118} x2={217} y2={163} stroke={ACCENT} strokeWidth={4} />
            <line x1={188} y1={152} x2={172} y2={178} stroke={ACCENT} strokeWidth={3} />
          </svg>
        </div>

        {/* 22 DAYS badge */}
        <div
          style={{
            position: 'absolute',
            top: 730,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${badgeScale})`,
          }}
        >
          <div style={{ background: ACCENT, borderRadius: 24, padding: '28px 72px' }}>
            <p style={{ ...headline(112, WHITE), lineHeight: 1 }}>22 DAYS</p>
            <p style={{ ...headline(34, WHITE), marginTop: 10 }}>UNTIL IT'S GONE</p>
          </div>
        </div>

        {/* Warning text */}
        <div
          style={{
            position: 'absolute',
            bottom: 170,
            left: 60,
            right: 60,
            opacity: warnOpacity,
            textAlign: 'center',
          }}
        >
          <p style={{ ...headline(50, WHITE), lineHeight: 1.3 }}>YOUR MONEY</p>
          <p style={{ ...headline(50, ACCENT), lineHeight: 1.3 }}>VANISHES DEC 31ST</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardScale = spring({ frame, fps, config: { damping: 14, stiffness: 60 }, from: 0, to: 1 });
  const statScale = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 12, stiffness: 80 },
    from: 0,
    to: 1,
  });

  const count = Math.round(
    interpolate(frame, [20, 130], [0, 1037], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill>
        {/* FSA Card */}
        <div
          style={{
            position: 'absolute',
            top: 220,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${cardScale}) rotate(-4deg)`,
          }}
        >
          <svg width={540} height={330} viewBox="0 0 540 330">
            <rect x={0} y={0} width={540} height={330} rx={28} fill="#1a1a2e" />
            <rect x={0} y={70} width={540} height={58} fill="#111" opacity={0.6} />
            <rect x={40} y={106} width={72} height={56} rx={8} fill="#d4a800" />
            <rect x={56} y={106} width={3} height={56} fill="#b08800" />
            <rect x={72} y={106} width={3} height={56} fill="#b08800" />
            <rect x={40} y={125} width={72} height={3} fill="#b08800" />
            <rect x={40} y={141} width={72} height={3} fill="#b08800" />
            <text x={270} y={58} textAnchor="middle" fontFamily={FONT} fontSize={36} fill="#ffffff">
              FSA FLEX CARD
            </text>
            <text x={44} y={220} fontFamily={FONT} fontSize={22} fill="#fff" opacity={0.7}>
              •••• •••• •••• 2024
            </text>
            <text x={44} y={280} fontFamily={FONT} fontSize={18} fill="#aaa">
              HEALTHCARE SPENDING ACCOUNT
            </text>
            <rect x={0} y={304} width={540} height={16} rx={0} fill={ACCENT} />
          </svg>
        </div>

        {/* Counter */}
        <div style={{ position: 'absolute', top: 640, left: 0, right: 0, textAlign: 'center' }}>
          <p style={{ ...headline(30, BLACK), marginBottom: 4 }}>AVERAGE UNSPENT BALANCE</p>
          <p
            style={{
              fontFamily: FONT,
              fontSize: 148,
              color: ACCENT,
              margin: 0,
              lineHeight: 1,
            }}
          >
            ${count.toLocaleString()}
          </p>
        </div>

        {/* $400M stat */}
        <div
          style={{
            position: 'absolute',
            bottom: 180,
            left: 60,
            right: 60,
            transform: `scale(${statScale})`,
          }}
        >
          <div
            style={{
              background: ACCENT,
              borderRadius: 16,
              padding: '24px 40px',
              textAlign: 'center',
            }}
          >
            <p style={{ ...headline(44, WHITE), lineHeight: 1.2 }}>$400 MILLION</p>
            <p style={{ ...headline(26, WHITE), marginTop: 10, opacity: 0.9 }}>
              FORFEITED TO EMPLOYERS EVERY YEAR
            </p>
          </div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerY = interpolate(frame, [0, 20], [-80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const item1Scale = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 12, stiffness: 90 },
    from: 0,
    to: 1,
  });
  const item2Scale = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 12, stiffness: 90 },
    from: 0,
    to: 1,
  });
  const item3Scale = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 12, stiffness: 90 },
    from: 0,
    to: 1,
  });

  const itemScales = [item1Scale, item2Scale, item3Scale];
  const itemLabels = ['GLASSES & CONTACTS', 'DENTAL & VISION', 'MASSAGE THERAPY'];
  const itemSubs = [
    'Order online — arrives before Dec 31',
    'Book a last-minute cleaning this week',
    'Prescription required — ask your doctor',
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill>
        <div
          style={{
            position: 'absolute',
            top: 110,
            left: 0,
            right: 0,
            transform: `translateY(${headerY}px)`,
            textAlign: 'center',
          }}
        >
          <p style={{ ...headline(44, WHITE), lineHeight: 1.2 }}>FSA PAYS FOR</p>
          <p style={{ ...headline(44, ACCENT), lineHeight: 1.2 }}>MORE THAN YOU THINK</p>
        </div>

        <div style={{ position: 'absolute', top: 320, left: 60, right: 60 }}>
          {/* Item 1: Eyeglasses */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 72,
              transform: `scale(${itemScales[0]})`,
              transformOrigin: 'left center',
            }}
          >
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: '50%',
                background: ACCENT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span style={{ fontFamily: FONT, fontSize: 38, color: WHITE }}>1</span>
            </div>
            <div style={{ marginLeft: 24, flexShrink: 0 }}>
              <svg width={130} height={72} viewBox="0 0 130 72">
                <circle cx={30} cy={36} r={26} fill="none" stroke={WHITE} strokeWidth={6} />
                <circle cx={100} cy={36} r={26} fill="none" stroke={WHITE} strokeWidth={6} />
                <line x1={56} y1={36} x2={74} y2={36} stroke={WHITE} strokeWidth={6} />
                <line x1={4} y1={28} x2={4} y2={16} stroke={WHITE} strokeWidth={4} />
                <line x1={126} y1={28} x2={126} y2={16} stroke={WHITE} strokeWidth={4} />
              </svg>
            </div>
            <div style={{ marginLeft: 20 }}>
              <p style={{ fontFamily: FONT, fontSize: 34, color: WHITE, margin: 0 }}>
                {itemLabels[0]}
              </p>
              <p style={{ fontFamily: FONT, fontSize: 22, color: '#aaa', margin: '6px 0 0' }}>
                {itemSubs[0]}
              </p>
            </div>
          </div>

          {/* Item 2: Tooth */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: 72,
              transform: `scale(${itemScales[1]})`,
              transformOrigin: 'left center',
            }}
          >
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: '50%',
                background: ACCENT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span style={{ fontFamily: FONT, fontSize: 38, color: WHITE }}>2</span>
            </div>
            <div style={{ marginLeft: 24, flexShrink: 0 }}>
              <svg width={80} height={110} viewBox="0 0 80 110">
                <path
                  d="M 15 22 Q 10 6 20 6 Q 30 6 40 12 Q 50 6 60 6 Q 70 6 65 22 L 60 72 Q 55 92 50 92 Q 45 92 40 72 Q 35 92 30 92 Q 25 92 20 72 Z"
                  fill={WHITE}
                />
                <path
                  d="M 24 92 Q 21 108 17 108"
                  stroke={WHITE}
                  strokeWidth={5}
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M 56 92 Q 59 108 63 108"
                  stroke={WHITE}
                  strokeWidth={5}
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div style={{ marginLeft: 20 }}>
              <p style={{ fontFamily: FONT, fontSize: 34, color: WHITE, margin: 0 }}>
                {itemLabels[1]}
              </p>
              <p style={{ fontFamily: FONT, fontSize: 22, color: '#aaa', margin: '6px 0 0' }}>
                {itemSubs[1]}
              </p>
            </div>
          </div>

          {/* Item 3: Massage person */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              transform: `scale(${itemScales[2]})`,
              transformOrigin: 'left center',
            }}
          >
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: '50%',
                background: ACCENT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span style={{ fontFamily: FONT, fontSize: 38, color: WHITE }}>3</span>
            </div>
            <div style={{ marginLeft: 24, flexShrink: 0 }}>
              <svg width={150} height={90} viewBox="0 0 150 90">
                <rect x={10} y={56} width={130} height={12} rx={4} fill={WHITE} opacity={0.7} />
                <rect x={18} y={68} width={9} height={22} rx={3} fill={WHITE} opacity={0.6} />
                <rect x={123} y={68} width={9} height={22} rx={3} fill={WHITE} opacity={0.6} />
                <ellipse cx={75} cy={42} rx={48} ry={14} fill={WHITE} opacity={0.9} />
                <circle cx={28} cy={38} r={16} fill={WHITE} />
                <circle cx={128} cy={30} r={9} fill="#F4A0A0" />
                <circle cx={120} cy={38} r={9} fill="#F4A0A0" />
              </svg>
            </div>
            <div style={{ marginLeft: 20 }}>
              <p style={{ fontFamily: FONT, fontSize: 34, color: WHITE, margin: 0 }}>
                {itemLabels[2]}
              </p>
              <p style={{ fontFamily: FONT, fontSize: 22, color: '#aaa', margin: '6px 0 0' }}>
                {itemSubs[2]}
              </p>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const calScale = spring({ frame, fps, config: { damping: 14, stiffness: 60 }, from: 0, to: 1 });
  const lockScale = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: { damping: 12, stiffness: 80 },
    from: 0,
    to: 1,
  });
  const statOpacity = interpolate(frame, [80, 105], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const statY = interpolate(frame, [80, 105], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const clockRad = interpolate(frame, [0, 225], [0, 2 * Math.PI * 1.1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const CAL_DAYS: number[] = [];
  for (let d = 1; d <= 30; d++) {
    CAL_DAYS.push(d);
  }

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill>
        {/* Calendar */}
        <div
          style={{
            position: 'absolute',
            top: 220,
            left: 50,
            transform: `scale(${calScale})`,
            transformOrigin: 'top left',
          }}
        >
          <svg width={430} height={460} viewBox="0 0 430 460">
            <rect x={0} y={30} width={430} height={430} rx={18} fill={BLACK} />
            <rect x={0} y={30} width={430} height={76} rx={18} fill={ACCENT} />
            <rect x={0} y={82} width={430} height={24} fill={ACCENT} />
            <text x={215} y={80} textAnchor="middle" fontFamily={FONT} fontSize={30} fill={WHITE}>
              DECEMBER 2026
            </text>
            {CAL_DAYS.map((d, idx) => {
              const col = idx % 7;
              const row = Math.floor(idx / 7);
              const cx = 36 + col * 58;
              const cy = 168 + row * 58;
              const isPast = d <= 9;
              return (
                <text
                  key={d}
                  x={cx}
                  y={cy}
                  fontFamily={FONT}
                  fontSize={22}
                  fill={isPast ? '#555' : '#ccc'}
                >
                  {d}
                </text>
              );
            })}
            <circle cx={378} cy={400} r={36} fill={ACCENT} />
            <text x={378} y={412} textAnchor="middle" fontFamily={FONT} fontSize={34} fill={WHITE}>
              31
            </text>
            <circle cx={398} cy={48} r={22} fill="none" stroke={WHITE} strokeWidth={3} />
            <line
              x1={398}
              y1={48}
              x2={398 + 13 * Math.sin(clockRad)}
              y2={48 - 13 * Math.cos(clockRad)}
              stroke={WHITE}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Piggy bank with padlock */}
        <div
          style={{
            position: 'absolute',
            top: 240,
            right: 40,
            transform: `scale(${lockScale})`,
            transformOrigin: 'top right',
          }}
        >
          <svg width={350} height={360} viewBox="0 0 350 360">
            <ellipse cx={165} cy={200} rx={132} ry={116} fill="#F4A0A0" opacity={0.75} />
            <circle cx={268} cy={155} r={68} fill="#F4A0A0" opacity={0.75} />
            <ellipse cx={254} cy={97} rx={18} ry={25} fill="#F08080" opacity={0.75} />
            <ellipse cx={313} cy={173} rx={30} ry={22} fill="#E07070" opacity={0.75} />
            <circle cx={278} cy={130} r={8} fill="#333" />
            <rect x={62} y={280} width={38} height={44} rx={8} fill="#F08080" opacity={0.75} />
            <rect x={120} y={284} width={38} height={40} rx={8} fill="#F08080" opacity={0.75} />
            <rect x={192} y={284} width={38} height={40} rx={8} fill="#F08080" opacity={0.75} />
            <rect x={250} y={280} width={38} height={44} rx={8} fill="#F08080" opacity={0.75} />
            {/* Padlock */}
            <rect x={118} y={148} width={96} height={84} rx={13} fill="#FFD700" />
            <path
              d="M 136 148 Q 136 100 166 100 Q 196 100 196 148"
              stroke="#FFD700"
              strokeWidth={17}
              fill="none"
            />
            <circle cx={166} cy={182} r={13} fill="#B8860B" />
            <rect x={160} y={182} width={12} height={22} rx={5} fill="#B8860B" />
          </svg>
        </div>

        {/* 55% stat */}
        <div
          style={{
            position: 'absolute',
            bottom: 160,
            left: 60,
            right: 60,
            opacity: statOpacity,
            transform: `translateY(${statY}px)`,
          }}
        >
          <div
            style={{
              background: BLACK,
              borderRadius: 16,
              padding: '28px 40px',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: FONT,
                fontSize: 108,
                color: ACCENT,
                margin: 0,
                lineHeight: 1,
              }}
            >
              55%
            </p>
            <p style={{ ...headline(28, WHITE), marginTop: 10 }}>
              OF FSA ACCOUNTS HAVE LEFTOVER MONEY
            </p>
            <p style={{ ...headline(22, '#aaa'), marginTop: 8 }}>
              MOST NEVER NOTICE UNTIL IT'S TOO LATE
            </p>
          </div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const personScale = spring({ frame, fps, config: { damping: 14, stiffness: 60 }, from: 0, to: 1 });
  const item1Scale = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 12, stiffness: 80 },
    from: 0,
    to: 1,
  });
  const item2Scale = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: { damping: 12, stiffness: 80 },
    from: 0,
    to: 1,
  });
  const item3Scale = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: { damping: 12, stiffness: 80 },
    from: 0,
    to: 1,
  });
  const ctaOpacity = interpolate(frame, [110, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const itemData = [
    {
      scl: item1Scale,
      label: 'BANDAGES',
      svg: (
        <svg width={100} height={100} viewBox="0 0 100 100">
          <rect x={10} y={35} width={80} height={30} rx={8} fill={WHITE} />
          <rect x={10} y={35} width={30} height={30} rx={4} fill="#FFB3B3" />
          <rect x={60} y={35} width={30} height={30} rx={4} fill="#FFB3B3" />
          <rect x={35} y={40} width={30} height={5} rx={2} fill="#FFB3B3" />
          <rect x={35} y={55} width={30} height={5} rx={2} fill="#FFB3B3" />
          <circle cx={50} cy={50} r={9} fill={WHITE} />
          <rect x={46} y={44} width={8} height={12} rx={2} fill="#B05050" />
          <rect x={43} y={47} width={14} height={6} rx={2} fill="#B05050" />
        </svg>
      ),
    },
    {
      scl: item2Scale,
      label: 'SUNSCREEN',
      svg: (
        <svg width={80} height={110} viewBox="0 0 80 110">
          <rect x={18} y={10} width={44} height={92} rx={12} fill={WHITE} />
          <rect x={24} y={10} width={32} height={18} rx={6} fill="#FFD700" />
          <text x={40} y={62} textAnchor="middle" fontFamily={FONT} fontSize={14} fill={BLACK}>
            SPF
          </text>
          <text x={40} y={80} textAnchor="middle" fontFamily={FONT} fontSize={20} fill={ACCENT}>
            50
          </text>
        </svg>
      ),
    },
    {
      scl: item3Scale,
      label: 'CONTACTS',
      svg: (
        <svg width={90} height={110} viewBox="0 0 90 110">
          <rect x={18} y={5} width={54} height={98} rx={12} fill={WHITE} />
          <rect x={28} y={5} width={34} height={16} rx={6} fill="#B0C4DE" />
          <ellipse cx={45} cy={62} rx={22} ry={30} fill="none" stroke="#3B82F6" strokeWidth={5} />
          <ellipse cx={45} cy={62} rx={12} ry={16} fill="#3B82F6" opacity={0.3} />
        </svg>
      ),
    },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 90, left: 0, right: 0, textAlign: 'center' }}>
          <p style={{ ...headline(52, WHITE), lineHeight: 1.2 }}>SAME-DAY SPENDING</p>
          <p style={{ ...headline(52, ACCENT), lineHeight: 1.2 }}>IS TOTALLY LEGAL</p>
        </div>

        {/* Person at laptop */}
        <div
          style={{
            position: 'absolute',
            top: 320,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${personScale})`,
          }}
        >
          <svg width={380} height={300} viewBox="0 0 380 300">
            <rect x={30} y={244} width={320} height={14} rx={6} fill="#444" />
            <rect x={80} y={194} width={220} height={12} rx={4} fill="#666" />
            <rect x={90} y={80} width={200} height={120} rx={8} fill="#1a1a2e" />
            <rect x={94} y={84} width={192} height={112} rx={6} fill="#1E3A5F" />
            <rect x={100} y={90} width={180} height={18} rx={4} fill={ACCENT} />
            <rect x={100} y={114} width={120} height={10} rx={3} fill="#888" />
            <rect x={100} y={130} width={100} height={10} rx={3} fill="#888" />
            <rect x={100} y={150} width={80} height={22} rx={8} fill={ACCENT} />
            <text x={140} y={166} textAnchor="middle" fontFamily={FONT} fontSize={12} fill={WHITE}>
              ORDER
            </text>
            <rect x={160} y={192} width={60} height={8} rx={4} fill="#555" />
            <circle cx={190} cy={40} r={35} fill="#888" />
            <ellipse cx={190} cy={120} rx={40} ry={36} fill="#666" />
            <line
              x1={150}
              y1={106}
              x2={102}
              y2={152}
              stroke="#666"
              strokeWidth={18}
              strokeLinecap="round"
            />
            <line
              x1={230}
              y1={106}
              x2={278}
              y2={152}
              stroke="#666"
              strokeWidth={18}
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Drugstore items */}
        <div
          style={{
            position: 'absolute',
            top: 724,
            left: 60,
            right: 60,
            display: 'flex',
            justifyContent: 'space-around',
          }}
        >
          {itemData.map((item, i) => (
            <div
              key={i}
              style={{ transform: `scale(${item.scl})`, textAlign: 'center' }}
            >
              {item.svg}
              <p style={{ fontFamily: FONT, fontSize: 22, color: WHITE, margin: '10px 0 0' }}>
                {item.label}
              </p>
              <p style={{ fontFamily: FONT, fontSize: 18, color: ACCENT, margin: '5px 0 0' }}>
                FSA ELIGIBLE
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            position: 'absolute',
            bottom: 140,
            left: 60,
            right: 60,
            opacity: ctaOpacity,
            textAlign: 'center',
          }}
        >
          <p style={{ ...headline(40, '#aaa'), lineHeight: 1.3 }}>DON'T WAIT — SPEND IT</p>
          <p style={{ ...headline(40, ACCENT), lineHeight: 1.3 }}>BEFORE DECEMBER 31ST</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneScale = spring({ frame, fps, config: { damping: 14, stiffness: 60 }, from: 0, to: 1 });
  const ctaOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaY = interpolate(frame, [60, 90], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulseFrame = frame % 60;
  const pulse = interpolate(pulseFrame, [0, 30, 60], [1.0, 1.05, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 90, left: 0, right: 0, textAlign: 'center' }}>
          <p style={{ ...headline(46, BLACK), lineHeight: 1.2 }}>CHECK YOUR BALANCE</p>
          <p style={{ ...headline(46, ACCENT), lineHeight: 1.2 }}>RIGHT NOW</p>
        </div>

        {/* Phone mockup */}
        <div
          style={{
            position: 'absolute',
            top: 290,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            transform: `scale(${phoneScale})`,
          }}
        >
          <svg width={340} height={590} viewBox="0 0 340 590">
            <rect x={0} y={0} width={340} height={590} rx={40} fill="#222" />
            <rect x={8} y={8} width={324} height={574} rx={34} fill="#1a1a2e" />
            <text x={170} y={54} textAnchor="middle" fontFamily={FONT} fontSize={24} fill={WHITE}>
              FSA PORTAL
            </text>
            <rect x={28} y={80} width={284} height={136} rx={16} fill="#222" />
            <text x={170} y={118} textAnchor="middle" fontFamily={FONT} fontSize={18} fill="#aaa">
              AVAILABLE BALANCE
            </text>
            <text x={170} y={192} textAnchor="middle" fontFamily={FONT} fontSize={66} fill={ACCENT}>
              $1,037
            </text>
            <rect x={28} y={234} width={284} height={72} rx={12} fill={ACCENT} />
            <text
              x={170}
              y={264}
              textAnchor="middle"
              fontFamily={FONT}
              fontSize={18}
              fill={WHITE}
            >
              ⚠ EXPIRES DEC 31, 2026
            </text>
            <text
              x={170}
              y={292}
              textAnchor="middle"
              fontFamily={FONT}
              fontSize={16}
              fill={WHITE}
            >
              22 days remaining
            </text>
            <rect x={28} y={324} width={128} height={82} rx={12} fill="#222" />
            <text x={92} y={356} textAnchor="middle" fontFamily={FONT} fontSize={14} fill="#aaa">
              MEDICAL
            </text>
            <text x={92} y={386} textAnchor="middle" fontFamily={FONT} fontSize={26} fill={WHITE}>
              $620
            </text>
            <rect x={184} y={324} width={128} height={82} rx={12} fill="#222" />
            <text x={248} y={356} textAnchor="middle" fontFamily={FONT} fontSize={14} fill="#aaa">
              DENTAL
            </text>
            <text x={248} y={386} textAnchor="middle" fontFamily={FONT} fontSize={26} fill={WHITE}>
              $417
            </text>
            <rect x={40} y={430} width={260} height={62} rx={16} fill={ACCENT} />
            <text
              x={170}
              y={469}
              textAnchor="middle"
              fontFamily={FONT}
              fontSize={26}
              fill={WHITE}
            >
              SPEND NOW →
            </text>
            <rect x={130} y={562} width={80} height={6} rx={3} fill="#555" />
          </svg>
        </div>

        {/* Bottom CTA */}
        <div
          style={{
            position: 'absolute',
            bottom: 110,
            left: 60,
            right: 60,
            opacity: ctaOpacity,
            transform: `translateY(${ctaY}px) scale(${pulse})`,
          }}
        >
          <div
            style={{
              background: ACCENT,
              borderRadius: 20,
              padding: '28px 40px',
              textAlign: 'center',
            }}
          >
            <p style={{ ...headline(44, WHITE), lineHeight: 1.2 }}>22 DAYS LEFT</p>
            <p style={{ ...headline(26, WHITE), marginTop: 10, opacity: 0.9 }}>
              OPEN YOUR BENEFITS APP TODAY
            </p>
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



