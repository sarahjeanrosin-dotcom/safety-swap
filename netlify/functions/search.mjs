export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' }
  }

  try {
    const { company } = JSON.parse(event.body)

    const queries = [
      `${company} security marketing "peace of mind" OR "protect" OR "safe"`,
      `${company} privacy data collection tracking`,
    ]

    const results = await Promise.all(
      queries.map((q) =>
        fetch('https://google.serper.dev/search', {
          method: 'POST',
          headers: {
            'X-API-KEY': process.env.SERPER_API_KEY,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ q, num: 4 }),
        }).then((r) => r.json())
      )
    )

    const combined = {
      marketing: results[0]?.organic || [],
      privacy: results[1]?.organic || [],
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(combined),
    }
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    }
  }
}
