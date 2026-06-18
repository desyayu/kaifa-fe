import type { Metadata } from 'next';
import Link from 'next/link';
import { LogoutButton } from '@/features/auth/components/logout-button';
import { getSyllabus } from '@/features/syllabus/services/syllabus.service';
import type { SyllabusLanguage } from '@/features/syllabus/types/syllabus.types';

export const metadata: Metadata = {
  title: 'Pilih Unit - Kaifa',
  description: 'Pilih unit pembelajaran sesuai grade dan bahasa Anda.',
};

function getQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

function getLanguage(value: string | string[] | undefined): SyllabusLanguage | undefined {
  const language = getQueryValue(value);
  return language === 'english' || language === 'arabic' ? language : undefined;
}

const syllabiCopy: Record<
  SyllabusLanguage,
  {
    backToLanguage: string;
    logout: string;
    loggingOut: string;
    step: string;
    title: string;
    description: string;
    stats: {
      grade: string;
      unit: string;
    };
    unavailableTitle: string;
    unavailableDescription: (languageName: string) => string;
    unavailableAction: string;
    availableUnits: string;
    chooseUnitHint: string;
    unitLabel: (index: number) => string;
    moduleCount: (count: number) => string;
    chooseUnitAction: string;
    fallbackLanguage: string;
  }
> = {
  english: {
    backToLanguage: 'Select language',
    logout: 'Log out',
    loggingOut: 'Logging out...',
    step: 'Step 1 of 2',
    title: 'Select your learning unit',
    description: 'Pick the theme you want to study, then choose a module inside it.',
    stats: {
      grade: 'Grade',
      unit: 'Unit',
    },
    unavailableTitle: 'Syllabus is not available yet',
    unavailableDescription: (languageName) =>
      `Syllabus data for ${languageName} is not available yet. Please choose another language.`,
    unavailableAction: 'Back to language selection',
    availableUnits: 'Available units',
    chooseUnitHint: 'Select one unit to see its modules.',
    unitLabel: (index) => `Unit ${index}`,
    moduleCount: (count) => `${count} ${count === 1 ? 'module' : 'modules'}`,
    chooseUnitAction: 'Select unit',
    fallbackLanguage: 'this language',
  },
  arabic: {
    backToLanguage: 'اختر اللغة',
    logout: 'خروج',
    loggingOut: 'جار الخروج...',
    step: 'الخطوة 1 من 2',
    title: 'اختر وحدة التعلم',
    description: 'اختر الموضوع الذي تريد دراسته، ثم اختر الوحدة الفرعية بداخله.',
    stats: {
      grade: 'الصف الدراسي',
      unit: 'الوحدة',
    },
    unavailableTitle: 'المنهج غير متاح بعد',
    unavailableDescription: (languageName) =>
      `بيانات المنهج للغة ${languageName} غير متاحة بعد. يرجى اختيار لغة أخرى.`,
    unavailableAction: 'العودة لاختيار اللغة',
    availableUnits: 'الوحدات المتاحة',
    chooseUnitHint: 'اختر وحدة واحدة لرؤية الوحدات الفرعية.',
    unitLabel: (index) => `الوحدة ${index}`,
    moduleCount: (count) => `${count} ${count === 1 ? 'وحدة فرعية' : 'وحدات فرعية'}`,
    chooseUnitAction: 'اختر الوحدة',
    fallbackLanguage: 'هذه اللغة',
  },
};

export default async function SyllabiPage({
  searchParams,
}: {
  searchParams: Promise<{ language?: string | string[] }>;
}) {
  const query = await searchParams;
  const language = getLanguage(query.language);
  const copy = syllabiCopy[language ?? 'english'];
  const catalog = language ? await getSyllabus({ language }) : null;
  const languageName = catalog?.subject ?? language ?? copy.fallbackLanguage;

  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-[#f4dfbd] px-3 py-4 text-[#2f2518] sm:px-6 sm:py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_12%,rgba(255,255,255,0.75),transparent_26%),radial-gradient(circle_at_90%_82%,rgba(82,130,91,0.22),transparent_30%),linear-gradient(145deg,rgba(255,249,226,0.6),rgba(226,183,119,0.28))]" />
      <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full border-[28px] border-[#e6bd72]/45 sm:size-80" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full border-[34px] border-[#7aab83]/30 sm:size-96" />

      <div className="relative mx-auto w-full max-w-6xl">
        <header className="mb-5 flex items-center justify-between gap-4">
          <Link
            href="/languages"
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#fff6df] px-4 py-2.5 text-sm font-black text-[#49321d] shadow-[0_5px_0_#d3aa70] ring-1 ring-[#e8c890] transition hover:-translate-y-0.5 hover:bg-white focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
          >
            <span aria-hidden="true">←</span>
            {copy.backToLanguage}
          </Link>
          <LogoutButton label={copy.logout} loadingLabel={copy.loggingOut} />
        </header>

        <section className="overflow-hidden rounded-3xl border border-white/60 bg-[#fff9e9] shadow-[0_24px_70px_rgba(91,58,24,0.24)] sm:rounded-[2rem]">
          <div className="relative overflow-hidden bg-[#2f6a43] px-5 py-7 text-[#fff6df] sm:px-8 sm:py-9 lg:px-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.17),transparent_25%),linear-gradient(155deg,transparent_45%,rgba(0,0,0,0.18))]" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="inline-flex rounded-full bg-[#fff6df]/15 px-4 py-2 text-xs font-bold ring-1 ring-[#fff6df]/25 sm:text-sm">
                  {copy.step}
                </span>
                <h1 className="mt-4 max-w-2xl text-3xl leading-tight font-black tracking-tight sm:text-5xl">
                  {copy.title}
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#fff6df]/80 sm:text-base">
                  {copy.description}
                </p>
              </div>

              {catalog && (
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    [copy.stats.grade, String(catalog.grade)],
                    ['CEFR', catalog.cefr],
                    [copy.stats.unit, String(catalog.units.length)],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl bg-[#fff6df]/12 px-3 py-3 text-center ring-1 ring-[#fff6df]/20 sm:px-5"
                    >
                      <span className="block text-[10px] font-bold tracking-wider text-[#fff6df]/65 uppercase">
                        {label}
                      </span>
                      <span className="mt-1 block text-lg font-black">{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="px-4 py-6 min-[380px]:px-5 sm:px-8 sm:py-9 lg:px-10">
            {!catalog ? (
              <div className="mx-auto max-w-xl rounded-3xl border border-[#ead8b7] bg-white/70 px-5 py-10 text-center shadow-sm">
                <div className="mx-auto grid size-16 place-items-center rounded-2xl bg-[#f2b84b] text-2xl font-black text-[#49321d] shadow-[0_6px_0_#c88a27]">
                  !
                </div>
                <h2 className="mt-6 text-2xl font-black">{copy.unavailableTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-[#75644f]">
                  {copy.unavailableDescription(languageName)}
                </p>
                <Link
                  href="/languages"
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#7154b7] px-6 py-3 text-sm font-black text-white shadow-[0_6px_0_#52388d] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
                >
                  {copy.unavailableAction}
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-black tracking-[0.16em] text-[#7b62bd] uppercase">
                      {catalog.curriculum} · {catalog.level}
                    </p>
                    <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                      {copy.availableUnits}
                    </h2>
                  </div>
                  <p className="text-xs text-[#8b765a]">{copy.chooseUnitHint}</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {catalog.units.map((unit, index) => {
                    const modulesHref = `/modules?language=${catalog.language}&unit=${unit.unit_id}`;

                    return (
                      <article
                        key={`${unit.unit_id}-${index}`}
                        className="flex flex-col rounded-3xl border border-[#ead8b7] bg-white/70 p-4 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg sm:p-5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className={`grid size-11 place-items-center rounded-2xl text-lg font-black ${
                              index % 3 === 1
                                ? 'bg-[#f2b84b] text-[#49321d]'
                                : index % 3 === 2
                                  ? 'bg-[#7154b7] text-white'
                                  : 'bg-[#2f6a43] text-[#fff6df]'
                            }`}
                          >
                            {index + 1}
                          </span>
                          <span className="rounded-xl bg-[#f4ead6] px-2.5 py-1.5 text-xs font-black text-[#49321d]">
                            {copy.moduleCount(unit.items.length)}
                          </span>
                        </div>

                        <p className="mt-5 text-xs font-black tracking-wider text-[#8b765a] uppercase">
                          {copy.unitLabel(index + 1)}
                        </p>
                        <h3 className="mt-1 text-xl font-black">{unit.unit_title}</h3>

                        <ul className="mt-5 flex-1 space-y-2 text-xs leading-5 text-[#75644f]">
                          {unit.items.map((item, itemIndex) => (
                            <li key={`${item.item_id}-${itemIndex}`} className="flex gap-2">
                              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#7154b7]" />
                              <span>{item.module_title}</span>
                            </li>
                          ))}
                        </ul>

                        <Link
                          href={modulesHref}
                          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#7154b7] px-5 py-3 text-sm font-black text-white shadow-[0_5px_0_#52388d] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
                        >
                          {copy.chooseUnitAction}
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
