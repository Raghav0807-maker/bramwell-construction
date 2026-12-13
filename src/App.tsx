/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectTypeOption } from './data/constructionData';

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<ProjectTypeOption>(
    'Commercial Ground-Up'
  );

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForEstimate = (projectType: ProjectTypeOption) => {
    setSelectedProjectType(projectType);
    scrollToSection('enquiry');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header onNavigate={scrollToSection} />

      <main id="main-content" className="flex-1">
        <HeroSection onNavigate={scrollToSection} />
        <ServicesSection onSelectServiceForEstimate={handleSelectServiceForEstimate} />
        <EnquirySection
          selectedProjectType={selectedProjectType}
          onProjectTypeChange={setSelectedProjectType}
        />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
