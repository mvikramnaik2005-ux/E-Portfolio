import { Github, ExternalLink, FolderGit2, Layers } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Projects() {
  const { projects, personal } = portfolioData;

  return (
    <section id="projects" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects"
          subtitle="AI, Machine Learning, and Web Development projects. Repository links and stack details can be updated directly as repositories are published."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const repoHref = project.repoUrl || `${personal.github}?tab=repositories`;
            const hasDirectRepo = Boolean(project.repoUrl);
            const hasLiveDemo = Boolean(project.liveDemoUrl);

            return (
              <Reveal key={project.id} delay={index * 90}>
                <article className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between group">
                  <div>
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600/25 to-sky-500/20 border border-violet-500/30 flex items-center justify-center group-hover:scale-105 transition-transform">
                        <FolderGit2 className="w-6 h-6 text-sky-400" aria-hidden="true" />
                      </span>

                      {project.isPlaceholder && !hasDirectRepo && (
                        <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25">
                          Editable Placeholder
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-bold text-white leading-snug group-hover:text-sky-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[0.95rem] text-slate-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies Used */}
                    <div className="mt-5">
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-violet-400" aria-hidden="true" />
                        Technologies Used
                      </p>

                      {project.techStack && project.techStack.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-violet-500/10 text-violet-200 border border-violet-500/25"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="inline-block px-3 py-1 rounded-lg text-xs text-slate-400 border border-dashed border-slate-700 bg-slate-900/50">
                          Add technologies in portfolioData.js
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-7 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                    <a
                      href={repoHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-slate-800/90 hover:bg-violet-600 border border-slate-700 hover:border-violet-500 transition-all flex-1 min-w-[150px]"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      {hasDirectRepo ? 'GitHub Repository' : 'GitHub Repositories'}
                    </a>

                    {hasLiveDemo && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-sky-500 hover:opacity-95 transition-all flex-1 min-w-[130px]"
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* GitHub Profile Link */}
        <Reveal className="mt-10 text-center">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl glass-card hover:border-sky-400/50 text-sm font-semibold text-slate-200 hover:text-white transition-all"
          >
            <Github className="w-4 h-4 text-sky-400" aria-hidden="true" />
            Explore All Repositories on GitHub
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
