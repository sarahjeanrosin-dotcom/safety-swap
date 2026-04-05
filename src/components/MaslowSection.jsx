import MaslowPyramid from './MaslowPyramid'
import { MASLOW_TIERS } from '../data/companies'

export default function MaslowSection({ activeTiers = [] }) {
  return (
    <section className="maslow-section">
      <div className="container">
        <div className="section-label">
          <h2>Maslow's Hierarchy of Needs</h2>
        </div>

        <div className="maslow-layout">
          <div className="maslow-pyramid-wrap">
            <MaslowPyramid activeTiers={activeTiers} />
          </div>

          <div className="maslow-info">
            <h3>The Safety Tier as a Marketing Lever</h3>
            <p>
              Tier 2 — Safety & Security — is the psychological foundation that security companies
              exploit most aggressively. By activating fears around personal safety, home intrusion,
              identity theft, or child protection, companies create emotional urgency that makes
              surveillance feel not just acceptable, but <em>necessary</em>.
            </p>
            <p>
              This tool examines how companies use this anxiety to structure a specific trade-off:
              your personal data in exchange for the <em>perception</em> of safety.
            </p>

            <ul className="maslow-tiers-list">
              {[...MASLOW_TIERS].reverse().map((tier) => {
                const isActive = activeTiers.includes(tier.num)
                return (
                  <li
                    key={tier.num}
                    className={`maslow-tier-item ${tier.highlight ? 'tier-2' : ''} ${isActive && !tier.highlight ? 'active-tier' : ''}`}
                  >
                    <span className="tier-num">T{tier.num}</span>
                    <span>
                      <strong>{tier.label}</strong> — {tier.desc}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
