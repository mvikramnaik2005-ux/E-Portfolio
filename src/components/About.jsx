import { GraduationCap, Target, Sparkles, UserCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const HIGHLIGHT_ICONS = [Sparkles, GraduationCap, UserCheck, Target];

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Introduction"
          title={about.heading}
          subtitle={about.tagline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Narrative Card */}
          <Reveal className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-center space-y-4">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-slate-300 text-base sm:text-[1.05rem] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Key Highlights */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <Reveal key={item.label} delay={idx * 70}>
                  <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4">
                    <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600/25 to-sky-500/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-sky-400" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                        {item.label}
                      </p>
                      <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
