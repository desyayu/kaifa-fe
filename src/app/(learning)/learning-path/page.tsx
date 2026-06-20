import type { Metadata } from 'next';
import Link from 'next/link';
import { generateLearningPath } from '@/features/learning/services/learning-path.service';
import { getSyllabus } from '@/features/syllabus/services/syllabus.service';
import type { SyllabusLanguage } from '@/features/syllabus/types/syllabus.types';

export const metadata: Metadata = {
  title: 'Learning Path - Kaifa',
  description: 'Jalur belajar personal berdasarkan hasil assessment Anda.',
};

const learningPathCopy = {
  english: {
    backToAssessment: 'Assessment result',
    badge: 'Learning Path',
    unavailableTitle: 'Learning path is not available yet',
    unavailableDescription: 'Complete the assessment for your selected module first.',
    unavailableAction: 'Choose module',
    personalizedBadge: 'Made for you by AI',
    heroTitle: 'Your learning path is ready',
    stats: {
      level: 'Level',
      score: 'Score',
      step: 'Steps',
      session: 'Sessions',
    },
    sequenceHint: 'Follow the sessions in order so your skills grow step by step.',
    targetLabel: 'Target',
    progressLabel: 'Progress',
    timeLabel: 'min',
    topicLabel: 'Topic',
    startAction: 'Start',
  },
  arabic: {
    backToAssessment: 'نتيجة التقييم',
    badge: 'مسار التعلم',
    unavailableTitle: 'مسار التعلم غير متاح بعد',
    unavailableDescription: 'أكمل تقييم الوحدة الفرعية التي اخترتها أولاً.',
    unavailableAction: 'اختر وحدة فرعية',
    personalizedBadge: 'مصمم لك بالذكاء الاصطناعي',
    heroTitle: 'مسار التعلم الخاص بك جاهز',
    stats: {
      level: 'المستوى',
      score: 'الدرجة',
      step: 'الخطوات',
      session: 'الجلسات',
    },
    sequenceHint: 'اتبع الجلسات بالترتيب حتى تتطور مهاراتك خطوة بخطوة.',
    targetLabel: 'الهدف',
    progressLabel: 'التقدم',
    timeLabel: 'دقيقة',
    topicLabel: 'الموضوع',
    startAction: 'ابدأ',
  },
} satisfies Record<
  SyllabusLanguage,
  {
    backToAssessment: string;
    badge: string;
    unavailableTitle: string;
    unavailableDescription: string;
    unavailableAction: string;
    personalizedBadge: string;
    heroTitle: string;
    stats: {
      level: string;
      score: string;
      step: string;
      session: string;
    };
    sequenceHint: string;
    targetLabel: string;
    progressLabel: string;
    timeLabel: string;
    topicLabel: string;
    startAction: string;
  }
>;

const focusStyles: Record<string, string> = {
  Percakapan: 'bg-[#e8f1e8] text-[#2f6a43]',
  Kosakata: 'bg-[#f2ecff] text-[#7154b7]',
  'Tata bahasa': 'bg-[#fff1d5] text-[#9a681d]',
  Praktik: 'bg-[#fce8e4] text-[#a64438]',
  explanation: 'bg-[#e8f1e8] text-[#2f6a43]',
  practice: 'bg-[#fce8e4] text-[#a64438]',
  vocabulary: 'bg-[#f2ecff] text-[#7154b7]',
  grammar: 'bg-[#fff1d5] text-[#9a681d]',
  speaking: 'bg-[#e8f1e8] text-[#2f6a43]',
  listening: 'bg-[#e8eefc] text-[#355aa6]',
  reading: 'bg-[#fff1d5] text-[#9a681d]',
  writing: 'bg-[#f2ecff] text-[#7154b7]',
};

const defaultFocusStyle = 'bg-[#eef1f4] text-[#4a5565]';

function getQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

function getLanguage(value: string | string[] | undefined): SyllabusLanguage | undefined {
  const language = getQueryValue(value);
  return language === 'english' || language === 'arabic' ? language : undefined;
}

export default async function LearningPathPage({
  searchParams,
}: {
  searchParams: Promise<{
    language?: string | string[];
    unit?: string | string[];
    module?: string | string[];
    level?: string | string[];
  }>;
}) {
  const query = await searchParams;
  const language = getLanguage(query.language);
  const pageLanguage = language ?? 'english';
  const copy = learningPathCopy[pageLanguage];
  const unitId = getQueryValue(query.unit);
  const moduleId = getQueryValue(query.module);
  const level = getQueryValue(query.level) ?? 'A1';
  const catalog = language ? await getSyllabus({ language }) : null;
  const unit = catalog?.units.find((item) => item.unit_id === unitId);
  const selectedModule = unit?.items.find((item) => item.item_id === moduleId);
  const learningPath = selectedModule
    ? await generateLearningPath(selectedModule, { level }).catch(() => null)
    : null;
  const gradeHref =
    catalog && unit && selectedModule
      ? `/grade?language=${catalog.language}&unit=${unit.unit_id}&module=${selectedModule.item_id}`
      : '/grade';

  return (
    <main
      dir={pageLanguage === 'arabic' ? 'rtl' : 'ltr'}
      className="relative min-h-dvh overflow-x-hidden bg-[#f4dfbd] px-3 py-4 text-[#2f2518] sm:px-6 sm:py-8"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_12%,rgba(255,255,255,0.8),transparent_26%),radial-gradient(circle_at_90%_82%,rgba(82,130,91,0.25),transparent_30%),linear-gradient(145deg,rgba(255,249,226,0.65),rgba(226,183,119,0.3))]" />
      <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full border-[28px] border-[#e6bd72]/45 sm:size-80" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full border-[34px] border-[#7aab83]/30 sm:size-96" />

      <div className="relative mx-auto w-full max-w-5xl">
        <header className="mb-5 flex items-center justify-between gap-4">
          <Link
            href={gradeHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#fff6df] px-4 py-2.5 text-sm font-black text-[#49321d] shadow-[0_5px_0_#d3aa70] ring-1 ring-[#e8c890] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
          >
            <span aria-hidden="true">{pageLanguage === 'arabic' ? '→' : '←'}</span>
            {copy.backToAssessment}
          </Link>
          <span className="rounded-2xl bg-[#fff6df] px-4 py-2.5 text-xs font-black text-[#49321d] ring-1 ring-[#e8c890]">
            {copy.badge}
          </span>
        </header>

        {!learningPath || !catalog || !unit || !selectedModule ? (
          <section className="rounded-3xl border border-white/60 bg-[#fff9e9] px-5 py-16 text-center shadow-[0_24px_70px_rgba(91,58,24,0.24)] sm:rounded-[2rem]">
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#f2b84b] text-2xl font-black text-[#49321d] shadow-[0_6px_0_#c88a27]">
              !
            </div>
            <h1 className="mt-6 text-3xl font-black">{copy.unavailableTitle}</h1>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#75644f]">
              {copy.unavailableDescription}
            </p>
            <Link
              href={language ? `/syllabi?language=${language}` : '/syllabi'}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#7154b7] px-6 py-3 text-sm font-black text-white shadow-[0_6px_0_#52388d]"
            >
              {copy.unavailableAction}
            </Link>
          </section>
        ) : (
          <section className="overflow-hidden rounded-3xl border border-white/60 bg-[#fff9e9] shadow-[0_24px_70px_rgba(91,58,24,0.24)] sm:rounded-[2rem]">
            <div className="relative overflow-hidden bg-[#7154b7] px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.2),transparent_25%),linear-gradient(155deg,transparent_45%,rgba(0,0,0,0.16))]" />
              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-bold ring-1 ring-white/25">
                    {copy.personalizedBadge}
                  </span>
                  <h1 className="mt-4 max-w-2xl text-3xl leading-tight font-black tracking-tight sm:text-5xl">
                    {copy.heroTitle}
                  </h1>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-white/80 sm:text-base">
                    {learningPath.summary}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    [copy.stats.level, learningPath.level],
                    learningPath.score !== undefined
                      ? [copy.stats.score, String(learningPath.score)]
                      : [
                          copy.stats.step,
                          String(learningPath.totalSteps ?? learningPath.items.length),
                        ],
                    [copy.stats.session, String(learningPath.items.length)],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl bg-white/12 px-4 py-3 text-center ring-1 ring-white/20"
                    >
                      <span className="block text-[10px] font-bold tracking-wider text-white/65 uppercase">
                        {label}
                      </span>
                      <span className="mt-1 block text-lg font-black">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-4 py-7 min-[380px]:px-5 sm:px-8 sm:py-10 lg:px-10">
              <div className="mb-7">
                <p className="text-xs font-black tracking-[0.16em] text-[#2f6a43] uppercase">
                  {unit.unit_title}
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  {selectedModule.module_title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#75644f]">{copy.sequenceHint}</p>
              </div>

              <div className="relative space-y-4 before:absolute before:top-10 before:bottom-10 before:left-6 before:w-1 before:rounded-full before:bg-[#dfcda9] sm:before:left-8">
                {learningPath.items.map((item) => {
                  const learnHref = `/learn?language=${catalog.language}&unit=${unit.unit_id}&module=${selectedModule.item_id}&level=${encodeURIComponent(learningPath.level)}&path=${item.id}`;
                  const progress = Math.min(Math.max(item.progress ?? 0, 0), 100);
                  const targets = item.target?.length ? item.target : [item.objective];

                  return (
                    <article
                      key={item.id}
                      className="relative grid gap-4 rounded-3xl border border-[#ead8b7] bg-white/75 p-4 pl-[4.5rem] shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg sm:grid-cols-[1fr_auto] sm:items-center sm:p-5 sm:pl-24"
                    >
                      <span className="absolute top-5 left-3 z-10 grid size-12 place-items-center rounded-2xl bg-[#2f6a43] text-lg font-black text-[#fff6df] shadow-[0_5px_0_#245234] sm:left-4 sm:size-14">
                        {item.order}
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-3 py-1 text-[10px] font-black ${focusStyles[item.focus] ?? defaultFocusStyle}`}
                          >
                            {item.focus}
                          </span>
                          {item.requiredTime !== undefined ? (
                            <span className="rounded-full bg-[#f4ead6] px-3 py-1 text-[10px] font-black text-[#74512a]">
                              {item.requiredTime} {copy.timeLabel}
                            </span>
                          ) : null}
                        </div>
                        <h3 className="mt-2 text-lg font-black sm:text-xl">{item.title}</h3>
                        <p className="mt-1 text-xs leading-5 text-[#75644f] sm:text-sm">
                          {item.description}
                        </p>
                        {item.topicScope ? (
                          <p className="mt-3 text-[11px] leading-5 font-bold text-[#74512a]">
                            {copy.topicLabel}: {item.topicScope}
                          </p>
                        ) : null}
                        <div className="mt-3 flex flex-wrap gap-2">
                          {targets.map((target) => (
                            <span
                              key={target}
                              className="rounded-full bg-[#eef5ec] px-3 py-1 text-[11px] leading-5 font-bold text-[#2f6a43]"
                            >
                              {target}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 max-w-sm">
                          <div className="mb-1 flex items-center justify-between text-[10px] font-black tracking-[0.12em] text-[#75644f] uppercase">
                            <span>{copy.progressLabel}</span>
                            <span>{progress}%</span>
                          </div>
                          <div className="h-2 rounded-full bg-[#ead8b7]">
                            <div
                              className="h-full rounded-full bg-[#2f6a43]"
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      <Link
                        href={learnHref}
                        className="inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#7154b7] px-6 py-3 text-sm font-black text-white shadow-[0_5px_0_#52388d] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
                      >
                        {copy.startAction}
                      </Link>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
