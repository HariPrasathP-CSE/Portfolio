import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { Button, Card, Container, SectionHeading } from '../components';
import { portfolioData } from '../data/portfolio';
import { getApiBaseUrl } from '../hooks/useServerWarmup';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = 'Name is required.';
  } else if (name.length > 100) {
    errors.name = 'Name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email) || email.length > 254) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Subject is required.';
  } else if (subject.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }

  return errors;
}

export default function Contact() {
  const { contact } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [isSlowWakeup, setIsSlowWakeup] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  const copyTimerRef = useRef(null);
  const wakeupTimerRef = useRef(null);
  const timeoutTimerRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      if (wakeupTimerRef.current) clearTimeout(wakeupTimerRef.current);
      if (timeoutTimerRef.current) clearTimeout(timeoutTimerRef.current);
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, []);

  const handleCopy = async (field, value) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const helper = document.createElement('textarea');
        helper.value = value;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedField(field);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard blocked by browser permissions
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setStatusMessage('');
    }
  };

  const submitForm = async () => {
    const errors = validateFields(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    if (wakeupTimerRef.current) clearTimeout(wakeupTimerRef.current);
    if (timeoutTimerRef.current) clearTimeout(timeoutTimerRef.current);
    if (abortControllerRef.current) abortControllerRef.current.abort();

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setFieldErrors({});
    setStatus('loading');
    setStatusMessage('');
    setIsSlowWakeup(false);

    wakeupTimerRef.current = setTimeout(() => {
      setIsSlowWakeup(true);
    }, 5000);

    let timedOut = false;
    timeoutTimerRef.current = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 60000);

    try {
      const apiBase = getApiBaseUrl();
      const response = await fetch(`${apiBase}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));

      if (response.status === 429) {
        setStatus('error');
        setStatusMessage(
          'Too many messages sent from this connection right now. Please wait a little while before retrying, or email me directly.'
        );
        return;
      }

      if (response.status === 400 && Array.isArray(data.errors)) {
        const serverFieldErrors = {};
        data.errors.forEach((err) => {
          if (err.field && !serverFieldErrors[err.field]) {
            serverFieldErrors[err.field] = err.message;
          }
        });
        setFieldErrors(serverFieldErrors);
        setStatus('error');
        setStatusMessage(data.message || 'Please check the highlighted fields and try again.');
        return;
      }

      if (!response.ok) {
        setStatus('error');
        setStatusMessage(
          data.message || 'Unable to send your message right now. Please try again.'
        );
        return;
      }

      setStatus('success');
      setStatusMessage(data.message || 'Thanks! Your message has been sent.');
      setForm(INITIAL_FORM);
    } catch (error) {
      if (error?.name === 'AbortError' && !timedOut) {
        return;
      }
      setStatus('error');
      setStatusMessage(
        timedOut
          ? 'The server took longer than 60 seconds to respond. Please retry or email me directly.'
          : 'Could not reach the server. Please check your connection and try again.'
      );
    } finally {
      if (wakeupTimerRef.current) clearTimeout(wakeupTimerRef.current);
      if (timeoutTimerRef.current) clearTimeout(timeoutTimerRef.current);
      setIsSlowWakeup(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    submitForm();
  };

  const inputBaseClass =
    'w-full rounded-lg border bg-canvas/85 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:outline-none focus:ring-2 focus:ring-accent/60';

  return (
    <section
      id="contact"
      className="border-t border-border/60 py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <Container className="space-y-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <SectionHeading
            eyebrow="07 // Contact"
            title="Get in Touch"
            subtitle="Have an internship, cloud project, or collaboration in mind? Send a message or reach out directly."
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Info & Socials */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="space-y-4 lg:col-span-5"
          >
            <Card padding="lg" className="h-full space-y-5 border-border-strong/70">
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Direct Channels
                </p>
                <h3 className="font-display text-lg font-semibold text-ink">
                  Contact Information
                </h3>
              </div>

              <div className="space-y-3">
                {/* Email with click-to-copy */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas/70 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-ink-subtle">Email</p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="block truncate rounded-sm text-sm font-medium text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy('email', contact.email)}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone with click-to-copy */}
                <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-canvas/70 p-3.5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-ink-subtle">Phone</p>
                      <a
                        href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                        className="block truncate rounded-sm text-sm font-medium text-ink transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy('phone', contact.phone)}
                    aria-label="Copy phone number"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 font-mono text-xs text-ink-muted transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-xl border border-border bg-canvas/70 p-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase text-ink-subtle">Location</p>
                    <p className="text-sm font-medium text-ink">{contact.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="border-t border-border pt-4 space-y-2.5">
                <p className="font-mono text-xs text-ink-subtle">Profiles</p>
                <div className="flex flex-wrap gap-2.5">
                  <Button variant="secondary" size="sm" href={contact.linkedin} leftIcon={Linkedin}>
                    LinkedIn
                  </Button>
                  <Button variant="secondary" size="sm" href={contact.github} leftIcon={Github}>
                    GitHub
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <Card padding="lg" className="border-border-strong/70">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Honeypot hidden field */}
                <div aria-hidden="true" className="sr-only">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    value={form.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-ink">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      maxLength={100}
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={`${inputBaseClass} ${
                        fieldErrors.name
                          ? 'border-rose-500/70'
                          : 'border-border hover:border-border-strong'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p role="alert" className="text-xs text-rose-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-ink">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      maxLength={254}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={`${inputBaseClass} ${
                        fieldErrors.email
                          ? 'border-rose-500/70'
                          : 'border-border hover:border-border-strong'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p role="alert" className="text-xs text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-ink">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={150}
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="What is this regarding?"
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className={`${inputBaseClass} ${
                      fieldErrors.subject
                        ? 'border-rose-500/70'
                        : 'border-border hover:border-border-strong'
                    }`}
                  />
                  {fieldErrors.subject && (
                    <p role="alert" className="text-xs text-rose-400">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label htmlFor="contact-message" className="block text-xs font-medium text-ink">
                      Message
                    </label>
                    <span className="font-mono text-[11px] text-ink-subtle">
                      {form.message.length}/2000
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={2000}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={`${inputBaseClass} resize-y ${
                      fieldErrors.message
                        ? 'border-rose-500/70'
                        : 'border-border hover:border-border-strong'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p role="alert" className="text-xs text-rose-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {/* Wakeup notice after 5s waiting */}
                {status === 'loading' && isSlowWakeup && (
                  <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-lg border border-accent/30 bg-accent/10 px-3.5 py-2.5 text-xs text-accent sm:text-sm"
                  >
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
                    <span>Waking up the server, this may take a few seconds...</span>
                  </div>
                )}

                {/* Success Banner */}
                {status === 'success' && (
                  <div
                    role="status"
                    className="flex items-center gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-300 sm:text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                )}

                {/* Error / 429 Banner */}
                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex flex-col gap-2.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3.5 py-3 text-xs text-rose-300 sm:flex-row sm:items-center sm:justify-between sm:text-sm"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{statusMessage}</span>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      leftIcon={RotateCcw}
                      onClick={submitForm}
                    >
                      Retry
                    </Button>
                  </div>
                )}

                {/* Submit & Direct Email Fallback */}
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </Button>

                  <a
                    href={`mailto:${contact.email}`}
                    className="rounded-sm text-xs font-medium text-ink-muted underline underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm"
                  >
                    or email me directly
                  </a>
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
