import React from 'react';
import { FIRM_INFO } from '../data/constructionData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {FIRM_INFO.name}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {FIRM_INFO.address}
            </p>
            <p className="mt-2 font-mono text-xs text-slate-400">{FIRM_INFO.license}</p>
          </div>

          <nav aria-label="Footer Navigation" className="md:col-span-4">
            <p className="text-xs font-semibold text-slate-400">Sections</p>
            <ul className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              <li>
                <a
                  href="#overview"
                  onClick={(e) => handleLinkClick(e, 'overview')}
                  className="hover:text-white transition-colors"
                >
                  Overview
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleLinkClick(e, 'services')}
                  className="hover:text-white transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  onClick={(e) => handleLinkClick(e, 'projects')}
                  className="hover:text-white transition-colors"
                >
                  Completed Builds
                </a>
              </li>
              <li>
                <a
                  href="#enquiry"
                  onClick={(e) => handleLinkClick(e, 'enquiry')}
                  className="hover:text-white transition-colors"
                >
                  Project Estimate
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-400">Estimating Desk</p>
            <p className="mt-3 font-mono text-sm text-slate-200">{FIRM_INFO.phone}</p>
            <p className="mt-1 font-mono text-xs text-slate-400 break-all">{FIRM_INFO.email}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {FIRM_INFO.name}. Fictional business demonstration website.</p>
          <p>Client-side validation prototype · No personal data transmitted.</p>
        </div>
      </div>
    </footer>
  );
}
