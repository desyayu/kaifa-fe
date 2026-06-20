import type { Metadata } from 'next';
import Link from 'next/link';
import { AssessmentGradeResult } from '@/features/assessment/components/assessment-grade-result';
import { getSyllabus } from '@/features/syllabus/services/syllabus.service';
import type { SyllabusLanguage } from '@/features/syllabus/types/syllabus.types';

const gradePageCopy = {
  english: {
    backToModules: 'Back to modules',
    badge: 'Assessment Result',
    metadataTitle: 'Assessment Result - Kaifa',
    metadataDescription: 'View your language assessment level and result.',
  },
  arabic: {
    backToModules: 'العودة إلى الوحدات الفرعية',
    badge: 'نتيجة التقييم',
    metadataTitle: 'نتيجة التقييم - كايفا',
    metadataDescription: 'اعرض مستوى ونتيجة تقييم اللغة الخاصة بك.',
  },
} satisfies Record<
  SyllabusLanguage,
  { backToModules: string; badge: string; metadataTitle: string; metadataDescription: string }
>;

function getQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

function getLanguage(value: string | string[] | undefined): SyllabusLanguage | undefined {
  const language = getQueryValue(value);
  return language === 'english' || language === 'arabic' ? language : undefined;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ language?: string | string[] }>;
}): Promise<Metadata> {
  const query = await searchParams;
  const pageLanguage = getLanguage(query.language) ?? 'english';
  const copy = gradePageCopy[pageLanguage];

  return {
    title: copy.metadataTitle,
    description: copy.metadataDescription,
  };
}

export default async function GradePage({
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
  const copy = gradePageCopy[pageLanguage];
  const unitId = getQueryValue(query.unit);
  const moduleId = getQueryValue(query.module);
  const catalog = language ? await getSyllabus({ language }) : null;
  const unit = catalog?.units.find((item) => item.unit_id === unitId);
  const selectedModule = unit?.items.find((item) => item.item_id === moduleId);
  const learningHref =
    catalog && unit && selectedModule
      ? `/learning-path?language=${catalog.language}&unit=${unit.unit_id}&module=${selectedModule.item_id}`
      : '/syllabi';
  const modulesHref =
    catalog && unit ? `/modules?language=${catalog.language}&unit=${unit.unit_id}` : '/modules';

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
            href={modulesHref}
            aria-label={copy.backToModules}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#fff6df] px-4 py-2.5 text-sm font-black text-[#49321d] shadow-[0_5px_0_#d3aa70] ring-1 ring-[#e8c890] transition hover:-translate-y-0.5 hover:bg-white focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
          >
            <span aria-hidden="true">{pageLanguage === 'arabic' ? '→' : '←'}</span>
            <span>{copy.backToModules}</span>
          </Link>
          <span className="rounded-2xl bg-[#fff6df] px-4 py-2.5 text-xs font-black text-[#49321d] shadow-[0_4px_0_#d3aa70] ring-1 ring-[#e8c890]">
            {copy.badge}
          </span>
        </header>

        <AssessmentGradeResult
          language={pageLanguage}
          learningHref={learningHref}
          moduleId={moduleId}
          moduleTitle={selectedModule?.module_title}
        />
      </div>
    </main>
  );
}
