import { MASLOW_TIERS } from '../data/companies'

// Colors per tier (bottom = 1, top = 5)
const TIER_COLORS = {
  1: { fill: '#1a2a1a', stroke: '#2d4a2d', text: '#4a7a4a' },
  2: { fill: '#0a1e2a', stroke: '#00d4ff', text: '#00d4ff', glow: true },
  3: { fill: '#1a1a2a', stroke: '#2d2d4a', text: '#4a4a7a' },
  4: { fill: '#221a2a', stroke: '#3d2d4a', text: '#6a4a7a' },
  5: { fill: '#2a1a1a', stroke: '#4a2d2d', text: '#7a4a4a' },
}

export default function MaslowPyramid({ activeTiers = [] }) {
  const W = 300
  const H = 260
  const baseY = H - 20
  const tipY = 10
  const baseHalfW = 130
  const tierH = (baseY - tipY) / 5

  // Tiers from bottom (1) to top (5)
  const tiers = [1, 2, 3, 4, 5]

  function getTrapezoid(tierNum) {
    // tierNum 1 = bottom, 5 = top
    const idx = tierNum - 1 // 0-based from bottom
    const y1 = baseY - idx * tierH
    const y2 = baseY - (idx + 1) * tierH
    const progress1 = idx / 5
    const progress2 = (idx + 1) / 5
    const hw1 = baseHalfW * (1 - progress1)
    const hw2 = baseHalfW * (1 - progress2)
    const cx = W / 2
    return {
      points: `${cx - hw1},${y1} ${cx + hw1},${y1} ${cx + hw2},${y2} ${cx - hw2},${y2}`,
      midY: (y1 + y2) / 2,
    }
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width={W}
      height={H}
      style={{ overflow: 'visible' }}
      aria-label="Maslow's Hierarchy of Needs pyramid"
    >
      <defs>
        <filter id="glow-cyan">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {tiers.map((tierNum) => {
        const { points, midY } = getTrapezoid(tierNum)
        const colors = TIER_COLORS[tierNum]
        const isActive = activeTiers.includes(tierNum)
        const isTier2 = tierNum === 2
        const isHighlighted = isTier2 || isActive

        return (
          <g key={tierNum}>
            <polygon
              points={points}
              fill={isHighlighted ? colors.fill : '#0d131f'}
              stroke={isHighlighted ? colors.stroke : '#1a2333'}
              strokeWidth={isHighlighted ? 1.5 : 1}
              filter={isTier2 ? 'url(#glow-cyan)' : undefined}
            />
            <text
              x={W / 2}
              y={midY + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={isHighlighted ? colors.text : '#2a3a4a'}
              fontSize={tierNum === 2 ? '11' : '10'}
              fontFamily="JetBrains Mono, monospace"
              fontWeight={tierNum === 2 ? '600' : '400'}
              letterSpacing="0.03em"
            >
              {tierNum === 2 ? `T${tierNum} · SAFETY & SECURITY` : `T${tierNum}`}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
