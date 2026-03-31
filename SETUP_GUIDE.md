# AI Resume Analyzer - Complete Setup Guide

## 📦 Project Files Overview

This document lists all files you need to create for the complete project setup.

## 🗂️ Folder Structure to Create

```
resume-analyzer/
├── server/
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   └── utils/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
└── [config files]
```

## 📄 Backend Files

### Root Level (server/)
1. **server.js** - Main Express app
2. **package.json** - Dependencies and scripts
3. **.env.example** - Environment variables template

### Models (server/models/)
1. **Resume.js** - MongoDB schema

### Controllers (server/controllers/)
1. **analyzeController.js** - Business logic

### Routes (server/routes/)
1. **analyzeRoutes.js** - API endpoints

### Utils (server/utils/)
1. **pdfParser.js** - PDF text extraction
2. **skillDatabase.js** - Tech skills database
3. **skillMatcher.js** - Skill matching algorithm

## 📄 Frontend Files

### Root Level (client/)
1. **package.json** - Dependencies and scripts
2. **vite.config.js** - Vite configuration
3. **tailwind.config.js** - Tailwind configuration
4. **postcss.config.js** - PostCSS configuration
5. **index.html** - HTML entry point
6. **.env.example** - Environment variables template

### Source (client/src/)
1. **main.jsx** - React entry point
2. **App.jsx** - Main component
3. **index.css** - Global styles

### Components (client/src/components/)
1. **UploadForm.jsx** - File upload form
2. **ResultCard.jsx** - Results display
3. **SkillBadge.jsx** - Skill badges
4. **LoadingSpinner.jsx** - Loading indicator

### Pages (client/src/pages/)
1. **Home.jsx** - Home page
2. **Result.jsx** - Results page

### Services (client/src/services/)
1. **api.js** - API calls with Axios

## 📋 File Creation Checklist

Use this checklist to ensure all files are created:

### Backend Setup
- [ ] Create `server/` directory
- [ ] Create `server/models/` directory
- [ ] Create `server/controllers/` directory
- [ ] Create `server/routes/` directory
- [ ] Create `server/utils/` directory
- [ ] Create `server/server.js`
- [ ] Create `server/package.json`
- [ ] Create `server/.env.example`
- [ ] Create `server/models/Resume.js`
- [ ] Create `server/controllers/analyzeController.js`
- [ ] Create `server/routes/analyzeRoutes.js`
- [ ] Create `server/utils/pdfParser.js`
- [ ] Create `server/utils/skillDatabase.js`
- [ ] Create `server/utils/skillMatcher.js`

### Frontend Setup
- [ ] Create `client/` directory
- [ ] Create `client/src/` directory
- [ ] Create `client/src/components/` directory
- [ ] Create `client/src/pages/` directory
- [ ] Create `client/src/services/` directory
- [ ] Create `client/package.json`
- [ ] Create `client/vite.config.js`
- [ ] Create `client/tailwind.config.js`
- [ ] Create `client/postcss.config.js`
- [ ] Create `client/index.html`
- [ ] Create `client/.env.example`
- [ ] Create `client/src/main.jsx`
- [ ] Create `client/src/App.jsx`
- [ ] Create `client/src/index.css`
- [ ] Create `client/src/components/UploadForm.jsx`
- [ ] Create `client/src/components/ResultCard.jsx`
- [ ] Create `client/src/components/SkillBadge.jsx`
- [ ] Create `client/src/components/LoadingSpinner.jsx`
- [ ] Create `client/src/pages/Home.jsx`
- [ ] Create `client/src/pages/Result.jsx`
- [ ] Create `client/src/services/api.js`

### Root Level
- [ ] Create `README.md`
- [ ] Create `.gitignore`
- [ ] Create `setup.sh`

## 🔧 Quick Installation Steps

### 1. Create Project Directory
```bash
mkdir resume-analyzer
cd resume-analyzer
```

### 2. Create Backend Structure
```bash
mkdir -p server/{models,controllers,routes,utils}
```

### 3. Create Frontend Structure
```bash
mkdir -p client/src/{components,pages,services}
```

### 4. Copy Backend Files

Copy these files into the `server/` directory:
- server.js
- package.json
- .env.example
- models/Resume.js
- controllers/analyzeController.js
- routes/analyzeRoutes.js
- utils/pdfParser.js
- utils/skillDatabase.js
- utils/skillMatcher.js

### 5. Copy Frontend Files

Copy these files into the `client/` directory:
- package.json
- vite.config.js
- tailwind.config.js
- postcss.config.js
- index.html
- .env.example
- src/main.jsx
- src/App.jsx
- src/index.css
- src/components/UploadForm.jsx
- src/components/ResultCard.jsx
- src/components/SkillBadge.jsx
- src/components/LoadingSpinner.jsx
- src/pages/Home.jsx
- src/pages/Result.jsx
- src/services/api.js

### 6. Copy Root Files

Copy these files into the project root:
- README.md
- .gitignore
- setup.sh

## 🚀 Running the Application

### Option 1: Automatic Setup (Recommended)
```bash
chmod +x setup.sh
./setup.sh
```

Then in two separate terminals:
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

### Option 2: Manual Setup

**Backend:**
```bash
cd server
npm install
cp .env.example .env
npm run dev
```

**Frontend (in new terminal):**
```bash
cd client
npm install
cp .env.example .env
npm run dev
```

## 📋 Environment Variables

### Backend (.env)
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume-analyzer
FRONTEND_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## ✅ Verification Checklist

After setup, verify:

- [ ] Backend runs on http://localhost:5000
- [ ] Frontend runs on http://localhost:5173
- [ ] MongoDB is connected (check terminal output)
- [ ] No console errors in browser DevTools
- [ ] File upload form is visible
- [ ] Can upload a test PDF
- [ ] API calls work (check Network tab)

## 🆘 Common Issues

### "Cannot find module" Error
**Cause:** Missing files or incorrect paths
**Fix:** Ensure all files are created in correct directories

### MongoDB Connection Error
**Cause:** MongoDB not running
**Fix:** Start MongoDB service or use MongoDB Atlas

### Port Already in Use
**Cause:** Another process using port 5000/5173
**Fix:** Change PORT in .env or kill the process

### CORS Error
**Cause:** Frontend URL doesn't match CORS config
**Fix:** Update FRONTEND_URL in backend .env

## 📞 Support

Refer to README.md for detailed documentation and troubleshooting.

## 🎯 Next Steps

1. Complete the file creation checklist
2. Run the setup script or manual setup
3. Test with a sample resume and job description
4. Customize the skill database for your needs
5. Deploy to production (see README.md)

---

**Good luck with your setup! 🚀**
