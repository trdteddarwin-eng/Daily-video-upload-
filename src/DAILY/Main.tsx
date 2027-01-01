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

// Coffee cup with steam
const Coffee: React.FC<{ w?: number }> = ({ w = 300 }) => (
  <svg width={w} height={w * 0.95} viewBox="0 0 300 285">
    <path d="M40 90 H220 L200 250 C198 268 185 275 170 275 H90 C75 275 62 268 60 250 Z" fill={WHITE} stroke={BLACK} strokeWidth="7" />
    <path d="M45 120 H215 L205 200 H55 Z" fill="#8B5E3C" />
    <path d="M220 115 C280 110 285 200 205 205" fill="none" stroke={BLACK} strokeWidth="9" strokeLinecap="round" />
    <path d="M100 60 C85 40 115 30 100 10 M150 60 C135 40 165 30 150 10" fill="none" stroke="#94A3B8" strokeWidth="7" strokeLinecap="round" />
  </svg>
);

// Receipt with a price line
const Receipt: React.FC<{ w?: number; price: string; color?: string }> = ({ w = 320, price, color = BLACK }) => (
  <svg width={w} height={w * 1.1} viewBox="0 0 320 352">
    <path d="M20 10 H300 V330 L270 345 L240 330 L210 345 L180 330 L150 345 L120 330 L90 345 L60 330 L20 345 Z" fill={WHITE} stroke={BLACK} strokeWidth="6" />
    <rect x="60" y="50" width="200" height="12" rx="6" fill="#CBD5E1" />
    <rect x="60" y="80" width="140" height="12" rx="6" fill="#CBD5E1" />
    <rect x="60" y="110" width="170" height="12" rx="6" fill="#CBD5E1" />
    <text x="160" y="240" textAnchor="middle" fontFamily={FONT} fontSize="74" fill={color}>{price}</text>
    <text x="160" y="290" textAnchor="middle" fontFamily={FONT} fontSize="26" fill={BLACK}>TOTAL</text>
  </svg>
);

// Coin with dollar or text
const Coin: React.FC<{ w?: number; label?: string }> = ({ w = 140, label = '$' }) => (
  <svg width={w} height={w} viewBox="0 0 140 140">
    <circle cx="70" cy="70" r="62" fill={AMBER} stroke={BLACK} strokeWidth="7" />
    <circle cx="70" cy="70" r="46" fill="none" stroke={BLACK} strokeWidth="4" opacity="0.5" />
    <text x="70" y="88" textAnchor="middle" fontFamily={FONT} fontSize={label.length > 1 ? 40 : 58} fill={BLACK}>{label}</text>
  </svg>
);

// Glass jar that fills
const Jar: React.FC<{ w?: number; level: number }> = ({ w = 340, level }) => (
  <svg width={w} height={w * 1.2} viewBox="0 0 300 360">
    <rect x="70" y="10" width="160" height="40" rx="10" fill="#8B5E3C" stroke={BLACK} strokeWidth="6" />
    <rect x="30" y="50" width="240" height="300" rx="40" fill="#FFFFFF" fillOpacity="0.4" stroke={BLACK} strokeWidth="8" />
    <rect x="38" y={342 - 284 * level} width="224" height={284 * level} rx="14" fill={AMBER} opacity="0.85" />
    <text x="150" y="215" textAnchor="middle" fontFamily={FONT} fontSize="80" fill={BLACK}>$</text>
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cup = useSpr(0);
  const rec = useSpr(25);
  const coin = interpolate(frame, [110, 170], [0, 1], clamp);
  const price = frame < 90 ? '$4.35' : '$5.00';
  const jar = useSpr(100);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(52, AMBER)}>Your daily coffee</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
          <div style={{ transform: `scale(${cup})` }}><Coffee w={380} /></div>
          <div style={{ transform: `scale(${rec})` }}><Receipt w={400} price={price} color={frame < 90 ? BLACK : ACCENT} /></div>
        </div>
        <div style={{ position: 'relative', transform: `scale(${jar})` }}>
          <Jar w={340} level={0.15 + coin * 0.1} />
          <div style={{ position: 'absolute', left: 100, top: -260 + coin * 200, opacity: 1 - Math.max(0, coin - 0.85) * 6 }}>
            <Coin w={130} label="65¢" />
          </div>
        </div>
        <p style={headline(56, ACCENT)}>+ 65 cents saved</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const title = useSpr(0);
  const amt = Math.round(interpolate(frame, [30, 170], [0, 730], clamp));
  const cal = useSpr(10);
  const days = Math.max(0, Math.floor(interpolate(frame, [30, 170], [0, 28], clamp)));
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={{ ...headline(56, BLACK), transform: `scale(${title})` }}>Number one: the math</p>
        <div style={{ transform: `scale(${cal})` }}>
          <svg width="760" height="560" viewBox="0 0 760 560">
            <rect x="10" y="10" width="740" height="540" rx="28" fill={WHITE} stroke={BLACK} strokeWidth="7" />
            <rect x="10" y="10" width="740" height="100" rx="28" fill={ACCENT} />
            <text x="380" y="80" textAnchor="middle" fontFamily={FONT} fontSize="54" fill={BLACK}>EVERY DAY</text>
            {Array.from({ length: 28 }).map((_, i) => {
              const cx = 75 + (i % 7) * 100;
              const cy = 170 + Math.floor(i / 7) * 95;
              return (
                <g key={i}>
                  <rect x={cx - 38} y={cy - 34} width="76" height="68" rx="10" fill="#E2E8F0" />
                  {i < days ? <circle cx={cx} cy={cy} r="24" fill={AMBER} stroke={BLACK} strokeWidth="4" /> : null}
                </g>
              );
            })}
          </svg>
        </div>
        <p style={headline(44, BLACK)}>4 swipes x 50¢ = $2 a day</p>
        <p style={headline(120, ACCENT)}>${amt}</p>
        <p style={headline(40, BLACK)}>saved per year</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [20, 150], [0, 1], clamp);
  const pot = useSpr(0);
  const tree = useSpr(40, 9);
  const amt = Math.round(interpolate(frame, [20, 150], [0, 69000], clamp));
  const pts = '40,340 160,325 280,300 400,260 520,200 640,120 780,30';
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(52, WHITE)}>Number two: invest it</p>
        <svg width="860" height="400" viewBox="0 0 860 400">
          <line x1="30" y1="370" x2="830" y2="370" stroke={WHITE} strokeWidth="4" opacity="0.5" />
          <polyline points={pts} fill="none" stroke={ACCENT} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
          <text x="60" y="60" fontFamily={FONT} fontSize="40" fill={WHITE}>7% FOR 30 YEARS</text>
        </svg>
        <div style={{ transform: `scale(${pot})` }}>
          <svg width="420" height="460" viewBox="0 0 420 460">
            <g transform={`translate(210 300) scale(${tree}) translate(-210 -300)`}>
              <rect x="195" y="140" width="30" height="170" fill="#8B5E3C" stroke={BLACK} strokeWidth="5" />
              <circle cx="210" cy="110" r="90" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
              <circle cx="160" cy="150" r="55" fill="#34D399" stroke={BLACK} strokeWidth="5" />
              <circle cx="265" cy="145" r="55" fill="#34D399" stroke={BLACK} strokeWidth="5" />
              <text x="210" y="125" textAnchor="middle" fontFamily={FONT} fontSize="60" fill={BLACK}>$</text>
            </g>
            <path d="M110 310 H310 L290 440 H130 Z" fill="#C2410C" stroke={BLACK} strokeWidth="6" />
          </svg>
        </div>
        <p style={headline(110, ACCENT)}>${amt.toLocaleString('en-US')}</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const title = useSpr(0);
  const p = useSpr(60, 9);
  const a = interpolate(frame, [30, 100], [0, 1], clamp);
  const b = interpolate(frame, [80, 160], [0, 1], clamp);
  const mine = Math.round(a * 21900);
  const free = Math.round(b * 47100);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={{ ...headline(52, BLACK), transform: `scale(${title})` }}>Number three: compounding</p>
        <svg width="700" height="780" viewBox="0 0 700 780">
          <rect x="200" y={760 - a * 240} width="300" height={a * 240} rx="10" fill={AMBER} stroke={BLACK} strokeWidth="6" />
          <rect x="200" y={760 - a * 240 - b * 500} width="300" height={b * 500} rx="10" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
          <text x="350" y="670" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={BLACK}>YOU</text>
          <text x="350" y={Math.max(120, 760 - a * 240 - b * 250)} textAnchor="middle" fontFamily={FONT} fontSize="40" fill={BLACK}>FREE</text>
        </svg>
        <div style={{ display: 'flex', gap: 60 }}>
          <p style={headline(56, AMBER)}>${mine.toLocaleString('en-US')}</p>
          <p style={headline(56, ACCENT)}>+${free.toLocaleString('en-US')}</p>
        </div>
        <div style={{ transform: `scale(${p})` }}>
          <p style={headline(40, BLACK)}>Your money made the rest</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const phone = useSpr(0);
  const tog = interpolate(frame, [50, 70], [0, 1], clamp);
  const flow = interpolate(frame, [90, 180], [0, 1], clamp);
  const card = useSpr(80, 9);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <p style={headline(52, AMBER)}>Set it up once</p>
        <div style={{ transform: `scale(${phone})` }}>
          <svg width="420" height="720" viewBox="0 0 420 720">
            <rect x="20" y="10" width="380" height="700" rx="50" fill={WHITE} stroke={BLACK} strokeWidth="8" />
            <rect x="150" y="30" width="120" height="20" rx="10" fill={BLACK} />
            <text x="210" y="190" textAnchor="middle" fontFamily={FONT} fontSize="46" fill={BLACK}>ROUND-UPS</text>
            <rect x="110" y="260" width="200" height="100" rx="50" fill={tog > 0.5 ? ACCENT : '#94A3B8'} stroke={BLACK} strokeWidth="6" />
            <circle cx={150 + tog * 120} cy="310" r="38" fill={WHITE} stroke={BLACK} strokeWidth="6" />
            <text x="210" y="450" textAnchor="middle" fontFamily={FONT} fontSize="34" fill={BLACK}>{tog > 0.5 ? 'ON' : 'OFF'}</text>
            <rect x="80" y="500" width="260" height="110" rx="16" fill={ACCENT} />
            <text x="210" y="570" textAnchor="middle" fontFamily={FONT} fontSize="38" fill={BLACK}>INDEX FUND</text>
          </svg>
        </div>
        <div style={{ position: 'relative', width: 700, height: 200, transform: `scale(${card})` }}>
          <svg width="700" height="200" viewBox="0 0 700 200">
            <rect x="20" y="30" width="260" height="160" rx="18" fill={RED} stroke={WHITE} strokeWidth="6" />
            <rect x="20" y="70" width="260" height="30" fill={BLACK} />
            <rect x="40" y="130" width="90" height="16" rx="8" fill={WHITE} />
            <path d="M300 110 H620" stroke={WHITE} strokeWidth="6" strokeDasharray="16 12" />
            <circle cx={320 + flow * 290} cy="110" r="22" fill={AMBER} stroke={WHITE} strokeWidth="4" />
            <path d="M620 70 L690 110 L620 150 Z" fill={ACCENT} />
          </svg>
        </div>
        <p style={headline(42, WHITE)}>Point it at an index fund</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const check = interpolate(frame, [10, 50], [0, 1], clamp);
  const coin = useSpr(30, 8);
  const cta = useSpr(110, 9);
  const level = interpolate(frame, [60, 180], [0.1, 0.9], clamp);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <svg width="220" height="220" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="70" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
          <path d="M45 82 L70 108 L118 56" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="130" strokeDashoffset={130 * (1 - check)} />
        </svg>
        <p style={headline(52, BLACK)}>65 cents is never</p>
        <p style={headline(52, ACCENT)}>just 65 cents</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, transform: `scale(${coin})` }}>
          <Coin w={180} label="65¢" />
          <Jar w={300} level={level} />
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
