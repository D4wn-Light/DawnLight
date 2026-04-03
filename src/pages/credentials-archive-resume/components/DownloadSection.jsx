import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DownloadSection = () => {
  const [downloadStats, setDownloadStats] = useState({
    totalDownloads: 1247,
    thisMonth: 89,
    lastUpdated: "2024-12-11"
  });

  const downloadFormats = [
    {
      id: 'standard',
      name: 'Standard Resume',
      description: 'ATS-optimized format for general applications',
      format: 'PDF',
      size: '245 KB',
      icon: 'FileText',
      color: 'cyber-primary',
      features: [
        'ATS-friendly formatting',
        'Single page layout',
        'Key achievements highlighted',
        'Contact information included'
      ]
    },
    {
      id: 'detailed',
      name: 'Detailed CV',
      description: 'Comprehensive curriculum vitae with full project details',
      format: 'PDF',
      size: '387 KB',
      icon: 'FileSpreadsheet',
      color: 'cyber-secondary',
      features: [
        'Multi-page detailed format',
        'Complete project descriptions',
        'Full certification list',
        'Academic publications'
      ]
    },
    {
      id: 'security',
      name: 'Security Clearance Version',
      description: 'Government-ready format with clearance information',
      format: 'PDF',
      size: '298 KB',
      icon: 'Shield',
      color: 'cyber-conversion',
      features: [
        'Security clearance details',
        'Government project experience',
        'Compliance certifications',
        'Redacted sensitive information'
      ]
    }
  ];

  const additionalFormats = [
    {
      id: 'word',
      name: 'Microsoft Word',
      format: 'DOCX',
      size: '156 KB',
      icon: 'FileType'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn Profile',
      format: 'TXT',
      size: '12 KB',
      icon: 'Linkedin'
    },
    {
      id: 'portfolio',
      name: 'Portfolio Summary',
      format: 'PDF',
      size: '1.2 MB',
      icon: 'Briefcase'
    }
  ];

  const handleDownload = (formatId) => {
    // Simulate download tracking
    setDownloadStats(prev => ({
      ...prev,
      totalDownloads: prev?.totalDownloads + 1,
      thisMonth: prev?.thisMonth + 1
    }));
    
    // In a real application, this would trigger the actual download
    console.log(`Downloading ${formatId} format`);
  };

  const handleQuickContact = (method) => {
    if (method === 'email') {
      window.location.href = 'mailto:contact@Dawn Light.dev?subject=Resume Inquiry';
    } else if (method === 'phone') {
      window.location.href = 'tel:+1-555-0123';
    } else if (method === 'linkedin') {
      window.open('https://linkedin.com/in/Dawn Light-dev', '_blank');
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-3 h-3 bg-cyber-conversion rounded-full animate-glow-pulse"></div>
        <h2 className="text-xl font-mono font-bold text-cyber-text-primary">
          Download Secure Documents
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-cyber-conversion/50 to-transparent"></div>
      </div>
      {/* Download Statistics */}
      <div className="mb-6 p-4 bg-cyber-surface/30 rounded-lg border border-cyber-primary/20">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">
              {downloadStats?.totalDownloads?.toLocaleString()}
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">Total Downloads</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">
              {downloadStats?.thisMonth}
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">This Month</div>
          </div>
          <div>
            <div className="text-sm font-mono font-bold text-cyber-conversion">
              {new Date(downloadStats.lastUpdated)?.toLocaleDateString()}
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">Last Updated</div>
          </div>
        </div>
      </div>
      {/* Primary Download Options */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {downloadFormats?.map((format) => (
          <div 
            key={format?.id}
            className="bg-cyber-surface rounded-lg p-5 border border-cyber-primary/10 hover:border-cyber-primary/30 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg bg-${format?.color}/20 border border-${format?.color}/30 flex items-center justify-center group-hover:bg-${format?.color}/30 transition-colors duration-300`}>
                <Icon name={format?.icon} size={24} className={`text-${format?.color}`} />
              </div>
              
              <div className="text-right">
                <div className="text-sm font-mono font-bold text-cyber-text-primary">
                  {format?.format}
                </div>
                <div className="text-xs font-mono text-cyber-text-secondary">
                  {format?.size}
                </div>
              </div>
            </div>

            <h3 className="font-mono font-bold text-cyber-text-primary mb-2">
              {format?.name}
            </h3>
            
            <p className="text-sm text-cyber-text-secondary font-sans mb-4">
              {format?.description}
            </p>

            <ul className="space-y-1 mb-4">
              {format?.features?.map((feature, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <Icon name="Check" size={12} className={`text-${format?.color} mt-0.5 flex-shrink-0`} />
                  <span className="text-xs text-cyber-text-secondary font-sans">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              fullWidth
              onClick={() => handleDownload(format?.id)}
              className={`border-${format?.color} text-${format?.color} hover:bg-${format?.color} hover:text-background cyber-glow-hover font-mono`}
            >
              <Icon name="Download" size={16} className="mr-2" />
              Download {format?.format}
            </Button>
          </div>
        ))}
      </div>
      {/* Additional Formats */}
      <div className="mb-6">
        <h3 className="text-lg font-mono font-semibold text-cyber-text-primary mb-4 flex items-center">
          <Icon name="Archive" size={18} className="mr-2 text-cyber-secondary" />
          Additional Formats
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {additionalFormats?.map((format) => (
            <button
              key={format?.id}
              onClick={() => handleDownload(format?.id)}
              className="flex items-center space-x-3 p-3 bg-cyber-surface rounded-lg border border-cyber-secondary/10 hover:border-cyber-secondary/30 transition-all duration-300 group"
            >
              <div className="w-8 h-8 rounded bg-cyber-secondary/20 border border-cyber-secondary/30 flex items-center justify-center group-hover:bg-cyber-secondary/30 transition-colors duration-300">
                <Icon name={format?.icon} size={16} className="text-cyber-secondary" />
              </div>
              
              <div className="flex-1 text-left">
                <div className="font-mono font-semibold text-cyber-text-primary text-sm">
                  {format?.name}
                </div>
                <div className="text-xs font-mono text-cyber-text-secondary">
                  {format?.format} • {format?.size}
                </div>
              </div>
              
              <Icon name="Download" size={16} className="text-cyber-text-secondary group-hover:text-cyber-secondary transition-colors duration-300" />
            </button>
          ))}
        </div>
      </div>
      {/* Quick Contact Section */}
      <div className="p-4 bg-cyber-surface/30 rounded-lg border border-cyber-conversion/20">
        <h3 className="text-lg font-mono font-semibold text-cyber-text-primary mb-4 flex items-center">
          <Icon name="Zap" size={18} className="mr-2 text-cyber-conversion" />
          Quick Contact
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Button
            variant="outline"
            onClick={() => handleQuickContact('email')}
            className="border-cyber-conversion text-cyber-conversion hover:bg-cyber-conversion hover:text-background cyber-glow-hover font-mono"
          >
            <Icon name="Mail" size={16} className="mr-2" />
            Email Direct
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleQuickContact('phone')}
            className="border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background cyber-glow-hover font-mono"
          >
            <Icon name="Phone" size={16} className="mr-2" />
            Call Now
          </Button>
          
          <Button
            variant="outline"
            onClick={() => handleQuickContact('linkedin')}
            className="border-cyber-secondary text-cyber-secondary hover:bg-cyber-secondary hover:text-background cyber-glow-hover font-mono"
          >
            <Icon name="Linkedin" size={16} className="mr-2" />
            LinkedIn
          </Button>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-cyber-text-secondary font-mono">
            Response time: &lt; 2 hours during business hours
          </p>
          <p className="text-xs text-cyber-text-secondary font-mono mt-1">
            All communications encrypted • Available for immediate consultation
          </p>
        </div>
      </div>
      {/* Security Notice */}
      <div className="mt-4 p-3 bg-background rounded-lg border border-cyber-primary/20">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={16} className="text-cyber-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-mono text-cyber-text-primary font-semibold mb-1">
              Secure Document Delivery
            </p>
            <p className="text-xs text-cyber-text-secondary font-sans">
              All documents are digitally signed and encrypted. Download tracking is enabled for security purposes. 
              Sensitive information is automatically redacted based on clearance requirements.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadSection;