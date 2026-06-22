import type { Metadata } from 'next';
import Link from 'next/link';
import { AssessmentChat } from '@/features/assessment/components/assessment-chat';
import { startAssessment } from '@/features/assessment/services/assessment.service';
import type { StartAssessmentData } from '@/features/assessment/types/assessment.types';
import { getSyllabus } from '@/features/syllabus/services/syllabus.service';
import type { SyllabusLanguage } from '@/features/syllabus/types/syllabus.types';

export const metadata: Metadata = {
  title: 'Assessment - Kaifa',
  description: 'Interactive AI conversation practice.',
};

const assessmentPageCopy = {
  english: {
    backToModules: 'Back to modules',
    badge: 'Assessment',
    notFoundTitle: 'Assessment module not found',
    notFoundDescription: 'Select a module first so Kaifa can prepare the right practice session.',
    notFoundAction: 'Select learning module',
    startErrorTitle: 'Assessment cannot be started',
    startErrorDescription: 'Please choose a syllabus and module that match your student class.',
    startErrorAction: 'Back to modules',
    sessionLabel: 'Practice session',
    sessionTitle: 'Practice with AI',
    sessionDescription: 'Answer with confidence. Kaifa will guide you and give feedback.',
    selectedMaterial: 'Selected material',
    fallbackActivities: ['Listen to AI', 'Answer the question', 'Get feedback'],
  },
  arabic: {
    backToModules: 'العودة إلى الوحدات',
    badge: 'التقييم',
    notFoundTitle: 'وحدة التقييم غير موجودة',
    notFoundDescription: 'اختر وحدة أولاً حتى تتمكن كايفا من إعداد جلسة التدريب المناسبة.',
    notFoundAction: 'اختر وحدة التعلم',
    startErrorTitle: 'تعذر بدء التقييم',
    startErrorDescription: 'يرجى اختيار منهج ووحدة تناسب صف الطالب.',
    startErrorAction: 'العودة إلى الوحدات',
    sessionLabel: 'جلسة تدريب',
    sessionTitle: 'تدرّب مع الذكاء الاصطناعي',
    sessionDescription: 'أجب بثقة. سترافقك كايفا وتقدم لك ملاحظات.',
    selectedMaterial: 'المادة المختارة',
    fallbackActivities: ['استمع إلى الذكاء الاصطناعي', 'أجب عن السؤال', 'احصل على ملاحظات'],
  },
} satisfies Record<
  SyllabusLanguage,
  {
    backToModules: string;
    badge: string;
    notFoundTitle: string;
    notFoundDescription: string;
    notFoundAction: string;
    startErrorTitle: string;
    startErrorDescription: string;
    startErrorAction: string;
    sessionLabel: string;
    sessionTitle: string;
    sessionDescription: string;
    selectedMaterial: string;
    fallbackActivities: string[];
  }
>;

function getQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

function getLanguage(value: string | string[] | undefined): SyllabusLanguage | undefined {
  const language = getQueryValue(value);
  return language === 'english' || language === 'arabic' ? language : undefined;
}

function formatActivityTitle(activity: string) {
  const trimmedActivity = activity.trim();
  if (!trimmedActivity) return '';

  return `${trimmedActivity.charAt(0).toUpperCase()}${trimmedActivity.slice(1)}`;
}

function createActivitySteps(activities: string[] | undefined, fallbackActivities: string[]) {
  const apiActivities =
    activities?.map((activity) => formatActivityTitle(activity)).filter(Boolean) ?? [];

  return apiActivities.length > 0 ? apiActivities : fallbackActivities;
}

function getAssessmentStartErrorMessage(error: unknown, fallbackMessage: string) {
  if (!(error instanceof Error) || !error.message.trim()) return fallbackMessage;

  if (error.message.toLowerCase().includes('student class does not match syllabus class')) {
    return fallbackMessage;
  }

  return error.message;
}

export default async function AssessmentPage({
  searchParams,
}: {
  searchParams: Promise<{
    language?: string | string[];
    unit?: string | string[];
    module?: string | string[];
  }>;
}) {
  const query = await searchParams;
  const language = getLanguage(query.language);
  const pageLanguage = language ?? 'english';
  const copy = assessmentPageCopy[pageLanguage];
  const unitId = getQueryValue(query.unit);
  const moduleId = getQueryValue(query.module);
  const catalog = language ? await getSyllabus({ language }) : null;
  const unit = catalog?.units.find((item) => item.unit_id === unitId);
  const selectedModule = unit?.items.find((item) => item.item_id === moduleId);
  const topic =
    selectedModule?.topics?.[0] ?? selectedModule?.module_title ?? 'Conversation Practice';
  const modulesHref =
    catalog && unit ? `/modules?language=${catalog.language}&unit=${unit.unit_id}` : '/modules';
  const gradeHref =
    catalog && unit && selectedModule
      ? `/grade?language=${catalog.language}&unit=${unit.unit_id}&module=${selectedModule.item_id}`
      : '/grade';
  const activitySteps = createActivitySteps(selectedModule?.activities, copy.fallbackActivities);
  let assessment: StartAssessmentData | null = null;
  let assessmentStartError = '';

  if (selectedModule) {
    try {
      assessment = await startAssessment({ moduleId: selectedModule.item_id });
    } catch (error) {
      assessmentStartError = getAssessmentStartErrorMessage(error, copy.startErrorDescription);
    }
  }

  return (
    <main className="relative h-dvh overflow-hidden bg-[#f4dfbd] px-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 text-[#2f2518] sm:px-6 sm:py-6 lg:py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_12%,rgba(255,255,255,0.75),transparent_26%),radial-gradient(circle_at_90%_82%,rgba(82,130,91,0.22),transparent_30%),linear-gradient(145deg,rgba(255,249,226,0.6),rgba(226,183,119,0.28))]" />
      <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full border-[28px] border-[#e6bd72]/45 sm:size-80" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full border-[34px] border-[#7aab83]/30 sm:size-96" />

      <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col">
        <header className="mb-2 flex shrink-0 items-center justify-between gap-3 sm:mb-5">
          <Link
            href={modulesHref}
            aria-label={copy.backToModules}
            className="inline-flex size-10 items-center justify-center gap-2 rounded-xl bg-[#fff6df] text-sm font-black text-[#49321d] shadow-[0_3px_0_#d3aa70] ring-1 ring-[#e8c890] transition hover:-translate-y-0.5 hover:bg-white focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none sm:min-h-11 sm:w-auto sm:rounded-2xl sm:px-4 sm:py-2.5 sm:shadow-[0_5px_0_#d3aa70]"
          >
            <span aria-hidden="true">←</span>
            <span className="hidden sm:inline">{copy.backToModules}</span>
          </Link>
          <span className="rounded-xl bg-[#fff6df] px-3 py-2 text-[11px] font-black text-[#49321d] ring-1 ring-[#e8c890] sm:rounded-2xl sm:px-4 sm:text-xs">
            {copy.badge}
          </span>
        </header>

        {!catalog || !unit || !selectedModule ? (
          <section className="rounded-3xl border border-white/60 bg-[#fff9e9] px-5 py-16 text-center shadow-[0_24px_70px_rgba(91,58,24,0.24)] sm:rounded-[2rem]">
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#f2b84b] text-2xl font-black text-[#49321d] shadow-[0_6px_0_#c88a27]">
              !
            </div>
            <h1 className="mt-6 text-3xl font-black">{copy.notFoundTitle}</h1>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#75644f]">
              {copy.notFoundDescription}
            </p>
            <Link
              href="/syllabi"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#7154b7] px-6 py-3 text-sm font-black text-white shadow-[0_6px_0_#52388d]"
            >
              {copy.notFoundAction}
            </Link>
          </section>
        ) : assessmentStartError ? (
          <section className="rounded-3xl border border-white/60 bg-[#fff9e9] px-5 py-16 text-center shadow-[0_24px_70px_rgba(91,58,24,0.24)] sm:rounded-[2rem]">
            <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#f2b84b] text-2xl font-black text-[#49321d] shadow-[0_6px_0_#c88a27]">
              !
            </div>
            <h1 className="mt-6 text-3xl font-black">{copy.startErrorTitle}</h1>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#75644f]">
              {assessmentStartError}
            </p>
            <Link
              href={modulesHref}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#7154b7] px-6 py-3 text-sm font-black text-white shadow-[0_6px_0_#52388d]"
            >
              {copy.startErrorAction}
            </Link>
          </section>
        ) : (
          <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] gap-5 lg:grid-cols-[0.34fr_0.66fr] lg:grid-rows-1">
            <aside className="hidden h-fit overflow-hidden rounded-3xl border border-white/60 bg-[#fff9e9] shadow-[0_18px_50px_rgba(91,58,24,0.18)] sm:rounded-[2rem] lg:sticky lg:top-0 lg:block">
              <div className="relative overflow-hidden bg-[#2f6a43] px-5 py-7 text-[#fff6df] sm:p-7">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.18),transparent_25%),linear-gradient(155deg,transparent_45%,rgba(0,0,0,0.18))]" />
                <div className="relative">
                  <span className="inline-flex rounded-full bg-[#fff6df]/15 px-3 py-1.5 text-xs font-bold ring-1 ring-[#fff6df]/25">
                    {copy.sessionLabel}
                  </span>
                  <h1 className="mt-4 text-3xl leading-tight font-black tracking-tight">
                    {copy.sessionTitle}
                  </h1>
                  <p className="mt-3 text-sm leading-6 text-[#fff6df]/75">
                    {copy.sessionDescription}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-[11px] font-black tracking-[0.16em] text-[#7b62bd] uppercase">
                  {copy.selectedMaterial}
                </p>
                <h2 className="mt-2 text-xl font-black">{selectedModule.module_title}</h2>
                <p className="mt-1 text-sm leading-6 text-[#75644f]">{unit.unit_title}</p>

                <div className="mt-5 space-y-3">
                  {activitySteps.map((title, index) => (
                    <div key={title} className="flex items-center gap-3">
                      <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#f2b84b] text-xs font-black text-[#49321d]">
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs leading-4 font-black">{title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <AssessmentChat
              activitySteps={activitySteps}
              gradeHref={gradeHref}
              initialReply={assessment?.reply}
              language={catalog.language}
              moduleId={selectedModule.item_id}
              moduleTitle={selectedModule.module_title}
              topic={topic}
              unitTitle={unit.unit_title}
            />
          </div>
        )}
      </div>
    </main>
  );
}
