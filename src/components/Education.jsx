import { GraduationCap, Award, Building2, CheckCircle2, Clock } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          subtitle="Academic journey in Computer Science Engineering (AI & ML) and foundational pre-university studies."
        />

        <div className="relative space-y-8">
          {/* Vertical Timeline Line (Desktop/Tablet) */}
          <div
            className="hidden sm:block absolute left-7 top-6 bottom-6 w-px bg-gradient-to-b from-violet-500 via-indigo-500/60 to-sky-400/30"
            aria-hidden="true"
          />

          {education.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 100}>
              <div className="relative sm:pl-20">
                {/* Timeline Node */}
                <div
                  className={`hidden sm:flex absolute left-2 top-6 w-10 h-10 rounded-full items-center justify-center border ${
                    edu.isCurrent
                      ? 'bg-violet-600/25 border-violet-400 text-sky-300 shadow-lg shadow-violet-500/25'
                      : 'bg-slate-900 border-sky-500/40 text-sky-400'
                  }`}
                  aria-hidden="true"
                >
                  {edu.isCurrent ? (
                    <GraduationCap className="w-5 h-5" />
                  ) : (
                    <Award className="w-5 h-5" />
                  )}
                </div>

                {/* Education Card */}
                <article className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/25">
                      {edu.level}
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full ${
                        edu.isCurrent
                          ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {edu.isCurrent ? (
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {edu.degree}
                  </h3>

                  {edu.specialization && (
                    <p className="mt-1.5 text-base font-medium text-gradient">
                      {edu.specialization}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/80">
                    <div className="inline-flex items-center gap-2 text-slate-300 text-sm sm:text-base">
                      <Building2 className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
                      <span>{edu.institution}</span>
                    </div>

                    {edu.scoreLabel && edu.scoreValue && (
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-sky-500/30">
                        <span className="text-xs text-slate-400">{edu.scoreLabel}:</span>
                        <span className="text-sm font-bold text-sky-300">{edu.scoreValue}</span>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
