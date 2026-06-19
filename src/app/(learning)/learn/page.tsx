import type { Metadata } from 'next';
import Link from 'next/link';
import { LearningChat } from '@/features/learning/components/learning-chat';
import { generateLearningPath } from '@/features/learning/services/learning-path.service';
import { getSyllabus } from '@/features/syllabus/services/syllabus.service';
import type { SyllabusLanguage } from '@/features/syllabus/types/syllabus.types';

export const metadata: Metadata = {
  title: 'Belajar bersama AI - Kaifa',
  description: 'Belajar sesuai topik bersama Kaifa Learning Partner.',
};

function getQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

function getLanguage(value: string | string[] | undefined): SyllabusLanguage | undefined {
  const language = getQueryValue(value);
  return language === 'english' || language === 'arabic' ? language : undefined;
}

export default async function LearnPage({
  searchParams,
}: {
  searchParams: Promise<{
    language?: string | string[];
    unit?: string | string[];
    module?: string | string[];
    level?: string | string[];
    path?: string | string[];
  }>;
}) {
  const query = await searchParams;
  const language = getLanguage(query.language);
  const unitId = getQueryValue(query.unit);
  const moduleId = getQueryValue(query.module);
  const level = getQueryValue(query.level) ?? 'A1';
  const pathId = getQueryValue(query.path);
  const catalog = language ? await getSyllabus({ language }) : null;
  const unit = catalog?.units.find((item) => item.unit_id === unitId);
  const selectedModule = unit?.items.find((item) => item.item_id === moduleId);
  const learningPath = selectedModule
    ? await generateLearningPath(selectedModule, { level }).catch(() => null)
    : null;
  const selectedPath = learningPath?.items.find((item) => item.id === pathId);
  const pathHref =
    catalog && unit && selectedModule
      ? `/learning-path?language=${catalog.language}&unit=${unit.unit_id}&module=${selectedModule.item_id}&level=${encodeURIComponent(level)}`
      : '/learning-path';

  return (
    <main className="relative h-dvh overflow-hidden bg-[#f4dfbd] px-2 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 text-[#2f2518] sm:px-6 sm:py-6 lg:py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_12%,rgba(255,255,255,0.75),transparent_26%),radial-gradient(circle_at_90%_82%,rgba(82,130,91,0.22),transparent_30%),linear-gradient(145deg,rgba(255,249,226,0.6),rgba(226,183,119,0.28))]" />
      <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full border-[28px] border-[#e6bd72]/45 sm:size-80" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full border-[34px] border-[#7aab83]/30 sm:size-96" />

      <div className="relative mx-auto flex h-full w-full max-w-6xl flex-col">
        <header className="mb-2 flex shrink-0 items-center justify-between gap-3 sm:mb-5">
          <Link
            href={pathHref}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#fff6df] px-3 py-2 text-sm font-black text-[#49321d] shadow-[0_3px_0_#d3aa70] ring-1 ring-[#e8c890] transition hover:-translate-y-0.5 sm:min-h-11 sm:rounded-2xl sm:px-4 sm:shadow-[0_5px_0_#d3aa70]"
          >
            <span aria-hidden="true">←</span>
            <span className="hidden sm:inline">Learning path</span>
          </Link>
          <span className="rounded-xl bg-[#fff6df] px-3 py-2 text-[11px] font-black text-[#49321d] ring-1 ring-[#e8c890] sm:rounded-2xl sm:px-4 sm:text-xs">
            Belajar bersama AI
          </span>
        </header>

        {!catalog || !unit || !selectedModule || !selectedPath ? (
          <section className="rounded-3xl border border-white/60 bg-[#fff9e9] px-5 py-16 text-center shadow-[0_24px_70px_rgba(91,58,24,0.24)]">
            <h1 className="text-3xl font-black">Sesi belajar tidak ditemukan</h1>
            <p className="mt-2 text-sm text-[#75644f]">Pilih sesi dari learning path-mu.</p>
            <Link
              href={pathHref}
              className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-[#7154b7] px-6 text-sm font-black text-white shadow-[0_5px_0_#52388d]"
            >
              Kembali ke learning path
            </Link>
          </section>
        ) : (
          <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] gap-5 lg:grid-cols-[0.34fr_0.66fr] lg:grid-rows-1">
            <aside className="hidden h-fit overflow-hidden rounded-[2rem] border border-white/60 bg-[#fff9e9] shadow-[0_18px_50px_rgba(91,58,24,0.18)] lg:block">
              <div className="relative overflow-hidden bg-[#2f6a43] p-7 text-[#fff6df]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(255,255,255,0.18),transparent_25%),linear-gradient(155deg,transparent_45%,rgba(0,0,0,0.18))]" />
                <div className="relative">
                  <span className="inline-flex rounded-full bg-[#fff6df]/15 px-3 py-1.5 text-xs font-bold ring-1 ring-[#fff6df]/25">
                    Fokus sesi
                  </span>
                  <h1 className="mt-4 text-3xl leading-tight font-black">{selectedPath.title}</h1>
                  <p className="mt-3 text-sm leading-6 text-[#fff6df]/75">
                    {selectedPath.description}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-[11px] font-black tracking-[0.16em] text-[#7b62bd] uppercase">
                  Target belajar
                </p>
                <p className="mt-2 text-sm leading-6 font-bold text-[#49321d]">
                  {selectedPath.objective}
                </p>
                <div className="mt-5 rounded-2xl bg-[#f4ead6] p-4">
                  <div className="text-xs font-black">
                    <span>Level {learningPath?.level ?? 'B1'}</span>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl border border-[#d7e4d7] bg-[#eef5ec] p-4">
                  <p className="text-xs font-black text-[#2f6a43]">AI menjaga fokus topik</p>
                  <p className="mt-1 text-[11px] leading-5 text-[#6f806e]">
                    Jika percakapan melebar, Kaifa akan menghubungkan jawabanmu kembali ke materi
                    ini.
                  </p>
                </div>
              </div>
            </aside>

            <LearningChat
              moduleTitle={selectedModule.module_title}
              objective={selectedPath.objective}
              topic={selectedPath.title}
            />
          </div>
        )}
      </div>
    </main>
  );
}
