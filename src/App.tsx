import React, { useState } from 'react';
import UrlInput from './components/UrlInput';
import ResultsDisplay from './components/ResultsDisplay';
import { analyzeUrl } from './utils/urlAnalyzer';
import { UrlAnalysisResult } from './types';

function App() {
  const [result, setResult] = useState<UrlAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string>('');

  const handleAnalyze = async (url: string) => {
    setIsAnalyzing(true);
    setError('');
    
    try {
      // Simulate analysis delay for better UX
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const analysisResult = analyzeUrl(url);
      setResult(analysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during analysis');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {!result ? (
          <div className="flex items-center justify-center min-h-[80vh]">
            <UrlInput 
              onAnalyze={handleAnalyze} 
              isAnalyzing={isAnalyzing}
              error={error}
            />
          </div>
        ) : (
          <div className="py-8">
            <ResultsDisplay 
              result={result} 
              onReset={handleReset}
            />
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-600 text-sm">
            Phishing URL Detector - Educational cybersecurity tool for threat awareness
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Always verify URLs through multiple sources and use professional security tools for critical decisions
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;