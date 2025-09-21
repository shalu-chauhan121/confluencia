import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Test4() {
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
        test_type: "Microbiology & Infectious Test",
        parameters: data,
      },
    });
  };

  const fields = [
    "Age",
    "Gender",
    "Blood_CFU",
    "Urine_CFU",
    "Sputum_CFU",
    "Stool_CFU",
    "Wound_CFU",
    "Gram_Stain",
    "Acid_Fast_Stain",
    "HIV_AgAb",
    "Hepatitis_BC",
    "Malaria_NS1",
    "Dengue_NS1",
    "COVID19_PCR_Ct",
    "TB_PCR",
    "Influenza_PCR",
    "STD_PCR",
    "VDRL_RPR",
    "Widal_O",
    "Widal_H",
    "ASO_IU_mL",
    "CRP_mg_L",
    "Disease",
  ];

  return (
    <div className="app-container">
      <h2>🧫 Microbiology & Infectious Test</h2>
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

export default Test4;
