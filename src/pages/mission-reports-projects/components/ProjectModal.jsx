import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !project) return null;

  const tabs = [
    { id: 'overview', label: 'Mission Overview', icon: 'FileText' },
    { id: 'architecture', label: 'Solution Architecture', icon: 'Network' },
    { id: 'security', label: 'Security Implementation', icon: 'Shield' },
    { id: 'results', label: 'Impact Analysis', icon: 'TrendingUp' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Challenge Assessment
              </h4>
              <p className="text-cyber-text-secondary leading-relaxed">
                {project?.challenge}
              </p>
            </div>
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Objectives
              </h4>
              <ul className="space-y-2">
                {project?.objectives?.map((objective, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Icon name="CheckCircle" size={16} className="text-cyber-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-cyber-text-secondary">{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Timeline & Scope
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-cyber-surface p-4 rounded-lg">
                  <div className="text-sm font-mono text-cyber-text-secondary mb-1">Duration</div>
                  <div className="text-lg font-mono font-bold text-cyber-primary">{project?.duration}</div>
                </div>
                <div className="bg-cyber-surface p-4 rounded-lg">
                  <div className="text-sm font-mono text-cyber-text-secondary mb-1">Team Size</div>
                  <div className="text-lg font-mono font-bold text-cyber-primary">{project?.teamSize || '3-5 Members'}</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'architecture':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                System Architecture
              </h4>
              <div className="bg-cyber-surface p-4 rounded-lg mb-4">
                <Image
                  src={project?.architectureDiagram || "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop"}
                  alt="System Architecture Diagram"
                  className="w-full h-64 object-cover rounded"
                />
              </div>
              <p className="text-cyber-text-secondary leading-relaxed">
                {project?.architectureDescription || `The solution implements a microservices architecture with containerized deployment, ensuring scalability and security isolation. Key components include API gateways, service mesh for inter-service communication, and comprehensive monitoring systems.`}
              </p>
            </div>
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Technology Stack
              </h4>
              <div className="grid grid-cols-3 gap-4">
                {project?.technologies?.map((tech, index) => (
                  <div key={index} className="bg-cyber-surface p-3 rounded-lg text-center">
                    <div className="text-sm font-mono text-cyber-primary font-semibold">{tech}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Security Measures Implemented
              </h4>
              <div className="space-y-4">
                {project?.securityMeasures?.map((measure, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-cyber-surface rounded-lg">
                    <Icon name="Shield" size={16} className="text-cyber-secondary mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="font-mono font-semibold text-cyber-text-primary mb-1">{measure?.title}</div>
                      <div className="text-sm text-cyber-text-secondary">{measure?.description}</div>
                    </div>
                  </div>
                )) || (
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 bg-cyber-surface rounded-lg">
                      <Icon name="Shield" size={16} className="text-cyber-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-mono font-semibold text-cyber-text-primary mb-1">End-to-End Encryption</div>
                        <div className="text-sm text-cyber-text-secondary">Implemented AES-256 encryption for data at rest and TLS 1.3 for data in transit</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 p-4 bg-cyber-surface rounded-lg">
                      <Icon name="Shield" size={16} className="text-cyber-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-mono font-semibold text-cyber-text-primary mb-1">Multi-Factor Authentication</div>
                        <div className="text-sm text-cyber-text-secondary">Integrated TOTP and biometric authentication with fallback mechanisms</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 p-4 bg-cyber-surface rounded-lg">
                      <Icon name="Shield" size={16} className="text-cyber-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="font-mono font-semibold text-cyber-text-primary mb-1">Vulnerability Assessment</div>
                        <div className="text-sm text-cyber-text-secondary">Continuous security scanning with automated remediation workflows</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Compliance Standards
              </h4>
              <div className="flex flex-wrap gap-2">
                {(project?.compliance || ['SOC 2', 'PCI DSS', 'GDPR', 'ISO 27001'])?.map((standard, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-cyber-secondary/20 text-cyber-secondary border border-cyber-secondary/30 rounded-full text-sm font-mono"
                  >
                    {standard}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'results':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Key Performance Indicators
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {project?.metrics?.map((metric, index) => (
                  <div key={index} className="bg-cyber-surface p-4 rounded-lg text-center">
                    <div className="text-2xl font-mono font-bold text-cyber-primary mb-1">
                      {metric?.value}
                    </div>
                    <div className="text-sm font-mono text-cyber-text-secondary">
                      {metric?.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Business Impact
              </h4>
              <div className="space-y-4">
                {(project?.businessImpact || [
                  'Reduced security incidents by 95% through proactive threat detection',
                  'Improved system performance by 40% with optimized architecture',
                  'Achieved 99.9% uptime with redundant failover mechanisms',
                  'Enhanced user experience with 60% faster response times'
                ])?.map((impact, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Icon name="TrendingUp" size={16} className="text-cyber-secondary mt-0.5 flex-shrink-0" />
                    <span className="text-cyber-text-secondary">{impact}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-mono font-semibold text-cyber-text-primary mb-3">
                Client Testimonial
              </h4>
              <div className="bg-cyber-surface p-6 rounded-lg border-l-4 border-cyber-primary">
                <p className="text-cyber-text-secondary italic mb-4">
                  "{project?.testimonial || 'The security implementation exceeded our expectations. The team delivered a robust solution that not only met our compliance requirements but also improved our overall system performance significantly.'}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} className="text-background" />
                  </div>
                  <div>
                    <div className="font-mono font-semibold text-cyber-text-primary">
                      {project?.clientName || 'Chief Technology Officer'}
                    </div>
                    <div className="text-sm font-mono text-cyber-text-secondary">
                      {project?.clientCompany || 'Fortune 500 Financial Services'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-card border border-border rounded-lg shadow-cyber-glow overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-mono font-bold text-cyber-text-primary">
              {project?.title}
            </h2>
            <p className="text-sm font-mono text-cyber-text-secondary mt-1">
              {project?.category} • {project?.duration}
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-cyber-text-secondary hover:text-cyber-primary"
            iconName="X"
          >
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 font-mono text-sm transition-all duration-300 ${
                activeTab === tab?.id
                  ? 'text-cyber-primary bg-cyber-surface border-b-2 border-cyber-primary' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {renderTabContent()}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-cyber-surface/30">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Icon name="Calendar" size={16} className="text-cyber-text-secondary" />
              <span className="text-sm font-mono text-cyber-text-secondary">
                Completed: {project?.completedDate || 'Q2 2024'}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={16} className="text-cyber-text-secondary" />
              <span className="text-sm font-mono text-cyber-text-secondary">
                Team: {project?.teamSize || '5 Members'}
              </span>
            </div>
          </div>
          
          {/* <div className="flex space-x-3">
            <Button
              variant="outline"
              size="sm"
              className="border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background font-mono"
              iconName="ExternalLink"
              iconPosition="left"
            >
              Live Demo
            </Button>
            <Button
              variant="default"
              size="sm"
              className="bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background font-mono"
              iconName="Github"
              iconPosition="left"
            >
              View Code
            </Button>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;