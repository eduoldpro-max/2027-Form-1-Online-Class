import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import {
  Lang,
  SiteContent,
  SubjectId,
  WHATSAPP_URL,
} from '../data/content';

interface TuitionSectionProps {
  lang: Lang;
  content: SiteContent['tuition'];
  subjects: SiteContent['curriculum']['subjects'];
  selectedSubjects: SubjectId[];
  onToggleSubject: (id: SubjectId) => void;
}

export function TuitionSection({
  lang,
  content,
  subjects,
  selectedSubjects,
  onToggleSubject,
}: TuitionSectionProps) {
  const [earlyBird, setEarlyBird] = useState(true);

  const monthlyTotal = selectedSubjects.length * 60;
  const regFee = selectedSubjects.length > 0 && !earlyBird ? 20 : 0;
  const firstMonthTotal = monthlyTotal + regFee;

  const selectedSubjectLabels = subjects
    .filter((s) => selectedSubjects.includes(s.id))
    .map((s) => `${s.name} (${s.day} ${s.time})`);

  return (
    <section
      id="tuition"
      className="bg-[#0B1F36] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-[#E2C15B]">
            {content.kicker}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {content.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {content.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive Tuition Calculator */}
          <div className="rounded-xl border border-white/15 bg-[#112B49]/60 p-7 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/12 pb-6">
              <div>
                <p className="font-mono text-4xl font-bold tracking-tight text-[#E2C15B] tabular-nums">
                  RM60
                </p>
                <p className="mt-1 text-xs font-medium text-slate-300">
                  {content.perSubjectLabel}
                </p>
              </div>
              <span className="font-mono text-sm font-medium text-slate-200 tabular-nums">
                {selectedSubjects.length} / 3{' '}
                {lang === 'zh' ? '科' : 'subjects'}
              </span>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold text-white">
                {content.selectTitle}
              </p>
              <div className="mt-3 flex flex-col gap-3">
                {subjects.map((subj) => {
                  const active = selectedSubjects.includes(subj.id);
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => onToggleSubject(subj.id)}
                      aria-pressed={active}
                      className={`flex min-h-[60px] w-full items-center justify-between gap-4 rounded-lg border px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'border-[#C9A227] bg-[#C9A227]/12 text-white'
                          : 'border-white/12 bg-white/[0.02] text-slate-200 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                            active
                              ? 'border-[#C9A227] bg-[#C9A227] text-[#0B1F36]'
                              : 'border-slate-400'
                          }`}
                          aria-hidden="true"
                        >
                          {active && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">
                            {subj.name}
                          </p>
                          <p className="font-mono text-xs text-slate-300 tabular-nums">
                            {subj.day} · {subj.time}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-semibold text-[#E2C15B] tabular-nums shrink-0">
                        RM60
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setEarlyBird((prev) => !prev)}
              aria-pressed={earlyBird}
              className="mt-5 flex w-full items-start justify-between gap-4 rounded-lg border border-white/12 bg-[#0B1F36]/70 p-4 text-left transition-colors hover:border-[#C9A227]/60 cursor-pointer"
            >
              <div>
                <p className="text-sm font-semibold text-white">
                  {content.earlyBirdToggleTitle}
                </p>
                <p className="mt-0.5 text-xs text-slate-300">
                  {content.earlyBirdToggleSub}
                </p>
              </div>
              <span
                className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                  earlyBird
                    ? 'border-[#C9A227] bg-[#C9A227] text-[#0B1F36]'
                    : 'border-slate-400'
                }`}
                aria-hidden="true"
              >
                {earlyBird && <Check className="h-3.5 w-3.5 stroke-[3]" />}
              </span>
            </button>

            <dl className="mt-6 space-y-3 border-t border-white/12 pt-5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-300">{content.monthlyLabel}</dt>
                <dd className="font-mono font-semibold text-white tabular-nums">
                  RM{monthlyTotal}
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <dt className="text-slate-300">
                  {content.regFeeLabel}
                  <span className="ml-2 text-xs text-slate-400">
                    ({content.regFeeNote})
                  </span>
                </dt>
                <dd className="font-mono font-semibold text-white tabular-nums">
                  {earlyBird && selectedSubjects.length > 0 ? (
                    <span className="text-[#E2C15B]">
                      <span className="mr-2 line-through text-slate-400 font-normal">
                        RM20
                      </span>
                      RM0 · {content.waivedLabel}
                    </span>
                  ) : (
                    `RM${selectedSubjects.length > 0 ? 20 : 0}`
                  )}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-white/12 pt-4">
                <dt className="text-base font-semibold text-white">
                  {content.totalFirstMonthLabel}
                </dt>
                <dd className="font-mono text-3xl font-bold text-[#E2C15B] tabular-nums">
                  RM{firstMonthTotal}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Distraction-Free Direct WhatsApp Enrolment CTA */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 text-[#0F1D2E] sm:p-9 lg:col-span-5">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#0B1F36] text-[#E2C15B]">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#0B1F36]">
                {content.ctaHeading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {content.ctaSubheading}
              </p>

              <div className="mt-6 border-y border-slate-200 py-5">
                <p className="text-xs font-semibold text-[#8B6910]">
                  {content.ctaSummaryLabel}
                </p>
                {selectedSubjectLabels.length > 0 ? (
                  <ul className="mt-2.5 space-y-1.5 text-sm font-medium text-[#0B1F36]">
                    {selectedSubjectLabels.map((label) => (
                      <li key={label}>{label}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-slate-500">
                    {lang === 'zh'
                      ? '请在左侧勾选想报读的科目'
                      : 'Select subjects on the left to preview total'}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <p className="text-xs font-semibold text-slate-500">
                  {content.includedHeading}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {content.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-0.5 font-bold text-[#8B6910] shrink-0"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs font-semibold text-[#8B6910]">
                {content.earlyBirdReminder}
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-md bg-[#C9A227] px-6 py-3.5 text-base font-bold text-[#0B1F36] transition-colors duration-150 hover:bg-[#25D366] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F36]"
              >
                <span>{content.primaryWhatsappBtn}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <p className="mt-3 text-center font-mono text-xs font-medium text-slate-600 tabular-nums">
                {content.phoneLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
