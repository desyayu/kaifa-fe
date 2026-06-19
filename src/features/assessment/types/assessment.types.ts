export interface AssessmentResult extends Record<string, unknown> {
  level?: string;
  score?: number | string;
  summary?: string;
  strengths?: string[];
  areas?: string[];
}

export interface StartAssessmentData {
  reply: string;
  result?: AssessmentResult;
}

export interface StartAssessmentResponse {
  success: boolean;
  data?: StartAssessmentData;
  message?: string;
}

export interface StartAssessmentParams {
  moduleId: string;
}

export interface SendAssessmentChatData {
  reply: string;
  result?: AssessmentResult;
}

export interface SendAssessmentChatResponse {
  success: boolean;
  data?: SendAssessmentChatData;
  message?: string;
}
