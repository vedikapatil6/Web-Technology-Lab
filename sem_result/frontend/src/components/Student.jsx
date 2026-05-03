import Result from './Result'

function Student({ name, course, marks }) {
  return (
    <div className="card">
      <h2>Student Details</h2>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Course:</strong> {course}</p>
      
      <Result marks={marks} />
    </div>
  )
}

export default Student
