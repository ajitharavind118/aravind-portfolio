import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';

interface ContactSectionProps {
  onOpenResume: () => void;
  onNotify: (message: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenResume,
  onNotify,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmitAtRef = useRef<number>(0);

  const [resumePdfExists, setResumePdfExists] = useState<boolean | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });

  useEffect(() => {
    let active = true;
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        setResumePdfExists(res.ok && contentType.toLowerCase().includes('application/pdf'));
      })
      .catch(() => {
        if (active) setResumePdfExists(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      onNotify(`${label} copied to clipboard.`);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onNotify(`${label}: ${value}`);
    }
  };

  const handleResumeAction = () => {
    if (resumePdfExists) {
      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = 'ARAVIND_R_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    onNotify(
      'Resume PDF is not uploaded yet (place your file at public/resume.pdf). Showing verified profile summary instead.'
    );
    onOpenResume();
  };

  const validate = (formValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const nameTrim = formValues.name.trim();
    const emailTrim = formValues.email.trim();
    const subjectTrim = formValues.subject.trim();
    const messageTrim = formValues.message.trim();

    if (!nameTrim) {
      nextErrors.name = 'Please enter your name.';
    } else if (nameTrim.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!emailTrim) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(emailTrim)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!subjectTrim) {
      nextErrors.subject = 'Please enter a subject.';
    } else if (subjectTrim.length < 3) {
      nextErrors.subject = 'Subject must be at least 3 characters.';
    }

    if (!messageTrim) {
      nextErrors.message = 'Please write your message.';
    } else if (messageTrim.length < 10) {
      nextErrors.message = 'Please include a few more details (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'honeypot' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status === 'success' || submitState.status === 'error') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (values.honeypot.trim() !== '') {
      return;
    }

    const now = Date.now();
    if (now - mountedAtRef.current < 1500) {
      setSubmitState({
        status: 'error',
        message: 'Please take a moment to review your message before sending.',
      });
      return;
    }
    if (now - lastSubmitAtRef.current < 8000 && submitState.status === 'success') {
      setSubmitState({
        status: 'error',
        message:
          'Your previous message was just sent. Please wait a few seconds before sending another.',
      });
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch(CONTACT_INFO.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: `Portfolio Inquiry: ${values.subject.trim()}`,
          _replyto: values.email.trim(),
          _template: 'table',
          _honey: values.honeypot,
        }),
      });

      let payload: { success?: boolean | string; message?: string } = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      const accepted =
        response.ok && (payload.success === true || payload.success === 'true');

      if (!accepted) {
        const serverMsg =
          payload.message ||
          `Delivery service returned status ${response.status}. Please use the direct email option below.`;
        setSubmitState({
          status: 'error',
          message: serverMsg,
        });
        return;
      }

      lastSubmitAtRef.current = Date.now();
      setSubmitState({
        status: 'success',
        message: `Thank you, ${values.name.trim()}. Your message has been delivered to ${CONTACT_INFO.personalEmail}.`,
      });
      setValues({
        name: '',
        email: '',
        subject: '',
        message: '',
        honeypot: '',
      });
      setErrors({});
    } catch {
      setSubmitState({
        status: 'error',
        message:
          'Unable to reach the email delivery service right now. Please check your connection or send directly via your email client below.',
      });
    }
  };

  const mailtoFallbackHref = `mailto:${CONTACT_INFO.personalEmail}?subject=${encodeURIComponent(
    values.subject.trim() || 'Portfolio Collaboration Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[#E5E5E5] bg-white py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#D50000] uppercase">
            08 / COLLABORATE
          </p>

          <p className="font-heading mt-3 text-xs font-semibold tracking-[0.22em] text-[#666666] uppercase sm:text-sm">
            GET IN TOUCH
          </p>

          <h2
            id="contact-heading"
            className="font-heading mt-1.5 text-3xl font-bold tracking-tight text-[#111111] uppercase sm:text-4xl lg:text-[2.75rem]"
          >
            Let&apos;s Build Something Revolutionary
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#292929] sm:text-base">
            Have an exciting idea, a project to discuss, or an opportunity to collaborate?
            I&apos;m always interested in connecting with people who are passionate about
            technology, innovation, and creativity. Let&apos;s build something meaningful
            together.
          </p>

          {/* Availability Badges */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {CONTACT_INFO.availabilityBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-2 rounded-full border border-[#E5E5E5] bg-[#F5F5F5] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#111111]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D50000]" aria-hidden="true" />
                <span>{badge}</span>
              </span>
            ))}
          </div>
        </motion.div>

        {/* Responsive Two-Column Layout */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Contact Details, Profile Cards, Direct Actions */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="space-y-3">
              {/* Personal Email */}
              <div className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E5E5E5] bg-[#F5F5F5]/65 p-4 transition-all duration-200 hover:border-[#D50000]/45 hover:bg-white hover:shadow-[0_10px_28px_rgba(213,0,0,0.06)]">
                <a
                  href={`mailto:${CONTACT_INFO.personalEmail}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5 focus:outline-none"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#D50000] transition-colors group-hover:border-[#D50000] group-hover:bg-[#D50000] group-hover:text-white">
                    <Mail className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#D50000] uppercase">
                      PERSONAL EMAIL
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[#111111] group-hover:text-[#D50000]">
                      {CONTACT_INFO.personalEmail}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('Personal Email', CONTACT_INFO.personalEmail)}
                  aria-label="Copy personal email"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E5] bg-white text-[#666666] transition-colors hover:border-[#D50000]/45 hover:text-[#D50000]"
                >
                  {copiedField === 'Personal Email' ? (
                    <Check className="h-3.5 w-3.5 text-[#D50000]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* College Email */}
              <div className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E5E5E5] bg-[#F5F5F5]/65 p-4 transition-all duration-200 hover:border-[#D50000]/45 hover:bg-white hover:shadow-[0_10px_28px_rgba(213,0,0,0.06)]">
                <a
                  href={`mailto:${CONTACT_INFO.collegeEmail}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5 focus:outline-none"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#D50000] transition-colors group-hover:border-[#D50000] group-hover:bg-[#D50000] group-hover:text-white">
                    <GraduationCap className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#D50000] uppercase">
                      COLLEGE EMAIL
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[#111111] group-hover:text-[#D50000]">
                      {CONTACT_INFO.collegeEmail}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('College Email', CONTACT_INFO.collegeEmail)}
                  aria-label="Copy college email"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E5] bg-white text-[#666666] transition-colors hover:border-[#D50000]/45 hover:text-[#D50000]"
                >
                  {copiedField === 'College Email' ? (
                    <Check className="h-3.5 w-3.5 text-[#D50000]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Phone Number */}
              <div className="group flex items-center justify-between gap-3 rounded-2xl border border-[#E5E5E5] bg-[#F5F5F5]/65 p-4 transition-all duration-200 hover:border-[#D50000]/45 hover:bg-white hover:shadow-[0_10px_28px_rgba(213,0,0,0.06)]">
                <a
                  href={`tel:${CONTACT_INFO.phoneHref}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5 focus:outline-none"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#D50000] transition-colors group-hover:border-[#D50000] group-hover:bg-[#D50000] group-hover:text-white">
                    <Phone className="h-[18px] w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#D50000] uppercase">
                      PHONE NUMBER
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-[#111111] group-hover:text-[#D50000]">
                      {CONTACT_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('Phone Number', CONTACT_INFO.phoneDisplay)}
                  aria-label="Copy phone number"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E5E5] bg-white text-[#666666] transition-colors hover:border-[#D50000]/45 hover:text-[#D50000]"
                >
                  {copiedField === 'Phone Number' ? (
                    <Check className="h-3.5 w-3.5 text-[#D50000]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3.5 rounded-2xl border border-[#E5E5E5] bg-[#F5F5F5]/65 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5E5E5] bg-white text-[#D50000]">
                  <MapPin className="h-[18px] w-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#D50000] uppercase">
                    LOCATION
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111111]">
                    {CONTACT_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* LinkedIn Profile Preview Card */}
            <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-[0_10px_30px_rgba(17,17,17,0.04)] transition-all duration-200 hover:border-[#D50000]/40 hover:shadow-[0_16px_36px_rgba(213,0,0,0.08)]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0">
                    <img
                      src="/images/aravind-profile.jpg"
                      alt="Aravind R LinkedIn Profile"
                      className="h-12 w-12 rounded-full border border-[#E5E5E5] object-cover object-top"
                    />
                    <span className="absolute -right-0.5 -bottom-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#D50000] text-white">
                      <Linkedin className="h-2.5 w-2.5" />
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#111111]">
                      {CONTACT_INFO.fullName}
                    </h3>
                    <p className="text-xs font-medium leading-snug text-[#D50000]">
                      {CONTACT_INFO.linkedinTitle}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#F5F5F5] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#111111]">
                  LinkedIn
                </span>
              </div>

              <div className="mt-4 space-y-1.5 border-t border-[#F5F5F5] pt-3.5 text-xs text-[#666666]">
                <p className="flex items-center gap-2">
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-[#D50000]" />
                  <span>
                    {CONTACT_INFO.college} — {CONTACT_INFO.department}
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D50000]" />
                  <span>{CONTACT_INFO.shortLocation}</span>
                </p>
              </div>

              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-button mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#111111]/15 bg-[#F5F5F5] px-4 py-2.5 text-xs font-semibold text-[#111111] transition-all duration-200 hover:border-[#D50000] hover:bg-[#D50000] hover:text-white"
              >
                <span>VIEW LINKEDIN PROFILE</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* GitHub Profile Preview Card */}
            <div className="rounded-2xl border border-[#E5E5E5] bg-white p-5 shadow-[0_10px_30px_rgba(17,17,17,0.04)] transition-all duration-200 hover:border-[#D50000]/40 hover:shadow-[0_16px_36px_rgba(213,0,0,0.08)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#111111] text-white">
                    <Github className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#D50000] uppercase">
                      GitHub
                    </p>
                    <h3 className="font-heading text-base font-bold text-[#111111]">
                      @{CONTACT_INFO.githubUsername}
                    </h3>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#666666]" />
              </div>

              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-button mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-2.5 text-xs font-semibold text-[#111111] transition-all duration-200 hover:border-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <span>VIEW GITHUB PROFILE</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* WhatsApp & Full Resume Action Buttons */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-button inline-flex items-center justify-center gap-2 rounded-xl bg-[#D50000] px-4 py-3.5 text-xs font-semibold text-white shadow-[0_8px_22px_rgba(213,0,0,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF2020] hover:shadow-[0_12px_28px_rgba(255,32,32,0.3)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>CHAT ON WHATSAPP</span>
              </a>

              <button
                type="button"
                onClick={handleResumeAction}
                className="font-button inline-flex items-center justify-center gap-2 rounded-xl border border-[#111111]/20 bg-white px-4 py-3.5 text-xs font-semibold text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D50000] hover:bg-[#F5F5F5] hover:text-[#D50000]"
              >
                <Download className="h-4 w-4 text-[#D50000]" />
                <span>DOWNLOAD FULL RESUME</span>
              </button>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Professional Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-[#E5E5E5] bg-white p-6 shadow-[0_18px_50px_rgba(17,17,17,0.05)] sm:p-8 lg:p-10">
              <div className="border-b border-[#F5F5F5] pb-5">
                <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#D50000] uppercase">
                  Direct Message
                </p>
                <h3 className="font-heading mt-1.5 text-xl font-bold text-[#111111] sm:text-2xl">
                  Send a Project or Collaboration Inquiry
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#666666] sm:text-sm">
                  Messages are dispatched directly to{' '}
                  <span className="font-medium text-[#111111]">
                    {CONTACT_INFO.personalEmail}
                  </span>
                  .
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="pointer-events-none absolute -left-[9999px] opacity-0" aria-hidden="true">
                  <label htmlFor="contact-company-website">Website</label>
                  <input
                    id="contact-company-website"
                    name="_honey"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.honeypot}
                    onChange={(e) => handleChange('honeypot', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] font-semibold tracking-[0.16em] text-[#111111] uppercase"
                    >
                      YOUR NAME <span className="text-[#D50000]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Enter your name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#F5F5F5]/65 px-4 py-3 text-sm text-[#111111] placeholder:text-[#666666]/65 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                          : 'border-[#E5E5E5] focus:border-[#D50000] focus:ring-[#D50000]/15'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-[#D50000]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] font-semibold tracking-[0.16em] text-[#111111] uppercase"
                    >
                      YOUR EMAIL <span className="text-[#D50000]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="Enter your email address"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#F5F5F5]/65 px-4 py-3 text-sm text-[#111111] placeholder:text-[#666666]/65 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                        errors.email
                          ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                          : 'border-[#E5E5E5] focus:border-[#D50000] focus:ring-[#D50000]/15'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-[#D50000]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-[11px] font-semibold tracking-[0.16em] text-[#111111] uppercase"
                  >
                    SUBJECT <span className="text-[#D50000]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="Opportunities, projects, collaboration..."
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`mt-2 w-full rounded-xl border bg-[#F5F5F5]/65 px-4 py-3 text-sm text-[#111111] placeholder:text-[#666666]/65 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.subject
                        ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                        : 'border-[#E5E5E5] focus:border-[#D50000] focus:ring-[#D50000]/15'
                    }`}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-[#D50000]">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] font-semibold tracking-[0.16em] text-[#111111] uppercase"
                  >
                    MESSAGE <span className="text-[#D50000]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`mt-2 w-full resize-y rounded-xl border bg-[#F5F5F5]/65 px-4 py-3 text-sm text-[#111111] placeholder:text-[#666666]/65 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
                        : 'border-[#E5E5E5] focus:border-[#D50000] focus:ring-[#D50000]/15'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-[#D50000]">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-sm text-emerald-900"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <p className="leading-relaxed">{submitState.message}</p>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="space-y-3 rounded-2xl border border-red-200 bg-red-50/85 p-4 text-sm text-red-900"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D50000]" />
                      <p className="leading-relaxed">{submitState.message}</p>
                    </div>
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#D50000] transition-colors hover:bg-red-100"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Directly via Email App</span>
                    </a>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="font-button inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#D50000] px-6 py-4 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(213,0,0,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF2020] hover:shadow-[0_14px_30px_rgba(255,32,32,0.3)] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0"
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>SENDING MESSAGE...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
