export interface SyllabusModule {
  item_id: string;
  module_title: string;
  topics?: string[];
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
  curriculum: string;
  units: SyllabusUnit[];
}

export interface GetSyllabusParams {
  grade: number;
  subject: string;
}
