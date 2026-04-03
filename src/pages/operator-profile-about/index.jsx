import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ProfileHeader from './components/ProfileHeader';
import BackgroundClearance from './components/BackgroundClearance';
import OperationalPhilosophy from './components/OperationalPhilosophy';
import CoreCompetencies from './components/CoreCompetencies';
import CareerTimeline from './components/CareerTimeline';
import PersonalInterests from './components/PersonalInterests';
import Icon from '../../components/AppIcon';

const OperatorProfileAbout = () => {
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Operator Profile - About | Dawn Light Security</title>
        <meta name="description" content="Professional security dossier of Alex Rodriguez - Elite cybersecurity consultant and full-stack developer specializing in security-first development methodologies." />
        <meta name="keywords" content="cybersecurity consultant, security engineer, penetration testing, secure development, CISSP, ethical hacker" />
        <meta property="og:title" content="Operator Profile - About | Dawn Light Security" />
        <meta property="og:description" content="Professional security dossier showcasing expertise in cybersecurity, secure development, and enterprise security solutions." />
        <meta property="og:type" content="profile" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Main Content */}
        <main className="pt-16">
          {/* Hero Section */}
          <section className="relative py-16 overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-surface/20 to-background"></div>
            <div className="absolute inset-0 opacity-5">
              <div className="matrix-bg h-full w-full"></div>
            </div>
            
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Breadcrumb */}
              <nav className="flex items-center space-x-2 text-sm font-mono text-cyber-text-secondary mb-8">
                <span>Dawn Light</span>
                <Icon name="ChevronRight" size={14} />
                <span>Security Dossier</span>
                <Icon name="ChevronRight" size={14} />
                <span className="text-cyber-primary">Operator Profile</span>
              </nav>

              {/* Page Header */}
              <div className="text-center mb-12">
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center cyber-glow">
                    <Icon name="User" size={24} className="text-background" />
                  </div>
                  <h1 className="text-4xl md:text-5xl font-mono font-bold text-cyber-text-primary">
                    Operator Profile
                  </h1>
                </div>
                <p className="text-xl text-cyber-text-secondary font-mono max-w-3xl mx-auto leading-relaxed">
                  Classified security dossier containing professional background, operational philosophy, 
                  and comprehensive capability assessment of cybersecurity specialist.
                </p>
                
                {/* Security Classification */}
                <div className="flex items-center justify-center space-x-4 mt-6">
                  <div className="px-4 py-2 bg-cyber-primary/20 border border-cyber-primary rounded-full">
                    <span className="text-xs font-mono text-cyber-primary font-semibold">CLASSIFICATION: PROFESSIONAL</span>
                  </div>
                  <div className="px-4 py-2 bg-cyber-secondary/20 border border-cyber-secondary rounded-full">
                    <span className="text-xs font-mono text-cyber-secondary font-semibold">STATUS: ACTIVE</span>
                  </div>
                </div>
              </div>

              {/* Profile Header Component */}
              <ProfileHeader />
            </div>
          </section>

          {/* Content Sections */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
              {/* Background Clearance */}
              <BackgroundClearance />

              {/* Operational Philosophy */}
              <OperationalPhilosophy />

              {/* Core Competencies */}
              <CoreCompetencies />

              {/* Career Timeline */}
              <CareerTimeline />

              {/* Personal Interests */}
              <PersonalInterests />
            </div>
          </section>

          {/* Call to Action Section */}
          <section className="py-16 bg-gradient-to-br from-cyber-surface/50 to-background border-t border-cyber-primary/20">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <div className="bg-card rounded-xl p-8 cyber-border">
                <div className="flex items-center justify-center space-x-3 mb-6">
                  <Icon name="Shield" size={32} className="text-cyber-primary" />
                  <h2 className="text-3xl font-mono font-bold text-cyber-text-primary">Ready for Mission Deployment</h2>
                </div>
                
                <p className="text-cyber-text-secondary font-mono text-lg mb-8 leading-relaxed">
                  With proven expertise in cybersecurity and secure development, I'm ready to tackle your most challenging security objectives. Let's discuss how my skills can strengthen your digital defenses.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-8 py-4 bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background font-mono font-semibold rounded-lg hover:shadow-cyber-glow-lg transition-all duration-300 flex items-center justify-center space-x-2">
                    <Icon name="MessageSquare" size={20} />
                    <span>Initiate Secure Contact</span>
                  </button>
                  
                  {/* <button className="px-8 py-4 border border-cyber-primary text-cyber-primary font-mono font-semibold rounded-lg hover:bg-cyber-primary hover:text-background cyber-glow-hover transition-all duration-300 flex items-center justify-center space-x-2">
                    <Icon name="Download" size={20} />
                    <span>Download Credentials</span>
                  </button> */}
                </div>
                
                {/* Security Metrics */}
                <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-cyber-primary/20">
                  <div className="text-center">
                    <div className="text-2xl font-mono font-bold text-cyber-primary mb-1">99.9%</div>
                    <div className="text-cyber-text-secondary font-mono text-sm">Security Uptime</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-mono font-bold text-cyber-secondary mb-1">&lt;24h</div>
                    <div className="text-cyber-text-secondary font-mono text-sm">Response Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-mono font-bold text-cyber-primary mb-1">150+</div>
                    <div className="text-cyber-text-secondary font-mono text-sm">Missions Completed</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="bg-card border-t border-cyber-primary/20 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-3 mb-4 md:mb-0">
                <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={16} className="text-background" />
                </div>
                <span className="font-mono text-cyber-text-primary font-semibold">Dawn Light Security</span>
              </div>
              
              <div className="text-center md:text-right">
                <p className="text-cyber-text-secondary font-mono text-sm">
                  © {new Date()?.getFullYear()} Dawn Light Security. All rights reserved.
                </p>
                <p className="text-cyber-text-secondary font-mono text-xs mt-1">
                  Securing digital futures through expert craftsmanship
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default OperatorProfileAbout;