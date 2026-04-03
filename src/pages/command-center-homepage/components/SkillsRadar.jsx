import React, { useState, useEffect } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer } from 'recharts';
import Icon from '../../../components/AppIcon';

const SkillsRadar = () => {
  const [animatedData, setAnimatedData] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  const skillsData = [
    { skill: 'Mobile Development', value: 70, icon: 'Smartphone', color: '#00ffff' },
    { skill: 'Full-Stack Development', value: 88, icon: 'Code', color: '#39ff14' },
    { skill: 'Backend ', value: 85, icon: 'Code', color: '#4a90e2' },
    { skill: 'Front-End ', value: 75, icon: 'Code', color: '#ff4444' },
    { skill: 'Penetration Testing', value: 45, icon: 'Shield', color: '#ff6b35' },
    { skill: 'Digital Forensics', value: 45, icon: 'Search', color: '#ffaa00' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('skills-radar');
    if (element) observer?.observe(element);

    return () => observer?.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setAnimatedData(skillsData);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  return (
    <section id="skills-radar" className="py-20 bg-gradient-to-b from-background to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-2 h-2 bg-cyber-primary rounded-full animate-glow-pulse"></div>
            <h2 className="text-sm font-mono text-cyber-text-secondary uppercase tracking-wider">
              Core Competencies Matrix
            </h2>
            <div className="w-2 h-2 bg-cyber-primary rounded-full animate-glow-pulse"></div>
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
            Technical <span className="text-cyber-primary">Arsenal</span>
          </h3>
          
          <p className="text-lg text-cyber-text-secondary font-mono max-w-2xl mx-auto">
            Proficiency levels across critical cybersecurity and development domains
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Radar Chart */}
          <div className="relative">
            <div className="bg-cyber-surface/20 rounded-2xl p-8 cyber-border">
              <div className="h-96 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={animatedData}>
                    <PolarGrid 
                      stroke="rgba(0, 212, 255, 0.3)" 
                      strokeWidth={1}
                    />
                    <PolarAngleAxis 
                      dataKey="skill" 
                      tick={{ 
                        fill: '#a0a0a0', 
                        fontSize: 12, 
                        fontFamily: 'JetBrains Mono' 
                      }}
                      className="font-mono"
                    />
                    <PolarRadiusAxis 
                      angle={90} 
                      domain={[0, 100]} 
                      tick={{ 
                        fill: '#a0a0a0', 
                        fontSize: 10, 
                        fontFamily: 'JetBrains Mono' 
                      }}
                    />
                    <Radar
                      dataKey="value"
                      stroke="#00ffff"
                      fill="rgba(0, 212, 255, 0.1)"
                      strokeWidth={2}
                      dot={{ fill: '#00ffff', strokeWidth: 2, r: 4 }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-cyber-primary/20 rounded-full animate-glow-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-cyber-secondary/20 rounded-full animate-glow-pulse" style={{ animationDelay: '1s' }}></div>
          </div>

          {/* Skills List */}
          <div className="space-y-6">
            {skillsData?.map((skill, index) => (
              <div 
                key={skill?.skill}
                className="flex items-center space-x-4 p-4 rounded-lg bg-cyber-surface/30 cyber-border hover:bg-cyber-surface/50 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyber-primary/20 to-cyber-secondary/20 flex items-center justify-center cyber-glow">
                  <Icon name={skill?.icon} size={20} className="text-cyber-primary" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-mono font-semibold text-cyber-text-primary">{skill?.skill}</h4>
                    <span className="text-sm font-mono text-cyber-primary font-bold">{skill?.value}%</span>
                  </div>
                  
                  <div className="w-full bg-cyber-surface rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-cyber-primary to-cyber-secondary transition-all duration-1000 ease-out"
                      style={{ 
                        width: isVisible ? `${skill?.value}%` : '0%',
                        transitionDelay: `${index * 0.2}s`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}

            {/* Certification Badge */}
            <div className="mt-8 p-6 rounded-lg bg-gradient-to-r from-cyber-surface/30 to-cyber-surface/20 cyber-border">
              <div className="flex items-center space-x-3">
                <Icon name="Award" size={24} className="text-cyber-secondary" />
                <div>
                  <h4 className="font-mono font-semibold text-cyber-text-primary">Security Certified</h4>
                  <p className="text-sm font-mono text-cyber-text-secondary">GCFE, CEH, GCFA</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsRadar;