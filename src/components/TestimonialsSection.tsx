import { ArrowRight } from 'lucide-react';
import { SiteContent, WHATSAPP_URL } from '../data/content';

interface TestimonialsSectionProps {
  content: SiteContent['testimonials'];
}

export function TestimonialsSection({ content }: TestimonialsSectionProps) {
  const [featured, ...rest] = content.items;

  return (
    <section
      id="testimonials"
      className="border-t border-slate-200 bg-white py-20 lg:py-24"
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
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {content.subtitle}
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-fit items-center gap-2 border-b-2 border-[#0B1F36] pb-1 text-sm font-semibold text-[#0B1F36] transition-colors hover:border-[#8B6910] hover:text-[#8B6910] whitespace-nowrap shrink-0"
          >
            <span>{content.ctaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric editorial grid showcasing all 5 real testimonials */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Featured testimonial */}
          <figure className="flex flex-col justify-between rounded-xl bg-[#0B1F36] p-8 text-white sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold text-[#E2C15B]">
                {featured.role} · {featured.dateOrTag}
              </p>
              <blockquote className="mt-5 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                {featured.quote}
              </blockquote>
            </div>
            {featured.context && (
              <figcaption className="mt-8 border-t border-white/15 pt-5 text-sm leading-relaxed text-slate-300">
                {featured.context}
              </figcaption>
            )}
          </figure>

          {/* Remaining 4 testimonials in crisp 2x2 grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-6">
            {rest.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F6F7F9] p-6 sm:p-7"
              >
                <div>
                  <p className="text-xs font-semibold text-[#8B6910]">
                    {item.role} · {item.dateOrTag}
                  </p>
                  <blockquote className="mt-4 text-lg font-semibold leading-snug text-[#0B1F36]">
                    {item.quote}
                  </blockquote>
                </div>
                {item.context && (
                  <figcaption className="mt-6 border-t border-slate-200/80 pt-4 text-xs leading-relaxed text-slate-600">
                    {item.context}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
