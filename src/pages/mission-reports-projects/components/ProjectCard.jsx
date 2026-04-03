import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getThreatLevelColor = (level) => {
    switch (level) {
      case 'Critical': return 'text-red-500 bg-red-500/10 border-red-500/30';
      case 'High': return 'text-orange-500 bg-orange-500/10 border-orange-500/30';
      case 'Medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30';
      case 'Low': return 'text-green-500 bg-green-500/10 border-green-500/30';
      default: return 'text-cyber-text-secondary bg-cyber-surface border-border';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'text-cyber-secondary bg-cyber-secondary/10';
      case 'In Progress': return 'text-cyber-primary bg-cyber-primary/10';
      case 'Under Review': return 'text-yellow-500 bg-yellow-500/10';
      default: return 'text-cyber-text-secondary bg-cyber-surface';
    }
  };

  return (
    <div 
      className={`relative bg-card border border-border rounded-lg overflow-hidden transition-all duration-300 group ${
        isHovered ? 'cyber-glow transform scale-[1.02]' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated scan line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={project?.image}
          alt={project?.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
        
        {/* Threat Level Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full border text-xs font-mono font-semibold ${getThreatLevelColor(project?.threatLevel)}`}>
          <Icon name="Shield" size={12} className="inline mr-1" />
          {project?.threatLevel} Risk
        </div>

        {/* Status Badge */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-mono font-semibold ${getStatusColor(project?.status)}`}>
          {project?.status}
        </div>
      </div>
      {/* Project Content */}
      <div className="p-6">
        {/* Header */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-mono text-cyber-text-secondary uppercase tracking-wider">
              {project?.category} • {project?.duration}
            </span>
            <div className="flex items-center space-x-1">
              {Array.from({ length: 5 })?.map((_, i) => (
                <div
                  key={i}
                  className={`w-1 h-1 rounded-full ${
                    i < project?.complexity ? 'bg-cyber-primary' : 'bg-cyber-surface'
                  }`}
                ></div>
              ))}
            </div>
          </div>
          
          <h3 className="text-xl font-mono font-bold text-cyber-text-primary mb-2 group-hover:text-cyber-primary transition-colors duration-300">
            {project?.title}
          </h3>
          
          <p className="text-sm text-cyber-text-secondary leading-relaxed">
            {project?.description}
          </p>
        </div>

        {/* Technology Stack */}
        <div className="mb-4">
          <h4 className="text-xs font-mono text-cyber-text-secondary uppercase tracking-wider mb-2">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project?.technologies?.map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-cyber-surface border border-border rounded text-xs font-mono text-cyber-text-primary hover:border-cyber-primary transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Metrics */}
        <div className="mb-6">
          <h4 className="text-xs font-mono text-cyber-text-secondary uppercase tracking-wider mb-3">
            Impact Metrics
          </h4>
          <div className="grid grid-cols-2 gap-4">
            {project?.metrics?.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-lg font-mono font-bold text-cyber-primary">
                  {metric?.value}
                </div>
                <div className="text-xs font-mono text-cyber-text-secondary">
                  {metric?.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(project)}
            className="flex-1 border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background font-mono"
            iconName="Eye"
            iconPosition="left"
          >
            View Details
          </Button>
          
          {/* <Button
            variant="ghost"
            size="sm"
            className="text-cyber-text-secondary hover:text-cyber-primary font-mono"
            iconName="ExternalLink"
          >
            Demo
          </Button> */}
        </div>
      </div>
      {/* Holographic effect overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 via-transparent to-cyber-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </div>
  );
};

export default ProjectCard;