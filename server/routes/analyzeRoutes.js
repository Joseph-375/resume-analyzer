const express = require('express');
const multer = require('multer');
const {
  uploadResume,
  analyzeJob,
  getAnalysisHistory,
  getAnalysisDetails
} = require('../controllers/analyzeController');

const router = express.Router();

// ==================== MULTER CONFIGURATION ====================
// Memory storage for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['application/pdf'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  }
});

// ==================== ROUTES ====================

/**
 * POST /api/upload-resume
 * Upload and extract text from resume PDF
 * 
 * Body: FormData with 'resume' file field
 * Response: { success, message, resumeText, textLength }
 */
router.post('/upload-resume', upload.single('resume'), uploadResume);

/**
 * POST /api/analyze
 * Analyze resume against job description
 * 
 * Body: {
 *   resumeText: string,
 *   jobDescription: string,
 *   sessionId?: string (optional)
 * }
 * 
 * Response: {
 *   success: boolean,
 *   analysisId: string,
 *   score: number,
 *   matchedSkills: string[],
 *   missingSkills: string[],
 *   suggestions: string[]
 * }
 */
router.post('/analyze', analyzeJob);

/**
 * GET /api/analysis-history
 * Get previous analyses from database
 * 
 * Query: sessionId (optional)
 * Response: { success, count, analyses }
 */
router.get('/analysis-history', getAnalysisHistory);

/**
 * GET /api/analysis/:id
 * Get detailed analysis by ID
 * 
 * Params: id (analysis ID)
 * Response: { success, analysis }
 */
router.get('/analysis/:id', getAnalysisDetails);

// ==================== ERROR HANDLING ====================
// Handle multer errors
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'FILE_TOO_LARGE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 5MB' });
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({ error: 'Only one file allowed' });
    }
    return res.status(400).json({ error: err.message });
  }
  
  if (err.message === 'Only PDF files are allowed') {
    return res.status(400).json({ error: err.message });
  }
  
  next(err);
});

module.exports = router;
