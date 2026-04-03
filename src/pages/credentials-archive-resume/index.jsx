import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ExecutiveSummary from './components/ExecutiveSummary';
import CoreCompetencies from './components/CoreCompetencies';
import ProfessionalExperience from './components/ProfessionalExperience';
import CertificationsSection from './components/CertificationsSection';
import EducationSection from './components/EducationSection';
import DownloadSection from './components/DownloadSection';
import Icon from '../../components/AppIcon';

const CredentialsArchiveResume = () => {
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);

  const pageStats = {
    lastUpdated: "2024-12-11",
    version: "v3.2.1",
    securityLevel: "Classified",
    totalSections: 6
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Credentials Archive - Dawn Light Portfolio</title>
        <meta name="description" content="Comprehensive professional credentials, certifications, and resume for cybersecurity specialist and full-stack developer. Download secure PDF formats optimized for ATS systems and human recruiters." />
        <meta name="keywords" content="cybersecurity resume, developer CV, security clearance, certifications, professional credentials" />
      </Helmet>
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-4 h-4 bg-cyber-conversion rounded-full animate-glow-pulse"></div>
              <span className="text-sm font-mono text-cyber-text-secondary uppercase tracking-wider">
                Credentials Archive
              </span>
              <div className="w-4 h-4 bg-cyber-conversion rounded-full animate-glow-pulse"></div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-mono font-bold text-cyber-text-primary mb-6">
              Professional
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary">
                Credentials
              </span>
            </h1>
            
            <p className="text-xl text-cyber-text-secondary font-sans max-w-3xl mx-auto mb-8">
              Comprehensive professional documentation optimized for both ATS systems and human recruiters. 
              Secure, verified, and continuously updated with the latest achievements and certifications.
            </p>

            {/* Status Bar */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-mono">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-cyber-primary" />
                <span className="text-cyber-text-secondary">Updated: {pageStats?.lastUpdated}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="GitBranch" size={16} className="text-cyber-secondary" />
                <span className="text-cyber-text-secondary">Version: {pageStats?.version}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} className="text-cyber-conversion" />
                <span className="text-cyber-text-secondary">Security: {pageStats?.securityLevel}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Layers" size={16} className="text-cyber-primary" />
                <span className="text-cyber-text-secondary">Sections: {pageStats?.totalSections}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Main Content */}
      <main className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Executive Summary */}
          <section id="executive-summary">
            <ExecutiveSummary />
          </section>

          {/* Core Competencies */}
          <section id="core-competencies">
            <CoreCompetencies />
          </section>

          {/* Professional Experience */}
          <section id="professional-experience">
            <ProfessionalExperience />
          </section>

          {/* Certifications */}
          <section id="certifications">
            <CertificationsSection />
          </section>

          {/* Education */}
          <section id="education">
            <EducationSection />
          </section>

          {/* Download Section */}
          <section id="download-section">
            <DownloadSection />
          </section>
        </div>
      </main>
      {/* Quick Navigation Sidebar */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 hidden xl:block">
        <div className="bg-card border border-border rounded-lg p-3 cyber-glow">
          <div className="space-y-2">
            {[
              { id: 'executive-summary', name: 'Summary', icon: 'User' },
              { id: 'core-competencies', name: 'Skills', icon: 'Code' },
              { id: 'professional-experience', name: 'Experience', icon: 'Briefcase' },
              { id: 'certifications', name: 'Certs', icon: 'Award' },
              { id: 'education', name: 'Education', icon: 'GraduationCap' },
              { id: 'download-section', name: 'Download', icon: 'Download' }
            ]?.map((section) => (
              <button
                key={section?.id}
                onClick={() => document.getElementById(section?.id)?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center space-x-2 w-full p-2 rounded text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50 transition-all duration-300 group"
                title={section?.name}
              >
                <Icon name={section?.icon} size={16} className="group-hover:text-cyber-primary" />
                <span className="text-xs font-mono">{section?.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyber-primary/5 rounded-full blur-3xl animate-glow-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-secondary/5 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-128 h-128 bg-cyber-conversion/3 rounded-full blur-3xl animate-glow-pulse" style={{ animationDelay: '4s' }}></div>
      </div>
      {/* Scan Line Effect */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary/30 to-transparent animate-scan-line"></div>
      </div>
    </div>
  );
};

export default CredentialsArchiveResume;