import { useState } from 'react';
import {
  Award,
  BadgeCheck,
  Clock,
  ExternalLink,
  Image as ImageIcon,
  PencilLine,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

export default function Certificates() {
  const { certificates } = portfolioData;
  const [previewCert, setPreviewCert] = useState(null);

  return (
    <section id="certificates" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Learning"
          title="Certificates & Achievements"
          subtitle="Verified credentials appear once their official link or certificate image is attached; other entries remain ready to customize."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificates.map((cert, index) => {
            const hasCredential = Boolean(cert.certificateUrl || cert.certificateImage);
            const isIbm = cert.id === 'ibm-python-ds';

            return (
              <Reveal key={cert.id} delay={index * 90}>
                <article className="glass-card glass-card-hover rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600/25 to-sky-500/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                        {hasCredential ? (
                          <BadgeCheck className="w-6 h-6 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Award className="w-6 h-6 text-sky-400" aria-hidden="true" />
                        )}
                      </span>

                      {hasCredential ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          Verified Certificate
                        </span>
                      ) : isIbm ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          Link / Image Pending
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-300 border border-violet-500/25">
                          <PencilLine className="w-3.5 h-3.5" aria-hidden="true" />
                          Editable Entry
                        </span>
                      )}
                    </div>

                    <p className="text-xs uppercase tracking-wider text-sky-400 font-semibold">
                      {cert.category}
                    </p>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-white leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium text-slate-400">
                      Issuer: <span className="text-slate-200">{cert.issuer}</span>
                    </p>
                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  {/* Action / Status Footer */}
                  <div className="mt-6 pt-4 border-t border-slate-800/80">
                    {cert.certificateUrl && (
                      <a
                        href={cert.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-sky-500 hover:opacity-95 transition-opacity"
                      >
                        View Verified Credential
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}

                    {!cert.certificateUrl && cert.certificateImage && (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-violet-600 to-sky-500 hover:opacity-95 transition-opacity cursor-pointer"
                      >
                        <ImageIcon className="w-4 h-4" aria-hidden="true" />
                        View Certificate Image
                      </button>
                    )}

                    {!hasCredential && (
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {isIbm
                          ? 'Add official URL or image path in src/data/portfolioData.js to display as Verified.'
                          : 'Edit issuer, description, or link in src/data/portfolioData.js.'}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Certificate Image Lightbox */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCert.title} preview`}
        >
          <div className="glass-card max-w-3xl w-full rounded-2xl p-4 sm:p-6 border border-violet-500/30">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-lg font-bold text-white">{previewCert.title}</h3>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={previewCert.certificateImage}
              alt={previewCert.title}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-slate-900"
            />
          </div>
        </div>
      )}
    </section>
  );
}
