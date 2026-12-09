import {
  ArrowUp,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Youtube,
} from 'lucide-react';
import { profile } from '../data/portfolio';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';

const socialIcons = {
  linkedin: Linkedin,
  github: Github,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white/75 backdrop-blur-md border-t border-hairline py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3 text-center md:text-left">
          <span className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full liquid-glass-btn-primary font-mono text-xs font-semibold">
            KP
          </span>
          <div>
            <p className="font-display font-bold text-base text-ink tracking-tight">
              {profile.name}
            </p>
            <p className="font-mono text-[11px] text-ink-muted mt-0.5">
              © {year} · Project Management, Business Analysis &amp; Computing · Colombo, Sri Lanka
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {profile.socials.map((social) => {
            const Icon = socialIcons[social.kind];
            return (
              <LiquidGlassButton
                key={social.label}
                variant="icon"
                size="icon"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={`${social.label} (${social.handle})`}
              >
                <Icon className="w-4 h-4" />
              </LiquidGlassButton>
            );
          })}
          <LiquidGlassButton
            variant="icon"
            size="icon"
            href={`mailto:${profile.email}`}
            aria-label="Email"
            title={profile.email}
          >
            <Mail className="w-4 h-4" />
          </LiquidGlassButton>
          <LiquidGlassButton
            variant="glass"
            size="sm"
            href="#home"
            className="ml-1"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </LiquidGlassButton>
        </div>
      </div>
    </footer>
  );
}
