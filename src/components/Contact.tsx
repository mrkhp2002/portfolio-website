import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { sendContactMessage } from '../lib/contactService';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import { LiquidSegmentedControl } from './LiquidSegmentedControl';

const topics = [
  'Internship / Role',
  'Project Management',
  'Technical Collaboration',
  'Media & Events',
];

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isDeliveryError, setIsDeliveryError] = useState(false);
  const [lastSent, setLastSent] = useState<{ name: string; topic: string } | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedFallback, setCopiedFallback] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${profile.email}\nTopic: ${topic}\nFrom: ${name.trim()} (${senderEmail.trim()})\n\n${message.trim()}`
      );
      setCopiedFallback(true);
      setTimeout(() => setCopiedFallback(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setIsDeliveryError(false);
      setStatus('error');
      setErrorMessage('Please enter your name so Kanchana knows who reached out.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setIsDeliveryError(false);
      setStatus('error');
      setErrorMessage('Please enter a valid email address so Kanchana can reply.');
      return;
    }

    if (trimmedMessage.length < 10) {
      setIsDeliveryError(false);
      setStatus('error');
      setErrorMessage('Please write a brief message (at least 10 characters).');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');
    setIsDeliveryError(false);

    const result = await sendContactMessage({
      name: trimmedName,
      email: trimmedEmail,
      topic,
      message: trimmedMessage,
      honeypot,
    });

    if (result.ok) {
      setLastSent({ name: trimmedName, topic });
      setStatus('sent');
      setName('');
      setSenderEmail('');
      setMessage('');
      setHoneypot('');
    } else {
      setIsDeliveryError(true);
      setStatus('error');
      setErrorMessage(
        result.error ||
          'Something went wrong while sending your message. Please try again.'
      );
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setErrorMessage('');
    setLastSent(null);
  };

  const isSubmitting = status === 'submitting';

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Contact"
            title="Let’s collaborate on"
            italicWord="your next initiative."
            subtitle={profile.availability}
          />
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Direct Dossier */}
          <Reveal className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="tech-card rounded-2xl p-6 sm:p-7 space-y-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-1.5">
                  Direct Channels
                </p>
                <h3 className="font-display text-2xl font-bold text-ink tracking-[-0.02em]">
                  Reach out anytime
                </h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-paper border border-hairline">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-navy shrink-0" />
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium text-ink hover:text-navy truncate"
                    >
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md bg-surface border border-hairline text-ink-secondary hover:text-ink transition-colors shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-live" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-paper border border-hairline hover:border-navy/40 transition-colors"
                >
                  <Phone className="w-4 h-4 text-navy shrink-0" />
                  <span className="text-sm font-medium text-ink">
                    {profile.phone}
                  </span>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-paper border border-hairline">
                  <MapPin className="w-4 h-4 text-navy mt-0.5 shrink-0" />
                  <span className="text-sm text-ink-secondary">
                    {profile.location}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-hairline">
                <LiquidGlassButton
                  variant="primary"
                  size="lg"
                  fullWidth
                  href={profile.cvPath}
                  download={profile.cvDownloadName}
                  icon={<Download className="w-4 h-4" />}
                >
                  Download Full CV (PDF)
                </LiquidGlassButton>
              </div>
            </div>
          </Reveal>

          {/* Direct Message Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="tech-card rounded-2xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="sent-state"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    role="status"
                    aria-live="polite"
                    className="py-10 sm:py-12 text-center flex flex-col items-center justify-center"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-5 shadow-[0_8px_24px_-10px_rgba(16,185,129,0.4)]">
                      <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                    </div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-700 font-semibold mb-2">
                      Message Delivered
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-[-0.025em]">
                      Thanks, {lastSent?.name || 'there'}!
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] text-ink-secondary max-w-md leading-relaxed">
                      Your note regarding{' '}
                      <span className="font-medium text-ink">
                        {lastSent?.topic}
                      </span>{' '}
                      has been sent directly to Kanchana&apos;s inbox. Expect a
                      reply soon.
                    </p>
                    <div className="mt-7">
                      <LiquidGlassButton
                        variant="glass"
                        size="md"
                        type="button"
                        onClick={handleReset}
                        icon={<RotateCcw className="w-4 h-4" />}
                      >
                        Send Another Message
                      </LiquidGlassButton>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="compose-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-1.5">
                          Direct Message
                        </p>
                        <h3 className="font-display text-2xl font-bold text-ink tracking-[-0.02em]">
                          Send a direct note
                        </h3>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-paper border border-hairline text-ink-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-live" />
                        Direct to Inbox
                      </span>
                    </div>

                    {/* Honeypot field to catch automated spam bots */}
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="sr-only"
                    />

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                        Topic
                      </label>
                      <LiquidSegmentedControl
                        options={topics}
                        value={topic}
                        onChange={setTopic}
                        ariaLabel="Select inquiry topic"
                        size="sm"
                        rounded="card"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          disabled={isSubmitting}
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (status === 'error') setStatus('idle');
                          }}
                          placeholder="Alex Perera"
                          className="w-full rounded-xl bg-paper border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15 transition-all disabled:opacity-60"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          disabled={isSubmitting}
                          value={senderEmail}
                          onChange={(e) => {
                            setSenderEmail(e.target.value);
                            if (status === 'error') setStatus('idle');
                          }}
                          placeholder="alex@example.com"
                          className="w-full rounded-xl bg-paper border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15 transition-all disabled:opacity-60"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-semibold uppercase tracking-wider text-ink-muted"
                        >
                          Message
                        </label>
                        <span className="font-mono text-[10px] text-ink-muted/80 tabular-nums">
                          {message.length} / 2000
                        </span>
                      </div>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        maxLength={2000}
                        required
                        disabled={isSubmitting}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (status === 'error') setStatus('idle');
                        }}
                        placeholder="Share details about an internship role, project scope, or collaboration..."
                        className="w-full rounded-xl bg-paper border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15 transition-all resize-none disabled:opacity-60"
                      />
                    </div>

                    {status === 'error' && errorMessage && (
                      <div
                        role="alert"
                        className="rounded-xl border border-rose-200 bg-rose-50/80 px-4 py-3 text-xs sm:text-[13px] text-rose-800 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-2.5 min-w-0 flex-1">
                          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          <span>{errorMessage}</span>
                        </div>
                        {isDeliveryError && message.trim().length > 0 && (
                          <button
                            type="button"
                            onClick={handleCopyFallback}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white border border-rose-200 text-rose-800 hover:bg-rose-50 transition-colors shrink-0"
                          >
                            {copiedFallback ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Note</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <LiquidGlassButton
                        variant="primary"
                        size="lg"
                        type="submit"
                        disabled={isSubmitting}
                        icon={
                          isSubmitting ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Send className="w-4 h-4" />
                          )
                        }
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </LiquidGlassButton>
                      <p className="text-xs text-ink-muted">
                        Delivered directly — replies go straight to your email.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
