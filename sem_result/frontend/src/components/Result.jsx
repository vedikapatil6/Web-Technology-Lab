function Result({ marks }) {
  const calculateTotal = (mse, ese) => {
    return Number(mse) + Number(ese);
  };

  const totals = [
    calculateTotal(marks.sub1Mse, marks.sub1Ese),
    calculateTotal(marks.sub2Mse, marks.sub2Ese),
    calculateTotal(marks.sub3Mse, marks.sub3Ese),
    calculateTotal(marks.sub4Mse, marks.sub4Ese)
  ];

  const grandTotal = totals.reduce((a, b) => a + b, 0);
  const percentage = (grandTotal / 400) * 100;
  
  const isPass = totals.every(total => total >= 40) && percentage >= 40;

  return (
    <div className="result-card">
      <h3>Academic Result</h3>
      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Total Marks (100)</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {totals.map((total, index) => (
            <tr key={index}>
              <td>Subject {index + 1}</td>
              <td>{total}</td>
              <td>{total >= 40 ? 'Pass' : 'Fail'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <p><strong>Overall Percentage:</strong> {percentage.toFixed(2)}%</p>
      <p>
        <strong>Final Status: </strong> 
        <span className={isPass ? 'result-pass' : 'result-fail'}>
          {isPass ? 'PASS' : 'FAIL'}
        </span>
      </p>
    </div>
  )
}

export default Result
