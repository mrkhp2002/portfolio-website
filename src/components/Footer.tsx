import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';
import { LiquidGlassButton } from '@/components/lightswind/liquid-glass-button';
import { EmailBrandIcon, socialBrandIcons } from './BrandIcons';
import { KanchanaLogo } from './KanchanaLogo';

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
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1.5">
          <a
            href="#home"
            aria-label="Kanchana Piyasekara — Back to top"
            className="inline-flex items-center pr-2 transition-opacity duration-200 hover:opacity-80"
          >
            <KanchanaLogo
              sizeClass="h-[19px] sm:h-[21px]"
              hatClass="w-[17px] sm:w-[19px] -top-[1px] sm:-top-[2px] -right-[5px] sm:-right-[5px]"
            />
          </a>
          <p className="font-mono text-[11px] text-ink-muted">
            © {year} · Project Management, Business Analysis &amp; Computing · Colombo, Sri Lanka
          </p>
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
