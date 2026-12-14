import { useState } from 'react';
import { Clock, MapPin, Menu, Phone, Star, Sun, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/sunlifeData';

export type PageRoute = '/' | '/services' | '/estimator' | '/projects' | '/contact';

interface LayoutProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenStaffPortal: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/services', label: 'Services' },
  { route: '/estimator', label: 'Estimator' },
  { route: '/projects', label: 'Projects' },
  { route: '/contact', label: 'Contact' },
];

export function Layout({
  currentRoute,
  onNavigate,
  onOpenStaffPortal,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Sticky Glassmorphic Header */}
      <header className="glass-header sticky top-0 z-40">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand + Inline Rating */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-lg"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F59E0B] text-[#0F172A]">
                <Sun className="h-4 w-4 stroke-[2.5]" />
              </span>
              <span className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
                Sunlife Solar
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="hidden items-center gap-1 whitespace-nowrap shrink-0 border-l border-white/15 pl-3 text-xs font-medium text-[#10B981] transition-opacity hover:opacity-85 xl:inline-flex"
              aria-label="4.9 stars from 34 verified Google reviews"
            >
              <Star className="h-3.5 w-3.5 fill-current" />
              <span className="font-mono font-semibold">{BUSINESS_INFO.rating}</span>
              <span className="text-slate-400">({BUSINESS_INFO.reviewCount})</span>
            </button>
          </div>

          {/* Primary Navigation */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => navigate(item.route)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#F59E0B]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="hidden items-center gap-4 shrink-0 sm:flex">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 font-mono text-xs font-semibold text-slate-200 transition-colors hover:text-[#F59E0B]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => navigate('/estimator')}
              className="whitespace-nowrap shrink-0 rounded-lg bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#0F172A] transition-colors hover:bg-[#D97706]"
            >
              Instant Quote
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#0B1120] px-4 pb-5 pt-3 lg:hidden">
            <div className="mb-3 flex items-center justify-between text-xs text-slate-300">
              <span className="inline-flex items-center gap-1 font-medium text-[#10B981]">
                <Star className="h-3.5 w-3.5 fill-current" />
                {BUSINESS_INFO.rating} Google Rating ({BUSINESS_INFO.reviewCount} Reviews)
              </span>
              <span className="text-slate-400">Irvine, CA</span>
            </div>
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => navigate(item.route)}
                    className={`rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      active ? 'bg-[#F59E0B]/15 text-[#F59E0B]' : 'text-slate-200 hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20 sm:pb-0">{children}</main>

      {/* Footer */}
      <footer className="bg-[#0B1120] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F59E0B] text-[#0F172A]">
                  <Sun className="h-5 w-5 stroke-[2.5]" />
                </span>
                <span className="font-display text-lg font-extrabold tracking-tight text-white">
                  {BUSINESS_INFO.name}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                Irvine’s residential solar energy, NEM 3.0 battery storage, and Class-A architectural roofing
                contractor serving homeowners across Orange County.
              </p>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#10B981]">
                <Star className="h-4 w-4 fill-current" />
                {BUSINESS_INFO.rating} ★ ({BUSINESS_INFO.reviewCount} Verified Google Reviews)
              </p>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">Navigation</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => navigate(item.route)}
                      className="text-slate-400 transition-colors hover:text-[#F59E0B]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white">Orange County Coverage</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li>Irvine (Turtle Rock · Woodbridge)</li>
                <li>Newport Beach &amp; Corona del Mar</li>
                <li>Tustin &amp; Tustin Ranch</li>
                <li>Costa Mesa</li>
                <li>Laguna Niguel &amp; Mission Viejo</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-sm font-bold text-white">Irvine Office</h3>
              <p className="flex items-start gap-2.5 text-sm text-slate-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 font-mono text-sm font-semibold text-white transition-colors hover:text-[#F59E0B]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                {BUSINESS_INFO.phoneIntl}
              </a>
              <p className="flex items-center gap-2.5 text-sm text-slate-400">
                <Clock className="h-4 w-4 shrink-0 text-[#10B981]" />
                <span>{BUSINESS_INFO.hoursShort}</span>
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved. {BUSINESS_INFO.licenseNote}.</p>
            <button
              type="button"
              onClick={onOpenStaffPortal}
              className="text-slate-500 underline-offset-4 transition-colors hover:text-slate-300 hover:underline"
            >
              Staff Lead Portal
            </button>
          </div>
        </div>
      </footer>

      {/* Compact Sticky Mobile Bottom CTA Bar (<= 56px height) */}
      <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0B1120]/95 px-3 py-2 backdrop-blur-md sm:hidden">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => navigate('/estimator')}
            className="flex h-11 items-center justify-center rounded-lg bg-[#F59E0B] px-3 text-xs font-bold text-[#0F172A] whitespace-nowrap"
          >
            Instant Solar &amp; Roof Quote
          </button>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="flex h-11 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/10 px-3 font-mono text-xs font-semibold text-white whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[#F59E0B]" />
            Call {BUSINESS_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
