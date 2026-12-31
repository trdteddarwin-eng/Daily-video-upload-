import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#10B981';
const RED = '#EF4444';
const AMBER = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const FONT = '"Arial Black", "Helvetica Neue", Arial, sans-serif';

const headline = (size: number, color: string): React.CSSProperties => ({
  fontFamily: FONT,
  fontSize: size,
  color,
  letterSpacing: '0.1em',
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

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

const center: React.CSSProperties = {
  justifyContent: 'center', alignItems: 'center', flexDirection: 'column', display: 'flex', gap: 46,
};

const useSpr = (delay: number, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

// Person silhouette: head + body
const Person: React.FC<{ w?: number; color?: string; worried?: boolean }> = ({ w = 300, color = '#94A3B8', worried = false }) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 250 300">
    <circle cx="125" cy="75" r="60" fill={color} stroke={BLACK} strokeWidth="6" />
    <path d="M20 295 C20 190 60 150 125 150 C190 150 230 190 230 295 Z" fill={color} stroke={BLACK} strokeWidth="6" />
    <circle cx="103" cy="68" r="7" fill={BLACK} />
    <circle cx="147" cy="68" r="7" fill={BLACK} />
    <path d={worried ? 'M100 100 Q125 82 150 100' : 'M100 92 Q125 112 150 92'} fill="none" stroke={BLACK} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

// Stack of cash bills
const CashStack: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * 0.55} viewBox="0 0 420 230">
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={20 + i * 8} y={150 - i * 28} width="360" height="70" rx="10" fill={i % 2 ? '#34D399' : ACCENT} stroke={BLACK} strokeWidth="5" />
    ))}
    <circle cx="208" cy="62" r="24" fill="none" stroke={BLACK} strokeWidth="5" />
    <text x="208" y="72" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK}>$</text>
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const p = useSpr(0);
  const cash = useSpr(20);
  const bubble = useSpr(80, 9);
  const amt = Math.round(interpolate(frame, [20, 70], [0, 50000], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(52, AMBER)}>A surprise windfall</p>
        <div style={{ transform: `scale(${p})` }}><Person w={340} worried /></div>
        <div style={{ transform: `scale(${cash})` }}><CashStack w={560} /></div>
        <p style={headline(100, ACCENT)}>${amt.toLocaleString('en-US')}</p>
        <div style={{ transform: `scale(${bubble})`, background: WHITE, padding: '26px 44px', borderRadius: 36 }}>
          <p style={{ ...headline(44, BLACK), letterSpacing: '0.04em' }}>Maybe I'll ease in...</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const a = interpolate(frame, [30, 110], [0, 68], clamp);
  const b = interpolate(frame, [30, 110], [0, 32], clamp);
  const title = useSpr(0);
  const trophy = useSpr(120, 8);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={{ ...headline(56, BLACK), transform: `scale(${title})` }}>Number one: the scoreboard</p>
        <svg width="940" height="620" viewBox="0 0 940 620">
          <rect x="10" y="10" width="920" height="600" rx="30" fill={BLACK} />
          <text x="270" y="80" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={WHITE}>ALL AT ONCE</text>
          <text x="670" y="80" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={WHITE}>EASE IN 12 MO</text>
          <rect x="170" y={560 - a * 6.6} width="200" height={a * 6.6} rx="10" fill={ACCENT} />
          <rect x="570" y={560 - b * 6.6} width="200" height={b * 6.6} rx="10" fill={RED} />
          <text x="270" y="535" textAnchor="middle" fontFamily={FONT} fontSize="70" fill={BLACK}>{Math.round(a)}%</text>
          <text x="670" y="535" textAnchor="middle" fontFamily={FONT} fontSize="70" fill={WHITE}>{Math.round(b)}%</text>
        </svg>
        <div style={{ transform: `scale(${trophy})` }}>
          <svg width="160" height="180" viewBox="0 0 160 180">
            <path d="M40 10 H120 V70 C120 100 100 115 80 115 C60 115 40 100 40 70 Z" fill={AMBER} stroke={BLACK} strokeWidth="6" />
            <path d="M40 25 H15 C15 60 28 70 42 72 M120 25 H145 C145 60 132 70 118 72" fill="none" stroke={BLACK} strokeWidth="6" />
            <rect x="70" y="115" width="20" height="30" fill={AMBER} stroke={BLACK} strokeWidth="5" />
            <rect x="45" y="145" width="70" height="22" rx="6" fill={AMBER} stroke={BLACK} strokeWidth="5" />
          </svg>
        </div>
        <p style={headline(40, BLACK)}>Vanguard study</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const PiggySleep: React.FC<{ w?: number }> = ({ w = 380 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 380 300">
    <ellipse cx="180" cy="170" rx="140" ry="95" fill="#F9A8D4" stroke={BLACK} strokeWidth="7" />
    <circle cx="300" cy="150" r="48" fill="#F9A8D4" stroke={BLACK} strokeWidth="7" />
    <ellipse cx="335" cy="160" rx="22" ry="17" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
    <path d="M270 125 Q285 135 300 125" fill="none" stroke={BLACK} strokeWidth="6" strokeLinecap="round" />
    <path d="M250 80 L270 120 L225 110 Z" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" />
    <rect x="95" y="240" width="32" height="50" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
    <rect x="215" y="240" width="32" height="50" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
    <rect x="130" y="75" width="90" height="12" rx="6" fill={BLACK} />
    <text x="170" y="195" textAnchor="middle" fontFamily={FONT} fontSize="42" fill={BLACK}>CASH</text>
  </svg>
);

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [20, 130], [0, 1], clamp);
  const pig = useSpr(10);
  const zz = interpolate(frame % 60, [0, 60], [0, 1], clamp);
  const pts = '40,330 160,300 260,260 340,270 440,200 540,170 640,110 760,60';
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(52, WHITE)}>Number two: markets rise</p>
        <svg width="860" height="400" viewBox="0 0 860 400">
          <line x1="30" y1="360" x2="830" y2="360" stroke={WHITE} strokeWidth="4" opacity="0.5" />
          <polyline points={pts} fill="none" stroke={ACCENT} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
          <polygon points="780,40 830,40 830,90" fill={ACCENT} opacity={draw} />
        </svg>
        <div style={{ transform: `scale(${pig})`, position: 'relative' }}>
          <PiggySleep w={520} />
          <p style={{ ...headline(60, AMBER), position: 'absolute', top: -30 - zz * 40, right: 20, opacity: 1 - zz }}>Zzz</p>
        </div>
        <p style={headline(44, RED)}>Sidelines earn ~0%</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [20, 120], [0, 1], clamp);
  const p = useSpr(0);
  const pct = Math.round(interpolate(frame, [30, 100], [0, 32], clamp));
  const pts = '40,60 150,110 250,90 360,190 470,170 600,300 760,340';
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(52, BLACK)}>Number three: the fear is real</p>
        <svg width="860" height="400" viewBox="0 0 860 400">
          <polyline points={pts} fill="none" stroke={RED} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
          <polygon points="800,380 740,380 800,320" fill={RED} opacity={draw} />
        </svg>
        <div style={{ transform: `scale(${p})` }}><Person w={300} color="#CBD5E1" worried /></div>
        <p style={headline(120, RED)}>{pct}%</p>
        <p style={headline(40, BLACK)}>of the time lump sum loses</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cal = useSpr(0);
  const months = ['MONTH 1', 'MONTH 2', 'MONTH 3'];
  const level = interpolate(frame, [40, 170], [0.05, 1], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(52, AMBER)}>The middle road</p>
        <div style={{ display: 'flex', gap: 24, transform: `scale(${cal})` }}>
          {months.map((m, i) => {
            const drop = spring({ frame: frame - (40 + i * 45), fps: 30, config: { damping: 10 } });
            return (
              <svg key={m} width="290" height="330" viewBox="0 0 290 330">
                <rect x="10" y="30" width="270" height="290" rx="20" fill={WHITE} stroke={BLACK} strokeWidth="6" />
                <rect x="10" y="30" width="270" height="70" rx="20" fill={ACCENT} />
                <text x="145" y="80" textAnchor="middle" fontFamily={FONT} fontSize="34" fill={BLACK}>{m}</text>
                <g transform={`translate(0 ${(1 - drop) * -120})`} opacity={drop}>
                  <ellipse cx="145" cy="230" rx="60" ry="18" fill={AMBER} stroke={BLACK} strokeWidth="5" />
                  <ellipse cx="145" cy="205" rx="60" ry="18" fill={AMBER} stroke={BLACK} strokeWidth="5" />
                  <text x="145" y="215" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK}>$</text>
                </g>
              </svg>
            );
          })}
        </div>
        <svg width="360" height="430" viewBox="0 0 300 360">
          <rect x="70" y="10" width="160" height="40" rx="10" fill="#8B5E3C" stroke={WHITE} strokeWidth="5" />
          <rect x="30" y="50" width="240" height="300" rx="40" fill={WHITE} fillOpacity="0.1" stroke={WHITE} strokeWidth="8" />
          <rect x="38" y={342 - 284 * level} width="224" height={284 * level} rx="14" fill={ACCENT} opacity="0.85" />
        </svg>
        <p style={headline(46, WHITE)}>Three chunks, three months</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const check = interpolate(frame, [10, 50], [0, 1], clamp);
  const cash = useSpr(40);
  const cta = useSpr(110, 9);
  const level = interpolate(frame, [60, 180], [0.1, 0.9], clamp);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <svg width="220" height="220" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="70" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
          <path d="M45 82 L70 108 L118 56" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="130" strokeDashoffset={130 * (1 - check)} />
        </svg>
        <p style={headline(52, BLACK)}>Time in the market</p>
        <p style={headline(52, ACCENT)}>beats timing it</p>
        <div style={{ transform: `scale(${cash})` }}>
          <svg width="300" height="360" viewBox="0 0 300 360">
            <rect x="70" y="10" width="160" height="40" rx="10" fill="#8B5E3C" stroke={BLACK} strokeWidth="6" />
            <rect x="30" y="50" width="240" height="300" rx="40" fill="#FFFFFF" fillOpacity="0.5" stroke={BLACK} strokeWidth="8" />
            <rect x="38" y={342 - 284 * level} width="224" height={284 * level} rx="14" fill={ACCENT} opacity="0.85" />
            <text x="150" y="215" textAnchor="middle" fontFamily={FONT} fontSize="90" fill={BLACK}>$</text>
          </svg>
        </div>
        <div style={{ transform: `scale(${cta})` }}>
          <p style={headline(44, ACCENT)}>Follow for daily money moves</p>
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
