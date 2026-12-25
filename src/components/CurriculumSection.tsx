import { ArrowRight, BookOpen } from 'lucide-react';
import { useState } from 'react';
import { Lang, SiteContent, SubjectId } from '../data/content';

interface CurriculumSectionProps {
  lang: Lang;
  content: SiteContent['curriculum'];
  onSelectSubjectForCalc: (id: SubjectId) => void;
  enrolLabel: string;
}

export function CurriculumSection({
  lang,
  content,
  onSelectSubjectForCalc,
  enrolLabel,
}: CurriculumSectionProps) {
  const [filter, setFilter] = useState<'all' | SubjectId>('all');
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const visibleSubjects =
    filter === 'all'
      ? content.subjects
      : content.subjects.filter((s) => s.id === filter);

  return (
    <section
      id="curriculum"
      className="border-t border-slate-200/80 bg-[#F6F7F9] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8B6910]">
              {content.kicker}
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0B1F36] sm:text-4xl">
              {content.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {content.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={content.kicker}
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-200/75 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-[#0B1F36] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1F36]'
              }`}
            >
              {content.filterAll}
            </button>
            {content.subjects.map((subj) => (
              <button
                key={subj.id}
                type="button"
                role="tab"
                aria-selected={filter === subj.id}
                onClick={() => setFilter(subj.id)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === subj.id
                    ? 'bg-white text-[#0B1F36] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F36]'
                }`}
              >
                {subj.id === 'bm'
                  ? 'BM'
                  : subj.id === 'math'
                    ? 'Math'
                    : 'English'}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8">
          {visibleSubjects.map((subj) => {
            const hasPhoto = subj.image && !imgFailed[subj.id];
            return (
              <article
                key={subj.id}
                className="grid grid-cols-1 overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12 lg:items-stretch"
              >
                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-slate-500">
                      <span className="font-mono font-semibold text-[#8B6910] tabular-nums">
                        {subj.day}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-slate-700 tabular-nums">
                        {subj.time}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{subj.duration}</span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold tracking-tight text-[#0B1F36] sm:text-2xl">
                      {subj.index} {subj.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                      {subj.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
                      {subj.modules.map((mod) => (
                        <div key={mod.title}>
                          <h4 className="text-sm font-semibold text-[#0B1F36]">
                            {mod.title}
                          </h4>
                          <p className="mt-1 text-sm leading-relaxed text-slate-600">
                            {mod.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5">
                    <span className="font-mono text-sm font-semibold text-[#0B1F36] tabular-nums">
                      {lang === 'zh' ? 'RM60 / 月' : 'RM60 / month'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectSubjectForCalc(subj.id)}
                      className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-[#0B1F36] transition-colors hover:text-[#8B6910] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B6910]"
                    >
                      <span>{enrolLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="relative min-h-[260px] bg-[#0B1F36] lg:col-span-5 lg:min-h-0">
                  {hasPhoto ? (
                    <img
                      src={subj.image}
                      alt={subj.imageAlt || subj.name}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setImgFailed((prev) => ({ ...prev, [subj.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between bg-[#0B1F36] p-8 text-white">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-medium text-[#E2C15B]">
                          <BookOpen className="h-4 w-4" aria-hidden="true" />
                          <span>{content.bmSyllabusTitle}</span>
                        </div>
                        <p className="mt-2 text-sm text-slate-300">
                          {content.bmSyllabusSub}
                        </p>
                      </div>

                      <div className="mt-8 divide-y divide-white/12 border-t border-b border-white/12">
                        {[
                          {
                            code: 'A',
                            label: 'Pemahaman',
                            note: lang === 'zh' ? '精准定位与答题结构' : 'Structured reading answers',
                          },
                          {
                            code: 'B',
                            label: 'Tatabahasa',
                            note: lang === 'zh' ? '造词造句与语病纠正' : 'Sentence & grammar accuracy',
                          },
                          {
                            code: 'C',
                            label: 'KBAT',
                            note: lang === 'zh' ? '逻辑表达与观点延伸' : 'Logical critical expression',
                          },
                          {
                            code: 'D',
                            label: 'KOMSAS / Novel',
                            note: lang === 'zh' ? '文学元素与得分框架' : 'Literature scoring blueprint',
                          },
                        ].map((row) => (
                          <div
                            key={row.code}
                            className="flex items-baseline justify-between gap-4 py-3.5"
                          >
                            <div className="flex items-baseline gap-3">
                              <span className="font-mono text-xs font-semibold text-[#E2C15B] tabular-nums">
                                {row.code}
                              </span>
                              <span className="text-sm font-semibold text-white">
                                {row.label}
                              </span>
                            </div>
                            <span className="text-xs text-slate-300 text-right">
                              {row.note}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
