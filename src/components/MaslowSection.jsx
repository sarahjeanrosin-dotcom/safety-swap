import MaslowPyramid from './MaslowPyramid'
import { MASLOW_TIERS } from '../data/companies'

export default function MaslowSection({ activeTiers = [] }) {
  return (
    <section className="maslow-section">
      <div className="section-label">
        <h2>Maslow's Hierarchy of Needs</h2>
      </div>

      <div className="maslow-pyramid-wrap">
        <MaslowPyramid activeTiers={activeTiers} />
      </div>

      <ul className="maslow-tiers-list" style={{ marginTop: 16 }}>
        {[...MASLOW_TIERS].reverse().map((tier) => {
          const isActive = activeTiers.includes(tier.num)
          return (
            <li
              key={tier.num}
              className={`maslow-tier-item ${tier.highlight ? 'tier-2' : ''} ${isActive && !tier.highlight ? 'active-tier' : ''}`}
            >
              <span className="tier-num">T{tier.num}</span>
              <span>
                <strong>{tier.label}</strong>
                <span style={{ display: 'block', fontSize: '0.68rem', opacity: 0.7 }}>{tier.desc}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
