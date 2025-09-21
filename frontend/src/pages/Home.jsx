import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="app-container home-page">
      <h2 className="app-title">🩺 Health Report Analysis</h2>
      <div className="card">
        <h3>Select a Test</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><Link to="/test1">Synthetic Urine & Stool Test</Link></li>
          <li><Link to="/test2">Vitamin Deficiency Test</Link></li>
          <li><Link to="/test3">Synthetic Haematology Test</Link></li>
          <li><Link to="/test4">Microbiology & Infectious Test</Link></li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
