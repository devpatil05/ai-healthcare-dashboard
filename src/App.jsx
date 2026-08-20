import { useState } from "react";
import "./App.css";

function App() {
  const [patient, setPatient] = useState({
    name: "Rahul Sharma",
    age: 32,
    gender: "Male",
    heartRate: 78,
    oxygen: 98,
    temperature: 98.4,
    systolic: 120,
    diastolic: 80,
  });

  const healthStatus =
    patient.heartRate >= 60 &&
    patient.heartRate <= 100 &&
    patient.oxygen >= 95 &&
    patient.temperature >= 97 &&
    patient.temperature <= 99.5
      ? "Healthy"
      : "Needs Attention";

  return (
    <div className="dashboard">
      <header className="topbar">
        <div>
          <h1>AI Healthcare</h1>
          <p>Smart Health Monitoring Dashboard</p>
        </div>

        <div className="doctor">
          <span>👨‍⚕️</span>
          <div>
            <strong>Dr. Admin</strong>
            <small>Healthcare Center</small>
          </div>
        </div>
      </header>

      <main>
        <section className="welcome">
          <div>
            <h2>Welcome back 👋</h2>
            <p>Monitor patient health with AI-powered insights.</p>
          </div>

          <div className="status">
            <span>●</span> System Online
          </div>
        </section>

        <section className="patient-card">
          <div className="patient-avatar">👤</div>

          <div className="patient-info">
            <h2>{patient.name}</h2>
            <p>
              {patient.age} years • {patient.gender}
            </p>
            <span className="patient-id">Patient ID: #HC1024</span>
          </div>

          <div className={`health-badge ${healthStatus === "Healthy" ? "good" : "warning"}`}>
            {healthStatus === "Healthy" ? "✓ Healthy" : "⚠ Needs Attention"}
          </div>
        </section>

        <h2 className="section-title">Health Overview</h2>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="icon">❤️</div>
            <p>Heart Rate</p>
            <h2>{patient.heartRate} <small>BPM</small></h2>
            <span>Normal range: 60–100</span>
          </div>

          <div className="stat-card">
            <div className="icon">🫁</div>
            <p>Oxygen Level</p>
            <h2>{patient.oxygen}<small>%</small></h2>
            <span>Normal range: 95–100%</span>
          </div>

          <div className="stat-card">
            <div className="icon">🌡️</div>
            <p>Temperature</p>
            <h2>{patient.temperature}<small>°F</small></h2>
            <span>Normal range: 97–99.5°F</span>
          </div>

          <div className="stat-card">
            <div className="icon">🩸</div>
            <p>Blood Pressure</p>
            <h2>{patient.systolic}/{patient.diastolic}</h2>
            <span>mmHg</span>
          </div>
        </section>

        <section className="bottom-grid">
          <div className="ai-card">
            <div className="ai-title">
              <span>🤖</span>
              <div>
                <h2>AI Health Prediction</h2>
                <p>AI-powered health analysis</p>
              </div>
            </div>

            <div className="prediction">
              <div className="prediction-icon">✓</div>
              <div>
                <h3>Low Health Risk</h3>
                <p>
                  Current health indicators are within the normal range.
                  Continue regular monitoring.
                </p>
              </div>
            </div>

            <button className="predict-btn">
              Run AI Analysis
            </button>
          </div>

          <div className="activity-card">
            <h2>Recent Activity</h2>

            <div className="activity">
              <span>❤️</span>
              <div>
                <strong>Heart Rate Checked</strong>
                <p>78 BPM • 10 minutes ago</p>
              </div>
            </div>

            <div className="activity">
              <span>🫁</span>
              <div>
                <strong>Oxygen Level Checked</strong>
                <p>98% • 25 minutes ago</p>
              </div>
            </div>

            <div className="activity">
              <span>🩺</span>
              <div>
                <strong>Health Assessment</strong>
                <p>Completed • Today</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;