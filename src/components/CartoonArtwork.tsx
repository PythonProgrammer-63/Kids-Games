import React from 'react';

interface ArtworkProps {
  artKey: string;
  size?: number;
  className?: string;
  sleeping?: boolean;
  shapeColor?: string;
}

const Face: React.FC<{ cx?: number; cy?: number; scale?: number; sleeping?: boolean; cheekColor?: string }> = ({
  cx = 60,
  cy = 64,
  scale = 1,
  sleeping = false,
  cheekColor = '#FF9AA2',
}) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    {/* Rosy cheeks */}
    <ellipse cx="-16" cy="5" rx="6" ry="3.5" fill={cheekColor} opacity="0.6" />
    <ellipse cx="16" cy="5" rx="6" ry="3.5" fill={cheekColor} opacity="0.6" />
    {sleeping ? (
      <>
        <path d="M-14 -1 Q-10 3 -6 -1" stroke="#4A2B18" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M6 -1 Q10 3 14 -1" stroke="#4A2B18" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        <path d="M-4 6 Q0 9 4 6" stroke="#4A2B18" strokeWidth="2.3" fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        {/* Cute shiny eyes */}
        <circle cx="-11" cy="-2" r="4.5" fill="#3B2314" />
        <circle cx="-9.5" cy="-3.6" r="1.7" fill="#FFFFFF" />
        <circle cx="11" cy="-2" r="4.5" fill="#3B2314" />
        <circle cx="12.5" cy="-3.6" r="1.7" fill="#FFFFFF" />
        {/* Happy smile */}
        <path d="M-6 5 Q0 11 6 5" stroke="#4A2B18" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      </>
    )}
  </g>
);

export const MascotCat: React.FC<{ size?: number; className?: string; sleeping?: boolean }> = ({
  size = 160,
  className = '',
  sleeping = false,
}) => (
  <svg viewBox="0 0 140 130" width={size} height={(size * 130) / 140} className={className} aria-label="Friendly orange kitten mascot">
    <defs>
      <radialGradient id="catFur" cx="40%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#FFB866" />
        <stop offset="65%" stopColor="#F58634" />
        <stop offset="100%" stopColor="#DA621A" />
      </radialGradient>
      <radialGradient id="catEye" cx="38%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#9ED448" />
        <stop offset="70%" stopColor="#5D8A1F" />
        <stop offset="100%" stopColor="#3B5A12" />
      </radialGradient>
    </defs>
    {/* Tail */}
    <g className={sleeping ? '' : 'anim-wag'}>
      <path d="M104 94 C128 88, 132 58, 118 48 C110 42, 102 52, 110 60 C118 68, 116 80, 99 86" fill="url(#catFur)" stroke="#C85312" strokeWidth="2" />
      <path d="M113 50 C118 52, 119 56, 114 58" stroke="#C85312" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M119 66 C124 67, 124 72, 118 74" stroke="#C85312" strokeWidth="3.5" strokeLinecap="round" />
    </g>
    {/* Body */}
    <ellipse cx="70" cy="96" rx="34" ry="23" fill="url(#catFur)" />
    <ellipse cx="70" cy="100" rx="19" ry="15" fill="#FFF3E0" />
    {/* Paws */}
    <ellipse cx="52" cy="116" rx="11" ry="8" fill="#FFF7EC" stroke="#E2BFA1" strokeWidth="1.5" />
    <ellipse cx="88" cy="116" rx="11" ry="8" fill="#FFF7EC" stroke="#E2BFA1" strokeWidth="1.5" />
    <circle cx="48" cy="117" r="2.2" fill="#F9B4C2" />
    <circle cx="52" cy="115" r="2.2" fill="#F9B4C2" />
    <circle cx="56" cy="117" r="2.2" fill="#F9B4C2" />
    <circle cx="84" cy="117" r="2.2" fill="#F9B4C2" />
    <circle cx="88" cy="115" r="2.2" fill="#F9B4C2" />
    <circle cx="92" cy="117" r="2.2" fill="#F9B4C2" />

    {/* Ears */}
    <g className={sleeping ? '' : 'anim-ear'}>
      <path d="M36 52 L28 18 L58 34 Z" fill="url(#catFur)" stroke="#FFFDF9" strokeWidth="3" strokeLinejoin="round" />
      <path d="M40 46 L35 27 L52 36 Z" fill="#FFB3C1" />
      <path d="M104 52 L112 18 L82 34 Z" fill="url(#catFur)" stroke="#FFFDF9" strokeWidth="3" strokeLinejoin="round" />
      <path d="M100 46 L105 27 L88 36 Z" fill="#FFB3C1" />
    </g>

    {/* Head */}
    <ellipse cx="70" cy="60" rx="39" ry="33" fill="url(#catFur)" stroke="#FFFDF9" strokeWidth="3" />
    {/* Forehead tabby stripes */}
    <path d="M62 31 Q64 39 62 43" stroke="#C85312" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M70 28 Q70 38 70 43" stroke="#C85312" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M78 31 Q76 39 78 43" stroke="#C85312" strokeWidth="4" strokeLinecap="round" fill="none" />
    {/* Cream muzzle */}
    <ellipse cx="70" cy="70" rx="18" ry="12" fill="#FFF7EB" />
    {/* Rosy cheeks */}
    <ellipse cx="42" cy="68" rx="7" ry="4.5" fill="#FF9AA2" opacity="0.65" />
    <ellipse cx="98" cy="68" rx="7" ry="4.5" fill="#FF9AA2" opacity="0.65" />

    {sleeping ? (
      <>
        <path d="M46 58 Q54 65 62 58" stroke="#3B2314" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        <path d="M78 58 Q86 65 94 58" stroke="#3B2314" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      </>
    ) : (
      <>
        {/* Big signature green eyes like attached image */}
        <circle cx="53" cy="57" r="10.5" fill="#FFFFFF" />
        <circle cx="54" cy="57" r="8.2" fill="url(#catEye)" />
        <circle cx="54.5" cy="57" r="5" fill="#1F1814" />
        <circle cx="51.5" cy="53.5" r="2.8" fill="#FFFFFF" />
        <circle cx="57" cy="60.5" r="1.2" fill="#FFFFFF" />

        <circle cx="87" cy="57" r="10.5" fill="#FFFFFF" />
        <circle cx="86" cy="57" r="8.2" fill="url(#catEye)" />
        <circle cx="85.5" cy="57" r="5" fill="#1F1814" />
        <circle cx="83" cy="53.5" r="2.8" fill="#FFFFFF" />
        <circle cx="88.5" cy="60.5" r="1.2" fill="#FFFFFF" />
      </>
    )}

    {/* Pink nose & cute w smile */}
    <path d="M66 66 Q70 63 74 66 L70 70 Z" fill="#F2728F" />
    <path d="M70 70 Q65 77 59 73 M70 70 Q75 77 81 73" stroke="#4A2B18" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    {/* Whiskers */}
    <path d="M38 66 L22 63 M37 72 L21 74 M102 66 L118 63 M103 72 L119 74" stroke="#FFF8F0" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const CartoonArtwork: React.FC<ArtworkProps> = ({
  artKey,
  size = 120,
  className = '',
  sleeping = false,
  shapeColor,
}) => {
  const wrap = (children: React.ReactNode) => (
    <svg viewBox="0 0 120 120" width={size} height={size} className={className} aria-hidden="true">
      {children}
    </svg>
  );

  switch (artKey) {
    case 'apple':
      return wrap(
        <>
          <defs>
            <radialGradient id="appleRed" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FF6B73" />
              <stop offset="55%" stopColor="#E82E3B" />
              <stop offset="100%" stopColor="#B81D2B" />
            </radialGradient>
          </defs>
          <path d="M58 31 C56 18, 52 14, 52 14" stroke="#6E4023" strokeWidth="6" strokeLinecap="round" fill="none" />
          <path d="M60 28 C72 10, 92 14, 90 26 C84 34, 68 35 60 28 Z" fill="#89C34A" stroke="#FFF" strokeWidth="2" />
          <path d="M61 28 L82 22" stroke="#5A8F27" strokeWidth="2" strokeLinecap="round" />
          <path
            d="M60 35 C42 20, 18 35, 21 65 C24 94, 44 106, 60 98 C76 106, 96 94, 99 65 C102 35, 78 20, 60 35 Z"
            fill="url(#appleRed)"
            stroke="#FFFDF9"
            strokeWidth="3.5"
          />
          <ellipse cx="38" cy="48" rx="6" ry="12" fill="#FFFFFF" opacity="0.38" transform="rotate(20 38 48)" />
          <circle cx="44" cy="39" r="2.6" fill="#FFFFFF" opacity="0.65" />
          <Face cx={60} cy={66} sleeping={sleeping} cheekColor="#FFBAC0" />
        </>
      );

    case 'ball':
      return wrap(
        <>
          <defs>
            <radialGradient id="ballBlue" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#65C3FF" />
              <stop offset="55%" stopColor="#1995EC" />
              <stop offset="100%" stopColor="#0C63B8" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="44" fill="url(#ballBlue)" stroke="#FFFDF9" strokeWidth="4" />
          <path d="M29 30 Q60 62 30 92" fill="none" stroke="#8AD6FF" strokeWidth="4" strokeLinecap="round" />
          <path d="M91 30 Q60 62 90 92" fill="none" stroke="#8AD6FF" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 36 L47 41 M43 46 L50 49 M44 57 L52 57 M43 68 L50 66 M40 79 L47 74" stroke="#E0F4FF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M80 36 L73 41 M77 46 L70 49 M76 57 L68 57 M77 68 L70 66 M80 79 L73 74" stroke="#E0F4FF" strokeWidth="2.5" strokeLinecap="round" />
          <ellipse cx="44" cy="35" rx="10" ry="6" fill="#FFFFFF" opacity="0.35" transform="rotate(-30 44 35)" />
        </>
      );

    case 'cat':
      return <MascotCat size={size} className={className} sleeping={sleeping} />;

    case 'dog':
      return wrap(
        <>
          <ellipse cx="26" cy="60" rx="12" ry="24" fill="#8C532A" transform="rotate(15 26 60)" stroke="#FFF" strokeWidth="2.5" />
          <ellipse cx="94" cy="60" rx="12" ry="24" fill="#8C532A" transform="rotate(-15 94 60)" stroke="#FFF" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="36" fill="#C98A54" stroke="#FFF" strokeWidth="3.5" />
          <ellipse cx="60" cy="72" rx="18" ry="13" fill="#FBE6CC" />
          <ellipse cx="60" cy="66" rx="7" ry="5" fill="#3B2314" />
          <circle cx="44" cy="54" r="5.5" fill="#3B2314" />
          <circle cx="45.5" cy="52" r="2" fill="#FFF" />
          <circle cx="76" cy="54" r="5.5" fill="#3B2314" />
          <circle cx="77.5" cy="52" r="2" fill="#FFF" />
          <path d="M60 71 Q53 79 48 75 M60 71 Q67 79 72 75" stroke="#3B2314" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M55 77 Q60 88 65 77 Z" fill="#F2728F" />
          <ellipse cx="38" cy="66" rx="5.5" ry="3.5" fill="#FF9AA2" opacity="0.55" />
          <ellipse cx="82" cy="66" rx="5.5" ry="3.5" fill="#FF9AA2" opacity="0.55" />
        </>
      );

    case 'elephant':
      return wrap(
        <>
          <ellipse cx="26" cy="60" rx="20" ry="24" fill="#7D94C4" stroke="#FFF" strokeWidth="3" />
          <ellipse cx="28" cy="60" rx="12" ry="15" fill="#B6C6E8" />
          <ellipse cx="94" cy="60" rx="20" ry="24" fill="#7D94C4" stroke="#FFF" strokeWidth="3" />
          <ellipse cx="92" cy="60" rx="12" ry="15" fill="#B6C6E8" />
          <circle cx="60" cy="58" r="32" fill="#8EA5D6" stroke="#FFF" strokeWidth="3.5" />
          <path d="M52 68 Q52 98 68 100 Q76 100 76 92 Q76 86 68 88 Q64 88 64 68 Z" fill="#8EA5D6" stroke="#FFF" strokeWidth="2.5" />
          <circle cx="46" cy="52" r="4.5" fill="#2C354A" />
          <circle cx="47.5" cy="50.5" r="1.6" fill="#FFF" />
          <circle cx="74" cy="52" r="4.5" fill="#2C354A" />
          <circle cx="75.5" cy="50.5" r="1.6" fill="#FFF" />
          <ellipse cx="39" cy="63" rx="5" ry="3" fill="#FFA8B6" opacity="0.6" />
          <ellipse cx="81" cy="63" rx="5" ry="3" fill="#FFA8B6" opacity="0.6" />
        </>
      );

    case 'fish':
      return wrap(
        <>
          <path d="M84 60 L108 40 L104 60 L108 80 Z" fill="#FF9F36" stroke="#FFF" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="56" cy="60" rx="38" ry="27" fill="#18B2B8" stroke="#FFF" strokeWidth="3.5" />
          <path d="M44 36 Q56 18 68 36" fill="#FF9F36" stroke="#FFF" strokeWidth="2.5" />
          <path d="M52 36 Q60 60 52 84" stroke="#A6F0F2" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.7" />
          <circle cx="36" cy="54" r="6" fill="#FFF" />
          <circle cx="34.5" cy="54" r="3.4" fill="#22303D" />
          <circle cx="33.5" cy="52.5" r="1.3" fill="#FFF" />
          <path d="M22 65 Q28 70 35 67" stroke="#0F5A5E" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="14" cy="38" r="4" fill="#C9F2FF" opacity="0.8" />
          <circle cx="22" cy="24" r="6" fill="#C9F2FF" opacity="0.8" />
        </>
      );

    case 'grapes':
      return wrap(
        <>
          <path d="M60 28 C60 16, 68 12, 72 16" stroke="#6E4023" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M58 24 C42 12, 30 22, 38 30 C46 34, 56 30, 58 24 Z" fill="#7AC143" stroke="#FFF" strokeWidth="2" />
          {[
            [42, 46], [60, 44], [78, 46],
            [36, 62], [52, 62], [68, 62], [84, 62],
            [46, 78], [62, 78], [76, 78],
            [60, 94],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="12.5" fill={i % 2 === 0 ? '#9B5DE5' : '#803EC2'} stroke="#FFF" strokeWidth="2" />
              <circle cx={x - 4} cy={y - 4} r="3" fill="#E6CFFF" opacity="0.6" />
            </g>
          ))}
        </>
      );

    case 'house':
      return wrap(
        <>
          <rect x="26" y="54" width="68" height="50" rx="8" fill="#FFF3D6" stroke="#FFF" strokeWidth="3.5" />
          <path d="M16 58 L60 18 L104 58 Z" fill="#E85A47" stroke="#FFF" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="50" y="72" width="20" height="32" rx="6" fill="#A96B3E" stroke="#FFF" strokeWidth="2.5" />
          <circle cx="65" cy="88" r="2.2" fill="#FFE066" />
          <rect x="33" y="66" width="13" height="13" rx="3" fill="#79CAE6" stroke="#FFF" strokeWidth="2" />
          <rect x="74" y="66" width="13" height="13" rx="3" fill="#79CAE6" stroke="#FFF" strokeWidth="2" />
          <rect x="78" y="24" width="10" height="18" rx="3" fill="#C24130" />
        </>
      );

    case 'icecream':
      return wrap(
        <>
          <path d="M40 60 L60 110 L80 60 Z" fill="#E6A965" stroke="#FFF" strokeWidth="3" strokeLinejoin="round" />
          <path d="M46 72 L74 72 M50 84 L70 84 M54 95 L66 95" stroke="#C58640" strokeWidth="2.2" />
          <circle cx="48" cy="52" r="20" fill="#7AD4F5" stroke="#FFF" strokeWidth="3" />
          <circle cx="72" cy="52" r="20" fill="#FFE066" stroke="#FFF" strokeWidth="3" />
          <circle cx="60" cy="36" r="22" fill="#FF85B3" stroke="#FFF" strokeWidth="3.5" />
          <circle cx="60" cy="13" r="7" fill="#E82E3B" stroke="#FFF" strokeWidth="2" />
          <Face cx={60} cy={38} scale={0.68} />
        </>
      );

    case 'joker':
      return wrap(
        <>
          <path d="M32 50 C20 26, 48 14, 60 36" fill="#E82E3B" stroke="#FFF" strokeWidth="3" />
          <path d="M88 50 C100 26, 72 14, 60 36" fill="#1995EC" stroke="#FFF" strokeWidth="3" />
          <circle cx="24" cy="34" r="7" fill="#FFE066" stroke="#FFF" strokeWidth="2" />
          <circle cx="96" cy="34" r="7" fill="#FFE066" stroke="#FFF" strokeWidth="2" />
          <circle cx="60" cy="68" r="32" fill="#FFE4C8" stroke="#FFF" strokeWidth="3.5" />
          <circle cx="60" cy="70" r="8" fill="#E82E3B" />
          <circle cx="47" cy="59" r="4.5" fill="#3B2314" />
          <circle cx="73" cy="59" r="4.5" fill="#3B2314" />
          <path d="M44 79 Q60 94 76 79" stroke="#E82E3B" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );

    case 'kite':
      return wrap(
        <>
          <path d="M60 100 Q48 112 68 116 Q76 118 82 110" stroke="#F27B35" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M60 12 L100 54 L60 96 L20 54 Z" fill="#FFE066" stroke="#FFF" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M60 12 L100 54 L60 54 Z" fill="#E82E3B" />
          <path d="M60 96 L20 54 L60 54 Z" fill="#1995EC" />
          <path d="M60 12 L60 96 M20 54 L100 54" stroke="#FFF" strokeWidth="2.5" />
          <circle cx="60" cy="54" r="4.5" fill="#FFF" />
        </>
      );

    case 'lion':
      return wrap(
        <>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            return <circle key={i} cx={60 + Math.cos(angle) * 34} cy={60 + Math.sin(angle) * 34} r="15" fill="#D97218" />;
          })}
          <circle cx="60" cy="60" r="30" fill="#F9BE4A" stroke="#FFF" strokeWidth="3" />
          <circle cx="42" cy="40" r="9" fill="#F9BE4A" stroke="#D97218" strokeWidth="3" />
          <circle cx="78" cy="40" r="9" fill="#F9BE4A" stroke="#D97218" strokeWidth="3" />
          <ellipse cx="60" cy="69" rx="14" ry="10" fill="#FFF2D6" />
          <path d="M55 64 L65 64 L60 70 Z" fill="#4A2B18" />
          <Face cx={60} cy={58} scale={0.95} cheekColor="#FFA07A" />
        </>
      );

    case 'mango':
      return wrap(
        <>
          <path d="M58 26 C58 14, 68 12, 70 16" stroke="#6E4023" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M62 22 C76 12, 92 22, 86 30 C78 34, 66 28, 62 22 Z" fill="#6BB536" stroke="#FFF" strokeWidth="2" />
          <path
            d="M58 28 C32 30, 22 58, 30 82 C38 104, 68 108, 82 88 C94 72, 92 42, 76 32 C68 28, 62 28, 58 28 Z"
            fill="#FFB822"
            stroke="#FFF"
            strokeWidth="3.5"
          />
          <ellipse cx="44" cy="52" rx="7" ry="15" fill="#FFF4B0" opacity="0.5" transform="rotate(18 44 52)" />
          <Face cx={58} cy={68} scale={0.9} cheekColor="#FF8860" />
        </>
      );

    case 'nest':
      return wrap(
        <>
          <ellipse cx="60" cy="76" rx="44" ry="20" fill="#A06C45" stroke="#FFF" strokeWidth="3" />
          <ellipse cx="60" cy="68" rx="34" ry="13" fill="#6E472C" />
          <ellipse cx="48" cy="60" rx="11" ry="14" fill="#9AE0F7" stroke="#FFF" strokeWidth="2" transform="rotate(-12 48 60)" />
          <ellipse cx="70" cy="60" rx="11" ry="14" fill="#B6EBF7" stroke="#FFF" strokeWidth="2" transform="rotate(10 70 60)" />
          <path d="M22 76 Q60 98 98 76" stroke="#7A4E2D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M26 84 Q60 102 94 84" stroke="#8C5D39" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'orange':
      return wrap(
        <>
          <path d="M60 22 C60 12, 68 10, 70 15" stroke="#6E4023" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M62 20 C76 10, 90 18, 86 27 C78 31, 66 26, 62 20 Z" fill="#70B93A" stroke="#FFF" strokeWidth="2" />
          <circle cx="60" cy="63" r="40" fill="#F9841A" stroke="#FFF" strokeWidth="3.5" />
          <ellipse cx="42" cy="44" rx="8" ry="12" fill="#FFCA7A" opacity="0.45" transform="rotate(24 42 44)" />
          <Face cx={60} cy={65} cheekColor="#FF6B5A" />
        </>
      );

    case 'parrot':
      return wrap(
        <>
          <path d="M40 80 L28 110 L48 92 Z" fill="#E82E3B" stroke="#FFF" strokeWidth="2" />
          <ellipse cx="62" cy="66" rx="28" ry="34" fill="#63C342" stroke="#FFF" strokeWidth="3.5" />
          <path d="M76 48 C98 44, 102 64, 82 66 Z" fill="#FF7B24" stroke="#FFF" strokeWidth="2.5" />
          <path d="M52 60 Q72 52 72 78 Q56 88 46 72 Z" fill="#3BA828" />
          <circle cx="68" cy="48" r="9" fill="#FFF" />
          <circle cx="70" cy="48" r="4.5" fill="#222" />
          <circle cx="69" cy="46.5" r="1.6" fill="#FFF" />
          <path d="M54 34 Q60 20 68 32" stroke="#E82E3B" strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      );

    case 'queen':
      return wrap(
        <>
          <circle cx="60" cy="68" r="30" fill="#FFE0C2" stroke="#FFF" strokeWidth="3.5" />
          <path d="M32 60 Q32 34 60 34 Q88 34 88 60 Q76 44 60 46 Q44 44 32 60 Z" fill="#5D3726" />
          <path d="M34 38 L40 16 L52 28 L60 12 L68 28 L80 16 L86 38 Z" fill="#FFD23F" stroke="#FFF" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="60" cy="27" r="4" fill="#E82E3B" />
          <Face cx={60} cy={72} scale={0.9} />
        </>
      );

    case 'rabbit':
      return wrap(
        <>
          <ellipse cx="44" cy="30" rx="11" ry="26" fill="#FFF7F2" stroke="#E8D2CA" strokeWidth="2.5" transform="rotate(-10 44 30)" />
          <ellipse cx="44" cy="30" rx="5.5" ry="18" fill="#FFB3C6" transform="rotate(-10 44 30)" />
          <ellipse cx="76" cy="30" rx="11" ry="26" fill="#FFF7F2" stroke="#E8D2CA" strokeWidth="2.5" transform="rotate(10 76 30)" />
          <ellipse cx="76" cy="30" rx="5.5" ry="18" fill="#FFB3C6" transform="rotate(10 76 30)" />
          <circle cx="60" cy="70" r="32" fill="#FFF7F2" stroke="#E8D2CA" strokeWidth="3" />
          <path d="M56 72 L64 72 L60 77 Z" fill="#FF85A1" />
          <Face cx={60} cy={66} />
        </>
      );

    case 'sun':
      return wrap(
        <>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i * Math.PI) / 6;
            return (
              <line
                key={i}
                x1={60 + Math.cos(a) * 38}
                y1={60 + Math.sin(a) * 38}
                x2={60 + Math.cos(a) * 52}
                y2={60 + Math.sin(a) * 52}
                stroke="#FFD43B"
                strokeWidth="7"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="60" cy="60" r="33" fill="#FFE047" stroke="#FFF9D6" strokeWidth="4" />
          <Face cx={60} cy={61} sleeping={sleeping} cheekColor="#FF9E64" />
        </>
      );

    case 'tiger':
      return wrap(
        <>
          <circle cx="34" cy="36" r="12" fill="#F58624" stroke="#FFF" strokeWidth="3" />
          <circle cx="86" cy="36" r="12" fill="#F58624" stroke="#FFF" strokeWidth="3" />
          <circle cx="60" cy="62" r="35" fill="#F9922A" stroke="#FFF" strokeWidth="3.5" />
          <path d="M52 29 L56 41 M60 27 L60 40 M68 29 L64 41" stroke="#3B2314" strokeWidth="4" strokeLinecap="round" />
          <path d="M27 56 L38 58 M28 66 L39 65 M93 56 L82 58 M92 66 L81 65" stroke="#3B2314" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="60" cy="72" rx="15" ry="11" fill="#FFF3DF" />
          <path d="M55 67 L65 67 L60 72 Z" fill="#4A2B18" />
          <Face cx={60} cy={60} scale={0.95} />
        </>
      );

    case 'umbrella':
      return wrap(
        <>
          <path d="M60 60 L60 96 C60 106, 44 106, 44 96" stroke="#8C532A" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path d="M16 62 C18 20, 102 20, 104 62 Q92 54 80 62 Q68 54 60 62 Q52 54 40 62 Q28 54 16 62 Z" fill="#1995EC" stroke="#FFF" strokeWidth="3.5" />
          <path d="M40 62 C44 26, 76 26, 80 62 Q68 54 60 62 Q52 54 40 62 Z" fill="#FFE066" />
          <path d="M60 18 L60 27" stroke="#E82E3B" strokeWidth="6" strokeLinecap="round" />
        </>
      );

    case 'van':
      return wrap(
        <>
          <path d="M14 54 C14 42, 22 36, 36 36 L78 36 C90 36, 98 46, 104 58 L106 80 L14 80 Z" fill="#16A085" stroke="#FFF" strokeWidth="3.5" />
          <rect x="24" y="44" width="24" height="18" rx="4" fill="#CBEFFC" stroke="#FFF" strokeWidth="2" />
          <rect x="54" y="44" width="26" height="18" rx="4" fill="#CBEFFC" stroke="#FFF" strokeWidth="2" />
          <rect x="14" y="68" width="92" height="6" fill="#FFE066" />
          <circle cx="34" cy="84" r="13" fill="#37474F" stroke="#FFF" strokeWidth="3" />
          <circle cx="34" cy="84" r="5.5" fill="#DCE4E8" />
          <circle cx="84" cy="84" r="13" fill="#37474F" stroke="#FFF" strokeWidth="3" />
          <circle cx="84" cy="84" r="5.5" fill="#DCE4E8" />
        </>
      );

    case 'watch':
      return wrap(
        <>
          <rect x="44" y="10" width="32" height="100" rx="10" fill="#5C6BC0" stroke="#FFF" strokeWidth="3" />
          <circle cx="60" cy="60" r="32" fill="#FFFDF9" stroke="#F5B700" strokeWidth="6" />
          <line x1="60" y1="60" x2="60" y2="40" stroke="#4A2B18" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="60" y1="60" x2="75" y2="62" stroke="#E82E3B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="60" cy="60" r="4" fill="#4A2B18" />
        </>
      );

    case 'xylophone':
      return wrap(
        <>
          <rect x="12" y="46" width="96" height="10" rx="5" fill="#A96B3E" />
          <rect x="12" y="70" width="96" height="10" rx="5" fill="#A96B3E" />
          {[
            ['#E82E3B', 18, 22, 74],
            ['#F27B35', 35, 28, 62],
            ['#FFE047', 52, 34, 50],
            ['#7EB83E', 69, 40, 38],
            ['#1995EC', 86, 44, 30],
          ].map(([col, x, y, h], i) => (
            <rect key={i} x={Number(x)} y={Number(y)} width="14" height={Number(h)} rx="7" fill={String(col)} stroke="#FFF" strokeWidth="2.5" />
          ))}
        </>
      );

    case 'yoyo':
      return wrap(
        <>
          <path d="M60 12 Q46 32 60 54" stroke="#E82E3B" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="60" cy="70" r="34" fill="#FFC42E" stroke="#FFF" strokeWidth="3.5" />
          <circle cx="60" cy="70" r="21" fill="#E84A5F" stroke="#FFF" strokeWidth="3" />
          <circle cx="60" cy="70" r="7" fill="#FFFDF9" />
        </>
      );

    case 'zebra':
      return wrap(
        <>
          <ellipse cx="40" cy="36" rx="9" ry="15" fill="#FFF" stroke="#3B4252" strokeWidth="3" transform="rotate(-18 40 36)" />
          <ellipse cx="80" cy="36" rx="9" ry="15" fill="#FFF" stroke="#3B4252" strokeWidth="3" transform="rotate(18 80 36)" />
          <circle cx="60" cy="64" r="33" fill="#FFFDF9" stroke="#3B4252" strokeWidth="3.5" />
          <path d="M40 46 L52 50 M80 46 L68 50 M30 60 L44 62 M90 60 L76 62 M54 32 L57 44 M66 32 L63 44" stroke="#2D3748" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="60" cy="77" rx="14" ry="10" fill="#4A5568" />
          <circle cx="48" cy="60" r="4.2" fill="#222" />
          <circle cx="72" cy="60" r="4.2" fill="#222" />
          <path d="M55 81 Q60 85 65 81" stroke="#FFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      );

    case 'cow':
      return wrap(
        <>
          <path d="M36 32 Q32 18 44 24 M84 32 Q88 18 76 24" stroke="#D9C3A3" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="26" cy="48" rx="12" ry="7" fill="#FFFDF9" stroke="#8D6E63" strokeWidth="2" transform="rotate(-20 26 48)" />
          <ellipse cx="94" cy="48" rx="12" ry="7" fill="#FFFDF9" stroke="#8D6E63" strokeWidth="2" transform="rotate(20 94 48)" />
          <ellipse cx="60" cy="62" rx="34" ry="30" fill="#FFFDF9" stroke="#8D6E63" strokeWidth="3" />
          <ellipse cx="44" cy="46" rx="11" ry="8" fill="#5D4037" />
          <ellipse cx="60" cy="76" rx="22" ry="14" fill="#FFB8C4" stroke="#FFF" strokeWidth="2" />
          <circle cx="52" cy="75" r="3" fill="#8C4350" />
          <circle cx="68" cy="75" r="3" fill="#8C4350" />
          <circle cx="46" cy="56" r="4.5" fill="#3B2314" />
          <circle cx="74" cy="56" r="4.5" fill="#3B2314" />
        </>
      );

    case 'buffalo':
      return wrap(
        <>
          <path d="M30 44 C14 28, 28 14, 46 28 M90 44 C106 28, 92 14, 74 28" stroke="#37474F" strokeWidth="8" strokeLinecap="round" fill="none" />
          <ellipse cx="60" cy="64" rx="34" ry="29" fill="#546E7A" stroke="#FFF" strokeWidth="3" />
          <ellipse cx="60" cy="77" rx="19" ry="12" fill="#37474F" />
          <Face cx={60} cy={59} scale={0.95} cheekColor="#90A4AE" />
        </>
      );

    case 'goat':
      return wrap(
        <>
          <path d="M46 32 L38 14 M74 32 L82 14" stroke="#A1887F" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="26" cy="54" rx="12" ry="6" fill="#E8D8C8" transform="rotate(-15 26 54)" />
          <ellipse cx="94" cy="54" rx="12" ry="6" fill="#E8D8C8" transform="rotate(15 94 54)" />
          <ellipse cx="60" cy="64" rx="28" ry="30" fill="#F7EFE4" stroke="#FFF" strokeWidth="3" />
          <path d="M54 90 L60 104 L66 90 Z" fill="#D7CCC8" />
          <Face cx={60} cy={62} />
        </>
      );

    case 'sheep':
      return wrap(
        <>
          {[
            [36, 42], [60, 32], [84, 42], [30, 62], [90, 62], [38, 82], [82, 82],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="18" fill="#FFFDF9" stroke="#E2E8F0" strokeWidth="2" />
          ))}
          <ellipse cx="60" cy="64" rx="24" ry="22" fill="#4A5568" />
          <Face cx={60} cy={64} scale={0.85} cheekColor="#FF9AA2" />
        </>
      );

    case 'horse':
      return wrap(
        <>
          <path d="M40 34 L34 16 L50 28 Z M80 34 L86 16 L70 28 Z" fill="#8C4F28" stroke="#FFF" strokeWidth="2" />
          <path d="M46 28 Q60 14 74 28 Q60 36 46 28 Z" fill="#4E2A14" />
          <ellipse cx="60" cy="64" rx="28" ry="34" fill="#B56E3E" stroke="#FFF" strokeWidth="3" />
          <ellipse cx="60" cy="80" rx="16" ry="12" fill="#E8C2A2" />
          <Face cx={60} cy={58} scale={0.95} />
        </>
      );

    case 'giraffe':
      return wrap(
        <>
          <line x1="46" y1="30" x2="44" y2="14" stroke="#A66E1F" strokeWidth="5" strokeLinecap="round" />
          <circle cx="44" cy="14" r="5" fill="#7A4F14" />
          <line x1="74" y1="30" x2="76" y2="14" stroke="#A66E1F" strokeWidth="5" strokeLinecap="round" />
          <circle cx="76" cy="14" r="5" fill="#7A4F14" />
          <rect x="46" y="72" width="28" height="36" rx="12" fill="#F9C74F" stroke="#FFF" strokeWidth="3" />
          <ellipse cx="60" cy="54" rx="28" ry="24" fill="#F9C74F" stroke="#FFF" strokeWidth="3" />
          <circle cx="52" cy="86" r="5" fill="#C47D22" />
          <circle cx="67" cy="96" r="4" fill="#C47D22" />
          <ellipse cx="60" cy="64" rx="16" ry="11" fill="#FFE8A6" />
          <Face cx={60} cy={52} scale={0.9} />
        </>
      );

    case 'monkey':
      return wrap(
        <>
          <circle cx="26" cy="60" r="14" fill="#9F6A3B" stroke="#FFF" strokeWidth="2.5" />
          <circle cx="26" cy="60" r="8" fill="#F2CFA8" />
          <circle cx="94" cy="60" r="14" fill="#9F6A3B" stroke="#FFF" strokeWidth="2.5" />
          <circle cx="94" cy="60" r="8" fill="#F2CFA8" />
          <circle cx="60" cy="60" r="32" fill="#9F6A3B" stroke="#FFF" strokeWidth="3.5" />
          <ellipse cx="60" cy="69" rx="21" ry="16" fill="#F2CFA8" />
          <circle cx="48" cy="53" r="8" fill="#F2CFA8" />
          <circle cx="72" cy="53" r="8" fill="#F2CFA8" />
          <Face cx={60} cy={58} />
        </>
      );

    case 'bear':
      return wrap(
        <>
          <circle cx="34" cy="34" r="13" fill="#8C5B3C" stroke="#FFF" strokeWidth="3" />
          <circle cx="34" cy="34" r="6.5" fill="#D9B395" />
          <circle cx="86" cy="34" r="13" fill="#8C5B3C" stroke="#FFF" strokeWidth="3" />
          <circle cx="86" cy="34" r="6.5" fill="#D9B395" />
          <circle cx="60" cy="64" r="34" fill="#8C5B3C" stroke="#FFF" strokeWidth="3.5" />
          <ellipse cx="60" cy="74" rx="16" ry="12" fill="#E6C7AE" />
          <ellipse cx="60" cy="68" rx="6" ry="4.5" fill="#3B2314" />
          <Face cx={60} cy={62} scale={0.95} />
        </>
      );

    case 'peacock':
      return wrap(
        <>
          {[-55, -28, 0, 28, 55].map((deg, i) => (
            <g key={i} transform={`translate(60,72) rotate(${deg})`}>
              <ellipse cx="0" cy="-34" rx="12" ry="26" fill={i % 2 === 0 ? '#00A896' : '#028090'} stroke="#FFF" strokeWidth="2" />
              <circle cx="0" cy="-42" r="6" fill="#FFE066" />
              <circle cx="0" cy="-42" r="3.2" fill="#1995EC" />
            </g>
          ))}
          <ellipse cx="60" cy="78" rx="22" ry="24" fill="#0077B6" stroke="#FFF" strokeWidth="3" />
          <circle cx="60" cy="54" r="14" fill="#0096C7" stroke="#FFF" strokeWidth="2.5" />
          <path d="M56 58 L64 58 L60 66 Z" fill="#FFB703" />
          <circle cx="55" cy="51" r="2.8" fill="#FFF" />
          <circle cx="65" cy="51" r="2.8" fill="#FFF" />
        </>
      );

    case 'sparrow':
      return wrap(
        <>
          <ellipse cx="58" cy="64" rx="30" ry="24" fill="#B68B67" stroke="#FFF" strokeWidth="3" />
          <ellipse cx="54" cy="70" rx="18" ry="14" fill="#F2E2D2" />
          <path d="M84 58 L100 62 L84 68 Z" fill="#F5A623" stroke="#FFF" strokeWidth="2" />
          <circle cx="70" cy="56" r="4.5" fill="#2B1D14" />
          <circle cx="71.5" cy="54.5" r="1.5" fill="#FFF" />
          <path d="M24 62 L40 66 L26 76 Z" fill="#8C6242" />
        </>
      );

    case 'crow':
      return wrap(
        <>
          <ellipse cx="58" cy="64" rx="30" ry="25" fill="#2D3748" stroke="#FFF" strokeWidth="3" />
          <path d="M84 54 L104 60 L84 68 Z" fill="#4A5568" stroke="#FFF" strokeWidth="2" />
          <circle cx="70" cy="54" r="5" fill="#FFF" />
          <circle cx="71.5" cy="54" r="2.6" fill="#111" />
          <path d="M22 64 L40 64 L26 78 Z" fill="#1A202C" />
        </>
      );

    case 'eagle':
      return wrap(
        <>
          <path d="M10 46 Q40 24 60 60 Q80 24 110 46 Q86 68 60 66 Q34 68 10 46 Z" fill="#7D4E2D" stroke="#FFF" strokeWidth="2.5" />
          <circle cx="60" cy="58" r="20" fill="#FFFDF9" stroke="#D9C3A3" strokeWidth="2.5" />
          <path d="M52 62 Q60 76 68 62 Z" fill="#F5B700" />
          <circle cx="52" cy="54" r="3.5" fill="#222" />
          <circle cx="68" cy="54" r="3.5" fill="#222" />
        </>
      );

    case 'duck':
      return wrap(
        <>
          <ellipse cx="60" cy="74" rx="34" ry="22" fill="#FFE047" stroke="#FFF" strokeWidth="3.5" />
          <circle cx="72" cy="46" r="20" fill="#FFE047" stroke="#FFF" strokeWidth="3.5" />
          <ellipse cx="92" cy="50" rx="12" ry="6.5" fill="#FF8C24" stroke="#FFF" strokeWidth="2" />
          <circle cx="77" cy="42" r="4" fill="#2B1D14" />
          <circle cx="78.2" cy="40.6" r="1.4" fill="#FFF" />
          <path d="M44 72 Q58 64 68 78" stroke="#EAB810" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      );

    case 'banana':
      return wrap(
        <>
          <path
            d="M36 22 C24 58, 48 98, 92 92 C72 82, 50 60, 50 22 Z"
            fill="#FFE047"
            stroke="#FFF"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path d="M43 16 L47 26" stroke="#7A4E2D" strokeWidth="6" strokeLinecap="round" />
          <path d="M90 92 L96 90" stroke="#7A4E2D" strokeWidth="5" strokeLinecap="round" />
          <Face cx={56} cy={66} scale={0.72} cheekColor="#FF9E64" />
        </>
      );

    case 'watermelon':
      return wrap(
        <>
          <path d="M14 54 A46 46 0 0 0 106 54 Z" fill="#4BA83E" stroke="#FFF" strokeWidth="3.5" />
          <path d="M22 54 A38 38 0 0 0 98 54 Z" fill="#F2F7E4" />
          <path d="M26 54 A34 34 0 0 0 94 54 Z" fill="#F24C5C" />
          <circle cx="44" cy="68" r="2.8" fill="#2D2320" />
          <circle cx="60" cy="76" r="2.8" fill="#2D2320" />
          <circle cx="76" cy="68" r="2.8" fill="#2D2320" />
          <Face cx={60} cy={64} scale={0.75} cheekColor="#FFB3B8" />
        </>
      );

    case 'strawberry':
      return wrap(
        <>
          <path
            d="M60 32 C34 30, 22 52, 34 78 C44 98, 56 106, 60 106 C64 106, 76 98, 86 78 C98 52, 86 30, 60 32 Z"
            fill="#E83350"
            stroke="#FFF"
            strokeWidth="3.5"
          />
          <path d="M36 32 Q48 22 60 34 Q72 22 84 32 Q72 42 60 36 Q48 42 36 32 Z" fill="#6EC238" stroke="#FFF" strokeWidth="2" />
          <circle cx="44" cy="54" r="2.2" fill="#FFE066" />
          <circle cx="76" cy="54" r="2.2" fill="#FFE066" />
          <circle cx="48" cy="84" r="2.2" fill="#FFE066" />
          <circle cx="72" cy="84" r="2.2" fill="#FFE066" />
          <Face cx={60} cy={66} scale={0.85} cheekColor="#FFBAC5" />
        </>
      );

    case 'pineapple':
      return wrap(
        <>
          <path d="M46 42 L34 18 L52 34 L60 12 L68 34 L86 18 L74 42 Z" fill="#5CB83C" stroke="#FFF" strokeWidth="2.5" />
          <ellipse cx="60" cy="74" rx="29" ry="34" fill="#F5B418" stroke="#FFF" strokeWidth="3.5" />
          <path d="M40 54 L80 94 M80 54 L40 94 M34 72 L64 104 M86 72 L56 104" stroke="#D18808" strokeWidth="2.5" />
          <Face cx={60} cy={74} scale={0.85} cheekColor="#FF9E64" />
        </>
      );

    case 'tomato':
      return wrap(
        <>
          <circle cx="60" cy="66" r="37" fill="#E83A32" stroke="#FFF" strokeWidth="3.5" />
          <path d="M42 30 Q60 40 78 30 Q64 24 60 18 Q56 24 42 30 Z" fill="#5EB53A" stroke="#FFF" strokeWidth="2" />
          <Face cx={60} cy={68} cheekColor="#FFADAD" />
        </>
      );

    case 'potato':
      return wrap(
        <>
          <ellipse cx="60" cy="62" rx="34" ry="38" fill="#C49A6C" stroke="#FFF" strokeWidth="3.5" transform="rotate(-10 60 62)" />
          <circle cx="44" cy="44" r="3" fill="#9A7148" />
          <circle cx="78" cy="76" r="3.5" fill="#9A7148" />
          <Face cx={60} cy={64} />
        </>
      );

    case 'onion':
      return wrap(
        <>
          <path d="M60 18 C58 34, 24 44, 24 72 C24 94, 42 104, 60 104 C78 104, 96 94, 96 72 C96 44, 62 34, 60 18 Z" fill="#C45AD4" stroke="#FFF" strokeWidth="3.5" />
          <path d="M60 28 C44 48, 44 86, 60 102 M60 28 C76 48, 76 86, 60 102" stroke="#E5A2F0" strokeWidth="2.5" fill="none" />
          <Face cx={60} cy={72} scale={0.9} cheekColor="#FF9EC2" />
        </>
      );

    case 'carrot':
      return wrap(
        <>
          <path d="M60 32 L46 12 M60 32 L60 10 M60 32 L74 12" stroke="#5CB83C" strokeWidth="7" strokeLinecap="round" />
          <path d="M36 36 C36 28, 84 28, 84 36 L60 108 Z" fill="#F57C1F" stroke="#FFF" strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M46 52 L58 52 M62 66 L72 66 M50 82 L60 82" stroke="#C9580A" strokeWidth="3" strokeLinecap="round" />
          <Face cx={60} cy={52} scale={0.72} cheekColor="#FFB27D" />
        </>
      );

    case 'cabbage':
      return wrap(
        <>
          <circle cx="60" cy="64" r="37" fill="#6EC256" stroke="#FFF" strokeWidth="3.5" />
          <path d="M32 62 C34 36, 70 30, 82 54" stroke="#4D9C38" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M36 78 C52 94, 88 86, 86 64" stroke="#A3E38D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <Face cx={60} cy={65} />
        </>
      );

    case 'brinjal':
      return wrap(
        <>
          <path d="M60 22 C44 22, 34 46, 32 70 C30 94, 46 108, 60 108 C74 108, 90 94, 88 70 C86 46, 76 22, 60 22 Z" fill="#7D29A6" stroke="#FFF" strokeWidth="3.5" />
          <path d="M40 34 Q60 14 80 34 Q68 42 60 32 Q52 42 40 34 Z" fill="#5CB83C" stroke="#FFF" strokeWidth="2" />
          <Face cx={60} cy={72} cheekColor="#E49EFF" />
        </>
      );

    case 'cucumber':
      return wrap(
        <>
          <rect x="38" y="16" width="44" height="88" rx="22" fill="#4BA84E" stroke="#FFF" strokeWidth="3.5" transform="rotate(20 60 60)" />
          <Face cx={60} cy={60} scale={0.78} cheekColor="#FFADAD" />
        </>
      );

    case 'flower':
      return wrap(
        <>
          {Array.from({ length: 6 }).map((_, i) => {
            const a = (i * Math.PI) / 3;
            return <circle key={i} cx={60 + Math.cos(a) * 26} cy={60 + Math.sin(a) * 26} r="19" fill="#FF79B0" stroke="#FFF" strokeWidth="3" />;
          })}
          <circle cx="60" cy="60" r="20" fill="#FFE047" stroke="#FFF" strokeWidth="3" />
          <Face cx={60} cy={60} scale={0.68} />
        </>
      );

    case 'balloon':
      return wrap(
        <>
          <path d="M60 88 Q52 100 62 112" stroke="#8C6D62" strokeWidth="2.5" fill="none" />
          <ellipse cx="60" cy="52" rx="31" ry="37" fill="#EC487F" stroke="#FFF" strokeWidth="3.5" />
          <path d="M54 88 L66 88 L60 95 Z" fill="#C42C60" />
          <ellipse cx="46" cy="36" rx="6" ry="12" fill="#FFF" opacity="0.4" transform="rotate(20 46 36)" />
        </>
      );

    case 'star':
      return wrap(
        <>
          <path
            d="M60 12 L74 42 L106 46 L82 68 L88 100 L60 84 L32 100 L38 68 L14 46 L46 42 Z"
            fill="#FFE047"
            stroke="#FFF"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <Face cx={60} cy={61} scale={0.82} sleeping={sleeping} cheekColor="#FF9E64" />
        </>
      );

    case 'moon':
      return wrap(
        <>
          <circle cx="30" cy="30" r="3" fill="#FFF4B0" />
          <circle cx="94" cy="24" r="4" fill="#FFF4B0" />
          <circle cx="98" cy="78" r="2.8" fill="#FFF4B0" />
          <path
            d="M78 18 A42 42 0 1 0 98 84 A32 32 0 1 1 78 18 Z"
            fill="#FFF099"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <Face cx={52} cy={66} scale={0.72} sleeping={true} cheekColor="#FFB4A2" />
        </>
      );

    case 'rainbow':
      return wrap(
        <>
          <path d="M16 86 A44 44 0 0 1 104 86" fill="none" stroke="#E82E3B" strokeWidth="10" strokeLinecap="round" />
          <path d="M26 86 A34 34 0 0 1 94 86" fill="none" stroke="#F59F1A" strokeWidth="10" strokeLinecap="round" />
          <path d="M36 86 A24 24 0 0 1 84 86" fill="none" stroke="#FFE047" strokeWidth="10" strokeLinecap="round" />
          <path d="M46 86 A14 14 0 0 1 74 86" fill="none" stroke="#64B238" strokeWidth="9" strokeLinecap="round" />
          <circle cx="22" cy="88" r="14" fill="#FFFDF9" />
          <circle cx="98" cy="88" r="14" fill="#FFFDF9" />
        </>
      );

    case 'book':
      return wrap(
        <>
          <rect x="18" y="24" width="42" height="72" rx="6" fill="#6C5CE7" stroke="#FFF" strokeWidth="3" />
          <rect x="60" y="24" width="42" height="72" rx="6" fill="#8B7DF5" stroke="#FFF" strokeWidth="3" />
          <rect x="26" y="34" width="26" height="4" rx="2" fill="#FFF" opacity="0.8" />
          <rect x="26" y="46" width="20" height="4" rx="2" fill="#FFF" opacity="0.6" />
          <path d="M72 52 L80 44 L88 52 L80 60 Z" fill="#FFE066" />
        </>
      );

    case 'shape-circle':
      return wrap(<circle cx="60" cy="60" r="42" fill={shapeColor || '#1995EC'} stroke="#FFF" strokeWidth="4" />);
    case 'shape-square':
      return wrap(<rect x="20" y="20" width="80" height="80" rx="12" fill={shapeColor || '#E82E3B'} stroke="#FFF" strokeWidth="4" />);
    case 'shape-triangle':
      return wrap(<path d="M60 16 L104 98 L16 98 Z" fill={shapeColor || '#7EB83E'} stroke="#FFF" strokeWidth="4" strokeLinejoin="round" />);
    case 'shape-rectangle':
      return wrap(<rect x="12" y="30" width="96" height="60" rx="10" fill={shapeColor || '#F27B35'} stroke="#FFF" strokeWidth="4" />);
    case 'shape-star':
      return wrap(<path d="M60 12 L74 42 L106 46 L82 68 L88 100 L60 84 L32 100 L38 68 L14 46 L46 42 Z" fill={shapeColor || '#F5B700'} stroke="#FFF" strokeWidth="4" strokeLinejoin="round" />);
    case 'shape-heart':
      return wrap(<path d="M60 98 C24 72, 14 42, 34 28 C48 20, 58 30, 60 36 C62 30, 72 20, 86 28 C106 42, 96 72, 60 98 Z" fill={shapeColor || '#EC487F'} stroke="#FFF" strokeWidth="4" />);
    case 'shape-oval':
      return wrap(<ellipse cx="60" cy="60" rx="34" ry="46" fill={shapeColor || '#9B5DE5'} stroke="#FFF" strokeWidth="4" />);
    case 'shape-diamond':
      return wrap(<path d="M60 12 L100 60 L60 108 L20 60 Z" fill={shapeColor || '#00A6A6'} stroke="#FFF" strokeWidth="4" strokeLinejoin="round" />);

    default:
      return wrap(
        <>
          <circle cx="60" cy="60" r="40" fill="#FFE066" stroke="#FFF" strokeWidth="4" />
          <Face cx={60} cy={60} />
        </>
      );
  }
};
