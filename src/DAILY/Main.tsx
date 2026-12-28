import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const RED = '#EF4444';
const GREEN = '#10B981';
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

const useSpr = (delay: number, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

const Bill: React.FC<{ w?: number; fade?: number }> = ({ w = 560, fade = 1 }) => (
  <svg width={w} height={w * 0.48} viewBox="0 0 300 144" style={{ opacity: fade }}>
    <rect x="6" y="6" width="288" height="132" rx="10" fill={GREEN} stroke={BLACK} strokeWidth="6" />
    <rect x="22" y="20" width="256" height="104" rx="6" fill="none" stroke={BLACK} strokeWidth="3" strokeDasharray="8 5" />
    <circle cx="150" cy="72" r="38" fill="#34D399" stroke={BLACK} strokeWidth="5" />
    <text x="150" y="88" textAnchor="middle" fontFamily={FONT} fontSize="46" fill={BLACK}>$</text>
    <text x="40" y="50" fontFamily={FONT} fontSize="24" fill={BLACK}>10</text>
    <text x="236" y="112" fontFamily={FONT} fontSize="24" fill={BLACK}>10</text>
  </svg>
);

const Cart: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <path d="M10 30 H55 L90 150 H245 L275 60 H70" fill="none" stroke={BLACK} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="110" cy="195" r="20" fill={ACCENT} stroke={BLACK} strokeWidth="8" />
    <circle cx="230" cy="195" r="20" fill={ACCENT} stroke={BLACK} strokeWidth="8" />
    <rect x="100" y="85" width="45" height="55" rx="6" fill={RED} stroke={BLACK} strokeWidth="5" />
    <rect x="155" y="95" width="40" height="45" rx="6" fill={BLUE} stroke={BLACK} strokeWidth="5" />
    <circle cx="225" cy="115" r="24" fill={GREEN} stroke={BLACK} strokeWidth="5" />
  </svg>
);

const PiggyBank: React.FC<{ w?: number; tint?: string }> = ({ w = 420, tint = '#F9A8D4' }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <ellipse cx="140" cy="130" rx="105" ry="80" fill={tint} stroke={BLACK} strokeWidth="6" />
    <path d="M60 70 L80 30 L110 62 Z" fill={tint} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <rect x="225" y="105" width="50" height="50" rx="14" fill={tint} stroke={BLACK} strokeWidth="6" />
    <circle cx="205" cy="105" r="9" fill={BLACK} />
    <rect x="90" y="190" width="28" height="40" rx="8" fill={tint} stroke={BLACK} strokeWidth="6" />
    <rect x="165" y="190" width="28" height="40" rx="8" fill={tint} stroke={BLACK} strokeWidth="6" />
    <rect x="115" y="56" width="70" height="12" rx="6" fill={BLACK} />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const intro = useSpr(0, 14);
  const melt = interpolate(frame, [70, 200], [0, 1], clamp);
  const tag = useSpr(20, 9);
  const val = Math.round(10000 - 981 * melt);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <div style={{ transform: `scale(${tag})` }}>
          <p style={headline(64, ACCENT)}>Feels safe</p>
        </div>
        <div style={{ transform: `scale(${intro})`, position: 'relative', height: 520, width: 700 }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ position: 'absolute', left: 70 + (i % 2) * 20, top: 300 - i * 70 + melt * i * 20 }}>
              <Bill w={560} fade={1 - melt * 0.5} />
            </div>
          ))}
          {[0, 1, 2, 3, 4].map((i) => {
            const t = interpolate(frame, [80 + i * 20, 130 + i * 20], [0, 1], clamp);
            return (
              <svg key={i} width="40" height="60" viewBox="0 0 40 60" style={{ position: 'absolute', left: 100 + i * 110, top: 360 + t * 160, opacity: 1 - t }}>
                <path d="M20 5 C30 25 36 35 36 42 A16 16 0 0 1 4 42 C4 35 10 25 20 5 Z" fill={ACCENT} stroke={BLACK} strokeWidth="3" />
              </svg>
            );
          })}
        </div>
        <p style={headline(120, melt > 0.3 ? RED : WHITE)}>${val.toLocaleString()}</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cart = useSpr(0);
  const tag = useSpr(40, 9);
  const pct = interpolate(frame, [50, 130], [0, 3.5], clamp);
  const price = interpolate(frame, [50, 190], [100, 135], clamp);
  const pop = useSpr(150, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(64, BLACK)}>Number one: inflation</p>
        <div style={{ position: 'relative', transform: `scale(${cart})` }}>
          <Cart w={560} />
          <div style={{ position: 'absolute', right: -130, top: -40, transform: `scale(${tag}) rotate(10deg)` }}>
            <svg width="240" height="140" viewBox="0 0 220 130">
              <path d="M10 20 H160 L210 65 L160 110 H10 Z" fill={ACCENT} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
              <text x="80" y="78" textAnchor="middle" fontFamily={FONT} fontSize="34" fill={BLACK}>${Math.round(price)}</text>
            </svg>
          </div>
        </div>
        <p style={headline(130, RED)}>{pct.toFixed(1)}%</p>
        <p style={headline(48, BLACK)}>more every year</p>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(56, BLACK)}>Your balance stays flat</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const BarPair: React.FC<{ a: number; b: number; labelA: string; labelB: string; fg: string }> = ({ a, b, labelA, labelB, fg }) => (
  <svg width="860" height="560" viewBox="0 0 860 560">
    <rect x="120" y={540 - a} width="260" height={a} rx="12" fill={BLUE} stroke={fg} strokeWidth="6" />
    <rect x="480" y={540 - b} width="260" height={Math.max(0, b)} rx="12" fill={RED} stroke={fg} strokeWidth="6" />
    <text x="250" y={525 - a} textAnchor="middle" fontFamily={FONT} fontSize="38" fill={fg}>{labelA}</text>
    <text x="610" y={525 - b} textAnchor="middle" fontFamily={FONT} fontSize="38" fill={fg}>{labelB}</text>
    <line x1="60" y1="542" x2="800" y2="542" stroke={fg} strokeWidth="6" />
  </svg>
);

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const intro = useSpr(0);
  const shrink = interpolate(frame, [60, 140], [0, 1], clamp);
  const lost = Math.round(981 * shrink);
  const pop = useSpr(150, 9);
  const maxH = 400;
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(60, ACCENT)}>After 3 years</p>
        <div style={{ transform: `scale(${intro})` }}>
          <BarPair a={maxH} b={maxH * (1 - 0.0981 * shrink)} labelA="$10,000" labelB={shrink > 0.5 ? '$9,019' : '$10,000'} fg={WHITE} />
        </div>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(100, RED)}>-${lost}</p>
        </div>
        <p style={headline(44, WHITE)}>Same number. Less stuff.</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Jar: React.FC<{ level: number }> = ({ level }) => {
  const h = 380 * level;
  const coins = Math.max(0, Math.floor(level * 8));
  return (
    <svg width="520" height="620" viewBox="0 0 300 360">
      <rect x="60" y="10" width="180" height="30" rx="8" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
      <path d="M70 40 H230 V310 Q230 345 195 345 H105 Q70 345 70 310 Z" fill="#E5E7EB" stroke={BLACK} strokeWidth="6" />
      <clipPath id="jarclip"><path d="M73 43 H227 V310 Q227 342 195 342 H105 Q73 342 73 310 Z" /></clipPath>
      <rect x="70" y={342 - h * 0.75} width="160" height={h * 0.75 + 3} fill={ACCENT} clipPath="url(#jarclip)" opacity="0.9" />
      {Array.from({ length: coins }).map((_, i) => (
        <circle key={i} cx={105 + (i % 4) * 30} cy={320 - Math.floor(i / 4) * 30} r="13" fill="#FDE68A" stroke={BLACK} strokeWidth="3" />
      ))}
    </svg>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const intro = useSpr(0);
  const drain = interpolate(frame, [40, 150], [0, 1], clamp);
  const value = Math.round(10000 - 2911 * drain);
  const pop = useSpr(150, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(64, BLACK)}>After 10 years</p>
        <div style={{ transform: `scale(${intro})` }}>
          <Jar level={1 - 0.2911 * drain} />
        </div>
        <p style={headline(110, drain > 0.5 ? RED : BLACK)}>${value.toLocaleString()}</p>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(70, RED)}>-$2,911 gone</p>
        </div>
        <p style={headline(40, BLACK)}>and you never spent a dime</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const left = useSpr(0);
  const right = useSpr(25);
  const tag = useSpr(50, 9);
  const dollar = Math.round(interpolate(frame, [60, 100], [0, 1], clamp));
  const big = Math.round(interpolate(frame, [80, 170], [0, 400], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(64, ACCENT)}>Number two: your bank</p>
        <div style={{ display: 'flex', gap: 30, alignItems: 'flex-end' }}>
          <div style={{ ...center, transform: `scale(${left})`, gap: 10 }}>
            <PiggyBank w={430} tint="#9CA3AF" />
            <p style={headline(40, WHITE)}>Big bank</p>
            <p style={headline(56, RED)}>0.01%</p>
            <p style={headline(90, RED)}>${dollar}</p>
          </div>
          <div style={{ ...center, transform: `scale(${right})`, gap: 10 }}>
            <PiggyBank w={430} tint="#F9A8D4" />
            <p style={headline(40, WHITE)}>High-yield</p>
            <p style={headline(56, GREEN)}>~4%</p>
            <p style={headline(90, GREEN)}>${big}</p>
          </div>
        </div>
        <div style={{ transform: `scale(${tag})` }}>
          <p style={headline(44, WHITE)}>per year on $10,000</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const pig = useSpr(0);
  const coinY = interpolate(frame, [20, 70], [-300, 0], clamp);
  const check = interpolate(frame, [90, 120], [0, 1], clamp);
  const cta = useSpr(130, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(64, BLACK)}>Do this today</p>
        <div style={{ position: 'relative', transform: `scale(${pig})` }}>
          <PiggyBank w={620} />
          <svg width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', left: 260, top: -40 + coinY, opacity: coinY < -1 ? 1 : 0.9 }}>
            <circle cx="60" cy="60" r="50" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
            <text x="60" y="78" textAnchor="middle" fontFamily={FONT} fontSize="52" fill={BLACK}>$</text>
          </svg>
        </div>
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="70" fill={GREEN} stroke={BLACK} strokeWidth="6" />
          <path d="M45 82 L70 108 L118 56" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="130" strokeDashoffset={130 * (1 - check)} />
        </svg>
        <p style={headline(56, BLACK)}>High-yield savings</p>
        <div style={{ transform: `scale(${cta})` }}>
          <p style={headline(48, GREEN)}>Follow for daily money moves</p>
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
