import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#EF4444';
const WHITE = '#F5F5F5';
const BLACK = '#121212';
const GREEN = '#10B981';
const AMBER = '#F59E0B';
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

const TV: React.FC<{ w?: number; color?: string }> = ({ w = 520, color = '#2A2A2A' }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <rect x="10" y="10" width="280" height="180" rx="16" fill={color} stroke={WHITE} strokeWidth="6" />
    <rect x="28" y="28" width="244" height="144" rx="8" fill="#1E3A8A" />
    <path d="M125 70 L125 130 L180 100 Z" fill={WHITE} />
    <rect x="130" y="190" width="40" height="22" fill={WHITE} />
    <rect x="85" y="212" width="130" height="14" rx="7" fill={WHITE} />
  </svg>
);

const Tile: React.FC<{ color: string; label: string; w?: number; dim?: number }> = ({ color, label, w = 200, dim = 1 }) => (
  <svg width={w} height={w * 0.6} viewBox="0 0 200 120" style={{ opacity: dim }}>
    <rect x="4" y="4" width="192" height="112" rx="16" fill={color} stroke={BLACK} strokeWidth="5" />
    <path d="M30 30 L30 60 L55 45 Z" fill={WHITE} />
    <text x="100" y="98" textAnchor="middle" fontFamily={FONT} fontSize="26" fill={WHITE}>{label}</text>
  </svg>
);

const Card: React.FC<{ w?: number }> = ({ w = 560 }) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 420 260">
    <rect x="6" y="6" width="408" height="248" rx="24" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
    <rect x="30" y="50" width="70" height="52" rx="8" fill={AMBER} stroke={BLACK} strokeWidth="4" />
    <text x="30" y="170" fontFamily={FONT} fontSize="30" fill={WHITE}>**** **** **** 4821</text>
    <text x="30" y="226" fontFamily={FONT} fontSize="22" fill={BLACK}>MONTHLY CHARGES</text>
  </svg>
);

const Coin: React.FC<{ s?: number }> = ({ s = 60 }) => (
  <svg width={s} height={s} viewBox="0 0 60 60">
    <circle cx="30" cy="30" r="27" fill={AMBER} stroke={BLACK} strokeWidth="4" />
    <text x="30" y="40" textAnchor="middle" fontFamily={FONT} fontSize="28" fill={BLACK}>$</text>
  </svg>
);

const Piggy: React.FC<{ w?: number }> = ({ w = 420 }) => (
  <svg width={w} height={w * 0.8} viewBox="0 0 300 240">
    <ellipse cx="150" cy="130" rx="115" ry="80" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" />
    <path d="M70 70 L85 30 L115 60 Z" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" strokeLinejoin="round" />
    <ellipse cx="250" cy="125" rx="28" ry="22" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
    <circle cx="205" cy="100" r="8" fill={BLACK} />
    <rect x="115" y="190" width="24" height="40" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
    <rect x="180" y="190" width="24" height="40" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
    <rect x="125" y="62" width="60" height="10" rx="5" fill={BLACK} />
  </svg>
);

const Person: React.FC<{ size?: number; color?: string }> = ({ size = 80, color = WHITE }) => (
  <svg width={size} height={size * 1.8} viewBox="0 0 80 144">
    <circle cx="40" cy="22" r="18" fill={color} />
    <path d="M10 140 L10 70 Q10 48 40 48 Q70 48 70 70 L70 140 Z" fill={color} />
  </svg>
);

const Scene1: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11, stiffness: 120 }, delay: 5 });
  const mo = Math.round(interpolate(frame, [30, 110], [0, 70], clamp));
  const yr = Math.round(interpolate(frame, [100, 180], [0, 840], clamp));
  const showYr = interpolate(frame, [95, 115], [0, 1], clamp);
  const cross = interpolate(frame, [15, 40], [0, 1], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(52, ACCENT)}>You cut cable to save</p>
        <div style={{ position: 'relative', transform: `scale(${pop})` }}>
          <TV />
          <svg width="520" height="416" viewBox="0 0 300 240" style={{ position: 'absolute', left: 0, top: 0, opacity: cross }}>
            <path d="M20 20 L280 180 M280 20 L20 180" stroke={ACCENT} strokeWidth="14" strokeLinecap="round" />
          </svg>
        </div>
        <p style={headline(90, WHITE)}>${mo} / month</p>
        <p style={{ ...headline(100, ACCENT), opacity: showYr }}>${yr} / yr</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const items = [
    { c: '#E50914', l: 'APP A', p: 15 },
    { c: '#1E40AF', l: 'APP B', p: 18 },
    { c: '#7C3AED', l: 'APP C', p: 12 },
    { c: '#047857', l: 'APP D', p: 25 },
  ];
  const total = items.reduce((s, it, i) => s + (frame > 20 + i * 35 ? it.p : 0), 0);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(52, BLACK)}>One app at a time</p>
        <TV w={380} />
        <div style={{ ...center, gap: 18 }}>
          {items.map((it, i) => {
            const s = spring({ frame, fps, config: { damping: 12 }, delay: 20 + i * 35 });
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 30, transform: `scale(${s})` }}>
                <Tile color={it.c} label={it.l} w={240} />
                <p style={headline(64, ACCENT)}>${it.p}</p>
              </div>
            );
          })}
        </div>
        <p style={headline(90, BLACK)}>Total ${total}</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11 }, delay: 5 });
  const cols = ['#E50914', '#1E40AF', '#7C3AED', '#047857', '#B45309', '#0E7490'];
  const lit = Math.round(interpolate(frame, [40, 100], [6, 2], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(56, ACCENT)}>Number one</p>
        <p style={headline(56, WHITE)}>You watch 1 or 2</p>
        <div style={{ transform: `scale(${pop})` }}>
          <Card />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: 760, gap: 20, justifyContent: 'center' }}>
          {cols.map((c, i) => (
            <Tile key={i} color={c} label={`APP ${i + 1}`} w={230} dim={i < lit ? 1 : 0.2} />
          ))}
        </div>
        <p style={headline(60, ACCENT)}>The rest still charge you</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12 }, delay: 3 });
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'];
  const open = interpolate(frame, [30, 70], [0, 1], clamp);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(56, ACCENT)}>Number two</p>
        <p style={headline(64, BLACK)}>No contract</p>
        <div style={{ position: 'relative', transform: `scale(${pop})` }}>
          <svg width="260" height="300" viewBox="0 0 150 170">
            <path d="M40 70 L40 45 Q40 10 75 10 Q110 10 110 45" fill="none" stroke={BLACK} strokeWidth="14" transform={`translate(0 ${-14 * open})`} />
            <rect x="20" y="70" width="110" height="90" rx="14" fill={GREEN} stroke={BLACK} strokeWidth="6" />
            <circle cx="75" cy="110" r="12" fill={BLACK} />
          </svg>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', width: 800, gap: 16, justifyContent: 'center' }}>
          {months.map((m, i) => {
            const on = interpolate(frame, [60 + i * 15, 75 + i * 15], [0, 1], clamp);
            const active = i % 2 === 0;
            return (
              <div key={i} style={{ width: 230, height: 120, borderRadius: 16, background: active ? BLUE : '#CCC', opacity: 0.3 + 0.7 * on, ...center }}>
                <p style={headline(34, active ? WHITE : BLACK)}>{m}</p>
                <p style={headline(24, active ? WHITE : BLACK)}>{active ? 'Subscribed' : 'Cancelled'}</p>
              </div>
            );
          })}
        </div>
        <p style={headline(56, BLACK)}>Leave. Come back.</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11 }, delay: 5 });
  const save = Math.round(interpolate(frame, [40, 170], [0, 500], clamp));
  const cols = ['#E50914', '#1E40AF', '#7C3AED'];
  const idx = Math.min(2, Math.floor(frame / 60));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(56, ACCENT)}>Number three</p>
        <p style={headline(64, WHITE)}>Rotate one a month</p>
        <div style={{ ...center, transform: `scale(${pop})` }}>
          <TV w={420} />
        </div>
        <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
          <Person size={110} color={WHITE} />
          <Tile color={cols[idx]} label={`MONTH ${idx + 1}`} w={300} />
        </div>
        <p style={headline(60, WHITE)}>$20 instead of $70</p>
        <p style={headline(120, GREEN)}>${save}</p>
        <p style={headline(40, WHITE)}>saved per year</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 10 }, delay: 5 });
  const total = Math.round(interpolate(frame, [30, 130], [0, 500], clamp));
  const check = interpolate(frame, [140, 165], [0, 1], clamp);
  const coins = Array(Math.max(0, Math.floor(interpolate(frame, [20, 120], [0, 5], clamp)))).fill(0).map((_, i) => i);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(50, BLACK)}>Count your apps tonight</p>
        <div style={{ height: 90, display: 'flex', gap: 10 }}>
          {coins.map((i) => <Coin key={i} s={80} />)}
        </div>
        <div style={{ transform: `scale(${pop})` }}>
          <Piggy />
        </div>
        <p style={headline(130, GREEN)}>${total}</p>
        <p style={headline(48, BLACK)}>back in your pocket</p>
        <svg width="140" height="140" viewBox="0 0 140 140" style={{ opacity: check }}>
          <circle cx="70" cy="70" r="62" fill={GREEN} />
          <path d="M38 72 L62 96 L104 46" fill="none" stroke={WHITE} strokeWidth="14" strokeLinecap="round" />
        </svg>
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
