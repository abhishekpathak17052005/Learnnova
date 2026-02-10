# Learn nova - AI-Powered Student Learning Platform

An intelligent web application that helps students optimize their learning by analyzing syllabus coverage, tracking weekly study progress, and providing personalized recommendations based on AI-driven performance analysis.

## Features

### Core Functionality
- **Student Profile Management**: Create and manage student profiles with subject and syllabus information
- **Weekly Quiz System**: Track student performance through weekly quizzes
- **AI-Powered Topic Analysis**: Automatically classify topics as Strong, Moderate, or Weak based on quiz scores
- **Personalized Recommendations**: 
  - Learning resources for weak topics (videos, interactive tools, simulations)
  - Advanced assignments for strong topics (research, case studies, projects)
- **Progress Dashboard**: Visual tracking of academic performance and improvement

### Key Benefits
- Adaptive learning paths based on individual performance
- Curated resources from industry-leading platforms
- Data-driven study recommendations
- Subject-specific recommendations (Mathematics, Physics, Chemistry, etc.)

## Project Structure

```
learnnova/
├── ai/                          # AI & Analysis Module
│   ├── analysis.py             # Topic analysis engine
│   └── recommendation_engine.py # Recommendation generation
├── backend/                     # Node.js Express Server
│   ├── server.js              # Main server file
│   ├── model/
│   │   └── Student.js         # MongoDB Student schema
│   ├── routes/
│   │   └── student.js         # API routes
│   └── utils/
│       └── topicAnalysis.js   # Backend analysis utilities
├── frontend/                    # React.js Frontend
│   └── src/
│       ├── App.js            # Main App component
│       ├── App.css           # App styling
│       ├── pages/
│       │   └── Student.js    # Student form component
│       └── styles/
│           └── StudentForm.css # Form styling
└── README.md

```

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Middleware**: CORS, Body Parser

### Frontend
- **Library**: React.js
- **HTTP Client**: Axios
- **Styling**: CSS3 with responsive design

### AI/ML
- **Language**: Python
- **Logic**: Rule-based classification and recommendation system

## Installation & Setup

### Prerequisites
- Node.js (v14+)
- Python (v3.8+)
- MongoDB (local or cloud)
- Git

### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install express mongoose cors axios

# Start the server
node server.js
# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install react axios

# Start development server
npm start
# Browser opens at http://localhost:3000
```

### Python AI Module

```bash
# Navigate to ai directory
cd ai

# Install dependencies (if needed)
pip install -r requirements.txt

# Test analysis module
python analysis.py

# Test recommendation module
python recommendation_engine.py
```

## API Documentation

### Base URL
```
http://localhost:5000/api/student
```

### Endpoints

#### 1. Create Student
**POST** `/create`

Create a new student profile.

**Request Body:**
```json
{
  "name": "John Doe",
  "subject": "mathematics",
  "syllabus": ["Calculus", "Algebra", "Geometry", "Trigonometry"]
}
```

**Response:**
```json
{
  "message": "Student created successfully",
  "student": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "subject": "mathematics",
    "syllabus": ["Calculus", "Algebra", "Geometry", "Trigonometry"],
    "studiedTopics": [],
    "quizScore": 0,
    "strongTopics": [],
    "weakTopics": [],
    "createdAt": "2026-02-09T10:30:00Z"
  }
}
```

#### 2. Get Student Details
**GET** `/:id`

Retrieve student information by ID.

**Response:**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "subject": "mathematics",
  "syllabus": ["Calculus", "Algebra"],
  "strongTopics": ["Algebra"],
  "weakTopics": ["Calculus"]
}
```

#### 3. Submit Quiz Score
**POST** `/:id/quiz`

Submit weekly quiz scores and trigger analysis.

**Request Body:**
```json
{
  "quizScore": 75,
  "topicScores": {
    "Calculus": 65,
    "Algebra": 85,
    "Geometry": 72,
    "Trigonometry": 78
  }
}
```

**Response:**
```json
{
  "message": "Quiz score updated and analysis completed",
  "student": {
    "_id": "507f1f77bcf86cd799439011",
    "strongTopics": ["Algebra", "Trigonometry"],
    "weakTopics": ["Calculus"]
  },
  "analysis": {
    "strong": ["Algebra", "Trigonometry"],
    "weak": ["Calculus"]
  }
}
```

#### 4. Get Recommendations
**GET** `/:id/recommendations`

Fetch personalized learning resources and assignments.

**Response:**
```json
{
  "student": "John Doe",
  "recommendations": {
    "weak_topic_resources": [
      {
        "topic": "Calculus",
        "resources": [
          {
            "type": "video",
            "title": "Khan Academy - Core Concepts",
            "url": "https://www.khanacademy.org"
          },
          {
            "type": "interactive",
            "title": "3Blue1Brown Essence Series",
            "url": "https://www.youtube.com/@3blue1brown"
          }
        ]
      }
    ],
    "strong_topic_assignments": [
      {
        "topic": "Algebra",
        "assignments": [
          {
            "difficulty": "advanced",
            "title": "Olympiad-level problems",
            "description": "Challenge problems from AMC/IMO"
          }
        ]
      }
    ]
  }
}
```

#### 5. Update Studied Topics
**PUT** `/:id/topics`

Update list of topics studied by the student.

**Request Body:**
```json
{
  "studiedTopics": ["Calculus", "Algebra", "Geometry"]
}
```

#### 6. Get All Students
**GET** `/`

Retrieve all students (admin feature).

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    ...
  }
]
```

## Classification Thresholds

The AI analysis engine uses the following thresholds:

| Classification | Score Range | Threshold |
|---|---|---|
| **Strong** | 70-100 | ≥ 70 |
| **Moderate** | 60-69 | ≥ 60 |
| **Weak** | 0-59 | < 50 |

## Resource Categories

### Weak Topic Resources
- **Videos**: Tutorial channels (Khan Academy, YouTube)
- **Interactive Tools**: Simulations and practice platforms
- **Documentation**: Official references and guides

### Strong Topic Assignments
- **Olympiad-level problems**: Advanced challenge problems
- **Derivations**: First-principles mathematical proofs
- **Case Studies**: Real-world application scenarios
- **Research Analysis**: Published academic papers
- **Mini Projects**: Comprehensive practical implementations

## Subject-Specific Resources

### Mathematics
- Khan Academy
- Brilliant.org
- 3Blue1Brown

### Physics
- Physics Wallah
- PhET Interactive Simulations
- NCERT Solutions

### Chemistry
- Professors of Chemistry Channel
- MolView Molecular Visualizer
- ChemCollective Virtual Lab

## Data Model

### Student Schema
```javascript
{
  name: String (required),
  subject: String (required),
  syllabus: [String],
  studiedTopics: [String],
  quizScore: Number (0-100),
  strongTopics: [String],
  weakTopics: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

The API returns standardized error responses:

```json
{
  "error": "Error message describing the issue"
}
```

### Common Error Codes
- **400**: Bad Request (missing/invalid fields)
- **404**: Student not found
- **500**: Server error

## Future Enhancements

- [ ] Machine Learning models for advanced prediction
- [ ] Spaced repetition algorithm for optimal learning
- [ ] Integration with popular LMS platforms
- [ ] Mobile app for iOS and Android
- [ ] Real-time collaborative learning features
- [ ] Video tutorial integration with YouTube API
- [ ] Progress tracking visualizations and charts
- [ ] Parent/teacher dashboard for monitoring
- [ ] Gamification with badges and leaderboards

## Contribution Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see LICENSE.md for details.

## Support

For issues, questions, or suggestions:
- GitHub Issues: [Create an issue](https://github.com/learnnova/issues)
- Email: support@learnnova.com

## Author

Created with passion for personalized education.

---

**Last Updated**: February 9, 2026
