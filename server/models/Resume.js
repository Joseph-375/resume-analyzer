const mongoose = require('mongoose');

// ==================== RESUME SCHEMA ====================
const resumeSchema = new mongoose.Schema({
  // Resume text content (extracted from PDF)
  resumeText: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50000
  },

  // Job description provided by user
  jobDescription: {
    type: String,
    required: true,
    trim: true,
    maxlength: 10000
  },

  // Analysis Results
  analysisResults: {
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 100
    },

    matchedSkills: {
      type: [String],
      default: []
    },

    missingSkills: {
      type: [String],
      default: []
    },

    allRequiredSkills: {
      type: [String],
      default: []
    },

    suggestions: {
      type: [String],
      default: []
    },

    detailedAnalysis: {
      technicalMatch: Number,
      experienceMatch: Number,
      skillCoverage: Number
    }
  },

  // Metadata
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },

  updatedAt: {
    type: Date,
    default: Date.now
  },

  // Session tracking (optional - for user management)
  sessionId: {
    type: String,
    index: true
  }
});

// ==================== INDEXES ====================
resumeSchema.index({ createdAt: -1 });
resumeSchema.index({ sessionId: 1 });

// ==================== MIDDLEWARE ====================
// Update the updatedAt timestamp before saving
resumeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// ==================== METHODS ====================
// Get score percentage with emoji indicator
resumeSchema.methods.getScoreIndicator = function() {
  const score = this.analysisResults.score;
  if (score >= 80) return { emoji: '🌟', text: 'Excellent Match', color: 'text-green-500' };
  if (score >= 60) return { emoji: '👍', text: 'Good Match', color: 'text-blue-500' };
  if (score >= 40) return { emoji: '⚠️', text: 'Fair Match', color: 'text-yellow-500' };
  return { emoji: '❌', text: 'Poor Match', color: 'text-red-500' };
};

// ==================== MODEL ====================
module.exports = mongoose.model('Resume', resumeSchema);
