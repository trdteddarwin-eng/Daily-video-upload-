import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#3B82F6';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const GOLD = '#F59E0B';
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

const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const x0 = cx + r * Math.sin(a0);
  const y0 = cy - r * Math.cos(a0);
  const x1 = cx + r * Math.sin(a1);
  const y1 = cy - r * Math.cos(a1);
  const big = a1 - a0 > Math.PI ? 1 : 0;
  return `M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 ${big} 1 ${x1} ${y1} Z`;
};

const House: React.FC<{ w?: number }> = ({ w = 360 }) => (
  <svg width={w} height={w * 0.9} viewBox="0 0 300 270">
    <path d="M150 15 L285 120 H15 Z" fill={RED} stroke={WHITE} strokeWidth="7" strokeLinejoin="round" />
    <rect x="40" y="120" width="220" height="140" fill={ACCENT} stroke={WHITE} strokeWidth="7" />
    <rect x="125" y="170" width="50" height="90" rx="6" fill={GOLD} stroke={BLACK} strokeWidth="5" />
    <rect x="60" y="145" width="45" height="40" fill={WHITE} stroke={BLACK} strokeWidth="4" />
    <rect x="195" y="145" width="45" height="40" fill={WHITE} stroke={BLACK} strokeWidth="4" />
  </svg>
);

const PiggyBank: React.FC<{ w?: number; fill?: number }> = ({ w = 420, fill = 1 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <ellipse cx="140" cy="130" rx="105" ry="80" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" />
    <path d="M60 70 L80 30 L110 62 Z" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <rect x="225" y="105" width="50" height="50" rx="14" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
    <circle cx="205" cy="105" r="9" fill={BLACK} />
    <rect x="90" y="190" width="28" height="40" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
    <rect x="165" y="190" width="28" height="40" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
    <rect x="115" y="56" width="70" height="12" rx="6" fill={BLACK} />
    <circle cx="150" cy={130 - 20 * fill} r={22 * fill} fill={GOLD} stroke={BLACK} strokeWidth="4" />
    <text x="150" y={138 - 20 * fill} textAnchor="middle" fontFamily={FONT} fontSize={22 * fill} fill={BLACK}>$</text>
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const pie = useSpr(0, 14);
  const p = interpolate(frame, [10, 90], [0, 1], clamp);
  const tag = useSpr(100, 9);
  const crack = interpolate(frame, [120, 150], [0, 1], clamp);
  const a1 = p * Math.PI * 2 * 0.5;
  const a2 = p * Math.PI * 2 * 0.8;
  const a3 = p * Math.PI * 2;
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(56, GOLD)}>The famous budget rule</p>
        <div style={{ transform: `scale(${pie})` }}>
          <svg width="700" height="700" viewBox="0 0 300 300">
            <path d={arc(150, 150, 130, 0, Math.max(0.001, a1))} fill={ACCENT} stroke={WHITE} strokeWidth="4" />
            <path d={arc(150, 150, 130, a1, Math.max(a1 + 0.001, a2))} fill={GOLD} stroke={WHITE} strokeWidth="4" />
            <path d={arc(150, 150, 130, a2, Math.max(a2 + 0.001, a3))} fill={GREEN} stroke={WHITE} strokeWidth="4" />
            <text x="215" y="110" fontFamily={FONT} fontSize="30" fill={WHITE}>50</text>
            <text x="80" y="250" fontFamily={FONT} fontSize="30" fill={BLACK}>30</text>
            <text x="85" y="95" fontFamily={FONT} fontSize="30" fill={BLACK}>20</text>
            <path d={`M150 150 L${150 + 40 * crack} ${150 - 130 * crack} L${150 - 10 * crack} ${150 - 80 * crack}`} fill="none" stroke={RED} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ transform: `scale(${tag})` }}>
          <p style={headline(64, RED)}>Written in 2005</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Bar: React.FC<{ w?: number; pct: number; max?: number; line?: number; label: string }> = ({ w = 840, pct, max = 50, line = 30, label }) => {
  const col = pct > line ? RED : GREEN;
  return (
    <svg width={w} height="150" viewBox="0 0 840 150">
      <rect x="10" y="40" width="820" height="60" rx="30" fill="#374151" stroke={WHITE} strokeWidth="5" />
      <rect x="10" y="40" width={Math.max(0, (820 * pct) / max)} height="60" rx="30" fill={col} />
      <line x1={10 + (820 * line) / max} y1="20" x2={10 + (820 * line) / max} y2="120" stroke={GOLD} strokeWidth="6" strokeDasharray="10 8" />
      <text x="420" y="142" textAnchor="middle" fontFamily={FONT} fontSize="34" fill={WHITE}>{label}</text>
    </svg>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const house = useSpr(0);
  const tag = useSpr(40, 9);
  const pct = interpolate(frame, [60, 150], [0, 40], clamp);
  const pop = useSpr(150, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(64, BLACK)}>Number one</p>
        <div style={{ position: 'relative', transform: `scale(${house})` }}>
          <House w={480} />
          <div style={{ position: 'absolute', right: -150, top: 20, transform: `scale(${tag}) rotate(10deg)` }}>
            <svg width="220" height="130" viewBox="0 0 220 130">
              <path d="M10 20 H160 L210 65 L160 110 H10 Z" fill={GOLD} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
              <text x="80" y="76" textAnchor="middle" fontFamily={FONT} fontSize="34" fill={BLACK}>RENT</text>
            </svg>
          </div>
        </div>
        <p style={headline(120, pct > 30 ? RED : BLACK)}>{Math.round(pct)}%</p>
        <Bar pct={pct} label="of your paycheck on housing" />
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(44, RED)}>Needs get 50%...</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const check = useSpr(0);
  const w = interpolate(frame, [40, 140], [0, 3500], clamp);
  const over = w > 2500;
  const pop = useSpr(150, 9);
  const items = ['Rent', 'Car', 'Insurance', 'Groceries'];
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(64, WHITE)}>Number two</p>
        <div style={{ transform: `scale(${check})` }}>
          <svg width="800" height="300" viewBox="0 0 400 150">
            <rect x="8" y="8" width="384" height="134" rx="12" fill="#D1FAE5" stroke={WHITE} strokeWidth="6" />
            <circle cx="70" cy="75" r="36" fill={GREEN} stroke={BLACK} strokeWidth="4" />
            <text x="70" y="88" textAnchor="middle" fontFamily={FONT} fontSize="38" fill={WHITE}>$</text>
            <text x="300" y="72" textAnchor="middle" fontFamily={FONT} fontSize="50" fill={BLACK}>$5,000</text>
            <text x="300" y="108" textAnchor="middle" fontFamily={FONT} fontSize="20" fill={BLACK}>TAKE-HOME</text>
          </svg>
        </div>
        <svg width="860" height="130" viewBox="0 0 860 130">
          <rect x="10" y="30" width="840" height="60" rx="30" fill="#374151" stroke={WHITE} strokeWidth="5" />
          <rect x="10" y="30" width={Math.max(0, (840 * w) / 5000)} height="60" rx="30" fill={over ? RED : GREEN} />
          <line x1={10 + (840 * 2500) / 5000} y1="10" x2={10 + (840 * 2500) / 5000} y2="110" stroke={GOLD} strokeWidth="6" strokeDasharray="10 8" />
          <text x="430" y="125" textAnchor="middle" fontFamily={FONT} fontSize="30" fill={GOLD}>50% = $2,500</text>
        </svg>
        <p style={headline(96, over ? RED : WHITE)}>${Math.round(w).toLocaleString()}</p>
        <p style={headline(36, WHITE)}>{items.join(' + ')}</p>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(52, RED)}>Something breaks</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const pig = useSpr(0);
  const fill = interpolate(frame, [40, 150], [1, 0], clamp);
  const bills = Math.max(0, Math.floor(interpolate(frame, [30, 150], [0, 6], clamp)));
  const pop = useSpr(155, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(64, BLACK)}>Number three</p>
        <div style={{ transform: `scale(${pig}) translateY(${(1 - fill) * 20}px)` }}>
          <PiggyBank w={640} fill={fill} />
        </div>
        <div style={{ ...center, flexDirection: 'row', gap: 16, height: 150 }}>
          {Array.from({ length: bills }, (_, i) => {
            const s = spring({ frame: frame - (30 + i * 20), fps: 30, config: { damping: 9 } });
            return (
              <svg key={i} width="120" height="140" viewBox="0 0 80 100" style={{ transform: `scale(${s}) rotate(${(i % 2 === 0 ? -6 : 6)}deg)` }}>
                <rect x="6" y="4" width="68" height="92" rx="6" fill={WHITE} stroke={BLACK} strokeWidth="4" />
                <rect x="16" y="18" width="48" height="8" fill={RED} />
                <rect x="16" y="38" width="48" height="6" fill="#9CA3AF" />
                <rect x="16" y="54" width="36" height="6" fill="#9CA3AF" />
                <text x="40" y="86" textAnchor="middle" fontFamily={FONT} fontSize="14" fill={RED}>DUE</text>
              </svg>
            );
          })}
        </div>
        <p style={headline(56, RED)}>The 20% breaks first</p>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(44, BLACK)}>Savings = leftovers = $0</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const check = useSpr(0);
  const arrow1 = interpolate(frame, [40, 90], [0, 1], clamp);
  const arrow2 = interpolate(frame, [100, 150], [0, 1], clamp);
  const pig = useSpr(80, 9);
  const wal = useSpr(140, 9);
  const pop = useSpr(170, 9);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(60, GOLD)}>Flip the order</p>
        <div style={{ transform: `scale(${check})` }}>
          <svg width="700" height="220" viewBox="0 0 400 130">
            <rect x="8" y="8" width="384" height="114" rx="12" fill="#D1FAE5" stroke={WHITE} strokeWidth="6" />
            <circle cx="70" cy="65" r="34" fill={GREEN} stroke={BLACK} strokeWidth="4" />
            <text x="70" y="78" textAnchor="middle" fontFamily={FONT} fontSize="36" fill={WHITE}>$</text>
            <text x="280" y="78" textAnchor="middle" fontFamily={FONT} fontSize="48" fill={BLACK}>PAYDAY</text>
          </svg>
        </div>
        <svg width="200" height="150" viewBox="0 0 200 150">
          <line x1="100" y1="10" x2="100" y2={10 + 100 * arrow1} stroke={GREEN} strokeWidth="12" strokeLinecap="round" />
          <path d={`M60 ${50 + 100 * arrow1} L100 ${100 + 40 * arrow1} L140 ${50 + 100 * arrow1} Z`} fill={GREEN} opacity={arrow1} />
        </svg>
        <div style={{ transform: `scale(${pig})` }}>
          <PiggyBank w={420} />
        </div>
        <p style={headline(52, GREEN)}>First: $500 saved</p>
        <svg width="840" height="60" viewBox="0 0 840 60">
          <line x1="40" y1="30" x2={40 + 760 * arrow2} y2="30" stroke={WHITE} strokeWidth="8" strokeLinecap="round" />
          <path d={`M${20 + 760 * arrow2} 8 L${60 + 760 * arrow2} 30 L${20 + 760 * arrow2} 52 Z`} fill={WHITE} opacity={arrow2} />
        </svg>
        <div style={{ transform: `scale(${wal})` }}>
          <svg width="260" height="190" viewBox="0 0 200 150">
            <rect x="10" y="30" width="170" height="110" rx="16" fill={GOLD} stroke={WHITE} strokeWidth="6" />
            <rect x="120" y="68" width="70" height="40" rx="12" fill={BLACK} stroke={WHITE} strokeWidth="5" />
            <circle cx="142" cy="88" r="7" fill={WHITE} />
            <path d="M25 30 L110 8 L150 30" fill="none" stroke={WHITE} strokeWidth="6" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(44, WHITE)}>Then live guilt-free</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const phone = useSpr(0);
  const cta = useSpr(150, 9);
  const pig = useSpr(120, 9);
  const items = ['Auto-transfer on payday', 'Start with 10%', 'Raise 1% every few months'];
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(60, BLACK)}>Your move</p>
        <div style={{ ...center, flexDirection: 'row', gap: 40 }}>
          <div style={{ transform: `scale(${phone})` }}>
            <svg width="260" height="440" viewBox="0 0 130 220">
              <rect x="8" y="6" width="114" height="208" rx="20" fill={BLACK} stroke={ACCENT} strokeWidth="6" />
              <rect x="20" y="30" width="90" height="150" rx="8" fill={WHITE} />
              <rect x="30" y="50" width="70" height="40" rx="6" fill={GREEN} />
              <rect x="30" y="104" width="50" height="8" rx="4" fill="#9CA3AF" />
              <rect x="30" y="124" width="70" height="8" rx="4" fill="#9CA3AF" />
              <circle cx="65" cy="198" r="7" fill={WHITE} />
            </svg>
          </div>
          <div style={{ transform: `scale(${pig})` }}>
            <PiggyBank w={420} />
          </div>
        </div>
        <div style={{ ...center, gap: 28, alignItems: 'flex-start' }}>
          {items.map((t, i) => {
            const s = spring({ frame: frame - (30 + i * 30), fps: 30, config: { damping: 10 } });
            return (
              <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 24, transform: `translateX(${(1 - s) * 400}px)`, opacity: s }}>
                <svg width="64" height="64" viewBox="0 0 64 64">
                  <rect x="4" y="4" width="56" height="56" rx="12" fill={ACCENT} stroke={BLACK} strokeWidth="5" />
                  <path d="M16 34 L28 46 L48 20" fill="none" stroke={WHITE} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p style={{ ...headline(38, BLACK), textAlign: 'left' }}>{t}</p>
              </div>
            );
          })}
        </div>
        <div style={{ transform: `scale(${cta})` }}>
          <p style={headline(48, ACCENT)}>Follow for daily money moves</p>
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
