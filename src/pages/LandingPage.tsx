import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  SHOP_INFO,
  WORKSHOP_STANDARDS,
  CUSTOMER_REVIEWS,
} from '../data/shopData';

export const LandingPage: React.FC = () => {
  return (
    <div className="bg-[#FAF9F6] text-neutral-900">
      {/* HERO */}
      <section
        id="home"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-7">
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.14em] uppercase text-neutral-500">
              {SHOP_INFO.descriptor}
            </p>

            <h1 className="text-[2rem] sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-neutral-950 leading-[1.12] sm:leading-[1.08]">
              Automotive electrical care &amp; genuine Exide batteries.
            </h1>

            <p className="text-sm sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
              Precision car wiring diagnostics, cell dynamo and starter overhauling, and factory-sealed two- and four-wheeler Exide batteries on Bhuj–Nakhatrana Road.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <a
                href={`tel:${SHOP_INFO.phoneClean}`}
                className="inline-flex items-center justify-center min-h-[44px] bg-neutral-900 hover:bg-neutral-800 text-white text-sm font-medium px-6 py-3 rounded-lg transition tabular-nums"
              >
                Call {SHOP_INFO.phone}
              </a>

              <a
                href={`https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%20Shakti%20Auto%20Electric,%20I%20need%20help%20with%20my%20vehicle`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1 min-h-[44px] border border-neutral-300 hover:border-neutral-900 text-neutral-900 text-sm font-medium px-6 py-3 rounded-lg transition"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 aspect-[16/10] lg:aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80"
                alt="Shakti Auto Electric workshop in Mankuwa"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Quiet Fact Strip */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div>
            <p className="font-display text-xl sm:text-2xl font-semibold text-neutral-950">
              25+ years
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Serving Mankuwa since 1998 · wiring, alternator &amp; starter repair
            </p>
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-semibold text-neutral-950">
              Exide 2W &amp; 4W
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Official digital GST warranty &amp; complimentary load testing
            </p>
          </div>
          <div>
            <p className="font-display text-xl sm:text-2xl font-semibold text-neutral-950">
              {SHOP_INFO.rating} / 5.0
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Rated by {SHOP_INFO.reviewCount} local &amp; highway motorists
            </p>
          </div>
        </div>
      </section>

      {/* WARRANTY & WORKSHOP STANDARDS */}
      <section id="trust" className="border-t border-neutral-200 bg-white py-14 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-brand-red">
              Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950 leading-tight">
              Built on clear diagnostics &amp; genuine parts.
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Every battery and electrical repair is handled with straightforward pricing and factory-backed warranty support.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {WORKSHOP_STANDARDS.map((item) => (
              <div
                key={item.number}
                className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 text-xs font-mono text-neutral-400">
                  {item.number}
                </span>
                <h3 className="sm:col-span-4 font-display text-base font-semibold text-neutral-950">
                  {item.title}
                </h3>
                <p className="sm:col-span-6 text-sm text-neutral-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section id="reviews" className="border-t border-neutral-200 bg-[#FAF9F6] py-14 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-neutral-500">
                Customer Notes
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">
                Trusted by drivers across Mankuwa.
              </h2>
            </div>

            <p className="text-sm text-neutral-500 tabular-nums">
              {SHOP_INFO.rating} average rating · {SHOP_INFO.reviewCount} reviews
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {CUSTOMER_REVIEWS.map((review) => (
              <figure
                key={review.id}
                className="border-t border-neutral-300 pt-5 sm:pt-6 flex flex-col justify-between space-y-5 sm:space-y-6 last:md:col-span-2 last:lg:col-span-1"
              >
                <blockquote className="text-sm text-neutral-700 leading-relaxed">
                  “{review.comment}”
                </blockquote>

                <figcaption className="space-y-0.5">
                  <p className="text-sm font-medium text-neutral-950">{review.name}</p>
                  <p className="text-xs text-neutral-500">{review.vehicle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION, HOURS & MAP */}
      <section id="location" className="border-t border-neutral-200 bg-white py-14 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-neutral-500">
                Visit the Workshop
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-950">
                Mankuwa, Gujarat
              </h2>
            </div>

            <dl className="divide-y divide-neutral-200 border-t border-b border-neutral-200 text-sm">
              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-xs sm:text-sm text-neutral-500">Address</dt>
                <dd className="sm:col-span-2 text-neutral-900">
                  {SHOP_INFO.address}
                  <span className="block text-xs text-neutral-400 mt-0.5">
                    {SHOP_INFO.plusCode}
                  </span>
                </dd>
              </div>

              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-xs sm:text-sm text-neutral-500">Hours</dt>
                <dd className="sm:col-span-2 text-neutral-900">{SHOP_INFO.hoursFull}</dd>
              </div>

              <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                <dt className="text-xs sm:text-sm text-neutral-500">Phone</dt>
                <dd className="sm:col-span-2">
                  <a
                    href={`tel:${SHOP_INFO.phoneClean}`}
                    className="text-neutral-950 font-medium hover:underline underline-offset-4 tabular-nums inline-block py-0.5"
                  >
                    {SHOP_INFO.phone}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-5 text-sm font-medium">
              <a
                href={SHOP_INFO.mapsLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-neutral-900 hover:bg-neutral-800 text-white px-5 py-2.5 rounded-lg transition"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/${SHOP_INFO.whatsappNumber}?text=Hi%20Shakti%20Auto%20Electric,%20I%20am%20visiting%20your%20shop`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1 min-h-[44px] text-neutral-700 hover:text-neutral-950 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-900 transition px-2"
              >
                <span>Message on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
              <iframe
                title="Shakti Auto Electric Location Map"
                src={SHOP_INFO.mapsEmbedUrl}
                className="w-full h-[280px] sm:h-[360px] lg:h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
