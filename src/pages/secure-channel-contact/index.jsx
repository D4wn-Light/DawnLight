import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import ContactForm from './components/ContactForm';
import ContactMethods from './components/ContactMethods';
import ResponseCommitments from './components/ResponseCommitments';
import SecurityIndicators from './components/SecurityIndicators';

const SecureChannelContact = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [isLoading, setIsLoading] = useState(true);
  const [securityLevel, setSecurityLevel] = useState(0);

  const tabs = [
    { id: 'contact', label: 'Contact Form', icon: 'MessageSquare', description: 'Secure messaging interface' },
    { id: 'methods', label: 'Contact Methods', icon: 'Phone', description: 'Multiple communication channels' },
    { id: 'commitments', label: 'Response Times', icon: 'Clock', description: 'Service level agreements' },
    { id: 'security', label: 'Security', icon: 'Shield', description: 'Privacy and protection measures' }
  ];

  useEffect(() => {
    // Simulate security initialization
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    // Animate security level
    const securityTimer = setInterval(() => {
      setSecurityLevel(prev => {
        if (prev < 100) {
          return prev + Math.random() * 10;
        }
        return 100;
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      clearInterval(securityTimer);
    };
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'contact':
        return <ContactForm />;
      case 'methods':
        return <ContactMethods />;
      case 'commitments':
        return <ResponseCommitments />;
      case 'security':
        return <SecurityIndicators />;
      default:
        return <ContactForm />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center mb-4 mx-auto animate-glow-pulse">
            <Icon name="Shield" size={32} className="text-background" />
          </div>
          <div className="space-y-2">
            <div className="text-lg font-mono font-semibold text-cyber-text-primary">
              Initializing Secure Channel
            </div>
            <div className="text-sm font-mono text-cyber-text-secondary">
              Establishing encrypted connection...
            </div>
            <div className="w-48 bg-cyber-surface rounded-full h-2 mx-auto">
              <div 
                className="bg-gradient-to-r from-cyber-primary to-cyber-secondary h-2 rounded-full transition-all duration-300"
                style={{ width: `${Math.min(securityLevel, 100)}%` }}
              ></div>
            </div>
            <div className="text-xs font-mono text-cyber-primary">
              {Math.round(Math.min(securityLevel, 100))}% Complete
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Secure Channel - Contact | Dawn Light Portfolio</title>
        <meta name="description" content="Secure encrypted communication channel for project inquiries, consultations, and professional networking. 24-hour response guarantee with multiple contact methods." />
        <meta name="keywords" content="secure contact, encrypted communication, cybersecurity consultation, project inquiry, professional networking" />
        <meta property="og:title" content="Secure Channel - Contact | Dawn Light Portfolio" />
        <meta property="og:description" content="Professional contact interface with encrypted communication and guaranteed response times." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/secure-channel-contact" />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-cyber-secondary/5"></div>
          <div className="absolute inset-0 matrix-bg"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center cyber-glow">
                  <Icon name="MessageSquare" size={32} className="text-background" />
                </div>
                <div className="w-2 h-2 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
                <div className="text-sm font-mono text-cyber-secondary">SECURE CHANNEL ACTIVE</div>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-mono font-bold text-cyber-text-primary mb-6">
                Secure
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary"> Channel</span>
              </h1>
              
              <p className="text-xl text-cyber-text-secondary font-mono max-w-3xl mx-auto mb-8">
                Encrypted communication portal for project inquiries, security consultations, and professional networking. 
                All transmissions secured with military-grade encryption.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <div className="flex items-center space-x-2 px-4 py-2 bg-cyber-surface border border-cyber-primary/30 rounded-lg">
                  <Icon name="Shield" size={16} className="text-cyber-secondary" />
                  <span className="text-sm font-mono text-cyber-text-primary">End-to-End Encrypted</span>
                </div>
                
                <div className="flex items-center space-x-2 px-4 py-2 bg-cyber-surface border border-cyber-primary/30 rounded-lg">
                  <Icon name="Clock" size={16} className="text-cyber-secondary" />
                  <span className="text-sm font-mono text-cyber-text-primary">24-Hour Response</span>
                </div>
                
                <div className="flex items-center space-x-2 px-4 py-2 bg-cyber-surface border border-cyber-primary/30 rounded-lg">
                  <Icon name="Eye" size={16} className="text-cyber-secondary" />
                  <span className="text-sm font-mono text-cyber-text-primary">GDPR Compliant</span>
                </div>
              </div>

              <div className="text-sm font-mono text-cyber-text-secondary">
                Last security scan: <span className="text-cyber-primary">2025-01-11 22:10:46 EST</span> • 
                Status: <span className="text-cyber-secondary">ALL SYSTEMS SECURE</span>
              </div>
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="py-8 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-2">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-3 px-6 py-3 rounded-lg font-mono text-sm transition-all duration-300 ${
                    activeTab === tab?.id
                      ? 'bg-cyber-surface border border-cyber-primary text-cyber-primary cyber-glow' :'bg-card border border-border text-cyber-text-secondary hover:text-cyber-primary hover:border-cyber-primary/50'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <div className="text-left">
                    <div className="font-semibold">{tab?.label}</div>
                    <div className="text-xs opacity-70">{tab?.description}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Tab Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="transition-all duration-500">
              {renderTabContent()}
            </div>
          </div>
        </section>

        {/* Emergency Contact Banner */}
        <section className="py-8 bg-gradient-to-r from-error/10 to-warning/10 border-y border-error/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-error to-warning rounded-lg flex items-center justify-center animate-glow-pulse">
                  <Icon name="AlertTriangle" size={24} className="text-background" />
                </div>
                <div>
                  <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">
                    Emergency Security Hotline
                  </h3>
                  <p className="text-sm font-mono text-cyber-text-secondary">
                    Critical security incidents • 24/7 immediate response
                  </p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+15551239999"
                  className="flex items-center space-x-2 px-6 py-3 bg-error hover:bg-error/80 text-background rounded-lg font-mono text-sm transition-colors duration-300"
                >
                  <Icon name="Phone" size={16} />
                  <span>+1 (555) 123-9999</span>
                </a>
                
                <a
                  href="mailto:emergency@Dawn Light.dev"
                  className="flex items-center space-x-2 px-6 py-3 bg-warning hover:bg-warning/80 text-background rounded-lg font-mono text-sm transition-colors duration-300"
                >
                  <Icon name="Mail" size={16} />
                  <span>Emergency Email</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
                  <Icon name="Shield" size={16} className="text-background" />
                </div>
                <span className="text-lg font-mono font-semibold text-cyber-text-primary">Dawn Light</span>
              </div>
              
              <p className="text-sm font-mono text-cyber-text-secondary mb-4">
                Secure communications powered by military-grade encryption
              </p>
              
              <div className="flex flex-wrap justify-center gap-6 text-xs font-mono text-cyber-text-secondary">
                <button onClick={() => window.open('/privacy-policy', '_blank')} className="hover:text-cyber-primary transition-colors duration-300">
                  Privacy Policy
                </button>
                <button onClick={() => window.open('/terms-of-service', '_blank')} className="hover:text-cyber-primary transition-colors duration-300">
                  Terms of Service
                </button>
                <button onClick={() => window.open('/security-policy', '_blank')} className="hover:text-cyber-primary transition-colors duration-300">
                  Security Policy
                </button>
                <button onClick={() => window.open('/data-processing', '_blank')} className="hover:text-cyber-primary transition-colors duration-300">
                  Data Processing
                </button>
              </div>
              
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-xs font-mono text-cyber-text-secondary">
                  © {new Date()?.getFullYear()} Dawn Light. All rights reserved. • 
                  Last updated: January 11, 2025 • 
                  Security Level: <span className="text-cyber-secondary">MAXIMUM</span>
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default SecureChannelContact;