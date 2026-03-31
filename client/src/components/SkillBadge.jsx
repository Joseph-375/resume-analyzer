import React from 'react';

/**
 * Individual skill badge component
 * Displays a skill with styling based on type (matched or missing)
 */
export default function SkillBadge({ skill, type = 'matched', index = 0 }) {
  const isMatched = type === 'matched';

  return (
    <div
      className={`
        px-3 py-1.5 rounded-full text-sm font-medium transition-all
        animate-fadeIn
        ${
          isMatched
            ? 'bg-green-500/20 text-green-300 border border-green-500/30 hover:border-green-500/50'
            : 'bg-red-500/20 text-red-300 border border-red-500/30 hover:border-red-500/50'
        }
      `}
      style={{
        animationDelay: `${index * 50}ms`
      }}
    >
      <span className="inline-block mr-1">
        {isMatched ? '✓' : '○'}
      </span>
      {skill}
    </div>
  );
}
