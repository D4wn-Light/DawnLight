import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import SkillCard from './components/SkillCard';
// import CertificationBadge from './components/CertificationBadge';
import SkillCategoryFilter from './components/SkillCategoryFilter';
import RecentLearningCard from './components/RecentLearningCard';
import CodeSampleModal from './components/CodeSampleModal';
import SkillsOverview from './components/SkillsOverview';

const TechnicalArsenalSkills = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const skills = [
    {
      id: 1,
      name: "Penetration Testing",
      category: "Security",
      icon: "Shield",
      proficiency: 95,
      experience: "5+ years",
      lastUsed: "Dec 2024",
      projectsCount: 12,
      isNew: false,
      codeSamples: [
        {
          title: "Network Vulnerability Scanner",
          description: "Custom Python script for automated network reconnaissance and vulnerability assessment",
          language: "Python",
          code: `import nmap\nimport socket\nfrom datetime import datetime\n\nclass NetworkScanner:\n    def __init__(self, target_range):\n        self.target_range = target_range\n        self.nm = nmap.PortScanner()\n        \n    def scan_network(self):\n        print(f"Scanning network: {self.target_range}")\n        self.nm.scan(self.target_range, '22-443')\n        \n        for host in self.nm.all_hosts():\n            print(f"Host: {host} ({self.nm[host].hostname()})")\n            print(f"State: {self.nm[host].state()}")\n            \n            for protocol in self.nm[host].all_protocols():\n                ports = self.nm[host][protocol].keys()\n                for port in ports:\n                    state = self.nm[host][protocol][port]['state']\n                    print(f"Port {port}: {state}")\n\n# Usage\nscanner = NetworkScanner("192.168.1.0/24")\nscanner.scan_network()`,
          features: [
            "Automated network discovery",
            "Port scanning and service detection",
            "Vulnerability identification",
            "Detailed reporting"
          ],
          relatedProjects: ["SecureBank Audit", "Enterprise Network Assessment"]
        }
      ]
    },
    {
      id: 4,
      name: "Burp Suite",
      category: "Tools",
      icon: "Wrench",
      proficiency: 90,
      experience: "4+ years",
      lastUsed: "Jan 2025",
      projectsCount: 15,
      isNew: false
    },
    {
      id: 1,
      name: "Web Development",
      category: "Development",
      icon: "Code",
      proficiency: 90,
      experience: "4+ years",
      lastUsed: "Oct 2025",
      projectsCount: 15,
      isNew: false
    },
    {
      id: 2,
      name: "Mobile Development",
      category: "Development",
      icon: "Smartphone",
      proficiency: 85,
      experience: "3+ years",
      lastUsed: "Oct 2025",
      projectsCount: 10,
      isNew: true
    },
    {
      id: 3,
      name: "Backend Development",
      category: "Development",
      icon: "Server",
      proficiency: 88,
      experience: "4+ years",
      lastUsed: "Oct 2025",
      projectsCount: 12,
      isNew: false
    },
    {
      id: 4,
      name: "Digital Forensics",
      category: "Security",
      icon: "Search",
      proficiency: 75,
      experience: "2+ years",
      lastUsed: "Oct 2025",
      projectsCount: 5,
      isNew: true
    },
    {
      id: 5,
      name: "Cybersecurity Basics",
      category: "Security",
      icon: "Shield",
      proficiency: 70,
      experience: "2+ years",
      lastUsed: "Oct 2025",
      projectsCount: 6,
      isNew: true
    }
  ];

  const recentLearning = [
    {
      id: 1,
      title: "Advanced React Patterns",
      provider: "Frontend Masters",
      icon: "Code",
      status: "in-progress",
      progress: 40,
      startDate: "Nov 2024",
      expectedCompletion: "Dec 2024",
      hoursSpent: 24,
      tags: ["React", "Design Patterns", "Performance"]
    },
    {
      id: 2,
      title: "Flutter Mobile Apps",
      provider: "Self-learning",
      icon: "Smartphone",
      status: "in-progress",
      progress: 60,
      startDate: "Sep 2025",
      expectedCompletion: "Dec 2025",
      hoursSpent: 25,
      tags: ["Flutter", "Dart", "Cross-Platform Apps"]
    },
    {
      id: 3,
      title: "Python & Go Backend",
      provider: "Self-learning",
      icon: "Server",
      status: "in-progress",
      progress: 50,
      startDate: "Oct 2025",
      expectedCompletion: "Dec 2025",
      hoursSpent: 30,
      tags: ["Python", "Go", "APIs", "Backend Services"]
    },
    {
      id: 4,
      title: "Zero Trust Architecture",
      provider: "SANS Institute",
      icon: "Lock",
      status: "in-progress",
      progress: 45,
      startDate: "Jan 2025",
      expectedCompletion: "Mar 2025",
      hoursSpent: 18,
      tags: ["Zero Trust", "Network Security", "Identity Management"]
    },
    {
      id: 5,
      title: "Digital Forensics Exploration",
      provider: "Self-learning",
      icon: "Search",
      status: "planned",
      progress: 20,
      startDate: "Nov 2025",
      expectedCompletion: "Jan 2026",
      hoursSpent: 0,
      tags: ["Forensics", "Incident Response", "Evidence Analysis"]
    }
  ];


  // Categories for filtering
  const categories = ['All', 'Security', 'Development', 'Cloud', 'Tools', 'Mobile', 'Database'];

  // Calculate skill counts by category
  const skillCounts = categories?.reduce((acc, category) => {
    if (category === 'All') {
      acc[category] = skills?.length;
    } else {
      acc[category] = skills?.filter(skill => skill?.category === category)?.length;
    }
    return acc;
  }, {});

  // Filter skills based on active category and search term
  const filteredSkills = skills?.filter(skill => {
    const matchesCategory = activeCategory === 'All' || skill?.category === activeCategory;
    const matchesSearch = skill?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
      skill?.category?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Calculate overview stats
  const stats = {
    totalSkills: skills?.length,
    expertSkills: skills?.filter(skill => skill?.proficiency >= 90)?.length,
    // activeCertifications: certifications?.filter(cert => cert?.status === 'active')?.length,
    currentLearning: recentLearning?.filter(learning => learning?.status === 'in-progress')?.length
  };

  const handleSkillClick = (skill) => {
    setSelectedSkill(skill);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedSkill(null);
  };

  return (
    <>
      <Helmet>
        <title>Technical Arsenal - Skills & Expertise | Dawn Light Portfolio</title>
        <meta name="description" content="Comprehensive cybersecurity and development skills matrix featuring penetration testing, React development, cloud security, and cutting-edge certifications." />
        <meta name="keywords" content="cybersecurity skills, penetration testing, React development, AWS security, certifications, technical expertise" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-16">
          {/* Hero Section */}
          <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-cyber-secondary/5" />
            <div className="absolute inset-0 matrix-bg" />

            <div className="relative max-w-7xl mx-auto text-center">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center cyber-glow">
                  <Icon name="Code" size={32} className="text-background" />
                </div>
              </div>

              <h1 className="text-4xl md:text-6xl font-mono font-bold text-cyber-text-primary mb-6">
                Technical
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-secondary"> Arsenal</span>
              </h1>

              {/* <p className="text-xl text-cyber-text-secondary font-mono max-w-3xl mx-auto mb-8">
                Comprehensive cybersecurity and development toolkit featuring cutting-edge skills,
                <br />verified certifications, and continuous learning initiatives.
              </p> */}

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="flex items-center space-x-2 text-cyber-primary">
                  <Icon name="Shield" size={20} />
                  <span className="font-mono text-sm">Security-First Approach</span>
                </div>
                <div className="flex items-center space-x-2 text-cyber-secondary">
                  <Icon name="Award" size={20} />
                  <span className="font-mono text-sm">Industry Certified</span>
                </div>
                <div className="flex items-center space-x-2 text-cyber-primary">
                  <Icon name="TrendingUp" size={20} />
                  <span className="font-mono text-sm">Continuously Evolving</span>
                </div>
              </div>
            </div>
          </section>

          {/* Skills Overview */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <SkillsOverview stats={stats} />
            </div>
          </section>

          {/* Skills Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
                  Core Capabilities
                </h2>
                <p className="text-lg text-cyber-text-secondary font-mono max-w-2xl mx-auto">
                  Interactive skill matrix with proficiency indicators and real-world applications
                </p>
              </div>

              {/* Search and Filter */}
              <div className="flex flex-col lg:flex-row gap-6 mb-8">
                <div className="flex-1">
                  <div className="relative">
                    <Icon name="Search" size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyber-text-secondary" />
                    <input
                      type="text"
                      placeholder="Search skills..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e?.target?.value)}
                      className="w-full pl-10 pr-4 py-3 bg-cyber-surface border border-border rounded-lg text-cyber-text-primary font-mono placeholder-cyber-text-secondary focus:outline-none focus:border-cyber-primary focus:cyber-glow transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              <SkillCategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
                skillCounts={skillCounts}
              />

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredSkills?.map((skill) => (
                  <SkillCard
                    key={skill?.id}
                    skill={skill}
                    onSkillClick={handleSkillClick}
                  />
                ))}
              </div>

              {filteredSkills?.length === 0 && (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} className="text-cyber-text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-mono font-semibold text-cyber-text-primary mb-2">
                    No skills found
                  </h3>
                  <p className="text-cyber-text-secondary font-mono">
                    Try adjusting your search or filter criteria
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Certifications Section
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-cyber-surface/20">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
                  Professional Certifications
                </h2>
                <p className="text-lg text-cyber-text-secondary font-mono max-w-2xl mx-auto">
                  Industry-recognized credentials and security clearances
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {certifications?.map((certification) => (
                  <CertificationBadge
                    key={certification?.id}
                    certification={certification}
                  />
                ))}
              </div>
            </div>
          </section> */}

          {/* Recent Learning Section */}
          <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
                  Continuous Learning
                </h2>
                <p className="text-lg text-cyber-text-secondary font-mono max-w-2xl mx-auto">
                  Current courses and emerging technology exploration
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {recentLearning?.map((learning) => (
                  <RecentLearningCard
                    key={learning?.id}
                    learning={learning}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-cyber-primary/10 to-cyber-secondary/10">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-mono font-bold text-cyber-text-primary mb-6">
                Ready to Deploy These Skills?
              </h2>
              <p className="text-lg text-cyber-text-secondary font-mono mb-8">
                Let's discuss how my technical arsenal can secure and enhance your next project
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <button className="px-8 py-4 bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background font-mono font-semibold rounded-lg hover:shadow-cyber-glow-lg transition-all duration-300 flex items-center space-x-2">
                  <Icon name="MessageSquare" size={20} />
                  <span>Start Secure Conversation</span>
                </button>

                <button className="px-8 py-4 border border-cyber-primary text-cyber-primary font-mono font-semibold rounded-lg hover:bg-cyber-primary hover:text-background cyber-glow-hover transition-all duration-300 flex items-center space-x-2">
                  <Icon name="FolderOpen" size={20} />
                  <span>View Mission Reports</span>
                </button>
              </div>
            </div>
          </section>
        </main>

        {/* Code Sample Modal */}
        <CodeSampleModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          skill={selectedSkill}
        />
      </div>
    </>
  );
};

export default TechnicalArsenalSkills;