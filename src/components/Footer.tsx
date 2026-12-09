import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import { EmailBrandIcon, socialBrandIcons } from './BrandIcons';

const hoverRingByKind = {
  linkedin: 'hover:ring-[#0A66C2]/45',
  github: 'hover:ring-zinc-900/45',
  instagram: 'hover:ring-[#D6249F]/45',
  facebook: 'hover:ring-[#1877F2]/45',
  youtube: 'hover:ring-[#FF0000]/45',
} as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white/75 backdrop-blur-md border-t border-hairline py-10">
      <div
        data-lag="0.08"
        className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6"
      >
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
            const Icon = socialBrandIcons[social.kind];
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
                className={hoverRingByKind[social.kind]}
              >
                <Icon className="w-[17px] h-[17px]" />
              </LiquidGlassButton>
            );
          })}
          <LiquidGlassButton
            variant="icon"
            size="icon"
            href={`mailto:${profile.email}`}
            aria-label="Email"
            title={profile.email}
            className="hover:ring-[#EA4335]/45"
          >
            <EmailBrandIcon className="w-[18px] h-[18px]" />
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
