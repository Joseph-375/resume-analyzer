import React from 'react';
import SkillBadge from './SkillBadge';

/**
 * Results card component
 * Displays score, matched/missing skills, and suggestions
 */
export default function ResultCard({ analysis }) {
  const {
    score,
    matchedSkills = [],
    missingSkills = [],
    suggestions = [],
    scoreIndicator
  } = analysis;

  // Determine score color and style
  const getScoreColor = (score) => {
    if (score >= 80) return 'from-green-600 to-green-500';
    if (score >= 60) return 'from-blue-600 to-blue-500';
    if (score >= 40) return 'from-yellow-600 to-yellow-500';
    return 'from-red-600 to-red-500';
  };

  // Circular progress component
  const CircularScore = ({ score }) => {
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
      <div className="relative w-40 h-40">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
          {/* Background circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="#334155"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1s ease-in-out'
            }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
          </defs>
        </svg>
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold text-indigo-400">{score}</div>
          <div className="text-xs text-slate-400">%</div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Score Section */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 border border-slate-700 hover:border-indigo-500/30 transition-all shadow-xl">
        <div className="flex flex-col items-center space-y-4">
          <CircularScore score={score} />
          <div className="text-center">
            <h2 className="text-xl font-bold text-slate-100">Resume Match Score</h2>
            <p className="text-sm text-slate-400 mt-1">Based on skills analysis</p>
          </div>
        </div>
      </div>

      {/* Matched Skills */}
      {matchedSkills.length > 0 && (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-green-500/30 transition-all shadow-xl">
          <h3 className="text-lg font-bold text-green-400 mb-4 flex items-center">
            <span className="mr-2">✓</span> Matched Skills ({matchedSkills.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {matchedSkills.map((skill, idx) => (
              <SkillBadge
                key={skill}
                skill={skill}
                type="matched"
                index={idx}
              />
            ))}
          </div>
        </div>
      )}

      {/* Missing Skills */}
      {missingSkills.length > 0 && (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-red-500/30 transition-all shadow-xl">
          <h3 className="text-lg font-bold text-red-400 mb-4 flex items-center">
            <span className="mr-2">○</span> Missing Skills ({missingSkills.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill, idx) => (
              <SkillBadge
                key={skill}
                skill={skill}
                type="missing"
                index={idx}
              />
            ))}
          </div>
        </div>
      )}

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-indigo-500/30 transition-all shadow-xl">
          <h3 className="text-lg font-bold text-indigo-400 mb-4 flex items-center">
            <span className="mr-2">💡</span> Suggestions to Improve
          </h3>
          <ul className="space-y-3">
            {suggestions.map((suggestion, idx) => (
              <li
                key={idx}
                className="flex items-start space-x-3 p-3 bg-indigo-500/10 rounded-lg border border-indigo-500/20 hover:border-indigo-500/40 transition-all animate-fadeIn"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <span className="text-indigo-400 font-bold mt-0.5 min-w-fit">•</span>
                <span className="text-slate-300 text-sm">{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 text-center hover:border-green-500/50 transition-all">
          <div className="text-2xl font-bold text-green-400">
            {matchedSkills.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Matched</div>
        </div>
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 text-center hover:border-blue-500/50 transition-all">
          <div className="text-2xl font-bold text-blue-400">
            {matchedSkills.length + missingSkills.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Total Skills</div>
        </div>
        <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 text-center hover:border-red-500/50 transition-all">
          <div className="text-2xl font-bold text-red-400">
            {missingSkills.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">Missing</div>
        </div>
      </div>
    </div>
  );
}
