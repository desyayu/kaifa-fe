export interface Syllabus {
  id: string;
  title: string;
  cefr_level: string;
  duration_hours: number;
  learning_outcomes: string[];
  skills: string[];
  modules: string[];
}

export interface SyllabusModule {
  id: string;
  syllabus_id: string;
  title: string;
  cefr_level: string;
  objectives: string[];
  vocabulary_focus: string[];
  grammar_focus: string[];
  assessment: {
    type: string;
    criteria: string[];
  };
}

export interface SyllabusCatalog {
  grade: number;
  subject: string;
  framework: string;
  target_level: string;
  syllabi: Syllabus[];
  modules: SyllabusModule[];
}

export interface GetSyllabusParams {
  grade: number;
  subject: string;
}
