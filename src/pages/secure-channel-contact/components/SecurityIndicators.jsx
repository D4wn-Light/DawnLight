import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SecurityIndicators = () => {
  const [securityStatus, setSecurityStatus] = useState({
    ssl: 'verified',
    encryption: 'active',
    privacy: 'compliant',
    monitoring: 'enabled'
  });
  
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(true);

  const securityFeatures = [
    {
      id: 'ssl',
      name: 'SSL/TLS Encryption',
      description: 'End-to-end encrypted data transmission',
      icon: 'Shield',
      status: securityStatus?.ssl,
      details: 'TLS 1.3 with 256-bit AES encryption'
    },
    {
      id: 'privacy',
      name: 'GDPR Compliance',
      description: 'Full compliance with data protection regulations',
      icon: 'Eye',
      status: securityStatus?.privacy,
      details: 'Data processed according to EU GDPR standards'
    },
    {
      id: 'encryption',
      name: 'Data Encryption',
      description: 'All form data encrypted before transmission',
      icon: 'Lock',
      status: securityStatus?.encryption,
      details: 'AES-256 encryption with RSA key exchange'
    },
    {
      id: 'monitoring',
      name: 'Security Monitoring',
      description: '24/7 threat detection and prevention',
      icon: 'Activity',
      status: securityStatus?.monitoring,
      details: 'Real-time intrusion detection system'
    }
  ];

  const certifications = [
    {
      name: 'ISO 27001',
      description: 'Information Security Management',
      icon: 'Award',
      verified: true
    },
    {
      name: 'SOC 2 Type II',
      description: 'Security and Availability Controls',
      icon: 'CheckCircle',
      verified: true
    },
    {
      name: 'OWASP Compliance',
      description: 'Web Application Security Standards',
      icon: 'Shield',
      verified: true
    },
    {
      name: 'PCI DSS',
      description: 'Payment Card Industry Standards',
      icon: 'CreditCard',
      verified: false
    }
  ];

  const privacyPolicies = [
    {
      title: 'Data Collection',
      description: 'We only collect information necessary for project communication and assessment.',
      icon: 'Database'
    },
    {
      title: 'Data Storage',
      description: 'All data is encrypted at rest and stored in secure, compliant data centers.',
      icon: 'HardDrive'
    },
    {
      title: 'Data Sharing',
      description: 'Your information is never shared with third parties without explicit consent.',
      icon: 'Users'
    },
    {
      title: 'Data Retention',
      description: 'Contact data is retained for 2 years or until project completion.',
      icon: 'Clock'
    }
  ];

  useEffect(() => {
    if (isScanning && scanProgress < 100) {
      const timer = setTimeout(() => {
        setScanProgress(prev => Math.min(prev + Math.random() * 15, 100));
      }, 200);
      return () => clearTimeout(timer);
    } else if (scanProgress >= 100) {
      setIsScanning(false);
    }
  }, [scanProgress, isScanning]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified':
      case 'active': case'compliant': case'enabled':
        return 'text-cyber-secondary';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      default:
        return 'text-cyber-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
      case 'active': case'compliant': case'enabled':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'error':
        return 'XCircle';
      default:
        return 'Circle';
    }
  };

  return (
    <div className="space-y-6">
      {/* Security Scan Status */}
      <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
              <Icon name="Scan" size={20} className="text-background" />
            </div>
            <div>
              <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Security Scan</h3>
              <p className="text-sm text-cyber-text-secondary font-mono">Real-time security verification</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-lg font-mono font-bold text-cyber-primary">
              {Math.round(scanProgress)}%
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">
              {isScanning ? 'Scanning...' : 'Complete'}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="w-full bg-cyber-surface rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-cyber-primary to-cyber-secondary h-2 rounded-full transition-all duration-300 animate-glow-pulse"
              style={{ width: `${scanProgress}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {securityFeatures?.map((feature) => (
            <div key={feature?.id} className="text-center">
              <div className={`w-8 h-8 mx-auto mb-2 rounded-lg flex items-center justify-center ${
                feature?.status === 'verified' || feature?.status === 'active' || feature?.status === 'compliant' || feature?.status === 'enabled'
                  ? 'bg-cyber-secondary/20' :'bg-cyber-surface'
              }`}>
                <Icon 
                  name={getStatusIcon(feature?.status)} 
                  size={16} 
                  className={getStatusColor(feature?.status)} 
                />
              </div>
              <div className="text-xs font-mono text-cyber-text-primary font-semibold">
                {feature?.name}
              </div>
              <div className={`text-xs font-mono capitalize ${getStatusColor(feature?.status)}`}>
                {feature?.status}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Security Features Detail */}
      <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
            <Icon name="Shield" size={16} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Security Features</h3>
            <p className="text-sm text-cyber-text-secondary font-mono">Comprehensive protection measures</p>
          </div>
        </div>

        <div className="space-y-4">
          {securityFeatures?.map((feature) => (
            <div
              key={feature?.id}
              className="flex items-start space-x-4 p-4 bg-cyber-surface rounded-lg hover:bg-cyber-surface/80 transition-colors duration-300"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                feature?.status === 'verified' || feature?.status === 'active' || feature?.status === 'compliant' || feature?.status === 'enabled'
                  ? 'bg-cyber-secondary/20' :'bg-cyber-surface'
              }`}>
                <Icon name={feature?.icon} size={18} className={getStatusColor(feature?.status)} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-mono font-semibold text-cyber-text-primary">
                    {feature?.name}
                  </h4>
                  <div className="flex items-center space-x-2">
                    <Icon name={getStatusIcon(feature?.status)} size={14} className={getStatusColor(feature?.status)} />
                    <span className={`text-xs font-mono capitalize ${getStatusColor(feature?.status)}`}>
                      {feature?.status}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-cyber-text-secondary font-mono mb-1">
                  {feature?.description}
                </p>
                <p className="text-xs text-cyber-text-secondary/70 font-mono">
                  {feature?.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Certifications */}
      <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
            <Icon name="Award" size={16} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Security Certifications</h3>
            <p className="text-sm text-cyber-text-secondary font-mono">Industry standard compliance</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications?.map((cert, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg border transition-all duration-300 ${
                cert?.verified 
                  ? 'bg-cyber-secondary/5 border-cyber-secondary/30 hover:border-cyber-secondary/50' :'bg-cyber-surface border-border hover:border-cyber-text-secondary/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={cert?.icon} 
                    size={18} 
                    className={cert?.verified ? 'text-cyber-secondary' : 'text-cyber-text-secondary'} 
                  />
                  <h4 className="text-sm font-mono font-semibold text-cyber-text-primary">
                    {cert?.name}
                  </h4>
                </div>
                
                {cert?.verified ? (
                  <div className="flex items-center space-x-1">
                    <Icon name="CheckCircle" size={14} className="text-cyber-secondary" />
                    <span className="text-xs font-mono text-cyber-secondary">VERIFIED</span>
                  </div>
                ) : (
                  <span className="text-xs font-mono text-cyber-text-secondary">PENDING</span>
                )}
              </div>
              
              <p className="text-xs text-cyber-text-secondary font-mono">
                {cert?.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      {/* Privacy Policy */}
      <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
            <Icon name="FileText" size={16} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Privacy & Data Handling</h3>
            <p className="text-sm text-cyber-text-secondary font-mono">Transparent data practices</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {privacyPolicies?.map((policy, index) => (
            <div key={index} className="p-4 bg-cyber-surface rounded-lg">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-cyber-primary/20 rounded-lg flex items-center justify-center">
                  <Icon name={policy?.icon} size={14} className="text-cyber-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-1">
                    {policy?.title}
                  </h4>
                  <p className="text-xs text-cyber-text-secondary font-mono leading-relaxed">
                    {policy?.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => window.open('/privacy-policy', '_blank')}
              className="flex items-center space-x-2 text-sm font-mono text-cyber-primary hover:text-cyber-secondary transition-colors duration-300"
            >
              <Icon name="ExternalLink" size={14} />
              <span>Full Privacy Policy</span>
            </button>
            
            <button
              onClick={() => window.open('/terms-of-service', '_blank')}
              className="flex items-center space-x-2 text-sm font-mono text-cyber-primary hover:text-cyber-secondary transition-colors duration-300"
            >
              <Icon name="ExternalLink" size={14} />
              <span>Terms of Service</span>
            </button>
            
            <button
              onClick={() => window.open('/data-processing-agreement', '_blank')}
              className="flex items-center space-x-2 text-sm font-mono text-cyber-primary hover:text-cyber-secondary transition-colors duration-300"
            >
              <Icon name="ExternalLink" size={14} />
              <span>Data Processing Agreement</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityIndicators;