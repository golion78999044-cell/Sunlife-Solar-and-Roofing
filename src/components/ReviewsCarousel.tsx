import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BUSINESS_INFO, VERIFIED_REVIEWS } from '../data/sunlifeData';

export function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((idx) => (idx === 0 ? VERIFIED_REVIEWS.length - 1 : idx - 1));
  };

  const next = () => {
    setActiveIndex((idx) => (idx === VERIFIED_REVIEWS.length - 1 ? 0 : idx + 1));
  };

  const current = VERIFIED_REVIEWS[activeIndex];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-medium text-[#10B981]">
            {BUSINESS_INFO.rating} ★ Rating · {BUSINESS_INFO.reviewCount} Verified Google Reviews
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Trusted by Orange County homeowners
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Featured Carousel Spotlight */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid gap-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-8">
              <div className="flex items-center gap-1 text-[#F59E0B]" aria-label="5 out of 5 stars">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">
                “{current.quote}”
              </blockquote>
              <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">{current.author}</span>
                <span aria-hidden="true">·</span>
                <span>{current.neighborhood}</span>
                <span aria-hidden="true">·</span>
                <span>{current.dateLabel}</span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="text-xs font-medium text-slate-500">Completed Scope</p>
              <p className="mt-1 font-display text-base font-semibold text-slate-900">
                {current.projectLabel}
              </p>
              <p className="mt-5 text-xs font-medium text-slate-500">Verified Outcome</p>
              <p className="mt-1 font-mono text-base font-semibold text-[#059669]">
                {current.outcome}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Review Selector Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {VERIFIED_REVIEWS.map((review, index) => {
          const active = index === activeIndex;
          return (
            <button
              key={review.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`rounded-xl border p-4 text-left transition-all duration-150 ${
                active
                  ? 'border-[#F59E0B] bg-white shadow-sm'
                  : 'border-slate-200/80 bg-slate-50 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <p className="text-sm font-semibold text-slate-900 truncate">{review.author}</p>
              <p className="mt-0.5 text-xs text-slate-500 truncate">{review.neighborhood}</p>
              <p className="mt-2 font-mono text-xs font-medium text-[#059669] truncate">
                {review.outcome}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
