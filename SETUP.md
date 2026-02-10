# Installation & Configuration Guide

## Complete Setup Instructions

### Part 1: Environment Setup

#### Install Node.js
- **Windows/Mac/Linux**: Download from [nodejs.org](https://nodejs.org)
- **Verify**: `node --version` and `npm --version`
- **Recommended**: Node.js 16+ and npm 8+

#### Install Python
- **Windows/Mac/Linux**: Download from [python.org](https://www.python.org)
- **Verify**: `python --version` (should be 3.8+)
- **Recommended**: Python 3.9 or 3.10

#### Install MongoDB
**Option A: Local Installation**
- **Windows**: Download MSI installer from [mongodb.com](https://mongodb.com)
- **Mac**: `brew install mongodb-community`
- **Linux**: `sudo apt-get install mongodb`
- **Verify**: `mongod --version`

**Option B: Cloud Database (Recommended for production)**
- Create account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a free cluster
- Get connection string from Atlas dashboard
- Update `MONGODB_URI` in `backend/server.js`

#### Install Git
- Download from [git-scm.com](https://git-scm.com)
- **Verify**: `git --version`

### Part 2: Project Setup

#### Clone Repository
```bash
git clone https://github.com/learnnova/learnnova.git
cd learnnova
```

#### Create Project Structure
```bash
# Verify structure
ls -la

# Should see:
# - ai/
# - backend/
# - frontend/
# - README.md
```

### Part 3: Backend Configuration

#### Install Dependencies
```bash
cd backend
npm install express mongoose cors dotenv axios
```

#### Create Environment File
Create `backend/.env`:
```
MONGODB_URI=mongodb://127.0.0.1:27017/learnova
PORT=5000
NODE_ENV=development
```

#### Configure MongoDB Connection
Edit `backend/server.js` to use environment variable:
```javascript
// Before
mongoose.connect("mongodb://127.0.0.1:27017/learnova")

// After
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/learnova";
mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
```

#### Install dotenv Package
```bash
npm install dotenv
```

#### Update server.js Top
```javascript
require('dotenv').config();
```

#### Test Backend
```bash
# Ensure MongoDB is running
mongod

# In another terminal, from backend directory
node server.js

# Expected output:
# ✓ MongoDB Connected Successfully
# ✓ Server running on port 5000
# ✓ API Base URL: http://localhost:5000/api
```

### Part 4: Frontend Configuration

#### Install Dependencies
```bash
cd frontend
npm install react-dom axios
```

#### Verify React Configuration
Check `package.json` has these dependencies:
```json
{
  "dependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "axios": "^0.27.0"
  }
}
```

#### Create .env File (Optional)
Create `frontend/.env`:
```
REACT_APP_API_BASE=http://localhost:5000/api
```

#### Test Frontend
```bash
# From frontend directory
npm start

# Expected:
# - Browser opens at http://localhost:3000
# - Page shows "🎓 Learn nova" header
```

### Part 5: Python AI Module Configuration

#### Create requirements.txt
Create `ai/requirements.txt`:
```
numpy==1.23.0
scikit-learn==1.1.0
```

#### Install Python Dependencies
```bash
cd ai
pip install -r requirements.txt
```

#### Test Python Modules
```bash
# Test analysis module
python analysis.py

# Test recommendation engine
python recommendation_engine.py
```

### Part 6: Full System Integration Test

#### Terminal 1: Start MongoDB
```bash
mongod
```

#### Terminal 2: Start Backend
```bash
cd backend
node server.js
# Should see: ✓ Server running on port 5000
```

#### Terminal 3: Start Frontend
```bash
cd frontend
npm start
# Should open browser at http://localhost:3000
```

#### Test Complete Workflow
1. Create new student:
   - Name: "Test User"
   - Subject: "Mathematics"
   - Syllabus: "Algebra, Calculus, Geometry"

2. Submit quiz:
   - Quiz Score: 75
   - Topic Scores: "Algebra:80, Calculus:70, Geometry:75"

3. View recommendations in the right panel

### Part 7: Database Verification

#### Check MongoDB Data
```bash
# Connect to MongoDB
mongosh

# Select database
use learnova

# View collections
show collections

# Query students
db.students.find().pretty()
```

### Part 8: API Testing

#### Using cURL
```bash
# Test health endpoint
curl http://localhost:5000/health

# Test API
curl -X POST http://localhost:5000/api/student/create \
  -H "Content-Type: application/json" \
  -d '{"name":"John","subject":"math","syllabus":["Alg","Calc"]}'
```

#### Using Postman
1. Download [Postman](https://postman.com)
2. Create new collection
3. Add API requests:
   - Create Student (POST)
   - Get Student (GET)
   - Submit Quiz (POST)
   - Get Recommendations (GET)

## Configuration Files Reference

### backend/server.js
```javascript
// Key configuration points:
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 
  "mongodb://127.0.0.1:27017/learnova";

// CORS configuration
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
```

### frontend/App.js
```javascript
// API base URL
const API_BASE = "http://localhost:5000/api";

// Change if backend is on different port
```

### ai/analysis.py & recommendation_engine.py
```python
# Thresholds - adjust based on requirements
STRONG_THRESHOLD = 70
MODERATE_THRESHOLD = 60
WEAK_THRESHOLD = 50
```

## Common Configuration Issues

### Issue: "Cannot find module 'xyz'"
**Solution**: Run `npm install` in the respective directory

### Issue: "MongoDB Connection Refused"
**Solution**: 
```bash
# Ensure MongoDB is running
mongod

# Or use MongoDB Atlas cloud connection string
```

### Issue: "CORS Error"
**Solution**: Update `frontend/.env` to match backend URL

### Issue: "Port Already in Use"
**Solution**: 
```bash
# Change PORT in .env file or server.js
PORT=5001
```

### Issue: "Python Module Not Found"
**Solution**: 
```bash
pip install -r requirements.txt
```

## Recommended IDE Extensions

### VS Code
- REST Client
- MongoDB for VS Code
- Python
- Prettier - Code formatter
- ESLint
- Thunder Client (for API testing)

## Docker Configuration (Optional)

### Create Dockerfile for Backend
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

### Create Dockerfile for Frontend
```dockerfile
FROM node:16 as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  mongodb:
    image: mongo:5
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_DATABASE: learnova

  backend:
    build: ./backend
    ports:
      - "5000:5000"
    depends_on:
      - mongodb
    environment:
      MONGODB_URI: mongodb://mongodb:27017/learnova

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend
```

## Production Configuration

See [DEPLOYMENT.md](DEPLOYMENT.md) for production-level setup.

---

Last Updated: February 9, 2026
