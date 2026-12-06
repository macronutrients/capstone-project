const express = require('express')
const router = express.Router()

// Gets a random inspirational quote.
router.get('/daily', async (req, res) => {
  try {
    // Sends a request to API Ninjas to fetch a quote.
    const response = await fetch('https://api.api-ninjas.com/v2/randomquotes?categories=inspirational', {
      headers: {
        'X-Api-Key': process.env.API_NINJAS_KEY, // API key from the environment variable.
      },
    })
    // Checks if the request failed.
    if (!response.ok) {
      throw new Error('Failed to fetch quote')
    }
    const data = await response.json()
    res.json(data[0]) // Sends the quote to the frontend.
  } catch (error) {
    console.error('Quote API error:', error)
    res.status(500).json({ error: 'Failed to load quote' })
  }
})

module.exports = router
