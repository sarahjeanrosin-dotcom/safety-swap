import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

function buildContext(searchResults) {
  const marketingSnippets = searchResults.marketing
    ?.map((r) => `• ${r.title}: ${r.snippet}`)
    .join('\n') || ''
  const privacySnippets = searchResults.privacy
    ?.map((r) => `• ${r.title}: ${r.snippet}`)
    .join('\n') || ''
  return `MARKETING SEARCH RESULTS:\n${marketingSnippets}\n\nPRIVACY/DATA SEARCH RESULTS:\n${privacySnippets}`
}

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  try {
    const { company, searchResults } = JSON.parse(event.body)
    const context = buildContext(searchResults)

    const prompt = `You are a critical media analyst and sociologist specializing in surveillance capitalism, marketing psychology, and Maslow's Hierarchy of Needs.

Your task: Analyze how "${company}" uses marketing language that exploits Maslow's Hierarchy of Needs — particularly Tier 2 (Safety & Security) — to normalize data collection and justify privacy trade-offs with consumers.

RESEARCH CONTEXT (from live web search):
${context}

Maslow's Hierarchy reference:
- Tier 1 (Physiological): food, water, shelter, sleep
- Tier 2 (Safety & Security): personal security, employment, health, property
- Tier 3 (Love & Belonging): friendship, intimacy, family, belonging
- Tier 4 (Esteem): self-esteem, status, recognition, freedom
- Tier 5 (Self-Actualization): realizing potential, creativity, purpose

Analyze this company thoroughly and return ONLY a valid JSON object — no markdown fences, no explanation before or after, just the raw JSON. Use this exact structure:

{
  "company": "exact company name",
  "industry": "specific industry category (e.g. Consumer Home Security, Enterprise Access Control, Cybersecurity, Family Safety App)",
  "tagline": "their actual tagline or most prominent current marketing headline",
  "representativeQuote": "a specific, real marketing phrase or sentence this company uses",
  "dataTracked": ["list", "of", "specific", "data", "types", "they", "collect"],
  "marketingPhrases": ["5-8 specific phrases or words from their actual marketing"],
  "emotionalTriggers": ["3-5 specific fears or anxieties their marketing activates"],
  "maslowTiersTargeted": [2],
  "maslowExplanation": "2-3 sentences explaining exactly how their marketing language maps to specific Maslow tiers and why Safety tier dominates",
  "fearScore": 7,
  "fearScoreReasoning": "1-2 sentences explaining the score. 1=very subtle/indirect fear appeal, 10=explicit, aggressive fear-based marketing",
  "dataTradeoff": {
    "give": ["specific personal data or privacy surrendered by user"],
    "get": ["specific perceived benefit or protection received"]
  },
  "industryTerminology": ["5-7 industry-specific jargon terms this sector uses to sanitize surveillance"],
  "critique": "Write 2-3 paragraphs of sharp critical analysis. Cover: (1) how the company weaponizes safety anxiety to normalize data collection, (2) the asymmetry of the trade-off — what the company gains vs. what the user believes they gain, (3) specific language choices that obscure the true nature of the exchange. Be specific, cite their actual language where possible."
}`

    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }],
    })

    const raw = message.content[0].text.trim()
    // Strip any accidental markdown fences
    const clean = raw.replace(/^```json\s*/i, '').replace(/\s*```$/i, '').trim()
    const parsed = JSON.parse(clean)

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed),
    }
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    }
  }
}
