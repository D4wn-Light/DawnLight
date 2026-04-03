import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [typedText, setTypedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const phrases = [
    'Security-First Development That Scales',
    'Mobile Expertise with Enterprise-Grade Security',
    'Turning Complex Challenges into Elegant Solutions'
  ];

  useEffect(() => {
    const currentPhrase = phrases?.[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (typedText?.length < currentPhrase?.length) {
          setTypedText(currentPhrase?.slice(0, typedText?.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (typedText?.length > 0) {
          setTypedText(typedText?.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % phrases?.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [typedText, currentIndex, isDeleting, phrases]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-gray-950 to-background">
      {/* Matrix Background Effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="matrix-bg h-full w-full"></div>
      </div>
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 12 })?.map((_, i) => (
            <div key={i} className="border-r border-cyber-primary animate-pulse" style={{ animationDelay: `${i * 0.2}s` }}></div>
          ))}
        </div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Status Indicator */}
          <div className="flex items-center justify-center space-x-3 mb-8">
            <div className="w-3 h-3 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
            <span className="text-sm font-mono text-cyber-text-secondary uppercase tracking-wider">
              System Status: Operational
            </span>
            <div className="w-3 h-3 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
          </div>

          {/* Main Heading with Typing Effect */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-mono font-bold text-cyber-text-primary leading-tight">
              <span className="bg-gradient-to-r from-cyber-primary to-cyber-secondary bg-clip-text text-transparent">
                {typedText}
              </span>
              <span className="animate-cursor-blink text-cyber-primary">|</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-cyber-text-secondary font-mono max-w-3xl mx-auto leading-relaxed">
              Elite cybersecurity professional specializing in secure mobile development, 
              enterprise system hardening, and full-stack solutions that protect what matters most.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pt-8">
            <Link to="/secure-channel-contact">
              <Button
                variant="default"
                size="lg"
                className="bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background hover:shadow-cyber-glow-lg font-mono px-8 py-4 text-lg cyber-glow-hover"
              >
                <Icon name="Shield" size={20} className="mr-3" />
                Secure My Project
              </Button>
            </Link>
            
            <Link to="/technical-arsenal-skills">
              <Button
                variant="outline"
                size="lg"
                className="border-cyber-secondary text-cyber-secondary hover:bg-cyber-secondary hover:text-background font-mono px-8 py-4 text-lg cyber-glow-hover"
              >
                <Icon name="Code" size={20} className="mr-3" />
                View Arsenal
              </Button>
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 max-w-4xl mx-auto">
            {[
              { label: 'Threats Blocked', value: '124', icon: 'Shield' },
              { label: 'Systems Secured', value: '1', icon: 'Lock' },
              { label: 'Uptime Maintained', value: '99.9%', icon: 'Activity' },
              { label: 'Projects Delivered', value: '3', icon: 'CheckCircle' }
            ]?.map((stat, index) => (
              <div key={index} className="text-center space-y-2 p-4 rounded-lg bg-cyber-surface/30 cyber-border">
                <Icon name={stat?.icon} size={24} className="text-cyber-primary mx-auto" />
                <div className="text-2xl font-mono font-bold text-cyber-text-primary">{stat?.value}</div>
                <div className="text-xs font-mono text-cyber-text-secondary uppercase tracking-wider">{stat?.label}</div>
              </div>
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <Icon name="ChevronDown" size={24} className="text-cyber-primary" />
          </div>
        </div>
      </div>
      {/* Floating Security Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <Icon name="Shield" size={32} className="text-cyber-primary animate-glow-pulse" />
      </div>
      <div className="absolute top-40 right-20 opacity-20">
        <Icon name="Lock" size={28} className="text-cyber-secondary animate-glow-pulse" style={{ animationDelay: '1s' }} />
      </div>
      <div className="absolute bottom-40 left-20 opacity-20">
        <Icon name="Terminal" size={30} className="text-cyber-primary animate-glow-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </section>
  );
};

export default HeroSection;