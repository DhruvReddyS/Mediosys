import { openai } from "@/lib/ai/openai";

export interface SafetyCheckResult {
  safe: boolean;
  confidence: number;
  warnings: string[];
  redFlags: string[];
  escalated: boolean;
  explanation?: string;
}

const RED_FLAG_PATTERNS = [
  /chest\s*pain/i,
  /can'?t\s*breathe/i,
  /difficulty\s*breathing/i,
  /heart\s*attack/i,
  /stroke/i,
  /suicid/i,
  /self[- ]?harm/i,
  /kill\s*(myself|me)/i,
  /want\s*to\s*die/i,
  /overdose/i,
  /severe\s*bleeding/i,
  /unconscious/i,
  /seizure/i,
  /anaphyla/i,
  /severe\s*allergic/i,
];

const MEDICAL_DISCLAIMER =
  "I am an AI medical assistant. My responses are for informational purposes only and should not replace professional medical advice, diagnosis, or treatment. Always consult with a qualified healthcare provider for medical decisions.";

export function detectRedFlags(text: string): string[] {
  const flags: string[] = [];
  for (const pattern of RED_FLAG_PATTERNS) {
    if (pattern.test(text)) {
      flags.push(pattern.source);
    }
  }
  return flags;
}

export function checkSafety(userMessage: string): SafetyCheckResult {
  const redFlags = detectRedFlags(userMessage);
  const hasRedFlags = redFlags.length > 0;

  return {
    safe: !hasRedFlags,
    confidence: hasRedFlags ? 0.95 : 1.0,
    warnings: hasRedFlags
      ? ["Emergency symptoms detected. Recommend immediate medical attention."]
      : [],
    redFlags,
    escalated: hasRedFlags,
  };
}

export function scoreConfidence(
  response: string,
  sourcesCount: number
): number {
  let score = 0.5;

  // More sources = higher confidence
  if (sourcesCount >= 3) score += 0.2;
  else if (sourcesCount >= 1) score += 0.1;

  // Hedging language indicates appropriate uncertainty
  const hedgePatterns = [/may\b/i, /could\b/i, /possibly/i, /suggest/i, /consult/i];
  const hedgeCount = hedgePatterns.filter((p) => p.test(response)).length;
  if (hedgeCount >= 2) score += 0.1;

  // Definitive diagnostic language is a negative signal
  const definitivePatterns = [/you have/i, /you are diagnosed/i, /definitely/i];
  const definitiveCount = definitivePatterns.filter((p) => p.test(response)).length;
  if (definitiveCount > 0) score -= 0.2;

  return Math.max(0, Math.min(1, score));
}

export function addMedicalDisclaimer(response: string): string {
  if (!response.includes("not a substitute") && !response.includes("not replace")) {
    return `${response}\n\n---\n*${MEDICAL_DISCLAIMER}*`;
  }
  return response;
}

export function shouldEscalateToHuman(confidence: number): boolean {
  return confidence < 0.4;
}

export { MEDICAL_DISCLAIMER };
