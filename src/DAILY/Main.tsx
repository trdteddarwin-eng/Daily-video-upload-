import React from 'react';
import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';

const BG_DARK = '#121212';
const BG_LIGHT = '#F5F5F5';
const ACCENT = '#F97316';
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

const GymCard: React.FC<{ w?: number }> = ({ w = 640 }) => (
  <svg width={w} height={w * 0.62} viewBox="0 0 420 260">
    <rect x="6" y="6" width="408" height="248" rx="24" fill={ACCENT} stroke={BLACK} strokeWidth="6" />
    <rect x="6" y="50" width="408" height="40" fill={BLACK} opacity="0.85" />
    <rect x="40" y="130" width="40" height="12" rx="4" fill={BLACK} />
    <rect x="30" y="112" width="14" height="48" rx="4" fill={BLACK} />
    <rect x="76" y="112" width="14" height="48" rx="4" fill={BLACK} />
    <rect x="90" y="130" width="120" height="12" rx="4" fill={BLACK} />
    <rect x="210" y="112" width="14" height="48" rx="4" fill={BLACK} />
    <rect x="256" y="112" width="14" height="48" rx="4" fill={BLACK} />
    <rect x="224" y="130" width="32" height="12" rx="4" fill={BLACK} />
    <text x="30" y="226" fontFamily={FONT} fontSize="34" fill={BLACK}>GYM MEMBER</text>
    <text x="390" y="226" textAnchor="end" fontFamily={FONT} fontSize="24" fill={BLACK}>VIP</text>
  </svg>
);

const Dumbbell: React.FC<{ w?: number; color?: string }> = ({ w = 400, color = WHITE }) => (
  <svg width={w} height={w * 0.4} viewBox="0 0 400 160">
    <rect x="10" y="50" width="30" height="60" rx="8" fill={color} />
    <rect x="44" y="30" width="36" height="100" rx="10" fill={color} />
    <rect x="80" y="70" width="240" height="20" rx="6" fill={color} />
    <rect x="320" y="30" width="36" height="100" rx="10" fill={color} />
    <rect x="360" y="50" width="30" height="60" rx="8" fill={color} />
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
  const monthly = Math.round(interpolate(frame, [20, 80], [0, 58], clamp));
  const yearly = Math.round(interpolate(frame, [90, 170], [0, 696], clamp));
  const showYear = interpolate(frame, [85, 105], [0, 1], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 50 }}>
        <p style={headline(52, ACCENT)}>Your gym membership</p>
        <div style={{ transform: `scale(${pop}) rotate(${-4 * pop}deg)` }}>
          <GymCard />
        </div>
        <p style={headline(90, WHITE)}>${monthly} / mo</p>
        <p style={{ ...headline(120, RED), opacity: showYear }}>${yearly} / yr</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene2: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const months = ['JAN', 'MAR', 'JUN', 'SEP', 'DEC'];
  const counts = [10, 7, 4, 2, 1];
  const pct = Math.round(interpolate(frame, [20, 100], [0, 67], clamp));
  const flip = spring({ frame, fps, config: { damping: 12 }, delay: 3 });
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(56, BLACK)}>Members who never show up</p>
        <p style={{ ...headline(190, RED), transform: `scale(${flip})` }}>{pct}%</p>
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-end', height: 620 }}>
          {months.map((m, i) => {
            const t = interpolate(frame, [30 + i * 20, 60 + i * 20], [0, 1], clamp);
            const n = Math.max(0, Math.floor(counts[i] * t));
            return (
              <div key={m} style={{ ...center, width: 170, justifyContent: 'flex-end', gap: 8 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', width: 150, justifyContent: 'center' }}>
                  {Array(n).fill(0).map((_, k) => (
                    <Person key={k} size={34} color={i === 0 ? ACCENT : '#888'} />
                  ))}
                </div>
                <p style={headline(34, BLACK)}>{m}</p>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene3: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const bankIn = spring({ frame, fps, config: { damping: 13 }, delay: 3 });
  const coins = [0, 1, 2, 3, 4, 5];
  const dust = interpolate(frame, [0, 200], [0, 0.8], clamp);
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(56, ACCENT)}>Quiet monthly drain</p>
        <div style={{ transform: `scale(${bankIn})` }}>
          <svg width="760" height="460" viewBox="0 0 760 460">
            <rect x="20" y="20" width="720" height="400" rx="30" fill="#1E293B" stroke={WHITE} strokeWidth="6" />
            <rect x="20" y="70" width="720" height="60" fill={BLACK} />
            <text x="50" y="250" fontFamily={FONT} fontSize="46" fill={WHITE}>CHECKING</text>
            <text x="50" y="340" fontFamily={FONT} fontSize="60" fill={GREEN}>
              ${Math.round(interpolate(frame, [20, 200], [2400, 1704], clamp)).toLocaleString('en-US')}
            </text>
          </svg>
        </div>
        <div style={{ display: 'flex', gap: 22 }}>
          {coins.map((c) => {
            const y = interpolate(frame, [40 + c * 22, 80 + c * 22], [0, 120], clamp);
            const o = interpolate(frame, [40 + c * 22, 60 + c * 22, 80 + c * 22], [0, 1, 0], clamp);
            return (
              <div key={c} style={{ transform: `translateY(${y}px)`, opacity: o }}>
                <svg width="90" height="90" viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="40" fill={ACCENT} stroke={WHITE} strokeWidth="4" />
                  <text x="45" y="60" textAnchor="middle" fontFamily={FONT} fontSize="40" fill={BLACK}>$</text>
                </svg>
              </div>
            );
          })}
        </div>
        <div style={{ opacity: dust }}>
          <Dumbbell w={340} color="#6B7280" />
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene4: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 11 }, delay: 3 });
  const barA = interpolate(frame, [40, 110], [0, 1], clamp);
  const barB = interpolate(frame, [80, 140], [0, 1], clamp);
  const tag = (label: string, color: string) => (
    <svg width="360" height="150" viewBox="0 0 360 150">
      <path d="M10 10 L260 10 L350 75 L260 140 L10 140 Z" fill={color} stroke={BLACK} strokeWidth="6" />
      <circle cx="50" cy="75" r="12" fill={BG_LIGHT} />
      <text x="90" y="95" fontFamily={FONT} fontSize="60" fill={BLACK}>{label}</text>
    </svg>
  );
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 36 }}>
        <p style={headline(54, BLACK)}>Cost per visit</p>
        <div style={{ transform: `scale(${pop})` }}>
          <Dumbbell w={500} color={BLACK} />
        </div>
        <div style={{ ...center, gap: 10, alignItems: 'flex-start' }}>
          <div style={{ width: 800 * barA, height: 90, background: RED, borderRadius: 14 }} />
          <p style={headline(44, BLACK)}>Your gym: $29</p>
          <div style={{ width: 800 * 0.52 * barB, height: 90, background: GREEN, borderRadius: 14 }} />
          <p style={headline(44, BLACK)}>Day pass: $15</p>
        </div>
        <div style={{ display: 'flex', gap: 30, opacity: barB }}>
          {tag('$29', RED)}
          {tag('$15', GREEN)}
        </div>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene5: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const env = spring({ frame, fps, config: { damping: 12 }, delay: 3 });
  const shake = Math.sin(frame * 0.8) * interpolate(frame, [60, 120], [0, 8], clamp);
  const lost = Math.round(interpolate(frame, [30, 200], [0, 58 * 6], clamp));
  return (
    <FadeScene bg={BG_DARK} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 44 }}>
        <p style={headline(54, RED)}>Try to cancel</p>
        <div style={{ transform: `scale(${env})` }}>
          <svg width="600" height="400" viewBox="0 0 600 400">
            <rect x="20" y="60" width="560" height="320" rx="14" fill={WHITE} stroke={BLACK} strokeWidth="6" />
            <path d="M20 70 L300 250 L580 70" fill="none" stroke={BLACK} strokeWidth="8" />
            <rect x="440" y="90" width="110" height="80" fill={RED} />
            <text x="495" y="145" textAnchor="middle" fontFamily={FONT} fontSize="26" fill={WHITE}>CERT</text>
          </svg>
        </div>
        <div style={{ transform: `translateX(${shake}px)` }}>
          <svg width="560" height="200" viewBox="0 0 560 200">
            <rect x="20" y="40" width="520" height="130" rx="30" fill="#374151" />
            <text x="280" y="125" textAnchor="middle" fontFamily={FONT} fontSize="56" fill={WHITE}>CANCEL</text>
            <rect x="230" y="70" width="100" height="100" rx="14" fill={ACCENT} stroke={BLACK} strokeWidth="5" />
            <path d="M250 70 L250 40 Q250 10 280 10 Q310 10 310 40 L310 70" fill="none" stroke={ACCENT} strokeWidth="14" />
            <circle cx="280" cy="115" r="12" fill={BLACK} />
          </svg>
        </div>
        <p style={headline(70, RED)}>-${lost} stolen</p>
      </AbsoluteFill>
    </FadeScene>
  );
};

const Scene6: React.FC<{ dur?: number }> = ({ dur = 225 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pig = spring({ frame, fps, config: { damping: 11 }, delay: 3 });
  const total = Math.round(interpolate(frame, [30, 150], [0, 696], clamp));
  const check = interpolate(frame, [140, 175], [0, 1], clamp);
  return (
    <FadeScene bg={BG_LIGHT} dur={dur}>
      <AbsoluteFill style={{ ...center, gap: 40 }}>
        <p style={headline(54, BLACK)}>Visits under 4 a month?</p>
        <div style={{ transform: `scale(${pig})` }}>
          <svg width="640" height="480" viewBox="0 0 640 480">
            <ellipse cx="320" cy="280" rx="230" ry="150" fill="#F9A8D4" stroke={BLACK} strokeWidth="6" />
            <circle cx="520" cy="270" r="50" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
            <circle cx="505" cy="270" r="8" fill={BLACK} />
            <circle cx="535" cy="270" r="8" fill={BLACK} />
            <path d="M440 160 L470 100 L500 170 Z" fill="#F472B6" stroke={BLACK} strokeWidth="6" />
            <circle cx="450" cy="220" r="10" fill={BLACK} />
            <rect x="150" y="410" width="40" height="60" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
            <rect x="400" y="410" width="40" height="60" rx="8" fill="#F472B6" stroke={BLACK} strokeWidth="5" />
            <rect x="260" y="138" width="120" height="14" rx="7" fill={BLACK} />
            <circle cx="320" cy={60 + Math.min(80, (frame % 40) * 2)} r="26" fill={ACCENT} stroke={BLACK} strokeWidth="4" />
          </svg>
        </div>
        <p style={headline(130, GREEN)}>${total}</p>
        <p style={headline(48, BLACK)}>saved a year</p>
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
