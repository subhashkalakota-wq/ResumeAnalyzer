export type JobRole = {
  id: string;
  name: string;
  keywords: string[];
};

export type AnalysisResult = {
  score: number;
  atsScore: number;
  extractedSkills: string[];
  strongKeywords: string[];
  weakKeywords: string[];
  missingKeywords: string[];
  experienceLevel: 'Beginner' | 'Intermediate' | 'Expert';
  suggestions: string;
  hiringCompanies: {
    name: string;
    link: string;
    description: string;
  }[];
};

export type ResumeData = {
  text?: string;
  file?: {
    data: string;
    mimeType: string;
    name: string;
  };
};
