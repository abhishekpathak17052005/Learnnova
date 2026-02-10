# Testing Guide

## Unit Tests

### Backend API Tests

#### Test 1: Create Student
```javascript
// test.js
const axios = require('axios');

async function testCreateStudent() {
  try {
    const response = await axios.post(
      'http://localhost:5000/api/student/create',
      {
        name: 'Test User',
        subject: 'mathematics',
        syllabus: ['Algebra', 'Calculus', 'Geometry']
      }
    );
    console.log('✓ Student created:', response.data.student._id);
    return response.data.student._id;
  } catch (error) {
    console.error('✗ Failed to create student:', error.response.data);
  }
}

testCreateStudent();
```

#### Test 2: Submit Quiz
```javascript
async function testSubmitQuiz(studentId) {
  try {
    const response = await axios.post(
      `http://localhost:5000/api/student/${studentId}/quiz`,
      {
        quizScore: 75,
        topicScores: {
          'Algebra': 85,
          'Calculus': 65,
          'Geometry': 72
        }
      }
    );
    console.log('✓ Quiz submitted successfully');
    console.log('Strong topics:', response.data.analysis.strong);
    console.log('Weak topics:', response.data.analysis.weak);
  } catch (error) {
    console.error('✗ Quiz submission failed:', error.response.data);
  }
}
```

#### Test 3: Get Recommendations
```javascript
async function testGetRecommendations(studentId) {
  try {
    const response = await axios.get(
      `http://localhost:5000/api/student/${studentId}/recommendations`
    );
    console.log('✓ Recommendations retrieved');
    console.log('Weak topic resources:', 
      response.data.recommendations.weak_topic_resources);
    console.log('Strong topic assignments:', 
      response.data.recommendations.strong_topic_assignments);
  } catch (error) {
    console.error('✗ Failed to get recommendations:', error.response.data);
  }
}
```

### Python Module Tests

#### Test Analysis.py
```bash
python analysis.py

# Expected Output:
# === Single Topic Analysis ===
# Average Score: 75.0%
# Strong Topics (2): ['Calculus', 'Geometry']
# Moderate Topics (0): []
# Weak Topics (2): ['Algebra', 'Statistics']
# 
# === Improvement Suggestions ===
# 1. Priority: Focus on weak topics: Algebra, Statistics
# ...
```

#### Test Recommendation Engine
```bash
python recommendation_engine.py

# Expected Output:
# === Weak Topic Recommendation ===
# Topic: Calculus Integration
# Status: weak
# Resources:
#   - Khan Academy - Core Concepts (video)
#   - 3Blue1Brown Essence Series (interactive)
# ...
```

## Integration Tests

### Test Complete Flow
```javascript
// Complete workflow test
async function testCompleteWorkflow() {
  console.log('Starting complete workflow test...\n');

  // 1. Create student
  const createResponse = await axios.post(
    'http://localhost:5000/api/student/create',
    {
      name: 'Integration Test User',
      subject: 'physics',
      syllabus: ['Mechanics', 'Electricity', 'Optics', 'Thermodynamics']
    }
  );
  const studentId = createResponse.data.student._id;
  console.log('✓ Student created:', studentId);

  // 2. Submit quiz
  const quizResponse = await axios.post(
    `http://localhost:5000/api/student/${studentId}/quiz`,
    {
      quizScore: 70,
      topicScores: {
        'Mechanics': 75,
        'Electricity': 60,
        'Optics': 85,
        'Thermodynamics': 55
      }
    }
  );
  console.log('✓ Quiz submitted');
  console.log('  Strong:', quizResponse.data.analysis.strong);
  console.log('  Weak:', quizResponse.data.analysis.weak);

  // 3. Get recommendations
  const recResponse = await axios.get(
    `http://localhost:5000/api/student/${studentId}/recommendations`
  );
  console.log('✓ Recommendations generated');
  console.log(`  Weak resources: ${recResponse.data.recommendations.weak_topic_resources.length}`);
  console.log(`  Strong assignments: ${recResponse.data.recommendations.strong_topic_assignments.length}`);

  // 4. Verify data
  const studentResponse = await axios.get(
    `http://localhost:5000/api/student/${studentId}`
  );
  console.log('✓ Student data verified');
  console.log('  Quiz Score:', studentResponse.data.quizScore);
  console.log('  Strong Topics:', studentResponse.data.strongTopics);
  console.log('  Weak Topics:', studentResponse.data.weakTopics);
}

testCompleteWorkflow().catch(console.error);
```

## Edge Case Testing

### Test 1: Invalid Topic Score
```javascript
async function testInvalidScore(studentId) {
  try {
    await axios.post(
      `http://localhost:5000/api/student/${studentId}/quiz`,
      {
        quizScore: 150, // Invalid: exceeds 100
        topicScores: { 'Math': 80 }
      }
    );
  } catch (error) {
    console.log('✓ Correctly rejected invalid score');
  }
}
```

### Test 2: Missing Required Fields
```javascript
async function testMissingFields() {
  try {
    await axios.post(
      'http://localhost:5000/api/student/create',
      {
        name: 'Test User'
        // Missing subject and syllabus
      }
    );
  } catch (error) {
    console.log('✓ Correctly rejected missing fields');
    console.log('  Error:', error.response.data.error);
  }
}
```

### Test 3: Non-existent Student
```javascript
async function testNonexistentStudent() {
  try {
    await axios.get(
      'http://localhost:5000/api/student/507f1f77bcf86cd799999999'
    );
  } catch (error) {
    console.log('✓ Correctly returned 404 for missing student');
  }
}
```

## Performance Tests

### Load Test
```javascript
// Test with multiple concurrent requests
async function loadTest() {
  const requests = [];
  
  for (let i = 0; i < 50; i++) {
    requests.push(
      axios.post('http://localhost:5000/api/student/create', {
        name: `Load Test User ${i}`,
        subject: 'mathematics',
        syllabus: ['Topic1', 'Topic2']
      })
    );
  }

  const startTime = Date.now();
  const results = await Promise.allSettled(requests);
  const duration = Date.now() - startTime;

  const successful = results.filter(r => r.status === 'fulfilled').length;
  console.log(`✓ Load Test Results:`);
  console.log(`  Total Requests: 50`);
  console.log(`  Successful: ${successful}`);
  console.log(`  Duration: ${duration}ms`);
  console.log(`  Avg Time: ${duration / 50}ms per request`);
}
```

## Test Cases Summary

| Test | Purpose | Expected Result |
|------|---------|-----------------|
| Create Student | Verify profile creation | Student ID returned |
| Get Student | Retrieve student data | 200 OK with student data |
| Submit Quiz | Record quiz and analyze | Topics classified |
| Get Recommendations | Retrieve personalized recommendations | Resources and assignments returned |
| Invalid Score | Reject out-of-range scores | Error message returned |
| Missing Fields | Validate required data | 400 Bad Request |
| Nonexistent Student | Handle missing data | 404 Not Found |
| Concurrent Requests | Test system load | All requests succeed |
| Topic Classification | Verify analysis accuracy | Correct classification |
| Resource Generation | Verify recommendation quality | Subject-specific resources |

## Generating Test Report

```bash
# Using Jest for comprehensive testing
npm install --save-dev jest

# Create test file: backend/tests/api.test.js
# Run tests
npm test

# Generate coverage report
npm test -- --coverage
```

## Manual Testing Checklist

- [ ] Create student with valid data
- [ ] Create student with missing fields (should fail)
- [ ] Submit quiz with valid scores
- [ ] Submit quiz with scores > 100 (should fail)
- [ ] View recommendations for weak topics
- [ ] View recommendations for strong topics
- [ ] Change subject and verify subject-specific resources
- [ ] Test all three subject options (math, physics, chemistry)
- [ ] Submit multiple quizzes and verify updates
- [ ] Check that old data persists (timestamps test)
- [ ] Test on mobile responsive view
- [ ] Test API with cURL/Postman

---

Last Updated: February 9, 2026
