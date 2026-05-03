import { useEffect, useState } from 'react'

const formatTime = (date: Date): string => {
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  return `${hours}:${minutes}:${seconds}`
}

function App() {
  const [currentTime, setCurrentTime] = useState<Date>(new Date())
  const [isRunning, setIsRunning] = useState<boolean>(true)

  useEffect(() => {
    if (!isRunning) {
      return
    }

    const timerId = window.setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => {
      window.clearInterval(timerId)
    }
  }, [isRunning])

  const toggleClock = () => {
    setIsRunning((previousState) => !previousState)
    if (!isRunning) {
      setCurrentTime(new Date())
    }
  }

  return (
    <main className="app">
      <section className="clock-card">
        <h1>Digital Clock</h1>
        <p className="time">{formatTime(currentTime)}</p>
        <p className="status">{isRunning ? 'Clock is running' : 'Clock is paused'}</p>
        <button type="button" onClick={toggleClock}>
          {isRunning ? 'Stop Clock' : 'Start Clock'}
        </button>
      </section>
    </main>
  )
}

export default App
