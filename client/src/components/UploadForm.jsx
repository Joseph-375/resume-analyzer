import React, { useState } from 'react';
import { uploadResume } from '../services/api';

export default function UploadForm({ onAnalyze, loading }) {
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [error, setError] = useState('');
  const [extracting, setExtracting] = useState(false);

  // Handle resume file upload
  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Validate file type
    if (file.type !== 'application/pdf') {
      setError('Please upload a PDF file');
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      setError('File size must be less than 5MB');
      return;
    }

    setResumeFile(file);
    setError('');

    try {
      setExtracting(true);
      const data = await uploadResume(file);
      setResumeText(data.resumeText);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to parse resume');
      setResumeFile(null);
    } finally {
      setExtracting(false);
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!resumeText.trim()) {
      setError('Please upload a resume first');
      return;
    }

    if (!jobDescription.trim()) {
      setError('Please enter a job description');
      return;
    }

    if (resumeText.length < 50) {
      setError('Resume text is too short');
      return;
    }

    if (jobDescription.length < 50) {
      setError('Job description is too short');
      return;
    }

    setError('');
    onAnalyze(resumeText, jobDescription);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Error Alert */}
      {error && (
        <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-300 text-sm animate-pulse">
          {error}
        </div>
      )}

      {/* Resume Upload Section */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-300 uppercase tracking-wide">
          📄 Upload Resume (PDF)
        </label>
        <div className="relative">
          <input
            type="file"
            accept=".pdf"
            onChange={handleResumeUpload}
            disabled={extracting}
            className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-slate-300 cursor-pointer hover:border-indigo-500/50 transition-colors file:mr-4 file:py-2 file:px-3 file:rounded file:border-0 file:bg-indigo-600 file:text-white file:cursor-pointer disabled:opacity-50"
          />
        </div>
        {resumeFile && (
          <p className="text-xs text-green-400">✓ Resume loaded: {resumeFile.name}</p>
        )}
        {extracting && (
          <p className="text-xs text-indigo-400 animate-pulse">Extracting text from PDF...</p>
        )}
        {resumeText && (
          <p className="text-xs text-slate-400">
            Characters extracted: {resumeText.length.toLocaleString()}
          </p>
        )}
      </div>

      {/* Job Description Section */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-300 uppercase tracking-wide">
          💼 Job Description
        </label>
        <textarea
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          rows="6"
          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none"
        />
        {jobDescription && (
          <p className="text-xs text-slate-400">
            Characters: {jobDescription.length.toLocaleString()}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading || !resumeText || !jobDescription}
        className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-wide text-sm"
      >
        {loading ? 'Analyzing...' : '✨ Analyze Resume'}
      </button>

      {/* Info Text */}
      <p className="text-xs text-slate-500 text-center">
        Your data is processed securely and stored temporarily for analysis
      </p>
    </form>
  );
}
