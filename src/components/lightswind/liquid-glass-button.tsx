import {
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { motion } from 'framer-motion';

export type LiquidGlassVariant =
  | 'glass'
  | 'primary'
  | 'secondary'
  | 'icon'
  | 'accent'
  | 'emerald'
  | 'outline';

export type LiquidGlassSize = 'sm' | 'md' | 'lg' | 'xl' | 'icon';

interface BaseLiquidGlassProps {
  variant?: LiquidGlassVariant;
  size?: LiquidGlassSize;
  fullWidth?: boolean;
  icon?: ReactNode;
  glow?: boolean;
  children?: ReactNode;
  className?: string;
}

type ButtonModeProps = BaseLiquidGlassProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: undefined;
  };

type AnchorModeProps = BaseLiquidGlassProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    href: string;
  };

export type LiquidGlassButtonProps = ButtonModeProps | AnchorModeProps;

const sizeStyles: Record<LiquidGlassSize, string> = {
  sm: 'px-3.5 py-1.5 text-xs gap-1.5 rounded-full',
  md: 'px-5 py-2.5 text-sm gap-2 rounded-full',
  lg: 'px-6 py-3 text-sm gap-2 rounded-full',
  xl: 'px-7 py-3.5 text-base gap-2.5 rounded-full',
  icon: 'w-9 h-9 p-0 rounded-full justify-center',
};

const variantStyles: Record<
  LiquidGlassVariant,
  {
    surface: string;
    text: string;
    border: string;
    glow: string;
    topGlare: string;
    bottomRing: string;
    spotColor: string;
  }
> = {
  glass: {
    surface:
      'bg-gradient-to-b from-white/75 via-white/50 to-zinc-100/45 hover:from-white/90 hover:via-white/65 hover:to-zinc-100/60',
    text: 'text-zinc-900',
    border: 'border-white/85 ring-1 ring-zinc-300/65 hover:ring-zinc-400/75',
    glow: 'shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_-1px_1px_rgba(255,255,255,0.75)_inset,0_6px_18px_-6px_rgba(24,24,27,0.12),0_2px_6px_-2px_rgba(24,24,27,0.06)] hover:shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_-1px_2px_rgba(255,255,255,0.9)_inset,0_14px_30px_-8px_rgba(24,24,27,0.18),0_4px_12px_-3px_rgba(24,24,27,0.08)]',
    topGlare: 'from-white/90 via-white/40 to-transparent',
    bottomRing: 'via-white/95',
    spotColor: 'rgba(255, 255, 255, 0.8)',
  },
  primary: {
    surface:
      'bg-gradient-to-b from-zinc-700/92 via-zinc-900/92 to-zinc-950/95 hover:from-zinc-700/95 hover:via-zinc-800/95 hover:to-zinc-950/95',
    text: 'text-white',
    border: 'border-white/25 ring-1 ring-zinc-900/80',
    glow: 'shadow-[0_1px_1px_rgba(255,255,255,0.45)_inset,0_-1px_1px_rgba(255,255,255,0.16)_inset,0_12px_26px_-8px_rgba(24,24,27,0.48),0_4px_10px_-3px_rgba(24,24,27,0.28)] hover:shadow-[0_1px_1.5px_rgba(255,255,255,0.58)_inset,0_-1px_2px_rgba(255,255,255,0.22)_inset,0_18px_34px_-8px_rgba(24,24,27,0.58),0_6px_14px_-3px_rgba(24,24,27,0.32)]',
    topGlare: 'from-white/35 via-white/12 to-transparent',
    bottomRing: 'via-white/35',
    spotColor: 'rgba(255, 255, 255, 0.22)',
  },
  secondary: {
    surface:
      'bg-gradient-to-b from-zinc-100/80 via-zinc-100/55 to-zinc-200/50 hover:from-white/90 hover:to-zinc-100/75',
    text: 'text-zinc-800',
    border: 'border-white/80 ring-1 ring-zinc-300/70',
    glow: 'shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_6px_16px_-6px_rgba(24,24,27,0.1)] hover:shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_12px_24px_-6px_rgba(24,24,27,0.16)]',
    topGlare: 'from-white/85 via-white/35 to-transparent',
    bottomRing: 'via-white/90',
    spotColor: 'rgba(255, 255, 255, 0.72)',
  },
  icon: {
    surface:
      'bg-gradient-to-b from-white/80 via-white/55 to-zinc-100/45 hover:from-white/95 hover:via-white/75 hover:to-zinc-100/65',
    text: 'text-zinc-700 hover:text-zinc-950',
    border: 'border-white/90 ring-1 ring-zinc-300/65 hover:ring-zinc-400/80',
    glow: 'shadow-[0_1px_0_rgba(255,255,255,0.95)_inset,0_-1px_1px_rgba(255,255,255,0.75)_inset,0_5px_14px_-5px_rgba(24,24,27,0.12)] hover:shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_10px_22px_-6px_rgba(24,24,27,0.18)]',
    topGlare: 'from-white/90 via-white/40 to-transparent',
    bottomRing: 'via-white/95',
    spotColor: 'rgba(255, 255, 255, 0.85)',
  },
  accent: {
    surface:
      'bg-gradient-to-b from-zinc-600/90 via-zinc-800/90 to-zinc-900/95',
    text: 'text-white',
    border: 'border-white/25 ring-1 ring-zinc-800/80',
    glow: 'shadow-[0_1px_1px_rgba(255,255,255,0.42)_inset,0_10px_24px_-8px_rgba(24,24,27,0.42)]',
    topGlare: 'from-white/32 via-white/10 to-transparent',
    bottomRing: 'via-white/30',
    spotColor: 'rgba(255, 255, 255, 0.2)',
  },
  emerald: {
    surface:
      'bg-gradient-to-b from-emerald-500/85 via-emerald-600/90 to-emerald-700/95',
    text: 'text-white',
    border: 'border-white/30 ring-1 ring-emerald-700/60',
    glow: 'shadow-[0_1px_1px_rgba(255,255,255,0.45)_inset,0_10px_24px_-6px_rgba(16,185,129,0.42)]',
    topGlare: 'from-white/38 via-white/12 to-transparent',
    bottomRing: 'via-white/40',
    spotColor: 'rgba(255, 255, 255, 0.25)',
  },
  outline: {
    surface:
      'bg-white/40 hover:bg-white/75',
    text: 'text-zinc-800 hover:text-zinc-950',
    border: 'border-zinc-300/85 hover:border-zinc-400',
    glow: 'shadow-[0_1px_0_rgba(255,255,255,0.85)_inset,0_4px_12px_-4px_rgba(24,24,27,0.08)]',
    topGlare: 'from-white/75 via-white/25 to-transparent',
    bottomRing: 'via-white/80',
    spotColor: 'rgba(255, 255, 255, 0.65)',
  },
};

export function LiquidGlassButton(props: LiquidGlassButtonProps) {
  const {
    variant = 'glass',
    size = variant === 'icon' ? 'icon' : 'md',
    fullWidth = false,
    icon,
    glow = true,
    children,
    className = '',
    ...rest
  } = props;

  const ref = useRef<HTMLElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const v = variantStyles[variant];
  const s = sizeStyles[size];

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  const sharedClasses = [
    'group relative isolate inline-flex items-center justify-center font-semibold tracking-[-0.01em] overflow-hidden select-none',
    'backdrop-blur-xl backdrop-saturate-[185%] border transition-[background,box-shadow,border-color,color,opacity] duration-300',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/40 focus-visible:ring-offset-2',
    'disabled:opacity-45 disabled:pointer-events-none',
    s,
    v.surface,
    v.text,
    v.border,
    glow ? v.glow : '',
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const glassOpticalLayers = (
    <>
      {/* 1. Curved top specular glare reflection */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[6%] top-[1px] h-[52%] rounded-full bg-gradient-to-b ${v.topGlare} opacity-90`}
      />

      {/* 2. Subtle chromatic prism rim shimmer */}
      {glow && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              variant === 'primary' || variant === 'accent'
                ? 'linear-gradient(115deg, rgba(255,255,255,0.16) 0%, rgba(161,161,170,0.06) 45%, rgba(255,255,255,0.14) 100%)'
                : 'linear-gradient(115deg, rgba(255,255,255,0.55) 0%, rgba(226,232,240,0.25) 45%, rgba(255,255,255,0.65) 100%)',
          }}
        />
      )}

      {/* 3. Interactive pointer-tracking liquid caustic highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(circle 68px at ${spot.x}% ${spot.y}%, ${v.spotColor}, transparent 72%)`,
        }}
      />

      {/* 4. Bottom internal refraction ring */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-[14%] bottom-[1px] h-[1px] bg-gradient-to-r from-transparent ${v.bottomRing} to-transparent opacity-85`}
      />

      {/* 5. Content */}
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {icon && <span className="inline-flex shrink-0">{icon}</span>}
        {children}
      </span>
    </>
  );

  if (typeof (rest as AnchorModeProps).href === 'string') {
    const anchorProps = rest as Omit<
      AnchorModeProps,
      keyof BaseLiquidGlassProps
    >;
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        whileHover={{ y: -1.5, scale: 1.012 }}
        whileTap={{ scale: 0.975 }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={sharedClasses}
        {...(anchorProps as Record<string, unknown>)}
      >
        {glassOpticalLayers}
      </motion.a>
    );
  }

  const { type = 'button', ...buttonRest } = rest as Omit<
    ButtonModeProps,
    keyof BaseLiquidGlassProps
  >;

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      whileHover={{ y: -1.5, scale: 1.012 }}
      whileTap={{ scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={sharedClasses}
      {...(buttonRest as Record<string, unknown>)}
    >
      {glassOpticalLayers}
    </motion.button>
  );
}
