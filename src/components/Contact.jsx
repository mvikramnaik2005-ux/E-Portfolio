import { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  Copy,
  Check,
  AlertCircle,
  CheckCircle2,
  Info,
  Loader2,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { personal, contactConfig } = portfolioData;
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copiedField, setCopiedField] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null); // { type: 'success' | 'fallback' | 'error', text: string }

  const hasFormspree = Boolean(contactConfig.formspreeEndpoint);
  const hasWeb3Forms = Boolean(contactConfig.web3formsAccessKey);
  const isApiConfigured = hasFormspree || hasWeb3Forms;

  const handleCopy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(key);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; ignore silently
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const buildMailtoUrl = () => {
    const body = `Hi Vikram,\n\n${form.message.trim()}\n\n---\nFrom: ${form.name.trim()} (${form.email.trim()})`;
    return `mailto:${personal.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitState(null);
    if (!validate()) return;

    if (!isApiConfigured) {
      // Honest fallback: never pretend an unconfigured form sent via API
      window.location.href = buildMailtoUrl();
      setSubmitState({
        type: 'fallback',
        text: `Direct web submission is not configured yet. Your email client was opened with a pre-filled message to ${personal.email}. See README.md to enable Formspree or Web3Forms.`,
      });
      return;
    }

    setSubmitting(true);
    try {
      let response;
      if (hasFormspree) {
        response = await fetch(contactConfig.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
      } else {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: contactConfig.web3formsAccessKey,
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });
      }

      if (!response.ok) {
        throw new Error('Failed to deliver message');
      }

      setForm(INITIAL_FORM);
      setSubmitState({
        type: 'success',
        text: 'Thank you! Your message has been sent successfully.',
      });
    } catch {
      setSubmitState({
        type: 'error',
        text: `Unable to send via the form service right now. You can still email ${personal.email} directly.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const contactItems = [
    {
      key: 'email',
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: Mail,
      copyValue: personal.email,
      external: false,
    },
    {
      key: 'mobile',
      label: 'Mobile',
      value: personal.mobile,
      href: personal.mobileHref,
      icon: Phone,
      copyValue: personal.mobile,
      external: false,
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/m-vikram-naik-703534399',
      href: personal.linkedin,
      icon: Linkedin,
      copyValue: null,
      external: true,
    },
    {
      key: 'github',
      label: 'GitHub',
      value: 'github.com/mvikramnaik2005-ux',
      href: personal.github,
      icon: Github,
      copyValue: null,
      external: true,
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle="Open to internships, collaborative AI/ML projects, and software engineering opportunities."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information Cards */}
          <div className="lg:col-span-5 space-y-4">
            {contactItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.key} delay={idx * 60}>
                  <div className="glass-card glass-card-hover rounded-2xl p-5 flex items-center justify-between gap-3">
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 min-w-0 flex-1 group"
                    >
                      <span className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600/25 to-sky-500/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-sky-400" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                          {item.label}
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-white truncate group-hover:text-sky-300 transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </a>

                    {item.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.copyValue, item.key)}
                        aria-label={`Copy ${item.label}`}
                        title={`Copy ${item.label}`}
                        className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800 transition-colors cursor-pointer shrink-0"
                      >
                        {copiedField === item.key ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7" delay={120}>
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Send a Message
                </h3>
                {!isApiConfigured && (
                  <div className="mt-3 flex items-start gap-2.5 p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/25 text-xs sm:text-sm text-sky-200">
                    <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      Form backend (Formspree / Web3Forms) is not configured yet. Submitting this form will open your email client addressed to{' '}
                      <span className="font-semibold text-white">{personal.email}</span>. See{' '}
                      <code className="text-violet-300">README.md</code> for 1-minute API setup.
                    </p>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-300 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-300 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-slate-300 mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity / Project collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700/80 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-colors resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                {submitState && (
                  <div
                    role="status"
                    className={`flex items-start gap-2.5 p-3.5 rounded-xl text-sm border ${
                      submitState.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : submitState.type === 'fallback'
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    }`}
                  >
                    {submitState.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <p>{submitState.text}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 hover:from-violet-500 hover:to-sky-400 shadow-lg shadow-violet-600/25 transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
