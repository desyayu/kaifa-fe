import Image from 'next/image';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-[#fdf8f0] text-[#2f2518]">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Curriculum />
        <Stats />
        <HowItWorks />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

/* ─── Navbar ─────────────────────────────────────────────────────────── */

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8d9c4]/80 bg-[#fdf8f0]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <div className="size-9 overflow-hidden rounded-xl shadow-sm">
            <Image src="/kaifa.svg" alt="" width={64} height={64} className="size-full" />
          </div>
          <span className="text-xl font-black tracking-tight text-[#2f2518]">Kaifa</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi utama">
          {[
            { label: 'Beranda', href: '#beranda' },
            { label: 'Fitur', href: '#fitur' },
            { label: 'Kurikulum', href: '#kurikulum' },
            { label: 'Tentang Kami', href: '#tentang' },
            { label: 'Blog', href: '#blog' },
            { label: 'FAQ', href: '#faq' },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="relative text-sm font-medium text-[#75644f] transition-colors duration-150 ease-out after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#2f6a43] after:transition-[width] after:duration-200 after:ease-out hover:text-[#2f2518] hover:after:w-full"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-xl border border-[#2f6a43]/40 px-4 py-2 text-sm font-bold text-[#2f6a43] transition-all duration-150 ease-out hover:bg-[#2f6a43]/10 active:scale-[0.97] sm:inline-flex"
          >
            Masuk
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2f6a43] px-5 py-2.5 text-sm font-bold text-[#fff6df] shadow-sm transition-all duration-150 ease-out hover:bg-[#255636] hover:shadow active:scale-[0.97]"
          >
            Daftar Gratis
          </Link>
        </div>
      </div>
    </header>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:flex lg:min-h-[78vh] lg:items-center lg:py-0"
    >
      {/* Background wash */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_6%_10%,rgba(255,255,255,0.92),transparent_36%),radial-gradient(circle_at_90%_80%,rgba(47,106,67,0.09),transparent_36%)]" />
      {/* Decorative rings — using standard opacity steps */}
      <div className="pointer-events-none absolute -top-32 -right-16 size-80 rounded-full border-[36px] border-[#e6bd72]/20 sm:size-[30rem]" />
      <div className="pointer-events-none absolute -bottom-28 -left-16 size-72 rounded-full border-[28px] border-[#7aab83]/15 sm:size-96" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-8 xl:gap-12">
          {/* ── Left ── */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#2f6a43]/10 px-4 py-2 text-sm font-bold text-[#2f6a43] ring-1 ring-[#2f6a43]/20">
              <span className="size-2 shrink-0 rounded-full bg-[#2f6a43]" />
              AI Companion untuk Belajar Bahasa
            </div>

            {/* Heading */}
            <h1 className="text-[2.6rem] leading-[1.08] font-black tracking-tight text-[#2f2518] sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]">
              Belajar{' '}
              <span className="text-[#7b62bd]" lang="ar" dir="rtl">
                اللغة العربية
              </span>
              <br />
              &amp; Bahasa Inggris
              <br />
              <span className="text-[#2f6a43]">Lebih Mudah,</span>
              <br />
              Interaktif &amp; Bermakna
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-lg text-base leading-[1.8] text-[#75644f] lg:mx-0">
              Kaifa menggabungkan kurikulum terstruktur, latihan interaktif, dan pendamping AI untuk
              membantu Anda menguasai bahasa Arab dan Inggris dengan cara yang menyenangkan.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start">
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2f6a43] px-7 py-3.5 text-base font-bold text-[#fff6df] shadow-lg shadow-[#2f6a43]/20 transition-all duration-150 ease-out hover:bg-[#255636] hover:shadow-xl hover:shadow-[#2f6a43]/25 active:scale-[0.97] sm:w-auto"
              >
                Mulai Belajar Gratis
                <ArrowRightIcon />
              </Link>
              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#2f6a43]/30 bg-white/70 px-7 py-3.5 text-base font-bold text-[#2f6a43] backdrop-blur-sm transition-all duration-150 ease-out hover:border-[#2f6a43]/50 hover:bg-white active:scale-[0.97] sm:w-auto"
              >
                <PlayIcon />
                Lihat Cara Kerja
              </button>
            </div>

            {/* Trust badges — visually separated from CTA */}
            <div className="mt-8 border-t border-[#e8d9c4]/60 pt-7">
              <p className="mb-4 text-center text-xs font-semibold tracking-wide text-[#a8957e] uppercase lg:text-left">
                Fitur belajar lengkap
              </p>
              <div className="flex items-center justify-center gap-5 lg:justify-start">
                {[
                  { src: '/images/icon_headphone.png', label: 'Listening' },
                  { src: '/images/icon_microphone.png', label: 'Speaking' },
                  { src: '/images/icon_target.png', label: 'Latihan' },
                  { src: '/images/icon_ai.png', label: 'AI' },
                ].map(({ src, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5">
                    <div className="size-12 overflow-hidden rounded-[14px] bg-white shadow-md shadow-[#2f2518]/10 transition-transform duration-200 ease-out hover:scale-105">
                      <Image
                        src={src}
                        alt=""
                        width={80}
                        height={80}
                        className="size-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#75644f]">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: illustration ── */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[32rem] lg:max-w-none">
              <Image
                src="/images/landing/hero-illustration.png"
                alt="Ilustrasi pelajar Kaifa belajar bahasa Arab dan Inggris bersama AI"
                width={2458}
                height={1696}
                className="w-full drop-shadow-2xl"
                priority
                sizes="(max-width: 1024px) 85vw, 50vw"
              />
              {/* Floating badge — Pelajar Aktif */}
              <div className="absolute bottom-[10%] left-0 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-[#2f2518]/12 transition-transform duration-300 ease-out hover:-translate-y-0.5 lg:-left-4">
                <p className="text-[11px] font-semibold text-[#75644f]">Pelajar Aktif</p>
                <p className="text-2xl font-black text-[#2f6a43]">50K+</p>
              </div>
              {/* Floating badge — Rating */}
              <div className="absolute top-[8%] right-0 rounded-2xl bg-[#7b62bd] px-4 py-3 shadow-xl shadow-[#7b62bd]/25 transition-transform duration-300 ease-out hover:-translate-y-0.5 lg:-right-2">
                <p className="text-[11px] font-semibold text-[#fff6df]/80">Rating</p>
                <p className="text-2xl font-black text-[#fff6df]">4.8 / 5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Features ───────────────────────────────────────────────────────── */

function Features() {
  const features = [
    {
      src: '/images/icon_ai.png',
      title: 'AI Companion',
      desc: 'Pendamping belajar AI yang menjawab pertanyaan dan menjelaskan materi secara personal.',
    },
    {
      src: '/images/icon_microphone.png',
      title: 'Speaking & Percakapan',
      desc: 'Latihan berbicara dengan audio native pronunciation dan koreksi pengucapan real-time.',
    },
    {
      src: '/images/icon_headphone.png',
      title: 'Kosa Kata & Tata Bahasa',
      desc: 'Pelajari kosakata dan tata bahasa secara terstruktur dari tingkat dasar hingga mahir.',
    },
    {
      src: '/images/icon_target.png',
      title: 'Quiz Interaktif',
      desc: 'Kuis dan latihan soal adaptif yang dirancang untuk mempercepat kemajuan belajar.',
    },
    {
      src: '/images/icon_ai.png',
      title: 'Progress & Analitik',
      desc: 'Pantau perkembangan belajar Anda dengan laporan kemajuan yang detail dan terukur.',
    },
  ];

  return (
    <section id="fitur" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 shadow-[#2f2518]/5 ring-[#e8d9c4]/80 sm:p-12">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-bold tracking-[0.15em] text-[#2f6a43] uppercase">
              Fitur Unggulan
            </p>
            <h2 className="text-3xl font-black tracking-tight text-[#2f2518] sm:text-4xl">
              Belajar Lengkap dengan Pendamping AI
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#75644f]">
              Semua yang Anda butuhkan untuk menguasai bahasa Arab dan Inggris dalam satu platform.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {features.map(({ src, title, desc }) => (
              <div
                key={title}
                className="group rounded-2xl border border-[#e8d9c4]/80 bg-[#fdf8f0] p-6 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#2f6a43]/20 hover:shadow-lg hover:shadow-[#2f6a43]/5"
              >
                <div className="mb-4 size-14 overflow-hidden rounded-2xl bg-white shadow-sm shadow-[#2f6a43]/10 transition-transform duration-200 ease-out group-hover:scale-105">
                  <Image
                    src={src}
                    alt=""
                    width={80}
                    height={80}
                    className="size-full object-cover"
                  />
                </div>
                <h3 className="mb-2 text-[13px] leading-snug font-black text-[#2f2518]">{title}</h3>
                <p className="text-xs leading-relaxed text-[#75644f]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Curriculum ─────────────────────────────────────────────────────── */

function Curriculum() {
  return (
    <section id="kurikulum" className="bg-[#fff9f0] px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.15em] text-[#7b62bd] uppercase">
            Kurikulum
          </p>
          <h2 className="text-3xl font-black tracking-tight text-[#2f2518] sm:text-4xl">
            Dua Bahasa, Satu Tujuan
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#75644f]">
            Kurikulum terstruktur dari tingkat dasar hingga mahir untuk bahasa Arab dan Inggris.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* ── Arabic ── */}
          <div className="group overflow-hidden rounded-3xl bg-[#2f6a43] shadow-xl shadow-[#2f6a43]/20 transition-shadow duration-300 ease-out hover:shadow-2xl hover:shadow-[#2f6a43]/25">
            <div className="overflow-hidden">
              <Image
                src="/images/landing/scene-arabic.png"
                alt="Ilustrasi suasana belajar bahasa Arab — masjid, kaligrafi, dan pelajar"
                width={3486}
                height={1216}
                className="w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col p-8 text-[#fff6df] sm:p-10">
              <div className="inline-flex w-fit rounded-full bg-[#fff6df]/15 px-3 py-1 text-xs font-bold ring-1 ring-[#fff6df]/25">
                Bahasa Arab
              </div>
              <p className="mt-4 text-[1.75rem] leading-tight font-black" lang="ar" dir="rtl">
                اللغة العربية
              </p>
              <h3 className="mt-2 text-lg font-black">Dari Huruf Hijaiyah hingga Percakapan</h3>
              <p className="mt-3 text-sm leading-7 text-[#fff6df]/80">
                Mulai dari pengenalan huruf hijaiyah, kosakata dasar, tata bahasa, hingga percakapan
                sehari-hari dan pemahaman teks Al-Quran.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Huruf Hijaiyah & Tajwid',
                  'Mufradat (Kosakata)',
                  'Nahwu & Sharaf',
                  'Percakapan Sehari-hari',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#fff6df]/90"
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#fff6df]/20">
                      <CheckIcon className="size-3 text-[#fff6df]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              {/* mt-auto wrapper pushes CTA to bottom; pt-8 adds breathing room above the button */}
              <div className="mt-auto pt-8">
                <Link
                  href="/login"
                  className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#fff6df] px-6 py-3 text-sm font-bold text-[#2f6a43] transition-all duration-150 ease-out hover:bg-white hover:shadow-md active:scale-[0.97]"
                >
                  Lihat Materi
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>

          {/* ── English ── */}
          <div className="group overflow-hidden rounded-3xl border border-[#e8d9c4] bg-white shadow-lg shadow-[#2f2518]/5 transition-shadow duration-300 ease-out hover:shadow-xl hover:shadow-[#2f2518]/8">
            <div className="overflow-hidden">
              <Image
                src="/images/landing/scene-english.png"
                alt="Illustration of an English learning environment — classroom, books, and learners"
                width={3400}
                height={1216}
                className="w-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col p-8 sm:p-10">
              <div className="inline-flex w-fit rounded-full bg-[#7b62bd]/10 px-3 py-1 text-xs font-bold text-[#7b62bd] ring-1 ring-[#7b62bd]/25">
                Bahasa Inggris
              </div>
              <p className="mt-4 text-[1.75rem] leading-tight font-black text-[#7b62bd]">English</p>
              <h3 className="mt-2 text-lg font-black text-[#2f2518]">From Basics to Fluency</h3>
              <p className="mt-3 text-sm leading-7 text-[#75644f]">
                Mulai dari vocabulary dan grammar dasar, listening, speaking, hingga penguasaan
                percakapan formal dan informal sehari-hari.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  'Vocabulary & Grammar',
                  'Listening & Speaking',
                  'Reading & Writing',
                  'Business English',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#2f2518]"
                  >
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#7b62bd]/15">
                      <CheckIcon className="size-3 text-[#7b62bd]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              {/* mt-auto wrapper pushes CTA to bottom; pt-8 adds breathing room above the button */}
              <div className="mt-auto pt-8">
                <Link
                  href="/login"
                  className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#7b62bd] px-6 py-3 text-sm font-bold text-white transition-all duration-150 ease-out hover:bg-[#6a54a8] hover:shadow-md active:scale-[0.97]"
                >
                  Lihat Materi
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Stats ──────────────────────────────────────────────────────────── */

const STATS = [
  { value: '50K+', label: 'Pelajar Aktif' },
  { value: '1M+', label: 'Lesson Selesai' },
  { value: '20K+', label: 'Pencapaian Diraih' },
  { value: '4.8 / 5', label: 'Rating Pengguna' },
] as const;

/*
 * Border strategy — 2-col mobile / 4-col desktop:
 * [0] none
 * [1] left only (right col on mobile, col 2 on desktop)
 * [2] top only on mobile; left only on desktop
 * [3] top + left on mobile; left only (top removed) on desktop
 */
const STAT_BORDER = [
  '',
  'border-l border-[#e8d9c4]/50',
  'border-t border-[#e8d9c4]/50 lg:border-t-0 lg:border-l',
  'border-t border-l border-[#e8d9c4]/50 lg:border-t-0',
] as const;

function Stats() {
  return (
    <section className="border-y border-[#e8d9c4]/80 bg-[#fdf8f0]">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map(({ value, label }, i) => (
            <div key={label} className={`py-12 text-center ${STAT_BORDER[i]}`}>
              <p className="text-3xl font-black text-[#2f6a43] tabular-nums sm:text-4xl lg:text-[2.75rem]">
                {value}
              </p>
              <p className="mt-2 text-sm font-medium text-[#75644f]">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ───────────────────────────────────────────────────── */

function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Pilih Materi',
      desc: 'Pilih bahasa dan topik yang ingin dipelajari, dari level dasar hingga mahir.',
      icon: <BookIcon />,
    },
    {
      number: '02',
      title: 'Belajar & Latihan',
      desc: 'Ikuti pelajaran interaktif dengan AI Companion yang memandu setiap langkah.',
      icon: <TargetIcon />,
    },
    {
      number: '03',
      title: 'Pantau Progress',
      desc: 'Lihat perkembangan belajarmu dengan laporan kemajuan yang lengkap dan akurat.',
      icon: <ChartIcon />,
    },
    {
      number: '04',
      title: 'Raih Pencapaian',
      desc: 'Kumpulkan badge dan sertifikat sebagai bukti kemampuan bahasa yang berkembang.',
      icon: <TrophyIcon />,
    },
  ];

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.15em] text-[#2f6a43] uppercase">
            Cara Kerja
          </p>
          <h2 className="text-3xl font-black tracking-tight text-[#2f2518] sm:text-4xl">
            Belajar di Kaifa, Semudah Ini!
          </h2>
          <div className="mt-3 flex items-center justify-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} />
            ))}
          </div>
        </div>

        <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {/* Connector line bisects the step circles horizontally */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 right-[calc(12.5%+2.5rem)] left-[calc(12.5%+2.5rem)] hidden h-px bg-gradient-to-r from-[#e8d9c4] via-[#2f6a43]/30 to-[#e8d9c4] lg:block"
          />

          {steps.map(({ number, title, desc, icon }) => (
            <div key={number} className="flex flex-col items-center text-center">
              <div className="group relative z-10 mb-6 flex size-20 cursor-default items-center justify-center rounded-full bg-white shadow-lg ring-[3px] shadow-[#2f6a43]/10 ring-[#2f6a43]/10 transition-all duration-200 ease-out hover:scale-105 hover:shadow-xl hover:shadow-[#2f6a43]/15 hover:ring-[#2f6a43]/20">
                <div className="text-[#2f6a43] transition-colors duration-150 group-hover:text-[#255636]">
                  {icon}
                </div>
                <span className="absolute -top-1.5 -right-1.5 flex size-6 items-center justify-center rounded-full bg-[#2f6a43] text-[10px] font-black text-white">
                  {number}
                </span>
              </div>
              <h3 className="mb-2 text-base font-black text-[#2f2518]">{title}</h3>
              <p className="mx-auto max-w-[13rem] text-sm leading-6 text-[#75644f]">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ───────────────────────────────────────────────────── */

const TESTIMONIALS = [
  {
    quote:
      'Dengan Kaifa, saya bisa belajar bahasa Arab sambil kerja. AI Companion-nya sabar banget menjelaskan tajwid yang susah.',
    name: 'Rina S.',
    role: 'Karyawan Swasta, Jakarta',
    stars: 5,
    avatar: '/images/landing/avatar-placeholder-gold.svg',
  },
  {
    quote:
      'Progress saya terasa nyata. Dalam 3 bulan sudah bisa percakapan dasar bahasa Inggris. Metode belajarnya sangat interaktif.',
    name: 'Budi P.',
    role: 'Mahasiswa, Bandung',
    stars: 5,
    avatar: '/images/landing/avatar-placeholder.svg',
  },
  {
    quote:
      'Fitur speech recognition-nya akurat. Saya bisa tahu persis di mana pengucapan saya salah dan langsung diperbaiki.',
    name: 'Sari A.',
    role: 'Guru SD, Surabaya',
    stars: 5,
    avatar: '/images/landing/avatar-placeholder-purple.svg',
  },
];

function Testimonials() {
  return (
    <section className="bg-[#fff9f0] px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.15em] text-[#2f6a43] uppercase">
            Testimoni
          </p>
          <h2 className="text-3xl font-black tracking-tight text-[#2f2518] sm:text-4xl">
            Belajar di Kaifa, Serasa Ini!
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#75644f]">
            Bergabung dengan ribuan pelajar yang sudah merasakan manfaat belajar bersama Kaifa.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {TESTIMONIALS.map(({ quote, name, role, stars, avatar }) => (
            <div
              key={name}
              className="flex flex-col rounded-3xl border border-[#e8d9c4]/80 bg-white p-8 shadow-sm shadow-[#2f2518]/5 transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-lg hover:shadow-[#2f2518]/8 sm:p-9"
            >
              {/* Decorative opening mark */}
              <div
                aria-hidden="true"
                className="mb-3 font-serif text-5xl leading-none text-[#2f6a43]/10 select-none"
              >
                &ldquo;
              </div>
              {/* Stars */}
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: stars }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              {/* Quote text — no duplicate quote marks since decorative mark is above */}
              <p className="grow text-sm leading-[1.85] text-[#3d2e20]">{quote}</p>
              {/* Author */}
              <div className="mt-7 flex items-center gap-3 border-t border-[#e8d9c4]/50 pt-5">
                <div className="size-12 shrink-0 overflow-hidden rounded-full bg-[#f4f0eb] ring-2 ring-[#e8d9c4]">
                  <Image
                    src={avatar}
                    alt={name}
                    width={48}
                    height={48}
                    className="size-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-black text-[#2f2518]">{name}</p>
                  <p className="mt-0.5 text-xs text-[#75644f]">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Call to Action ─────────────────────────────────────────────────── */

function CallToAction() {
  return (
    <section id="tentang" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#2f6a43] px-8 py-16 text-center shadow-[0_28px_80px_rgba(47,106,67,0.28)] sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_16%,rgba(255,255,255,0.14),transparent_44%),radial-gradient(circle_at_84%_84%,rgba(0,0,0,0.14),transparent_44%)]" />
          <div className="relative">
            <span className="inline-flex rounded-full bg-[#fff6df]/15 px-4 py-1.5 text-sm font-bold text-[#fff6df] ring-1 ring-[#fff6df]/25">
              Belajar bersama Kaifa
            </span>
            <h2 className="mt-6 text-3xl font-black tracking-tight text-[#fff6df] sm:text-4xl lg:text-[2.75rem]">
              Siap memulai perjalanan belajarmu?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[0.95rem] leading-7 text-[#fff6df]/80">
              Bergabung dengan ribuan pelajar yang sudah membuktikan cara belajar bahasa yang lebih
              efektif dan menyenangkan.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#e6bd72] px-8 py-3.5 text-base font-bold text-[#2f2518] shadow-lg shadow-black/15 transition-all duration-150 ease-out hover:bg-[#d9ae60] hover:shadow-xl hover:shadow-black/20 active:scale-[0.97] sm:w-auto"
              >
                Daftar Sekarang Gratis
                <ArrowRightIcon />
              </Link>
              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#fff6df]/30 bg-[#fff6df]/10 px-8 py-3.5 text-base font-bold text-[#fff6df] backdrop-blur-sm transition-all duration-150 ease-out hover:bg-[#fff6df]/20 active:scale-[0.97] sm:w-auto"
              >
                Lihat Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="border-t border-[#e8d9c4]/80 bg-[#fdf8f0] px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="size-9 overflow-hidden rounded-xl shadow-sm">
                <Image src="/kaifa.svg" alt="" width={64} height={64} className="size-full" />
              </div>
              <span className="text-xl font-black text-[#2f2518]">Kaifa</span>
            </Link>
            <p className="mt-3 max-w-[16rem] text-sm leading-[1.75] text-[#75644f]">
              Platform belajar bahasa Arab dan Inggris dengan pendamping AI yang personal dan
              efektif untuk semua kalangan.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="#"
                aria-label="Download di App Store"
                className="transition-opacity duration-150 hover:opacity-80"
              >
                <Image
                  src="/images/landing/badge-app-store.svg"
                  alt="App Store"
                  width={128}
                  height={40}
                  className="h-10 w-auto"
                />
              </Link>
              <Link
                href="#"
                aria-label="Download di Google Play"
                className="transition-opacity duration-150 hover:opacity-80"
              >
                <Image
                  src="/images/landing/badge-google-play.svg"
                  alt="Google Play"
                  width={128}
                  height={40}
                  className="h-10 w-auto"
                />
              </Link>
            </div>
          </div>

          {/* Link columns */}
          {[
            { heading: 'Produk', links: ['Fitur', 'Kurikulum', 'Harga', 'Demo'] },
            { heading: 'Perusahaan', links: ['Tentang Kami', 'Blog', 'Karier', 'Kontak'] },
            {
              heading: 'Dukungan',
              links: ['FAQ', 'Panduan', 'Kebijakan Privasi', 'Syarat & Ketentuan'],
            },
          ].map(({ heading, links }) => (
            <div key={heading}>
              <p className="mb-4 text-xs font-black tracking-widest text-[#2f2518] uppercase">
                {heading}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm text-[#75644f] transition-colors duration-150 ease-out hover:text-[#2f2518]"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#e8d9c4]/60 pt-6 sm:flex-row">
          <p className="text-xs text-[#a8957e]">
            &copy; {new Date().getFullYear()} Kaifa. Hak cipta dilindungi.
          </p>
          <Link
            href="/login"
            className="text-xs font-bold text-[#2f6a43] transition-colors duration-150 ease-out hover:text-[#255636]"
          >
            Masuk ke akun Anda →
          </Link>
        </div>
      </div>
    </footer>
  );
}

/* ─── Icons ──────────────────────────────────────────────────────────── */

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`size-4 shrink-0 ${className ?? ''}`}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4 shrink-0" aria-hidden="true">
      <path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 000-1.69L9.54 5.98A.998.998 0 008 6.82z" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 6l3 3 5-5" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="#e6bd72" className="size-5 shrink-0" aria-hidden="true">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
      aria-hidden="true"
    >
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
      aria-hidden="true"
    >
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-7"
      aria-hidden="true"
    >
      <polyline points="8 21 12 17 16 21" />
      <line x1="12" y1="17" x2="12" y2="11" />
      <path d="M7 4H17l-1 7a5 5 0 01-10 0L5 4" />
      <path d="M5 4H3v2a3 3 0 003 3" />
      <path d="M19 4h2v2a3 3 0 01-3 3" />
    </svg>
  );
}
