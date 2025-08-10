import React from 'react';
import { Shield, AlertTriangle, X, CheckCircle, Info } from 'lucide-react';
import { UrlAnalysisResult } from '../types';

interface ResultsDisplayProps {
  result: UrlAnalysisResult;
  onReset: () => void;
}

export default function ResultsDisplay({ result, onReset }: ResultsDisplayProps) {
  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'safe':
        return 'text-green-600';
      case 'suspicious':
        return 'text-amber-600';
      case 'phishing':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const getRiskBgColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'safe':
        return 'bg-green-50 border-green-200';
      case 'suspicious':
        return 'bg-amber-50 border-amber-200';
      case 'phishing':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'safe':
        return <CheckCircle className="w-8 h-8 text-green-600" />;
      case 'suspicious':
        return <AlertTriangle className="w-8 h-8 text-amber-600" />;
      case 'phishing':
        return <X className="w-8 h-8 text-red-600" />;
      default:
        return <Shield className="w-8 h-8 text-gray-600" />;
    }
  };

  const getRiskTitle = (riskLevel: string) => {
    switch (riskLevel) {
      case 'safe':
        return 'URL Appears Safe';
      case 'suspicious':
        return 'Suspicious URL Detected';
      case 'phishing':
        return 'Potential Phishing Detected';
      default:
        return 'Analysis Complete';
    }
  };

  const getRiskDescription = (riskLevel: string) => {
    switch (riskLevel) {
      case 'safe':
        return 'This URL passed our security checks and appears to be legitimate.';
      case 'suspicious':
        return 'This URL has some concerning characteristics. Exercise caution before visiting.';
      case 'phishing':
        return 'This URL shows multiple signs of being a phishing attempt. Avoid visiting this site.';
      default:
        return 'Analysis completed.';
    }
  };

  const scorePercentage = Math.round((result.score / result.maxScore) * 100);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Analysis Results</h2>
        <button
          onClick={onReset}
          className="px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200"
        >
          Analyze Another URL
        </button>
      </div>

      {/* Main Result Card */}
      <div className={`p-6 rounded-xl border-2 ${getRiskBgColor(result.riskLevel)}`}>
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0">
            {getRiskIcon(result.riskLevel)}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className={`text-xl font-semibold ${getRiskColor(result.riskLevel)}`}>
              {getRiskTitle(result.riskLevel)}
            </h3>
            <p className="text-gray-700 mt-1">
              {getRiskDescription(result.riskLevel)}
            </p>
            <div className="mt-3 p-3 bg-white rounded-lg border">
              <p className="text-sm text-gray-600 mb-1">Analyzed URL:</p>
              <p className="text-sm font-mono break-all">{result.url}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Score */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-900">Risk Score</h4>
          <span className={`text-2xl font-bold ${getRiskColor(result.riskLevel)}`}>
            {result.score}/{result.maxScore}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className={`h-3 rounded-full transition-all duration-500 ${
              result.riskLevel === 'safe' ? 'bg-green-500' :
              result.riskLevel === 'suspicious' ? 'bg-amber-500' : 'bg-red-500'
            }`}
            style={{ width: `${scorePercentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>Safe (0-19)</span>
          <span>Suspicious (20-49)</span>
          <span>Phishing (50+)</span>
        </div>
      </div>

      {/* Detected Threats */}
      {result.detectedThreats.length > 0 && (
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <h4 className="text-lg font-semibold text-gray-900 mb-4">
            Detected Threats ({result.detectedThreats.length})
          </h4>
          <div className="space-y-3">
            {result.detectedThreats.map((threat, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`flex-shrink-0 w-2 h-2 rounded-full mt-2 ${
                  threat.severity === 'high' ? 'bg-red-500' :
                  threat.severity === 'medium' ? 'bg-amber-500' : 'bg-yellow-500'
                }`}></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-medium text-gray-900">{threat.type}</h5>
                    <span className="text-sm text-gray-500">+{threat.points} points</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{threat.description}</p>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full mt-2 ${
                    threat.severity === 'high' ? 'bg-red-100 text-red-800' :
                    threat.severity === 'medium' ? 'bg-amber-100 text-amber-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {threat.severity.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Analysis Details */}
      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">
          Technical Analysis
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">HTTPS Encryption</span>
              <span className={`font-medium ${result.analysis.hasHttps ? 'text-green-600' : 'text-red-600'}`}>
                {result.analysis.hasHttps ? 'Yes' : 'No'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">IP Address Used</span>
              <span className={`font-medium ${result.analysis.hasIpAddress ? 'text-red-600' : 'text-green-600'}`}>
                {result.analysis.hasIpAddress ? 'Yes' : 'No'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Suspicious Keywords</span>
              <span className={`font-medium ${result.analysis.hasSuspiciousKeywords ? 'text-red-600' : 'text-green-600'}`}>
                {result.analysis.hasSuspiciousKeywords ? 'Found' : 'None'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">URL Length</span>
              <span className={`font-medium ${result.analysis.isUnusuallyLong ? 'text-amber-600' : 'text-green-600'}`}>
                {result.analysis.isUnusuallyLong ? 'Long' : 'Normal'}
              </span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Multiple Subdomains</span>
              <span className={`font-medium ${result.analysis.hasManySubdomains ? 'text-amber-600' : 'text-green-600'}`}>
                {result.analysis.hasManySubdomains ? 'Yes' : 'No'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">URL Shortener</span>
              <span className={`font-medium ${result.analysis.hasUrlShortener ? 'text-amber-600' : 'text-green-600'}`}>
                {result.analysis.hasUrlShortener ? 'Yes' : 'No'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Suspicious TLD</span>
              <span className={`font-medium ${result.analysis.hasSuspiciousTld ? 'text-red-600' : 'text-green-600'}`}>
                {result.analysis.hasSuspiciousTld ? 'Yes' : 'No'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Homograph Attack</span>
              <span className={`font-medium ${result.analysis.hasHomographAttack ? 'text-red-600' : 'text-green-600'}`}>
                {result.analysis.hasHomographAttack ? 'Detected' : 'None'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Info Panel */}
      <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl">
        <div className="flex items-start space-x-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">How This Analysis Works</p>
            <p>
              This tool uses heuristic analysis to examine URL patterns and structure without accessing the actual website. 
              It's designed for educational purposes and basic threat awareness. For comprehensive security, always use 
              professional security tools and exercise caution when visiting unknown websites.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}