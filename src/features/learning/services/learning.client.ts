import { apiClient } from '@/lib/api/client';
import type {
  GenerateLearningPathApiData,
  LearningPath,
  StartLearningChatData,
  StartLearningChatParams,
} from '../types/learning.types';
import type { SyllabusModule } from '@/features/syllabus/types/syllabus.types';

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export const learningQueryKeys = {
  path: (moduleId: string | undefined, level: string) =>
    ['learning-path', moduleId, level] as const,
  session: (stepId: string | undefined, stepOrder: number | undefined) =>
    ['learning-session', stepId, stepOrder] as const,
};

export async function generateLearningPathClient(
  module: SyllabusModule,
  level: string,
): Promise<LearningPath> {
  const payload = await apiClient.post<ApiResponse<LearningPath>>('/api/learning/generate', {
    module,
    level,
  });

  if (!payload.success || !payload.data) {
    throw new Error(payload.message ?? 'Gagal membuat learning path');
  }

  return payload.data;
}

export async function startLearningChatClient(
  params: StartLearningChatParams,
): Promise<StartLearningChatData> {
  const payload = await apiClient.post<ApiResponse<StartLearningChatData>>(
    '/api/learning/start',
    params,
  );

  if (!payload.success || !payload.data?.reply) {
    throw new Error(payload.message ?? 'Gagal membuka sesi belajar');
  }

  return payload.data;
}

export function serializeLearningPathForApi(
  learningPath: LearningPath,
): GenerateLearningPathApiData {
  return {
    id: learningPath.id ?? (learningPath.moduleId ? `lp-${learningPath.moduleId}` : 'lp-local'),
    language: learningPath.language ?? 'english',
    module_id: learningPath.moduleId ?? '',
    level: learningPath.level,
    topic_scope: learningPath.topicScope ?? learningPath.summary,
    steps: learningPath.items.map((item) => ({
      id: item.id,
      order: item.order,
      activity: item.activity ?? item.type ?? item.focus,
      title: item.title,
      description: item.description,
      required_time: item.requiredTime ?? 10,
      topic_scope: item.topicScope ?? item.title,
      target: item.target ?? [item.objective],
      progress: item.progress ?? 0,
    })),
    total_steps: learningPath.totalSteps ?? learningPath.items.length,
  };
}
