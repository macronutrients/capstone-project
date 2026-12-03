import { useState, useEffect } from 'react'
import './DailyQuote.css'

function DailyQuote() {
  // Stores the daily inspirational quote in state.
  const [quote, setQuote] = useState(null)

  // Gets a quote for the current day.
  async function getDailyQuote() {
    // Gets today's date.
    const today = new Date().toLocaleDateString('en-CA')
    // Gets the previously saved quote from localStorage.
    const savedQuote = JSON.parse(localStorage.getItem('dailyQuote') || 'null')

    // Uses the saved quote if it was fetched today.
    if (savedQuote && savedQuote.date === today) {
      setQuote(savedQuote.quote)
      return
    }
    try {
      // Sends a request to get a new quote from the backend.
      const response = await fetch('http://localhost:3000/quotes/daily')

      // Checks if the request failed.
      if (!response.ok) {
        throw new Error('Failed to fetch daily quote')
      }
      let data = await response.json()
      // Requests another quote if it matches the previously saved quote.
      if (savedQuote && data.quote === savedQuote.quote.quote) {
        const newResponse = await fetch('http://localhost:3000/quotes/daily')
        if (newResponse.ok) {
          data = await newResponse.json()
        }
      }

      // Saves the new quote with today's date.
      localStorage.setItem(
        'dailyQuote',
        JSON.stringify({
          date: today,
          quote: data,
        }),
      )
      setQuote(data) // Updates the quote in state.
    } catch (error) {
      console.error('Error fetching daily quote:', error)
    }
  }

  // Loads the daily quote.
  useEffect(() => {
    getDailyQuote()
  }, [])

  if (!quote) {
    return null
  }
  return (
    <div className='daily-quote'>
      <p className='quote-text'>{quote.quote}</p>

      <div className='quote-author'>
        <span className='quote-line'></span>
        <span>{quote.author}</span>
        <span className='quote-line'></span>
      </div>
    </div>
  )
}

export default DailyQuote
