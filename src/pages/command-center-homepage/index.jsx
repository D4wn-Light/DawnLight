import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from './components/HeroSection';
import SkillsRadar from './components/SkillsRadar';
import GitHubActivity from './components/GitHubActivity';
import SecurityMetrics from './components/SecurityMetrics';
import ClientShowcase from './components/ClientShowcase';
import FeaturedProjects from './components/FeaturedProjects';

const CommandCenterHomepage = () => {
  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Dawn Light - Security-First Development That Scales</title>
        <meta name="description" content="Elite cybersecurity professional specializing in secure mobile development, enterprise system hardening, and full-stack solutions. Transform your security posture with proven expertise." />
        <meta name="keywords" content="cybersecurity, mobile security, penetration testing, full-stack development, security consulting, enterprise security" />
        <meta property="og:title" content="Dawn Light - Security-First Development That Scales" />
        <meta property="og:description" content="Elite cybersecurity professional delivering enterprise-grade security solutions and secure development practices." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/command-center-homepage" />
      </Helmet>

      <div className="min-h-screen bg-background">
        {/* Hero Section with Animated Command Center */}
        <HeroSection />

        {/* Interactive Skills Radar Chart */}
        <SkillsRadar />

        {/* Live GitHub Contribution Activity */}
        {/* <GitHubActivity /> */}

        {/* Real-time Security Metrics Dashboard */}
        {/* <SecurityMetrics /> */}

        {/* Client Success Stories and Testimonials */}
        {/* <ClientShowcase /> */}

        {/* Featured Project Case Studies */}
        <FeaturedProjects />

        {/* Background Matrix Effect */}
        <div className="fixed inset-0 pointer-events-none opacity-5 z-0">
          <div className="matrix-bg h-full w-full"></div>
        </div>
      </div>
    </>
  );
};

export default CommandCenterHomepage;