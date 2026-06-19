import { cookies } from 'next/headers';
import type { SyllabusModule } from '@/features/syllabus/types/syllabus.types';
import type {
  GenerateLearningPathApiResponse,
  GenerateLearningPathOptions,
  LearningPath,
  LearningPathItem,
} from '../types/learning.types';

const focusCycle = ['Percakapan', 'Kosakata', 'Tata bahasa', 'Praktik'];

const defaultTopics = [
  'Warm-up Conversation',
  'Useful Vocabulary',
  'Building Clear Sentences',
  'Guided Speaking Practice',
];

function createApiUrl(endpoint: string, baseUrl: string) {
  return new URL(endpoint, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`);
}

async function getAuthHeaders() {
  try {
    const token = (await cookies()).get('auth-token')?.value;
    return token ? { Authorization: `Bearer ${token}` } : undefined;
  } catch {
    return undefined;
  }
}

function normalizeLevel(level?: string) {
  return level?.trim() || 'B1';
}

function createItem(topic: string, index: number, level: string): LearningPathItem {
  const focus = focusCycle[index % focusCycle.length] ?? 'Praktik';
  const descriptions: Record<string, string> = {
    Percakapan: 'Bangun kepercayaan diri melalui percakapan terpandu bersama AI.',
    Kosakata: 'Pelajari kosakata penting dan gunakan dalam konteks yang natural.',
    'Tata bahasa': 'Rapikan struktur kalimat agar pesanmu semakin jelas.',
    Praktik: 'Gabungkan seluruh kemampuan melalui simulasi percakapan nyata.',
  };

  return {
    id: `path-${index + 1}`,
    order: index + 1,
    title: topic,
    description:
      descriptions[focus] ?? 'Gabungkan seluruh kemampuan melalui simulasi percakapan nyata.',
    objective: `Mampu membahas ${topic.toLowerCase()} dengan kalimat level ${level} yang jelas.`,
    focus,
  };
}

function createFallbackLearningPath(module: SyllabusModule, level: string): LearningPath {
  const sourceTopics = module.topics?.filter((topic) => topic.toLowerCase() !== 'assessment');
  const topics = sourceTopics?.length ? sourceTopics.slice(0, 5) : defaultTopics;

  return {
    level,
    score: 82,
    summary: `Path ini disusun berdasarkan hasil assessment dan modul “${module.module_title}”. Fokus utamanya adalah memperkuat kosakata, struktur kalimat, dan kelancaran berbicara.`,
    items: topics.map((topic, index) => createItem(topic, index, level)),
    moduleId: module.item_id,
    totalSteps: topics.length,
  };
}

function normalizeApiLearningPath(
  payload: GenerateLearningPathApiResponse,
  module: SyllabusModule,
): LearningPath {
  if (!payload.success || !payload.data) {
    throw new Error(payload.message ?? 'Gagal membuat learning path');
  }

  const steps = payload.data.steps
    .slice()
    .sort((first, second) => first.order - second.order)
    .map((step, index): LearningPathItem => {
      const title = step.title.trim() || `Langkah ${index + 1}`;
      const instruction = step.instruction.trim();
      const order = step.order || index + 1;
      const type = step.type.trim();

      return {
        id: `path-${order}`,
        order,
        title,
        description: instruction || 'Ikuti instruksi belajar dari AI untuk langkah ini.',
        objective: instruction || `Selesaikan ${title.toLowerCase()} dengan runtut.`,
        focus: type,
        type,
      };
    });

  return {
    level: payload.data.level,
    summary:
      payload.data.topic_scope ||
      `Path ini disusun berdasarkan hasil assessment dan modul “${module.module_title}”.`,
    items: steps,
    language: payload.data.language,
    moduleId: payload.data.module_id,
    topicScope: payload.data.topic_scope,
    totalSteps: payload.data.total_steps,
  };
}

export async function generateLearningPath(
  module: SyllabusModule,
  options: GenerateLearningPathOptions = {},
): Promise<LearningPath> {
  const level = normalizeLevel(options.level);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    return createFallbackLearningPath(module, level);
  }

  const authHeaders = await getAuthHeaders();
  const response = await fetch(createApiUrl('learning/generate', apiUrl), {
    method: 'POST',
    cache: 'no-store',
    headers: {
      'Content-Type': 'application/json',
      ...(authHeaders ?? {}),
    },
    body: JSON.stringify({ module_id: module.item_id, level }),
  });

  if (!response.ok) {
    const error = (await response.json().catch(() => null)) as { message?: string } | null;
    throw new Error(error?.message ?? 'Gagal membuat learning path');
  }

  const payload = (await response.json()) as GenerateLearningPathApiResponse;
  return normalizeApiLearningPath(payload, module);
}
