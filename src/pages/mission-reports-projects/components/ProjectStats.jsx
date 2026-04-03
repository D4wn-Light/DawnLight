import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ProjectStats = ({ projects }) => {
  const [animatedStats, setAnimatedStats] = useState({
    totalProjects: 0,
    completedProjects: 0,
    securityAudits: 0,
    clientSatisfaction: 0
  });

  const finalStats = {
    totalProjects: projects?.length,
    completedProjects: projects?.filter(p => p?.status === 'Completed')?.length,
    securityAudits: projects?.filter(p => p?.category === 'Security Audit')?.length,
    clientSatisfaction: 98
  };

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setAnimatedStats({
        totalProjects: Math.floor(finalStats?.totalProjects * progress),
        completedProjects: Math.floor(finalStats?.completedProjects * progress),
        securityAudits: Math.floor(finalStats?.securityAudits * progress),
        clientSatisfaction: Math.floor(finalStats?.clientSatisfaction * progress)
      });

      if (currentStep >= steps) {
        clearInterval(timer);
        setAnimatedStats(finalStats);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [projects]);

  const stats = [
    {
      id: 'total',
      label: 'Total Missions',
      value: animatedStats?.totalProjects,
      icon: 'FolderOpen',
      color: 'text-cyber-primary',
      bgColor: 'bg-cyber-primary/10',
      borderColor: 'border-cyber-primary/30'
    },
    {
      id: 'completed',
      label: 'Completed Successfully',
      value: animatedStats?.completedProjects,
      icon: 'CheckCircle',
      color: 'text-cyber-secondary',
      bgColor: 'bg-cyber-secondary/10',
      borderColor: 'border-cyber-secondary/30'
    },
    {
      id: 'security',
      label: 'Security Audits',
      value: animatedStats?.securityAudits,
      icon: 'Shield',
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30'
    },
    {
      id: 'satisfaction',
      label: 'Client Satisfaction',
      value: `${animatedStats?.clientSatisfaction}%`,
      icon: 'Star',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/30'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats?.map((stat) => (
        <div
          key={stat?.id}
          className={`relative bg-card border ${stat?.borderColor} rounded-lg p-6 group hover:cyber-glow transition-all duration-300`}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="w-full h-full bg-gradient-to-br from-current to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat?.bgColor} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <Icon name={stat?.icon} size={24} className={stat?.color} />
              </div>
              
              <div className="text-right">
                <div className={`text-2xl font-mono font-bold ${stat?.color} group-hover:text-cyber-primary transition-colors duration-300`}>
                  {stat?.value}
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-sm font-mono font-semibold text-cyber-text-secondary uppercase tracking-wider">
                {stat?.label}
              </h3>
            </div>
          </div>

          {/* Animated border effect */}
          <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-current to-transparent"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectStats;