import { useState, useRef, useEffect } from 'react'

function App() {
  const [feedbacks, setFeedbacks] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    course: '',
    rating: '',
    comments: ''
  })
  const [errors, setErrors] = useState({})
  
  const nameInputRef = useRef(null)

  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus()
    }
  }, [])

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.course.trim()) newErrors.course = 'Course is required'
    if (!formData.rating) newErrors.rating = 'Rating is required'
    if (!formData.comments.trim()) newErrors.comments = 'Comments are required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      const newFeedback = {
        id: Date.now(),
        ...formData
      }
      setFeedbacks(prev => [newFeedback, ...prev])
      setFormData({ name: '', course: '', rating: '', comments: '' })
      if (nameInputRef.current) {
        nameInputRef.current.focus()
      }
    }
  }

  return (
    <div className="container">
      <h1>Student Feedback System</h1>
      
      <div className="card">
        <h2>Submit Feedback</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input 
              type="text" 
              name="name" 
              ref={nameInputRef}
              value={formData.name} 
              onChange={handleChange} 
              className={errors.name ? 'error-input' : ''}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>
          
          <div className="form-group">
            <label>Course/Session:</label>
            <input 
              type="text" 
              name="course" 
              value={formData.course} 
              onChange={handleChange} 
              className={errors.course ? 'error-input' : ''}
            />
            {errors.course && <span className="error-text">{errors.course}</span>}
          </div>

          <div className="form-group">
            <label>Rating (1-5):</label>
            <select 
              name="rating" 
              value={formData.rating} 
              onChange={handleChange}
              className={errors.rating ? 'error-input' : ''}
            >
              <option value="">Select Rating</option>
              <option value="5">5 - Excellent</option>
              <option value="4">4 - Very Good</option>
              <option value="3">3 - Good</option>
              <option value="2">2 - Fair</option>
              <option value="1">1 - Poor</option>
            </select>
            {errors.rating && <span className="error-text">{errors.rating}</span>}
          </div>

          <div className="form-group">
            <label>Comments:</label>
            <textarea 
              name="comments" 
              rows="4"
              value={formData.comments} 
              onChange={handleChange} 
              className={errors.comments ? 'error-input' : ''}
            ></textarea>
            {errors.comments && <span className="error-text">{errors.comments}</span>}
          </div>

          <button type="submit" className="btn">Submit Feedback</button>
        </form>
      </div>

      {feedbacks.length > 0 && (
        <div className="card results-card">
          <h2>Recent Feedbacks</h2>
          <div className="feedback-list">
            {feedbacks.map(feedback => (
              <div key={feedback.id} className="feedback-item">
                <div className="feedback-header">
                  <strong>{feedback.name}</strong> 
                  <span className="rating-badge">★ {feedback.rating}</span>
                </div>
                <p className="course-text">{feedback.course}</p>
                <p className="comments-text">"{feedback.comments}"</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default App
