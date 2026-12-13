import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  COMPLETED_BUILDS,
  ProjectCategory,
  ProjectTypeOption,
  SERVICES,
} from '../data/constructionData';
import { ProjectElevationGraphic } from './ArchitecturalVisuals';

interface ServicesSectionProps {
  onSelectServiceForEstimate: (projectType: ProjectTypeOption) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'residential', label: 'Residential' },
  { id: 'structural', label: 'Seismic & Structural' },
];

export function ServicesSection({ onSelectServiceForEstimate }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const filteredBuilds =
    activeCategory === 'all'
      ? COMPLETED_BUILDS
      : COMPLETED_BUILDS.filter((build) => build.category === activeCategory);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-slate-200 bg-slate-50 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Category Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2
              id="services-heading"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance"
            >
              Core Construction Services &amp; Delivery Standards
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Each division pairs dedicated site superintendents with open-book cost engineering.
              Select a capability below to pre-configure your project estimate request.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter services and projects by discipline"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(option.id)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Service Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredServices.map((service) => {
            const colSpanClass =
              activeCategory === 'all' && service.featuredSpan
                ? 'lg:col-span-7'
                : activeCategory === 'all'
                  ? 'lg:col-span-5'
                  : 'lg:col-span-6';

            return (
              <article
                key={service.id}
                className={`${colSpanClass} flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono font-medium text-sky-700">
                      {service.number} {service.projectType}
                    </span>
                    <span className="font-mono tabular-nums">{service.typicalTimeline}</span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 bg-slate-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                  <div>
                    <p className="text-xs text-slate-500">Typical Structural Cost Range</p>
                    <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                      {service.costRateRange}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForEstimate(service.projectType)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition-colors duration-150 hover:border-sky-700 hover:text-sky-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Estimate This Scope</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Adjacent Proof of Impact: Completed Builds & Client Outcomes */}
        <div id="projects" className="mt-16 border-t border-slate-200 pt-14">
          <div className="max-w-2xl">
            <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Verified Field Outcomes &amp; Completed Builds
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              Representative Pacific Northwest commissions audited for schedule compliance, energy
              envelope performance, and final closeout accuracy.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredBuilds.map((build) => (
              <article
                key={build.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <div>
                  <ProjectElevationGraphic variant={build.visualVariant} title={build.title} />

                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{build.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{build.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{build.areaSqFt}</span>
                  </div>

                  <h4 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {build.title}
                  </h4>

                  <p className="mt-2 text-sm font-medium text-sky-800">{build.deliveryOutcome}</p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="mb-3 flex items-baseline justify-between text-xs">
                    <span className="text-slate-500">Final Contract Value</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {build.contractValue}
                    </span>
                  </div>

                  <blockquote className="text-xs leading-relaxed text-slate-600">
                    “{build.clientQuote.text}”
                  </blockquote>
                  <p className="mt-2.5 text-xs font-semibold text-slate-900">
                    {build.clientQuote.author}
                    <span className="font-normal text-slate-500">
                      {' '}
                      — {build.clientQuote.role}, {build.clientQuote.organization}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
