export interface LearningPathItem {
  id: string;
  order: number;
  title: string;
  instruction?: string;
  description: string;
  objective: string;
  focus: string;
  type?: string;
  activity?: string;
  requiredTime?: number;
  topicScope?: string;
  target?: string[];
  progress?: number;
}

export interface LearningPath {
  id?: string;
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
  id: string;
  order: number;
  activity: string;
  title: string;
  description: string;
  required_time: number;
  topic_scope: string;
  target: string[];
  progress: number;
}

export interface GenerateLearningPathApiData {
  id: string;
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
  learningPathStepId?: string;
  learningPath: LearningPath;
}
