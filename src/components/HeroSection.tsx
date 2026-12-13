import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FIRM_INFO, HERO_METRICS } from '../data/constructionData';
import { HeroBlueprintIllustration } from './ArchitecturalVisuals';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="overview"
      aria-labelledby="hero-heading"
      className="border-b border-slate-200 bg-white pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Primary Proposition */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-slate-600">
                <span>{FIRM_INFO.region}</span>
                <span className="mx-2 text-slate-400" aria-hidden="true">
                  ·
                </span>
                <span>Commercial &amp; Structural General Contractor</span>
              </p>

              <h1
                id="hero-heading"
                className="mt-4 font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-slate-900 text-balance"
              >
                Predictable structures built to exact tolerances.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Bramwell Construction delivers commercial ground-up facilities, architectural
                custom residences, and seismic structural retrofits under transparent Guaranteed
                Maximum Price contracts.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('enquiry')}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-sky-800 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request Project Estimate</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  Explore Services
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="font-mono">{FIRM_INFO.license}</span>
              <span aria-hidden="true">·</span>
              <span>{FIRM_INFO.turnaround}</span>
            </div>
          </div>

          {/* Dominant Visual Carrier */}
          <div className="lg:col-span-6">
            <HeroBlueprintIllustration />
          </div>
        </div>

        {/* Full-Width 4-Column Quantified Proof Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="p-5 sm:p-6">
              <p className="font-display text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{metric.label}</p>
              <p className="mt-1 text-xs text-slate-500">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
