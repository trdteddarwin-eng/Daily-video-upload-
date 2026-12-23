import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const GREEN = '#10B981';
const RED = '#EF4444';
const BLUE = '#3B82F6';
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

const clamp = { extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const };

const center: React.CSSProperties = {
  justifyContent: 'center', alignItems: 'center', flexDirection: 'column', display: 'flex',
};

const useSpring = (delay: number, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

const Card: React.FC<{ w?: number }> = ({ w = 640 }) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 420 260">
    <rect x="6" y="6" width="408" height="248" rx="24" fill={BLUE} stroke={WHITE} strokeWidth="6" />
    <rect x="30" y="50" width="70" height="52" rx="8" fill={ACCENT} stroke={BLACK} strokeWidth="4" />
    <rect x="6" y="120" width="408" height="30" fill={BLACK} opacity="0.35" />
    <text x="30" y="200" fontFamily={FONT} fontSize="30" fill={WHITE}>**** **** **** 4821</text>
    <text x="30" y="236" fontFamily={FONT} fontSize="18" fill={WHITE}>BALANCE DUE</text>
  </svg>
);

const Car: React.FC<{ w?: number }> = ({ w = 560 }) => (
  <svg width={w} height={w * 0.5} viewBox="0 0 320 160">
    <path d="M20 100 L40 70 L90 50 L200 50 L255 75 L300 90 L305 120 L20 120 Z" fill={RED} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M100 58 L195 58 L235 78 L95 78 Z" fill="#BFDBFE" stroke={BLACK} strokeWidth="4" />
    <circle cx="80" cy="122" r="26" fill={BLACK} />
    <circle cx="80" cy="122" r="10" fill={WHITE} />
    <circle cx="245" cy="122" r="26" fill={BLACK} />
    <circle cx="245" cy="122" r="10" fill={WHITE} />
  </svg>
);

const Gift: React.FC<{ w?: number }> = ({ w = 360 }) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    <rect x="25" y="80" width="150" height="100" rx="8" fill={GREEN} stroke={BLACK} strokeWidth="6" />
    <rect x="15" y="55" width="170" height="35" rx="8" fill="#34D399" stroke={BLACK} strokeWidth="6" />
    <rect x="90" y="55" width="22" height="125" fill={ACCENT} stroke={BLACK} strokeWidth="4" />
    <path d="M100 55 C60 10 30 40 100 55 C170 40 140 10 100 55 Z" fill={ACCENT} stroke={BLACK} strokeWidth="5" />
  </svg>
);

const House: React.FC<{ w?: number }> = ({ w = 360 }) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    <path d="M20 95 L100 25 L180 95 Z" fill={RED} stroke={WHITE} strokeWidth="6" strokeLinejoin="round" />
    <rect x="40" y="95" width="120" height="85" fill="#FDE68A" stroke={WHITE} strokeWidth="6" />
    <rect x="85" y="125" width="30" height="55" fill={BLACK} />
    <rect x="50" y="108" width="24" height="22" fill="#BFDBFE" stroke={BLACK} strokeWidth="3" />
    <rect x="128" y="108" width="24" height="22" fill="#BFDBFE" stroke={BLACK} strokeWidth="3" />
  </svg>
);

const MedCross: React.FC<{ w?: number }> = ({ w = 300 }) => (
  <svg width={w} height={w} viewBox="0 0 200 200">
    <rect x="20" y="20" width="160" height="160" rx="28" fill={WHITE} stroke={RED} strokeWidth="8" />
    <path d="M80 45 H120 V80 H155 V120 H120 V155 H80 V120 H45 V80 H80 Z" fill={RED} />
  </svg>
);

const Tag: React.FC<{ w?: number; label: string }> = ({ w = 300, label }) => (
  <svg width={w} height={w * 0.55} viewBox="0 0 220 120">
    <path d="M10 60 L45 15 H205 V105 H45 Z" fill={ACCENT} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="48" cy="60" r="9" fill={BLACK} />
    <text x="125" y="72" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK}>{label}</text>
  </svg>
);

const Coin: React.FC<{ s?: number }> = ({ s = 70 }) => (
  <svg width={s} height={s} viewBox="0 0 60 60">
    <circle cx="30" cy="30" r="27" fill={ACCENT} stroke={BLACK} strokeWidth="4" />
    <text x="30" y="41" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={BLACK}>$</text>
  </svg>
);

const Piggy: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <ellipse cx="150" cy="130" rx="115" ry="80" fill="#F9A8D4" stroke={WHITE} strokeWidth="6" />
    <path d="M70 70 L85 30 L115 60 Z" fill="#F9A8D4" stroke={WHITE} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="250" cy="125" rx="28" ry="22" fill="#F472B6" stroke={WHITE} strokeWidth="6" />
    <circle cx="205" cy="100" r="8" fill={BLACK} />
    <rect x="115" y="190" width="24" height="40" rx="8" fill="#F472B6" stroke={WHITE} strokeWidth="5" />
    <rect x="180" y="190" width="24" height="40" rx="8" fill="#F472B6" stroke={WHITE} strokeWidth="5" />
    <rect x="125" y="62" width="60" height="10" rx="5" fill={BLACK} />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cardIn = useSpring(0);
  const burst = useSpring(35, 8);
  const shake = Math.sin(frame * 0.9) * interpolate(frame, [35, 120], [10, 0], clamp);
  const strike = interpolate(frame, [110, 150], [0, 1], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 70 }}>
        <p style={headline(64, ACCENT)}>Another bill?</p>
        <div style={{ position: 'relative', transform: `translateY(${(1 - cardIn) * 300}px) rotate(${shake}deg)` }}>
          <Card />
          <div style={{ position: 'absolute', top: -90, right: -70, transform: `scale(${burst}) rotate(12deg)` }}>
            <svg width="320" height="320" viewBox="0 0 200 200">
              <path d="M100 5 L120 60 L180 40 L145 90 L195 120 L135 130 L140 190 L100 150 L60 190 L65 130 L5 120 L55 90 L20 40 L80 60 Z" fill={RED} stroke={WHITE} strokeWidth="5" strokeLinejoin="round" />
              <text x="100" y="112" textAnchor="middle" fontFamily={FONT} fontSize="26" fill={WHITE}>SURPRISE!</text>
            </svg>
          </div>
        </div>
        <p style={{ ...headline(70, WHITE), opacity: strike }}>Not a surprise</p>
        <p style={{ ...headline(40, ACCENT), opacity: interpolate(frame, [150, 180], [0, 1], clamp) }}>It was on the calendar</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const carIn = useSpring(10);
  const tag1 = useSpring(40, 9);
  const giftIn = useSpring(110);
  const tag2 = useSpring(140, 9);
  const n1 = Math.round(interpolate(frame, [40, 90], [0, 1800], clamp));
  const n2 = Math.round(interpolate(frame, [140, 190], [0, 900], clamp));
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(56, BLACK)}>Number one: the car</p>
        <div style={{ transform: `translateX(${(1 - carIn) * -900}px)` }}><Car /></div>
        <div style={{ transform: `scale(${tag1})` }}>
          <p style={headline(90, RED)}>${n1.toLocaleString()}/yr</p>
        </div>
        <p style={{ ...headline(56, BLACK), opacity: interpolate(frame, [100, 115], [0, 1], clamp) }}>Number two: gifts</p>
        <div style={{ transform: `translateX(${(1 - giftIn) * 900}px)`, opacity: interpolate(frame, [100, 115], [0, 1], clamp) }}><Gift w={300} /></div>
        <div style={{ transform: `scale(${tag2})` }}>
          <p style={headline(90, GREEN)}>${n2.toLocaleString()}/yr</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const a = useSpring(5);
  const b = useSpring(55);
  const c = useSpring(105);
  const total = Math.round(interpolate(frame, [130, 190], [0, 5400], clamp));
  const items = [
    { s: a, node: <MedCross w={220} />, label: '#3 Medical $1,200' },
    { s: b, node: <House w={220} />, label: '#4 Home $900' },
    { s: c, node: <Tag w={260} label="FEES" />, label: '#5 Fees $600' },
  ];
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 40, transform: `translateX(${(1 - it.s) * 1000}px)`, opacity: it.s }}>
            <div style={{ width: 260, display: 'flex', justifyContent: 'center' }}>{it.node}</div>
            <p style={{ ...headline(46, WHITE), textAlign: 'left' as const, letterSpacing: '0.08em' }}>{it.label}</p>
          </div>
        ))}
        <div style={{ opacity: interpolate(frame, [125, 140], [0, 1], clamp), marginTop: 30 }}>
          <p style={headline(44, ACCENT)}>Total per year</p>
          <p style={headline(130, RED)}>${total.toLocaleString()}</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const top = useSpring(5);
  const cells = Math.max(0, Math.min(12, Math.floor(interpolate(frame, [40, 130], [0, 12], clamp))));
  const result = Math.round(interpolate(frame, [130, 180], [0, 450], clamp));
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={{ ...headline(120, RED), transform: `scale(${top})` }}>$5,400</p>
        <p style={headline(60, BLACK)}>÷ 12 months</p>
        <svg width="900" height="520" viewBox="0 0 900 520">
          {Array.from({ length: 12 }).map((_, i) => {
            const col = i % 4;
            const row = Math.floor(i / 4);
            const on = i < cells;
            return (
              <g key={i} transform={`translate(${col * 225 + 10},${row * 170 + 10})`}>
                <rect width="200" height="150" rx="16" fill={on ? ACCENT : '#E5E7EB'} stroke={BLACK} strokeWidth="6" />
                <rect width="200" height="40" rx="16" fill={BLACK} />
                <text x="100" y="105" textAnchor="middle" fontFamily={FONT} fontSize="44" fill={BLACK}>{on ? '$450' : ''}</text>
              </g>
            );
          })}
        </svg>
        <div style={{ opacity: interpolate(frame, [125, 140], [0, 1], clamp) }}>
          <p style={headline(130, GREEN)}>${result}/mo</p>
          <p style={headline(40, BLACK)}>Your real hidden bill</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Jar: React.FC<{ label: string; fill: number; color: string }> = ({ label, fill, color }) => (
  <svg width="260" height="340" viewBox="0 0 200 260">
    <rect x="40" y="10" width="120" height="30" rx="8" fill={WHITE} />
    <rect x="25" y="40" width="150" height="200" rx="28" fill="none" stroke={WHITE} strokeWidth="6" />
    <rect x="31" y={236 - 190 * fill} width="138" height={190 * fill} rx="22" fill={color} />
    <text x="100" y="150" textAnchor="middle" fontFamily={FONT} fontSize="26" fill={BLACK}>{label}</text>
  </svg>
);

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const piggy = useSpring(5);
  const jars = interpolate(frame, [90, 190], [0.1, 0.9], clamp);
  const jarIn = useSpring(80);
  const coins = [0, 1, 2, 3].map((i) => {
    const t = (frame - 20 - i * 18) % 60;
    const y = interpolate(t, [0, 40], [-260, 0], clamp);
    return { y, o: t < 0 || t > 40 ? 0 : 1 };
  });
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 30 }}>
        <p style={headline(52, ACCENT)}>Sinking fund</p>
        <div style={{ position: 'relative', transform: `scale(${piggy})` }}>
          <Piggy />
          {coins.map((c, i) => (
            <div key={i} style={{ position: 'absolute', left: 230, top: c.y - 60, opacity: c.o }}><Coin /></div>
          ))}
        </div>
        <p style={{ ...headline(64, GREEN), opacity: interpolate(frame, [30, 50], [0, 1], clamp) }}>+$450 every payday</p>
        <div style={{ display: 'flex', gap: 20, opacity: jarIn, transform: `translateY(${(1 - jarIn) * 200}px)` }}>
          <Jar label="CAR" fill={jars} color={RED} />
          <Jar label="GIFTS" fill={jars * 0.8} color={GREEN} />
          <Jar label="MEDICAL" fill={jars * 0.9} color={BLUE} />
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const shield = useSpring(70, 10);
  const cta = useSpring(150, 9);
  const checks = Math.max(0, Math.min(5, Math.floor(interpolate(frame, [10, 90], [0, 5], clamp))));
  const labels = ['CAR', 'GIFTS', 'MEDICAL', 'HOME', 'FEES'];
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(56, BLACK)}>Scheduled, not surprising</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {labels.map((l, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
              <svg width="80" height="80" viewBox="0 0 80 80">
                <rect x="4" y="4" width="72" height="72" rx="14" fill={i < checks ? GREEN : '#E5E7EB'} stroke={BLACK} strokeWidth="5" />
                {i < checks && <path d="M20 42 L35 57 L62 24" fill="none" stroke={WHITE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />}
              </svg>
              <p style={{ ...headline(50, BLACK), letterSpacing: '0.08em' }}>{l} — paid</p>
            </div>
          ))}
        </div>
        <div style={{ transform: `scale(${shield})` }}>
          <svg width="260" height="300" viewBox="0 0 200 230">
            <path d="M100 8 L185 40 V110 C185 165 145 205 100 222 C55 205 15 165 15 110 V40 Z" fill={BLUE} stroke={BLACK} strokeWidth="7" strokeLinejoin="round" />
            <path d="M60 112 L90 142 L145 78" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ transform: `scale(${cta})` }}>
          <p style={headline(52, ACCENT)}>Set it up tonight</p>
          <p style={{ ...headline(40, BLACK), marginTop: 14 }}>Follow for daily money moves</p>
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
