import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Test1() {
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

    navigate("/report", {
      state: {
        test_type: "Synthetic Urine & Stool Test",
        parameters: data,
      },
    });
  };

  const fields = [
    "Urine_pH",
    "Urine_Protein_mg_day",
    "Urine_Glucose",
    "Urine_RBC_HPF",
    "Urine_WBC_HPF",
    "Urine_Epithelial_cells",
    "Urine_Casts",
    "Urine_Crystals",
    "Urine_CFU",
    "Antibiotic_Sensitivity",
    "Total_Protein_24h_mg",
    "Sodium_24h_mmol",
    "Potassium_24h_mmol",
    "Calcium_24h_mg",
    "Creatinine_24h_g",
    "Stool_Occult_Blood",
    "Stool_Ova_Parasites",
    "Stool_Fat_g_day",
    "Stool_pH",
    "Stool_CFU",
    "Stool",
  ];

  return (
    <div className="app-container">
      <h2>💧 Synthetic Urine & Stool Test</h2>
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

export default Test1;
