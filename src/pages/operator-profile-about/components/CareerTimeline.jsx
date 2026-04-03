import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CareerTimeline = () => {
  const [selectedMilestone, setSelectedMilestone] = useState(null);

  const timelineData = [
  {
    year: '2024',
    title: 'Cybersecurity Projects & Research',
    type: 'project',
    icon: 'Shield',
    description: 'Focused on practical cybersecurity projects and research in security tools and methodologies.',
    details: [
      'Developed small-scale penetration testing frameworks',
      'Researched secure coding techniques for Go and Rust applications',
      'Worked on mobile app security audits with Flutter and React Native',
      'Explored cloud security best practices and automated security workflows'
    ],
    achievements: [
      'Enhanced internal security testing toolkit',
      'Applied secure coding principles to multiple apps'
    ]
  },
  {
    year: '2023',
    title: 'Independent Software & Security Work',
    type: 'career',
    icon: 'Briefcase',
    description: 'Freelance development and security consulting projects.',
    details: [
      'Built web applications using React, Node.js, Python, and Go',
      'Developed cross-platform mobile apps with Flutter and React Native',
      'Implemented secure coding practices and basic security audits for clients',
      'Automated deployment pipelines using Docker and CI/CD tools'
    ],
    achievements: [
      'Delivered 5+ web applications to clients',
      'Delivered 3+ mobile apps across Android and iOS'
    ]
  },
  {
    year: '2022',
    title: 'Full-Stack Development & Security Integration',
    type: 'career',
    icon: 'Code',
    description: 'Professional work combining development and security awareness.',
    details: [
      'Developed backend services in Go and Python',
      'Maintained secure APIs and databases',
      'Built frontend with React for responsive web applications',
      'Integrated basic security features like authentication and logging'
    ],
    achievements: [
      'Successfully launched multiple secure web apps',
      'Improved code security practices across projects'
    ]
  },
  {
    year: '2018',
    title: 'Transition to Security-Focused Development',
    type: 'milestone',
    icon: 'ArrowRight',
    description: 'Shifted career from pure full-stack development to secure software and cybersecurity.',
    details: [
      'Completed online courses and bootcamps on security fundamentals',
      'Started integrating security practices into development projects',
      'Explored penetration testing and network security basics'
    ],
    achievements: [
      'First steps in cybersecurity specialization',
      'Implemented security measures in live projects'
    ]
  },
  {
    year: '2016',
    title: 'Career Start: Full-Stack Development',
    type: 'career',
    icon: 'Code',
    description: 'Started professional software development career.',
    details: [
      'Graduated with BS in Computer Science',
      'Joined StartupHub Inc as Junior Full-Stack Developer',
      'Developed web applications with React and Node.js',
      'Gained experience with databases and software engineering practices'
    ],
    achievements: [
      'BS in Computer Science',
      'First professional development role'
    ]
  }
];


  const getTypeColor = (type) => {
    switch (type) {
      case 'milestone': return 'text-cyber-secondary';
      case 'career': return 'text-cyber-primary';
      case 'certification': return 'text-yellow-400';
      case 'education': return 'text-blue-400';
      case 'project': return 'text-purple-400';
      default: return 'text-cyber-text-secondary';
    }
  };

  const getTypeBg = (type) => {
    switch (type) {
      case 'milestone': return 'bg-cyber-secondary/20 border-cyber-secondary';
      case 'career': return 'bg-cyber-primary/20 border-cyber-primary';
      case 'certification': return 'bg-yellow-400/20 border-yellow-400';
      case 'education': return 'bg-blue-400/20 border-blue-400';
      case 'project': return 'bg-purple-400/20 border-purple-400';
      default: return 'bg-cyber-text-secondary/20 border-cyber-text-secondary';
    }
  };

  return (
    <div className="bg-card rounded-xl p-8 cyber-border">
      <div className="flex items-center space-x-3 mb-8">
        <Icon name="Clock" size={24} className="text-cyber-primary" />
        <h2 className="text-2xl font-mono font-bold text-cyber-text-primary">Career Timeline</h2>
      </div>
      {/* Timeline Legend */}
      <div className="flex flex-wrap gap-4 mb-8 p-4 bg-cyber-surface/20 rounded-lg border border-cyber-primary/10">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-cyber-secondary rounded-full"></div>
          <span className="text-xs font-mono text-cyber-text-secondary">Milestones</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-cyber-primary rounded-full"></div>
          <span className="text-xs font-mono text-cyber-text-secondary">Career</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <span className="text-xs font-mono text-cyber-text-secondary">Certifications</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
          <span className="text-xs font-mono text-cyber-text-secondary">Education</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
          <span className="text-xs font-mono text-cyber-text-secondary">Projects</span>
        </div>
      </div>
      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyber-primary via-cyber-secondary to-cyber-primary opacity-30"></div>

        <div className="space-y-8">
          {timelineData?.map((item, index) => (
            <div key={index} className="relative flex items-start space-x-6">
              {/* Timeline Dot */}
              <div className={`relative z-10 w-16 h-16 rounded-full border-2 ${getTypeBg(item?.type)} flex items-center justify-center cyber-glow`}>
                <Icon name={item?.icon} size={20} className={getTypeColor(item?.type)} />
              </div>

              {/* Content */}
              <div className="flex-1 pb-8">
                <div className="bg-cyber-surface/50 rounded-lg p-6 border border-cyber-primary/20 hover:border-cyber-primary/40 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">{item?.title}</h3>
                      <p className="text-cyber-text-secondary font-mono text-sm mt-1">{item?.description}</p>
                    </div>
                    <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-mono font-semibold ${getTypeBg(item?.type)}`}>
                        {item?.type?.toUpperCase()}
                      </span>
                      <span className="text-cyber-primary font-mono font-bold text-lg">{item?.year}</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-2">Key Activities:</h4>
                      <ul className="space-y-1">
                        {item?.details?.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-start space-x-2">
                            <Icon name="ChevronRight" size={12} className="text-cyber-primary mt-1 flex-shrink-0" />
                            <span className="text-cyber-text-secondary font-mono text-sm">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-2">Major Achievements:</h4>
                      <div className="flex flex-wrap gap-2">
                        {item?.achievements?.map((achievement, achIndex) => (
                          <span
                            key={achIndex}
                            className="px-3 py-1 bg-cyber-primary/10 border border-cyber-primary/30 rounded-full text-xs font-mono text-cyber-primary"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Expand Button */}
                  <button
                    onClick={() => setSelectedMilestone(selectedMilestone === index ? null : index)}
                    className="mt-4 flex items-center space-x-2 text-cyber-primary hover:text-cyber-secondary transition-colors duration-300 font-mono text-sm"
                  >
                    <Icon name={selectedMilestone === index ? "ChevronUp" : "ChevronDown"} size={16} />
                    <span>{selectedMilestone === index ? "Show Less" : "Show More"}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Summary Stats */}
      <div className="mt-12 bg-cyber-surface/20 rounded-lg p-6 border border-cyber-primary/10">
        <h3 className="text-lg font-mono font-semibold text-cyber-text-primary mb-6 text-center">Career Progression Summary</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-primary mb-2">8+</div>
            <div className="text-cyber-text-secondary font-mono text-sm">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-secondary mb-2">12</div>
            <div className="text-cyber-text-secondary font-mono text-sm">Certifications</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-primary mb-2">150+</div>
            <div className="text-cyber-text-secondary font-mono text-sm">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-secondary mb-2">$2M+</div>
            <div className="text-cyber-text-secondary font-mono text-sm">Security Losses Prevented</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerTimeline;