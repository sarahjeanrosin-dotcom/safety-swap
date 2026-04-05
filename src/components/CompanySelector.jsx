import { useState } from 'react'
import { PRESET_COMPANIES } from '../data/companies'

export default function CompanySelector({ selected, onToggle, onAddCustom, onRun, loading }) {
  const [customInput, setCustomInput] = useState('')

  function handleAdd() {
    const name = customInput.trim()
    if (!name) return
    onAddCustom(name)
    setCustomInput('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
  }

  const count = selected.length

  return (
    <section className="selector-section">
        <div className="section-label">
          <h2>Select Companies to Analyze</h2>
        </div>

        <div className="companies-grid">
          {PRESET_COMPANIES.map((c) => (
            <button
              key={c.id}
              className={`company-card ${selected.some((s) => s.id === c.id) ? 'selected' : ''}`}
              onClick={() => onToggle(c)}
              aria-pressed={selected.some((s) => s.id === c.id)}
            >
              <div className="company-check">✓</div>
              <div className="company-emoji">{c.emoji}</div>
              <div className="company-text">
                <div className="company-name">{c.name}</div>
                <div className="company-category">{c.category}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="custom-company-row">
          <input
            className="custom-input"
            type="text"
            placeholder="Add a company (e.g. Clearview AI, Axon, SimpliSafe…)"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn btn-secondary" onClick={handleAdd} disabled={!customInput.trim()}>
            + Add
          </button>
        </div>

        {selected.filter((s) => !PRESET_COMPANIES.some((p) => p.id === s.id)).length > 0 && (
          <div className="tags" style={{ marginBottom: 24 }}>
            {selected
              .filter((s) => !PRESET_COMPANIES.some((p) => p.id === s.id))
              .map((c) => (
                <span key={c.id} className="tag tag-industry" style={{ cursor: 'pointer' }} onClick={() => onToggle(c)}>
                  {c.emoji} {c.name} ×
                </span>
              ))}
          </div>
        )}

        <div className="run-row">
          <button
            className="btn btn-primary btn-lg"
            onClick={onRun}
            disabled={count === 0 || loading}
          >
            {loading ? (
              <>
                <span className="spinner" />
                Analyzing…
              </>
            ) : (
              <>▶ Run Analysis</>
            )}
          </button>
          <span className="selected-count">
            <span>{count}</span> {count === 1 ? 'company' : 'companies'} selected
          </span>
        </div>
    </section>
  )
}
