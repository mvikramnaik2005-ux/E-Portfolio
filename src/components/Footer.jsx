import { ArrowUp, Github, Linkedin, Mail, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const QUICK_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#interests', label: 'Interests' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const { personal } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#040612]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/70">
          {/* Brand */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-white" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display font-bold text-white tracking-wide">
                {personal.displayName}
              </p>
              <p className="text-xs text-slate-400">
                {personal.role}
              </p>
            </div>
          </div>

          {/* Quick Nav */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs sm:text-sm text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials + Back to top */}
          <div className="flex items-center gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-violet-400/50 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-sky-400/50 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Send Email"
              className="p-2.5 rounded-xl glass-card text-slate-300 hover:text-white hover:border-indigo-400/50 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="p-2.5 rounded-xl bg-violet-600/20 border border-violet-500/35 text-sky-300 hover:bg-violet-600/35 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>&copy; {currentYear} {personal.displayName}. All rights reserved.</p>
          <p>Built with React, Vite &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
