import { useState } from 'react'
import type { FormEvent } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addNotification, removeNotification } from './store/notificationSlice'
import type { RootState } from './store/store'

const App = () => {
  const [message, setMessage] = useState('')
  const dispatch = useDispatch()
  const notifications = useSelector((state: RootState) => state.notifications.items)

  const handleAddNotification = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedMessage = message.trim()
    if (!trimmedMessage) {
      return
    }

    dispatch(addNotification(trimmedMessage))
    setMessage('')
  }

  return (
    <main className="app-container">
      <section className="panel">
        <h1>System Notifications</h1>
        <p className="subtitle">Add and dismiss notifications managed by Redux.</p>

        <form className="notification-form" onSubmit={handleAddNotification}>
          <input
            type="text"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Enter notification message"
            aria-label="Notification message"
          />
          <button type="submit">Add Notification</button>
        </form>

        <div className="notifications-wrapper">
          {notifications.length === 0 ? (
            <p className="empty-state">No active notifications.</p>
          ) : (
            notifications.map((notification) => (
              <article key={notification.id} className="notification-card">
                <span>{notification.message}</span>
                <button
                  type="button"
                  className="dismiss-button"
                  onClick={() => dispatch(removeNotification(notification.id))}
                >
                  Dismiss
                </button>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  )
}

export default App
