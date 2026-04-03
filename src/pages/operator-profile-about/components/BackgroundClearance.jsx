import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const BackgroundClearance = () => {
  const [activeTab, setActiveTab] = useState('journey');

  const tabs = [
    { id: 'journey', label: 'Professional Journey', icon: 'Route' },
    { id: 'education', label: 'Education & Training', icon: 'GraduationCap' }
  ];

  const journeyData = [
    {
      period: "2023 - Present",
      role: "Cybersecurity Analyst",
      organization: "Freelance / Independent Projects",
      description:
        "Working as a cybersecurity analyst focusing on web application security, network protection, and system hardening. Provides consulting and security analysis for startups and educational organizations.",
      achievements: [
        "Performed penetration testing and vulnerability assessments",
        "Deployed secure infrastructure configurations",
        "Implemented security awareness training for development teams"
      ]
    },
    {
      period: "2023 - Present",
      role: "Full Stack Developer & CCybersecurity",
      organization: "Zone01 Dakar",
      description:
        "Developed and secured full stack applications using React and Node.js. Transitioned into cybersecurity through active security research, incident response, and secure code review.",
      achievements: [
        "Built and maintained multiple production-grade applications",
        "Introduced secure coding best practices within the developer cohort",
        "Collaborated on red-team/blue-team exercises within the Zone01 program"
      ]
    },
    {
      period: "2021 - 2023",
      role: "Web Developer",
      organization: "Independent / Early Career",
      description:
        "Started career as a web developer focusing on responsive UI and API integration. Gained deep interest in system vulnerabilities and network security.",
      achievements: [
        "Developed and deployed several client websites and dashboards",
        "Learned fundamental penetration testing tools",
        "Transitioned focus from pure development to cybersecurity"
      ]
    }
  ];

  const educationData = [
    {
      degree: "Cybersecurity and Software Development Program",
      institution: "Zone01 Dakar",
      year: "2021 - 2023",
      details:
        "Intensive full stack and cybersecurity training program combining software development, ethical hacking, and system administration."
    },
    {
      degree: "Self-directed Cybersecurity Training",
      institution: "Online & Independent Study",
      year: "Ongoing",
      details:
        "Continuous learning in penetration testing, cloud security, and advanced networking through online labs, certifications prep, and CTFs."
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'journey':
        return (
          <div className="space-y-6">
            {journeyData.map((item, index) => (
              <div
                key={index}
                className="relative pl-8 pb-8 border-l-2 border-cyber-primary/30 last:border-l-0 last:pb-0"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-cyber-primary rounded-full cyber-glow"></div>
                <div className="bg-cyber-surface/50 rounded-lg p-6 border border-cyber-primary/20">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-mono font-semibold text-cyber-text-primary">
                        {item.role}
                      </h4>
                      <p className="text-cyber-primary font-mono text-sm">{item.organization}</p>
                    </div>
                    <div className="text-cyber-text-secondary font-mono text-sm mt-2 sm:mt-0">
                      {item.period}
                    </div>
                  </div>
                  <p className="text-cyber-text-secondary font-mono mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="space-y-2">
                    <h5 className="text-sm font-mono font-semibold text-cyber-text-primary">
                      Key Achievements:
                    </h5>
                    <ul className="space-y-1">
                      {item.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <Icon
                            name="CheckCircle"
                            size={14}
                            className="text-cyber-secondary mt-0.5 flex-shrink-0"
                          />
                          <span className="text-cyber-text-secondary font-mono text-sm">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'education':
        return (
          <div className="space-y-6">
            {educationData.map((item, index) => (
              <div
                key={index}
                className="bg-cyber-surface/50 rounded-lg p-6 border border-cyber-primary/20"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-mono font-semibold text-cyber-text-primary">
                      {item.degree}
                    </h4>
                    <p className="text-cyber-primary font-mono text-sm">{item.institution}</p>
                  </div>
                  <div className="text-cyber-text-secondary font-mono text-sm">{item.year}</div>
                </div>
                <p className="text-cyber-text-secondary font-mono leading-relaxed">{item.details}</p>
              </div>
            ))}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-xl p-8 cyber-border">
      <div className="flex items-center space-x-3 mb-8">
        <Icon name="FileText" size={24} className="text-cyber-primary" />
        <h2 className="text-2xl font-mono font-bold text-cyber-text-primary">
          Background Overview
        </h2>
      </div>
      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-cyber-primary/20">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-4 py-3 font-mono text-sm transition-all duration-300 border-b-2 ${
              activeTab === tab.id
                ? 'text-cyber-primary border-cyber-primary bg-cyber-surface/30'
                : 'text-cyber-text-secondary border-transparent hover:text-cyber-primary hover:border-cyber-primary/50'
            }`}
          >
            <Icon name={tab.icon} size={16} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      {/* Tab Content */}
      <div className="min-h-[400px]">{renderContent()}</div>
    </div>
  );
};

export default BackgroundClearance;
