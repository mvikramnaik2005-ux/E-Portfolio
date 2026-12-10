import { Brain, Compass, PlayCircle, Code, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const INTEREST_ICONS = {
  Brain,
  Compass,
  PlayCircle,
  Code,
  Trophy,
};

export default function Interests() {
  const { interests } = portfolioData;

  return (
    <section id="interests" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Beyond Academics"
          title="My Interests"
          subtitle="Areas that keep me curious, sharp, and energized both in technology and outdoors."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {interests.map((interest, idx) => {
            const Icon = INTEREST_ICONS[interest.icon] || Brain;
            return (
              <Reveal key={interest.id} delay={idx * 70}>
                <article className="glass-card glass-card-hover rounded-2xl p-6 h-full flex items-start gap-4">
                  <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600/25 to-sky-500/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-sky-400" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                      {interest.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                      {interest.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
