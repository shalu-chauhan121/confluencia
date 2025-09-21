import React from "react";
import { useLocation, Link } from "react-router-dom";

function ReportPage() {
  const location = useLocation();
  const { test_type, parameters } = location.state || {};

  if (!parameters) {
    return (
      <div className="app-container">
        <h2>No report available</h2>
        <Link to="/">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className="app-container">
      <h2>{test_type} Report</h2>
      <div>
        <strong>Interpretation: </strong>
        {parameters.interpretation || "N/A"}
      </div>
      <div>
        <strong>Risk Level: </strong>
        {parameters.risk || "N/A"}
      </div>
      <div>
        <strong>Recommendations:</strong>
        <ul>
          {(parameters.recommendations || []).map((rec, idx) => (
            <li key={idx}>{rec}</li>
          ))}
        </ul>
      </div>
      <Link to="/" className="submit-btn" style={{ textDecoration: "none" }}>
        🔙 Back to Home
      </Link>
    </div>
  );
}

export default ReportPage;
