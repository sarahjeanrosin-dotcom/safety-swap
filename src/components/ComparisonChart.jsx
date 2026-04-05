function fearColor(score) {
  if (score <= 3) return '#10b981'
  if (score <= 6) return '#f59e0b'
  return '#ef4444'
}

function dataColor(count) {
  if (count <= 3) return '#10b981'
  if (count <= 6) return '#f59e0b'
  return '#ef4444'
}

export default function ComparisonChart({ analyses }) {
  if (!analyses || analyses.length < 2) return null

  const sorted = [...analyses].sort((a, b) => b.fearScore - a.fearScore)
  const maxData = Math.max(...analyses.map((a) => a.dataTracked?.length || 0))

  return (
    <div className="comparison-block">
      <h3>Comparative Analysis — {analyses.length} Companies</h3>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
        {/* Fear score chart */}
        <div>
          <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
            Fear Exploitation Score (1–10)
          </div>
          <div className="chart-bars">
            {sorted.map((a) => (
              <div key={a.company} className="chart-row">
                <div className="chart-label">{a.company}</div>
                <div className="chart-track">
                  <div
                    className="chart-fill"
                    style={{
                      width: `${a.fearScore * 10}%`,
                      background: fearColor(a.fearScore),
                    }}
                  />
                </div>
                <div className="chart-score" style={{ color: fearColor(a.fearScore) }}>
                  {a.fearScore}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data breadth chart */}
        <div>
          <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
            Data Collection Breadth (# types)
          </div>
          <div className="chart-bars">
            {[...analyses]
              .sort((a, b) => (b.dataTracked?.length || 0) - (a.dataTracked?.length || 0))
              .map((a) => {
                const count = a.dataTracked?.length || 0
                return (
                  <div key={a.company} className="chart-row">
                    <div className="chart-label">{a.company}</div>
                    <div className="chart-track">
                      <div
                        className="chart-fill"
                        style={{
                          width: `${(count / Math.max(maxData, 1)) * 100}%`,
                          background: dataColor(count),
                        }}
                      />
                    </div>
                    <div className="chart-score" style={{ color: dataColor(count) }}>
                      {count}
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </div>

      {/* Industry breakdown */}
      <div style={{ marginTop: 28 }}>
        <div style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--text-3)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          Industry Grouping
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {analyses.map((a) => (
            <div
              key={a.company}
              style={{
                background: 'var(--bg-3)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                padding: '8px 14px',
                fontSize: '0.78rem',
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 2 }}>{a.company}</div>
              <div style={{ color: 'var(--text-3)', fontSize: '0.68rem', fontFamily: 'var(--font-mono)' }}>{a.industry}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
