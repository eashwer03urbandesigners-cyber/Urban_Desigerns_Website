import { ButtonHTMLAttributes, forwardRef, ReactNode, RefObject } from 'react';

/**
 * Exact canonical SVG paths for the URBAN DESIGNERS UD monolith (viewBox="0 0 468 260").
 * - U (x: 0..220, y: 0..260): flat top, OPEN vertical slot counter from y=0 down to rounded semicircle bottom, heavy round bottom.
 * - Slit: 7 SVG units (7 / 220 = 3.18% of U's width) separating U (220) and D (227).
 * - D (x: 227..468, y: 0..260): identical height to U, flat top, flat bottom, rectangular-ish counter with rounded right side,
 *   fishtail right edge forming two sharp points (468,0 and 468,260) with a concave notch (apex at 430,130) between them.
 */
export const U_MONOLITH_PATH =
  'M0 0 H76 V138 A34 34 0 0 0 144 138 V0 H220 V154 C220 222 174 260 110 260 C46 260 0 222 0 154 Z';

export const D_MONOLITH_PATH =
  'M227 0 H468 Q392 130 468 260 H227 V0 Z M294 64 V196 H336 C364 196 376 174 376 130 C376 86 364 64 336 64 H294 Z';

interface LogoAsteriskProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
}

/**
 * Rounded-stroke 6-arm asterisk derived directly from the URBAN DESIGNERS logo corners.
 */
export function LogoAsterisk({
  className = 'w-6 h-6',
  color = 'currentColor',
  strokeWidth = 10,
}: LogoAsteriskProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
      <g stroke={color} strokeWidth={strokeWidth} strokeLinecap="round">
        <line x1="50" y1="12" x2="50" y2="88" />
        <line x1="17" y1="31" x2="83" y2="69" />
        <line x1="83" y1="31" x2="17" y2="69" />
      </g>
    </svg>
  );
}

export function WhatsAppChatGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9.5 9.5c.3 1.5 1.8 3.5 4.2 4.3" />
    </svg>
  );
}

export function FilledChatBubbleIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true" className={className}>
      <path
        d="M14 3C7.925 3 3 7.362 3 12.742c0 2.52 1.078 4.817 2.848 6.544-.238 1.883-.897 3.603-1.91 4.996a.45.45 0 0 0 .48.7c2.387-.595 4.44-1.57 5.875-2.467A12.14 12.14 0 0 0 14 22.484c6.075 0 11-4.362 11-9.742S20.075 3 14 3Z"
        fill="#101010"
      />
      <circle cx="9.2" cy="12.75" r="1.65" fill="#FFDF55" />
      <circle cx="14" cy="12.75" r="1.65" fill="#FFDF55" />
      <circle cx="18.8" cy="12.75" r="1.65" fill="#FFDF55" />
    </svg>
  );
}

export function InstagramGlyph({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WhatsAppGlyph({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5z" />
      <path d="M9.1 8.8c.2-.4.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.5-.1.7l-.5.6c.4.8 1.1 1.5 1.9 1.9l.6-.5c.2-.2.5-.2.7-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.5.3-1.4.4-2.6-.1-1.6-.7-3.4-2.5-4.1-4.1-.5-1.2-.4-2.1-.1-2.6z" />
    </svg>
  );
}

interface SocialIconButtonProps {
  platform: 'instagram' | 'whatsapp';
  href: string;
  surface?: 'dark' | 'light';
  shadowTone?: 'black' | 'white' | 'cobalt';
  className?: string;
}

/**
 * Icon-only circular social action button:
 * - 48px circle on mobile, 44px on desktop, 2px border, 2px stroke glyph.
 * - Dark surface (cobalt/black bg): yellow circle + black glyph; hover inverts.
 * - Light surface (yellow/neutral bg): cobalt circle + yellow glyph; hover inverts.
 * - Hard offset shadow layer and 8deg rotation animate on transform only.
 */
export function SocialIconButton({
  platform,
  href,
  surface = 'light',
  shadowTone,
  className = '',
}: SocialIconButtonProps) {
  const isInstagram = platform === 'instagram';
  const label = isInstagram ? 'Instagram' : 'WhatsApp';
  const resolvedShadow = shadowTone ?? (surface === 'dark' ? 'white' : 'black');

  const shadowBg =
    resolvedShadow === 'white'
      ? 'bg-[var(--white)]'
      : resolvedShadow === 'cobalt'
        ? 'bg-[var(--cobalt)]'
        : 'bg-[var(--black)]';

  const circleTone =
    surface === 'dark'
      ? 'border-[var(--black)] bg-[var(--yellow)] text-[var(--black)] group-hover:border-[var(--yellow)] group-hover:bg-[var(--black)] group-hover:text-[var(--yellow)]'
      : 'border-[var(--black)] bg-[var(--cobalt)] text-[var(--yellow)] group-hover:border-[var(--black)] group-hover:bg-[var(--yellow)] group-hover:text-[var(--cobalt)]';

  const focusRing =
    surface === 'dark'
      ? 'focus-visible:outline-[var(--yellow)]'
      : 'focus-visible:outline-[var(--cobalt)]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      data-cursor={isInstagram ? 'explore' : 'message'}
      className={`group relative inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-11 sm:w-11 ${focusRing} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 translate-x-1 translate-y-1 rounded-full transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:translate-x-1.5 group-hover:translate-y-1.5 group-active:translate-x-0 group-active:translate-y-0 ${shadowBg}`}
      />
      <span
        className={`relative flex h-full w-full items-center justify-center rounded-full border-2 transition-[transform,background-color,color,border-color] duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-[8deg] group-active:translate-x-0.5 group-active:translate-y-0.5 group-active:rotate-0 ${circleTone}`}
      >
        {isInstagram ? (
          <InstagramGlyph className="h-5 w-5" />
        ) : (
          <WhatsAppGlyph className="h-5 w-5" />
        )}
      </span>
    </a>
  );
}

/**
 * Pointed concave-notch arrow echoing the D fishtail notch of the URBAN DESIGNERS monolith.
 */
export function NotchArrow({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M3 10.75h13.2L11.8 5.4l2.1-1.9L22 12l-8.1 8.5-2.1-1.9 4.4-5.35H3v-2.5z" />
    </svg>
  );
}

export function CloseGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 5l14 14M19 5L5 19" strokeLinecap="square" />
    </svg>
  );
}

export function MenuGlyph({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 7h18M3 12h18M3 17h12" strokeLinecap="square" />
    </svg>
  );
}

export function PlusGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 4v16M4 12h16" strokeLinecap="square" />
    </svg>
  );
}

export function MinusGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 12h16" strokeLinecap="square" />
    </svg>
  );
}

export interface StudioLogoRefs {
  uGroup?: RefObject<SVGGElement | null>;
  dGroup?: RefObject<SVGGElement | null>;
  urbanText?: RefObject<SVGTextElement | null>;
  designersText?: RefObject<SVGTextElement | null>;
  asteriskTr?: RefObject<SVGGElement | null>;
  asteriskBl?: RefObject<SVGGElement | null>;
}

interface StudioLogoLockupProps {
  monolithColor?: string;
  asteriskColor?: string;
  spinAsterisks?: boolean;
  className?: string;
  refs?: StudioLogoRefs;
  'data-testid'?: string;
}

/**
 * Single Canonical URBAN DESIGNERS Logo Lockup shared verbatim between Intro final held frame and Hero.
 * Unified viewBox (0 0 468 336):
 * - Top-left: "URBAN" small bold wide sans aligned flush to U's left edge (x=0).
 * - Top-right: plain rounded-stroke asterisk centered at (448, 17).
 * - Center (y=38..298): U (open slot counter) + 3.18% thin slit + flat-top fishtail D (rounded-right rect counter).
 * - Bottom-left: plain rounded-stroke asterisk centered at (20, 319).
 * - Bottom-right: "DESIGNERS" aligned flush to D's right edge (x=468), tight to monolith.
 */
export const StudioLogoLockup = forwardRef<SVGSVGElement, StudioLogoLockupProps>(
  function StudioLogoLockup(
    {
      monolithColor = 'var(--cobalt)',
      asteriskColor = 'var(--cobalt)',
      spinAsterisks = false,
      className = 'w-full h-auto',
      refs,
      'data-testid': testId,
    },
    svgRef,
  ) {
    return (
      <svg
        ref={svgRef}
        data-testid={testId}
        viewBox="0 0 468 336"
        fill="none"
        aria-label="URBAN DESIGNERS logo lockup"
        className={className}
      >
        {/* Top-left URBAN label aligned flush to U left edge (x=0) */}
        <text
          ref={refs?.urbanText}
          x="0"
          y="26"
          textAnchor="start"
          fill={monolithColor}
          fontFamily='"Space Grotesk", ui-sans-serif, system-ui, sans-serif'
          fontWeight="700"
          fontSize="23"
          letterSpacing="0.02em"
        >
          URBAN
        </text>

        {/* Top-right Plain Asterisk (no circle, no shadow, centered around 0,0 inside translate group) */}
        <g ref={refs?.asteriskTr} transform="translate(448, 17)">
          <g className={spinAsterisks ? 'animate-spin-slow' : ''}>
            <g stroke={asteriskColor} strokeWidth="4.4" strokeLinecap="round">
              <line x1="0" y1="-13" x2="0" y2="13" />
              <line x1="-11.3" y1="-6.5" x2="11.3" y2="6.5" />
              <line x1="11.3" y1="-6.5" x2="-11.3" y2="6.5" />
            </g>
          </g>
        </g>

        {/* Center UD Monolith (y: 38 .. 298, exact U and D height matching = 260) */}
        <g transform="translate(0, 38)">
          <g ref={refs?.uGroup}>
            <path d={U_MONOLITH_PATH} fill={monolithColor} />
          </g>
          <g ref={refs?.dGroup}>
            <path d={D_MONOLITH_PATH} fill={monolithColor} fillRule="evenodd" clipRule="evenodd" />
          </g>
        </g>

        {/* Bottom-left Plain Asterisk (no circle, no shadow, clear of bottom-right text) */}
        <g ref={refs?.asteriskBl} transform="translate(20, 319)">
          <g className={spinAsterisks ? 'animate-spin-slow' : ''}>
            <g stroke={asteriskColor} strokeWidth="4.4" strokeLinecap="round">
              <line x1="0" y1="-13" x2="0" y2="13" />
              <line x1="-11.3" y1="-6.5" x2="11.3" y2="6.5" />
              <line x1="11.3" y1="-6.5" x2="-11.3" y2="6.5" />
            </g>
          </g>
        </g>

        {/* Bottom-right DESIGNERS label aligned flush to D right edge (x=468), tight to monolith */}
        <text
          ref={refs?.designersText}
          x="468"
          y="327"
          textAnchor="end"
          fill={monolithColor}
          fontFamily='"Space Grotesk", ui-sans-serif, system-ui, sans-serif'
          fontWeight="700"
          fontSize="23"
          letterSpacing="0.02em"
        >
          DESIGNERS
        </text>
      </svg>
    );
  },
);

interface BrandMarkCompactProps {
  monolithColor?: string;
  slitColor?: string;
  asteriskColor?: string;
  className?: string;
}

/**
 * Compact UD Monolith + corner asterisks mark used in Navbar, Footer, Wipe curtains, and Work cards.
 * Uses the exact same U_MONOLITH_PATH and D_MONOLITH_PATH geometry with transparent open counters.
 */
export function BrandMarkCompact({
  monolithColor = 'var(--cobalt)',
  asteriskColor = 'var(--cobalt)',
  className = 'h-7 w-auto',
}: BrandMarkCompactProps) {
  return (
    <svg viewBox="0 0 510 260" fill="none" aria-hidden="true" className={className}>
      <path d={U_MONOLITH_PATH} fill={monolithColor} />
      <path d={D_MONOLITH_PATH} fill={monolithColor} fillRule="evenodd" clipRule="evenodd" />

      {/* Top-right Plain Asterisk */}
      <g transform="translate(490, 26)">
        <g stroke={asteriskColor} strokeWidth="7" strokeLinecap="round">
          <line x1="0" y1="-18" x2="0" y2="18" />
          <line x1="-15.6" y1="-9" x2="15.6" y2="9" />
          <line x1="15.6" y1="-9" x2="-15.6" y2="9" />
        </g>
      </g>
    </svg>
  );
}

interface SlitDividerProps {
  variant?: 'yellow' | 'cobalt' | 'black' | 'neutral';
  className?: string;
}

export function SlitDivider({ variant = 'yellow', className = '' }: SlitDividerProps) {
  const bgClass =
    variant === 'yellow'
      ? 'bg-[var(--yellow)]'
      : variant === 'cobalt'
        ? 'bg-[var(--cobalt)]'
        : variant === 'neutral'
          ? 'bg-[var(--neutral)]'
          : 'bg-[var(--black)]';
  return <div aria-hidden="true" className={`h-[2px] w-full ${bgClass} ${className}`} />;
}

interface PillNotchButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'yellow' | 'cobalt' | 'black' | 'outline-black' | 'outline-white';
  size?: 'md' | 'lg';
  showArrow?: boolean;
}

export function PillNotchButton({
  children,
  variant = 'cobalt',
  size = 'md',
  showArrow = true,
  className = '',
  ...rest
}: PillNotchButtonProps) {
  const styles =
    variant === 'yellow'
      ? 'bg-[var(--yellow)] text-[var(--black)] border-[var(--black)] hover:bg-[var(--white)] hover:text-[var(--cobalt)]'
      : variant === 'cobalt'
        ? 'bg-[var(--cobalt)] text-[var(--white)] border-[var(--black)] hover:bg-[var(--yellow)] hover:text-[var(--black)]'
        : variant === 'black'
          ? 'bg-[var(--black)] text-[var(--yellow)] border-[var(--black)] hover:bg-[var(--cobalt)] hover:text-[var(--white)]'
          : variant === 'outline-white'
            ? 'bg-transparent text-[var(--white)] border-[var(--white)] hover:bg-[var(--yellow)] hover:text-[var(--black)] hover:border-[var(--black)]'
            : 'bg-[var(--white)] text-[var(--black)] border-[var(--black)] hover:bg-[var(--cobalt)] hover:text-[var(--white)]';

  const sizing =
    size === 'lg'
      ? 'px-8 py-4 text-sm sm:px-9 sm:py-4.5 sm:text-base font-extrabold'
      : 'px-6 py-3 text-xs sm:px-7 sm:py-3.5 sm:text-sm font-bold';

  return (
    <button
      className={`ud-btn-hard group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap shrink-0 tracking-[0.04em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cobalt)] disabled:cursor-not-allowed disabled:opacity-50 ${sizing} ${styles} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {showArrow && (
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-current/25 transition-transform duration-300 group-hover:translate-x-1">
          <NotchArrow className="h-3.5 w-3.5" />
        </span>
      )}
    </button>
  );
}
