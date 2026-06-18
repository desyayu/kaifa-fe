export interface SyllabusModule {
  item_id: string;
  module_title: string;
  topics?: string[];
  status?: string;
  order?: number;
}

export interface SyllabusUnit {
  unit_id: string;
  unit_title: string;
  items: SyllabusModule[];
}

export interface SyllabusCatalog {
  id: string;
  grade: number;
  level: string;
  cefr: string;
  subject: string;
  language: SyllabusLanguage;
  curriculum: string;
  units: SyllabusUnit[];
}

export type SyllabusLanguage = 'english' | 'arabic';

export interface GetSyllabusParams {
  language: SyllabusLanguage;
}

export interface GetSyllabusModulesParams {
  syllabusId: string;
  language: SyllabusLanguage;
}

export interface SyllabiApiModule {
  id?: string;
  syllabus_id?: string;
  language?: SyllabusLanguage;
  title?: string;
  description?: string;
  topic_scope?: string;
  status?: string;
  order?: number;
}

export interface SyllabiApiData {
  id?: string;
  language?: SyllabusLanguage;
  title?: string;
  description?: string;
  class?: string;
  level?: string[] | string;
  icon: string;
  modules?: SyllabiApiModule[];
}

export interface SyllabiApiResponse {
  success: boolean;
  data?: unknown;
  message?: string;
}

export interface SyllabusModulesApiResponse {
  success: boolean;
  data?: unknown;
  message?: string;
}
