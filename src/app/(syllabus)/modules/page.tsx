import type { Metadata } from 'next';
import Link from 'next/link';
import { NavPendingIndicator } from '@/components/ui/nav-pending-indicator';
import { LogoutButton } from '@/features/auth/components/logout-button';
import { getSyllabus } from '@/features/syllabus/services/syllabus.service';
import type { SyllabusLanguage } from '@/features/syllabus/types/syllabus.types';

export const metadata: Metadata = {
  title: 'Pilih Modul - Kaifa',
  description: 'Pilih modul dari unit pembelajaran Anda.',
};

function getQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

function getLanguage(value: string | string[] | undefined): SyllabusLanguage | undefined {
  const language = getQueryValue(value);
  return language === 'english' || language === 'arabic' ? language : undefined;
}

const modulesCopy: Record<
  SyllabusLanguage,
  {
    backToUnits: string;
    logout: string;
    loggingOut: string;
    step: string;
    title: string;
    description: (unitTitle?: string) => string;
    stats: {
      grade: string;
      module: string;
    };
    notFoundTitle: string;
    notFoundDescription: string;
    notFoundAction: string;
    gradeLabel: string;
    moduleLabel: (index: number) => string;
    topicCount: (count: number) => string;
    topicFallback: string;
    assessmentAction: string;
  }
> = {
  english: {
    backToUnits: 'Select unit',
    logout: 'Log out',
    loggingOut: 'Logging out...',
    step: 'Step 2 of 2',
    title: 'Select your learning module',
    description: (unitTitle) =>
      unitTitle
        ? `Select material from “${unitTitle}”.`
        : 'Select a unit first to see the available modules.',
    stats: {
      grade: 'Grade',
      module: 'Module',
    },
    notFoundTitle: 'Unit not found',
    notFoundDescription: 'Go back to the unit page and select one of the available units.',
    notFoundAction: 'Back to unit selection',
    gradeLabel: 'Grade',
    moduleLabel: (index) => `Module ${index}`,
    topicCount: (count) => `${count} ${count === 1 ? 'topic' : 'topics'}`,
    topicFallback: 'Topic details will be available when the module starts.',
    assessmentAction: 'Start assessment',
  },
  arabic: {
    backToUnits: 'اختر الوحدة',
    logout: 'خروج',
    loggingOut: 'جار الخروج...',
    step: 'الخطوة 2 من 2',
    title: 'اختر وحدة التعلم الفرعية',
    description: (unitTitle) =>
      unitTitle
        ? `اختر المادة من وحدة “${unitTitle}”.`
        : 'اختر وحدة أولاً لرؤية الوحدات الفرعية المتاحة.',
    stats: {
      grade: 'الصف الدراسي',
      module: 'الوحدة الفرعية',
    },
    notFoundTitle: 'الوحدة غير موجودة',
    notFoundDescription: 'ارجع إلى صفحة الوحدات واختر إحدى الوحدات المتاحة.',
    notFoundAction: 'العودة لاختيار الوحدة',
    gradeLabel: 'الصف الدراسي',
    moduleLabel: (index) => `الوحدة الفرعية ${index}`,
    topicCount: (count) => `${count} ${count === 1 ? 'موضوع' : 'موضوعات'}`,
    topicFallback: 'ستتوفر تفاصيل الموضوع عند بدء الوحدة الفرعية.',
    assessmentAction: 'ابدأ التقييم',
  },
};

export default async function ModulesPage({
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
  const copy = modulesCopy[language ?? 'english'];
  const unitId = getQueryValue(query.unit);
  const selectedModule = getQueryValue(query.module);
  const catalog = language ? await getSyllabus({ language }) : null;
  const unit = catalog?.units.find((item) => item.unit_id === unitId);
  const syllabiHref = language ? `/syllabi?language=${language}` : '/syllabi';

  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-[#f4dfbd] px-3 py-4 text-[#2f2518] sm:px-6 sm:py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_12%,rgba(255,255,255,0.75),transparent_26%),radial-gradient(circle_at_90%_82%,rgba(82,130,91,0.22),transparent_30%),linear-gradient(145deg,rgba(255,249,226,0.6),rgba(226,183,119,0.28))]" />
      <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full border-[28px] border-[#e6bd72]/45 sm:size-80" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full border-[34px] border-[#7aab83]/30 sm:size-96" />

      <div className="relative mx-auto w-full max-w-5xl">
        <header className="mb-5 flex items-center justify-between gap-4">
          <Link
            href={syllabiHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#fff6df] px-4 py-2.5 text-sm font-black text-[#49321d] shadow-[0_5px_0_#d3aa70] ring-1 ring-[#e8c890] transition hover:-translate-y-0.5 hover:bg-white focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
          >
            <span aria-hidden="true">←</span>
            {copy.backToUnits}
          </Link>
          <LogoutButton label={copy.logout} loadingLabel={copy.loggingOut} />
        </header>

        <section className="overflow-hidden rounded-3xl border border-white/60 bg-[#fff9e9] shadow-[0_24px_70px_rgba(91,58,24,0.24)] sm:rounded-[2rem]">
          <div className="relative overflow-hidden bg-[#7154b7] px-5 py-7 text-white sm:px-8 sm:py-9 lg:px-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.2),transparent_25%),linear-gradient(155deg,transparent_45%,rgba(0,0,0,0.16))]" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-bold ring-1 ring-white/25 sm:text-sm">
                  {copy.step}
                </span>
                <h1 className="mt-4 max-w-2xl text-3xl leading-tight font-black tracking-tight sm:text-5xl">
                  {copy.title}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/80 sm:text-base">
                  {copy.description(unit?.unit_title)}
                </p>
              </div>
              {catalog && unit && (
                <div className="flex gap-2">
                  <span className="rounded-2xl bg-white/12 px-4 py-3 text-center ring-1 ring-white/20">
                    <span className="block text-[10px] font-bold tracking-wider text-white/65 uppercase">
                      {copy.stats.grade}
                    </span>
                    <span className="mt-1 block text-lg font-black">{catalog.grade}</span>
                  </span>
                  <span className="rounded-2xl bg-white/12 px-4 py-3 text-center ring-1 ring-white/20">
                    <span className="block text-[10px] font-bold tracking-wider text-white/65 uppercase">
                      {copy.stats.module}
                    </span>
                    <span className="mt-1 block text-lg font-black">{unit.items.length}</span>
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="px-4 py-6 min-[380px]:px-5 sm:px-8 sm:py-9 lg:px-10">
            {!catalog || !unit ? (
              <div className="mx-auto max-w-xl rounded-3xl border border-[#ead8b7] bg-white/70 px-5 py-10 text-center shadow-sm">
                <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#f2b84b] text-2xl font-black text-[#49321d] shadow-[0_6px_0_#c88a27]">
                  !
                </div>
                <h2 className="mt-6 text-2xl font-black">{copy.notFoundTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-[#75644f]">{copy.notFoundDescription}</p>
                <Link
                  href={syllabiHref}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#7154b7] px-6 py-3 text-sm font-black text-white shadow-[0_6px_0_#52388d] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
                >
                  {copy.notFoundAction}
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <p className="text-xs font-black tracking-[0.16em] text-[#2f6a43] uppercase">
                    {catalog.curriculum} · {copy.gradeLabel} {catalog.grade}
                  </p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                    {unit.unit_title}
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {unit.items.map((module, index) => {
                    const isSelected = module.item_id === selectedModule;
                    const moduleHref = `/assessment?language=${catalog.language}&unit=${unit.unit_id}&module=${module.item_id}`;

                    return (
                      <article
                        key={module.item_id}
                        className={`flex flex-col rounded-3xl border px-5 py-6 transition sm:p-7 ${
                          isSelected
                            ? 'border-[#2f6a43] bg-[#e8f1e8] shadow-[0_8px_0_#bed5c1]'
                            : 'border-[#ead8b7] bg-white/70 shadow-sm hover:-translate-y-0.5 hover:bg-white hover:shadow-lg'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="grid size-11 place-items-center rounded-2xl bg-[#7154b7] text-lg font-black text-white">
                            {index + 1}
                          </span>
                          <span className="rounded-xl bg-[#f4ead6] px-2.5 py-1.5 text-xs font-black text-[#49321d]">
                            {copy.topicCount(module.topics?.length ?? 0)}
                          </span>
                        </div>

                        <p className="mt-5 text-xs font-black tracking-wider text-[#8b765a] uppercase">
                          {copy.moduleLabel(index + 1)}
                        </p>
                        <h3 className="mt-1 text-xl font-black">{module.module_title}</h3>

                        {module.topics?.length ? (
                          <div className="mt-4 flex flex-1 flex-wrap content-start gap-1.5">
                            {module.topics.map((topic) => (
                              <span
                                key={topic}
                                className="rounded-full bg-[#f2ecff] px-2.5 py-1 text-[11px] font-bold text-[#65499d]"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-4 flex-1 text-xs leading-5 text-[#75644f]">
                            {copy.topicFallback}
                          </p>
                        )}

                        <Link
                          href={moduleHref}
                          aria-current={isSelected ? 'true' : undefined}
                          className={`mt-6 inline-flex min-h-12 shrink-0 items-center justify-center rounded-2xl px-5 py-3 text-sm font-black text-white shadow-[0_5px_0_rgba(73,50,29,0.22)] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none ${
                            isSelected ? 'bg-[#2f6a43]' : 'bg-[#7154b7]'
                          }`}
                        >
                          {copy.assessmentAction}
                          <NavPendingIndicator />
                        </Link>
                      </article>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
