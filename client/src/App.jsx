import React, { useState, useEffect } from 'react';
import { analyzeResume } from './services/api';
import Home from './pages/Home';
import Result from './pages/Result';
import LoadingSpinner from './components/LoadingSpinner';

/**
 * Main App Component
 * Orchestrates the entire application flow
 */
function App() {
  // State management
  const [currentPage, setCurrentPage] = useState('home');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Generate unique session ID
  useEffect(() => {
    if (!sessionStorage.getItem('sessionId')) {
      const sessionId = `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem('sessionId', sessionId);
    }
  }, []);

  /**
   * Handle resume analysis
   * Called when user submits the form
   */
  const handleAnalyze = async (resumeText, jobDescription) => {
    try {
      setLoading(true);
      setError('');

      const sessionId = sessionStorage.getItem('sessionId');

      // Call API
      const result = await analyzeResume(resumeText, jobDescription, sessionId);

      // Update state and navigate
      setAnalysisResult(result);
      setCurrentPage('result');
    } catch (err) {
      console.error('Analysis error:', err);
      setError(
        err.response?.data?.error ||
        err.message ||
        'Failed to analyze resume. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset to home page
   */
  const handleReset = () => {
    setCurrentPage('home');
    setAnalysisResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Global error display */}
      {error && (
        <div className="fixed top-4 right-4 bg-red-600 text-white px-4 py-3 rounded-lg shadow-lg z-50 max-w-md animate-slideIn">
          <div className="flex items-start">
            <span className="mr-3 text-lg">✗</span>
            <div>
              <p className="font-semibold">Error</p>
              <p className="text-sm mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Loading overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40">
          <LoadingSpinner message="Analyzing your resume..." />
        </div>
      )}

      {/* Page content */}
      {currentPage === 'home' && (
        <Home onAnalyze={handleAnalyze} loading={loading} />
      )}

      {currentPage === 'result' && analysisResult && (
        <Result analysis={analysisResult} onReset={handleReset} />
      )}

      {/* Global animations and styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Space Grotesk', sans-serif;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-slideIn {
          animation: slideIn 0.4s ease-out;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #0f172a;
        }

        ::-webkit-scrollbar-thumb {
          background: #4f46e5;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #6366f1;
        }

        /* Selection color */
        ::selection {
          background-color: #6366f1;
          color: #f1f5f9;
        }

        /* Smooth transitions */
        button, a, input, textarea {
          transition: all 0.3s ease;
        }
      `}</style>
    </div>
  );
}

export default App;
