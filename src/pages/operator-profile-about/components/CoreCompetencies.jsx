import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CoreCompetencies = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const competencyAreas = [
    {
      category: 'Web Development',
      icon: 'Globe',
      skills: [
        { name: 'JavaScript (React / Node.js)', level: 92 },
        { name: 'Python (Django / FastAPI)', level: 82 },
        { name: 'Golang (Backend Services)', level: 95 },
        { name: 'Rust (Performance & Security)', level: 75 }
      ]
    },
    {
      category: 'Mobile Development',
      icon: 'Smartphone',
      skills: [
        { name: 'React Native (JavaScript / TypeScript)', level: 85 },
        { name: 'Flutter (Dart)', level: 90 },
        { name: 'REST API Integration', level: 88 },
        { name: 'UI/UX Implementation & App Security', level: 82 }
      ]
    },
    {
      category: 'Backend & System Engineering',
      icon: 'Server',
      skills: [
        { name: 'API Development & Integration', level: 90 },
        { name: 'Linux Administration', level: 93 },
        { name: 'Containerization (Docker)', level: 85 },
        { name: 'Database Management (SQL / NoSQL)', level: 85 }
      ]
    },
    {
      category: 'Cybersecurity & Ethical Hacking',
      icon: 'Shield',
      skills: [
        { name: 'Penetration Testing', level: 80 },
        { name: 'Vulnerability Assessment', level: 55 },
        { name: 'Network Security', level: 75 },
        { name: 'Secure System Design', level: 80 }
      ]
    },
    {
      category: 'Digital Forensics & Incident Response',
      icon: 'Search',
      skills: [
        { name: 'Digital Evidence Analysis', level: 78 },
        { name: 'Memory & Disk Forensics', level: 80 },
        { name: 'Incident Response & Log Analysis', level: 83 },
        { name: 'Malware Investigation', level: 75 }
      ]
    },
    {
      category: 'Secure Software Practices',
      icon: 'Lock',
      skills: [
        { name: 'Secure Coding Principles', level: 92 },
        { name: 'Static & Dynamic Code Analysis', level: 85 },
        { name: 'DevSecOps Workflow', level: 80 },
        { name: 'Threat Modeling', level: 78 }
      ]
    }
  ];

  const getSkillColor = (level) => {
    if (level >= 90) return 'text-cyber-secondary';
    if (level >= 85) return 'text-cyber-primary';
    if (level >= 80) return 'text-yellow-400';
    return 'text-cyber-text-secondary';
  };

  const getSkillBarColor = (level) => {
    if (level >= 90) return 'bg-cyber-secondary';
    if (level >= 85) return 'bg-cyber-primary';
    if (level >= 80) return 'bg-yellow-400';
    return 'bg-cyber-text-secondary';
  };

  return (
    <div className="bg-card rounded-xl p-8 cyber-border">
      <div className="flex items-center space-x-3 mb-8">
        <Icon name="Cpu" size={24} className="text-cyber-primary" />
        <h2 className="text-2xl font-mono font-bold text-cyber-text-primary">Core Competencies</h2>
      </div>

      {/* Competency Areas */}
      <div>
        <h3 className="text-xl font-mono font-semibold text-cyber-text-primary mb-6">Technical Expertise</h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {competencyAreas.map((area, index) => (
            <div
              key={index}
              className="bg-cyber-surface/30 rounded-lg p-6 border border-cyber-primary/10"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-cyber-primary/20 rounded-lg flex items-center justify-center">
                  <Icon name={area.icon} size={20} className="text-cyber-primary" />
                </div>
                <h4 className="text-lg font-mono font-semibold text-cyber-text-primary">
                  {area.category}
                </h4>
              </div>

              <div className="space-y-4">
                {area.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-sm text-cyber-text-primary">{skill.name}</span>
                      <span className={`font-mono text-sm font-semibold ${getSkillColor(skill.level)}`}>
                        {skill.level}%
                      </span>
                    </div>

                    <div className="w-full bg-cyber-surface rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${getSkillBarColor(skill.level)} cyber-glow transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Continuous Learning Section */}
      <div className="mt-12 bg-cyber-surface/20 rounded-lg p-6 border border-cyber-primary/10">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="TrendingUp" size={20} className="text-cyber-secondary" />
          <h4 className="text-lg font-mono font-semibold text-cyber-text-primary">
            Continuous Learning & Growth
          </h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-primary mb-2">20+</div>
            <div className="text-cyber-text-secondary font-mono text-sm">Hours/Month Learning</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-secondary mb-2">CTFs</div>
            <div className="text-cyber-text-secondary font-mono text-sm">Hands-on Challenges</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-cyber-primary mb-2">∞</div>
            <div className="text-cyber-text-secondary font-mono text-sm">Learning Never Stops</div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-cyber-text-secondary font-mono text-sm leading-relaxed">
            Passionate about modern languages and system security — continuously exploring Go, Rust,
            and Python for backend and cybersecurity tools, while building secure web and mobile apps with
            JavaScript and Flutter.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CoreCompetencies;
