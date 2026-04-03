import React from 'react';
import Icon from '../../../components/AppIcon';

const EducationSection = () => {
  const education = [
    {
      id: 1,
      degree: "Master of Science in Cybersecurity",
      institution: "Stanford University",
      location: "Stanford, CA",
      period: "2015 - 2017",
      gpa: "3.9/4.0",
      honors: "Summa Cum Laude",
      thesis: "Advanced Persistent Threat Detection in Mobile Applications",
      coursework: [
        "Advanced Network Security",
        "Cryptography & Data Protection",
        "Digital Forensics",
        "Secure Software Development",
        "Risk Management & Compliance"
      ],
      achievements: [
        "Graduate Research Assistant - Cybersecurity Lab",
        "Published 3 papers in IEEE Security & Privacy",
        "Winner - Stanford Cybersecurity Innovation Challenge 2017"
      ]
    },
    {
      id: 2,
      degree: "Bachelor of Science in Computer Science",
      institution: "University of California, Berkeley",
      location: "Berkeley, CA",
      period: "2011 - 2015",
      gpa: "3.8/4.0",
      honors: "Magna Cum Laude",
      thesis: null,
      coursework: [
        "Data Structures & Algorithms",
        "Computer Systems & Architecture",
        "Database Systems",
        "Software Engineering",
        "Computer Networks"
      ],
      achievements: [
        "Dean\'s List - 6 consecutive semesters",
        "President - Computer Science Student Association",
        "Internship - Google Summer of Code 2014"
      ]
    }
  ];

  const continuingEducation = [
    {
      id: 1,
      title: "Advanced Threat Hunting Techniques",
      provider: "SANS Institute",
      date: "2024",
      hours: "40 hours",
      type: "Professional Development"
    },
    {
      id: 2,
      title: "Zero Trust Architecture Implementation",
      provider: "Cloud Security Alliance",
      date: "2023",
      hours: "32 hours",
      type: "Certification Prep"
    },
    {
      id: 3,
      title: "Mobile Application Security Testing",
      provider: "OWASP Foundation",
      date: "2023",
      hours: "24 hours",
      type: "Specialized Training"
    },
    {
      id: 4,
      title: "Kubernetes Security Best Practices",
      provider: "Linux Foundation",
      date: "2022",
      hours: "28 hours",
      type: "Technical Training"
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-3 h-3 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
        <h2 className="text-xl font-mono font-bold text-cyber-text-primary">
          Education & Training
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-cyber-secondary/50 to-transparent"></div>
      </div>
      {/* Formal Education */}
      <div className="mb-8">
        <h3 className="text-lg font-mono font-semibold text-cyber-text-primary mb-4 flex items-center">
          <Icon name="GraduationCap" size={20} className="mr-2 text-cyber-primary" />
          Formal Education
        </h3>

        <div className="space-y-6">
          {education?.map((edu, index) => (
            <div 
              key={edu?.id}
              className="relative bg-cyber-surface rounded-lg p-5 border border-cyber-primary/10 hover:border-cyber-primary/30 transition-all duration-300"
            >
              {/* Timeline connector */}
              {index < education?.length - 1 && (
                <div className="absolute left-5 bottom-0 w-px h-6 bg-gradient-to-b from-cyber-primary to-transparent transform translate-y-full"></div>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-2 h-2 bg-cyber-primary rounded-full"></div>
                    <h4 className="text-lg font-mono font-bold text-cyber-text-primary">
                      {edu?.degree}
                    </h4>
                    {edu?.honors && (
                      <span className="px-2 py-1 bg-cyber-secondary/20 text-cyber-secondary text-xs font-mono rounded border border-cyber-secondary/30">
                        {edu?.honors}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-cyber-text-secondary font-mono mb-3">
                    <div className="flex items-center space-x-1">
                      <Icon name="Building2" size={14} />
                      <span>{edu?.institution}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="MapPin" size={14} />
                      <span>{edu?.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Calendar" size={14} />
                      <span>{edu?.period}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Award" size={14} />
                      <span>GPA: {edu?.gpa}</span>
                    </div>
                  </div>

                  {edu?.thesis && (
                    <div className="mb-4 p-3 bg-background rounded border border-cyber-primary/20">
                      <div className="flex items-center space-x-2 mb-1">
                        <Icon name="BookOpen" size={14} className="text-cyber-primary" />
                        <span className="text-sm font-mono font-semibold text-cyber-text-primary">Thesis</span>
                      </div>
                      <p className="text-sm text-cyber-text-secondary font-sans italic">
                        "{edu?.thesis}"
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Relevant Coursework */}
                <div>
                  <h5 className="text-sm font-mono font-semibold text-cyber-text-primary mb-3 flex items-center">
                    <Icon name="BookOpen" size={14} className="mr-2 text-cyber-primary" />
                    Relevant Coursework
                  </h5>
                  <ul className="space-y-1">
                    {edu?.coursework?.map((course, courseIndex) => (
                      <li key={courseIndex} className="flex items-start space-x-2">
                        <Icon name="ChevronRight" size={12} className="text-cyber-secondary mt-1 flex-shrink-0" />
                        <span className="text-sm text-cyber-text-secondary font-sans">{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Achievements */}
                <div>
                  <h5 className="text-sm font-mono font-semibold text-cyber-text-primary mb-3 flex items-center">
                    <Icon name="Trophy" size={14} className="mr-2 text-cyber-secondary" />
                    Achievements
                  </h5>
                  <ul className="space-y-1">
                    {edu?.achievements?.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start space-x-2">
                        <Icon name="Star" size={12} className="text-cyber-primary mt-1 flex-shrink-0" />
                        <span className="text-sm text-cyber-text-secondary font-sans">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Continuing Education */}
      <div>
        <h3 className="text-lg font-mono font-semibold text-cyber-text-primary mb-4 flex items-center">
          <Icon name="BookMarked" size={20} className="mr-2 text-cyber-secondary" />
          Continuing Education
        </h3>

        <div className="grid md:grid-cols-2 gap-4">
          {continuingEducation?.map((course) => (
            <div 
              key={course?.id}
              className="bg-cyber-surface rounded-lg p-4 border border-cyber-secondary/10 hover:border-cyber-secondary/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-mono font-semibold text-cyber-text-primary text-sm">
                  {course?.title}
                </h4>
                <span className="px-2 py-1 bg-cyber-secondary/20 text-cyber-secondary text-xs font-mono rounded border border-cyber-secondary/30">
                  {course?.date}
                </span>
              </div>
              
              <div className="space-y-1 text-xs font-mono text-cyber-text-secondary">
                <div className="flex items-center space-x-2">
                  <Icon name="Building" size={12} />
                  <span>{course?.provider}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={12} />
                  <span>{course?.hours}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Tag" size={12} />
                  <span>{course?.type}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Education Summary */}
      <div className="mt-6 p-4 bg-cyber-surface/30 rounded-lg border border-cyber-primary/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">MS</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Cybersecurity</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">3.9</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Graduate GPA</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">124+</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Training Hours</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">3</div>
            <div className="text-xs font-mono text-cyber-text-secondary">Published Papers</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationSection;