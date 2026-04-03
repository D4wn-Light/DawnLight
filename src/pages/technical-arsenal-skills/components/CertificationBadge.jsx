import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CertificationBadge = ({ certification }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-cyber-secondary';
      case 'expiring': return 'text-cyber-conversion';
      case 'expired': return 'text-error';
      default: return 'text-cyber-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return 'CheckCircle';
      case 'expiring': return 'AlertTriangle';
      case 'expired': return 'XCircle';
      default: return 'Clock';
    }
  };

  const isExpiringSoon = () => {
    if (!certification?.expiryDate) return false;
    const expiry = new Date(certification.expiryDate);
    const now = new Date();
    const monthsUntilExpiry = (expiry - now) / (1000 * 60 * 60 * 24 * 30);
    return monthsUntilExpiry <= 6 && monthsUntilExpiry > 0;
  };

  return (
    <div
      className={`relative bg-card border border-border rounded-lg p-4 transition-all duration-300 cursor-pointer group ${
        isHovered ? 'cyber-glow transform -translate-y-1' : 'hover:border-cyber-primary/50'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Badge Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
            isHovered ? 'bg-gradient-to-br from-cyber-primary to-cyber-secondary' : 'bg-cyber-surface'
          }`}>
            <Icon 
              name={certification?.icon} 
              size={20} 
              className={`transition-colors duration-300 ${
                isHovered ? 'text-background' : 'text-cyber-primary'
              }`} 
            />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-mono font-semibold text-cyber-text-primary group-hover:text-cyber-primary transition-colors duration-300">
              {certification?.name}
            </h4>
            <p className="text-xs text-cyber-text-secondary font-mono">{certification?.issuer}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          <Icon 
            name={getStatusIcon(certification?.status)} 
            size={16} 
            className={`${getStatusColor(certification?.status)} transition-colors duration-300`} 
          />
        </div>
      </div>
      {/* Certification Details */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-cyber-text-secondary">Issued</span>
          <span className="text-xs font-mono text-cyber-text-primary">{certification?.issueDate}</span>
        </div>
        
        {certification?.expiryDate && (
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-cyber-text-secondary">Expires</span>
            <span className={`text-xs font-mono ${
              isExpiringSoon() ? 'text-cyber-conversion' : 'text-cyber-text-primary'
            }`}>
              {certification?.expiryDate}
            </span>
          </div>
        )}
        
        {certification?.credentialId && (
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-cyber-text-secondary">ID</span>
            <span className="text-xs font-mono text-cyber-primary font-bold">
              {certification?.credentialId}
            </span>
          </div>
        )}
      </div>
      {/* Verification Link */}
      {certification?.verificationUrl && (
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs font-mono text-cyber-text-secondary">Verification</span>
          <div className="flex items-center space-x-1 text-cyber-primary hover:text-cyber-secondary transition-colors duration-300">
            <span className="text-xs font-mono">Verify</span>
            <Icon name="ExternalLink" size={12} />
          </div>
        </div>
      )}
      {/* Status Indicator */}
      {isExpiringSoon() && (
        <div className="absolute top-2 right-2 w-2 h-2 bg-cyber-conversion rounded-full animate-glow-pulse" />
      )}
      {/* Hover Overlay */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-cyber-secondary/5 rounded-lg pointer-events-none" />
      )}
    </div>
  );
};

export default CertificationBadge;