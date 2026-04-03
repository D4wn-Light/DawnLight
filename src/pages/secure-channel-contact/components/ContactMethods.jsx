import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactMethods = () => {
  const [typingText, setTypingText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const contactMethods = [
    {
      type: 'email',
      label: 'Secure Email',
      value: 'contact@Dawn Light.dev',
      description: 'PGP encrypted communication available',
      icon: 'Mail',
      action: 'mailto:contact@Dawn Light.dev',
      secure: true
    },
    {
      type: 'linkedin',
      label: 'Professional Network',
      value: 'linkedin.com/in/Dawn Light-dev',
      description: 'Professional networking and career opportunities',
      icon: 'Linkedin',
      action: 'https://linkedin.com/in/Dawn Light-dev',
      secure: false
    },
    {
      type: 'github',
      label: 'Code Repository',
      value: 'github.com/Dawn Light-dev',
      description: 'Open source projects and code samples',
      icon: 'Github',
      action: 'https://github.com/Dawn Light-dev',
      secure: false
    },
    {
      type: 'phone',
      label: 'Secure Voice Line',
      value: '+1 (555) 123-CYBER',
      description: 'Encrypted voice calls for urgent matters',
      icon: 'Phone',
      action: 'tel:+15551232923',
      secure: true
    }
  ];

  const typingMessages = [
    'Establishing secure connection...',
    'Verifying encryption protocols...',
    'Contact channels authenticated.',
    'Ready for secure communication.'
  ];

  useEffect(() => {
    if (!isTyping) return;

    const currentMessage = typingMessages?.[currentIndex];
    
    if (typingText?.length < currentMessage?.length) {
      const timer = setTimeout(() => {
        setTypingText(currentMessage?.slice(0, typingText?.length + 1));
      }, 50);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        if (currentIndex < typingMessages?.length - 1) {
          setCurrentIndex(currentIndex + 1);
          setTypingText('');
        } else {
          setIsTyping(false);
        }
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [typingText, currentIndex, isTyping]);

  const handleContactMethod = (method) => {
    if (method?.type === 'email') {
      window.location.href = method?.action;
    } else if (method?.type === 'phone') {
      window.location.href = method?.action;
    } else {
      window.open(method?.action, '_blank', 'noopener,noreferrer');
    }
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard?.writeText(text)?.then(() => {
      alert(`${type} copied to clipboard!`);
    });
  };

  return (
    <div className="space-y-6">
      {/* Terminal Header */}
      <div className="bg-card border border-border rounded-lg p-4 cyber-glow">
        <div className="flex items-center space-x-3 mb-3">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-error rounded-full"></div>
            <div className="w-3 h-3 bg-warning rounded-full"></div>
            <div className="w-3 h-3 bg-cyber-secondary rounded-full"></div>
          </div>
          <span className="text-sm font-mono text-cyber-text-secondary">secure-channel.terminal</span>
        </div>
        
        <div className="font-mono text-sm text-cyber-primary">
          <span className="text-cyber-secondary">$</span> {typingText}
          {isTyping && <span className="animate-pulse">|</span>}
        </div>
      </div>
      {/* Contact Methods Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {contactMethods?.map((method, index) => (
          <div
            key={method?.type}
            className="bg-card border border-border rounded-lg p-4 hover:border-cyber-primary transition-all duration-300 cyber-glow-hover group"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  method?.secure 
                    ? 'bg-gradient-to-br from-cyber-primary to-cyber-secondary' :'bg-cyber-surface'
                }`}>
                  <Icon 
                    name={method?.icon} 
                    size={18} 
                    className={method?.secure ? 'text-background' : 'text-cyber-primary'} 
                  />
                </div>
                <div>
                  <h4 className="text-sm font-mono font-semibold text-cyber-text-primary">
                    {method?.label}
                  </h4>
                  {method?.secure && (
                    <div className="flex items-center space-x-1 mt-1">
                      <Icon name="Shield" size={12} className="text-cyber-secondary" />
                      <span className="text-xs font-mono text-cyber-secondary">SECURED</span>
                    </div>
                  )}
                </div>
              </div>
              
              <button
                onClick={() => copyToClipboard(method?.value, method?.label)}
                className="p-1 rounded text-cyber-text-secondary hover:text-cyber-primary transition-colors duration-300"
                title="Copy to clipboard"
              >
                <Icon name="Copy" size={14} />
              </button>
            </div>

            <div className="mb-3">
              <p className="text-sm font-mono text-cyber-text-primary break-all">
                {method?.value}
              </p>
              <p className="text-xs text-cyber-text-secondary font-mono mt-1">
                {method?.description}
              </p>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleContactMethod(method)}
              className="w-full justify-start text-cyber-primary hover:bg-cyber-surface/50 font-mono group-hover:bg-cyber-primary group-hover:text-background"
              iconName="ExternalLink"
              iconPosition="right"
            >
              Connect via {method?.label}
            </Button>
          </div>
        ))}
      </div>
      {/* PGP Key Section */}
      <div className="bg-card border border-border rounded-lg p-4 cyber-glow">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
              <Icon name="Key" size={16} className="text-background" />
            </div>
            <div>
              <h4 className="text-sm font-mono font-semibold text-cyber-text-primary">PGP Public Key</h4>
              <p className="text-xs text-cyber-text-secondary font-mono">For encrypted email communication</p>
            </div>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard('-----BEGIN PGP PUBLIC KEY BLOCK-----\n[PGP KEY CONTENT]\n-----END PGP PUBLIC KEY BLOCK-----', 'PGP Key')}
            className="border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background font-mono"
            iconName="Download"
            iconPosition="left"
          >
            Download Key
          </Button>
        </div>
        
        <div className="bg-input border border-border rounded p-3 font-mono text-xs text-cyber-text-secondary overflow-x-auto">
          <div className="whitespace-nowrap">
            Key ID: 0x1A2B3C4D5E6F7890 | Fingerprint: 1A2B 3C4D 5E6F 7890 ABCD EFGH IJKL MNOP
          </div>
        </div>
      </div>
      {/* Emergency Contact */}
      <div className="bg-gradient-to-r from-error/10 to-warning/10 border border-error/30 rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-2">
          <Icon name="AlertTriangle" size={20} className="text-warning" />
          <h4 className="text-sm font-mono font-semibold text-cyber-text-primary">Emergency Security Contact</h4>
        </div>
        <p className="text-xs text-cyber-text-secondary font-mono mb-3">
          For critical security incidents requiring immediate attention (24/7 response)
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.location.href = 'tel:+15551239999'}
          className="border-warning text-warning hover:bg-warning hover:text-background font-mono"
          iconName="Phone"
          iconPosition="left"
        >
          Emergency Hotline: +1 (555) 123-9999
        </Button>
      </div>
    </div>
  );
};

export default ContactMethods;