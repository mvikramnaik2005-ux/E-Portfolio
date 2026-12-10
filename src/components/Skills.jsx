import { useState } from 'react';
import {
  Terminal,
  Code2,
  FileCode2,
  Palette,
  Braces,
  BarChart3,
  BrainCircuit,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const ICON_MAP = {
  Terminal,
  Code2,
  FileCode2,
  Palette,
  Braces,
  BarChart3,
  BrainCircuit,
  Sparkles,
};

export default function Skills() {
  const { skills } = portfolioData;
  const categories = ['All', ...new Set(skills.map((skill) => skill.category))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? skills
      : skills.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Competencies"
          title="Technical Skills"
          subtitle="Programming languages, web technologies, and AI/Data Science foundations."
        />

        {/* Category Filter Pills */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-10"
          role="tablist"
          aria-label="Filter technical skills by category"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-sky-500 text-white shadow-md shadow-violet-600/25'
                    : 'glass-card text-slate-300 hover:text-white hover:border-violet-400/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredSkills.map((skill, idx) => {
            const Icon = ICON_MAP[skill.icon] || Code2;
            const hasExplicitLevel = typeof skill.level === 'number';
            const clampedLevel = hasExplicitLevel
              ? Math.max(0, Math.min(100, skill.level))
              : null;

            return (
              <Reveal key={skill.id} delay={idx * 50}>
                <article className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600/25 to-sky-500/20 border border-violet-500/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-sky-400" aria-hidden="true" />
                      </span>
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-900/80 text-slate-300 border border-slate-800">
                        {skill.category}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {skill.name}
                    </h3>
                  </div>

                  {/* Animated Progress Indicator */}
                  <div className="mt-5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">{skill.statusText}</span>
                      <span className="font-mono font-medium text-sky-300">
                        {hasExplicitLevel ? `${clampedLevel}%` : 'Editable'}
                      </span>
                    </div>

                    <div
                      className="h-2 w-full rounded-full bg-slate-900/90 border border-slate-800/90 overflow-hidden relative"
                      role="progressbar"
                      aria-label={`${skill.name} skill indicator`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={hasExplicitLevel ? clampedLevel : undefined}
                      aria-valuetext={
                        hasExplicitLevel ? `${clampedLevel}%` : `${skill.statusText} (percentage editable)`
                      }
                    >
                      {hasExplicitLevel ? (
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-sky-400 transition-all duration-700"
                          style={{ width: `${clampedLevel}%` }}
                        />
                      ) : (
                        <div className="h-full w-2/5 rounded-full bg-gradient-to-r from-violet-500/80 via-indigo-400 to-sky-400/90 animate-skill-shimmer" />
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Skill indicators avoid fabricated proficiency percentages and can be customized anytime in{' '}
          <code className="text-slate-400">src/data/portfolioData.js</code>.
        </p>
      </div>
    </section>
  );
}
