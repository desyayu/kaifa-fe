export interface LearningPathItem {
  id: string;
  order: number;
  title: string;
  description: string;
  objective: string;
  focus: string;
  type?: string;
}

export interface LearningPath {
  level: string;
  score?: number;
  summary: string;
  items: LearningPathItem[];
  language?: string;
  moduleId?: string;
  topicScope?: string;
  totalSteps?: number;
}

export interface GenerateLearningPathOptions {
  level?: string;
}

export interface GenerateLearningPathApiStep {
  order: number;
  title: string;
  instruction: string;
  type: string;
}

export interface GenerateLearningPathApiData {
  language: string;
  module_id: string;
  level: string;
  topic_scope: string;
  steps: GenerateLearningPathApiStep[];
  total_steps: number;
}

export interface GenerateLearningPathApiResponse {
  success: boolean;
  data?: GenerateLearningPathApiData;
  message?: string;
}
