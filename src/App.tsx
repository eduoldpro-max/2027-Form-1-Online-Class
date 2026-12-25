/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import logoImg from './assets/images/logo.png';
import { ArrowRight, ExternalLink, GraduationCap, MonitorPlay } from 'lucide-react';
import { useState } from 'react';
import { CurriculumSection } from './components/CurriculumSection';
import { FaqSection } from './components/FaqSection';
import { Header } from './components/Header';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TuitionSection } from './components/TuitionSection';
import {
  CONTENT,
  IMAGES,
  Lang,
  ORIGINAL_SITE_URL,
  SubjectId,
  WHATSAPP_URL,
} from './data/content';

export default function App() {
  const [lang, setLang] = useState<Lang>('zh');
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectId[]>([
    'bm',
    'math',
    'english',
  ]);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [instructorImgFailed, setInstructorImgFailed] = useState(false);

  const t = CONTENT[lang];

  function toggleSubject(id: SubjectId) {
    setSelectedSubjects((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function handleSelectSubjectFromCard(id: SubjectId) {
    setSelectedSubjects((prev) => (prev.includes(id) ? prev : [...prev, id]));
    const target = document.getElementById('tuition');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div id="top" className="min-h-screen bg-[#F6F7F9] text-[#0F1D2E]">
      <Header content={t.nav} />

      <main>
        {/* Hero Section */}
        <section className="bg-[#0B1F36] text-white">
          <div className="mx-auto max-w-[1320px] px-6 py-10 sm:py-14 lg:px-8 lg:py-16">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-5">
              <p className="text-xs font-medium tracking-wide text-[#E2C15B]">
                {t.hero.kicker}
              </p>

              <div
                role="group"
                aria-label="Language"
                className="inline-flex items-center gap-1 rounded-md bg-white/8 p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLang('zh')}
                  aria-pressed={lang === 'zh'}
                  className={`min-h-[34px] rounded px-3 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    lang === 'zh'
                      ? 'bg-[#C9A227] text-[#0B1F36]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  中文
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`min-h-[34px] rounded px-3 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    lang === 'en'
                      ? 'bg-[#C9A227] text-[#0B1F36]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-center lg:col-span-6">
                <h1 className="text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.14] tracking-tight text-white">
                  {t.hero.title}
                </h1>
                <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-slate-200">
                  {t.hero.subtitle}
                </p>

                <p className="mt-6 text-sm font-semibold text-[#E2C15B]">
                  {t.hero.earlyBirdNote}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-[#C9A227] px-7 py-3 text-base font-bold text-[#0B1F36] transition-colors duration-150 hover:bg-[#E2C15B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C15B]"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </a>
                  <a
                    href="#curriculum"
                    className="inline-flex min-h-[48px] items-center justify-center px-2 py-3 text-sm font-medium text-slate-200 underline underline-offset-4 transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2C15B]"
                  >
                    {t.hero.secondaryCta}
                  </a>
                </div>
              </div>

              <div className="relative self-center overflow-hidden rounded-xl border border-white/12 bg-[#112B49] lg:col-span-6">
                {!heroImgFailed ? (
                  <>
                    <img
                      src={IMAGES.hero}
                      alt={t.hero.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="aspect-video w-full object-contain my-auto"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081627]/70 via-transparent to-transparent"
                    />
                  </>
                ) : (
                  <div className="flex min-h-[300px] h-full flex-col items-center justify-center gap-3 p-8 text-center text-slate-200">
                    <MonitorPlay className="h-10 w-10 text-[#E2C15B]" aria-hidden="true" />
                    <p className="text-sm font-medium">
                      {lang === 'zh'
                        ? 'Google Meet 实时互动小班直播'
                        : 'Live Interactive Google Meet Classroom'}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Full-width 4-column key facts row below hero split */}
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 lg:grid-cols-4 lg:gap-8">
              {t.hero.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="sr-only">{fact.label}</dt>
                  <dd>
                    <p className="font-mono text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                      {fact.value}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {fact.label}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Instructor & SJKC Bridge Section */}
        <section
          id="instructor"
          className="bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
              <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-5">
                {!instructorImgFailed ? (
                  <img
                    src={IMAGES.instructor}
                    alt={t.instructor.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setInstructorImgFailed(true)}
                    className="aspect-[3/4] h-full w-full object-cover object-top lg:aspect-auto"
                  />
                ) : (
                  <div className="flex min-h-[380px] h-full flex-col items-center justify-center gap-3 p-8 text-center">
                    <GraduationCap className="h-10 w-10 text-[#0B1F36]" aria-hidden="true" />
                    <p className="text-base font-bold text-[#0B1F36]">
                      {t.instructor.name}
                    </p>
                    <p className="text-xs text-slate-600">
                      {t.instructor.roleLine}
                    </p>
                  </div>
                )}
              </div>

              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#8B6910]">
                    {t.instructor.kicker}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1F36] sm:text-3xl">
                    {t.instructor.heading}
                  </h2>
                  <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-slate-600">
                    {t.instructor.intro}
                  </p>

                  <div className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-slate-200 pb-4">
                    <span className="text-lg font-bold text-[#0B1F36]">
                      {t.instructor.name}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {t.instructor.roleLine}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-x-8 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-y-0">
                    {t.instructor.credentials.map((cred) => (
                      <div
                        key={cred.title}
                        className="border-b border-slate-100 py-4"
                      >
                        <h3 className="text-sm font-semibold text-[#0B1F36]">
                          {cred.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {cred.subtitle}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10 border-t border-slate-200 pt-7">
                  <p className="text-xs font-semibold tracking-wide text-[#8B6910]">
                    {t.instructor.bridgeHeading}
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {t.instructor.bridgePoints.map((pt) => (
                      <div key={pt.index}>
                        <h3 className="text-sm font-semibold text-[#0B1F36]">
                          <span className="mr-1.5 font-mono text-[#8B6910] tabular-nums">
                            {pt.index}
                          </span>
                          {pt.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {pt.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum & Weekly Schedule Section */}
        <CurriculumSection
          lang={lang}
          content={t.curriculum}
          onSelectSubjectForCalc={handleSelectSubjectFromCard}
          enrolLabel={lang === 'zh' ? '加入学费试算' : 'Add to calculator'}
        />

        {/* Real Parent & Student Testimonials Section (5 quotes from Google Site) */}
        <TestimonialsSection content={t.testimonials} />

        {/* Interactive Tuition Calculator & Direct WhatsApp CTA */}
        <TuitionSection
          lang={lang}
          content={t.tuition}
          subjects={t.curriculum.subjects}
          selectedSubjects={selectedSubjects}
          onToggleSubject={toggleSubject}
        />

        {/* FAQ Accordion */}
        <FaqSection content={t.faq} />
      </main>
{/* Final Conversion CTA Band */}
      <section className="bg-[#0B1F36] py-16 text-center text-white">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            2027 年 1 月 1 日前报名，直接免付 RM20 报名费
          </h2>
          <div className="mt-8 flex flex-col items-center justify-center gap-4">
            <a
              href="https://wa.me/60124077603?text=%E4%BD%A0%E5%A5%BD%EF%BC%8C%E6%88%91%E6%83%B3%E6%8A%A5%E5%90%8D%202027%20Form%201%20%E7%BA%BF%E4%B8%8A%E7%B2%BE%E4%B8%93%E8%A1%A5%E4%B9%A0%E7%8F%AD"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-[#25D366] px-8 py-3.5 text-base font-bold text-[#0B1F36] transition hover:bg-[#1ebe5d]"
            >
              立即 WhatsApp 报名 →
            </a>
            <p className="text-sm text-slate-300">
              或讯息 / 致电：
              <a
                href="tel:+60124077603"
                className="font-semibold text-white underline underline-offset-4 hover:text-[#E2C15B]"
              >
                012-4077603
              </a>
            </p>
          </div>
        </div>
      </section>
      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200 bg-[#F6F7F9] py-14">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2">
  <img
    src={logoImg}
    alt="EduOldPro 精专教育"
    className="h-8 w-auto object-contain"
  />
  <p className="text-base font-bold tracking-tight text-[#0B1F36]">
    {t.nav.brand}
  </p>
</div>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600">
                {t.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-slate-500">
                {t.footer.navTitle}
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {t.nav.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#8B6910]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-slate-500">
                {t.footer.contactTitle}
              </p>
              <div className="mt-3 flex flex-col gap-2.5 text-sm">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#0B1F36] transition-colors hover:text-[#8B6910]"
                >
                  <span className="font-mono tabular-nums">
                    {t.footer.whatsappLabel}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={ORIGINAL_SITE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-600 transition-colors hover:text-[#0B1F36]"
                >
                  <span>{t.footer.siteLinkLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-200 pt-6 text-xs text-slate-500">
            {t.footer.copyright}
          </div>
        </div>
      </footer>
    </div>
  );
}
