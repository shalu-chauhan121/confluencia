import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Test3() {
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

    // Navigate to report page with full data
    navigate("/report", {
      state: {
        test_type: "Synthetic Haematology Test",
        parameters: data,
      },
    });
  };

  const fields = [
    "Hemoglobin",
    "WBC",
    "Platelets",
    "ESR",
    "GMC",
    "PT",
    "aPTT",
    "INR",
    "D_dimer",
    "Peripheral_Blood_Smear",
    "Symptom_Fatigue",
    "Symptom_Fever",
    "Symptom_Bleeding",
  ];

  return (
    <div className="app-container">
      <h2>🩸 Synthetic Haematology Test</h2>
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

export default Test3;
