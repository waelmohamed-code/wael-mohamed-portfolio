import { ArrowUpRight, Check, Copy, Mail, Moon, Sun } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoHref,
  hasValidationErrors,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type ThemeMode,
} from '../utils/portfolio';

interface ContactFooterProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

interface CopyItem {
  id: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

const CONTACT_ITEMS: CopyItem[] = [
  {
    id: 'email',
    label: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: PROFILE.phone,
    href: `tel:${PROFILE.phone}`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: PROFILE.linkedinUrl,
    href: PROFILE.linkedinUrl,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: PROFILE.githubUrl,
    href: PROFILE.githubUrl,
    external: true,
  },
];

export function ContactFooter({ theme, onToggleTheme }: ContactFooterProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyErrorId, setCopyErrorId] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  const handleCopy = async (item: CopyItem) => {
    setCopyErrorId(null);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(item.value);
      } else {
        const helper = document.createElement('textarea');
        helper.value = item.value;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(helper);
        if (!ok) throw new Error('Copy unavailable');
      }
      setCopiedId(item.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === item.id ? null : current));
      }, 2200);
    } catch {
      setCopyErrorId(item.id);
    }
  };

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedHref) {
      setSubmittedHref(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setSubmittedHref(null);
      return;
    }

    setErrors({});
    const mailtoHref = buildMailtoHref(formValues, PROFILE.email);
    setSubmittedHref(mailtoHref);
  };

  const handleResetForm = () => {
    setFormValues({ name: '', email: '', message: '' });
    setErrors({});
    setSubmittedHref(null);
  };

  return (
    <>
      <section
        id="contact"
        className="bg-white py-16 sm:py-20 dark:bg-[#0F172A]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left column: Direct contact & copy controls */}
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
                Contact
              </h2>
              <p className="mt-2.5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Open to Junior Software Tester and QA Engineer opportunities in Egypt or the Gulf (on-site or remote).
              </p>

              <ul className="mt-8 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                {CONTACT_ITEMS.map((item) => {
                  const isCopied = copiedId === item.id;
                  const hasCopyError = copyErrorId === item.id;
                  return (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-4"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {item.label}
                        </p>
                        <a
                          href={item.href}
                          target={item.external ? '_blank' : undefined}
                          rel={item.external ? 'noopener noreferrer' : undefined}
                          className="mt-0.5 inline-flex max-w-full items-center gap-1 font-mono text-xs text-slate-900 hover:text-cyan-800 hover:underline sm:text-sm dark:text-slate-100 dark:hover:text-cyan-300"
                        >
                          <span className="truncate">{item.value}</span>
                          {item.external && (
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          )}
                        </a>
                        {hasCopyError && (
                          <p className="mt-1 text-xs text-rose-700 dark:text-rose-400">
                            Clipboard blocked. Please copy the link manually.
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => void handleCopy(item)}
                        aria-label={`Copy ${item.label}`}
                        className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${
                          isCopied
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111C31] dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right column: Validated contact form with mailto fallback */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 dark:border-slate-800 dark:bg-[#111C31]">
                <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Validated inquiry form that prepares a pre-filled email draft to {PROFILE.email}.
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formValues.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors dark:bg-[#0B1120] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                          errors.name
                            ? 'border-rose-600 dark:border-rose-400'
                            : 'border-slate-300 focus:border-cyan-700 dark:border-slate-700 dark:focus:border-cyan-400'
                        }`}
                        placeholder="Your full name"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formValues.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors dark:bg-[#0B1120] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                          errors.email
                            ? 'border-rose-600 dark:border-rose-400'
                            : 'border-slate-300 focus:border-cyan-700 dark:border-slate-700 dark:focus:border-cyan-400'
                        }`}
                        placeholder="you@company.com"
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={formValues.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors dark:bg-[#0B1120] dark:text-slate-100 dark:placeholder:text-slate-500 ${
                        errors.message
                          ? 'border-rose-600 dark:border-rose-400'
                          : 'border-slate-300 focus:border-cyan-700 dark:border-slate-700 dark:focus:border-cyan-400'
                      }`}
                      placeholder="Share details about the QA role, team, or interview availability."
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-700 dark:text-rose-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-cyan-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                    >
                      Prepare Email Message
                    </button>

                    {(formValues.name || formValues.email || formValues.message || submittedHref) && (
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  {submittedHref && (
                    <div
                      role="status"
                      className="mt-4 rounded-lg border border-emerald-600/40 bg-emerald-50 p-4 dark:border-emerald-500/40 dark:bg-emerald-950/40"
                    >
                      <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                        Message validated and ready to send.
                      </p>
                      <p className="mt-1 text-sm text-emerald-800 dark:text-emerald-300">
                        Open your email app below to send the pre-filled message directly to {PROFILE.email}.
                      </p>
                      <a
                        href={submittedHref}
                        className="mt-3 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 dark:bg-emerald-500 dark:text-slate-950 dark:hover:bg-emerald-400"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        Open in Email App
                      </a>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 py-8 dark:border-slate-800 dark:bg-[#0B1120]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="space-y-0.5">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
              © 2026 {PROFILE.displayName}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {PROFILE.fullName} · {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap transition-colors duration-150 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111C31] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  Light Mode
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-slate-700" aria-hidden="true" />
                  Dark Mode
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
