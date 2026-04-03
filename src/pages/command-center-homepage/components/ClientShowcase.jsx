import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ClientShowcase = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const clients = [
    {
      name: 'TechCorp Industries',
      logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop',
      industry: 'Enterprise Software',
      testimonial: `"Dawn Light transformed our security posture completely. Their mobile security implementation reduced vulnerabilities by 95% while maintaining seamless user experience."`,
      author: 'Sarah Chen',
      position: 'CTO',
      metrics: { security: '95%', uptime: '99.9%', performance: '40%' }
    },
    {
      name: 'SecureBank Solutions',
      logo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=100&fit=crop',
      industry: 'Financial Services',
      testimonial: `"The penetration testing and security audit revealed critical vulnerabilities we never knew existed. Their remediation strategy was flawless."`,
      author: 'Michael Rodriguez',
      position: 'CISO',
      metrics: { security: '98%', compliance: '100%', incidents: '0' }
    },
    {
      name: 'HealthTech Innovations',
      logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=200&h=100&fit=crop',
      industry: 'Healthcare Technology',
      testimonial: `"HIPAA compliance was our biggest challenge. Dawn Light delivered a secure, scalable solution that exceeded all regulatory requirements."`,
      author: 'Dr. Emily Watson',
      position: 'Chief Medical Officer',
      metrics: { compliance: '100%', security: '97%', efficiency: '60%' }
    },
    {
      name: 'CloudScale Systems',
      logo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=200&h=100&fit=crop',
      industry: 'Cloud Infrastructure',
      testimonial: `"Their DevSecOps implementation revolutionized our deployment pipeline. Security is now built into every stage of development."`,
      author: 'James Park',
      position: 'VP Engineering',
      metrics: { deployment: '300%', security: '99%', automation: '85%' }
    }
  ];

  const partnerLogos = [
    { name: 'AWS', logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=120&h=60&fit=crop' },
    { name: 'Microsoft Azure', logo: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=120&h=60&fit=crop' },
    { name: 'Google Cloud', logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=120&h=60&fit=crop' },
    { name: 'Docker', logo: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=120&h=60&fit=crop' },
    { name: 'Kubernetes', logo: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=120&h=60&fit=crop' },
    { name: 'MongoDB', logo: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=120&h=60&fit=crop' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % clients?.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [clients?.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % clients?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + clients?.length) % clients?.length);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Icon name="Users" size={20} className="text-cyber-secondary" />
            <h2 className="text-sm font-mono text-cyber-text-secondary uppercase tracking-wider">
              Trusted by Industry Leaders
            </h2>
            <Icon name="Users" size={20} className="text-cyber-secondary" />
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
            Client <span className="text-cyber-primary">Success Stories</span>
          </h3>
          
          <p className="text-lg text-cyber-text-secondary font-mono max-w-2xl mx-auto">
            Delivering measurable security improvements and business value
          </p>
        </div>

        {/* Main Testimonial Carousel */}
        <div className="relative mb-16">
          <div className="bg-cyber-surface/20 rounded-2xl p-8 lg:p-12 cyber-border overflow-hidden">
            {/* Scan line effect */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-50 animate-scan-line"></div>
            
            <div className="relative">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                {/* Client Logo and Info */}
                <div className="text-center lg:text-left">
                  <div className="mb-6">
                    <Image
                      src={clients?.[currentSlide]?.logo}
                      alt={clients?.[currentSlide]?.name}
                      className="w-32 h-16 object-contain mx-auto lg:mx-0 rounded-lg cyber-glow"
                    />
                  </div>
                  
                  <h4 className="text-2xl font-mono font-bold text-cyber-text-primary mb-2">
                    {clients?.[currentSlide]?.name}
                  </h4>
                  
                  <p className="text-cyber-text-secondary font-mono mb-6">
                    {clients?.[currentSlide]?.industry}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4">
                    {Object.entries(clients?.[currentSlide]?.metrics)?.map(([key, value], index) => (
                      <div key={index} className="text-center p-3 rounded-lg bg-cyber-surface/30">
                        <div className="text-xl font-mono font-bold text-cyber-primary">{value}</div>
                        <div className="text-xs font-mono text-cyber-text-secondary uppercase">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                <div className="space-y-6">
                  <div className="relative">
                    <Icon name="Quote" size={32} className="text-cyber-primary/30 absolute -top-2 -left-2" />
                    <blockquote className="text-lg font-mono text-cyber-text-primary leading-relaxed pl-8">
                      {clients?.[currentSlide]?.testimonial}
                    </blockquote>
                  </div>
                  
                  <div className="flex items-center space-x-4 pl-8">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-full flex items-center justify-center">
                      <Icon name="User" size={20} className="text-background" />
                    </div>
                    <div>
                      <p className="font-mono font-semibold text-cyber-text-primary">
                        {clients?.[currentSlide]?.author}
                      </p>
                      <p className="text-sm font-mono text-cyber-text-secondary">
                        {clients?.[currentSlide]?.position}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center space-x-4 mt-6">
            <button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-cyber-surface/50 border border-cyber-primary/30 flex items-center justify-center hover:bg-cyber-primary hover:text-background transition-all duration-300"
            >
              <Icon name="ChevronLeft" size={16} />
            </button>

            <div className="flex space-x-2">
              {clients?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-cyber-primary' : 'bg-cyber-surface border border-cyber-primary/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-cyber-surface/50 border border-cyber-primary/30 flex items-center justify-center hover:bg-cyber-primary hover:text-background transition-all duration-300"
            >
              <Icon name="ChevronRight" size={16} />
            </button>
          </div>
        </div>

        {/* Partner Logos */}
        <div className="text-center">
          <h4 className="font-mono font-semibold text-cyber-text-primary mb-8 flex items-center justify-center">
            <Icon name="Zap" size={18} className="mr-2 text-cyber-secondary" />
            Technology Partners
          </h4>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-6 items-center">
            {partnerLogos?.map((partner, index) => (
              <div
                key={index}
                className="group relative p-4 rounded-lg bg-cyber-surface/10 hover:bg-cyber-surface/20 transition-all duration-300"
              >
                <Image
                  src={partner?.logo}
                  alt={partner?.name}
                  className="w-full h-8 object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                />
                
                {/* Tooltip */}
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 px-2 py-1 bg-card border border-border rounded text-xs font-mono text-cyber-text-primary opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 whitespace-nowrap">
                  {partner?.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { icon: 'Shield', label: 'ISO 27001 Certified', value: 'Compliant' },
            { icon: 'Award', label: 'Security Excellence', value: '2024' },
            { icon: 'Users', label: 'Clients Served', value: '50+' },
            { icon: 'Clock', label: 'Response Time', value: '< 2hrs' }
          ]?.map((indicator, index) => (
            <div key={index} className="text-center p-4 rounded-lg bg-cyber-surface/20 cyber-border">
              <Icon name={indicator?.icon} size={24} className="text-cyber-secondary mx-auto mb-2" />
              <div className="text-lg font-mono font-bold text-cyber-text-primary">{indicator?.value}</div>
              <div className="text-xs font-mono text-cyber-text-secondary">{indicator?.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientShowcase;