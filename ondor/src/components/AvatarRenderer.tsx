import type { AvatarConfig } from '../types'

interface AvatarRendererProps {
  config: AvatarConfig
  size?: number
  className?: string
}

const DARK = '#2A2438'
const LIP = '#B5495B'

function Hair({ style, color }: { style: AvatarConfig['hairStyle']; color: string }) {
  const cap = <path d="M60,78 Q100,42 140,78 L138,94 Q100,68 62,94 Z" fill={color} />
  switch (style) {
    case 'bald':
      return null
    case 'buzz':
      return <path d="M62,80 Q100,58 138,80 L137,90 Q100,72 63,90 Z" fill={color} opacity={0.85} />
    case 'short':
      return cap
    case 'shortSide':
      return (
        <>
          {cap}
          <path d="M60,80 Q56,92 62,98 L70,94 Q64,86 66,80 Z" fill={color} />
        </>
      )
    case 'spiky':
      return (
        <g fill={color}>
          <path d="M64,80 L60,58 L72,76 Z" />
          <path d="M80,74 L78,50 L90,72 Z" />
          <path d="M100,72 L100,46 L108,72 Z" />
          <path d="M120,74 L122,50 L110,72 Z" />
          <path d="M136,80 L140,58 L128,76 Z" />
        </g>
      )
    case 'mohawk':
      return (
        <>
          <path d="M60,90 Q100,80 140,90 L138,96 Q100,86 62,96 Z" fill={color} opacity={0.35} />
          <path d="M92,26 Q100,16 108,26 L112,78 Q100,70 88,78 Z" fill={color} />
        </>
      )
    case 'curlyShort':
      return (
        <>
          {[68, 84, 100, 116, 132].map((cx, i) => (
            <circle key={cx} cx={cx} cy={i % 2 === 0 ? 66 : 58} r={15} fill={color} />
          ))}
          <path d="M60,80 Q100,55 140,80 L138,92 Q100,72 62,92 Z" fill={color} />
        </>
      )
    case 'curlyLong':
      return (
        <>
          {[66, 82, 100, 118, 134].map((cx, i) => (
            <circle key={cx} cx={cx} cy={i % 2 === 0 ? 64 : 56} r={16} fill={color} />
          ))}
          {[64, 136].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={100} r={12} fill={color} />
              <circle cx={cx + (cx < 100 ? -4 : 4)} cy={128} r={11} fill={color} />
              <circle cx={cx + (cx < 100 ? -6 : 6)} cy={152} r={10} fill={color} />
            </g>
          ))}
        </>
      )
    case 'wavyMedium':
      return (
        <>
          {cap}
          <path d="M60,82 Q52,105 58,120 Q64,110 60,95 Q66,105 62,118 Q68,108 64,130 L74,128 Q70,100 72,84 Z" fill={color} />
          <path d="M140,82 Q148,105 142,120 Q136,110 140,95 Q134,105 138,118 Q132,108 136,130 L126,128 Q130,100 128,84 Z" fill={color} />
        </>
      )
    case 'straightLong':
      return (
        <>
          {cap}
          <path d="M60,80 Q54,120 58,160 L72,160 Q66,120 70,84 Z" fill={color} />
          <path d="M140,80 Q146,120 142,160 L128,160 Q134,120 130,84 Z" fill={color} />
        </>
      )
    case 'longSidePart':
      return (
        <>
          <path d="M58,78 Q90,40 140,76 L138,92 Q100,66 62,92 Z" fill={color} />
          <path d="M58,80 Q50,124 56,164 L70,162 Q64,120 68,84 Z" fill={color} />
          <path d="M140,80 Q147,120 143,160 L129,158 Q134,118 130,84 Z" fill={color} />
        </>
      )
    case 'ponytail':
      return (
        <>
          {cap}
          <path d="M138,82 Q158,90 154,118 Q150,134 138,132 Q148,110 134,90 Z" fill={color} />
        </>
      )
    case 'highPonytail':
      return (
        <>
          {cap}
          <path d="M104,40 Q126,20 122,50 Q118,70 104,58 Z" fill={color} />
        </>
      )
    case 'pigtails':
      return (
        <>
          {cap}
          <path d="M60,84 Q40,90 44,120 Q47,138 58,132 Q50,110 62,92 Z" fill={color} />
          <path d="M140,84 Q160,90 156,120 Q153,138 142,132 Q150,110 138,92 Z" fill={color} />
        </>
      )
    case 'bun':
      return (
        <>
          {cap}
          <circle cx={100} cy={38} r={16} fill={color} />
        </>
      )
    case 'bob':
      return (
        <>
          {cap}
          <path d="M60,80 Q56,104 66,116 L74,110 Q66,98 68,84 Z" fill={color} />
          <path d="M140,80 Q144,104 134,116 L126,110 Q134,98 132,84 Z" fill={color} />
        </>
      )
    case 'afro':
      return <circle cx={100} cy={68} r={44} fill={color} />
    case 'braids':
      return (
        <>
          {cap}
          {[0, 1, 2, 3].map((i) => (
            <circle key={`l${i}`} cx={62 - i * 1.5} cy={98 + i * 18} r={9 - i * 0.6} fill={color} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <circle key={`r${i}`} cx={138 + i * 1.5} cy={98 + i * 18} r={9 - i * 0.6} fill={color} />
          ))}
        </>
      )
    case 'bangs':
      return (
        <>
          {cap}
          <path d="M64,80 Q100,96 136,80 L136,88 Q100,102 64,88 Z" fill={color} />
        </>
      )
    case 'undercut':
      return (
        <>
          <path d="M70,76 Q100,50 130,76 L128,86 Q100,66 72,86 Z" fill={color} />
          <path d="M62,86 Q60,96 66,100 L74,94 Q68,90 70,84 Z" fill={color} opacity={0.5} />
        </>
      )
    default:
      return null
  }
}

function Eyes({ style }: { style: AvatarConfig['eyeStyle'] }) {
  const L = 82
  const R = 118
  const Y = 95
  switch (style) {
    case 'dot':
      return <><circle cx={L} cy={Y} r={4.5} fill={DARK} /><circle cx={R} cy={Y} r={4.5} fill={DARK} /></>
    case 'happy':
      return (
        <>
          <path d={`M${L - 6},${Y + 1} Q${L},${Y - 7} ${L + 6},${Y + 1}`} stroke={DARK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          <path d={`M${R - 6},${Y + 1} Q${R},${Y - 7} ${R + 6},${Y + 1}`} stroke={DARK} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        </>
      )
    case 'sparkle':
      return (
        <>
          <circle cx={L} cy={Y} r={5.5} fill={DARK} /><circle cx={L + 2} cy={Y - 2.5} r={1.8} fill="white" />
          <circle cx={R} cy={Y} r={5.5} fill={DARK} /><circle cx={R + 2} cy={Y - 2.5} r={1.8} fill="white" />
        </>
      )
    case 'sleepy':
      return <><path d={`M${L - 6},${Y} L${L + 6},${Y}`} stroke={DARK} strokeWidth={3.5} strokeLinecap="round" /><path d={`M${R - 6},${Y} L${R + 6},${Y}`} stroke={DARK} strokeWidth={3.5} strokeLinecap="round" /></>
    case 'wink':
      return <><path d={`M${L - 6},${Y} Q${L},${Y - 6} ${L + 6},${Y}`} stroke={DARK} strokeWidth={3.5} fill="none" strokeLinecap="round" /><circle cx={R} cy={Y} r={4.5} fill={DARK} /></>
    case 'wide':
      return <><circle cx={L} cy={Y} r={6.5} fill="white" stroke={DARK} strokeWidth={2} /><circle cx={L} cy={Y} r={3} fill={DARK} /><circle cx={R} cy={Y} r={6.5} fill="white" stroke={DARK} strokeWidth={2} /><circle cx={R} cy={Y} r={3} fill={DARK} /></>
    case 'narrow':
      return <><ellipse cx={L} cy={Y} rx={5} ry={2} fill={DARK} /><ellipse cx={R} cy={Y} rx={5} ry={2} fill={DARK} /></>
    case 'hearts':
      return (
        <g fill="#F4586A">
          <path d={`M${L},${Y + 3} C${L - 6},${Y - 4} ${L - 2},${Y - 8} ${L},${Y - 4} C${L + 2},${Y - 8} ${L + 6},${Y - 4} ${L},${Y + 3}Z`} />
          <path d={`M${R},${Y + 3} C${R - 6},${Y - 4} ${R - 2},${Y - 8} ${R},${Y - 4} C${R + 2},${Y - 8} ${R + 6},${Y - 4} ${R},${Y + 3}Z`} />
        </g>
      )
    case 'stars':
      return (
        <g fill="#F79A1E">
          <text x={L - 6} y={Y + 4} fontSize={12}>★</text>
          <text x={R - 6} y={Y + 4} fontSize={12}>★</text>
        </g>
      )
    case 'cat':
      return <><path d={`M${L - 6},${Y + 4} L${L},${Y - 5} L${L + 6},${Y + 4}Z`} fill={DARK} /><path d={`M${R - 6},${Y + 4} L${R},${Y - 5} L${R + 6},${Y + 4}Z`} fill={DARK} /></>
    case 'cross':
      return (
        <g stroke={DARK} strokeWidth={2.5} strokeLinecap="round">
          <line x1={L - 5} y1={Y - 5} x2={L + 5} y2={Y + 5} /><line x1={L - 5} y1={Y + 5} x2={L + 5} y2={Y - 5} />
          <line x1={R - 5} y1={Y - 5} x2={R + 5} y2={Y + 5} /><line x1={R - 5} y1={Y + 5} x2={R + 5} y2={Y - 5} />
        </g>
      )
    case 'closedSmile':
      return <><path d={`M${L - 5},${Y + 2} Q${L},${Y + 5} ${L + 5},${Y + 2}`} stroke={DARK} strokeWidth={3} fill="none" strokeLinecap="round" /><path d={`M${R - 5},${Y + 2} Q${R},${Y + 5} ${R + 5},${Y + 2}`} stroke={DARK} strokeWidth={3} fill="none" strokeLinecap="round" /></>
    case 'surprised':
      return <><circle cx={L} cy={Y} r={5.5} fill="white" stroke={DARK} strokeWidth={2.5} /><circle cx={R} cy={Y} r={5.5} fill="white" stroke={DARK} strokeWidth={2.5} /></>
    case 'angry':
      return (
        <g stroke={DARK} strokeWidth={3} strokeLinecap="round">
          <line x1={L - 6} y1={Y - 5} x2={L + 5} y2={Y - 1} /><circle cx={L} cy={Y + 2} r={3.5} fill={DARK} stroke="none" />
          <line x1={R + 6} y1={Y - 5} x2={R - 5} y2={Y - 1} /><circle cx={R} cy={Y + 2} r={3.5} fill={DARK} stroke="none" />
        </g>
      )
    case 'sad':
      return <><path d={`M${L - 6},${Y + 3} Q${L},${Y - 3} ${L + 6},${Y + 3}`} stroke={DARK} strokeWidth={3} fill="none" strokeLinecap="round" /><path d={`M${R - 6},${Y + 3} Q${R},${Y - 3} ${R + 6},${Y + 3}`} stroke={DARK} strokeWidth={3} fill="none" strokeLinecap="round" /></>
    case 'sideGlance':
      return <><circle cx={L + 2} cy={Y} r={4.2} fill={DARK} /><circle cx={R + 2} cy={Y} r={4.2} fill={DARK} /></>
    case 'lashes':
      return (
        <g stroke={DARK} strokeWidth={2} strokeLinecap="round">
          <circle cx={L} cy={Y} r={4.2} fill={DARK} stroke="none" /><line x1={L - 6} y1={Y - 6} x2={L - 9} y2={Y - 9} /><line x1={L + 6} y1={Y - 6} x2={L + 9} y2={Y - 9} />
          <circle cx={R} cy={Y} r={4.2} fill={DARK} stroke="none" /><line x1={R - 6} y1={Y - 6} x2={R - 9} y2={Y - 9} /><line x1={R + 6} y1={Y - 6} x2={R + 9} y2={Y - 9} />
        </g>
      )
    case 'almond':
      return <><ellipse cx={L} cy={Y} rx={6} ry={4} fill={DARK} /><ellipse cx={R} cy={Y} rx={6} ry={4} fill={DARK} /></>
    case 'droopy':
      return <><ellipse cx={L} cy={Y + 2} rx={5} ry={3.5} fill={DARK} /><ellipse cx={R} cy={Y + 2} rx={5} ry={3.5} fill={DARK} /></>
    case 'doubleBlink':
      return (
        <g stroke={DARK} strokeWidth={2.5} strokeLinecap="round">
          <line x1={L - 6} y1={Y - 2} x2={L + 6} y2={Y - 2} /><line x1={L - 6} y1={Y + 3} x2={L + 6} y2={Y + 3} />
          <line x1={R - 6} y1={Y - 2} x2={R + 6} y2={Y - 2} /><line x1={R - 6} y1={Y + 3} x2={R + 6} y2={Y + 3} />
        </g>
      )
    default:
      return null
  }
}

function Mouth({ style }: { style: AvatarConfig['mouthStyle'] }) {
  switch (style) {
    case 'smile':
      return <path d="M86,113 Q100,124 114,113" stroke={LIP} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    case 'bigsmile':
      return <path d="M83,112 Q100,134 117,112 Q100,120 83,112 Z" fill="#8B3A46" />
    case 'neutral':
      return <path d="M90,115 L110,115" stroke={LIP} strokeWidth={3.5} strokeLinecap="round" />
    case 'surprised':
      return <ellipse cx={100} cy={116} rx={6} ry={8} fill="#8B3A46" />
    case 'smirk':
      return <path d="M88,114 Q104,120 112,110" stroke={LIP} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    case 'laughOpen':
      return <path d="M82,110 Q100,132 118,110 Q100,116 82,110Z" fill="#8B3A46" />
    case 'tongueOut':
      return (
        <>
          <path d="M84,112 Q100,126 116,112 Q100,118 84,112Z" fill="#8B3A46" />
          <ellipse cx={100} cy={122} rx={6} ry={7} fill="#F4586A" />
        </>
      )
    case 'smug':
      return <path d="M88,116 Q100,112 112,116 Q104,120 96,120Z" fill={LIP} />
    case 'pouty':
      return <ellipse cx={100} cy={115} rx={5} ry={4} fill={LIP} />
    case 'whistle':
      return <circle cx={100} cy={116} r={4} fill="#8B3A46" />
    case 'grinTeeth':
      return (
        <>
          <path d="M84,111 Q100,122 116,111 Q100,116 84,111Z" fill="#8B3A46" />
          <rect x={90} y={112} width={20} height={5} fill="white" rx={1.5} />
        </>
      )
    case 'smallO':
      return <ellipse cx={100} cy={115} rx={3.5} ry={4.5} fill="#8B3A46" />
    case 'flatSerious':
      return <path d="M88,116 L112,116" stroke={LIP} strokeWidth={4} strokeLinecap="round" />
    case 'smirkRight':
      return <path d="M88,113 Q100,116 114,108" stroke={LIP} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    case 'smirkLeft':
      return <path d="M112,113 Q100,116 86,108" stroke={LIP} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    case 'kiss':
      return <ellipse cx={100} cy={115} rx={4} ry={3} fill="#E0607A" />
    case 'wavy':
      return <path d="M86,113 Q92,109 98,113 Q104,117 110,113 Q113,111 114,113" stroke={LIP} strokeWidth={3} fill="none" strokeLinecap="round" />
    case 'gasp':
      return <ellipse cx={100} cy={115} rx={7} ry={9} fill="#8B3A46" />
    case 'contentLine':
      return <path d="M90,114 Q100,117 110,114" stroke={LIP} strokeWidth={3} fill="none" strokeLinecap="round" />
    case 'bigLaughTeeth':
      return (
        <>
          <path d="M80,109 Q100,136 120,109 Q100,118 80,109Z" fill="#8B3A46" />
          <rect x={87} y={111} width={26} height={6} fill="white" rx={2} />
        </>
      )
    default:
      return null
  }
}

function Accessory({ style, accent }: { style: AvatarConfig['accessory']; accent: string }) {
  switch (style) {
    case 'none':
      return null
    case 'glasses':
      return (
        <g stroke={DARK} strokeWidth={3} fill="none">
          <circle cx={82} cy={95} r={15} /><circle cx={118} cy={95} r={15} /><path d="M97,95 L103,95" strokeLinecap="round" />
        </g>
      )
    case 'sunglasses':
      return (
        <g>
          <circle cx={82} cy={95} r={15} fill="#1A1A1A" /><circle cx={118} cy={95} r={15} fill="#1A1A1A" />
          <path d="M97,95 L103,95" stroke="#1A1A1A" strokeWidth={3} strokeLinecap="round" />
        </g>
      )
    case 'headband':
      return (
        <>
          <path d="M58,80 Q100,64 142,80 L142,72 Q100,56 58,72 Z" fill="white" />
          <circle cx={100} cy={70} r={5} fill={accent} />
        </>
      )
    case 'cap':
      return (
        <>
          <path d="M56,80 Q100,38 144,80 L144,68 Q100,30 56,68 Z" fill={accent} />
          <path d="M56,74 Q40,76 38,84 Q56,86 60,80 Z" fill={accent} />
        </>
      )
    case 'beanie':
      return (
        <>
          <path d="M56,78 Q100,36 144,78 L144,60 Q100,20 56,60 Z" fill={accent} />
          <rect x={56} y="72" width={88} height={10} rx={5} fill={accent} opacity={0.7} />
          <circle cx={100} cy={24} r={6} fill="white" />
        </>
      )
    case 'bandana':
      return <path d="M56,78 Q100,58 144,78 L142,66 Q100,48 58,66 Z" fill={accent} />
    case 'bow':
      return (
        <g transform="translate(100 68)">
          <path d="M-14 0 Q-22 -10 -14 -16 Q-4 -10 0 0 Q4 -10 14 -16 Q22 -10 14 0 Q4 5 0 10 Q-4 5 -14 0Z" fill={accent} />
        </g>
      )
    case 'earrings':
      return <><circle cx={61} cy={104} r={3} fill="#F7C948" /><circle cx={139} cy={104} r={3} fill="#F7C948" /></>
    case 'flower':
      return (
        <g transform="translate(66 74)">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} rx={5} ry={3} fill="#FF7AA2" transform={`rotate(${deg}) translate(6 0)`} />
          ))}
          <circle r={3} fill="#F7C948" />
        </g>
      )
    case 'headphones':
      return (
        <g stroke={accent} strokeWidth={6} fill={accent}>
          <path d="M62,90 Q100,50 138,90" fill="none" strokeLinecap="round" />
          <rect x={54} y={86} width={12} height={20} rx={5} />
          <rect x={134} y={86} width={12} height={20} rx={5} />
        </g>
      )
    case 'crown':
      return <path d="M60,74 L70,54 L84,70 L100,50 L116,70 L130,54 L140,74 Z" fill="#F7C948" stroke="#D4A63A" strokeWidth={2} />
    case 'halo':
      return <ellipse cx={100} cy={40} rx={22} ry={7} fill="none" stroke="#FFE28A" strokeWidth={4} />
    case 'ribbon':
      return <path d="M70,66 Q100,54 130,66 L126,74 Q100,64 74,74 Z" fill={accent} />
    case 'starClip':
      return <text x={68} y={78} fontSize={16} fill="#F7C948">★</text>
    case 'catEars':
      return (
        <g fill={accent}>
          <path d="M58,66 L70,32 L82,64Z" /><path d="M142,66 L130,32 L118,64Z" />
          <path d="M62,60 L70,42 L76,58Z" fill="#FFB6C7" /><path d="M138,60 L130,42 L124,58Z" fill="#FFB6C7" />
        </g>
      )
    case 'scarf':
      return <path d="M62,124 Q100,140 138,124 L138,138 Q100,152 62,138Z" fill={accent} />
    case 'necklace':
      return <path d="M78,128 Q100,142 122,128" stroke="#F7C948" strokeWidth={3} fill="none" strokeLinecap="round" />
    case 'monocle':
      return (
        <g stroke="#D4A63A" strokeWidth={2.5} fill="none">
          <circle cx={118} cy={95} r={14} /><line x1={130} y1={104} x2={136} y2={122} />
        </g>
      )
    case 'partyHat':
      return (
        <g>
          <path d="M88,72 L112,72 L100,26 Z" fill={accent} />
          <circle cx={100} cy={26} r={4} fill="#F7C948" />
          <circle cx={94} cy={58} r={2.5} fill="white" /><circle cx={106} cy={48} r={2.5} fill="white" />
        </g>
      )
    default:
      return null
  }
}

/** Parameterized cartoon avatar — every layer (skin, hair, eyes, mouth, outfit,
 *  accessory, background) is independently customizable. Not a real person. */
export default function AvatarRenderer({ config, size = 96, className = '' }: AvatarRendererProps) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className}>
      <circle cx={100} cy={100} r={100} fill={config.bgColor} />
      <path d="M40,200 Q42,148 74,138 L126,138 Q158,148 160,200 Z" fill={config.outfitColor} />
      <rect x={90} y={122} width={20} height={26} fill={config.skinTone} />
      <circle cx={61} cy={96} r={8} fill={config.skinTone} />
      <circle cx={139} cy={96} r={8} fill={config.skinTone} />
      <ellipse cx={100} cy={94} rx={39} ry={43} fill={config.skinTone} />
      <Eyes style={config.eyeStyle} />
      <Mouth style={config.mouthStyle} />
      <Hair style={config.hairStyle} color={config.hairColor} />
      <Accessory style={config.accessory} accent={config.outfitColor} />
    </svg>
  )
}
