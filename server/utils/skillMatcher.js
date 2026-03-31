const { getAllSkills, normalizeSkill, findSimilarSkills } = require('./skillDatabase');

/**
 * Extract skills from text
 * Uses pattern matching and database lookup to find technical skills
 * 
 * @param {string} text - The text to extract skills from
 * @returns {Array<string>} - Array of found skills
 */
const extractSkills = (text) => {
  if (!text || typeof text !== 'string') return [];
  
  const allSkills = getAllSkills();
  const foundSkills = new Set();
  
  // Convert text to lowercase for matching
  const lowerText = text.toLowerCase();
  
  // Search for each skill in the database
  allSkills.forEach(skill => {
    const skillPatterns = generateSearchPatterns(skill);
    
    skillPatterns.forEach(pattern => {
      // Create regex pattern to match word boundaries
      const regex = new RegExp(`\\b${pattern}\\b`, 'gi');
      
      if (regex.test(lowerText)) {
        foundSkills.add(skill);
      }
    });
  });
  
  return Array.from(foundSkills);
};

/**
 * Generate search patterns for a skill
 * Creates variations to catch common abbreviations and formats
 * 
 * @param {string} skill - The skill to generate patterns for
 * @returns {Array<string>} - Array of regex patterns to search
 */
const generateSearchPatterns = (skill) => {
  const patterns = [skill];
  
  // Add dot notation variations (e.g., "Node.js" -> "nodejs")
  patterns.push(skill.replace(/\./g, ''));
  
  // Add space removed variation (e.g., "REST API" -> "RESTAPI")
  patterns.push(skill.replace(/\s+/g, ''));
  
  // Add abbreviation (first letters)
  const words = skill.split(/\s+/);
  if (words.length > 1) {
    const abbr = words.map(w => w[0]).join('');
    patterns.push(abbr);
  }
  
  return patterns;
};

/**
 * Calculate resume score based on skill matching
 * Score = (matched skills / required skills in job description) * 100
 * 
 * @param {Array<string>} resumeSkills - Skills found in resume
 * @param {Array<string>} requiredSkills - Skills required by job
 * @returns {number} - Score from 0 to 100
 */
const calculateScore = (resumeSkills, requiredSkills) => {
  if (!requiredSkills || requiredSkills.length === 0) {
    return 0;
  }
  
  // Normalize skills for comparison
  const normalizedResumeSkills = resumeSkills.map(normalizeSkill);
  const normalizedRequiredSkills = requiredSkills.map(normalizeSkill);
  
  // Count matches
  let matchedCount = 0;
  normalizedRequiredSkills.forEach(required => {
    if (normalizedResumeSkills.includes(required)) {
      matchedCount++;
    }
  });
  
  // Calculate percentage (minimum 0, maximum 100)
  const score = (matchedCount / normalizedRequiredSkills.length) * 100;
  return Math.round(score);
};

/**
 * Find matched and missing skills
 * Compares resume skills against required skills
 * 
 * @param {Array<string>} resumeSkills - Skills from resume
 * @param {Array<string>} requiredSkills - Skills from job description
 * @returns {Object} - { matched: [], missing: [] }
 */
const findMatchedAndMissingSkills = (resumeSkills, requiredSkills) => {
  const normalizedResumeSkills = resumeSkills.map(normalizeSkill);
  const matched = [];
  const missing = [];
  
  requiredSkills.forEach(skill => {
    const normalized = normalizeSkill(skill);
    if (normalizedResumeSkills.includes(normalized)) {
      matched.push(skill);
    } else {
      missing.push(skill);
    }
  });
  
  return {
    matched: [...new Set(matched)], // Remove duplicates
    missing: [...new Set(missing)]
  };
};

/**
 * Generate improvement suggestions based on analysis
 * Provides actionable feedback to improve resume
 * 
 * @param {Object} analysis - Analysis object with score, matched, missing skills
 * @returns {Array<string>} - Array of suggestions
 */
const generateSuggestions = (analysis) => {
  const suggestions = [];
  const { score, matchedSkills = [], missingSkills = [], resumeText = '' } = analysis;
  
  // Suggestion 1: Overall score feedback
  if (score < 50) {
    suggestions.push('⚠️ Your resume is missing several key skills. Consider adding a skills section or mentioning relevant experiences.');
  } else if (score < 70) {
    suggestions.push('📊 You have a solid foundation. Highlight your existing skills more prominently in your resume.');
  } else if (score < 85) {
    suggestions.push('✨ Your resume aligns well with the job requirements. Make sure to emphasize your strong matches.');
  }
  
  // Suggestion 2: Missing skills
  if (missingSkills && missingSkills.length > 0) {
    const topMissing = missingSkills.slice(0, 3);
    suggestions.push(`💡 Add these missing skills if you have them: ${topMissing.join(', ')}`);
  }
  
  // Suggestion 3: Highlight matched skills
  if (matchedSkills && matchedSkills.length > 0) {
    suggestions.push(`🎯 Emphasize these matching skills in your summary/profile: ${matchedSkills.slice(0, 3).join(', ')}`);
  }
  
  // Suggestion 4: Content recommendations
  const textLength = resumeText ? resumeText.length : 0;
  if (textLength < 500) {
    suggestions.push('📝 Your resume might be too brief. Add more details about your projects and achievements.');
  }
  
  // Suggestion 5: Keywords optimization
  if (score < 75) {
    suggestions.push('🔍 Use the exact keywords from the job description. Recruiters and ATS systems look for specific terminology.');
  }
  
  // Suggestion 6: Quantifiable results
  const hasNumbers = /\d+/.test(resumeText);
  if (!hasNumbers) {
    suggestions.push('📈 Add measurable achievements (e.g., "Improved performance by 40%", "Managed team of 8 developers").');
  }
  
  // Suggestion 7: Project highlights
  const hasProjects = /project|built|developed|created|implemented/i.test(resumeText);
  if (!hasProjects && missingSkills.length > 0) {
    suggestions.push('🛠️ Describe specific projects using the missing technologies to show your capability to learn.');
  }
  
  // Suggestion 8: Certificate or learning
  if (score < 60) {
    suggestions.push('📚 Consider listing relevant certifications or online courses in technologies mentioned in the job description.');
  }
  
  return suggestions;
};

/**
 * Perform comprehensive resume analysis
 * Main function that orchestrates the entire matching process
 * 
 * @param {string} resumeText - Text from the resume
 * @param {string} jobDescription - Job description text
 * @returns {Object} - Complete analysis results
 */
const analyzeResume = (resumeText, jobDescription) => {
  // Extract skills
  const resumeSkills = extractSkills(resumeText);
  const requiredSkills = extractSkills(jobDescription);
  
  // Find matches
  const { matched, missing } = findMatchedAndMissingSkills(resumeSkills, requiredSkills);
  
  // Calculate score
  const score = calculateScore(matched, requiredSkills);
  
  // Generate suggestions
  const suggestions = generateSuggestions({
    score,
    matchedSkills: matched,
    missingSkills: missing,
    resumeText
  });
  
  return {
    score,
    matchedSkills: matched,
    missingSkills: missing,
    allRequiredSkills: requiredSkills,
    suggestions,
    allResumeSkills: resumeSkills
  };
};

module.exports = {
  extractSkills,
  calculateScore,
  findMatchedAndMissingSkills,
  generateSuggestions,
  analyzeResume
};
