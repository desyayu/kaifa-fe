import type { SyllabusModule } from '@/features/syllabus/types/syllabus.types';
import type { LearningPath, LearningPathItem } from '../types/learning.types';

const focusCycle: LearningPathItem['focus'][] = [
  'Percakapan',
  'Kosakata',
  'Tata bahasa',
  'Praktik',
];

const defaultTopics = [
  'Warm-up Conversation',
  'Useful Vocabulary',
  'Building Clear Sentences',
  'Guided Speaking Practice',
];

function createItem(topic: string, index: number): LearningPathItem {
  const focus = focusCycle[index % focusCycle.length] ?? 'Praktik';
  const descriptions: Record<LearningPathItem['focus'], string> = {
    Percakapan: 'Bangun kepercayaan diri melalui percakapan terpandu bersama AI.',
    Kosakata: 'Pelajari kosakata penting dan gunakan dalam konteks yang natural.',
    'Tata bahasa': 'Rapikan struktur kalimat agar pesanmu semakin jelas.',
    Praktik: 'Gabungkan seluruh kemampuan melalui simulasi percakapan nyata.',
  };

  return {
    id: `path-${index + 1}`,
    title: topic,
    description: descriptions[focus],
    objective: `Mampu membahas ${topic.toLowerCase()} dengan kalimat level B1 yang jelas.`,
    duration: `${12 + index * 3} menit`,
    focus,
  };
}

export async function generateLearningPath(module: SyllabusModule): Promise<LearningPath> {
  const sourceTopics = module.topics?.filter((topic) => topic.toLowerCase() !== 'assessment');
  const topics = sourceTopics?.length ? sourceTopics.slice(0, 5) : defaultTopics;

  return {
    level: 'B1',
    score: 82,
    summary: `Path ini disusun berdasarkan hasil assessment dan modul “${module.module_title}”. Fokus utamanya adalah memperkuat kosakata, struktur kalimat, dan kelancaran berbicara.`,
    items: topics.map(createItem),
  };
}
