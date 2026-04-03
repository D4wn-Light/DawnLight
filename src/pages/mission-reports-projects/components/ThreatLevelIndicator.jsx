import React from 'react';
import Icon from '../../../components/AppIcon';

const ThreatLevelIndicator = ({ level, size = 'default', showLabel = true }) => {
  const getLevelConfig = (level) => {
    switch (level) {
      case 'Critical':
        return {
          color: 'text-red-500',
          bgColor: 'bg-red-500/10',
          borderColor: 'border-red-500/30',
          icon: 'AlertTriangle',
          description: 'Maximum security protocols required'
        };
      case 'High':
        return {
          color: 'text-orange-500',
          bgColor: 'bg-orange-500/10',
          borderColor: 'border-orange-500/30',
          icon: 'AlertCircle',
          description: 'Enhanced security measures implemented'
        };
      case 'Medium':
        return {
          color: 'text-yellow-500',
          bgColor: 'bg-yellow-500/10',
          borderColor: 'border-yellow-500/30',
          icon: 'Info',
          description: 'Standard security protocols applied'
        };
      case 'Low':
        return {
          color: 'text-green-500',
          bgColor: 'bg-green-500/10',
          borderColor: 'border-green-500/30',
          icon: 'CheckCircle',
          description: 'Basic security measures sufficient'
        };
      default:
        return {
          color: 'text-cyber-text-secondary',
          bgColor: 'bg-cyber-surface',
          borderColor: 'border-border',
          icon: 'Shield',
          description: 'Security level assessment pending'
        };
    }
  };

  const config = getLevelConfig(level);
  
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    default: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const iconSizes = {
    sm: 12,
    default: 14,
    lg: 16
  };

  return (
    <div className={`inline-flex items-center space-x-2 ${config?.bgColor} ${config?.borderColor} border rounded-full ${sizeClasses?.[size]} font-mono font-semibold ${config?.color} group hover:scale-105 transition-transform duration-300`}>
      <Icon name={config?.icon} size={iconSizes?.[size]} />
      {showLabel && <span>{level} Risk</span>}
      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-card border border-border rounded-lg shadow-cyber-glow opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 whitespace-nowrap">
        <p className="text-xs font-mono text-cyber-text-primary">{config?.description}</p>
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
      </div>
    </div>
  );
};

export default ThreatLevelIndicator;