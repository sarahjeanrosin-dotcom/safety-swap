import { MASLOW_TIERS } from '../data/companies'

function fearColor(score) {
  if (score <= 3) return '#10b981'
  if (score <= 6) return '#f59e0b'
  return '#ef4444'
}

function MaslowBadges({ tiers }) {
  return (
    <div className="maslow-badges">
      {(tiers || [2]).map((t) => (
        <span key={t} className={`maslow-badge ${t === 2 ? 'tier-2' : 'other'}`}>
          T{t} · {MASLOW_TIERS.find((m) => m.num === t)?.label || `Tier ${t}`}
        </span>
      ))}
    </div>
  )
}

function CritiqueParagraphs({ text }) {
  if (!text) return null
  const paras = text.split(/\n\n+/).filter(Boolean)
  return (
    <div className="critique-text">
      {paras.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  )
}

export default function AnalysisCard({ data, emoji }) {
  const fc = fearColor(data.fearScore)

  return (
    <article className="analysis-card">
      {/* Header */}
      <div className="card-header">
        <div className="card-header-icon">{emoji || '🔒'}</div>
        <div className="card-header-text">
          <div className="card-company-name">{data.company}</div>
          <span className="card-industry-tag">{data.industry}</span>
          {data.tagline && (
            <div style={{ fontSize: '0.78rem', color: 'var(--text-3)', marginTop: 4, fontFamily: 'var(--font-mono)' }}>
              "{data.tagline}"
            </div>
          )}
        </div>
      </div>

      {data.representativeQuote && (
        <div style={{ padding: '0 24px' }}>
          <blockquote className="card-quote">"{data.representativeQuote}"</blockquote>
        </div>
      )}

      <div className="card-body">
        {/* Marketing Language */}
        <div className="card-section">
          <div className="card-section-title">Marketing Language</div>
          <div className="tags">
            {(data.marketingPhrases || []).map((p) => (
              <span key={p} className="tag tag-phrase">{p}</span>
            ))}
          </div>
        </div>

        {/* Emotional Triggers */}
        <div className="card-section">
          <div className="card-section-title">Emotional Triggers Activated</div>
          <div className="tags">
            {(data.emotionalTriggers || []).map((t) => (
              <span key={t} className="tag tag-trigger">⚠ {t}</span>
            ))}
          </div>
        </div>

        {/* Data Tracked */}
        <div className="card-section">
          <div className="card-section-title">Data Collected from Users</div>
          <div className="tags">
            {(data.dataTracked || []).map((d) => (
              <span key={d} className="tag tag-data">{d}</span>
            ))}
          </div>
        </div>

        {/* Maslow Alignment */}
        <div className="card-section">
          <div className="card-section-title">Maslow's Hierarchy Alignment</div>
          <MaslowBadges tiers={data.maslowTiersTargeted} />
          <p className="maslow-explanation">{data.maslowExplanation}</p>
        </div>

        {/* Fear Exploitation Score */}
        <div className="card-section">
          <div className="card-section-title">Fear Exploitation Score</div>
          <div className="fear-score-row">
            <div className="fear-score-num" style={{ color: fc }}>{data.fearScore}</div>
            <div style={{ flex: 1 }}>
              <div className="fear-score-track">
                <div
                  className="fear-score-fill"
                  style={{ width: `${data.fearScore * 10}%`, background: fc }}
                />
              </div>
            </div>
            <div className="fear-score-label">/ 10</div>
          </div>
          <p className="fear-score-reasoning">{data.fearScoreReasoning}</p>
        </div>

        {/* Data Trade-off */}
        <div className="card-section">
          <div className="card-section-title">The Trade-off</div>
          <div className="tradeoff-cols">
            <div>
              <div className="tradeoff-col-label give">You Give</div>
              <div className="tags" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                {(data.dataTradeoff?.give || []).map((g) => (
                  <span key={g} className="tag tag-give">↑ {g}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="tradeoff-col-label get">You Get</div>
              <div className="tags" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                {(data.dataTradeoff?.get || []).map((g) => (
                  <span key={g} className="tag tag-get">↓ {g}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Industry Jargon */}
        {data.industryTerminology?.length > 0 && (
          <div className="card-section">
            <div className="card-section-title">Industry Terminology Used to Sanitize Surveillance</div>
            <div className="tags">
              {data.industryTerminology.map((t) => (
                <span key={t} className="tag tag-industry">{t}</span>
              ))}
            </div>
          </div>
        )}

        {/* Critique */}
        <div className="card-section">
          <div className="card-section-title">Critical Analysis</div>
          <CritiqueParagraphs text={data.critique} />
        </div>
      </div>
    </article>
  )
}
