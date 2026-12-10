import { useState } from 'react';
import {
  Github,
  ExternalLink,
  FolderGit2,
  Layers,
  Sparkles,
  Database,
  CheckCircle2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

function ProjectCard({ project, personal, index }) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  const repoHref = project.repoUrl || `${personal.github}?tab=repositories`;
  const hasDirectRepo = Boolean(project.repoUrl);
  const showRepoButton = hasDirectRepo || project.isPlaceholder;
  const hasLiveDemo = Boolean(project.liveDemoUrl);
  const hasScreenshots = Array.isArray(project.screenshots) && project.screenshots.length > 0;
  const ProjectIcon = project.icon === 'Sparkles' ? Sparkles : FolderGit2;

  const activeShot = hasScreenshots
    ? project.screenshots[activeShotIndex] || project.screenshots[0]
    : null;

  return (
    <Reveal
      delay={index * 90}
      className={project.featured ? 'md:col-span-2 lg:col-span-3' : ''}
    >
      <article className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between group">
        <div
          className={
            project.featured && hasScreenshots
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-start'
              : ''
          }
        >
          {/* Main Project Details */}
          <div className={project.featured && hasScreenshots ? 'lg:col-span-7' : ''}>
            {/* Top Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600/25 to-sky-500/20 border border-violet-500/30 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                  <ProjectIcon className="w-6 h-6 text-sky-400" aria-hidden="true" />
                </span>

                {project.projectType && (
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/25">
                    {project.projectType}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {project.role && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/30">
                    <Database className="w-3.5 h-3.5" aria-hidden="true" />
                    Role: {project.role}
                  </span>
                )}

                {project.isPlaceholder && !hasDirectRepo && (
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25">
                    Editable Placeholder
                  </span>
                )}
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug group-hover:text-sky-300 transition-colors">
              {project.title}
            </h3>

            <p className="mt-3 text-sm sm:text-[0.95rem] text-slate-400 leading-relaxed">
              {project.description}
            </p>

            {/* Role / Contribution Highlight */}
            {project.contribution && (
              <div className="mt-4 p-3.5 rounded-xl bg-slate-900/75 border border-sky-500/25 flex items-start gap-3">
                <Database className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <span className="font-semibold text-white">{project.role}:</span>{' '}
                  {project.contribution}
                </p>
              </div>
            )}

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div className="mt-5">
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2.5">
                  Key Features
                </p>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-sky-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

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

          {/* Visual Preview (when screenshots are attached) */}
          {project.featured && hasScreenshots && activeShot && (
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950/70 shadow-lg">
                <img
                  src={activeShot.src}
                  alt={activeShot.alt}
                  loading="lazy"
                  className="w-full h-52 sm:h-64 lg:h-60 object-cover object-top"
                />
              </div>

              <div className="flex flex-wrap gap-2" role="tablist" aria-label={`${project.shortTitle || project.title} previews`}>
                {project.screenshots.map((shot, idx) => {
                  const isActive = idx === activeShotIndex;
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveShotIndex(idx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-violet-600 to-sky-500 text-white shadow-sm'
                          : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {shot.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-7 pt-5 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
          {showRepoButton && (
            <a
              href={repoHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-slate-800/90 hover:bg-violet-600 border border-slate-700 hover:border-violet-500 transition-all flex-1 min-w-[150px]"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              {hasDirectRepo ? 'GitHub Repository' : 'GitHub Repositories'}
            </a>
          )}

          {hasLiveDemo && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-sky-500 hover:opacity-95 shadow-md shadow-violet-600/20 transition-all ${
                showRepoButton ? 'flex-1 min-w-[130px]' : 'w-full sm:w-auto'
              }`}
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}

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
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              personal={personal}
              index={index}
            />
          ))}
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
