export interface LearningPathItem {
  id: string;
  order: number;
  title: string;
  instruction?: string;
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

export interface LearningAssessment {
  score?: number;
  summary?: string;
  strengths?: string[];
  areas?: string[];
}

export interface LearningListeningState {
  phase?: string;
  material_type?: string;
  paragraph?: string;
  questions_asked?: number;
  answers?: string[];
}

export interface StartLearningChatData {
  type: string;
  reply: string;
  paragraph?: string;
  question_number?: number;
  assessment?: LearningAssessment;
  listening_state?: LearningListeningState;
}

export interface StartLearningChatResponse {
  success: boolean;
  data?: StartLearningChatData;
  message?: string;
}

export type SendLearningChatResponse = StartLearningChatResponse;

export interface StartLearningChatParams {
  moduleId: string;
  level: string;
  currentStep: number;
  learningPath: LearningPath;
}
