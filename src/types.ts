export type UserRole = "candidate" | "recruiter";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ParsedResume {
  name: string;
  email: string;
  phone: string;
  skills: string[];
  education: {
    degree: string;
    school: string;
    year: string;
  }[];
  experience: {
    role: string;
    company: string;
    period: string;
    description: string;
  }[];
  projects: {
    title: string;
    description: string;
    technologies: string[];
  }[];
  certifications: string[];
}

export interface AnalysisReport {
  id: string;
  resumeId: string;
  resumeScore: number; // Overall Score (Formula: Skills 35%, Experience 25%, ATS 20%, Formatting 10%, Achievements 10%)
  atsScore: number;
  skillScore: number;
  experienceScore: number;
  formattingScore: number;
  achievementsScore: number;
  parsedData: ParsedResume;
  recommendations: string[];
  missingTechnologies: string[];
  careerSuggestions: string[];
  learningRecommendations: {
    topic: string;
    resourceType: "course" | "certification" | "project";
    description: string;
  }[];
  createdAt: string;
}

export interface ResumeRecord {
  id: string;
  userId: string;
  fileName: string;
  fileSize: string;
  createdAt: string;
  analysis?: AnalysisReport;
}

export interface JobMatchResult {
  id: string;
  resumeId: string;
  jobTitle: string;
  companyName: string;
  jobDescription: string;
  matchPercentage: number;
  matchingSkills: string[];
  missingSkills: string[];
  improvementSuggestions: string[];
  careerGuidance: string;
  createdAt: string;
}

export interface DashboardStats {
  totalResumes: number;
  averageScore: number;
  averageAtsScore: number;
  recentAnalyses: ResumeRecord[];
  skillDistribution: { name: string; count: number }[];
  improvementProgress: { date: string; score: number }[];
}
