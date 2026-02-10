# Quick Start Guide

## 5-Minute Setup

### Prerequisites Check
- [ ] Node.js installed? (`node --version`)
- [ ] MongoDB running? (`mongod` in another terminal)
- [ ] Python 3.8+? (`python --version`)
- [ ] Git cloned the repo?

### Step 1: Start MongoDB
```bash
# Windows (if MongoDB installed as service)
mongod

# Or use MongoDB Atlas cloud
# Update connection string in backend/server.js
```

### Step 2: Start Backend
```bash
cd backend
npm install
node server.js
# Expected output: ✓ Server running on port 5000
```

### Step 3: Start Frontend
```bash
cd frontend
npm install
npm start
# Browser opens automatically at http://localhost:3000
```

### Step 4: Test the Application

1. **Create a Student**
   - Name: "Alex Johnson"
   - Subject: "Mathematics"
   - Syllabus: "Calculus, Algebra, Geometry, Trigonometry"
   - Click "Create Profile"

2. **Submit Quiz**
   - Overall Score: 75
   - Topics: "Calculus:65, Algebra:85, Geometry:72, Trigonometry:78"
   - Click "Submit Quiz & Analyze"

3. **View Recommendations**
   - See weak topics with learning resources
   - See strong topics with advanced assignments

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB or update connection string in `backend/server.js`

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution**: Ensure backend is running on port 5000 and CORS is enabled

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: 
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5000
kill -9 <PID>
```

### Module Not Found
```
Error: Cannot find module 'express'
```
**Solution**: Run `npm install` in the respective directory

## API Testing with cURL

```bash
# Create Student
curl -X POST http://localhost:5000/api/student/create \
  -H "Content-Type: application/json" \
  -d '{
    "name":"Test User",
    "subject":"mathematics",
    "syllabus":["Algebra","Calculus"]
  }'

# Get Student (replace with actual ID)
curl http://localhost:5000/api/student/507f1f77bcf86cd799439011

# Submit Quiz
curl -X POST http://localhost:5000/api/student/507f1f77bcf86cd799439011/quiz \
  -H "Content-Type: application/json" \
  -d '{
    "quizScore":75,
    "topicScores":{"Algebra":80,"Calculus":70}
  }'

# Get Recommendations
curl http://localhost:5000/api/student/507f1f77bcf86cd799439011/recommendations
```

## Testing Python Modules

```bash
cd ai

# Test analysis module
python analysis.py
# Expected: Shows topic classification results

# Test recommendation engine
python recommendation_engine.py
# Expected: Shows weak and strong topic recommendations
```

## Environment Variables

Create `.env` file in backend directory:
```
MONGODB_URI=mongodb://127.0.0.1:27017/learnova
PORT=5000
NODE_ENV=development
```

Then update `server.js`:
```javascript
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI)
```

## Next Steps

1. **Customize Resources**: Edit `backend/utils/topicAnalysis.js` to add more learning resources
2. **Adjust Thresholds**: Change `STRONG_THRESHOLD` and `WEAK_THRESHOLD` values
3. **Add Subjects**: Extend the subject selection dropdown
4. **Deploy**: See DEPLOYMENT.md for production setup

## Support

- Issues? Check [Architecture Documentation](ARCHITECTURE.md)
- Need API details? See [API Documentation](README.md#api-documentation)
- Questions? Review [README.md](README.md)

---

Happy Learning! 🚀
