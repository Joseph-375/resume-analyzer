# 🚀 AI Resume Analyzer

A modern, full-stack web application that analyzes resumes against job descriptions using AI-powered skill matching. Get instant feedback on your resume match score, missing skills, and personalized improvement suggestions.

## ✨ Features

- **📄 PDF Resume Upload** - Extract text from PDF resumes automatically
- **💼 Job Description Input** - Paste job postings for analysis
- **🎯 Skill Matching Algorithm** - Advanced skill extraction and matching
- **📊 Resume Score** - Percentage-based matching score with visual indicators
- **✓ Matched Skills** - See which skills align with job requirements
- **○ Missing Skills** - Identify gaps in your skillset
- **💡 Smart Suggestions** - Get actionable advice to improve your resume
- **🎨 Beautiful UI** - Modern dark theme with smooth animations
- **💾 Analysis History** - Store and review previous analyses
- **⚡ Fast & Secure** - Instant processing with secure data handling

## 🛠️ Tech Stack

### Frontend
- **React** 18.2 - UI framework
- **Vite** 4.4 - Build tool (fast development)
- **Tailwind CSS** 3.3 - Styling framework
- **Axios** 1.5 - HTTP client
- **Space Grotesk Font** - Beautiful modern typography

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** 4.18 - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** 7.5 - MongoDB ODM
- **Multer** 1.4 - File upload handling
- **pdf-parse** 1.1 - PDF text extraction
- **CORS** 2.8 - Cross-origin resource sharing

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** >= 14.0.0
- **npm** >= 6.0.0
- **MongoDB** installed and running (local or Atlas)
- A modern web browser

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/resume-analyzer.git
cd resume-analyzer
```

### 2. Backend Setup

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create `.env` file from the example:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume-analyzer
FRONTEND_URL=http://localhost:5173
```

**MongoDB Setup Options:**

**Option A: Local MongoDB**
```bash
# Install MongoDB (macOS with Homebrew)
brew install mongodb-community

# Start MongoDB service
brew services start mongodb-community

# Verify it's running
mongosh
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Get your connection string
5. Update `MONGODB_URI` in `.env`

Start the backend server:

```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

Server will run at: `http://localhost:5000`

### 3. Frontend Setup

In a new terminal, navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Create `.env` file from the example:

```bash
cp .env.example .env
```

The default configuration should work fine:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the development server:

```bash
npm run dev
```

Application will run at: `http://localhost:5173`

## 📖 Usage

### Step 1: Upload Resume
1. Click on the file input area
2. Select a PDF resume file (max 5MB)
3. The text will be automatically extracted

### Step 2: Add Job Description
Paste or type the job description in the text area

### Step 3: Analyze
Click the "Analyze Resume" button to start the analysis

### Step 4: Review Results
View your match score, matched skills, missing skills, and suggestions

### Step 5: Improve
Use the suggestions to update your resume and re-analyze

## 🏗️ Project Structure

```
resume-analyzer/
├── client/                      # React Frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadForm.jsx       # File upload & input form
│   │   │   ├── ResultCard.jsx       # Results display
│   │   │   ├── SkillBadge.jsx       # Skill badges
│   │   │   └── LoadingSpinner.jsx   # Loading animation
│   │   ├── pages/
│   │   │   ├── Home.jsx            # Home page
│   │   │   └── Result.jsx          # Results page
│   │   ├── services/
│   │   │   └── api.js              # API integration
│   │   ├── App.jsx                 # Main component
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                      # Node.js Backend
│   ├── models/
│   │   └── Resume.js               # MongoDB schema
│   ├── controllers/
│   │   └── analyzeController.js    # Business logic
│   ├── routes/
│   │   └── analyzeRoutes.js        # API routes
│   ├── utils/
│   │   ├── pdfParser.js            # PDF extraction
│   │   ├── skillMatcher.js         # Skill matching algorithm
│   │   └── skillDatabase.js        # Tech skills database
│   ├── server.js                   # Express app
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 📡 API Endpoints

### POST /api/upload-resume
Upload and extract text from a PDF resume.

**Request:**
```
Content-Type: multipart/form-data
Body: FormData with 'resume' field

File: resume.pdf (max 5MB)
```

**Response:**
```json
{
  "success": true,
  "message": "Resume uploaded and parsed successfully",
  "resumeText": "...",
  "textLength": 1234
}
```

### POST /api/analyze
Analyze resume against job description.

**Request:**
```json
{
  "resumeText": "...",
  "jobDescription": "...",
  "sessionId": "optional-session-id"
}
```

**Response:**
```json
{
  "success": true,
  "analysisId": "60d5ec49f1b2c72e8c8e4a1a",
  "score": 75,
  "matchedSkills": ["React", "JavaScript", "Node.js"],
  "missingSkills": ["Python", "Django"],
  "allRequiredSkills": ["React", "JavaScript", "Node.js", "Python", "Django"],
  "suggestions": [
    "💡 Add Python and Django to improve your match",
    "🎯 Emphasize your React projects",
    ...
  ],
  "scoreIndicator": {
    "emoji": "👍",
    "text": "Good Match",
    "color": "text-blue-500"
  }
}
```

### GET /api/analysis-history
Get previous analyses.

**Query Parameters:**
- `sessionId` (optional) - Filter by session ID

**Response:**
```json
{
  "success": true,
  "count": 5,
  "analyses": [
    {
      "id": "60d5ec49f1b2c72e8c8e4a1a",
      "score": 75,
      "createdAt": "2024-01-15T10:30:00Z",
      "matchedCount": 3,
      "missingCount": 2
    }
  ]
}
```

### GET /api/analysis/:id
Get detailed analysis by ID.

**Response:**
```json
{
  "success": true,
  "analysis": {
    "id": "60d5ec49f1b2c72e8c8e4a1a",
    "score": 75,
    "matchedSkills": ["React", "JavaScript"],
    "missingSkills": ["Python"],
    "suggestions": [...],
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

## 🎨 Skill Database

The application includes a comprehensive skill database with:

- **Frontend**: React, Vue, Angular, JavaScript, TypeScript, HTML, CSS, etc.
- **Backend**: Node.js, Python, Java, C#, PHP, Ruby, Go, Rust, etc.
- **Databases**: MongoDB, PostgreSQL, MySQL, Firebase, Redis, etc.
- **DevOps**: AWS, Azure, Docker, Kubernetes, CI/CD tools, etc.
- **Tools**: Git, GitHub, VS Code, Postman, Linux, etc.
- **Concepts**: Agile, Microservices, Design Patterns, etc.

Add more skills by editing `server/utils/skillDatabase.js`

## 🔒 Security

- ✅ CORS protection
- ✅ File size validation (max 5MB)
- ✅ File type validation (PDF only)
- ✅ Input validation and sanitization
- ✅ Secure MongoDB connection
- ✅ No sensitive data storage
- ✅ HTTPS ready (for production)

## 🚨 Error Handling

The application handles:
- Invalid PDF files
- File size exceeded
- Missing form inputs
- Network errors
- Server errors
- Database connection issues

## 📊 Database Schema

### Resume Model

```javascript
{
  resumeText: String,
  jobDescription: String,
  analysisResults: {
    score: Number (0-100),
    matchedSkills: [String],
    missingSkills: [String],
    allRequiredSkills: [String],
    suggestions: [String],
    detailedAnalysis: {
      technicalMatch: Number,
      experienceMatch: Number,
      skillCoverage: Number
    }
  },
  sessionId: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing

### Manual Testing

1. **Test with sample resume:**
   - Upload a test PDF resume
   - Use a real job description from LinkedIn/Indeed
   - Verify score calculation
   - Check skill matching accuracy

2. **Test edge cases:**
   - Empty resume
   - Empty job description
   - Very short inputs
   - Large PDF files
   - Invalid file types

### Load Testing

For production, test with tools like:
```bash
# Using Apache Bench
ab -n 100 -c 10 http://localhost:5000/api/health

# Using wrk
wrk -t12 -c400 -d30s http://localhost:5000/api/health
```

## 🚀 Deployment

### Deploy Backend (Heroku)

```bash
# Login to Heroku
heroku login

# Create app
heroku create your-resume-analyzer-api

# Add MongoDB Atlas URI
heroku config:set MONGODB_URI=your_mongodb_uri

# Deploy
git push heroku main
```

### Deploy Frontend (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy with Docker

```bash
# Build Docker image
docker build -t resume-analyzer .

# Run container
docker run -p 5000:5000 resume-analyzer
```

## 📈 Performance Optimization

- ✅ Lazy loading components
- ✅ Code splitting with Vite
- ✅ Optimized skill database queries
- ✅ Efficient PDF parsing
- ✅ MongoDB indexing
- ✅ Caching strategies

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Ensure MongoDB is running
```bash
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Check FRONTEND_URL in backend .env matches your frontend URL

### PDF Parsing Error
```
Failed to parse PDF: Invalid PDF file
```
**Solution:** Ensure the PDF is valid and not encrypted

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change PORT in .env or kill the process using that port

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB University](https://university.mongodb.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev)

## 🤝 Contributing

Contributions are welcome! Here's how:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🙋 Support

For support, email support@resumeanalyzer.com or open an issue on GitHub.

## 🎉 Acknowledgments

- Built with ❤️ using React, Node.js, and MongoDB
- UI design inspired by modern SaaS applications
- Skill database curated from industry standards

## 📞 Contact

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- Website: [yourwebsite.com](https://yourwebsite.com)

---

**Happy analyzing! 🚀** Optimize your resume and land your dream job!
