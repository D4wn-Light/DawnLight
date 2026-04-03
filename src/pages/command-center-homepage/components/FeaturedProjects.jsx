import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedProjects = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      id: 1,
      title: 'SecureAuth Mobile',
      category: 'Mobile Security',
      description: `Advanced biometric authentication system with military-grade encryption for enterprise mobile applications. Features include multi-factor authentication, device fingerprinting, and real-time threat detection.`,
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop',
      technologies: ['React Native', 'Node.js', 'PostgreSQL', 'Redis', 'AWS'],
      metrics: {
        security: '99.8%',
        performance: '< 200ms',
        users: '50K+'
      },
      features: [
        'Biometric Authentication',
        'End-to-End Encryption',
        'Real-time Monitoring',
        'Compliance Ready'
      ],
      status: 'Production',
      timeline: '6 months'
    },
    {
      id: 2,
      title: 'Enterprise Security Suite',
      category: 'Full-Stack Development',
      description: `Comprehensive security management platform for enterprise environments. Includes vulnerability scanning, incident response automation, and compliance reporting with real-time dashboards.`,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      technologies: ['React', 'Python', 'MongoDB', 'Docker', 'Kubernetes'],
      metrics: {
        threats: '12K+ blocked',
        uptime: '99.97%',
        response: '< 30s'
      },
      features: [
        'Automated Scanning',
        'Incident Response',
        'Compliance Reports',
        'Real-time Alerts'
      ],
      status: 'Production',
      timeline: '8 months'
    },
    {
      id: 3,
      title: 'Vulnerability Scanner Pro',
      category: 'Penetration Testing',
      description: `AI-powered vulnerability assessment tool that identifies security weaknesses across network infrastructure, web applications, and mobile platforms with automated remediation suggestions.`,
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop',
      technologies: ['Python', 'TensorFlow', 'FastAPI', 'PostgreSQL', 'Docker'],
      metrics: {
        accuracy: '96.5%',
        coverage: '15K+ CVEs',
        speed: '10x faster'
      },
      features: [
        'AI-Powered Analysis',
        'Automated Reporting',
        'Custom Payloads',
        'Integration APIs'
      ],
      status: 'Beta',
      timeline: '4 months'
    }
  ];

  const nextProject = () => {
    setActiveProject((prev) => (prev + 1) % projects?.length);
  };

  const prevProject = () => {
    setActiveProject((prev) => (prev - 1 + projects?.length) % projects?.length);
  };

  const currentProject = projects?.[activeProject];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Icon name="FolderOpen" size={20} className="text-cyber-primary" />
            <h2 className="text-sm font-mono text-cyber-text-secondary uppercase tracking-wider">
              Mission Archives
            </h2>
            <Icon name="FolderOpen" size={20} className="text-cyber-primary" />
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
            Featured <span className="text-cyber-secondary">Case Studies</span>
          </h3>
          
          <p className="text-lg text-cyber-text-secondary font-mono max-w-2xl mx-auto">
            Real-world security solutions with measurable impact and proven results
          </p>
        </div>

        {/* Main Project Display */}
        <div className="relative mb-12">
          <div className="bg-cyber-surface/20 rounded-2xl overflow-hidden cyber-border">
            {/* Project Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
                    <Icon name="Terminal" size={20} className="text-background" />
                  </div>
                  <div>
                    <h4 className="text-xl font-mono font-bold text-cyber-text-primary">
                      {currentProject?.title}
                    </h4>
                    <p className="text-sm font-mono text-cyber-secondary">
                      {currentProject?.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className={`px-3 py-1 rounded-full text-xs font-mono ${
                    currentProject?.status === 'Production' ?'bg-cyber-secondary/20 text-cyber-secondary' :'bg-cyber-primary/20 text-cyber-primary'
                  }`}>
                    {currentProject?.status}
                  </div>
                  <span className="text-sm font-mono text-cyber-text-secondary">
                    {currentProject?.timeline}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2">
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <Image
                  src={currentProject?.image}
                  alt={currentProject?.title}
                  className="w-full h-80 lg:h-full object-cover"
                />
                
                {/* Overlay with scan effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Eye" size={16} className="text-cyber-primary" />
                      <span className="text-xs font-mono text-cyber-text-secondary">
                        Security Analysis Active
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="p-6 lg:p-8 space-y-6">
                <p className="text-cyber-text-secondary font-mono leading-relaxed">
                  {currentProject?.description}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(currentProject?.metrics)?.map(([key, value], index) => (
                    <div key={index} className="text-center p-3 rounded-lg bg-cyber-surface/30">
                      <div className="text-lg font-mono font-bold text-cyber-primary">{value}</div>
                      <div className="text-xs font-mono text-cyber-text-secondary uppercase">{key}</div>
                    </div>
                  ))}
                </div>

                {/* Key Features */}
                <div>
                  <h5 className="font-mono font-semibold text-cyber-text-primary mb-3 flex items-center">
                    <Icon name="CheckCircle" size={16} className="mr-2 text-cyber-secondary" />
                    Key Features
                  </h5>
                  <div className="grid grid-cols-2 gap-2">
                    {currentProject?.features?.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-cyber-primary rounded-full"></div>
                        <span className="text-sm font-mono text-cyber-text-secondary">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div>
                  <h5 className="font-mono font-semibold text-cyber-text-primary mb-3 flex items-center">
                    <Icon name="Code" size={16} className="mr-2 text-cyber-secondary" />
                    Technology Stack
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {currentProject?.technologies?.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full bg-cyber-surface/50 text-xs font-mono text-cyber-text-primary border border-cyber-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4 pt-4">
                  <Link to="/mission-reports-projects">
                    <Button
                      variant="default"
                      className="bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background hover:shadow-cyber-glow-lg font-mono"
                    >
                      <Icon name="ExternalLink" size={16} className="mr-2" />
                      View Case Study
                    </Button>
                  </Link>
                  
                  <Button
                    variant="outline"
                    className="border-cyber-secondary text-cyber-secondary hover:bg-cyber-secondary hover:text-background font-mono"
                  >
                    <Icon name="Github" size={16} className="mr-2" />
                    Source Code
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4">
            <button
              onClick={prevProject}
              className="w-12 h-12 rounded-full bg-cyber-surface/80 border border-cyber-primary/30 flex items-center justify-center hover:bg-cyber-primary hover:text-background transition-all duration-300 cyber-glow-hover"
            >
              <Icon name="ChevronLeft" size={20} />
            </button>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 -right-4">
            <button
              onClick={nextProject}
              className="w-12 h-12 rounded-full bg-cyber-surface/80 border border-cyber-primary/30 flex items-center justify-center hover:bg-cyber-primary hover:text-background transition-all duration-300 cyber-glow-hover"
            >
              <Icon name="ChevronRight" size={20} />
            </button>
          </div>
        </div>

        {/* Project Indicators */}
        <div className="flex items-center justify-center space-x-4 mb-12">
          {projects?.map((project, index) => (
            <button
              key={project?.id}
              onClick={() => setActiveProject(index)}
              className={`group relative p-4 rounded-lg transition-all duration-300 ${
                index === activeProject 
                  ? 'bg-cyber-surface/50 cyber-border' :'bg-cyber-surface/20 hover:bg-cyber-surface/30'
              }`}
            >
              <div className="text-center">
                <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${
                  index === activeProject ? 'bg-cyber-primary' : 'bg-cyber-surface border border-cyber-primary/30'
                }`}></div>
                <span className="text-xs font-mono text-cyber-text-secondary group-hover:text-cyber-primary transition-colors duration-300">
                  {project?.category}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-cyber-surface/30 to-cyber-surface/10 rounded-2xl p-8 cyber-border">
            <h4 className="text-2xl font-mono font-bold text-cyber-text-primary mb-4">
              Ready to Secure Your Next Project?
            </h4>
            <p className="text-cyber-text-secondary font-mono mb-6 max-w-2xl mx-auto">
              Let's discuss how we can implement enterprise-grade security solutions tailored to your specific requirements.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link to="/secure-channel-contact">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background hover:shadow-cyber-glow-lg font-mono"
                >
                  <Icon name="MessageSquare" size={18} className="mr-2" />
                  Start Secure Consultation
                </Button>
              </Link>
              
              <Link to="/mission-reports-projects">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-cyber-secondary text-cyber-secondary hover:bg-cyber-secondary hover:text-background font-mono"
                >
                  <Icon name="FolderOpen" size={18} className="mr-2" />
                  View All Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;