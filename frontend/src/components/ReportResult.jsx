import React from "react";

function ReportResult({ result }) {
  return (
    <div className="result-card">
      <h3>📊 Analysis Result</h3>
      <p><strong>Test Type:</strong> {result.test_type}</p>

      <h4>Interpretation</h4>
      <ul>
        {Object.entries(result.interpretation).map(([key, value]) => (
          <li key={key}>{key}: {value}</li>
        ))}
      </ul>

      <h4>Risk</h4>
      <p>{result.risk}</p>

      <h4>Recommendations</h4>
      <ul>
        {result.recommendations.map((rec, i) => (
          <li key={i}>{rec}</li>
        ))}
      </ul>
    </div>
  );
}

export default ReportResult;
