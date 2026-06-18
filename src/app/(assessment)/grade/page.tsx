import type { Metadata } from 'next';
import Link from 'next/link';
import { getSyllabus } from '@/features/syllabus/services/syllabus.service';
import type { SyllabusLanguage } from '@/features/syllabus/types/syllabus.types';

export const metadata: Metadata = {
  title: 'Hasil Assessment - Kaifa',
  description: 'Lihat level dan hasil assessment bahasa Anda.',
};

const levelSteps = ['A1', 'A2', 'B1', 'B2', 'C1'];

function getQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

function getLanguage(value: string | string[] | undefined): SyllabusLanguage | undefined {
  const language = getQueryValue(value);
  return language === 'english' || language === 'arabic' ? language : undefined;
}

function Sparkle({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 2c.8 5.8 4.2 9.2 10 10-5.8.8-9.2 4.2-10 10-.8-5.8-4.2-9.2-10-10 5.8-.8 9.2-4.2 10-10Z"
        fill="currentColor"
      />
    </svg>
  );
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
  const unitId = getQueryValue(query.unit);
  const moduleId = getQueryValue(query.module);
  const catalog = language ? await getSyllabus({ language }) : null;
  const unit = catalog?.units.find((item) => item.unit_id === unitId);
  const selectedModule = unit?.items.find((item) => item.item_id === moduleId);
  const learningHref =
    catalog && unit && selectedModule
      ? `/learning-path?language=${catalog.language}&unit=${unit.unit_id}&module=${selectedModule.item_id}`
      : '/syllabi';

  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-[#f4dfbd] px-3 py-4 text-[#2f2518] sm:px-6 sm:py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_12%,rgba(255,255,255,0.8),transparent_26%),radial-gradient(circle_at_90%_82%,rgba(82,130,91,0.25),transparent_30%),linear-gradient(145deg,rgba(255,249,226,0.65),rgba(226,183,119,0.3))]" />
      <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full border-[28px] border-[#e6bd72]/45 sm:size-80" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full border-[34px] border-[#7aab83]/30 sm:size-96" />

      <div className="relative mx-auto w-full max-w-5xl">
        <header className="mb-5 flex items-center justify-between gap-4">
          <div className="grid size-11 place-items-center rounded-2xl bg-[#2f6a43] text-base font-black text-[#fff6df] shadow-[0_5px_0_#245234]">
            K
          </div>
          <span className="rounded-2xl bg-[#fff6df] px-4 py-2.5 text-xs font-black text-[#49321d] shadow-[0_4px_0_#d3aa70] ring-1 ring-[#e8c890]">
            Hasil Assessment
          </span>
        </header>

        <section className="overflow-hidden rounded-3xl border border-white/60 bg-[#fff9e9] shadow-[0_24px_70px_rgba(91,58,24,0.24)] sm:rounded-[2rem]">
          <div className="relative overflow-hidden bg-[#2f6a43] px-5 py-8 text-center text-[#fff6df] sm:px-8 sm:py-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,255,255,0.16),transparent_22%),radial-gradient(circle_at_82%_70%,rgba(242,184,75,0.22),transparent_25%),linear-gradient(155deg,transparent_45%,rgba(0,0,0,0.18))]" />
            <Sparkle className="absolute top-8 left-[12%] size-6 text-[#f2b84b] sm:size-8" />
            <Sparkle className="absolute right-[14%] bottom-9 size-4 text-[#fff6df]/70 sm:size-6" />
            <div className="relative">
              <span className="inline-flex rounded-full bg-[#fff6df]/15 px-4 py-2 text-xs font-bold ring-1 ring-[#fff6df]/25 sm:text-sm">
                Assessment selesai
              </span>
              <h1 className="mt-4 text-3xl leading-tight font-black tracking-tight sm:text-5xl">
                MasyaAllah, kerja bagus!
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#fff6df]/78 sm:text-base">
                Kaifa telah menganalisis jawabanmu dan menemukan level belajar yang paling sesuai.
              </p>
            </div>
          </div>

          <div className="grid gap-7 px-4 py-7 min-[380px]:px-5 sm:px-8 sm:py-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-10 lg:px-10">
            <div className="flex flex-col items-center justify-center">
              <div className="relative grid size-56 place-items-center sm:size-64">
                <div className="absolute inset-5 rotate-[10deg] rounded-[3rem] bg-[#c88a27] shadow-[0_18px_30px_rgba(91,58,24,0.24)]" />
                <div className="absolute inset-5 -rotate-[10deg] rounded-[3rem] bg-[#f2b84b]" />
                <div className="absolute inset-2 bg-[#f7cf70] shadow-xl [clip-path:polygon(50%_0%,61%_11%,76%_6%,82%_21%,98%_25%,91%_41%,100%_55%,86%_65%,87%_82%,69%_84%,58%_100%,44%_89%,28%_97%,20%_80%,3%_75%,11%_59%,0%_45%,15%_34%,13%_17%,31%_17%)]" />
                <div className="absolute inset-9 grid place-items-center rounded-full border-[7px] border-[#fff0bc] bg-[radial-gradient(circle_at_35%_25%,#876ad0,#5c3d9b_72%)] text-center text-white shadow-[inset_0_-9px_0_rgba(46,27,89,0.3),0_7px_0_#a56818]">
                  <div>
                    <span className="block text-[10px] font-black tracking-[0.2em] text-[#eee7ff] uppercase">
                      Level kamu
                    </span>
                    <span className="mt-1 block text-7xl leading-none font-black tracking-tighter sm:text-8xl">
                      B1
                    </span>
                    <span className="mt-1 block text-xs font-black text-[#f9d986]">
                      Intermediate
                    </span>
                  </div>
                </div>
                <Sparkle className="absolute top-5 right-8 size-7 text-white" />
                <Sparkle className="absolute bottom-8 left-5 size-5 text-[#fff6df]" />
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#f4ead6] px-5 py-3 ring-1 ring-[#dfcda9]">
                <span className="text-xs font-black tracking-wider text-[#8b765a] uppercase">
                  Skor
                </span>
                <span className="text-3xl font-black text-[#2f6a43]">82</span>
                <span className="text-sm font-bold text-[#8b765a]">/ 100</span>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-xs font-black tracking-[0.16em] text-[#7b62bd] uppercase">
                Ringkasan kemampuan
              </p>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                Kamu siap berkomunikasi dengan percaya diri
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#75644f]">
                Kamu mampu memahami percakapan sehari-hari, menyampaikan pengalaman, dan menjelaskan
                pendapat dengan cukup jelas. Struktur kalimatmu sudah baik; latihan berikutnya akan
                membantu memperkaya kosakata dan membuat jawabanmu semakin natural.
              </p>

              <div className="mt-6 rounded-3xl border border-[#d7e4d7] bg-[#eef5ec] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-black text-[#2f6a43]">Progress level CEFR</p>
                    <p className="mt-1 text-[11px] text-[#6f806e]">Menuju level B2</p>
                  </div>
                  <span className="rounded-xl bg-white px-3 py-2 text-sm font-black text-[#2f6a43] shadow-sm">
                    62%
                  </span>
                </div>
                <div className="mt-5 h-3 overflow-hidden rounded-full bg-[#c9dbc9]">
                  <div className="h-full w-[62%] rounded-full bg-[linear-gradient(90deg,#2f6a43,#7aab83)] shadow-[0_0_12px_rgba(47,106,67,0.35)]" />
                </div>
                <div className="mt-3 flex justify-between">
                  {levelSteps.map((level) => (
                    <span
                      key={level}
                      className={`text-[10px] font-black ${
                        level === 'B1' ? 'text-[#7154b7]' : 'text-[#8ca08b]'
                      }`}
                    >
                      {level}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  ['Percakapan', 'Sangat baik', '#e8f1e8', '#2f6a43'],
                  ['Kosakata', 'Terus tumbuh', '#f2ecff', '#7154b7'],
                  ['Tata bahasa', 'Baik', '#fff1d5', '#9a681d'],
                ].map(([label, value, background, color]) => (
                  <div
                    key={label}
                    className="rounded-2xl px-4 py-3"
                    style={{ backgroundColor: background }}
                  >
                    <p className="text-[10px] font-black tracking-wider text-[#8b765a] uppercase">
                      {label}
                    </p>
                    <p className="mt-1 text-sm font-black" style={{ color }}>
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-5 text-[#8b765a]">
                Rekomendasi awal:{' '}
                <span className="font-black text-[#49321d]">
                  {selectedModule?.module_title ?? 'Modul pembelajaran level B1'}
                </span>
              </p>

              <Link
                href={learningHref}
                className="mt-6 inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-[#7154b7] px-6 py-3.5 text-base font-black text-white shadow-[0_7px_0_#52388d] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
              >
                Mulai belajar
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
