import React, { useState } from "react";
import StudentForm from "./pages/Student";
import "./App.css";

function App() {
  const [studentId, setStudentId] = useState(null);

  const handleStudentCreated = (id) => {
    setStudentId(id);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🎓 Learn nova</h1>
        <p>AI-Powered Personalized Learning Platform</p>
      </header>
      
      <main className="app-main">
        {!studentId ? (
          <StudentForm onStudentCreated={handleStudentCreated} />
        ) : (
          <div className="success-message">
            <h2>Welcome!</h2>
            <p>Student ID: {studentId}</p>
            <button onClick={() => setStudentId(null)}>Create Another Student</button>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 Learn nova - Your Personalized Learning Assistant</p>
      </footer>
    </div>
  );
}

export default App;
