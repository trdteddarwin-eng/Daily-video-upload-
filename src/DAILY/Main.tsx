import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const RED = '#EF4444';
const GREEN = '#10B981';
const FONT = '"Arial Black", "Helvetica Neue", Arial, sans-serif';

const headline = (size: number, color: string): React.CSSProperties => ({
  fontFamily: FONT,
  fontSize: size,
  color,
  letterSpacing: '0.15em',
  textTransform: 'uppercase' as const,
  textAlign: 'center' as const,
  margin: 0,
  lineHeight: 1.1,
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

  const titleY = interpolate(frame, [0, 20], [60, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const goal1Op = interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const goal2Op = interpolate(frame, [45, 65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const goal3Op = interpolate(frame, [70, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const x1 = interpolate(frame, [110, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const x2 = interpolate(frame, [125, 155], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const x3 = interpolate(frame, [140, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const statOp = interpolate(frame, [172, 195], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const statScale = spring({ frame: frame - 172, fps: 30, config: { stiffness: 180, damping: 18 } });

  const goalItems = [
    { label: 'SAVE MORE', op: goal1Op, xProg: x1 },
    { label: 'SPEND LESS', op: goal2Op, xProg: x2 },
    { label: 'INVEST MONTHLY', op: goal3Op, xProg: x3 },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <div style={{ position: 'absolute', top: 120 + titleY, left: 0, right: 0, textAlign: 'center' }}>
        <p style={headline(56, ACCENT)}>2027 GOALS</p>
      </div>

      <svg width={800} height={760} viewBox="0 0 800 760"
        style={{ position: 'absolute', top: 240, left: 140 }}>
        <rect x={40} y={40} width={720} height={700} rx={24} fill="#1E1E1E" stroke={ACCENT} strokeWidth={3} />
        {Array.from({ length: Math.max(0, Math.floor(6)) }).map((_, i) => (
          <circle key={i} cx={400} cy={72 + i * 22} r={7} fill="none" stroke={ACCENT} strokeWidth={2.5} />
        ))}
        {Array.from({ length: Math.max(0, Math.floor(7)) }).map((_, i) => (
          <line key={i} x1={80} y1={180 + i * 70} x2={720} y2={180 + i * 70} stroke="#2A2A2A" strokeWidth={1.5} />
        ))}
      </svg>

      {goalItems.map(({ label, op, xProg }, idx) => (
        <div key={label} style={{ position: 'absolute', top: 490 + idx * 130, left: 0, right: 0, opacity: op }}>
          <p style={headline(50, WHITE)}>{label}</p>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: 290,
            width: 500 * xProg,
            height: 6,
            background: RED,
            transform: 'translateY(-50%)',
            borderRadius: 3,
          }} />
        </div>
      ))}

      <div style={{
        position: 'absolute',
        bottom: 180,
        left: 0,
        right: 0,
        textAlign: 'center',
        opacity: statOp,
        transform: `scale(${statScale})`,
      }}>
        <p style={headline(100, RED)}>80%</p>
        <p style={headline(38, WHITE)}>QUIT BY FEBRUARY</p>
      </div>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const enterScale = spring({ frame, fps: 30, config: { stiffness: 120, damping: 20 } });
  const barProgress = interpolate(frame, [30, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labelOp = interpolate(frame, [70, 95], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const statScale = spring({ frame: frame - 120, fps: 30, config: { stiffness: 200, damping: 15 } });
  const statOp = interpolate(frame, [120, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <div style={{ position: 'absolute', top: 130, left: 0, right: 0, textAlign: 'center', opacity: titleOp }}>
        <p style={headline(44, BLACK)}>THE AVOIDANCE TRAP</p>
      </div>

      {/* AVOID column */}
      <div style={{
        position: 'absolute',
        top: 320,
        left: 60,
        width: 440,
        textAlign: 'center',
        transform: `scale(${enterScale})`,
        transformOrigin: 'center top',
      }}>
        <svg width={180} height={180} viewBox="0 0 180 180" style={{ display: 'block', margin: '0 auto' }}>
          <ellipse cx={90} cy={90} rx={82} ry={72} fill="none" stroke={RED} strokeWidth={4} />
          <path d="M 25 90 Q 55 55 90 90 Q 125 125 155 90" fill="none" stroke={RED} strokeWidth={3} strokeDasharray="8 4" />
          <path d="M 38 62 Q 64 80 90 62 Q 116 44 142 62" fill="none" stroke={RED} strokeWidth={2} strokeDasharray="6 3" />
          <line x1={60} y1={118} x2={120} y2={158} stroke={RED} strokeWidth={6} strokeLinecap="round" />
          <line x1={120} y1={118} x2={60} y2={158} stroke={RED} strokeWidth={6} strokeLinecap="round" />
        </svg>
        <p style={{ ...headline(42, RED), marginTop: 16 }}>AVOID</p>
        <p style={{ fontFamily: FONT, fontSize: 30, color: '#555', textAlign: 'center', margin: '8px 0 0' }}>STOP SPENDING</p>
        <div style={{ background: '#DDD', height: 22, borderRadius: 11, width: 300, margin: '24px auto 0' }}>
          <div style={{ background: RED, height: 22, borderRadius: 11, width: `${barProgress * 100}%` }} />
        </div>
        <p style={{ ...headline(26, RED), marginTop: 12, opacity: labelOp }}>3× FASTER FAILURE</p>
      </div>

      {/* APPROACH column */}
      <div style={{
        position: 'absolute',
        top: 320,
        right: 60,
        width: 440,
        textAlign: 'center',
        transform: `scale(${enterScale})`,
        transformOrigin: 'center top',
      }}>
        <svg width={180} height={180} viewBox="0 0 180 180" style={{ display: 'block', margin: '0 auto' }}>
          <ellipse cx={90} cy={90} rx={82} ry={72} fill="none" stroke={GREEN} strokeWidth={4} />
          <path d="M 25 90 Q 55 55 90 90 Q 125 125 155 90" fill="none" stroke={GREEN} strokeWidth={3} />
          <path d="M 38 62 Q 64 80 90 62 Q 116 44 142 62" fill="none" stroke={GREEN} strokeWidth={2} />
          <polyline points="55,138 78,162 128,112" fill="none" stroke={GREEN} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p style={{ ...headline(42, GREEN), marginTop: 16 }}>APPROACH</p>
        <p style={{ fontFamily: FONT, fontSize: 30, color: '#555', textAlign: 'center', margin: '8px 0 0' }}>START SAVING</p>
        <div style={{ background: '#DDD', height: 22, borderRadius: 11, width: 300, margin: '24px auto 0' }}>
          <div style={{ background: GREEN, height: 22, borderRadius: 11, width: `${barProgress * 33}%` }} />
        </div>
        <p style={{ ...headline(26, GREEN), marginTop: 12, opacity: labelOp }}>WORKS 3× BETTER</p>
      </div>

      <div style={{
        position: 'absolute',
        bottom: 160,
        left: 0,
        right: 0,
        textAlign: 'center',
        opacity: statOp,
        transform: `scale(${statScale})`,
      }}>
        <p style={headline(44, BLACK)}>DEPRIVATION KILLS GOALS</p>
      </div>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const barWidth = interpolate(frame, [20, 100], [0, 90], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const gapOp = interpolate(frame, [100, 125], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const labelScale = spring({ frame: frame - 95, fps: 30, config: { stiffness: 200, damping: 20 } });
  const personOp = interpolate(frame, [115, 145], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bottomOp = interpolate(frame, [155, 185], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <div style={{ position: 'absolute', top: 130, left: 0, right: 0, textAlign: 'center', opacity: titleOp }}>
        <p style={headline(44, WHITE)}>THE $50 FAILURE TRAP</p>
      </div>

      <div style={{ position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center' }}>
        <p style={headline(36, ACCENT)}>MONTHLY SAVINGS GOAL: $500</p>
      </div>

      <div style={{ position: 'absolute', top: 430, left: 100, right: 100 }}>
        <div style={{ background: '#2A2A2A', height: 80, borderRadius: 40, overflow: 'hidden', position: 'relative' }}>
          <div style={{ background: GREEN, height: 80, borderRadius: 40, width: `${barWidth}%` }} />
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: `${10 * gapOp}%`,
            height: 80,
            background: RED,
            opacity: 0.75,
          }} />
        </div>

        <div style={{
          position: 'absolute',
          left: `${barWidth}%`,
          top: 92,
          transform: `translateX(-50%) scale(${labelScale})`,
          textAlign: 'center',
        }}>
          <p style={headline(50, GREEN)}>$450</p>
          <p style={headline(26, GREEN)}>ACTUAL</p>
        </div>

        <div style={{ position: 'absolute', right: 0, top: 92, textAlign: 'center', opacity: gapOp }}>
          <p style={headline(50, RED)}>$500</p>
          <p style={headline(26, RED)}>GOAL</p>
        </div>
      </div>

      <svg width={160} height={280} viewBox="0 0 160 280"
        style={{ position: 'absolute', top: 820, left: '50%', transform: 'translateX(-50%)', opacity: personOp }}>
        <circle cx={80} cy={50} r={42} fill={WHITE} />
        <rect x={36} y={96} width={88} height={110} rx={16} fill={WHITE} />
        <line x1={36} y1={112} x2={8} y2={175} stroke={WHITE} strokeWidth={18} strokeLinecap="round" />
        <line x1={124} y1={112} x2={152} y2={175} stroke={WHITE} strokeWidth={18} strokeLinecap="round" />
        <line x1={62} y1={206} x2={50} y2={278} stroke={WHITE} strokeWidth={18} strokeLinecap="round" />
        <line x1={98} y1={206} x2={110} y2={278} stroke={WHITE} strokeWidth={18} strokeLinecap="round" />
        <path d="M 55 62 Q 80 52 105 62" fill="none" stroke={BG_DARK} strokeWidth={4} strokeLinecap="round" />
      </svg>

      <div style={{ position: 'absolute', bottom: 160, left: 0, right: 0, textAlign: 'center', opacity: bottomOp }}>
        <p style={headline(36, RED)}>$50 SHORT = GIVE UP ENTIRELY</p>
        <p style={{ ...headline(28, '#AAA'), marginTop: 16 }}>THAT COSTS $3,200/YEAR</p>
      </div>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const personScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 18 } });
  const label1Op = interpolate(frame, [30, 50, 110, 130], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const label2Op = interpolate(frame, [140, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const badgeScale = spring({ frame: frame - 150, fps: 30, config: { stiffness: 200, damping: 15 } });
  const badgeOp = interpolate(frame, [150, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glowOp = interpolate(frame, [140, 165], [0, 0.35], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <div style={{ position: 'absolute', top: 130, left: 0, right: 0, textAlign: 'center', opacity: titleOp }}>
        <p style={headline(44, BLACK)}>IDENTITY BEATS GOALS</p>
      </div>

      <div style={{
        position: 'absolute',
        top: 340,
        left: '50%',
        transform: `translateX(-50%) scale(${personScale})`,
      }}>
        <svg width={240} height={360} viewBox="0 0 240 360">
          <ellipse cx={120} cy={160} rx={112} ry={172} fill={ACCENT} opacity={glowOp} />
          <circle cx={120} cy={60} r={55} fill={BLACK} />
          <rect x={55} y={118} width={110} height={130} rx={20} fill={BLACK} />
          <line x1={55} y1={138} x2={12} y2={102} stroke={BLACK} strokeWidth={22} strokeLinecap="round" />
          <line x1={185} y1={138} x2={228} y2={102} stroke={BLACK} strokeWidth={22} strokeLinecap="round" />
          <line x1={88} y1={248} x2={72} y2={358} stroke={BLACK} strokeWidth={22} strokeLinecap="round" />
          <line x1={152} y1={248} x2={168} y2={358} stroke={BLACK} strokeWidth={22} strokeLinecap="round" />
        </svg>
      </div>

      <div style={{ position: 'absolute', top: 760, left: 0, right: 0, textAlign: 'center', opacity: label1Op }}>
        <p style={headline(52, '#888')}>GOAL SETTER</p>
      </div>

      <div style={{ position: 'absolute', top: 760, left: 0, right: 0, textAlign: 'center', opacity: label2Op }}>
        <p style={headline(52, ACCENT)}>AUTOMATOR</p>
      </div>

      <div style={{
        position: 'absolute',
        top: 900,
        left: '50%',
        transform: `translateX(-50%) scale(${badgeScale})`,
        opacity: badgeOp,
        textAlign: 'center',
        whiteSpace: 'nowrap',
      }}>
        <div style={{
          background: ACCENT,
          borderRadius: 24,
          padding: '20px 44px',
          display: 'inline-block',
        }}>
          <p style={headline(60, BLACK)}>2.5×</p>
          <p style={{ ...headline(28, BLACK), marginTop: 8 }}>MORE LIKELY TO SUCCEED</p>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 130, left: 60, right: 60, textAlign: 'center', opacity: badgeOp }}>
        <p style={{ fontFamily: FONT, fontSize: 32, color: '#555', textAlign: 'center', margin: 0, lineHeight: 1.3 }}>
          "I'm a person who automates savings"
        </p>
      </div>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const piggyScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 20 } });
  const counterVal = Math.round(interpolate(frame, [30, 165], [0, 3200], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const statOp = interpolate(frame, [165, 190], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const coinData = [
    { startFrame: 40, x: 475, angle: -15 },
    { startFrame: 58, x: 525, angle: 10 },
    { startFrame: 76, x: 452, angle: -20 },
    { startFrame: 94, x: 548, angle: 6 },
    { startFrame: 112, x: 490, angle: -8 },
  ];

  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <div style={{ position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center', opacity: titleOp }}>
        <p style={headline(44, WHITE)}>THE COST OF GIVING UP</p>
      </div>

      <svg width={500} height={500} viewBox="0 0 500 500"
        style={{ position: 'absolute', top: 270, left: 290, transform: `scale(${piggyScale})`, transformOrigin: 'center center' }}>
        <ellipse cx={220} cy={280} rx={170} ry={140} fill={ACCENT} />
        <circle cx={370} cy={238} r={90} fill={ACCENT} />
        <ellipse cx={350} cy={153} rx={28} ry={20} fill="#D97706" />
        <circle cx={408} cy={216} r={12} fill={BLACK} />
        <circle cx={412} cy={212} r={4} fill={WHITE} />
        <ellipse cx={440} cy={258} rx={28} ry={20} fill="#D97706" />
        <circle cx={432} cy={258} r={6} fill={BLACK} />
        <circle cx={448} cy={258} r={6} fill={BLACK} />
        <rect x={170} y={128} width={80} height={14} rx={7} fill={BLACK} />
        <rect x={96} y={396} width={40} height={70} rx={12} fill="#D97706" />
        <rect x={158} y={396} width={40} height={70} rx={12} fill="#D97706" />
        <rect x={240} y={396} width={40} height={70} rx={12} fill="#D97706" />
        <rect x={302} y={396} width={40} height={70} rx={12} fill="#D97706" />
        <path d="M 50 258 Q 20 218 50 178 Q 70 148 50 118" fill="none" stroke="#D97706" strokeWidth={14} strokeLinecap="round" />
      </svg>

      {coinData.map(({ startFrame, x, angle }, i) => {
        const coinY = interpolate(frame, [startFrame, startFrame + 90], [480, 1120], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const coinOp = interpolate(frame, [startFrame, startFrame + 10, startFrame + 78, startFrame + 90], [0, 1, 1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div key={i} style={{
            position: 'absolute',
            left: x,
            top: coinY,
            opacity: coinOp,
            transform: `rotate(${angle}deg)`,
          }}>
            <svg width={52} height={52} viewBox="0 0 52 52">
              <circle cx={26} cy={26} r={24} fill="#FCD34D" stroke="#D97706" strokeWidth={2} />
              <text x={26} y={34} textAnchor="middle" fill={BLACK} fontSize={22} fontWeight="bold" fontFamily="Arial Black">$</text>
            </svg>
          </div>
        );
      })}

      <div style={{ position: 'absolute', top: 850, left: 0, right: 0, textAlign: 'center' }}>
        <p style={headline(90, RED)}>${counterVal.toLocaleString()}</p>
        <p style={{ ...headline(36, WHITE), marginTop: 10 }}>LOST PER YEAR</p>
      </div>

      <div style={{ position: 'absolute', bottom: 140, left: 0, right: 0, textAlign: 'center', opacity: statOp }}>
        <p style={headline(30, '#AAA')}>FROM RETURNING TO DEFAULT SPENDING</p>
      </div>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();

  const titleOp = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const phoneScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 18 } });
  const transferProgress = interpolate(frame, [40, 130], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const checkScale = spring({ frame: frame - 135, fps: 30, config: { stiffness: 200, damping: 15 } });
  const checkOp = interpolate(frame, [135, 155], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const autoOp = interpolate(frame, [140, 165], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctaOp = interpolate(frame, [168, 192], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const dollarAmount = Math.round(interpolate(frame, [40, 130], [0, 50], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <div style={{ position: 'absolute', top: 120, left: 0, right: 0, textAlign: 'center', opacity: titleOp }}>
        <p style={headline(44, BLACK)}>THE ONE MOVE THAT WORKS</p>
      </div>

      <div style={{
        position: 'absolute',
        top: 290,
        left: '50%',
        transform: `translateX(-50%) scale(${phoneScale})`,
      }}>
        <svg width={360} height={640} viewBox="0 0 360 640">
          <rect x={10} y={10} width={340} height={620} rx={42} fill={BLACK} />
          <rect x={24} y={24} width={312} height={592} rx={30} fill="#16213E" />
          <rect x={128} y={600} width={104} height={8} rx={4} fill="#444" />
          <circle cx={180} cy={42} r={8} fill="#2A2A2A" />

          <rect x={38} y={68} width={284} height={48} rx={10} fill="#1E2D5A" />
          <text x={180} y={100} textAnchor="middle" fill={WHITE} fontSize={22} fontFamily="Arial">Auto-Save</text>

          <text x={180} y={200} textAnchor="middle" fill={ACCENT} fontSize={62} fontWeight="bold" fontFamily="Arial Black">${dollarAmount}</text>
          <text x={180} y={236} textAnchor="middle" fill="#AAA" fontSize={18} fontFamily="Arial">/month → savings</text>

          <rect x={38} y={268} width={284} height={22} rx={11} fill="#2A2A2A" />
          <rect x={38} y={268} width={284 * transferProgress} height={22} rx={11} fill={GREEN} />

          <text x={180} y={322} textAnchor="middle" fill={GREEN} fontSize={18} fontFamily="Arial">
            {transferProgress < 0.98 ? 'Setting up...' : 'Active!'}
          </text>

          {checkOp > 0.05 && (
            <g transform={`translate(180, 440) scale(${checkScale})`}>
              <circle cx={0} cy={0} r={52} fill={GREEN} />
              <polyline points="-24,2 -8,20 26,-18" fill="none" stroke={WHITE} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </svg>
      </div>

      <div style={{ position: 'absolute', top: 980, left: 0, right: 0, textAlign: 'center', opacity: autoOp }}>
        <p style={headline(56, GREEN)}>AUTOMATED</p>
      </div>

      <div style={{ position: 'absolute', bottom: 130, left: 60, right: 60, textAlign: 'center', opacity: ctaOp }}>
        <p style={headline(38, BLACK)}>AUTOMATE 1 THING BEFORE JAN 1</p>
        <p style={{ ...headline(28, '#888'), marginTop: 16 }}>WILLPOWER OPTIONAL</p>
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
