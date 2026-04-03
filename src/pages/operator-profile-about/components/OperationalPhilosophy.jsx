import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const OperationalPhilosophy = () => {
  const [typingIndex, setTypingIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');

  const philosophyPrinciples = [
    {
      title: "Security by Design",
      icon: "Shield",
      description: "Every line of code, every architecture decision, every deployment strategy begins with security considerations. Not as an afterthought, but as the foundation.",
      code: `// Security-first approach example
const validateInput = (data) => {
  // Sanitize and validate all inputs
  const sanitized = DOMPurify.sanitize(data);
  return validator.escape(sanitized);
};`
    },
    {
      title: "Zero Trust Architecture",
      icon: "Lock",
      description: "Never trust, always verify. Every user, device, and network flow is authenticated and authorized before accessing any system resources.",
      code: `// Zero trust implementation
const authenticateRequest = async (req) => {
  const token = await verifyJWT(req.headers.authorization);
  const permissions = await checkPermissions(token.userId);
  return { authenticated: true, permissions };
};`
    },
    {
      title: "Continuous Monitoring",
      icon: "Activity",
      description: "Security is not a destination but a journey. Implementing real-time monitoring, logging, and alerting systems to detect and respond to threats immediately.",
      code: `// Monitoring implementation
const securityLogger = {
  logSecurityEvent: (event, severity) => {
    const timestamp = new Date().toISOString();
    console.log(\`[\${timestamp}] SECURITY: \${event}\`);
    if (severity === 'HIGH') alertSecurityTeam(event);
  }
};`
    },
    {
      title: "Transparent Communication",
      icon: "MessageCircle",
      description: "Complex security concepts explained in business terms. Regular updates, clear documentation, and honest assessments of risks and mitigation strategies.",
      code: `// Documentation example
/**
 * Risk Assessment: HIGH
 * Impact: Data breach potential
 * Mitigation: Implement rate limiting
 * Timeline: 48 hours
 * Business Impact: Prevents 99.9% of brute force attacks
 */`
    }
  ];

  const coreValues = [
    {
      value: "Integrity",
      description: "Honest assessments, transparent processes, and ethical practices in all security implementations."
    },
    {
      value: "Excellence",
      description: "Continuous learning and improvement, staying ahead of emerging threats and technologies."
    },
    {
      value: "Collaboration",
      description: "Working closely with development teams to integrate security seamlessly into the development lifecycle."
    },
    {
      value: "Innovation",
      description: "Leveraging cutting-edge technologies and methodologies to create robust security solutions."
    }
  ];

  const typingText = "Security is not about building walls, it's about building smart doors.";

  useEffect(() => {
    if (typingIndex < typingText?.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + typingText?.[typingIndex]);
        setTypingIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [typingIndex, typingText]);

  return (
    <div className="bg-card rounded-xl p-8 cyber-border">
      <div className="flex items-center space-x-3 mb-8">
        <Icon name="Brain" size={24} className="text-cyber-primary" />
        <h2 className="text-2xl font-mono font-bold text-cyber-text-primary">Operational Philosophy</h2>
      </div>
      {/* Philosophy Quote */}
      <div className="bg-cyber-surface/50 rounded-lg p-6 border border-cyber-primary/20 mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Quote" size={18} className="text-cyber-secondary" />
          <span className="text-sm font-mono text-cyber-text-secondary uppercase tracking-wider">Core Philosophy</span>
        </div>
        <div className="font-mono text-lg text-cyber-text-primary">
          <span className="typing-animation">{currentText}</span>
          <span className="animate-cursor-blink">|</span>
        </div>
      </div>
      {/* Philosophy Principles */}
      <div className="space-y-8 mb-12">
        <h3 className="text-xl font-mono font-semibold text-cyber-text-primary mb-6">Security-First Development Principles</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {philosophyPrinciples?.map((principle, index) => (
            <div key={index} className="bg-cyber-surface/30 rounded-lg p-6 border border-cyber-primary/10 hover:border-cyber-primary/30 transition-all duration-300 group">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-cyber-primary/20 rounded-lg flex items-center justify-center group-hover:bg-cyber-primary/30 transition-colors duration-300">
                  <Icon name={principle?.icon} size={20} className="text-cyber-primary" />
                </div>
                <h4 className="text-lg font-mono font-semibold text-cyber-text-primary">{principle?.title}</h4>
              </div>
              
              <p className="text-cyber-text-secondary font-mono text-sm leading-relaxed mb-4">
                {principle?.description}
              </p>
              
              <div className="bg-background/50 rounded-md p-4 border border-cyber-primary/10">
                <pre className="text-xs font-mono text-cyber-primary overflow-x-auto">
                  <code>{principle?.code}</code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Core Values */}
      <div className="border-t border-cyber-primary/20 pt-8">
        <h3 className="text-xl font-mono font-semibold text-cyber-text-primary mb-6">Core Values & Approach</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {coreValues?.map((item, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-cyber-surface/20 rounded-lg border border-cyber-primary/10">
              <div className="w-2 h-2 bg-cyber-secondary rounded-full mt-2 animate-glow-pulse"></div>
              <div>
                <h5 className="font-mono font-semibold text-cyber-text-primary mb-2">{item?.value}</h5>
                <p className="text-cyber-text-secondary font-mono text-sm leading-relaxed">{item?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Terminal-style Working Principles */}
      <div className="mt-8 bg-background/80 rounded-lg p-6 border border-cyber-primary/20">
        <div className="flex items-center space-x-2 mb-4">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <span className="text-cyber-text-secondary font-mono text-sm">terminal@Dawn Light:~$</span>
        </div>
        
        <div className="font-mono text-sm space-y-2">
          <div className="text-cyber-primary">$ cat working_principles.txt</div>
          <div className="text-cyber-text-secondary pl-4">
            <div>→ Security by Design: Build it right from the start</div>
            <div>→ Transparent Communication: No technical jargon barriers</div>
            <div>→ Measurable Results: Every security improvement quantified</div>
            <div>→ Continuous Learning: Staying ahead of emerging threats</div>
            <div>→ Collaborative Approach: Security is everyone's responsibility</div>
          </div>
          <div className="text-cyber-primary">$ echo "Mission: Making security accessible and effective"</div>
          <div className="text-cyber-secondary pl-4">Mission: Making security accessible and effective</div>
        </div>
      </div>
    </div>
  );
};

export default OperationalPhilosophy;