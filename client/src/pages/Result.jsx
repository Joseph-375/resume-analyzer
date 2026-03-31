import React from 'react';
import ResultCard from '../components/ResultCard';

/**
 * Result page - Displays analysis results
 */
export default function Result({ analysis, onReset }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-green-500/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-indigo-500/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="pt-8 pb-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={onReset}
              className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors mb-6 group"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              Back to Analyzer
            </button>

            <h1 className="text-4xl sm:text-5xl font-bold text-slate-100 mb-2 animate-fadeIn">
              Analysis Results
            </h1>
            <p className="text-slate-400 animate-fadeIn" style={{ animationDelay: '100ms' }}>
              Here's how your resume matches the job requirements
            </p>
          </div>
        </div>

        {/* Results Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <ResultCard analysis={analysis} />
        </div>

        {/* Action Buttons */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onReset}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all uppercase tracking-wide text-sm"
            >
              Analyze Another Resume
            </button>
            <button
              onClick={() => {
                // Copy analysis to clipboard
                const text = `
Resume Analysis Results:
Score: ${analysis.score}%
Matched Skills: ${analysis.matchedSkills.join(', ')}
Missing Skills: ${analysis.missingSkills.join(', ')}

Suggestions:
${analysis.suggestions.map((s, i) => `${i + 1}. ${s}`).join('\n')}
                `.trim();
                navigator.clipboard.writeText(text);
                alert('Results copied to clipboard!');
              }}
              className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-slate-100 font-semibold rounded-lg transition-all uppercase tracking-wide text-sm border border-slate-600 hover:border-slate-500"
            >
              Copy Results
            </button>
          </div>
        </div>

        {/* Tips Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-200 mb-4 flex items-center">
              <span className="mr-2">💡</span> Next Steps
            </h3>
            <ul className="space-y-3 text-slate-300 text-sm">
              <li className="flex items-start space-x-3">
                <span className="text-indigo-400 mt-0.5">1.</span>
                <span>Review your missing skills and prioritize learning those that appear most frequently in job descriptions</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-indigo-400 mt-0.5">2.</span>
                <span>Update your resume to prominently highlight the skills you already have that match this job</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-indigo-400 mt-0.5">3.</span>
                <span>Add specific projects and measurable achievements that demonstrate your expertise</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-indigo-400 mt-0.5">4.</span>
                <span>Use the exact keywords from the job description in your resume to improve ATS compatibility</span>
              </li>
              <li className="flex items-start space-x-3">
                <span className="text-indigo-400 mt-0.5">5.</span>
                <span>Once improved, run another analysis to see your progress</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700/50 py-6 text-center text-slate-500 text-sm">
          <p>Keep improving your resume to increase your match score! 🚀</p>
        </div>
      </div>
    </div>
  );
}
