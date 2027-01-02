import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#10B981';
const RED = '#EF4444';
const AMBER = '#F59E0B';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const SLATE = '#CBD5E1';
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

const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

// Check made out for an amount
const Check: React.FC<{ w?: number; amount: string }> = ({ w = 800, amount }) => (
  <svg width={w} height={w * 0.45} viewBox="0 0 800 360">
    <rect x="10" y="10" width="780" height="340" rx="18" fill={WHITE} stroke={BLACK} strokeWidth="8" />
    <text x="50" y="70" fontFamily={FONT} fontSize="32" fill={BLACK}>US TREASURY</text>
    <rect x="50" y="130" width="420" height="10" rx="5" fill={SLATE} />
    <rect x="50" y="170" width="300" height="10" rx="5" fill={SLATE} />
    <rect x="520" y="110" width="230" height="80" rx="10" fill="none" stroke={BLACK} strokeWidth="5" />
    <text x="635" y="168" textAnchor="middle" fontFamily={FONT} fontSize="54" fill={ACCENT}>{amount}</text>
    <path d="M50 300 C100 250 130 330 180 280 S250 290 300 280" fill="none" stroke={BLACK} strokeWidth="6" strokeLinecap="round" />
    <rect x="450" y="290" width="300" height="10" rx="5" fill={SLATE} />
  </svg>
);

// Gov building with columns
const Building: React.FC<{ w?: number }> = ({ w = 520 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 520 416">
    <path d="M260 20 L500 140 H20 Z" fill={WHITE} stroke={BLACK} strokeWidth="7" strokeLinejoin="round" />
    <circle cx="260" cy="95" r="22" fill={ACCENT} />
    {[60, 150, 240, 330, 420].map((x) => (
      <rect key={x} x={x} y="150" width="40" height="190" fill={WHITE} stroke={BLACK} strokeWidth="6" />
    ))}
    <rect x="20" y="340" width="480" height="24" fill={WHITE} stroke={BLACK} strokeWidth="6" />
    <rect x="0" y="364" width="520" height="30" fill={WHITE} stroke={BLACK} strokeWidth="6" />
  </svg>
);

// Money bag
const Bag: React.FC<{ w?: number; label?: string }> = ({ w = 240, label = '$' }) => (
  <svg width={w} height={w * 1.05} viewBox="0 0 240 252">
    <path d="M85 40 L60 10 L100 25 L120 5 L140 25 L180 10 L155 40 Z" fill={AMBER} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M85 40 H155 C230 110 240 240 120 245 C0 240 10 110 85 40 Z" fill={AMBER} stroke={BLACK} strokeWidth="7" />
    <text x="120" y="190" textAnchor="middle" fontFamily={FONT} fontSize="100" fill={BLACK}>{label}</text>
  </svg>
);

// Piggy bank
const Piggy: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 420 336">
    <ellipse cx="200" cy="190" rx="165" ry="115" fill="#F9A8D4" stroke={BLACK} strokeWidth="7" />
    <path d="M90 100 L110 50 L150 90 Z" fill="#F9A8D4" stroke={BLACK} strokeWidth="7" strokeLinejoin="round" />
    <rect x="80" y="270" width="50" height="60" rx="12" fill="#F9A8D4" stroke={BLACK} strokeWidth="7" />
    <rect x="250" y="270" width="50" height="60" rx="12" fill="#F9A8D4" stroke={BLACK} strokeWidth="7" />
    <ellipse cx="350" cy="185" rx="45" ry="36" fill="#F472B6" stroke={BLACK} strokeWidth="7" />
    <circle cx="340" cy="185" r="6" fill={BLACK} />
    <circle cx="362" cy="185" r="6" fill={BLACK} />
    <circle cx="300" cy="145" r="9" fill={BLACK} />
    <rect x="150" y="82" width="90" height="12" rx="6" fill={BLACK} />
    <path d="M40 170 C10 160 10 130 30 135" fill="none" stroke={BLACK} strokeWidth="7" strokeLinecap="round" />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const s = useSpr(5);
  const stamp = useSpr(60, 9);
  const q = Math.sin(frame / 8) * 14;
  const count = interpolate(frame, [20, 90], [0, 3000], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <div style={{ ...headline(90, WHITE), opacity: interpolate(frame, [0, 20], [0, 1], clamp) }}>Tax refund?</div>
        <div style={{ transform: `scale(${0.4 + 0.6 * s}) rotate(${(1 - s) * -12}deg)`, position: 'relative' }}>
          <Check w={900} amount={money(count)} />
          <div style={{
            position: 'absolute', right: 40, bottom: 20, transform: `scale(${stamp}) rotate(-14deg)`,
            border: `8px solid ${ACCENT}`, color: ACCENT, fontFamily: FONT, fontSize: 64, padding: '4px 22px', borderRadius: 12,
          }}>REFUND</div>
        </div>
        <div style={{ fontFamily: FONT, fontSize: 200, color: AMBER, transform: `translateY(${q}px)`, opacity: interpolate(frame, [110, 130], [0, 1], clamp) }}>?</div>
        <div style={{ ...headline(56, ACCENT), opacity: interpolate(frame, [140, 165], [0, 1], clamp) }}>Your money. Returned late.</div>
      </AbsoluteFill>
    </FadeScene>
  );
};

// Paycheck with bite taken
const Paycheck: React.FC<{ w?: number; bite?: number }> = ({ w = 700, bite = 0 }) => (
  <svg width={w} height={w * 0.42} viewBox="0 0 700 294">
    <rect x="10" y="10" width="680" height="274" rx="16" fill={WHITE} stroke={BLACK} strokeWidth="8" />
    <text x="40" y="70" fontFamily={FONT} fontSize="34" fill={BLACK}>PAYCHECK</text>
    <rect x="40" y="100" width="300" height="12" rx="6" fill={SLATE} />
    <rect x="40" y="130" width="220" height="12" rx="6" fill={SLATE} />
    <rect x="40" y="190" width={400 * (1 - bite)} height="44" rx="8" fill={ACCENT} />
    <rect x={40 + 400 * (1 - bite)} y="190" width={400 * bite} height="44" rx="8" fill={RED} />
    <text x="640" y="250" textAnchor="end" fontFamily={FONT} fontSize="44" fill={BLACK}>TAX</text>
  </svg>
);

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bite = interpolate(frame, [10, 50], [0, 0.35], clamp);
  const filled = Math.max(0, Math.min(12, Math.floor((frame - 50) / 9)));
  const total = filled * 250;
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <div style={{ ...headline(64, BLACK), opacity: interpolate(frame, [0, 15], [0, 1], clamp) }}>Number one: overwithheld</div>
        <Paycheck w={900} bite={bite} />
        <div style={{ display: 'flex', flexWrap: 'wrap', width: 900, gap: 16, justifyContent: 'center' }}>
          {Array.from({ length: 12 }).map((_, i) => {
            const on = i < filled;
            const sp = spring({ frame: frame - (50 + i * 9), fps, config: { damping: 10 } });
            return (
              <div key={i} style={{
                width: 205, height: 120, borderRadius: 14, border: `5px solid ${BLACK}`,
                background: on ? ACCENT : WHITE, transform: `scale(${on ? 0.85 + 0.15 * sp : 1})`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: FONT,
              }}>
                <div style={{ fontSize: 28, color: on ? WHITE : '#94A3B8' }}>{MONTHS[i]}</div>
                <div style={{ fontSize: 34, color: on ? WHITE : '#94A3B8' }}>$250</div>
              </div>
            );
          })}
        </div>
        <div style={{ ...headline(120, ACCENT) }}>{money(total)}</div>
        <div style={{ ...headline(44, BLACK), opacity: interpolate(frame, [150, 175], [0, 1], clamp) }}>Sitting in the IRS's pocket</div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const s = useSpr(5);
  const bagX = interpolate(frame, [20, 80], [-380, 120], clamp);
  const bagOp = interpolate(frame, [70, 90], [1, 0], clamp);
  const pulse = 1 + Math.sin(frame / 6) * 0.06;
  const zero = useSpr(90, 8);
  const pig = useSpr(130);
  const plus = interpolate(frame, [140, 190], [0, 135], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <div style={{ ...headline(64, WHITE), opacity: interpolate(frame, [0, 15], [0, 1], clamp) }}>Number two: zero interest</div>
        <div style={{ position: 'relative', width: 900, height: 460, transform: `scale(${s})` }}>
          <div style={{ position: 'absolute', left: 190, top: 20 }}><Building w={520} /></div>
          <div style={{ position: 'absolute', left: bagX, top: 230, opacity: bagOp }}><Bag w={200} /></div>
        </div>
        <div style={{ fontFamily: FONT, fontSize: 200, color: RED, transform: `scale(${zero * pulse})` }}>0%</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 30, transform: `scale(${pig})` }}>
          <Piggy w={300} />
          <div style={{ ...headline(40, WHITE), textAlign: 'left' }}>4.5% savings<br /><span style={{ color: ACCENT, fontSize: 80 }}>+{money(plus)}</span></div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};
const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = interpolate(frame, [20, 170], [0, 43000], clamp);
  const years = Array.from({ length: 10 }).map((_, i) => {
    const y = i + 1;
    const val = 250 * 12 * ((Math.pow(1.07, y) - 1) / 0.07);
    return val;
  });
  const maxH = 460;
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <div style={{ ...headline(60, BLACK), opacity: interpolate(frame, [0, 15], [0, 1], clamp) }}>$250 a month at 7%</div>
        <Piggy w={380} />
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: maxH + 40, width: 900 }}>
          {years.map((v, i) => {
            const sp = spring({ frame: frame - (20 + i * 14), fps, config: { damping: 14 } });
            const h = (v / years[9]) * maxH * sp;
            return (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 78 }}>
                <div style={{ width: 78, height: Math.max(0, h), background: i === 9 ? ACCENT : '#34D399', border: `4px solid ${BLACK}`, borderRadius: 8 }} />
                <div style={{ fontFamily: FONT, fontSize: 24, color: BLACK, marginTop: 6 }}>{'Y' + (i + 1)}</div>
              </div>
            );
          })}
        </div>
        <div style={{ ...headline(130, ACCENT) }}>{money(total)}</div>
        <div style={{ ...headline(44, BLACK), opacity: interpolate(frame, [170, 195], [0, 1], clamp) }}>In ten years</div>
      </AbsoluteFill>
    </FadeScene>
  );
};

// W-4 form with checkbox and pencil
const Form: React.FC<{ w?: number; check: number }> = ({ w = 560, check }) => (
  <svg width={w} height={w * 1.3} viewBox="0 0 560 728">
    <rect x="10" y="10" width="540" height="708" rx="14" fill={WHITE} stroke={BLACK} strokeWidth="8" />
    <text x="280" y="80" textAnchor="middle" fontFamily={FONT} fontSize="60" fill={BLACK}>FORM W-4</text>
    {[130, 190, 250].map((y) => (
      <rect key={y} x="50" y={y} width="460" height="14" rx="7" fill={SLATE} />
    ))}
    <rect x="50" y="330" width="60" height="60" rx="8" fill="none" stroke={BLACK} strokeWidth="6" />
    <path d="M62 362 L80 380 L102 338" fill="none" stroke={ACCENT} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="90" strokeDashoffset={90 * (1 - check)} />
    <rect x="140" y="352" width="300" height="14" rx="7" fill={SLATE} />
    <rect x="50" y="430" width="460" height="14" rx="7" fill={SLATE} />
    <rect x="50" y="490" width="360" height="14" rx="7" fill={SLATE} />
    <path d="M60 640 C110 590 140 670 190 620 S260 630 320 620" fill="none" stroke={BLACK} strokeWidth="6" strokeLinecap="round" />
  </svg>
);

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const slide = useSpr(5, 14);
  const check = interpolate(frame, [60, 90], [0, 1], clamp);
  const pay = interpolate(frame, [100, 150], [2000, 2250], clamp);
  const payS = useSpr(100);
  const penX = interpolate(frame, [40, 70], [300, 0], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={center}>
        <div style={{ ...headline(64, WHITE), opacity: interpolate(frame, [0, 15], [0, 1], clamp) }}>Number three: new W-4</div>
        <div style={{ position: 'relative', transform: `translateX(${(1 - slide) * 800}px)` }}>
          <Form w={520} check={check} />
          <svg width="200" height="60" viewBox="0 0 200 60" style={{ position: 'absolute', left: 90 + penX, top: 360, transform: 'rotate(-35deg)', opacity: interpolate(frame, [40, 50, 90, 105], [0, 1, 1, 0], clamp) }}>
            <rect x="0" y="15" width="150" height="30" rx="4" fill={AMBER} stroke={BLACK} strokeWidth="5" />
            <path d="M150 15 L195 30 L150 45 Z" fill={WHITE} stroke={BLACK} strokeWidth="5" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ ...headline(48, AMBER), opacity: interpolate(frame, [30, 50], [0, 1], clamp) }}>10 minutes</div>
        <div style={{ transform: `scale(${0.6 + 0.4 * payS})`, opacity: payS }}>
          <Paycheck w={760} bite={0} />
          <div style={{ ...headline(90, ACCENT), marginTop: 10 }}>{money(pay)}</div>
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};
const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const s = useSpr(5);
  const tilt = interpolate(frame, [10, 90], [-12, 0], clamp);
  const wob = frame > 90 ? Math.sin((frame - 90) / 10) * 0.8 * Math.exp(-(frame - 90) / 40) : 0;
  const angle = tilt + wob;
  const check = useSpr(110, 9);
  const zero = interpolate(frame, [20, 90], [3000, 0], clamp);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={center}>
        <div style={{ ...headline(64, BLACK), opacity: interpolate(frame, [0, 15], [0, 1], clamp) }}>Aim for zero</div>
        <div style={{ transform: `scale(${s})` }}>
          <svg width="900" height="520" viewBox="0 0 900 520">
            <rect x="420" y="120" width="60" height="330" fill={WHITE} stroke={BLACK} strokeWidth="7" />
            <rect x="300" y="450" width="300" height="40" rx="8" fill={WHITE} stroke={BLACK} strokeWidth="7" />
            <g transform={`rotate(${angle} 450 120)`}>
              <rect x="80" y="108" width="740" height="24" rx="10" fill={AMBER} stroke={BLACK} strokeWidth="7" />
              <path d="M80 132 L40 250 H200 Z" fill="none" stroke={BLACK} strokeWidth="5" />
              <path d="M820 132 L780 250 H940 Z" fill="none" stroke={BLACK} strokeWidth="5" transform="translate(-80 0)" />
              <rect x="20" y="250" width="200" height="16" rx="8" fill={BLACK} />
              <rect x="680" y="250" width="200" height="16" rx="8" fill={BLACK} />
              <g transform="translate(60 150) scale(0.8)">
                <path d="M60 30 L110 0 L160 30 V100 H60 Z" fill={ACCENT} stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
                <rect x="95" y="60" width="30" height="40" fill={WHITE} />
              </g>
              <g transform="translate(700 130) scale(0.5)">
                <ellipse cx="100" cy="90" rx="90" ry="60" fill="#F9A8D4" stroke={BLACK} strokeWidth="8" />
                <ellipse cx="185" cy="88" rx="24" ry="20" fill="#F472B6" stroke={BLACK} strokeWidth="8" />
              </g>
            </g>
            <circle cx="450" cy="90" r="32" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
          </svg>
        </div>
        <div style={{ ...headline(150, frame > 90 ? ACCENT : BLACK) }}>{money(zero)}</div>
        <div style={{ ...headline(44, BLACK), opacity: interpolate(frame, [100, 125], [0, 1], clamp) }}>Owe or get back ~ $0</div>
        <div style={{ transform: `scale(${check})` }}>
          <svg width="160" height="160" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="70" fill={ACCENT} stroke={BLACK} strokeWidth="7" />
            <path d="M45 85 L70 110 L118 55" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ ...headline(48, ACCENT), opacity: interpolate(frame, [150, 175], [0, 1], clamp) }}>Follow for daily money moves</div>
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
