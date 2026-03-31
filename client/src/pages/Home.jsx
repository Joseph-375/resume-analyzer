import React, { useState } from 'react';
import UploadForm from '../components/UploadForm';

/**
 * Home page - Main landing page with upload form
 */
export default function Home({ onAnalyze, loading }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-indigo-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-indigo-500/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header Section */}
        <div className="pt-12 pb-8 px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-indigo-400 via-indigo-300 to-blue-400 bg-clip-text text-transparent mb-4 animate-fadeIn">
            Resume Analyzer
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-2 animate-fadeIn" style={{ animationDelay: '100ms' }}>
            Upload your resume and job description to get an instant analysis of your match score, missing skills, and personalized improvement suggestions.
          </p>
          <div className="flex justify-center gap-2 mt-6 text-sm text-slate-500">
            <span>✨ Powered by AI Skill Matching</span>
            <span>•</span>
            <span>🚀 Instant Analysis</span>
            <span>•</span>
            <span>📊 Detailed Insights</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {/* Form Card */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 shadow-2xl hover:border-indigo-500/20 transition-all animate-fadeIn" style={{ animationDelay: '200ms' }}>
            <UploadForm onAnalyze={onAnalyze} loading={loading} />
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-4 hover:border-indigo-500/40 transition-all cursor-pointer group">
              <div className="text-2xl mb-2">📄</div>
              <h3 className="font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors">Upload Resume</h3>
              <p className="text-sm text-slate-400 mt-1">Submit your PDF resume for analysis</p>
            </div>

            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-4 hover:border-indigo-500/40 transition-all cursor-pointer group">
              <div className="text-2xl mb-2">💼</div>
              <h3 className="font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors">Add Job Description</h3>
              <p className="text-sm text-slate-400 mt-1">Paste the job posting you want to match</p>
            </div>

            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-4 hover:border-indigo-500/40 transition-all cursor-pointer group">
              <div className="text-2xl mb-2">✨</div>
              <h3 className="font-semibold text-slate-200 group-hover:text-indigo-300 transition-colors">Get Results</h3>
              <p className="text-sm text-slate-400 mt-1">Receive detailed analysis and suggestions</p>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-12 space-y-4">
            <h2 className="text-xl font-bold text-slate-200 text-center mb-6">What You Get</h2>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/30 hover:border-indigo-500/20 transition-all">
                <div className="text-indigo-400 font-bold">📊</div>
                <span className="text-slate-300 text-sm"><strong>Match Score:</strong> See how well your resume aligns with the job</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/30 hover:border-indigo-500/20 transition-all">
                <div className="text-green-400 font-bold">✓</div>
                <span className="text-slate-300 text-sm"><strong>Matched Skills:</strong> Skills you have that match the job requirements</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/30 hover:border-indigo-500/20 transition-all">
                <div className="text-red-400 font-bold">○</div>
                <span className="text-slate-300 text-sm"><strong>Missing Skills:</strong> Skills you should focus on developing</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg border border-slate-600/30 hover:border-indigo-500/20 transition-all">
                <div className="text-blue-400 font-bold">💡</div>
                <span className="text-slate-300 text-sm"><strong>Suggestions:</strong> Actionable advice to improve your match score</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700/50 mt-12 py-6 text-center text-slate-500 text-sm">
          <p>AI Resume Analyzer v1.0 • Secure • Fast • Accurate</p>
        </div>
      </div>
    </div>
  );
}
