export interface LearningPathItem {
  id: string;
  title: string;
  description: string;
  objective: string;
  duration: string;
  focus: 'Percakapan' | 'Kosakata' | 'Tata bahasa' | 'Praktik';
}

export interface LearningPath {
  level: string;
  score: number;
  summary: string;
  items: LearningPathItem[];
}
