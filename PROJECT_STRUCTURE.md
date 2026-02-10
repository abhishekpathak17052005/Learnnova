# Project Structure & File Organization

## Complete Project Layout

```
learnnova/
│
├── 📄 README.md                          # Main project documentation
├── 📄 ARCHITECTURE.md                    # Technical architecture & design
├── 📄 QUICKSTART.md                      # 5-minute quick start guide
├── 📄 SETUP.md                           # Detailed setup instructions
├── 📄 TESTING.md                         # Testing guide & examples
├── 📄 DEPLOYMENT.md                      # Production deployment guide
├── 📄 CONTRIBUTING.md                    # Contribution guidelines
├── 📄 FAQ.md                             # Frequently asked questions
├── 📄 CHANGELOG.md                       # Version history & changes
├── 📄 IMPROVEMENTS_SUMMARY.md            # Review summary
├── 📄 LICENSE                            # MIT License
├── 📄 .gitignore                         # Git ignore rules
│
├── 📁 ai/                                # Python AI & Analysis Module
│   ├── 📄 analysis.py                    # Topic analysis engine
│   ├── 📄 recommendation_engine.py       # Recommendation generation
│   └── 📄 requirements.txt               # Python dependencies
│
├── 📁 backend/                           # Node.js Express Backend
│   ├── 📄 server.js                      # Main server file
│   ├── 📄 package.json                   # NPM configuration
│   │
│   ├── 📁 model/                         # Database Models
│   │   └── 📄 Student.js                 # Student schema
│   │
│   ├── 📁 routes/                        # API Routes
│   │   └── 📄 student.js                 # Student endpoints
│   │
│   └── 📁 utils/                         # Utility Functions
│       └── 📄 topicAnalysis.js           # Analysis utilities
│
└── 📁 frontend/                          # React.js Frontend
    │
    ├── 📄 package.json                   # NPM configuration
    │
    └── 📁 src/                           # Source Code
        ├── 📄 App.js                     # Main App component
        ├── 📄 App.css                    # App styling
        │
        ├── 📁 pages/                     # Page Components
        │   └── 📄 Student.js             # Student form component
        │
        └── 📁 styles/                    # Component Styles
            └── 📄 StudentForm.css        # Form styling
```

---

## File Descriptions & Purposes

### Root Documentation Files

| File | Purpose | When to Read |
|------|---------|--------------|
| **README.md** | Project overview, features, setup, API docs | First thing - complete reference |
| **ARCHITECTURE.md** | Technical design, data flows, algorithms | Before coding/deployment |
| **QUICKSTART.md** | 5-minute setup with troubleshooting | First time setup |
| **SETUP.md** | Detailed installation guide | Complete installation |
| **TESTING.md** | Test examples and strategies | Before testing |
| **DEPLOYMENT.md** | Production deployment options | Before going live |
| **CONTRIBUTING.md** | How to contribute code | If contributing |
| **FAQ.md** | Common questions answered | If stuck |
| **CHANGELOG.md** | Version history and roadmap | Checking updates |
| **IMPROVEMENTS_SUMMARY.md** | What was improved (this review) | Understanding changes |
| **LICENSE** | MIT License terms | Legal compliance |

---

## AI Module Structure

### `ai/analysis.py`

**Purpose:** Advanced topic analysis engine

**Main Components:**
- `TopicAnalyzer` class
  - `classify_single_topic(score)` - Classify one topic
  - `analyze_multiple_topics(scores)` - Batch analysis
  - `get_improvement_suggestions()` - Generate suggestions

**Classification Thresholds:**
- Strong: ≥ 70%
- Moderate: 60-69%
- Weak: < 60%

**Usage:**
```python
analysis = TopicAnalyzer.analyze_multiple_topics({
    "Calculus": 65,
    "Algebra": 85
})
```

### `ai/recommendation_engine.py`

**Purpose:** Generate personalized learning recommendations

**Database:**
- `WEAK_TOPIC_RESOURCES` - Learning materials for struggling topics
- `ADVANCED_ASSIGNMENTS` - Challenge tasks for strong topics

**Subject Support:**
- Mathematics
- Physics
- Chemistry
- Default (fallback)

**Usage:**
```python
recommendation = recommend(topic_name, "Weak", "mathematics")
```

---

## Backend Structure

### `backend/server.js`

**Purpose:** Main Express server entry point

**Responsibilities:**
- Initialize Express app
- Configure middleware (CORS, JSON parsing)
- Connect to MongoDB
- Mount routes
- Error handling
- Health check

**Key Settings:**
- Port: 5000
- Database: MongoDB (learnova)
- CORS: Enabled for http://localhost:3000

### `backend/model/Student.js`

**Purpose:** Define student data structure

**Schema Fields:**
```javascript
{
  name: String (required),
  subject: String (required),
  syllabus: [String],
  studiedTopics: [String],
  quizScore: Number (0-100),
  strongTopics: [String],
  weakTopics: [String],
  timestamps: true  // createdAt, updatedAt
}
```

**Database Indexes:**
- (name, subject) - For quick lookups

### `backend/routes/student.js`

**Purpose:** Define API endpoints

**Endpoints:**
| Method | Path | Purpose |
|--------|------|---------|
| POST | `/create` | Create student |
| GET | `/:id` | Get student |
| GET | `/` | List all |
| PUT | `/:id/topics` | Update topics |
| POST | `/:id/quiz` | Submit quiz |
| GET | `/:id/recommendations` | Get recommendations |

**Request/Response Handling:**
- Validation on all inputs
- Proper HTTP status codes
- Error messages

### `backend/utils/topicAnalysis.js`

**Purpose:** Topic analysis utilities for backend

**Functions:**
- `classifyTopic(score)` - Single classification
- `analyzeTopics(scores)` - Batch analysis
- `getRecommendations(topic, type, subject)` - Get resources

**Data Structures:**
- `WEAK_TOPIC_RESOURCES` - Resource database
- `ADVANCED_ASSIGNMENTS` - Assignment database

---

## Frontend Structure

### `frontend/src/App.js`

**Purpose:** Main application container

**State Management:**
- `studentId` - Current student (null if none)

**Components:**
- Header with title
- Main content (conditional)
- Footer

**Flow:**
1. Show student form (initial state)
2. On create → set studentId
3. Show success message
4. Allow create another student

### `frontend/src/pages/Student.js`

**Purpose:** Student profile and quiz submission form

**Features:**
- Tabbed interface (Create / Quiz)
- Form validation
- Loading states
- Error handling
- Recommendation display

**Form Fields:**

**Create Student Tab:**
- Name (text)
- Subject (dropdown)
- Syllabus (textarea, comma-separated)

**Quiz Submission Tab:**
- Overall score (number, 0-100)
- Topic scores (textarea, "Topic:Score" format)

**Recommendation Display:**
- Weak topic resources (with links)
- Strong topic assignments

### `frontend/src/App.css`

**Purpose:** Global application styling

**Contains:**
- Body and container styles
- Header and footer styling
- Component container styles
- Button and interaction styles
- Gradient backgrounds

**Color Scheme:**
- Purple gradient (667eea → 764ba2)
- Dark headers (rgba(0,0,0,0.8))
- Light content areas (white)

### `frontend/src/styles/StudentForm.css`

**Purpose:** Form-specific styling

**Components Styled:**
- Tab navigation
- Form inputs
- Error messages
- Recommendation cards
- Resource/assignment displays

**Features:**
- Responsive grid layout
- Smooth animations
- Color-coded sections
- Interactive hover effects
- Mobile-friendly design

---

## Configuration Files

### `backend/package.json`

**Purpose:** Node.js project configuration

**Key Scripts:**
- `npm start` - Production run
- `npm run dev` - Development with nodemon
- `npm test` - Run tests

**Dependencies:**
- express - Web framework
- mongoose - MongoDB ODM
- cors - Cross-origin handling
- dotenv - Environment variables
- axios - HTTP client

### `frontend/package.json`

**Purpose:** React project configuration

**Key Scripts:**
- `npm start` - Development server
- `npm run build` - Production build
- `npm test` - Run tests

**Dependencies:**
- react - UI library
- react-dom - DOM rendering
- axios - HTTP client
- react-scripts - Build tools

### `.gitignore`

**Purpose:** Specify files to exclude from git

**Ignored:**
- node_modules/
- .env files
- Logs (*.log)
- OS files (.DS_Store)
- Build artifacts

### `ai/requirements.txt`

**Purpose:** Python dependency specification

**Core Packages:**
- numpy - Numerical computing
- scikit-learn - Machine learning
- pandas - Data handling

**Optional:**
- tensorflow - Deep learning
- keras - Neural networks

---

## Data Flow Diagram

```
Frontend Form Input
    ↓
React Component State
    ↓
Axios HTTP Request
    ↓
Express Route Handler
    ↓
Input Validation
    ↓
MongoDB Query/Insert
    ↓
TopicAnalysis.js
    ↓
Python AI Module (if needed)
    ↓
Generate Recommendation
    ↓
HTTP Response
    ↓
React Update UI
    ↓
Display Results
```

---

## Database Schema

```javascript
students {
  _id: ObjectId
  name: String
  subject: String
  syllabus: [String]
  studiedTopics: [String]
  quizScore: Number
  strongTopics: [String]
  weakTopics: [String]
  createdAt: Date
  updatedAt: Date
}
```

**Indexes:**
- Primary: _id
- Compound: (name, subject)

---

## API Status Codes

| Code | Meaning | When Used |
|------|---------|-----------|
| 200 | OK | GET/PUT successful |
| 201 | Created | POST successful |
| 400 | Bad Request | Invalid input |
| 404 | Not Found | Resource missing |
| 500 | Server Error | Server issue |

---

## Environment Variables

### Backend (.env)

```
MONGODB_URI=mongodb://127.0.0.1:27017/learnova
PORT=5000
NODE_ENV=development
```

### Frontend (optional)

```
REACT_APP_API_BASE=http://localhost:5000/api
```

---

## Directory Navigation

### From Root
```bash
# Backend
cd backend && npm install && node server.js

# Frontend
cd frontend && npm install && npm start

# Python
cd ai && python analysis.py
```

### Important Directories

| Path | Contents |
|------|----------|
| `/ai` | Python analysis modules |
| `/backend/model` | MongoDB schemas |
| `/backend/routes` | API endpoints |
| `/backend/utils` | Helper functions |
| `/frontend/src` | React components |
| `/frontend/src/pages` | Page components |
| `/frontend/src/styles` | CSS files |

---

## File Purposes Summary

### Must Know Files

1. **README.md** - Start here
2. **QUICKSTART.md** - Setup quickly
3. **backend/server.js** - Understand server
4. **frontend/src/App.js** - Understand UI
5. **ai/analysis.py** - Understand logic

### Reference Files

- ARCHITECTURE.md - Deep dive
- API docs in README.md - API reference
- TESTING.md - Testing strategies
- DEPLOYMENT.md - Going live

---

This structure ensures:
✅ Clear organization
✅ Easy navigation
✅ Scalable design
✅ Maintainable code
✅ Professional layout

---

Last Updated: February 9, 2026
