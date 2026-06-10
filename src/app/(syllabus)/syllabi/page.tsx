import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { LogoutButton } from '@/features/auth/components/logout-button';
import { getSyllabus } from '@/features/syllabus/services/syllabus.service';

export const metadata: Metadata = {
  title: 'Pilih Silabus - Kaifa',
  description: 'Pilih silabus pembelajaran sesuai kelas dan bahasa Anda.',
};

function getQueryValue(value: string | string[] | undefined) {
  return typeof value === 'string' ? value : undefined;
}

export default async function SyllabiPage({
  searchParams,
}: {
  searchParams: Promise<{
    grade?: string | string[];
    subject?: string | string[];
    syllabus?: string | string[];
  }>;
}) {
  const query = await searchParams;
  const cookieStore = await cookies();
  const queryGrade = getQueryValue(query.grade);
  const cookieGrade = cookieStore.get('selected-grade')?.value;
  const gradeValue = queryGrade === '9' || queryGrade === '12' ? queryGrade : cookieGrade;
  const subject = getQueryValue(query.subject);
  const selectedSyllabus = getQueryValue(query.syllabus);
  const grade = gradeValue ? Number(gradeValue) : null;
  const catalog = grade && subject ? await getSyllabus({ grade, subject }) : null;
  const languagesHref = grade ? `/languages?grade=${grade}` : '/languages';

  return (
    <main className="relative min-h-dvh overflow-x-hidden bg-[#f4dfbd] px-3 py-4 text-[#2f2518] sm:px-6 sm:py-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_14%_12%,rgba(255,255,255,0.75),transparent_26%),radial-gradient(circle_at_90%_82%,rgba(82,130,91,0.22),transparent_30%),linear-gradient(145deg,rgba(255,249,226,0.6),rgba(226,183,119,0.28))]" />
      <div className="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full border-[28px] border-[#e6bd72]/45 sm:size-80" />
      <div className="pointer-events-none absolute -bottom-28 -left-24 size-72 rounded-full border-[34px] border-[#7aab83]/30 sm:size-96" />

      <div className="relative mx-auto w-full max-w-6xl">
        <header className="mb-5 flex items-center justify-between gap-4">
          <Link
            href={languagesHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-2xl bg-[#fff6df] px-4 py-2.5 text-sm font-black text-[#49321d] shadow-[0_5px_0_#d3aa70] ring-1 ring-[#e8c890] transition hover:-translate-y-0.5 hover:bg-white focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
          >
            <span aria-hidden="true">←</span>
            Pilih bahasa
          </Link>
          <LogoutButton />
        </header>

        <section className="overflow-hidden rounded-3xl border border-white/60 bg-[#fff9e9] shadow-[0_24px_70px_rgba(91,58,24,0.24)] sm:rounded-[2rem]">
          <div className="relative overflow-hidden bg-[#2f6a43] px-5 py-7 text-[#fff6df] sm:px-8 sm:py-9 lg:px-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.17),transparent_25%),linear-gradient(155deg,transparent_45%,rgba(0,0,0,0.18))]" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="inline-flex rounded-full bg-[#fff6df]/15 px-4 py-2 text-xs font-bold ring-1 ring-[#fff6df]/25 sm:text-sm">
                  Langkah berikutnya
                </span>
                <h1 className="mt-4 max-w-2xl text-3xl leading-tight font-black tracking-tight sm:text-5xl">
                  Pilih silabus belajarmu
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[#fff6df]/80 sm:text-base">
                  Materi disusun berdasarkan kelas dan bahasa yang sudah kamu pilih.
                </p>
              </div>

              {catalog && (
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {[
                    ['Kelas', String(catalog.grade)],
                    [catalog.framework, catalog.target_level],
                    ['Silabus', String(catalog.syllabi.length)],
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
                <h2 className="mt-6 text-2xl font-black">Silabus belum tersedia</h2>
                <p className="mt-2 text-sm leading-6 text-[#75644f]">
                  Data silabus untuk {subject ?? 'bahasa ini'} Kelas {grade ?? '-'} belum tersedia.
                  Silakan pilih kombinasi bahasa dan kelas lainnya.
                </p>
                <Link
                  href={languagesHref}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl bg-[#7154b7] px-6 py-3 text-sm font-black text-white shadow-[0_6px_0_#52388d] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none"
                >
                  Kembali pilih bahasa
                </Link>
              </div>
            ) : (
              <>
                <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-black tracking-[0.16em] text-[#7b62bd] uppercase">
                      {catalog.subject} · Kelas {catalog.grade}
                    </p>
                    <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                      Silabus yang tersedia
                    </h2>
                  </div>
                  <p className="text-xs text-[#8b765a]">Pilih satu untuk melanjutkan belajar.</p>
                </div>

                <div className="grid gap-4 lg:grid-cols-3">
                  {catalog.syllabi.map((syllabus, index) => {
                    const isSelected = syllabus.id === selectedSyllabus;
                    const syllabusHref = `/syllabi?grade=${catalog.grade}&subject=${catalog.subject}&syllabus=${syllabus.id}`;

                    return (
                      <article
                        key={syllabus.id}
                        className={`flex flex-col rounded-3xl border p-4 transition sm:p-5 ${
                          isSelected
                            ? 'border-[#7154b7] bg-[#f2ecff] shadow-[0_8px_0_#d4c5ed]'
                            : 'border-[#ead8b7] bg-white/70 shadow-sm hover:-translate-y-0.5 hover:bg-white hover:shadow-lg'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className={`grid size-11 place-items-center rounded-2xl text-lg font-black ${
                              index === 1
                                ? 'bg-[#f2b84b] text-[#49321d]'
                                : 'bg-[#2f6a43] text-[#fff6df]'
                            }`}
                          >
                            {index + 1}
                          </span>
                          <span className="rounded-xl bg-[#f4ead6] px-2.5 py-1.5 text-xs font-black text-[#49321d]">
                            {syllabus.cefr_level}
                          </span>
                        </div>

                        <p className="mt-5 text-xs font-black tracking-wider text-[#8b765a] uppercase">
                          {syllabus.id}
                        </p>
                        <h3 className="mt-1 text-xl font-black">{syllabus.title}</h3>
                        <p className="mt-2 text-xs font-bold text-[#75644f]">
                          {syllabus.duration_hours} jam · {syllabus.modules.length} modul
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {syllabus.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-[#e8f1e8] px-2.5 py-1 text-[11px] font-bold text-[#2f6a43]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        <ul className="mt-5 flex-1 space-y-2 text-xs leading-5 text-[#75644f]">
                          {syllabus.learning_outcomes.map((outcome) => (
                            <li key={outcome} className="flex gap-2">
                              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#7154b7]" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>

                        <Link
                          href={syllabusHref}
                          aria-current={isSelected ? 'true' : undefined}
                          className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl px-5 py-3 text-sm font-black text-white shadow-[0_5px_0_rgba(73,50,29,0.22)] transition hover:-translate-y-0.5 focus-visible:ring-4 focus-visible:ring-[#7154b7]/40 focus-visible:outline-none ${
                            isSelected ? 'bg-[#2f6a43]' : 'bg-[#7154b7]'
                          }`}
                        >
                          {isSelected ? 'Silabus dipilih' : 'Pilih silabus'}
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
