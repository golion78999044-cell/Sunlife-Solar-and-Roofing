import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MapPin, X } from 'lucide-react';
import { PORTFOLIO_PROJECTS, type ProjectCaseStudy } from '../data/sunlifeData';
import { ResilientImage } from '../components/ResilientImage';
import type { PageRoute } from '../components/Layout';

interface ProjectsPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES = [
  'All',
  'Solar + Roof Bundle',
  'NEM 3.0 Battery Storage',
  'Tile & Shingle Replacement',
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const filtered =
    filter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <div>
      {/* Dark Page Header */}
      <section className="bg-[#0B1120] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-medium text-[#10B981]">
            Orange County Portfolio · Irvine, Newport Beach, Tustin &amp; Laguna Niguel
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Recent residential solar &amp; roofing installations
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Explore real system sizes, annual SCE and SDG&amp;E utility savings, and architectural roof finishes across
            Orange County neighborhoods.
          </p>
        </div>
      </section>

      {/* Filter Bar & Portfolio Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center gap-2 rounded-xl bg-slate-200/70 p-1.5 w-fit max-w-full">
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  active
                    ? 'bg-[#0B1120] text-white shadow-sm'
                    : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedProject(project)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:border-slate-300 hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                  <ResilientImage
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    fallbackTitle={project.title}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                      <span>
                        {project.neighborhood}, {project.city}
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-xl font-bold text-slate-900">
                      {project.title}
                    </h2>
                    <p className="mt-1.5 text-xs font-medium text-slate-500">{project.category}</p>
                  </div>

                  <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-xs">
                    <div>
                      <dt className="text-slate-500">System</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-slate-900">{project.systemKw}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Savings</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-[#059669]">{project.annualSavings}</dd>
                    </div>
                    <div>
                      <dt className="text-slate-500">Time</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-slate-900">{project.completionTime}</dd>
                    </div>
                  </dl>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1120]/80 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#0B1120]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#0B1120]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                <ResilientImage
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="h-full w-full object-cover"
                  fallbackTitle={selectedProject.title}
                  loading="eager"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {selectedProject.neighborhood}, {selectedProject.city}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedProject.utility}</span>
                </div>

                <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                  {selectedProject.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {selectedProject.summary}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-4">
                  <div>
                    <dt className="text-xs text-slate-500">System Size</dt>
                    <dd className="mt-1 font-mono text-base font-bold text-slate-900">
                      {selectedProject.systemKw}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Battery Storage</dt>
                    <dd className="mt-1 font-mono text-sm font-bold text-slate-900">
                      {selectedProject.batteryStorage}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Est. Annual Savings</dt>
                    <dd className="mt-1 font-mono text-base font-bold text-[#059669]">
                      {selectedProject.annualSavings}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Completion Time</dt>
                    <dd className="mt-1 font-mono text-base font-bold text-slate-900">
                      {selectedProject.completionTime}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">Roof System:</span> {selectedProject.roofSystem}
                </p>

                <ul className="mt-4 space-y-2">
                  {selectedProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      onNavigate('/estimator');
                    }}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#0F172A] transition-colors hover:bg-[#D97706]"
                  >
                    Estimate a Similar System
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      onNavigate('/contact');
                    }}
                    className="whitespace-nowrap rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
                  >
                    Book Free Drone Audit
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
