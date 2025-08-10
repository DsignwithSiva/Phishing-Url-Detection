import { UrlAnalysisResult, DetectedThreat, UrlValidation } from '../types';

const SUSPICIOUS_KEYWORDS = [
  'login', 'signin', 'verify', 'account', 'secure', 'update', 'confirm',
  'suspended', 'limited', 'urgent', 'immediate', 'action', 'required',
  'paypal', 'amazon', 'microsoft', 'apple', 'google', 'facebook',
  'banking', 'bank', 'credit', 'debit', 'card', 'payment'
];

const URL_SHORTENERS = [
  'bit.ly', 'tinyurl.com', 'goo.gl', 't.co', 'ow.ly', 'short.link',
  'tiny.cc', 'lnkd.in', 'buff.ly', 'soo.gd', 'youtu.be'
];

const SUSPICIOUS_TLDS = [
  '.tk', '.ml', '.ga', '.cf', '.top', '.click', '.download', '.work',
  '.men', '.date', '.racing', '.cricket', '.space', '.website'
];

export function validateUrl(input: string): UrlValidation {
  if (!input.trim()) {
    return { isValid: false, error: 'Please enter a URL' };
  }

  try {
    // Add protocol if missing
    const urlToTest = input.startsWith('http') ? input : `https://${input}`;
    new URL(urlToTest);
    return { isValid: true };
  } catch {
    return { isValid: false, error: 'Please enter a valid URL' };
  }
}

export function analyzeUrl(input: string): UrlAnalysisResult {
  const validation = validateUrl(input);
  if (!validation.isValid) {
    throw new Error(validation.error);
  }

  // Normalize URL
  const normalizedUrl = input.startsWith('http') ? input : `https://${input}`;
  const url = new URL(normalizedUrl);
  
  const detectedThreats: DetectedThreat[] = [];
  let score = 0;
  const maxScore = 100;

  // Analysis flags
  const analysis = {
    hasHttps: url.protocol === 'https:',
    hasIpAddress: isIpAddress(url.hostname),
    hasSuspiciousKeywords: hasSuspiciousKeywords(normalizedUrl),
    isUnusuallyLong: normalizedUrl.length > 100,
    hasManySubdomains: countSubdomains(url.hostname) > 3,
    hasUrlShortener: isUrlShortener(url.hostname),
    hasSuspiciousTld: hasSuspiciousTld(url.hostname),
    hasHomographAttack: hasHomographAttack(url.hostname)
  };

  // Check for HTTPS
  if (!analysis.hasHttps) {
    const threat: DetectedThreat = {
      type: 'Insecure Connection',
      severity: 'medium',
      description: 'URL uses HTTP instead of HTTPS, making it vulnerable to interception',
      points: 15
    };
    detectedThreats.push(threat);
    score += threat.points;
  }

  // Check for IP address
  if (analysis.hasIpAddress) {
    const threat: DetectedThreat = {
      type: 'IP Address Used',
      severity: 'high',
      description: 'URL uses an IP address instead of a domain name, which is suspicious',
      points: 25
    };
    detectedThreats.push(threat);
    score += threat.points;
  }

  // Check for suspicious keywords
  if (analysis.hasSuspiciousKeywords) {
    const threat: DetectedThreat = {
      type: 'Suspicious Keywords',
      severity: 'medium',
      description: 'URL contains keywords commonly used in phishing attempts',
      points: 20
    };
    detectedThreats.push(threat);
    score += threat.points;
  }

  // Check URL length
  if (analysis.isUnusuallyLong) {
    const threat: DetectedThreat = {
      type: 'Unusually Long URL',
      severity: 'low',
      description: 'URL is exceptionally long, which may indicate obfuscation',
      points: 10
    };
    detectedThreats.push(threat);
    score += threat.points;
  }

  // Check subdomain count
  if (analysis.hasManySubdomains) {
    const threat: DetectedThreat = {
      type: 'Multiple Subdomains',
      severity: 'medium',
      description: 'URL has many subdomains, possibly attempting to impersonate a legitimate site',
      points: 15
    };
    detectedThreats.push(threat);
    score += threat.points;
  }

  // Check for URL shorteners
  if (analysis.hasUrlShortener) {
    const threat: DetectedThreat = {
      type: 'URL Shortener',
      severity: 'low',
      description: 'URL uses a shortening service, hiding the actual destination',
      points: 8
    };
    detectedThreats.push(threat);
    score += threat.points;
  }

  // Check for suspicious TLD
  if (analysis.hasSuspiciousTld) {
    const threat: DetectedThreat = {
      type: 'Suspicious Domain Extension',
      severity: 'medium',
      description: 'URL uses a domain extension commonly associated with malicious sites',
      points: 18
    };
    detectedThreats.push(threat);
    score += threat.points;
  }

  // Check for homograph attacks
  if (analysis.hasHomographAttack) {
    const threat: DetectedThreat = {
      type: 'Homograph Attack',
      severity: 'high',
      description: 'URL may be using similar-looking characters to impersonate a legitimate domain',
      points: 30
    };
    detectedThreats.push(threat);
    score += threat.points;
  }

  // Determine risk level
  let riskLevel: 'safe' | 'suspicious' | 'phishing';
  if (score >= 50) {
    riskLevel = 'phishing';
  } else if (score >= 20) {
    riskLevel = 'suspicious';
  } else {
    riskLevel = 'safe';
  }

  return {
    url: normalizedUrl,
    riskLevel,
    score,
    maxScore,
    detectedThreats,
    analysis
  };
}

function isIpAddress(hostname: string): boolean {
  const ipv4Regex = /^(\d{1,3}\.){3}\d{1,3}$/;
  const ipv6Regex = /^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/;
  return ipv4Regex.test(hostname) || ipv6Regex.test(hostname);
}

function hasSuspiciousKeywords(url: string): boolean {
  const lowercaseUrl = url.toLowerCase();
  return SUSPICIOUS_KEYWORDS.some(keyword => lowercaseUrl.includes(keyword));
}

function countSubdomains(hostname: string): number {
  return hostname.split('.').length - 2;
}

function isUrlShortener(hostname: string): boolean {
  return URL_SHORTENERS.includes(hostname);
}

function hasSuspiciousTld(hostname: string): boolean {
  return SUSPICIOUS_TLDS.some(tld => hostname.endsWith(tld));
}

function hasHomographAttack(hostname: string): boolean {
  // Check for mixed scripts or suspicious character combinations
  const cyrillicRegex = /[\u0400-\u04FF]/;
  const latinRegex = /[a-zA-Z]/;
  
  return cyrillicRegex.test(hostname) && latinRegex.test(hostname);
}