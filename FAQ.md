# Frequently Asked Questions

## Installation & Setup

### Q: How do I install the project?
**A**: See [SETUP.md](SETUP.md) for detailed installation instructions, or [QUICKSTART.md](QUICKSTART.md) for a 5-minute setup.

### Q: Do I need MongoDB?
**A**: Yes, either local MongoDB or MongoDB Atlas (cloud). Instructions in [SETUP.md](SETUP.md#install-mongodb).

### Q: Can I use MySQL instead of MongoDB?
**A**: Currently no, but it's on the roadmap. MongoDB is specifically chosen for document flexibility.

### Q: How do I change the port?
**A**: Update `PORT` in `backend/.env` or in `backend/server.js`.

### Q: What's the Python version requirement?
**A**: Python 3.8 or higher. Check with `python --version`.

## Using the Platform

### Q: How do I create a student profile?
**A**: 
1. Go to http://localhost:3000
2. Fill in Name, Subject, and Syllabus topics
3. Click "Create Profile"
4. Use the Student ID for submitting quizzes

### Q: What subjects are supported?
**A**: Mathematics, Physics, Chemistry, Biology, and Others. More subjects can be added by editing subject options in `frontend/src/pages/Student.js`.

### Q: How do I submit a quiz?
**A**: 
1. Click "Submit Quiz" tab
2. Enter overall score (0-100)
3. Enter topic scores in format: "Topic1:Score1, Topic2:Score2"
4. Submit and view recommendations

### Q: How are topics classified?
**A**: 
- Strong: Score ≥ 70
- Moderate: Score 60-69
- Weak: Score < 60

Thresholds can be adjusted in `backend/utils/topicAnalysis.js`.

### Q: Can I view student progress history?
**A**: Currently, only latest quiz is stored. Full history is on the roadmap.

## API & Development

### Q: How do I test the API?
**A**: Use cURL, Postman, or Thunder Client. See [TESTING.md](TESTING.md#api-testing-with-curl).

### Q: What's the API base URL?
**A**: `http://localhost:5000/api/student`

### Q: How do I get a student ID?
**A**: Returned after creating a student via POST `/create` endpoint.

### Q: Can I customize recommendation resources?
**A**: Yes! Edit the resource databases in `backend/utils/topicAnalysis.js` (WEAK_TOPIC_RESOURCES and ADVANCED_ASSIGNMENTS).

### Q: How do I add a new subject?
**A**: 
1. Add subject to subject dropdown in `frontend/src/pages/Student.js`
2. Add subject-specific resources in `backend/utils/topicAnalysis.js`
3. Update Python modules in `ai/`

## Troubleshooting

### Q: I get "MongoDB Connection Error"
**A**: Ensure MongoDB is running. Start with `mongod` or check connection string in `server.js`.

### Q: I get "CORS Error"
**A**: Backend must be running on port 5000. Check that `server.js` is running and accessible.

### Q: Nothing happens when I submit the form
**A**: 
1. Check browser console (F12) for errors
2. Ensure backend is running (`node server.js`)
3. Ensure MongoDB is connected
4. Try clearing browser cache

### Q: Port 5000 is already in use
**A**: Either kill the existing process or change PORT in `.env` file.

### Q: Python modules not found
**A**: Run `pip install -r ai/requirements.txt`

### Q: "Cannot find module 'xyz'"
**A**: Run `npm install` in the affected directory (backend or frontend).

## Performance & Optimization

### Q: How many students can the system handle?
**A**: With default setup, hundreds. Use horizontal scaling and load balancing for thousands.

### Q: How can I improve load time?
**A**: 
- Add database indexing
- Implement caching (Redis)
- Use CDN for frontend
- Enable gzip compression

### Q: How long do quizzes take to analyze?
**A**: Less than 1 second for typical analysis. Direct calculation, no ML overhead.

## Features & Roadmap

### Q: Will there be a mobile app?
**A**: Yes, on the roadmap for 2024. Currently web-based only.

### Q: Can I export student reports?
**A**: Not yet, but it's planned. Manual export via MongoDB available.

### Q: Will there be teacher dashboards?
**A**: Yes, scheduled for v2.0.

### Q: Can I integrate with my LMS?
**A**: Currently no, but API is ready for integration. Contact dev@learnnova.com.

## Data & Privacy

### Q: Where is student data stored?
**A**: In MongoDB database. Local for development, Atlas for production.

### Q: Is student data encrypted?
**A**: Connection is encrypted (TLS). Data at rest encryption depends on MongoDB settings.

### Q: Can I delete a student?
**A**: Currently no in UI, but possible via MongoDB directly. Deletion feature is planned.

### Q: Is this GDPR compliant?
**A**: Not yet. Compliance features are in development. Current deployment not suitable for EU users without modifications.

## Deployment

### Q: How do I deploy to production?
**A**: See [DEPLOYMENT.md](DEPLOYMENT.md) for comprehensive deployment guide.

### Q: Can I use Heroku?
**A**: Yes, see cloud deployment section in [DEPLOYMENT.md](DEPLOYMENT.md).

### Q: What's the database size limit?
**A**: MongoDB Atlas free tier: 512 MB. Ideal for small deployments.

## Support

### Q: Where can I get help?
**A**: 
- GitHub Issues: Report bugs
- GitHub Discussions: Ask questions
- Email: support@learnnova.com
- Documentation: [README.md](README.md), [ARCHITECTURE.md](ARCHITECTURE.md)

### Q: How do I report a security issue?
**A**: Email security@learnnova.com with details. Don't create public issues.

### Q: Can I contribute?
**A**: Yes! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

Still have questions? [Create an issue](https://github.com/learnnova/learnnova/issues) on GitHub!
