import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center';

  return (
    <Reveal className={`flex flex-col ${alignment} mb-12 md:mb-14`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium tracking-wider uppercase bg-violet-500/10 text-violet-300 border border-violet-500/25 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-slate-400 text-base sm:text-lg max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
      <div
        className="mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-sky-400"
        aria-hidden="true"
      />
    </Reveal>
  );
}
