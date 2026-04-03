import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CertificationsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const certifications = [
    {
      id: 1,
      name: "Certified Ethical Hacker",
      acronym: "CEH",
      issuer: "EC-Council",
      category: "security",
      level: "Professional",
      issueDate: "2022-08-20",
      expiryDate: "2025-08-20",
      verificationId: "CEH-456789012",
      badgeUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=100&h=100&fit=crop",
      status: "Active",
      description: "Ethical hacking and penetration testing certification"
    },
    {
      id: 2,
      name: "01edu Front-End Developer Professional Certificate",
      acronym: "01edu",
      issuer: "Zone01Dakar",
      category: "development",
      level: "Professional",
      issueDate: "2023-06-12",
      expiryDate: "2026-06-12",
      verificationId: "META-FE-456123789",
      badgeUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop",
      status: "Active",
      description: "Advanced React development and modern frontend practices"
    },
    {
      id: 3,
      name: "01edu Back-End Developer Professional Certificate",
      acronym: "01edu",
      issuer: "Zone01Dakar",
      category: "development",
      level: "Professional",
      issueDate: "2022-04-18",
      expiryDate: "2026-04-18",
      verificationId: "CSSLP-321654987",
      badgeUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop",
      status: "Active",
      description: "Secure software development lifecycle practices"
    },
    {
      id: 4,
      name: "Pentesting",
      acronym: "01edu",
      issuer: "Zone01dakar",
      category: "security",
      level: "Expert",
      issueDate: "2021-09-30",
      expiryDate: "2025-09-30",
      verificationId: "GCIH-147258369",
      badgeUrl: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=100&h=100&fit=crop",
      status: "Active",
      description: "Incident handling and computer forensics"
    },
    {
      id: 5,
      name: "Golang Developer Professional Certificate",
      acronym: "01edu",
      issuer: "Zone01Dakar",
      category: "development",
      level: "Professional",
      issueDate: "2023-06-12",
      expiryDate: "2026-06-12",
      verificationId: "META-FE-456123789",
      badgeUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop",
      status: "Active",
      description: "Advanced React development and modern frontend practices"
    },
    {
      id: 6,
      name: "Javascript Developer Professional Certificate",
      acronym: "01edu",
      issuer: "Zone01Dakar",
      category: "development",
      level: "Professional",
      issueDate: "2023-06-12",
      expiryDate: "2026-06-12",
      verificationId: "META-FE-456123789",
      badgeUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop",
      status: "Active",
      description: "Advanced React development and modern frontend practices"
    },
    {
      id: 7,
      name: "Rust Developer Professional Certificate",
      acronym: "01edu",
      issuer: "Zone01Dakar",
      category: "development",
      level: "Professional",
      issueDate: "2023-06-12",
      expiryDate: "2026-06-12",
      verificationId: "META-FE-456123789",
      badgeUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop",
      status: "Active",
      description: "Advanced React development and modern frontend practices"
    },
    {
      id: 8,
      name: "Flutter Developer Professional Certificate",
      acronym: "01edu",
      issuer: "Zone01Dakar",
      category: "development",
      level: "Professional",
      issueDate: "2023-06-12",
      expiryDate: "2026-06-12",
      verificationId: "META-FE-456123789",
      badgeUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop",
      status: "Active",
      description: "Advanced React development and modern frontend practices"
    },
    {
      id: 9,
      name: "Java Developer Professional Certificate",
      acronym: "01edu",
      issuer: "Zone01Dakar",
      category: "development",
      level: "Professional",
      issueDate: "2023-06-12",
      expiryDate: "2026-06-12",
      verificationId: "META-FE-456123789",
      badgeUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&h=100&fit=crop",
      status: "Active",
      description: "Advanced React development and modern frontend practices"
    },
  ];

  const categories = [
    { id: 'all', name: 'All Certifications', icon: 'Award' },
    { id: 'security', name: 'Security', icon: 'Shield' },
    { id: 'cloud', name: 'Cloud', icon: 'Cloud' },
    { id: 'development', name: 'Development', icon: 'Code' },
    { id: 'compliance', name: 'Compliance', icon: 'FileCheck' }
  ];

  const filteredCertifications = selectedCategory === 'all' 
    ? certifications 
    : certifications?.filter(cert => cert?.category === selectedCategory);

  const getLevelColor = (level) => {
    switch (level) {
      case 'Expert': return 'text-cyber-secondary';
      case 'Professional': return 'text-cyber-primary';
      case 'Specialty': return 'text-cyber-primary';
      case 'Specialist': return 'text-cyber-text-secondary';
      default: return 'text-cyber-text-secondary';
    }
  };

  const getLevelBadgeColor = (level) => {
    switch (level) {
      case 'Expert': return 'bg-cyber-secondary/20 border-cyber-secondary/50 text-cyber-secondary';
      case 'Professional': return 'bg-cyber-primary/20 border-cyber-primary/50 text-cyber-primary';
      case 'Specialty': return 'bg-cyber-primary/20 border-cyber-primary/50 text-cyber-primary';
      case 'Specialist': return 'bg-cyber-surface border-cyber-text-secondary/30 text-cyber-text-secondary';
      default: return 'bg-cyber-surface border-cyber-text-secondary/30 text-cyber-text-secondary';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    });
  };

  const isExpiringSoon = (expiryDate) => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    const sixMonthsFromNow = new Date(now.getTime() + (6 * 30 * 24 * 60 * 60 * 1000));
    return expiry <= sixMonthsFromNow;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-3 h-3 bg-cyber-primary rounded-full animate-glow-pulse"></div>
        <h2 className="text-xl font-mono font-bold text-cyber-text-primary">
          Certifications & Credentials
        </h2>
        <div className="flex-1 h-px bg-gradient-to-r from-cyber-primary/50 to-transparent"></div>
      </div>
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories?.map((category) => (
          <button
            key={category?.id}
            onClick={() => setSelectedCategory(category?.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 ${
              selectedCategory === category?.id
                ? 'bg-cyber-surface text-cyber-primary cyber-border' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
            }`}
          >
            <Icon 
              name={category?.icon} 
              size={16} 
              className={selectedCategory === category?.id ? 'text-cyber-primary' : 'text-cyber-text-secondary'} 
            />
            <span>{category?.name}</span>
          </button>
        ))}
      </div>
      {/* Certifications Grid */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {filteredCertifications?.map((cert) => (
          <div 
            key={cert?.id}
            className="bg-cyber-surface rounded-lg p-4 border border-cyber-primary/10 hover:border-cyber-primary/30 transition-all duration-300 group"
          >
            <div className="flex items-start space-x-4">
              {/* Badge Image */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-lg overflow-hidden border border-cyber-primary/20 group-hover:border-cyber-primary/50 transition-colors duration-300">
                  <Image 
                    src={cert?.badgeUrl} 
                    alt={`${cert?.acronym} certification badge`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Certification Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-mono font-bold text-cyber-text-primary text-sm mb-1">
                      {cert?.acronym}
                    </h3>
                    <p className="text-xs text-cyber-text-secondary font-sans line-clamp-2">
                      {cert?.name}
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-mono border ${getLevelBadgeColor(cert?.level)}`}>
                      {cert?.level}
                    </span>
                    {isExpiringSoon(cert?.expiryDate) && (
                      <Icon name="AlertTriangle" size={14} className="text-cyber-conversion" />
                    )}
                  </div>
                </div>

                <div className="space-y-1 text-xs font-mono text-cyber-text-secondary">
                  <div className="flex items-center space-x-2">
                    <Icon name="Building" size={12} />
                    <span>{cert?.issuer}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={12} />
                    <span>{formatDate(cert?.issueDate)} - {formatDate(cert?.expiryDate)}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Hash" size={12} />
                    <span className="font-mono">{cert?.verificationId}</span>
                  </div>
                </div>

                <p className="text-xs text-cyber-text-secondary font-sans mt-2 line-clamp-2">
                  {cert?.description}
                </p>

                {/* Verification Button */}
                <button className="mt-3 flex items-center space-x-1 text-xs font-mono text-cyber-primary hover:text-cyber-secondary transition-colors duration-300">
                  <Icon name="ExternalLink" size={12} />
                  <span>Verify Credential</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Certification Summary */}
      <div className="p-4 bg-cyber-surface/30 rounded-lg border border-cyber-primary/20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">
              {certifications?.length}
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">Active Certifications</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">
              {certifications?.filter(c => c?.level === 'Expert')?.length}
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">Expert Level</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-primary">
              {certifications?.filter(c => c?.category === 'security')?.length}
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">Security Focused</div>
          </div>
          <div>
            <div className="text-2xl font-mono font-bold text-cyber-secondary">
              {new Date()?.getFullYear() - 2017}+
            </div>
            <div className="text-xs font-mono text-cyber-text-secondary">Years Certified</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificationsSection;