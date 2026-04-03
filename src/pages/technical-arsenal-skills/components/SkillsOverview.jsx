import React from 'react';
import Icon from '../../../components/AppIcon';

const SkillsOverview = ({ stats }) => {
  const overviewCards = [
    {
      title: 'Total Skills',
      value: stats?.totalSkills,
      icon: 'Code',
      color: 'from-cyber-primary to-blue-400',
      description: 'Technical capabilities'
    },
    {
      title: 'Expert Level',
      value: stats?.expertSkills,
      icon: 'Award',
      color: 'from-cyber-secondary to-cyber-primary',
      description: '90%+ proficiency'
    },
    {
      title: 'Certifications',
      value: stats?.activeCertifications,
      icon: 'Shield',
      color: 'from-blue-400 to-purple-400',
      description: 'Active credentials'
    },
    {
      title: 'Learning',
      value: stats?.currentLearning,
      icon: 'BookOpen',
      color: 'from-purple-400 to-pink-400',
      description: 'In progress'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {overviewCards?.map((card, index) => (
        <div
          key={index}
          className="relative bg-card border border-border rounded-lg p-6 group hover:cyber-glow hover:transform hover:-translate-y-1 transition-all duration-300"
        >
          {/* Icon */}
          <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${card?.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
            <Icon name={card?.icon} size={24} className="text-background" />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <h3 className="text-2xl font-mono font-bold text-cyber-text-primary group-hover:text-cyber-primary transition-colors duration-300">
              {card?.value}
            </h3>
            <p className="text-sm font-mono font-semibold text-cyber-text-primary">
              {card?.title}
            </p>
            <p className="text-xs text-cyber-text-secondary font-mono">
              {card?.description}
            </p>
          </div>

          {/* Hover Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-cyber-secondary/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Scan Line Effect */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-30 group-hover:animate-scan-line" />
        </div>
      ))}
    </div>
  );
};

export default SkillsOverview;