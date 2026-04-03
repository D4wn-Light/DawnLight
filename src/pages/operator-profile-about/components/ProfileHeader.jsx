import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ProfileHeader = () => {
  return (
    <div className="relative bg-gradient-to-br from-card to-cyber-surface rounded-xl p-8 cyber-border overflow-hidden">
      {/* Background Matrix Effect */}
      <div className="absolute inset-0 opacity-5">
        <div className="matrix-bg h-full w-full"></div>
      </div>
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Profile Image */}
        <div className="flex justify-center lg:justify-start">
          <div className="relative">
            <div className="w-48 h-48 rounded-xl overflow-hidden cyber-glow">
              <Image
                src="/assets/images/sad.jpg"
                alt="Security Operator Profile"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Status Indicator */}
            <div className="absolute -bottom-2 -right-2 bg-cyber-secondary rounded-full p-3 cyber-glow">
              <Icon name="Shield" size={20} className="text-background" />
            </div>
            
            {/* Scan Lines Effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyber-primary/10 to-transparent animate-scan-line rounded-xl"></div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <h1 className="text-4xl font-mono font-bold text-cyber-text-primary">
                Barry Elhadj Fatimatou Sadou
              </h1>
              <div className="px-3 py-1 bg-cyber-primary/20 border border-cyber-primary rounded-full">
                <span className="text-xs font-mono text-cyber-primary font-semibold">ACTIVE</span>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 text-cyber-text-secondary">
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={16} />
                <span className="font-mono text-sm">Dakar, Senegal</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} />
                <span className="font-mono text-sm">UTC+0 (PST)</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} />
                <span className="font-mono text-sm">Security Clearance: Active</span>
              </div>
            </div>
          </div>

          {/* Mission Statement */}
          <div className="bg-cyber-surface/50 rounded-lg p-6 border border-cyber-primary/20">
            <div className="flex items-center space-x-2 mb-4">
              <Icon name="Target" size={18} className="text-cyber-primary" />
              <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Mission Statement</h3>
            </div>
            <p className="text-cyber-text-secondary font-mono leading-relaxed">
              Elite cybersecurity professional and full-stack developer specializing in security-first development methodologies. 
              Bridging the gap between robust application development and enterprise-grade security implementation. 
              Committed to building digital solutions that don't just work—they're bulletproof.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-cyber-surface/30 rounded-lg border border-cyber-primary/10">
              <div className="text-2xl font-mono font-bold text-cyber-primary">8+</div>
              <div className="text-xs font-mono text-cyber-text-secondary uppercase tracking-wider">Years Experience</div>
            </div>
            <div className="text-center p-4 bg-cyber-surface/30 rounded-lg border border-cyber-primary/10">
              <div className="text-2xl font-mono font-bold text-cyber-secondary">150+</div>
              <div className="text-xs font-mono text-cyber-text-secondary uppercase tracking-wider">Projects Secured</div>
            </div>
            <div className="text-center p-4 bg-cyber-surface/30 rounded-lg border border-cyber-primary/10">
              <div className="text-2xl font-mono font-bold text-cyber-primary">12</div>
              <div className="text-xs font-mono text-cyber-text-secondary uppercase tracking-wider">Certifications</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;