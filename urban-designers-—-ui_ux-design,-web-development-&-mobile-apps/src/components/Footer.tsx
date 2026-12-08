import { STUDIO_CONTACT, StudioRoute } from '../data/studioData';
import { BrandMarkCompact, LogoAsterisk, SocialIconButton } from './BrandLogo';

interface FooterProps {
  onNavigate: (route: StudioRoute) => void;
}

const FOOTER_LINKS: Array<{ label: string; route: StudioRoute }> = [
  { label: 'Home', route: '/' },
  { label: 'Work', route: '/work' },
  { label: 'About', route: '/about' },
  { label: 'Services', route: '/services' },
  { label: 'Contact', route: '/contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      data-cursor-contrast="cobalt"
      className="relative overflow-hidden bg-[var(--cobalt)] pt-16 pb-24 text-[var(--white)] sm:pt-24 sm:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Oversized Poster Motto */}
        <div className="border-b-2 border-[var(--yellow)] pb-12">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-block -rotate-1 border-2 border-[var(--black)] bg-[var(--yellow)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--black)] shadow-[4px_4px_0_var(--black)]">
              URBAN DESIGNERS
            </span>
            <LogoAsterisk className="animate-spin-slow h-8 w-8 text-[var(--yellow)] sm:h-11 sm:w-11" strokeWidth={11} />
          </div>

          <div
            className="mt-6 font-display font-black uppercase text-[var(--white)]"
            style={{
              fontSize: 'clamp(2.6rem, 8.6vw, 7.6rem)',
              lineHeight: 0.9,
            }}
          >
            Design. <span className="text-[var(--yellow)]">Define.</span> Deliver.
          </div>
        </div>

        {/* Navigation & Logo Row */}
        <div className="mt-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              aria-label="Urban Designers home"
              title="Urban Designers"
              className="flex items-center transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yellow)]"
            >
              <BrandMarkCompact
                monolithColor="var(--yellow)"
                asteriskColor="var(--yellow)"
                className="h-10 w-auto sm:h-12"
              />
            </a>
            <span className="inline-block -rotate-2 border-2 border-[var(--black)] bg-[var(--yellow)] px-3 py-0.5 font-script text-xl font-bold text-[var(--black)] shadow-[3px_3px_0_var(--black)]">
              “Design. Define. Deliver.”
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-bold uppercase tracking-[0.14em] text-[var(--white)]"
          >
            {FOOTER_LINKS.map((item) => (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                className="transition-colors hover:text-[var(--yellow)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Direct Real Contact Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--white)]/30 pt-6 text-xs font-bold uppercase tracking-[0.14em] text-[var(--white)]">
          <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={STUDIO_CONTACT.emailHref}
              className="max-w-full lowercase tracking-[0.04em] text-[var(--yellow)] underline decoration-2 underline-offset-4 hover:text-[var(--white)] [overflow-wrap:anywhere]"
              style={{ fontSize: 'clamp(0.72rem, 3.4vw, 0.8rem)' }}
            >
              {STUDIO_CONTACT.email}
            </a>
            <a
              href={STUDIO_CONTACT.phoneHref}
              className="hover:text-[var(--yellow)]"
            >
              {STUDIO_CONTACT.phoneDisplay}
            </a>
            <div className="flex items-center gap-3.5">
              <SocialIconButton
                platform="instagram"
                href={STUDIO_CONTACT.instagramHref}
                surface="dark"
                shadowTone="black"
              />
              <SocialIconButton
                platform="whatsapp"
                href={STUDIO_CONTACT.whatsappHref}
                surface="dark"
                shadowTone="black"
              />
            </div>
          </div>
          <span className="text-[var(--white)]/80">© {year} URBAN DESIGNERS</span>
        </div>
      </div>
    </footer>
  );
}
