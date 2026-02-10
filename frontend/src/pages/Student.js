import React, { useState } from "react";
import axios from "axios";
import "../styles/StudentForm.css";

function StudentForm({ onStudentCreated }) {
  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    syllabus: ""
  });
  
  const [quizData, setQuizData] = useState({
    quizScore: "",
    topicScores: ""
  });

  const [studentId, setStudentId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recommendations, setRecommendations] = useState(null);
  const [activeTab, setActiveTab] = useState("create");

  const API_BASE = "http://localhost:5000/api/student";

  // Handle form input changes
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setError("");
  };

  const handleQuizChange = (e) => {
    const { name, value } = e.target;
    setQuizData(prev => ({
      ...prev,
      [name]: value
    }));
    setError("");
  };

  // Create Student
  const handleCreateStudent = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.subject || !formData.syllabus) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/create`, {
        name: formData.name,
        subject: formData.subject,
        syllabus: formData.syllabus.split(",").map(topic => topic.trim())
      });

      setStudentId(response.data.student._id);
      setError("");
      onStudentCreated(response.data.student._id);
      alert("✓ Student created successfully!");
    } catch (err) {
      setError(err.response?.data?.error || "Error creating student");
    } finally {
      setLoading(false);
    }
  };

  // Submit Quiz
  const handleSubmitQuiz = async (e) => {
    e.preventDefault();
    
    if (!studentId) {
      setError("Please create a student first");
      return;
    }

    if (!quizData.quizScore || !quizData.topicScores) {
      setError("Please fill in all quiz fields");
      return;
    }

    setLoading(true);
    try {
      // Parse topic scores
      const topicScoresObj = {};
      quizData.topicScores.split(",").forEach(item => {
        const [topic, score] = item.split(":").map(s => s.trim());
        if (topic && score) {
          topicScoresObj[topic] = parseFloat(score);
        }
      });

      const response = await axios.post(`${API_BASE}/${studentId}/quiz`, {
        quizScore: parseFloat(quizData.quizScore),
        topicScores: topicScoresObj
      });

      // Fetch recommendations
      const recResponse = await axios.get(`${API_BASE}/${studentId}/recommendations`);
      setRecommendations(recResponse.data);
      
      setError("");
      alert("✓ Quiz submitted successfully!");
    } catch (err) {
      setError(err.response?.data?.error || "Error submitting quiz");
    } finally {
      setLoading(false);
    }
  };

  return (\n    <div className="student-container">
      <div className="form-wrapper">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === "create" ? "active" : ""}`}
            onClick={() => setActiveTab("create")}
          >
            Create Student
          </button>
          {studentId && (
            <button 
              className={`tab ${activeTab === "quiz" ? "active" : ""}`}
              onClick={() => setActiveTab("quiz")}
            >
              Submit Quiz
            </button>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        {activeTab === "create" && (
          <form className="form" onSubmit={handleCreateStudent}>
            <h2>Create New Student Profile</h2>
            
            <div className="form-group">
              <label>Student Name</label>
              <input 
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleFormChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <select 
                name="subject"
                value={formData.subject}
                onChange={handleFormChange}
                disabled={loading}
              >
                <option value="">Select a subject</option>
                <option value="mathematics">Mathematics</option>
                <option value="physics">Physics</option>
                <option value="chemistry">Chemistry</option>
                <option value="biology">Biology</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Syllabus (comma-separated topics)</label>
              <textarea 
                name="syllabus"
                placeholder="e.g., Calculus, Algebra, Geometry, Trigonometry"
                value={formData.syllabus}
                onChange={handleFormChange}
                disabled={loading}
                rows="4"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? "Creating..." : "Create Profile"}
            </button>
          </form>
        )}

        {activeTab === "quiz" && studentId && (
          <form className="form" onSubmit={handleSubmitQuiz}>
            <h2>Submit Weekly Quiz</h2>
            
            <div className="form-group">
              <label>Overall Quiz Score (0-100)</label>
              <input 
                type="number"
                name="quizScore"
                placeholder="e.g., 85"
                value={quizData.quizScore}
                onChange={handleQuizChange}
                disabled={loading}
                min="0"
                max="100"
              />
            </div>

            <div className="form-group">
              <label>Topic Scores (Format: Topic1:Score1, Topic2:Score2)</label>
              <textarea 
                name="topicScores"
                placeholder="e.g., Calculus:90, Algebra:75, Geometry:80"
                value={quizData.topicScores}
                onChange={handleQuizChange}
                disabled={loading}
                rows="4"
              />
            </div>

            <button type="submit" disabled={loading} className="btn-submit">
              {loading ? "Analyzing..." : "Submit Quiz & Analyze"}
            </button>
          </form>
        )}
      </div>

      {recommendations && (
        <div className="recommendations-section">
          <h2>📊 Personalized Recommendations</h2>
          
          {recommendations.recommendations.weak_topic_resources.length > 0 && (
            <div className="recommendation-card weak-topics">
              <h3>🎯 Weak Topics - Learning Resources</h3>
              {recommendations.recommendations.weak_topic_resources.map((item, idx) => (
                <div key={idx} className="topic-recommendation">
                  <h4>{item.topic}</h4>
                  {item.resources.map((res, i) => (
                    <div key={i} className="resource">
                      <span className="resource-type">{res.type}</span>
                      <a href={res.url} target="_blank" rel="noopener noreferrer">
                        {res.title}
                      </a>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {recommendations.recommendations.strong_topic_assignments.length > 0 && (
            <div className="recommendation-card strong-topics">
              <h3>⭐ Strong Topics - Advanced Assignments</h3>
              {recommendations.recommendations.strong_topic_assignments.map((item, idx) => (
                <div key={idx} className="topic-recommendation">
                  <h4>{item.topic}</h4>
                  {item.assignments.map((assign, i) => (
                    <div key={i} className="assignment">
                      <strong>{assign.title}</strong>
                      <p>{assign.description}</p>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default StudentForm;
