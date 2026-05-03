import { useState } from 'react'
import Student from './components/Student'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    course: '',
    sub1Mse: 0, sub1Ese: 0,
    sub2Mse: 0, sub2Ese: 0,
    sub3Mse: 0, sub3Ese: 0,
    sub4Mse: 0, sub4Ese: 0
  })

  const [submittedData, setSubmittedData] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('Mse') || name.includes('Ese') ? Number(value) : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const response = await fetch('http://localhost/q7/backend/api.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      
      const result = await response.json();
      if (result.success) {
        setSubmittedData(formData);
      } else {
        alert("Error saving to database");
      }
    } catch (error) {
      console.error("API Error", error);
      setSubmittedData(formData);
    }
  }

  return (
    <div className="container">
      <h1>VIT Semester Results</h1>
      
      {!submittedData ? (
        <form onSubmit={handleSubmit}>
          <div className="card">
            <h2>Student Information</h2>
            <div className="form-group">
              <label>Student Name:</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Course:</label>
              <input type="text" name="course" value={formData.course} onChange={handleChange} required />
            </div>
          </div>

          <div className="card">
            <h2>Subject Marks (MSE: 30%, ESE: 70%)</h2>
            <table>
              <thead>
                <tr>
                  <th>Subject</th>
                  <th>MSE Marks (out of 30)</th>
                  <th>ESE Marks (out of 70)</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4].map(num => (
                  <tr key={num}>
                    <td>Subject {num}</td>
                    <td><input type="number" name={`sub${num}Mse`} min="0" max="30" value={formData[`sub${num}Mse`]} onChange={handleChange} required /></td>
                    <td><input type="number" name={`sub${num}Ese`} min="0" max="70" value={formData[`sub${num}Ese`]} onChange={handleChange} required /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button type="submit" className="btn">Calculate & Save Result</button>
        </form>
      ) : (
        <div>
          <Student 
            name={submittedData.name} 
            course={submittedData.course} 
            marks={submittedData}
          />
          
          <button onClick={() => setSubmittedData(null)} className="btn" style={{marginTop: '20px'}}>
            Enter Another Result
          </button>
        </div>
      )}
    </div>
  )
}

export default App
