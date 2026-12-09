import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const topics = [
  'Internship / Role',
  'Project Management',
  'Technical Collaboration',
  'Media & Events',
];

export function Contact() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const buildEmailBody = () =>
    `Hi Kanchana,\n\n${message.trim()}\n\n—\nFrom: ${name.trim() || 'Portfolio Visitor'}${
      senderEmail.trim() ? `\nEmail: ${senderEmail.trim()}` : ''
    }\nTopic: ${topic}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name.trim()}`);
    const body = encodeURIComponent(buildEmailBody());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    if (!message.trim()) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${profile.email}\nSubject: ${topic}\n\n${buildEmailBody()}`
      );
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Ignore clipboard fallback
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-stone-warm/70 border-t border-hairline"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="07"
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

              <div className="pt-4 border-t border-hairline space-y-3">
                <a
                  href={profile.cvPath}
                  download={profile.cvDownloadName}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl liquid-glass-btn-primary px-5 py-3 text-sm font-semibold"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full CV (PDF)</span>
                </a>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  {profile.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-1.5 rounded-xl liquid-glass-btn px-3.5 py-2 text-xs font-semibold text-ink-secondary hover:text-navy"
                    >
                      <span className="truncate">{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Inquiry Composer */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="tech-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-navy font-semibold mb-1.5">
                  Inquiry Composer
                </p>
                <h3 className="font-display text-2xl font-bold text-ink tracking-[-0.02em]">
                  Send a direct note
                </h3>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2.5">
                  Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`relative rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'text-white'
                            : 'liquid-glass-btn text-ink-secondary hover:text-navy'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="contactTopicPill"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-xl liquid-glass-btn-primary -z-0"
                          />
                        )}
                        <span className="relative z-10">{item}</span>
                      </button>
                    );
                  })}
                </div>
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
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Perera"
                    className="w-full rounded-xl bg-paper border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15 transition-all"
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
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full rounded-xl bg-paper border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-ink-muted mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about an internship role, project scope, or collaboration..."
                  className="w-full rounded-xl bg-paper border border-hairline px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/15 transition-all resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl liquid-glass-btn-primary px-6 py-3 text-sm font-semibold"
                >
                  <Send className="w-4 h-4" />
                  <span>Open in Email App</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  disabled={!message.trim()}
                  className="inline-flex items-center gap-2 rounded-xl liquid-glass-btn px-5 py-3 text-sm font-semibold text-ink-secondary hover:text-ink disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  {copiedDraft ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-live" />
                      <span>Draft Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Draft</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
