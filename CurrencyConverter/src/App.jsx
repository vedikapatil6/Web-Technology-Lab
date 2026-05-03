import { useState } from 'react'
import './App.css'

function App() {
  const [dollars, setDollars] = useState('')
  const [rupees, setRupees] = useState(0)
  
  const conversionRate = 83.50

  const handleDollarChange = (e) => {
    const value = e.target.value
    setDollars(value)
    if (value === '') {
      setRupees(0)
    } else {
      setRupees((parseFloat(value) * conversionRate).toFixed(2))
    }
  }

  return (
    <div className="app-container">
      <div className="converter-card">
        <h1>Currency Converter</h1>
        
        <div className="input-group">
          <label htmlFor="dollars">Amount in USD ($)</label>
          <input
            type="number"
            id="dollars"
            value={dollars}
            onChange={handleDollarChange}
            placeholder="Enter amount"
            min="0"
            step="0.01"
          />
        </div>

        <div className="result-container">
          <p className="result-label">Equivalent in INR (₹)</p>
          <h2 className="result-amount">₹ {rupees}</h2>
        </div>
        
        <p className="rate-info">1 USD = {conversionRate} INR</p>
      </div>
    </div>
  )
}

export default App
