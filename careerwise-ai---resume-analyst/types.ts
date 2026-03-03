
export enum ExperienceLevel {
  FRESHER = 'Fresher',
  INTERMEDIATE = 'Intermediate',
  EXPERIENCED = 'Experienced'
}

export interface RoadmapWeek {
  week: number;
  focus: string;
  tasks: string[];
}

export interface MiniProject {
  title: string;
  description: string;
}

export interface AnalysisResult {
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  improvementSuggestions: string[];
  roadmap: RoadmapWeek[];
  miniProjects: MiniProject[];
  atsKeywords: string[];
}
