import { useRef, useState } from 'react';
import {
  ArrowRight,
  Download,
  Mail,
  Github,
  Linkedin,
  MapPin,
  Upload,
  X,
  FileText,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;
  const fileInputRef = useRef(null);
  const [previewPhoto, setPreviewPhoto] = useState(null);
  const [showResumeModal, setShowResumeModal] = useState(false);

  const activePhoto = previewPhoto || personal.profileImage;

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResumeClick = (e) => {
    if (!personal.resumeUrl) {
      e.preventDefault();
      setShowResumeModal(true);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 md:pt-28 md:pb-24 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-violet-600/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-sky-500/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card border-violet-500/30 text-xs sm:text-sm font-medium text-sky-300">
              <Sparkles className="w-4 h-4 text-violet-400" aria-hidden="true" />
              <span>{personal.availabilityBadge}</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                {personal.heroGreeting.replace('M Vikram Naik', '')}
                <span className="text-gradient">M Vikram Naik</span>
              </h1>
              <p className="text-xl sm:text-2xl lg:text-[1.65rem] font-semibold text-slate-200">
                {personal.heroSubtitle}
              </p>
              <p className="text-sm sm:text-base font-medium text-violet-300/90">
                {personal.role}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personal.heroIntro}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 hover:from-violet-500 hover:to-sky-400 shadow-lg shadow-violet-600/25 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={personal.resumeUrl || '#resume'}
                download={personal.resumeUrl ? true : undefined}
                onClick={handleResumeClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-100 glass-card hover:border-sky-400/50 hover:bg-slate-800/70 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Download className="w-4 h-4 text-sky-400" aria-hidden="true" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-violet-200 border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/20 hover:border-violet-400/60 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            {/* Quick Socials & Location */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sky-400" aria-hidden="true" />
                {personal.location}
              </span>
              <span className="text-slate-700" aria-hidden="true">•</span>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-violet-400" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-sky-400" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-indigo-400" aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          {/* Right Profile Image Placeholder */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative group w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center animate-float-slow">
              {/* Outer Gradient Ring */}
              <div
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-500 to-sky-400 p-[3px] shadow-2xl shadow-violet-600/25"
                aria-hidden="true"
              >
                <div className="w-full h-full rounded-full bg-[#050816]" />
              </div>

              {/* Subtle Decorative Orbit Ring */}
              <div
                className="absolute -inset-3 rounded-full border border-dashed border-sky-400/25 pointer-events-none"
                aria-hidden="true"
              />

              {/* Avatar / Photo Container */}
              <div
                className={`relative z-10 w-[calc(100%-16px)] h-[calc(100%-16px)] rounded-full overflow-hidden glass-card flex flex-col items-center justify-center text-center ${
                  activePhoto ? 'p-0' : 'p-6'
                }`}
              >
                {activePhoto ? (
                  <img
                    src={activePhoto}
                    alt={`${personal.name} profile photograph`}
                    className="w-full h-full object-cover object-top rounded-full"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-gradient-to-br from-violet-600/30 to-sky-500/30 border border-violet-400/40 flex items-center justify-center shadow-inner">
                      <span className="font-display font-extrabold text-3xl sm:text-4xl text-gradient">
                        {personal.initials}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-200">
                        Profile Photo Placeholder
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5 max-w-[180px]">
                        Add <code className="text-sky-300">public/profile.jpg</code> or preview below
                      </p>
                    </div>
                  </div>
                )}

                {/* Hover / Quick Upload Controls */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  aria-label="Preview your own profile photograph"
                />
              </div>
            </div>

            {/* Easy Local Photo Preview Bar (only shown when profileImage is not configured) */}
            {!personal.profileImage && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium glass-card text-slate-300 hover:text-white hover:border-violet-400/50 transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                  {previewPhoto ? 'Change Preview Photo' : 'Upload Photo Preview'}
                </button>
                {previewPhoto && (
                  <button
                    type="button"
                    onClick={() => setPreviewPhoto(null)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium glass-card text-slate-400 hover:text-white transition-colors cursor-pointer"
                    title="Reset to placeholder"
                  >
                    <RotateCcw className="w-3 h-3" aria-hidden="true" />
                    Reset
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Resume Setup Modal (only shown when resumeUrl is not configured yet) */}
      {showResumeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <div className="glass-card max-w-md w-full rounded-2xl p-6 border border-violet-500/30 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-sky-400" aria-hidden="true" />
                </span>
                <div>
                  <h3 id="resume-modal-title" className="text-lg font-bold text-white">
                    Resume PDF Not Linked Yet
                  </h3>
                  <p className="text-xs text-slate-400">Easy 2-step setup</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                aria-label="Close resume dialog"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              No placeholder or fabricated resume is included. To enable instant one-click PDF download:
            </p>
            <ol className="text-sm text-slate-300 space-y-2 list-decimal list-inside bg-slate-900/70 rounded-xl p-4 border border-slate-800">
              <li>
                Save your PDF in <code className="text-sky-300">public/Vikram_Naik_Resume.pdf</code>
              </li>
              <li>
                Set <code className="text-violet-300">resumeUrl: &apos;/Vikram_Naik_Resume.pdf&apos;</code> in{' '}
                <code className="text-sky-300">src/data/portfolioData.js</code>
              </li>
            </ol>

            <div className="flex justify-end gap-3 pt-1">
              <a
                href="#contact"
                onClick={() => setShowResumeModal(false)}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-sky-500 hover:opacity-95"
              >
                Request via Contact
              </a>
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white bg-slate-800/80"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
