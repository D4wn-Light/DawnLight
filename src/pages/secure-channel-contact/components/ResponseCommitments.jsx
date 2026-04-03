import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ResponseCommitments = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [nextBusinessDay, setNextBusinessDay] = useState(new Date());

  const commitments = [
    {
      type: 'initial',
      title: 'Initial Response',
      timeframe: '24 hours',
      description: 'Acknowledgment and preliminary assessment',
      icon: 'Clock',
      priority: 'all'
    },
    {
      type: 'detailed',
      title: 'Detailed Proposal',
      timeframe: '48 hours',
      description: 'Comprehensive project analysis and quote',
      icon: 'FileText',
      priority: 'project'
    },
    {
      type: 'emergency',
      title: 'Emergency Response',
      timeframe: '2 hours',
      description: 'Critical security incidents',
      icon: 'AlertTriangle',
      priority: 'critical'
    },
    {
      type: 'consultation',
      title: 'Consultation Booking',
      timeframe: '12 hours',
      description: 'Calendar scheduling and confirmation',
      icon: 'Calendar',
      priority: 'meeting'
    }
  ];

  const businessHours = {
    start: 9, // 9 AM
    end: 18,  // 6 PM
    timezone: 'EST'
  };

  const availability = {
    status: 'available',
    capacity: '75%',
    nextSlot: 'Tomorrow 2:00 PM EST',
    preferredEngagements: ['Security Audits', 'Mobile Development', 'Consulting']
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Calculate next business day
    const tomorrow = new Date();
    tomorrow?.setDate(tomorrow?.getDate() + 1);
    if (tomorrow?.getDay() === 0) { // Sunday
      tomorrow?.setDate(tomorrow?.getDate() + 1);
    } else if (tomorrow?.getDay() === 6) { // Saturday
      tomorrow?.setDate(tomorrow?.getDate() + 2);
    }
    setNextBusinessDay(tomorrow);

    return () => clearInterval(timer);
  }, []);

  const isBusinessHours = () => {
    const hour = currentTime?.getHours();
    const day = currentTime?.getDay();
    return day >= 1 && day <= 5 && hour >= businessHours?.start && hour < businessHours?.end;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'available':
        return 'text-cyber-secondary';
      case 'busy':
        return 'text-warning';
      case 'unavailable':
        return 'text-error';
      default:
        return 'text-cyber-text-secondary';
    }
  };

  const formatTime = (date) => {
    return date?.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short'
    });
  };

  return (
    <div className="space-y-6">
      {/* Current Status */}
      <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
              <Icon name="Activity" size={20} className="text-background" />
            </div>
            <div>
              <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Current Availability</h3>
              <p className="text-sm text-cyber-text-secondary font-mono">Real-time status monitoring</p>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-sm font-mono text-cyber-text-primary">{formatTime(currentTime)}</div>
            <div className={`text-xs font-mono ${isBusinessHours() ? 'text-cyber-secondary' : 'text-cyber-text-secondary'}`}>
              {isBusinessHours() ? 'BUSINESS HOURS' : 'AFTER HOURS'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-cyber-surface rounded-lg">
            <div className={`w-4 h-4 rounded-full mx-auto mb-2 ${getStatusColor(availability?.status)} animate-glow-pulse`}></div>
            <div className="text-sm font-mono font-semibold text-cyber-text-primary capitalize">
              {availability?.status}
            </div>
            <div className="text-xs text-cyber-text-secondary font-mono">Status</div>
          </div>
          
          <div className="text-center p-4 bg-cyber-surface rounded-lg">
            <div className="text-lg font-mono font-bold text-cyber-primary mb-1">
              {availability?.capacity}
            </div>
            <div className="text-xs text-cyber-text-secondary font-mono">Current Capacity</div>
          </div>
          
          <div className="text-center p-4 bg-cyber-surface rounded-lg">
            <div className="text-sm font-mono font-semibold text-cyber-text-primary mb-1">
              {availability?.nextSlot}
            </div>
            <div className="text-xs text-cyber-text-secondary font-mono">Next Available</div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-2">Preferred Engagements</h4>
          <div className="flex flex-wrap gap-2">
            {availability?.preferredEngagements?.map((engagement, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-cyber-primary/10 border border-cyber-primary/30 rounded-full text-xs font-mono text-cyber-primary"
              >
                {engagement}
              </span>
            ))}
          </div>
        </div>
      </div>
      {/* Response Commitments */}
      <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
            <Icon name="Timer" size={16} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Response Commitments</h3>
            <p className="text-sm text-cyber-text-secondary font-mono">Guaranteed response timeframes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {commitments?.map((commitment, index) => (
            <div
              key={commitment?.type}
              className="p-4 bg-cyber-surface border border-border rounded-lg hover:border-cyber-primary transition-all duration-300"
            >
              <div className="flex items-start space-x-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  commitment?.priority === 'critical' ?'bg-error/20 text-error' :'bg-cyber-primary/20 text-cyber-primary'
                }`}>
                  <Icon name={commitment?.icon} size={16} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-mono font-semibold text-cyber-text-primary">
                      {commitment?.title}
                    </h4>
                    <span className={`text-xs font-mono px-2 py-1 rounded ${
                      commitment?.priority === 'critical' ?'bg-error/20 text-error' :'bg-cyber-primary/20 text-cyber-primary'
                    }`}>
                      {commitment?.timeframe}
                    </span>
                  </div>
                  <p className="text-xs text-cyber-text-secondary font-mono">
                    {commitment?.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-cyber-primary/5 border border-cyber-primary/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-cyber-primary mt-0.5" />
            <div>
              <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-1">
                Service Level Agreement
              </h4>
              <p className="text-xs text-cyber-text-secondary font-mono leading-relaxed">
                All response times are calculated during business hours (9 AM - 6 PM EST, Monday-Friday). 
                Emergency security incidents receive 24/7 attention with 2-hour response guarantee. 
                Weekend inquiries are processed on the next business day.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Calendar Integration */}
      <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
              <Icon name="Calendar" size={16} className="text-background" />
            </div>
            <div>
              <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Schedule Consultation</h3>
              <p className="text-sm text-cyber-text-secondary font-mono">Direct calendar booking available</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-cyber-surface rounded-lg">
            <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-2">
              Security Consultation
            </h4>
            <p className="text-xs text-cyber-text-secondary font-mono mb-3">
              30-minute security assessment and project discussion
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono text-cyber-primary">Free</span>
              <button
                onClick={() => window.open('https://calendly.com/Dawn Light-security', '_blank')}
                className="text-xs font-mono text-cyber-primary hover:text-cyber-secondary transition-colors duration-300"
              >
                Book Now →
              </button>
            </div>
          </div>

          <div className="p-4 bg-cyber-surface rounded-lg">
            <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-2">
              Technical Deep Dive
            </h4>
            <p className="text-xs text-cyber-text-secondary font-mono mb-3">
              60-minute technical architecture and implementation planning
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm font-mono text-cyber-primary">$150</span>
              <button
                onClick={() => window.open('https://calendly.com/Dawn Light-technical', '_blank')}
                className="text-xs font-mono text-cyber-primary hover:text-cyber-secondary transition-colors duration-300"
              >
                Book Now →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponseCommitments;