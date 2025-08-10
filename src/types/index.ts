export interface UrlAnalysisResult {
  url: string;
  riskLevel: 'safe' | 'suspicious' | 'phishing';
  score: number;
  maxScore: number;
  detectedThreats: DetectedThreat[];
  analysis: {
    hasHttps: boolean;
    hasIpAddress: boolean;
    hasSuspiciousKeywords: boolean;
    isUnusuallyLong: boolean;
    hasManySubdomains: boolean;
    hasUrlShortener: boolean;
    hasSuspiciousTld: boolean;
    hasHomographAttack: boolean;
  };
}

export interface DetectedThreat {
  type: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  points: number;
}

export interface UrlValidation {
  isValid: boolean;
  error?: string;
}