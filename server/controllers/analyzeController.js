const Resume = require('../models/Resume');
const { extractTextFromPDF, isValidPDF } = require('../utils/pdfParser');
const { analyzeResume } = require('../utils/skillMatcher');

/**
 * Handle PDF upload and text extraction
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const uploadResume = async (req, res) => {
  try {
    // Check if file exists
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Validate PDF file
    if (!isValidPDF(req.file.buffer)) {
      return res.status(400).json({ error: 'Invalid PDF file' });
    }

    // Extract text from PDF
    const resumeText = await extractTextFromPDF(req.file.buffer);

    // Check if text was extracted
    if (!resumeText || resumeText.trim().length === 0) {
      return res.status(400).json({ error: 'No text found in PDF. Please use a valid resume PDF.' });
    }

    // Return extracted text
    res.json({
      success: true,
      message: 'Resume uploaded and parsed successfully',
      resumeText: resumeText,
      textLength: resumeText.length
    });

  } catch (error) {
    console.error('Resume upload error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to process resume' 
    });
  }
};

/**
 * Analyze resume against job description
 * Main analysis endpoint that performs skill matching and scoring
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const analyzeJob = async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    // Validate input
    if (!resumeText || !jobDescription) {
      return res.status(400).json({ 
        error: 'Both resume text and job description are required' 
      });
    }

    if (resumeText.trim().length < 50) {
      return res.status(400).json({ 
        error: 'Resume text is too short. Please provide a complete resume.' 
      });
    }

    if (jobDescription.trim().length < 50) {
      return res.status(400).json({ 
        error: 'Job description is too short. Please provide a complete job description.' 
      });
    }

    // Perform analysis
    const analysisResults = analyzeResume(resumeText, jobDescription);

    // Create database record
    const resumeAnalysis = new Resume({
      resumeText,
      jobDescription,
      analysisResults: {
        score: analysisResults.score,
        matchedSkills: analysisResults.matchedSkills,
        missingSkills: analysisResults.missingSkills,
        allRequiredSkills: analysisResults.allRequiredSkills,
        suggestions: analysisResults.suggestions
      },
      sessionId: req.body.sessionId || null
    });

    // Save to database
    await resumeAnalysis.save();

    // Return results
    res.json({
      success: true,
      analysisId: resumeAnalysis._id,
      score: analysisResults.score,
      matchedSkills: analysisResults.matchedSkills,
      missingSkills: analysisResults.missingSkills,
      allRequiredSkills: analysisResults.allRequiredSkills,
      suggestions: analysisResults.suggestions,
      scoreIndicator: resumeAnalysis.getScoreIndicator()
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to analyze resume' 
    });
  }
};

/**
 * Get analysis history
 * Retrieve previous analyses from database
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getAnalysisHistory = async (req, res) => {
  try {
    const { sessionId } = req.query;
    
    let query = {};
    if (sessionId) {
      query.sessionId = sessionId;
    }

    const analyses = await Resume
      .find(query)
      .select('analysisResults createdAt')
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      success: true,
      count: analyses.length,
      analyses: analyses.map(analysis => ({
        id: analysis._id,
        score: analysis.analysisResults.score,
        createdAt: analysis.createdAt,
        matchedCount: analysis.analysisResults.matchedSkills.length,
        missingCount: analysis.analysisResults.missingSkills.length
      }))
    });

  } catch (error) {
    console.error('History retrieval error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve history' 
    });
  }
};

/**
 * Get detailed analysis by ID
 * Retrieve specific analysis results from database
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getAnalysisDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const analysis = await Resume.findById(id);

    if (!analysis) {
      return res.status(404).json({ error: 'Analysis not found' });
    }

    res.json({
      success: true,
      analysis: {
        id: analysis._id,
        score: analysis.analysisResults.score,
        matchedSkills: analysis.analysisResults.matchedSkills,
        missingSkills: analysis.analysisResults.missingSkills,
        suggestions: analysis.analysisResults.suggestions,
        createdAt: analysis.createdAt
      }
    });

  } catch (error) {
    console.error('Details retrieval error:', error);
    res.status(500).json({ 
      error: 'Failed to retrieve analysis details' 
    });
  }
};

module.exports = {
  uploadResume,
  analyzeJob,
  getAnalysisHistory,
  getAnalysisDetails
};
