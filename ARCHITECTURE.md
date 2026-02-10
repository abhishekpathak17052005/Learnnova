# Architecture & Design Documentation

## System Overview

Learn nova is a full-stack AI-powered learning platform with three main components:

```
┌─────────────┐         ┌──────────────┐         ┌──────────────┐
│   React     │         │   Express    │         │  MongoDB     │
│  Frontend   │────────▶│   Backend    │────────▶│  Database    │
│   (Port     │         │  (Port 5000) │         │              │
│   3000)     │         │              │         │              │
└─────────────┘         └──────────────┘         └──────────────┘
                              │
                              │ (Python calls)
                              ▼
                        ┌──────────────┐
                        │   Python AI  │
                        │   Analysis   │
                        │   Module     │
                        └──────────────┘
```

## Component Architecture

### 1. Frontend (React.js)
**Location**: `frontend/src/`

#### Components
- **App.js**: Main application container
  - Manages student creation flow
  - Routes between create and quiz submission
  - Orchestrates data flow

- **Student.js**: Student form component
  - Student profile creation
  - Weekly quiz submission
  - Results display
  - Recommendation visualization

#### Styling
- **App.css**: Global styles with gradient background
- **StudentForm.css**: Form-specific styles with animations
- Responsive design for mobile and desktop

#### Data Flow
```
User Input → Component State → API Call → Backend → Response → Update UI
```

### 2. Backend (Node.js + Express)
**Location**: `backend/`

#### Core Files
- **server.js**: Express app initialization
  - CORS setup
  - MongoDB connection
  - Route mounting
  - Error handling middleware

- **routes/student.js**: API endpoints
  - POST `/create` - Student profile creation
  - GET `/:id` - Retrieve student data
  - POST `/:id/quiz` - Quiz submission and analysis
  - GET `/:id/recommendations` - Get personalized recommendations
  - PUT `/:id/topics` - Update studied topics

- **model/Student.js**: MongoDB Schema
  - Validation
  - Timestamps
  - Indexed fields for performance

- **utils/topicAnalysis.js**: Analysis engine (JavaScript)
  - `classifyTopic()` - Single topic classification
  - `analyzeTopics()` - Multiple topic analysis
  - `getRecommendations()` - Resource/assignment generation

#### Request Flow
```
HTTP Request → Route Handler → Data Validation → 
Database Query/Update → Analysis (if needed) → Response
```

### 3. AI Module (Python)
**Location**: `ai/`

#### Purpose
Provides advanced analysis algorithms accessible to backend via Python subprocess calls.

#### Files
- **analysis.py**: Topic analysis engine
  - `TopicAnalyzer.classify_single_topic()` - Score classification
  - `TopicAnalyzer.analyze_multiple_topics()` - Batch analysis
  - `TopicAnalyzer.get_improvement_suggestions()` - Action recommendations

- **recommendation_engine.py**: Recommendation generation
  - `recommend()` - Generate contextual recommendations
  - Subject-aware resource databases
  - Priority-based suggestions

#### Integration
```python
# Example: Backend could call Python for advanced analysis
result = subprocess.run(['python', 'analysis.py'], 
                       capture_output=True, text=True)
```

## Data Model

### Student Document Structure
```javascript
{
  _id: ObjectId,
  name: String,           // Student's name
  subject: String,        // Main subject (math, physics, etc.)
  syllabus: [String],     // Topics in syllabus
  studiedTopics: [String],// Topics already studied
  quizScore: Number,      // Latest quiz score (0-100)
  strongTopics: [String], // Classified strong topics
  weakTopics: [String],   // Classified weak topics
  createdAt: Date,        // Creation timestamp
  updatedAt: Date         // Last update timestamp
}
```

### Analysis Classification System
```
Score 0-49 ──────▶ Weak       ──────▶ Learning Resources
Score 50-59 ──────▶ Weak       ──────▶ Learning Resources
Score 60-69 ──────▶ Moderate   ──────▶ Practice Problems
Score 70-100 ─────▶ Strong     ──────▶ Advanced Assignments
```

## API Design

### RESTful Principles
- **Resources**: `/api/student` (plural, noun-based)
- **Methods**: GET (retrieve), POST (create), PUT (update)
- **Status Codes**: 
  - 200 OK - Successful GET/PUT
  - 201 Created - Successful POST
  - 400 Bad Request - Invalid input
  - 404 Not Found - Resource missing
  - 500 Server Error

### Request/Response Pattern
```javascript
// Request
{
  method: "POST",
  url: "/api/student/create",
  body: { name, subject, syllabus }
}

// Response
{
  status: 201,
  body: {
    message: "Success message",
    data: { student object },
    error: null
  }
}
```

## Algorithm: Topic Classification

### Input
- Topic scores dictionary: `{ "Topic1": 85, "Topic2": 45 }`

### Process
1. **Normalize scores** to 0-100 scale
2. **Apply thresholds**:
   - If score ≥ 70 → Strong
   - If score ≥ 60 → Moderate  
   - If score < 60 → Weak
3. **Aggregate results**:
   - Calculate average score
   - Count topics per category
   - Generate statistics

### Output
```javascript
{
  strongTopics: [List of topics with score ≥ 70],
  moderateTopics: [List of topics with 60-69],
  weakTopics: [List of topics < 60],
  averageScore: Number,
  statistics: {
    totalTopics: Number,
    strongCount: Number,
    moderateCount: Number,
    weakCount: Number,
    performancePercentage: Number
  }
}
```

## Resource Recommendation Engine

### Weak Topic Resources
**Categories**: Video tutorials, Interactive tools, Practice problems

**Database**:
```javascript
WEAK_TOPIC_RESOURCES = {
  "mathematics": [
    { type: "video", title: "Khan Academy", url: "..." },
    { type: "interactive", title: "3Blue1Brown", url: "..." },
    ...
  ],
  "physics": [...],
  "default": [...]
}
```

### Strong Topic Assignments
**Categories**: Olympiad problems, Derivations, Case studies, Research

**Database**:
```javascript
ADVANCED_ASSIGNMENTS = {
  "mathematics": [
    { difficulty: "advanced", title: "...", description: "..." },
    ...
  ],
  "default": [...]
}
```

## Database Design

### MongoDB Collections

#### students
```
Index on: (name, subject)
Purpose: Quick lookup of students by name and subject
```

### Query Optimization
- Indexes enable fast lookups
- Aggregation pipeline for complex analyses
- Connection pooling for concurrent requests

## Security Considerations

### Input Validation
- Sanitize all user inputs
- Validate quiz scores: 0-100 range
- Validate array structures

### CORS
- Only allow frontend origin
- Restrict to necessary HTTP methods

### Data Protection
- Encrypt MongoDB connection string
- Use environment variables for secrets
- Implement rate limiting (future)

## Performance Optimization

### Frontend
- React functional components
- CSS animations for smooth UX
- Lazy loading for recommendations

### Backend
- Database indexing
- Async/await for non-blocking I/O
- Connection pooling
- Response caching (future)

### Scalability
- Microservices architecture (future)
- Caching layer (Redis)
- Load balancing

## Deployment Architecture

```
Development:
frontend (localhost:3000) ─────▶ backend (localhost:5000)
                                      │
                                      ▼
                                 MongoDB local

Production:
CDN (frontend) ─────▶ API Gateway ─────▶ Backend Cluster ─────▶ MongoDB Atlas
                           │
                           ▼
                    Load Balancer
```

## Error Handling Flow

```
User Input ──▶ Validation Error? ──▶ 400 Bad Request
              │
              No
              │
              ▼
        Database Error? ──▶ 500 Server Error
              │
              No
              │
              ▼
        Not Found? ──▶ 404 Not Found
              │
              No
              │
              ▼
        Success ──▶ 200/201 OK
```

## Testing Strategy

### Unit Tests (Frontend)
- Component rendering
- User interactions
- API calls (mocked)

### Integration Tests (Backend)
- API endpoint testing
- Database operations
- Analysis logic

### End-to-End Tests
- Complete user flow
- Recommendation accuracy
- Performance metrics

## Monitoring & Logging

### Metrics to Track
- API response times
- Database query performance
- Error rates
- User engagement
- Quiz submission patterns

### Logging Levels
- INFO: Normal operations
- WARN: Potential issues
- ERROR: Critical failures
- DEBUG: Detailed troubleshooting

---

Last Updated: February 9, 2026
