import { useState, useRef } from 'react'
import { PRESET_COMPANIES } from './data/companies'
import Header from './components/Header'
import MaslowSection from './components/MaslowSection'
import CompanySelector from './components/CompanySelector'
import AnalysisCard from './components/AnalysisCard'
import ComparisonChart from './components/ComparisonChart'

async function fetchAnalysis(company) {
  // 1. Search for live context
  const searchRes = await fetch('/api/search', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ company: company.name }),
  })
  if (!searchRes.ok) throw new Error(`Search failed for ${company.name}`)
  const searchResults = await searchRes.json()

  // 2. Analyze with Claude
  const analyzeRes = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ company: company.name, searchResults }),
  })
  if (!analyzeRes.ok) throw new Error(`Analysis failed for ${company.name}`)
  return analyzeRes.json()
}

function LoadingGrid({ companies }) {
  return (
    <div className="loading-grid">
      {companies.map((c) => (
        <div key={c.id} className="loading-card">
          <div className="loading-label">
            {c.emoji} Analyzing {c.name}…
          </div>
          <div className="loading-bar" style={{ width: '100%' }} />
          <div className="loading-bar" style={{ width: '80%' }} />
          <div className="loading-bar" style={{ width: '60%' }} />
          <div className="loading-bar" style={{ width: '90%' }} />
          <div className="loading-bar" style={{ width: '70%' }} />
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const [selected, setSelected] = useState([])
  const [analyses, setAnalyses] = useState([])
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState([])
  const resultsRef = useRef(null)

  function toggleCompany(company) {
    setSelected((prev) =>
      prev.some((s) => s.id === company.id)
        ? prev.filter((s) => s.id !== company.id)
        : [...prev, company]
    )
  }

  function addCustomCompany(name) {
    const id = `custom-${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`
    const company = { id, name, emoji: '🏢', category: 'Custom', custom: true }
    setSelected((prev) => {
      if (prev.some((s) => s.name.toLowerCase() === name.toLowerCase())) return prev
      return [...prev, company]
    })
  }

  async function runAnalysis() {
    if (selected.length === 0) return
    setLoading(true)
    setErrors([])
    setAnalyses([])

    const results = []
    const errs = []

    // Run in parallel (batched to avoid rate limits — max 4 at once)
    const BATCH = 4
    for (let i = 0; i < selected.length; i += BATCH) {
      const batch = selected.slice(i, i + BATCH)
      const batchResults = await Promise.allSettled(
        batch.map((c) => fetchAnalysis(c))
      )
      batchResults.forEach((r, idx) => {
        if (r.status === 'fulfilled') {
          results.push({ ...r.value, _emoji: batch[idx].emoji })
        } else {
          errs.push(`${batch[idx].name}: ${r.reason?.message || 'Unknown error'}`)
        }
      })
    }

    setAnalyses(results)
    setErrors(errs)
    setLoading(false)

    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  function clearAnalysis() {
    setAnalyses([])
    setErrors([])
    setSelected([])
  }

  async function exportPDF() {
    const el = document.getElementById('pdf-target')
    if (!el) return

    const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
      import('html2canvas'),
      import('jspdf'),
    ])

    const canvas = await html2canvas(el, {
      scale: 2,
      backgroundColor: '#111827',
      useCORS: true,
      logging: false,
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [canvas.width / 2, canvas.height / 2],
    })
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2)
    pdf.save(`safety-swap-analysis-${new Date().toISOString().split('T')[0]}.pdf`)
  }

  // Collect all Maslow tiers from analyses for pyramid highlighting
  const activeTiers = [...new Set(analyses.flatMap((a) => a.maslowTiersTargeted || []))]

  return (
    <>
      <Header />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="hero-eyebrow">Surveillance Capitalism Analysis</div>
            <h1>
              The <span className="highlight">Safety</span> Trade-off
            </h1>
            <p className="hero-desc">
              Security companies sell peace of mind — but at what cost? This tool uses AI to
              analyze how the security industry exploits <strong>Maslow's Tier 2</strong> (Safety &
              Security needs) to normalize data collection and surveillance. Select companies,
              run the analysis, and see the language behind the trade-off.
            </p>
          </div>
        </section>

        <MaslowSection activeTiers={activeTiers} />

        <CompanySelector
          selected={selected}
          onToggle={toggleCompany}
          onAddCustom={addCustomCompany}
          onRun={runAnalysis}
          loading={loading}
        />

        {/* Loading */}
        {loading && (
          <section style={{ padding: '48px 0' }}>
            <div className="container">
              <div className="section-label">
                <h2>Running Analysis</h2>
              </div>
              <LoadingGrid companies={selected} />
            </div>
          </section>
        )}

        {/* Error messages */}
        {errors.length > 0 && (
          <div className="container">
            {errors.map((e, i) => (
              <div key={i} className="error-card">
                ⚠ {e}
              </div>
            ))}
          </div>
        )}

        {/* Results */}
        {analyses.length > 0 && !loading && (
          <section className="results-section" ref={resultsRef}>
            <div className="container">
              <div className="results-actions">
                <div className="section-label" style={{ flex: 1, marginBottom: 0 }}>
                  <h2>Analysis Results — {analyses.length} {analyses.length === 1 ? 'Company' : 'Companies'}</h2>
                </div>
                <div className="spacer" />
                <button className="btn btn-secondary" onClick={exportPDF}>
                  ↓ Export PDF
                </button>
                <button className="btn btn-ghost" onClick={clearAnalysis}>
                  ✕ Clear
                </button>
              </div>

              <div id="pdf-target">
                <ComparisonChart analyses={analyses} />
                <div className="analysis-grid">
                  {analyses.map((a) => (
                    <AnalysisCard key={a.company} data={a} emoji={a._emoji} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <span>Safety Swap</span> — A critical analysis of security marketing language
          through the lens of Maslow's Hierarchy of Needs
        </div>
      </footer>
    </>
  )
}
