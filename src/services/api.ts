import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'multipart/form-data' },
});

export interface EthicalScores {
  utilitarian: number;
  deontology: number;
  virtue_ethics: number;
  fairness: number;
  bias_score: number;
  ethical_confidence: number;
}

export interface SectionFeedback {
  score: number;
  explanation: string;
  tips: string[];
}

export interface AnalysisResult {
  candidate_name: string;
  email: string;
  resume_type: string;
  upload_date: string;
  status: 'selected' | 'not_selected';
  resume_score: number;
  ats_compatibility: number;
  skill_match: number;
  experience_score: number;
  communication_score: number;
  hiring_confidence: number;
  ai_summary: string;
  ethical_scores: EthicalScores;
  utilitarian_insights: string;
  deontology_insights: string;
  virtue_ethics_insights: string;
  bias_detection: {
    bias_score: number;
    fairness_score: number;
    bias_free: boolean;
    transparency: number;
    explanation: string;
  };
  ats_analysis: {
    compatibility: number;
    keyword_density: number;
    missing_keywords: string[];
    readability: number;
    formatting: number;
    missing_sections: string[];
  };
  skills_detected: string[];
  skills_missing: string[];
  skill_recommendations: string[];
  role_compatibility: string[];
  section_feedback: Record<string, SectionFeedback>;
  hiring_insights: {
    strengths: string[];
    weaknesses: string[];
    risk_factors: string[];
    observations: string[];
  };
  career_roadmap: {
    skill_improvements: string[];
    certifications: string[];
    projects: string[];
    github_suggestions: string[];
    internships: string[];
    interview_tips: string[];
  };
  comparison: {
    traditional_result: string;
    ethical_result: string;
    fairness_diff: number;
    transparency_diff: number;
  };
  suggestions: string[];
  career_recommendations: string[];
}

export async function analyzeResume(file: File): Promise<AnalysisResult> {
  const formData = new FormData();
  formData.append('resume', file);
  const response = await api.post<AnalysisResult>('/analyze_resume', formData);
  return response.data;
}
