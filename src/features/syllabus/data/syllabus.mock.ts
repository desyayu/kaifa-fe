import type { SyllabusCatalog } from '../types/syllabus.types';

export const grade9EnglishSyllabus: SyllabusCatalog = {
  grade: 9,
  subject: 'English',
  framework: 'CEFR',
  target_level: 'A2-B1',
  syllabi: [
    {
      id: 'SYL-9-01',
      title: 'Personal Experiences',
      cefr_level: 'A2',
      duration_hours: 8,
      learning_outcomes: [
        'Describe past experiences using simple past tense',
        'Identify main ideas in short personal stories',
        'Write a short recount text',
      ],
      skills: ['Listening', 'Speaking', 'Reading', 'Writing'],
      modules: ['MOD-9-01', 'MOD-9-02'],
    },
    {
      id: 'SYL-9-02',
      title: 'Future Plans and Goals',
      cefr_level: 'A2-B1',
      duration_hours: 8,
      learning_outcomes: [
        'Talk about future intentions',
        'Express hopes and ambitions',
        'Write simple plans using future forms',
      ],
      skills: ['Speaking', 'Writing'],
      modules: ['MOD-9-03'],
    },
    {
      id: 'SYL-9-03',
      title: 'Giving Opinions',
      cefr_level: 'B1',
      duration_hours: 10,
      learning_outcomes: [
        'Express opinions on familiar topics',
        'Give simple reasons and explanations',
        'Participate in short discussions',
      ],
      skills: ['Speaking', 'Reading', 'Writing'],
      modules: [],
    },
  ],
  modules: [
    {
      id: 'MOD-9-01',
      syllabus_id: 'SYL-9-01',
      title: 'My Memorable Holiday',
      cefr_level: 'A2',
      objectives: ['Use regular and irregular verbs in past tense', 'Retell holiday experiences'],
      vocabulary_focus: ['travel', 'vacation', 'places'],
      grammar_focus: ['Simple Past Tense'],
      assessment: {
        type: 'oral_presentation',
        criteria: ['fluency', 'accuracy', 'vocabulary'],
      },
    },
    {
      id: 'MOD-9-02',
      syllabus_id: 'SYL-9-01',
      title: 'Reading Personal Stories',
      cefr_level: 'A2',
      objectives: ['Identify sequence of events', 'Find key details in recount texts'],
      vocabulary_focus: ['events', 'feelings', 'time expressions'],
      grammar_focus: ['Past Time Expressions'],
      assessment: {
        type: 'reading_quiz',
        criteria: ['comprehension', 'main_idea', 'details'],
      },
    },
    {
      id: 'MOD-9-03',
      syllabus_id: 'SYL-9-02',
      title: 'My Future Career',
      cefr_level: 'A2-B1',
      objectives: ['Describe future career plans', 'Use future expressions correctly'],
      vocabulary_focus: ['jobs', 'education', 'skills'],
      grammar_focus: ['Will', 'Going To'],
      assessment: {
        type: 'writing_task',
        criteria: ['organization', 'grammar', 'content'],
      },
    },
  ],
};
