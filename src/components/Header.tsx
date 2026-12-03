import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

const NAV_LINKS = [
  { label: 'Standards', href: '#trust' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#location' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-3 text-neutral-900 hover:opacity-85 transition"
        >
          <img
            src="/logo.png"
            alt="Shakti Auto Electric logo"
            className="h-7 w-auto object-contain shrink-0"
          />
          <span className="font-display font-semibold text-base sm:text-lg tracking-tight">
            {SHOP_INFO.name}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-neutral-600 hover:text-neutral-900 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5">
          <a
            href={`tel:${SHOP_INFO.phoneClean}`}
            className="text-sm font-medium text-neutral-900 hover:text-neutral-600 transition tabular-nums"
          >
            {SHOP_INFO.phone}
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-neutral-700 hover:text-neutral-900 transition"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-t border-neutral-200 px-5 py-5 space-y-4">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm text-neutral-700 hover:text-neutral-900"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
            <a
              href={`tel:${SHOP_INFO.phoneClean}`}
              className="text-sm font-medium text-neutral-900 tabular-nums"
            >
              {SHOP_INFO.phone}
            </a>
            <a
              href={`https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%20Shakti%20Auto%20Electric,%20I%20have%20an%20inquiry`}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-neutral-700 underline underline-offset-4 decoration-neutral-300"
            >
              WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
