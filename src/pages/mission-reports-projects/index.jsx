import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom'; // Ajout pour la navigation
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProjectCard from './components/ProjectCard';
import ProjectFilter from './components/ProjectFilter';
import ProjectModal from './components/ProjectModal';
import ProjectStats from './components/ProjectStats';
import ThreatLevelIndicator from './components/ThreatLevelIndicator';

const MissionReportsProjects = () => {
  const navigate = useNavigate(); // Hook pour la navigation
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTech, setActiveTech] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Mock project data
  const projects = [
    {
      id: 1,
      title: "Mobile Banking Security Audit",
      category: "Security Audit",
      industry: "fintech",
      description: "Comprehensive security assessment of mobile banking application with penetration testing and vulnerability remediation for a major financial institution.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop",
      threatLevel: "Critical",
      status: "Completed",
      duration: "8 weeks",
      complexity: 5,
      technologies: ["React Native", "Node.js", "PostgreSQL", "AWS", "Docker", "Kubernetes"],
      metrics: [
        { label: "Vulnerabilities Fixed", value: "47" },
        { label: "Security Score", value: "A+" },
        { label: "Compliance Rate", value: "100%" },
        { label: "Performance Gain", value: "+35%" }
      ],
      challenge: `The client's mobile banking application faced critical security vulnerabilities including SQL injection risks, inadequate encryption protocols, and insufficient authentication mechanisms. The app processed over $2M in daily transactions, making security paramount.`,
      objectives: [
        "Identify and remediate all critical and high-severity vulnerabilities",
        "Implement PCI DSS Level 1 compliance standards",
        "Enhance authentication with biometric and multi-factor systems",
        "Optimize performance while maintaining security protocols"
      ],
      securityMeasures: [
        {
          title: "Advanced Encryption Implementation",
          description: "Deployed AES-256 encryption for data at rest and TLS 1.3 for all communications"
        },
        {
          title: "Biometric Authentication Integration",
          description: "Implemented fingerprint and facial recognition with secure enclave storage"
        },
        {
          title: "Real-time Fraud Detection",
          description: "Machine learning algorithms for transaction pattern analysis and anomaly detection"
        }
      ],
      compliance: ["PCI DSS Level 1", "SOX", "GDPR", "ISO 27001"],
      businessImpact: [
        "Eliminated 100% of critical security vulnerabilities",
        "Reduced fraud incidents by 89% through enhanced detection",
        "Improved user authentication success rate to 99.7%",
        "Achieved regulatory compliance ahead of deadline"
      ],
      testimonial: "The security audit transformed our mobile platform. The team's expertise in financial security protocols was exceptional, and they delivered results that exceeded our compliance requirements.",
      clientName: "Chief Information Security Officer",
      clientCompany: "Regional Banking Corporation",
      completedDate: "March 2024"
    },
    {
      id: 2,
      title: "Enterprise System Hardening",
      category: "Security Audit",
      industry: "healthcare",
      description: "Infrastructure security implementation with HIPAA compliance for healthcare management system serving 50,000+ patients.",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=400&fit=crop",
      threatLevel: "High",
      status: "Completed",
      duration: "12 weeks",
      complexity: 4,
      technologies: ["Java", "Spring Boot", "MySQL", "Redis", "Apache Kafka", "Elasticsearch"],
      metrics: [
        { label: "System Uptime", value: "99.9%" },
        { label: "Data Breaches", value: "0" },
        { label: "Compliance Score", value: "100%" },
        { label: "Response Time", value: "-60%" }
      ],
      challenge: `Legacy healthcare management system required comprehensive security overhaul to meet HIPAA compliance standards while maintaining 24/7 availability for critical patient data access across multiple facilities.`,
      objectives: [
        "Achieve full HIPAA compliance certification",
        "Implement zero-trust security architecture",
        "Establish comprehensive audit logging and monitoring",
        "Ensure 99.9% system availability during transition"
      ],
      completedDate: "February 2024"
    },
    {
      id: 3,
      title: "Secure E-commerce Platform",
      category: "Development",
      industry: "ecommerce",
      description: "Full-stack development of secure e-commerce platform with PCI DSS compliance, handling 10,000+ daily transactions.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
      threatLevel: "High",
      status: "Completed",
      duration: "16 weeks",
      complexity: 5,
      technologies: ["React", "Node.js", "MongoDB", "Stripe API", "AWS Lambda", "CloudFront"],
      metrics: [
        { label: "Daily Transactions", value: "10K+" },
        { label: "Load Time", value: "1.2s" },
        { label: "Conversion Rate", value: "+45%" },
        { label: "Security Rating", value: "A+" }
      ],
      challenge: `Build a high-performance e-commerce platform from scratch with enterprise-grade security, payment processing capabilities, and scalable architecture to handle Black Friday traffic spikes.`,
      objectives: [
        "Develop secure payment processing with PCI DSS compliance",
        "Implement scalable microservices architecture",
        "Create responsive, accessible user interface",
        "Establish comprehensive testing and deployment pipeline"
      ],
      completedDate: "January 2024"
    },
    {
      id: 4,
      title: "IoT Device Security Assessment",
      category: "Security Audit",
      industry: "iot",
      description: "Embedded systems vulnerability analysis for smart home devices with firmware security hardening and secure communication protocols.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
      threatLevel: "Medium",
      status: "In Progress",
      duration: "10 weeks",
      complexity: 4,
      technologies: ["C/C++", "Python", "MQTT", "CoAP", "ARM Cortex", "FreeRTOS"],
      metrics: [
        { label: "Devices Tested", value: "25" },
        { label: "Vulnerabilities Found", value: "18" },
        { label: "Firmware Updates", value: "12" },
        { label: "Security Improvement", value: "+78%" }
      ],
      challenge: `Smart home device manufacturer needed comprehensive security assessment of their IoT ecosystem, including firmware analysis, communication protocol security, and over-the-air update mechanisms.`,
      objectives: [
        "Conduct comprehensive firmware security analysis",
        "Implement secure boot and encrypted communication",
        "Establish secure over-the-air update system",
        "Create security best practices documentation"
      ],
      completedDate: "Expected April 2024"
    },
    {
      id: 5,
      title: "Cloud Migration Security",
      category: "Consulting",
      industry: "fintech",
      description: "Secure cloud migration strategy and implementation for financial services company with zero-downtime transition.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
      threatLevel: "High",
      status: "Completed",
      duration: "14 weeks",
      complexity: 5,
      technologies: ["AWS", "Terraform", "Kubernetes", "Istio", "Vault", "Prometheus"],
      metrics: [
        { label: "Downtime", value: "0 min" },
        { label: "Cost Reduction", value: "40%" },
        { label: "Performance", value: "+65%" },
        { label: "Security Score", value: "A+" }
      ],
      challenge: `Legacy financial system required migration to cloud infrastructure while maintaining strict security standards, regulatory compliance, and zero service interruption for critical trading operations.`,
      objectives: [
        "Design secure cloud architecture with multi-region redundancy",
        "Implement infrastructure as code with security automation",
        "Establish comprehensive monitoring and alerting systems",
        "Ensure seamless migration with zero downtime"
      ],
      completedDate: "December 2023"
    },
    {
      id: 6,
      title: "API Security Gateway",
      category: "Development",
      industry: "healthcare",
      description: "Custom API security gateway development with rate limiting, authentication, and comprehensive logging for healthcare data exchange.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop",
      threatLevel: "Medium",
      status: "Under Review",
      duration: "6 weeks",
      complexity: 3,
      technologies: ["Go", "Redis", "PostgreSQL", "JWT", "OAuth 2.0", "OpenAPI"],
      metrics: [
        { label: "API Calls/Day", value: "1M+" },
        { label: "Response Time", value: "45ms" },
        { label: "Uptime", value: "99.99%" },
        { label: "Threat Blocks", value: "15K+" }
      ],
      challenge: `Healthcare network required secure API gateway to manage data exchange between hospitals, clinics, and third-party systems while ensuring HIPAA compliance and preventing unauthorized access.`,
      objectives: [
        "Develop high-performance API gateway with security controls",
        "Implement comprehensive authentication and authorization",
        "Create detailed audit logging and monitoring capabilities",
        "Ensure HIPAA compliance for all data transactions"
      ],
      completedDate: "Expected May 2024"
    }
  ];

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Fonctions de navigation
  const handleInitiateContact = () => {
    navigate('/secure-channel-contact');
  };

  const handleScheduleConsultation = () => {
    navigate('/consultation');
  };

  // Filter projects based on active filters
  const filteredProjects = projects?.filter(project => {
    const matchesFilter = activeFilter === 'all' || 
      (activeFilter === 'development' && project?.category === 'Development') ||
      (activeFilter === 'security' && project?.category === 'Security Audit') ||
      (activeFilter === 'consulting' && project?.category === 'Consulting');

    const matchesCategory = activeCategory === 'all' || project?.industry === activeCategory;
    
    const matchesTech = !activeTech || project?.technologies?.some(tech => 
      tech?.toLowerCase()?.includes(activeTech?.toLowerCase())
    );

    const matchesSearch = !searchQuery || 
      project?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      project?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      project?.technologies?.some(tech => tech?.toLowerCase()?.includes(searchQuery?.toLowerCase()));

    return matchesFilter && matchesCategory && matchesTech && matchesSearch;
  });

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-cyber-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-cyber-text-secondary font-mono">Loading mission reports...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Mission Reports - Projects | Dawn Light Portfolio</title>
        <meta name="description" content="Comprehensive case studies and project portfolio showcasing cybersecurity expertise, full-stack development, and enterprise solutions with detailed technical documentation." />
        <meta name="keywords" content="cybersecurity projects, security audit, penetration testing, full-stack development, enterprise security, mobile security, IoT security" />
      </Helmet>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 via-transparent to-cyber-secondary/5"></div>
          <div className="absolute inset-0 matrix-bg"></div>
          
          <div className="relative max-w-7xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-cyber-surface border border-cyber-primary/30 rounded-full text-sm font-mono text-cyber-primary mb-6">
                <Icon name="FolderOpen" size={16} />
                <span>CLASSIFIED MISSION ARCHIVES</span>
                <div className="w-2 h-2 bg-cyber-primary rounded-full animate-glow-pulse"></div>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-mono font-bold text-cyber-text-primary mb-6">
                Mission Reports
                <span className="block text-2xl md:text-3xl text-cyber-primary mt-2">
                  Project Case Files
                </span>
              </h1>
              
              <p className="text-xl text-cyber-text-secondary max-w-3xl mx-auto leading-relaxed">
                Detailed case studies showcasing cybersecurity expertise, full-stack development mastery, 
                and enterprise-grade solutions with quantified results and technical depth.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background hover:shadow-cyber-glow-lg font-mono"
                iconName="MessageSquare"
                iconPosition="left"
                onClick={handleInitiateContact}
              >
                Initiate Contact
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ProjectStats projects={projects} />
          </div>
        </section>

        {/* Filter Section */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <ProjectFilter
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              activeTech={activeTech}
              onTechChange={setActiveTech}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {filteredProjects?.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-cyber-surface rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon name="Search" size={32} className="text-cyber-text-secondary" />
                </div>
                <h3 className="text-xl font-mono font-semibold text-cyber-text-primary mb-2">
                  No Projects Found
                </h3>
                <p className="text-cyber-text-secondary mb-6">
                  Try adjusting your filters or search criteria to find relevant projects.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setActiveFilter('all');
                    setActiveCategory('all');
                    setActiveTech('');
                    setSearchQuery('');
                  }}
                  className="border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background font-mono"
                  iconName="RotateCcw"
                  iconPosition="left"
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-2xl font-mono font-bold text-cyber-text-primary">
                      Active Missions
                    </h2>
                    <p className="text-cyber-text-secondary font-mono">
                      {filteredProjects?.length} project{filteredProjects?.length !== 1 ? 's' : ''} found
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <ThreatLevelIndicator level="Critical" size="sm" />
                    <ThreatLevelIndicator level="High" size="sm" />
                    <ThreatLevelIndicator level="Medium" size="sm" />
                    <ThreatLevelIndicator level="Low" size="sm" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProjects?.map((project) => (
                    <ProjectCard
                      key={project?.id}
                      project={project}
                      onViewDetails={handleViewDetails}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-cyber-surface/30">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
                Ready to Start Your Mission?
              </h2>
              <p className="text-xl text-cyber-text-secondary leading-relaxed">
                Let's discuss how we can secure and optimize your systems with the same precision 
                and expertise demonstrated in these case studies.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="outline"
                size="lg"
                className="border-cyber-secondary text-cyber-secondary hover:bg-cyber-secondary hover:text-background cyber-glow-hover font-mono"
                iconName="MessageSquare"
                iconPosition="left"
                onClick={handleInitiateContact}
              >
                Initiate Contact
              </Button>
              
              {/* <Button
                variant="outline"
                size="lg"
                className="border-cyber-secondary text-cyber-secondary hover:bg-cyber-secondary hover:text-background cyber-glow-hover font-mono"
                iconName="Calendar"
                iconPosition="left"
                onClick={handleScheduleConsultation}
              >
                Schedule Consultation
              </Button> */}
            </div>
          </div>
        </section>
      </main>
      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default MissionReportsProjects;