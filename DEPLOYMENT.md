# Deployment Guide

## Pre-Deployment Checklist

- [ ] All tests passing locally
- [ ] No console errors or warnings
- [ ] Environment variables configured
- [ ] Database backup created
- [ ] Security review completed
- [ ] Dependencies updated
- [ ] Code reviewed and merged

## Cloud Platform Options

### Option 1: Heroku (Recommended for beginners)

#### Backend Deployment

1. **Create Heroku Account**
   - Visit [heroku.com](https://heroku.com)
   - Sign up (free account available)
   - Install Heroku CLI

2. **Deploy Backend**
```bash
cd backend

# Install Heroku CLI (if not done)
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create Heroku app
heroku create learnnova-api

# Set environment variables
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/learnova
heroku config:set NODE_ENV=production

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

3. **Create Procfile**
Create `backend/Procfile`:
```
web: node server.js
```

#### Frontend Deployment

Option A: Heroku with Static Build
```bash
cd frontend

# Create Procfile
echo "web: npm start" > Procfile

# Deploy
heroku create learnnova-frontend
git push heroku main
```

Option B: Netlify (Recommended)
1. Build frontend: `npm run build`
2. Push to GitHub
3. Connect to [netlify.com](https://netlify.com)
4. Deploy automatically

### Option 2: AWS

#### EC2 Deployment

1. **Launch EC2 Instance**
   - AMI: Ubuntu 20.04 LTS
   - Instance type: t3.micro (free tier)
   - Security group: Allow HTTP (80), HTTPS (443), SSH (22)

2. **Connect & Setup**
```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-instance-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-4.4.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/4.4 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-4.4.list
sudo apt install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
```

3. **Deploy Application**
```bash
# Clone repository
git clone https://github.com/learnnova/learnnova.git

# Setup backend
cd learnnova/backend
npm install
npm start

# In another terminal, setup frontend
cd ../frontend
npm install
npm run build
npm start
```

### Option 3: Docker & Docker Hub

#### Build Docker Image

1. **Create Dockerfile** (if not exists)
```dockerfile
FROM node:16
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["node", "server.js"]
```

2. **Build & Push**
```bash
# Build
docker build -t yourusername/learnnova-api:latest .

# Login to Docker Hub
docker login

# Push
docker push yourusername/learnnova-api:latest
```

3. **Deploy**
```bash
# Pull and run
docker run -p 5000:5000 \
  -e MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/learnova \
  yourusername/learnnova-api:latest
```

### Option 4: DigitalOcean App Platform

1. **Connect GitHub Repository**
   - Fork repo to your account
   - Go to [digitalocean.com](https://digitalocean.com)
   - Create App
   - Select GitHub repository

2. **Configure Build Settings**
   - Build Command: `npm install && npm run build`
   - Run Command: `npm start`
   - Environment Variables: Set `MONGODB_URI`

3. **Deploy**
   - Click "Deploy"
   - Monitor logs in dashboard

## Database Deployment

### MongoDB Atlas Setup

1. **Create Account**
   - Visit [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Create cluster
   - Create database user

2. **Get Connection String**
```
mongodb+srv://username:password@cluster.mongodb.net/learnova?retryWrites=true&w=majority
```

3. **Update Backend**
```javascript
// server.js
const MONGODB_URI = process.env.MONGODB_URI || 
  "mongodb+srv://username:password@cluster.mongodb.net/learnova";
```

4. **Configure Network Access**
   - Go to Network Access
   - Add IP address (0.0.0.0/0 for development, specific IPs for production)

### Backup Strategy
```bash
# Regular backups
mongodump --uri="mongodb+srv://user:pass@cluster.mongodb.net/learnova"

# Restore from backup
mongorestore --uri="mongodb+srv://user:pass@cluster.mongodb.net/learnova" dump/
```

## SSL/HTTPS Configuration

### Using Let's Encrypt

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Get certificate
sudo certbot certonly --standalone -d yourdomain.com

# Renew (auto-renew scheduled)
sudo certbot renew
```

### Update Nginx Configuration
```nginx
server {
    listen 443 ssl;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location /api {
        proxy_pass http://localhost:5000;
    }
}
```

## Performance Optimization

### Caching Strategy
```javascript
// Redis caching in backend
const redis = require('redis');
const client = redis.createClient();

app.get('/api/student/:id', async (req, res) => {
  const cached = await client.get(`student:${req.params.id}`);
  if (cached) {
    return res.json(JSON.parse(cached));
  }
  // Fetch and cache...
});
```

### Load Balancing
```nginx
upstream backend {
    server 127.0.0.1:5000;
    server 127.0.0.1:5001;
    server 127.0.0.1:5002;
}

server {
    listen 80;
    location /api {
        proxy_pass http://backend;
    }
}
```

### CDN Configuration
- Use CloudFlare for static assets
- Cache frontend builds
- Enable compression

## Monitoring & Logging

### Application Monitoring
```javascript
// server.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});
```

### Service Monitoring
- **PM2**: Process manager for Node.js
```bash
npm install -g pm2
pm2 start server.js --name "learnnova-api"
pm2 startup
pm2 save
```

### Logging Strategy
- Application logs → File system
- Error logs → Sentry or ELK stack
- Performance logs → DataDog or New Relic

## Continuous Deployment (CI/CD)

### GitHub Actions Example
Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '16'
      
      - name: Install dependencies
        run: npm install
      
      - name: Run tests
        run: npm test
      
      - name: Deploy to Heroku
        env:
          HEROKU_API_KEY: ${{ secrets.HEROKU_API_KEY }}
        run: |
          git remote add heroku https://git.heroku.com/learnnova-api.git
          git push heroku main
```

## Post-Deployment

### Health Checks
```bash
# Test API
curl https://yourdomain.com/health

# Test database
curl https://yourdomain.com/api/student/

# Monitor response times
ab -n 100 -c 10 https://yourdomain.com/health
```

### Security Hardening
- [ ] Enable HTTPS only
- [ ] Set HTTP security headers
- [ ] Configure CORS properly
- [ ] Implement rate limiting
- [ ] Use environment variables for secrets
- [ ] Regular security audits
- [ ] Keep dependencies updated

### Backup & Recovery
- Daily automated backups
- Test recovery procedures
- Document runbooks
- Disaster recovery plan

## Rollback Procedure

```bash
# If deployment fails, rollback to previous version
heroku releases
heroku rollback v42  # Go back to previous version

# Or with Docker
docker pull yourusername/learnnova-api:v1.0.1
docker run -p 5000:5000 yourusername/learnnova-api:v1.0.1
```

## Cost Estimation

### Heroku
- Backend: $7/month (hobby dyno)
- Mongo Atlas: $0 (free tier) to $57+/month

### AWS
- EC2 t3.micro: Free (first year)
- RDS db.t3.micro: Free (first year)

### DigitalOcean
- App Platform: $5/month
- Managed Database: $15/month

### Netlify/Vercel (Frontend)
- Free tier available
- $19+/month for production

## Monitoring Tools

- **Uptime**: Pingdom, Statuspage.io
- **Performance**: New Relic, DataDog
- **Logs**: ELK Stack, Splunk
- **Errors**: Sentry, Rollbar
- **APM**: Newrelic, Dynatrace

---

Last Updated: February 9, 2026
