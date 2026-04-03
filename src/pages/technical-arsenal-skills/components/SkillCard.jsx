import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SkillCard = ({ skill, onSkillClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getProficiencyColor = (level) => {
    if (level >= 90) return 'from-cyber-secondary to-cyber-primary';
    if (level >= 75) return 'from-cyber-primary to-blue-400';
    if (level >= 60) return 'from-blue-400 to-purple-400';
    return 'from-purple-400 to-pink-400';
  };

  const getProficiencyLabel = (level) => {
    if (level >= 90) return 'Expert';
    if (level >= 75) return 'Advanced';
    if (level >= 60) return 'Intermediate';
    return 'Beginner';
  };

  return (
    <div
      className={`relative bg-card border border-border rounded-lg p-6 transition-all duration-300 cursor-pointer group ${
        isHovered ? 'cyber-glow transform -translate-y-1' : 'hover:border-cyber-primary/50'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSkillClick(skill)}
    >
      {/* Skill Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
            isHovered ? 'bg-gradient-to-br from-cyber-primary to-cyber-secondary' : 'bg-cyber-surface'
          }`}>
            <Icon 
              name={skill?.icon} 
              size={24} 
              className={`transition-colors duration-300 ${
                isHovered ? 'text-background' : 'text-cyber-primary'
              }`} 
            />
          </div>
          <div>
            <h3 className="text-lg font-mono font-semibold text-cyber-text-primary group-hover:text-cyber-primary transition-colors duration-300">
              {skill?.name}
            </h3>
            <p className="text-sm text-cyber-text-secondary font-mono">{skill?.category}</p>
          </div>
        </div>
        
        {skill?.isNew && (
          <div className="px-2 py-1 bg-gradient-to-r from-cyber-secondary to-cyber-primary rounded-full">
            <span className="text-xs font-mono font-bold text-background">NEW</span>
          </div>
        )}
      </div>
      {/* Proficiency Bar */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-mono text-cyber-text-secondary">PROFICIENCY</span>
          <span className="text-xs font-mono text-cyber-primary font-bold">
            {getProficiencyLabel(skill?.proficiency)} ({skill?.proficiency}%)
          </span>
        </div>
        
        <div className="w-full bg-cyber-surface rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${getProficiencyColor(skill?.proficiency)} transition-all duration-1000 ${
              isHovered ? 'animate-glow-pulse' : ''
            }`}
            style={{ width: `${skill?.proficiency}%` }}
          />
        </div>
      </div>
      {/* Experience */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Calendar" size={14} className="text-cyber-text-secondary" />
          <span className="text-xs font-mono text-cyber-text-secondary">
            {skill?.experience} experience
          </span>
        </div>
        
        {skill?.lastUsed && (
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} className="text-cyber-text-secondary" />
            <span className="text-xs font-mono text-cyber-text-secondary">
              Last used: {skill?.lastUsed}
            </span>
          </div>
        )}
      </div>
      {/* Projects Count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="FolderOpen" size={14} className="text-cyber-primary" />
          <span className="text-xs font-mono text-cyber-primary">
            {skill?.projectsCount} projects
          </span>
        </div>
        
        <div className="flex items-center space-x-1">
          <Icon name="ChevronRight" size={14} className="text-cyber-text-secondary group-hover:text-cyber-primary transition-colors duration-300" />
        </div>
      </div>
      {/* Hover Overlay */}
      {isHovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-cyber-secondary/5 rounded-lg pointer-events-none" />
      )}
      {/* Scan Line Effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-30 group-hover:animate-scan-line" />
    </div>
  );
};

export default SkillCard;