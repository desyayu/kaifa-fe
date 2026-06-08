import type { Metadata } from 'next';
import Link from 'next/link';

const languages = [
  {
    name: 'English',
    label: 'Learn English',
    href: '/dashboard?language=english',
    badge: 'EN',
    greeting: 'Hello!',
    color: 'from-[#7dc4e8] to-[#3f8fbe]',
    shadow: 'shadow-[#246b93]/25',
    icon: 'Aa',
  },
  {
    name: 'Arabic',
    label: 'Belajar Arab',
    href: '/dashboard?language=arabic',
    badge: 'AR',
    greeting: 'مرحبا',
    color: 'from-[#f5c84b] to-[#e5912f]',
    shadow: 'shadow-[#b66b20]/25',
    icon: 'ع',
  },
];

export const metadata: Metadata = {
  title: 'Pilih Bahasa - Kaifa',
  description: 'Pilih pembelajaran English atau Arabic di Kaifa.',
};

export default function RootPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f4dfbd] text-[#2f2518]">
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,255,255,0.65),transparent_28%),radial-gradient(circle_at_90%_20%,rgba(90,146,98,0.2),transparent_28%),linear-gradient(180deg,rgba(255,250,231,0.8),rgba(231,194,139,0.42))]" />

        <section className="relative flex flex-1 flex-col items-center justify-center gap-6 py-6 sm:gap-8">
          <div className="relative w-full max-w-4xl rounded-[2rem] border border-[#e8c890] bg-[#f8e9ca] p-3 shadow-[0_18px_0_#d3aa70,0_28px_45px_rgba(91,58,24,0.22)] sm:rounded-[2.5rem] sm:p-5">
            <div className="relative overflow-hidden rounded-[1.6rem] bg-[#2f6a43] px-4 pt-7 pb-8 text-center shadow-[inset_0_8px_22px_rgba(255,255,255,0.16),inset_0_-10px_20px_rgba(0,0,0,0.16)] sm:rounded-[2rem] sm:px-8 sm:pt-9">
              <div className="mx-auto mb-2 w-fit rounded-2xl bg-[#8e65c7] px-6 py-2 text-2xl font-black text-[#fff6df] shadow-[0_6px_0_#6a469c] sm:text-3xl">
                {`Assalamu'alaykum`}
              </div>
              <h1 className="mx-auto max-w-3xl text-5xl leading-[0.95] font-black text-[#fff3d5] drop-shadow-[0_5px_0_rgba(102,69,28,0.55)] sm:text-7xl lg:text-8xl">
                Pilih Bahasa
              </h1>
              <p className="mx-auto mt-4 max-w-2xl rounded-2xl bg-[#7154b7] px-4 py-3 text-base font-extrabold text-[#fff6df] shadow-[0_6px_0_#52388d] sm:text-2xl">
                Mulai belajar dengan AI
              </p>
            </div>
          </div>

          <div className="relative grid w-full max-w-4xl gap-4 sm:grid-cols-2 sm:gap-5">
            {languages.map((language) => (
              <Link
                key={language.name}
                href={language.href}
                className={`group relative min-h-44 overflow-hidden rounded-3xl bg-gradient-to-br ${language.color} p-5 text-left shadow-xl ${language.shadow} ring-2 ring-white/65 transition duration-200 hover:-translate-y-1 focus-visible:ring-4 focus-visible:ring-[#7154b7] focus-visible:outline-none sm:min-h-56 sm:p-6`}
              >
                <div className="absolute inset-x-4 top-3 h-8 rounded-full bg-white/25 blur-sm" />
                <div className="relative flex h-full flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-black text-white/80 uppercase">
                        {language.greeting}
                      </p>
                      <h2 className="mt-2 text-4xl font-black text-white drop-shadow-[0_4px_0_rgba(82,55,25,0.28)] sm:text-5xl">
                        {language.name}
                      </h2>
                    </div>
                    <span className="rounded-2xl bg-white/90 px-3 py-2 text-lg font-black text-[#49321d] shadow-[0_5px_0_rgba(84,54,23,0.25)]">
                      {language.badge}
                    </span>
                  </div>

                  <div className="mt-8 flex items-end justify-between gap-4">
                    <span className="rounded-2xl bg-[#fff2cf] px-4 py-3 text-base font-black text-[#3d2b18] shadow-[0_6px_0_rgba(111,74,32,0.24)]">
                      {language.label}
                    </span>
                    <span className="grid size-16 place-items-center rounded-2xl bg-white/30 text-4xl font-black text-white shadow-[inset_0_4px_8px_rgba(255,255,255,0.26)] transition group-hover:rotate-3 sm:size-20 sm:text-5xl">
                      {language.icon}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
