import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Test2() {
  const [parameters, setParameters] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setParameters({ ...parameters, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parameters),
    });
    const data = await response.json();

    // Navigate to ReportPage passing full data
    navigate("/report", {
      state: {
        test_type: "Vitamin Deficiency Test",
        parameters: data,
      },
    });
  };

  const fields = [
    "Age",
    "Gender",
    "Vitamin_D_ng_mL",
    "Vitamin_C_mg_dL",
    "Vitamin_B3_mg_day",
    "Vitamin_B1_mg_day",
    "Folate_ng_mL",
    "Vitamin_B12_pg_mL",
    "Vitamin_A_ug_dL",
  ];

  return (
    <div className="app-container">
      <h2>🥦 Vitamin Deficiency Test</h2>
      <div className="card">
        {fields.map((f) => (
          <input
            key={f}
            type="text"
            name={f}
            placeholder={f}
            onChange={handleChange}
          />
        ))}
        <button className="submit-btn" onClick={handleSubmit}>
          Generate Report
        </button>
      </div>
    </div>
  );
}

export default Test2;
