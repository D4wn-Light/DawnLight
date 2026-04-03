import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const ProfessionalExperience = () => {
  const [expandedJob, setExpandedJob] = useState(null);

  const experiences = [
    {
      id: 1,
      title: "Senior Cybersecurity Architect",
      company: "CyberGuard Solutions",
      location: "San Francisco, CA",
      period: "2022 - Present",
      type: "Full-time",
      summary: "Lead cybersecurity architect responsible for designing and implementing enterprise-grade security solutions for Fortune 500 clients.",
      achievements: [
        "Reduced security vulnerabilities by 85% across client portfolio through implementation of zero-trust architecture",
        "Led incident response team for major data breach, containing threat within 2 hours and preventing $2.3M in potential damages",
        "Architected mobile security framework adopted by 15+ enterprise clients, improving mobile app security scores by 40%",
        "Implemented automated security testing pipeline reducing deployment time by 70% while maintaining 99.9% uptime",
        "Mentored team of 8 junior security engineers, with 100% retention rate and 3 promotions"
      ],
      technologies: ["AWS Security", "Kubernetes", "Python", "React", "Docker", "Terraform"],
      clearanceLevel: "Secret"
    },
    {
      id: 2,
      title: "Full-Stack Security Developer",
      company: "SecureTech Innovations",
      location: "Austin, TX",
      period: "2020 - 2022",
      type: "Full-time",
      summary: "Developed secure web and mobile applications with focus on financial services and healthcare sectors.",
      achievements: [
        "Built HIPAA-compliant telehealth platform serving 50,000+ patients with zero security incidents",
        "Developed real-time fraud detection system reducing false positives by 60% for fintech client",
        "Implemented SOC 2 Type II compliance framework, achieving certification in 4 months",
        "Created secure API gateway handling 1M+ daily transactions with 99.99% availability",
        "Led penetration testing initiatives identifying and resolving 200+ vulnerabilities"
      ],
      technologies: ["Node.js", "React Native", "PostgreSQL", "Redis", "AWS", "MongoDB"],
      clearanceLevel: null
    },
    {
      id: 3,
      title: "Mobile Security Specialist",
      company: "AppShield Security",
      location: "Remote",
      period: "2019 - 2020",
      type: "Contract",
      summary: "Specialized in mobile application security testing and secure development practices for iOS and Android platforms.",
      achievements: [
        "Conducted security assessments for 30+ mobile applications across various industries",
        "Developed automated mobile security testing framework reducing testing time by 50%",
        "Created secure coding guidelines adopted by 5+ development teams",
        "Identified critical vulnerabilities in banking apps used by 2M+ users",
        "Delivered security training to 100+ developers on mobile security best practices"
      ],
      technologies: ["Swift", "Kotlin", "React Native", "OWASP Mobile", "Burp Suite", "Frida"],
      clearanceLevel: null
    },
    {
      id: 4,
      title: "Junior Security Analyst",
      company: "CyberDefense Corp",
      location: "Washington, DC",
      period: "2017 - 2019",
      type: "Full-time",
      summary: "Entry-level position focused on threat analysis, incident response, and security monitoring for government and enterprise clients.",
      achievements: [
        "Monitored security events for 24/7 SOC serving 50+ enterprise clients",
        "Participated in incident response for 100+ security events with 95% resolution rate",
        "Developed threat intelligence reports used by C-level executives for strategic decisions",
        "Achieved 3 security certifications within first year of employment",
        "Contributed to development of automated threat detection rules reducing false positives by 30%"
      ],
      technologies: ["Splunk", "Wireshark", "Nessus", "Metasploit", "Python", "PowerShell"],
      clearanceLevel: "Public Trust"
    }
  ];

  const toggleExpanded = (jobId) => {
    setExpandedJob(expandedJob === jobId ? null : jobId);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-3 h-3 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
        <h2 className="text-xl font-mono font-bold text-cyber-text-primary">
          Professional Experience
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-cyber-secondary/50 to-transparent"></div>
      </div>
      <div className="space-y-6">
        {experiences?.map((job, index) => (
          <div 
            key={job?.id}
            className="relative bg-cyber-surface rounded-lg p-5 border border-cyber-primary/10 hover:border-cyber-primary/30 transition-all duration-300"
          >
            {/* Timeline connector */}
            {index < experiences?.length - 1 && (
              <div className="absolute left-5 bottom-0 w-px h-6 bg-gradient-to-b from-cyber-primary to-transparent transform translate-y-full"></div>
            )}

            {/* Job Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-2 h-2 bg-cyber-primary rounded-full"></div>
                  <h3 className="text-lg font-mono font-bold text-cyber-text-primary">
                    {job?.title}
                  </h3>
                  {job?.clearanceLevel && (
                    <span className="px-2 py-1 bg-cyber-primary/20 text-cyber-primary text-xs font-mono rounded border border-cyber-primary/30">
                      <Icon name="Shield" size={12} className="inline mr-1" />
                      {job?.clearanceLevel}
                    </span>
                  )}
                </div>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-cyber-text-secondary font-mono">
                  <div className="flex items-center space-x-1">
                    <Icon name="Building" size={14} />
                    <span>{job?.company}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={14} />
                    <span>{job?.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={14} />
                    <span>{job?.period}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Briefcase" size={14} />
                    <span>{job?.type}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => toggleExpanded(job?.id)}
                className="p-2 rounded-lg text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50 transition-all duration-300"
              >
                <Icon 
                  name={expandedJob === job?.id ? "ChevronUp" : "ChevronDown"} 
                  size={20} 
                />
              </button>
            </div>

            {/* Job Summary */}
            <p className="text-cyber-text-secondary font-sans mb-4">
              {job?.summary}
            </p>

            {/* Expanded Content */}
            <div className={`transition-all duration-300 overflow-hidden ${
              expandedJob === job?.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}>
              <div className="space-y-4 pt-4 border-t border-cyber-primary/20">
                {/* Key Achievements */}
                <div>
                  <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-3 flex items-center">
                    <Icon name="Trophy" size={16} className="mr-2 text-cyber-secondary" />
                    Key Achievements
                  </h4>
                  <ul className="space-y-2">
                    {job?.achievements?.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start space-x-2">
                        <Icon name="ChevronRight" size={14} className="text-cyber-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-cyber-text-secondary font-sans">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-3 flex items-center">
                    <Icon name="Code" size={16} className="mr-2 text-cyber-primary" />
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {job?.technologies?.map((tech, techIndex) => (
                      <span 
                        key={techIndex}
                        className="px-3 py-1 bg-background rounded-full text-xs font-mono text-cyber-text-secondary border border-cyber-primary/20 hover:border-cyber-primary/50 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Experience Summary */}
      <div className="mt-6 p-4 bg-cyber-surface/30 rounded-lg border border-cyber-secondary/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">8+</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Years Experience</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">4</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Companies</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">127</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Projects Delivered</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">15+</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Team Members Led</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalExperience;