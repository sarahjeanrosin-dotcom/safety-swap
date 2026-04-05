// Colors when tier is inactive
const INACTIVE = { fill: '#0d131f', stroke: '#1a2333', text: '#2a3a4a' }

// Colors when tier is active (highlighted by analysis result)
const ACTIVE_COLORS = {
  1: { fill: '#0f1f12', stroke: '#10b981', text: '#10b981' },
  2: { fill: '#0a1e2a', stroke: '#00d4ff', text: '#00d4ff', glow: 'glow-cyan' },
  3: { fill: '#160f2a', stroke: '#a78bfa', text: '#a78bfa', glow: 'glow-purple' },
  4: { fill: '#1a1208', stroke: '#f59e0b', text: '#f59e0b' },
  5: { fill: '#1f0f0f', stroke: '#ef4444', text: '#ef4444' },
}

const TIER_LABELS = {
  2: 'SAFETY & SECURITY',
}

export default function MaslowPyramid({ activeTiers = [] }) {
  const W = 300
  const H = 260
  const baseY = H - 20
  const tipY = 10
  const baseHalfW = 130
  const tierH = (baseY - tipY) / 5
  const tiers = [1, 2, 3, 4, 5]

  function getTrapezoid(tierNum) {
    const idx = tierNum - 1
    const y1 = baseY - idx * tierH
    const y2 = baseY - (idx + 1) * tierH
    const hw1 = baseHalfW * (1 - idx / 5)
    const hw2 = baseHalfW * (1 - (idx + 1) / 5)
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
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="glow-purple">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {tiers.map((tierNum) => {
        const { points, midY } = getTrapezoid(tierNum)
        const isActive = activeTiers.includes(tierNum)
        const isTier2 = tierNum === 2
        const isHighlighted = isTier2 || isActive
        const colors = isHighlighted ? ACTIVE_COLORS[tierNum] : INACTIVE
        const label = isActive || isTier2
          ? `T${tierNum} · ${TIER_LABELS[tierNum] || ['PHYSIOLOGICAL','SAFETY & SECURITY','LOVE & BELONGING','ESTEEM','SELF-ACTUALIZATION'][tierNum-1]}`
          : `T${tierNum}`

        return (
          <g key={tierNum}>
            <polygon
              points={points}
              fill={colors.fill}
              stroke={colors.stroke}
              strokeWidth={isHighlighted ? 1.5 : 1}
              filter={colors.glow ? `url(#${colors.glow})` : undefined}
            />
            <text
              x={W / 2}
              y={midY + 1}
              textAnchor="middle"
              dominantBaseline="middle"
              fill={colors.text}
              fontSize={isHighlighted ? '9.5' : '10'}
              fontFamily="JetBrains Mono, monospace"
              fontWeight={isHighlighted ? '600' : '400'}
              letterSpacing="0.02em"
            >
              {label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
