import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const CoreCompetencies = () => {
  const [selectedCategory, setSelectedCategory] = useState('security');

  const competencies = {
    security: {
      title: "Cybersecurity & Threat Intelligence",
      icon: "Shield",
      skills: [
        { name: "Penetration Testing", level: 55, certifications: ["CEH", "OSCP"] },
        { name: "Incident Response", level: 45, certifications: ["GCIH"] },
        { name: "Vulnerability Assessment", level: 50, certifications: ["CISSP"] },
        { name: "Security Architecture", level: 30, certifications: ["SABSA"] },
        { name: "Threat Modeling", level: 20, certifications: ["CSSLP"] },
        { name: "Forensics Analysis", level: 40, certifications: ["GCFA"] }
      ]
    },
    development: {
      title: "Full-Stack Development",
      icon: "Code",
      skills: [
        { name: "Backend Development", level: 90, certifications: ["Go/Fiber", "Go/Gin", "Node.js",  "Python/Django", "Php/Laravel"] },
        { name: "Frontend Development", level: 90, certifications: ["Javascript/Next.js", "Javascript/React.js"] },
        { name: "Golang", level: 95 },
        { name: "Javascript", level: 95},
        { name: "Rust", level: 80 },
        { name: "Flutter", level: 80},
        { name: "Python", level: 80},
        { name: "Php", level: 85, },
        { name: "Mobile Development", level: 88, certifications: ["Flutter"] },
        { name: "Database Design", level: 85, certifications: ["PostgreSQL", "Sqlite3", "Mysql"] },
        { name: "Java", level: 50, certifications: ["01edu"] },
        // { name: "DevOps/CI/CD", level: 87, certifications: ["AWS", "Docker"] }
      ]
    },
    // cloud: {
    //   title: "Cloud & Infrastructure",
    //   icon: "Cloud",
    //   skills: [
    //     { name: "AWS Security", level: 93, certifications: ["AWS Security"] },
    //     { name: "Azure Security", level: 88, certifications: ["Azure Security"] },
    //     { name: "Kubernetes", level: 85, certifications: ["CKA"] },
    //     { name: "Terraform", level: 90, certifications: ["HashiCorp"] },
    //     { name: "Container Security", level: 87, certifications: ["Docker"] },
    //     { name: "Zero Trust Architecture", level: 92, certifications: ["NIST"] }
    //   ]
    // },
    // compliance: {
    //   title: "Compliance & Governance",
    //   icon: "FileCheck",
    //   skills: [
    //     { name: "SOC 2 Implementation", level: 90, certifications: ["SOC 2"] },
    //     { name: "GDPR Compliance", level: 88, certifications: ["GDPR"] },
    //     { name: "HIPAA Security", level: 85, certifications: ["HIPAA"] },
    //     { name: "PCI DSS", level: 87, certifications: ["PCI DSS"] },
    //     { name: "ISO 27001", level: 83, certifications: ["ISO 27001"] },
    //     { name: "Risk Assessment", level: 91, certifications: ["FAIR"] }
    //   ]
    // }
  };

  const categories = Object.keys(competencies);

  const getSkillColor = (level) => {
    if (level >= 90) return 'text-cyber-secondary';
    if (level >= 80) return 'text-cyber-primary';
    return 'text-cyber-text-secondary';
  };

  const getProgressColor = (level) => {
    if (level >= 90) return 'from-cyber-secondary to-cyber-secondary/70';
    if (level >= 80) return 'from-cyber-primary to-cyber-primary/70';
    return 'from-cyber-text-secondary to-cyber-text-secondary/70';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-3 h-3 bg-cyber-primary rounded-full animate-glow-pulse"></div>
        <h2 className="text-xl font-mono font-bold text-cyber-text-primary">
          Core Competencies
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-cyber-primary/50 to-transparent"></div>
      </div>
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories?.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 ${
              selectedCategory === category
                ? 'bg-cyber-surface text-cyber-primary cyber-border' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
            }`}
          >
            <Icon 
              name={competencies?.[category]?.icon} 
              size={16} 
              className={selectedCategory === category ? 'text-cyber-primary' : 'text-cyber-text-secondary'} 
            />
            <span>{competencies?.[category]?.title}</span>
          </button>
        ))}
      </div>
      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {competencies?.[selectedCategory]?.skills?.map((skill, index) => (
          <div 
            key={index} 
            className="bg-cyber-surface rounded-lg p-4 border border-cyber-primary/10 hover:border-cyber-primary/30 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-mono font-semibold text-cyber-text-primary">
                {skill?.name}
              </h3>
              <span className={`text-sm font-mono font-bold ${getSkillColor(skill?.level)}`}>
                {skill?.level}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-background rounded-full h-2 mb-3">
              <div 
                className={`h-2 rounded-full bg-gradient-to-r ${getProgressColor(skill?.level)} transition-all duration-1000 ease-out`}
                style={{ width: `${skill?.level}%` }}
              ></div>
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap gap-1">
              {skill?.certifications?.map((cert, certIndex) => (
                <span 
                  key={certIndex}
                  className="px-2 py-1 bg-background rounded text-xs font-mono text-cyber-text-secondary border border-cyber-primary/20"
                >
                  {cert}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Competency Summary */}
      <div className="mt-6 p-4 bg-cyber-surface/30 rounded-lg border border-cyber-primary/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">15+</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Active Certifications</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">92%</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Avg Proficiency</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">24</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Core Skills</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">8+</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Years Experience</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoreCompetencies;