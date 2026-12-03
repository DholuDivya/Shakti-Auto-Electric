import React from 'react';
import { SHOP_INFO } from '../data/shopData';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-neutral-200 bg-[#FAF9F6] text-neutral-600">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 text-neutral-900 font-display font-semibold text-base">
            <img
              src="/logo.png"
              alt="Shakti Auto Electric logo"
              className="h-6 w-auto object-contain shrink-0"
            />
            <span>{SHOP_INFO.name}</span>
          </div>
          <p className="text-xs text-neutral-500">
            {SHOP_INFO.address} · {SHOP_INFO.hours}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-600">
          <a href={`tel:${SHOP_INFO.phoneClean}`} className="hover:text-neutral-900 transition">
            {SHOP_INFO.phone}
          </a>
          <a
            href={`https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%20Shakti%20Auto%20Electric,%20I%20have%20an%20inquiry`}
            target="_blank"
            rel="noreferrer"
            className="hover:text-neutral-900 transition"
          >
            WhatsApp
          </a>
          <a
            href={SHOP_INFO.mapsLink}
            target="_blank"
            rel="noreferrer"
            className="hover:text-neutral-900 transition"
          >
            Google Maps
          </a>
        </div>
      </div>

      <div className="border-t border-neutral-200/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row justify-between items-center text-[11px] text-neutral-400 gap-2">
          <span>© {new Date().getFullYear()} {SHOP_INFO.name}</span>
          <span>{SHOP_INFO.descriptor}</span>
        </div>
      </div>
    </footer>
  );
};
