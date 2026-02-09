import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>IoT Monitoring Dashboard</h1>

      <div className="card-grid">
        <div className="card">
          <h2>Temperature</h2>
          <p>28 °C</p>
        </div>

        <div className="card">
          <h2>Humidity</h2>
          <p>62 %</p>
        </div>

        <div className="card">
          <h2>Gas Status</h2>
          <p>Normal</p>
        </div>
      </div>
    </div>
  );
}

export default App;
