import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#10B981';
const AMBER = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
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

const useSpr = (delay: number, damping = 12) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

// Paycheck envelope with a $ stamp
const Envelope: React.FC<{ w?: number; fill?: string }> = ({ w = 220, fill = '#FDE68A' }) => (
  <svg width={w} height={w * 0.68} viewBox="0 0 220 150">
    <rect x="6" y="6" width="208" height="138" rx="10" fill={fill} stroke={BLACK} strokeWidth="6" />
    <path d="M10 14 L110 86 L210 14" fill="none" stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="110" cy="108" r="22" fill={ACCENT} stroke={BLACK} strokeWidth="4" />
    <text x="110" y="118" textAnchor="middle" fontFamily={FONT} fontSize="28" fill={BLACK}>$</text>
  </svg>
);

// Wall calendar with a grid of days; highlighted indexes get a green dot
const Calendar: React.FC<{ w?: number; marks: number[]; show: number; fg: string; bg: string }> = ({ w = 700, marks, show, fg, bg }) => {
  const cells = Array.from({ length: 28 }, (_, i) => i);
  return (
    <svg width={w} height={w * 0.9} viewBox="0 0 700 630">
      <rect x="10" y="40" width="680" height="580" rx="24" fill={bg} stroke={fg} strokeWidth="8" />
      <rect x="10" y="40" width="680" height="110" rx="24" fill={RED} stroke={fg} strokeWidth="8" />
      <rect x="160" y="10" width="26" height="70" rx="10" fill={fg} />
      <rect x="514" y="10" width="26" height="70" rx="10" fill={fg} />
      {cells.map((i) => {
        const cx = 70 + (i % 7) * 93;
        const cy = 210 + Math.floor(i / 7) * 100;
        const idx = marks.indexOf(i);
        const on = idx >= 0 && show > idx;
        return (
          <g key={i}>
            <rect x={cx - 34} y={cy - 34} width="68" height="68" rx="12" fill={on ? ACCENT : 'none'} stroke={fg} strokeWidth="3" opacity={on ? 1 : 0.45} />
            <text x={cx} y={cy + 10} textAnchor="middle" fontFamily={FONT} fontSize="28" fill={on ? BLACK : fg} opacity={on ? 1 : 0.6}>{i + 1}</text>
            {on ? <text x={cx} y={cy - 18} textAnchor="middle" fontFamily={FONT} fontSize="22" fill={BLACK}>$</text> : null}
          </g>
        );
      })}
    </svg>
  );
};

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const intro = useSpr(0, 14);
  const tag = useSpr(15, 9);
  const show = Math.floor(interpolate(frame, [40, 140], [0, 2.99], clamp)) + 1;
  const drop = interpolate(frame, [40, 100], [-300, 0], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <div style={{ transform: `scale(${tag})` }}>
          <p style={headline(64, AMBER)}>Paid every 2 weeks</p>
        </div>
        <div style={{ transform: `scale(${intro})`, position: 'relative' }}>
          <Calendar w={800} marks={[4, 18]} show={show - 1} fg={WHITE} bg="#1E1E1E" />
          <div style={{ position: 'absolute', right: -20, top: -60 + drop * 0.3 }}>
            <Envelope w={240} />
          </div>
        </div>
        <p style={headline(72, ACCENT)}>A hidden bonus</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const intro = useSpr(0);
  const n = Math.round(interpolate(frame, [30, 150], [0, 26], clamp));
  const pop = useSpr(150, 9);
  const count = Math.max(0, Math.floor(n));
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(64, BLACK)}>Number one: the math</p>
        <div style={{ transform: `scale(${intro})`, display: 'flex', flexWrap: 'wrap', width: 900, justifyContent: 'center', gap: 6 }}>
          {Array.from({ length: count }, (_, i) => (
            <div key={i} style={{ opacity: i >= 24 ? 1 : 0.85 }}>
              <Envelope w={150} fill={i >= 24 ? '#6EE7B7' : '#FDE68A'} />
            </div>
          ))}
        </div>
        <p style={headline(150, ACCENT)}>{n}</p>
        <p style={headline(48, BLACK)}>paychecks, not 24</p>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(52, RED)}>Rent is monthly</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const intro = useSpr(0);
  const show = Math.floor(interpolate(frame, [40, 130], [0, 3.99], clamp));
  const pop = useSpr(150, 9);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(60, AMBER)}>Number two: extra months</p>
        <div style={{ transform: `scale(${intro})` }}>
          <Calendar w={820} marks={[4, 11, 18]} show={Math.min(3, show)} fg={WHITE} bg="#1E1E1E" />
        </div>
        <p style={headline(90, ACCENT)}>3 paydays</p>
        <p style={headline(44, WHITE)}>Same rent. Same bills.</p>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(56, AMBER)}>Twice a year</p>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Bag: React.FC<{ w?: number; color: string }> = ({ w = 160, color }) => (
  <svg width={w} height={w * 1.1} viewBox="0 0 160 176">
    <path d="M30 60 H130 L142 166 H18 Z" fill={color} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M55 60 C55 20 105 20 105 60" fill="none" stroke={BLACK} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const a = useSpr(0);
  const b = useSpr(30, 10);
  const total = Math.round(interpolate(frame, [50, 110], [0, 4000], clamp));
  const leave = interpolate(frame, [130, 205], [0, 1], clamp);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(60, BLACK)}>Take-home: $2,000</p>
        <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
          <div style={{ transform: `scale(${a})` }}><Envelope w={340} fill="#6EE7B7" /></div>
          <p style={headline(100, BLACK)}>+</p>
          <div style={{ transform: `scale(${b})` }}><Envelope w={340} fill="#6EE7B7" /></div>
        </div>
        <p style={headline(140, ACCENT)}>${total.toLocaleString()}</p>
        <div style={{ display: 'flex', gap: 30, height: 200, alignItems: 'flex-end' }}>
          {[AMBER, RED, BLUE].map((c, i) => (
            <div key={i} style={{ transform: `translateY(${-leave * 160}px) translateX(${leave * (i - 1) * 120}px)`, opacity: 1 - leave * 0.9 }}>
              <Bag w={160} color={c} />
            </div>
          ))}
        </div>
        <p style={headline(46, RED)}>Gone to dinners and boxes</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Piggy: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <ellipse cx="140" cy="130" rx="105" ry="80" fill="#F9A8D4" stroke={WHITE} strokeWidth="6" />
    <path d="M60 70 L80 30 L110 62 Z" fill="#F9A8D4" stroke={WHITE} strokeWidth="6" strokeLinejoin="round" />
    <rect x="225" y="105" width="50" height="50" rx="14" fill="#F9A8D4" stroke={WHITE} strokeWidth="6" />
    <circle cx="205" cy="105" r="9" fill={BLACK} />
    <rect x="90" y="190" width="28" height="40" rx="8" fill="#F9A8D4" stroke={WHITE} strokeWidth="6" />
    <rect x="165" y="190" width="28" height="40" rx="8" fill="#F9A8D4" stroke={WHITE} strokeWidth="6" />
    <rect x="115" y="56" width="70" height="12" rx="6" fill={BLACK} />
  </svg>
);

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const pig = useSpr(0);
  const coinY = interpolate(frame, [20, 80], [-360, -20], clamp);
  const earn = Math.round(interpolate(frame, [100, 180], [0, 160], clamp));
  const pop = useSpr(100, 9);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(60, AMBER)}>Number three: the fix</p>
        <div style={{ position: 'relative', transform: `scale(${pig})` }}>
          <Piggy w={600} />
          <svg width="130" height="130" viewBox="0 0 120 120" style={{ position: 'absolute', left: 230, top: coinY, opacity: coinY < -30 ? 1 : 0.9 }}>
            <circle cx="60" cy="60" r="50" fill={AMBER} stroke={WHITE} strokeWidth="6" />
            <text x="60" y="78" textAnchor="middle" fontFamily={FONT} fontSize="52" fill={BLACK}>$</text>
          </svg>
        </div>
        <p style={headline(100, ACCENT)}>$4,000</p>
        <div style={{ transform: `scale(${pop})` }}>
          <p style={headline(56, WHITE)}>4% earns +${earn}</p>
        </div>
        <p style={headline(44, AMBER)}>Budget off 24 checks</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const cal = useSpr(0);
  const circle = interpolate(frame, [40, 100], [0, 1], clamp);
  const check = interpolate(frame, [110, 140], [0, 1], clamp);
  const cta = useSpr(150, 9);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(60, BLACK)}>Circle them today</p>
        <div style={{ position: 'relative', transform: `scale(${cal})` }}>
          <Calendar w={780} marks={[4, 18]} show={2} fg={BLACK} bg={WHITE} />
          <svg width="780" height="702" viewBox="0 0 780 702" style={{ position: 'absolute', left: 0, top: 0 }}>
            <ellipse cx="390" cy="360" rx="370" ry="300" fill="none" stroke={RED} strokeWidth="12" strokeDasharray="2200" strokeDashoffset={2200 * (1 - circle)} strokeLinecap="round" />
          </svg>
        </div>
        <svg width="150" height="150" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="70" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
          <path d="M45 82 L70 108 L118 56" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="130" strokeDashoffset={130 * (1 - check)} />
        </svg>
        <p style={headline(52, BLACK)}>Send extras to savings</p>
        <div style={{ transform: `scale(${cta})` }}>
          <p style={headline(46, ACCENT)}>Follow for daily money moves</p>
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
