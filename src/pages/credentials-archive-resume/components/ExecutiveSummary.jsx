import React from 'react';
import Icon from '../../../components/AppIcon';

const ExecutiveSummary = () => {
  const summaryData = {
    title: "Senior Cybersecurity Developer & Mobile Security Specialist",
    summary: `Elite cybersecurity professional with 8+ years of experience architecting secure, scalable solutions for Fortune 500 enterprises and high-growth startups. Proven track record of reducing security vulnerabilities by 85% while maintaining zero-downtime deployments across 50+ mission-critical applications. Expert in mobile security frameworks, penetration testing, and incident response with active security clearances and continuous threat intelligence research.`,
    highlights: [
      "Led incident response for Fortune 500 client data breach, containing threat within 2 hours",
      "Architected mobile security framework adopted by 15+ enterprise clients",
      "Reduced deployment time by 70% through automated security testing pipelines",
      "Mentored 12+ junior developers in secure coding practices and threat modeling"
    ],
    clearanceLevel: "Secret",
    yearsExperience: 8,
    projectsCompleted: 127
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <div className="flex items-start justify-between mb-6">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-3 h-3 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
            <span className="text-xs font-mono text-cyber-text-secondary uppercase tracking-wider">
              Executive Summary
            </span>
          </div>
          <h2 className="text-2xl font-mono font-bold text-cyber-text-primary mb-3">
            {summaryData?.title}
          </h2>
        </div>
        
        <div className="flex items-center space-x-4 text-right">
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-primary">
              {summaryData?.yearsExperience}+
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">Years</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-secondary">
              {summaryData?.projectsCompleted}
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">Projects</div>
          </div>
        </div>
      </div>
      <div className="mb-6">
        <p className="text-cyber-text-secondary leading-relaxed font-sans">
          {summaryData?.summary}
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-mono font-semibold text-cyber-text-primary mb-3 flex items-center">
            <Icon name="Target" size={16} className="mr-2 text-cyber-primary" />
            Key Achievements
          </h3>
          <ul className="space-y-2">
            {summaryData?.highlights?.map((highlight, index) => (
              <li key={index} className="flex items-start space-x-2">
                <Icon name="ChevronRight" size={14} className="text-cyber-secondary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-cyber-text-secondary font-sans">{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <div className="bg-cyber-surface rounded-lg p-4 border border-cyber-primary/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono text-cyber-text-secondary">Security Clearance</span>
              <Icon name="Shield" size={16} className="text-cyber-primary" />
            </div>
            <div className="text-lg font-mono font-bold text-cyber-primary">
              {summaryData?.clearanceLevel}
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">
              Active • Renewed 2024
            </div>
          </div>

          <div className="bg-cyber-surface rounded-lg p-4 border border-cyber-secondary/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-mono text-cyber-text-secondary">Availability</span>
              <Icon name="Clock" size={16} className="text-cyber-secondary" />
            </div>
            <div className="text-lg font-mono font-bold text-cyber-secondary">
              Immediate
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">
              Remote • Hybrid • On-site
            </div>
          </div>
        </div>
      </div>
      {/* Animated border effect */}
      <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-cyber-primary/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
    </div>
  );
};

export default ExecutiveSummary;