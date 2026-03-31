const pdfParse = require('pdf-parse');

/**
 * Extract text from PDF buffer
 * Used to convert uploaded PDF resumes into text format
 * 
 * @param {Buffer} pdfBuffer - The PDF file buffer from multer
 * @returns {Promise<string>} - Extracted text from PDF
 */
const extractTextFromPDF = async (pdfBuffer) => {
  try {
    // Parse the PDF buffer
    const pdfData = await pdfParse(pdfBuffer);
    
    // Extract and clean the text
    let extractedText = pdfData.text || '';
    
    // Clean up the text
    extractedText = extractedText
      // Remove excessive whitespace
      .replace(/\s+/g, ' ')
      // Remove special characters but keep important ones
      .replace(/[^\w\s\-.,/@#$%&()[\]{}]/g, ' ')
      // Normalize newlines
      .replace(/\n\n+/g, '\n')
      .trim();
    
    return extractedText;
  } catch (error) {
    console.error('PDF parsing error:', error);
    throw new Error(`Failed to parse PDF: ${error.message}`);
  }
};

/**
 * Validate PDF file
 * Checks if buffer is a valid PDF
 * 
 * @param {Buffer} pdfBuffer - The PDF file buffer
 * @returns {boolean} - Whether the file is a valid PDF
 */
const isValidPDF = (pdfBuffer) => {
  if (!pdfBuffer || pdfBuffer.length < 5) {
    return false;
  }
  
  // PDF files start with %PDF
  const pdfSignature = pdfBuffer.toString('ascii', 0, 4);
  return pdfSignature === '%PDF';
};

/**
 * Extract metadata from PDF
 * Returns page count and other basic info
 * 
 * @param {Buffer} pdfBuffer - The PDF file buffer
 * @returns {Promise<Object>} - PDF metadata
 */
const extractPDFMetadata = async (pdfBuffer) => {
  try {
    const pdfData = await pdfParse(pdfBuffer);
    
    return {
      pageCount: pdfData.numpages || 0,
      textLength: (pdfData.text || '').length,
      hasImages: pdfData.images ? Object.keys(pdfData.images).length > 0 : false,
      info: pdfData.info || {}
    };
  } catch (error) {
    console.error('Error extracting PDF metadata:', error);
    throw error;
  }
};

module.exports = {
  extractTextFromPDF,
  isValidPDF,
  extractPDFMetadata
};
