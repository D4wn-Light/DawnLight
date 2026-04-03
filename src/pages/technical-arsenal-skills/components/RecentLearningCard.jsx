import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const RecentLearningCard = ({ learning }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'from-cyber-secondary to-cyber-primary';
    if (progress >= 50) return 'from-cyber-primary to-blue-400';
    return 'from-blue-400 to-purple-400';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-cyber-secondary';
      case 'in-progress': return 'text-cyber-primary';
      case 'planned': return 'text-cyber-text-secondary';
      default: return 'text-cyber-text-secondary';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Play';
      case 'planned': return 'Clock';
      default: return 'Circle';
    }
  };

  return (
    <div
      className={`relative bg-card border border-border rounded-lg p-4 transition-all duration-300 cursor-pointer group ${
        isHovered ? 'cyber-glow transform -translate-y-1' : 'hover:border-cyber-primary/50'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Learning Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300 ${
            isHovered ? 'bg-gradient-to-br from-cyber-primary to-cyber-secondary' : 'bg-cyber-surface'
          }`}>
            <Icon 
              name={learning?.icon} 
              size={20} 
              className={`transition-colors duration-300 ${
                isHovered ? 'text-background' : 'text-cyber-primary'
              }`} 
            />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-mono font-semibold text-cyber-text-primary group-hover:text-cyber-primary transition-colors duration-300">
              {learning?.title}
            </h4>
            <p className="text-xs text-cyber-text-secondary font-mono">{learning?.provider}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-1">
          <Icon 
            name={getStatusIcon(learning?.status)} 
            size={16} 
            className={`${getStatusColor(learning?.status)} transition-colors duration-300`} 
          />
        </div>
      </div>
      {/* Progress Bar */}
      {learning?.progress !== undefined && (
        <div className="mb-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-mono text-cyber-text-secondary">PROGRESS</span>
            <span className="text-xs font-mono text-cyber-primary font-bold">
              {learning?.progress}%
            </span>
          </div>
          
          <div className="w-full bg-cyber-surface rounded-full h-1.5 overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r ${getProgressColor(learning?.progress)} transition-all duration-1000 ${
                isHovered ? 'animate-glow-pulse' : ''
              }`}
              style={{ width: `${learning?.progress}%` }}
            />
          </div>
        </div>
      )}
      {/* Learning Details */}
      <div className="space-y-2">
        {learning?.startDate && (
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-cyber-text-secondary">Started</span>
            <span className="text-xs font-mono text-cyber-text-primary">{learning?.startDate}</span>
          </div>
        )}
        
        {learning?.expectedCompletion && (
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-cyber-text-secondary">Expected</span>
            <span className="text-xs font-mono text-cyber-text-primary">{learning?.expectedCompletion}</span>
          </div>
        )}
        
        {learning?.hoursSpent && (
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-cyber-text-secondary">Hours</span>
            <span className="text-xs font-mono text-cyber-primary">{learning?.hoursSpent}h</span>
          </div>
        )}
      </div>
      {/* Tags */}
      {learning?.tags && learning?.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-border">
          {learning?.tags?.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-cyber-surface text-cyber-text-secondary text-xs font-mono rounded border border-border"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      {/* Hover Overlay */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-cyber-secondary/5 rounded-lg pointer-events-none" />
      )}
      {/* Scan Line Effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-30 group-hover:animate-scan-line" />
    </div>
  );
};

export default RecentLearningCard;