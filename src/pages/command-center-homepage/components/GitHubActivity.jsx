import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const GitHubActivity = () => {
  const [contributions, setContributions] = useState([]);
  const [stats, setStats] = useState({
    totalCommits: 1247,
    currentStreak: 23,
    longestStreak: 89,
    repositories: 47
  });

  // Generate mock contribution data for the last 365 days
  useEffect(() => {
    const generateContributions = () => {
      const data = [];
      const today = new Date();
      
      for (let i = 364; i >= 0; i--) {
        const date = new Date(today);
        date?.setDate(date?.getDate() - i);
        
        // Generate realistic contribution patterns
        const dayOfWeek = date?.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const baseActivity = isWeekend ? 0.3 : 0.8;
        
        const activity = Math.random() * baseActivity;
        let level = 0;
        
        if (activity > 0.7) level = 4;
        else if (activity > 0.5) level = 3;
        else if (activity > 0.3) level = 2;
        else if (activity > 0.1) level = 1;
        
        data?.push({
          date: date?.toISOString()?.split('T')?.[0],
          level,
          count: Math.floor(activity * 15)
        });
      }
      
      setContributions(data);
    };

    generateContributions();
  }, []);

  const getContributionColor = (level) => {
    const colors = {
      0: 'bg-gray-800',
      1: 'bg-cyber-primary/20',
      2: 'bg-cyber-primary/40',
      3: 'bg-cyber-primary/60',
      4: 'bg-cyber-primary'
    };
    return colors?.[level] || colors?.[0];
  };

  const recentActivity = [
    {
      type: 'commit',
      repo: 'SecureAuth-Mobile',
      message: 'Implement biometric authentication with fallback',
      time: '2 hours ago',
      icon: 'GitCommit'
    },
    {
      type: 'pr',
      repo: 'Enterprise-Security-Suite',
      message: 'Add multi-factor authentication module',
      time: '5 hours ago',
      icon: 'GitPullRequest'
    },
    {
      type: 'issue',
      repo: 'Vulnerability-Scanner',
      message: 'Optimize scanning performance for large networks',
      time: '1 day ago',
      icon: 'AlertCircle'
    },
    {
      type: 'release',
      repo: 'Dawn Light-Tools',
      message: 'Release v2.1.0 with enhanced security features',
      time: '2 days ago',
      icon: 'Tag'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-950 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Icon name="Github" size={20} className="text-cyber-primary" />
            <h2 className="text-sm font-mono text-cyber-text-secondary uppercase tracking-wider">
              Development Activity
            </h2>
            <Icon name="Github" size={20} className="text-cyber-primary" />
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
            Code <span className="text-cyber-secondary">Contributions</span>
          </h3>
          
          <p className="text-lg text-cyber-text-secondary font-mono max-w-2xl mx-auto">
            Real-time development activity and contribution patterns
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contribution Graph */}
          <div className="lg:col-span-2">
            <div className="bg-cyber-surface/20 rounded-2xl p-6 cyber-border">
              <div className="flex items-center justify-between mb-6">
                <h4 className="font-mono font-semibold text-cyber-text-primary">365 Days of Code</h4>
                <div className="flex items-center space-x-2 text-xs font-mono text-cyber-text-secondary">
                  <span>Less</span>
                  <div className="flex space-x-1">
                    {[0, 1, 2, 3, 4]?.map(level => (
                      <div key={level} className={`w-3 h-3 rounded-sm ${getContributionColor(level)}`}></div>
                    ))}
                  </div>
                  <span>More</span>
                </div>
              </div>

              {/* Contribution Grid */}
              <div className="grid grid-cols-53 gap-1 mb-6">
                {contributions?.map((day, index) => (
                  <div
                    key={index}
                    className={`w-3 h-3 rounded-sm ${getContributionColor(day?.level)} hover:scale-110 transition-transform duration-200`}
                    title={`${day?.date}: ${day?.count} contributions`}
                  ></div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-mono font-bold text-cyber-primary">{stats?.totalCommits}</div>
                  <div className="text-xs font-mono text-cyber-text-secondary">Total Commits</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-mono font-bold text-cyber-secondary">{stats?.currentStreak}</div>
                  <div className="text-xs font-mono text-cyber-text-secondary">Current Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-mono font-bold text-cyber-primary">{stats?.longestStreak}</div>
                  <div className="text-xs font-mono text-cyber-text-secondary">Longest Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-mono font-bold text-cyber-secondary">{stats?.repositories}</div>
                  <div className="text-xs font-mono text-cyber-text-secondary">Repositories</div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="space-y-6">
            <div className="bg-cyber-surface/20 rounded-2xl p-6 cyber-border">
              <h4 className="font-mono font-semibold text-cyber-text-primary mb-6 flex items-center">
                <Icon name="Activity" size={18} className="mr-2 text-cyber-primary" />
                Recent Activity
              </h4>

              <div className="space-y-4">
                {recentActivity?.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-cyber-surface/30 transition-colors duration-300">
                    <Icon name={activity?.icon} size={16} className="text-cyber-primary mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-mono text-cyber-text-primary font-medium">{activity?.repo}</p>
                      <p className="text-xs font-mono text-cyber-text-secondary truncate">{activity?.message}</p>
                      <p className="text-xs font-mono text-cyber-text-secondary/70 mt-1">{activity?.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 text-sm font-mono text-cyber-primary hover:text-cyber-secondary transition-colors duration-300"
                >
                  <Icon name="ExternalLink" size={14} />
                  <span>View on GitHub</span>
                </a>
              </div>
            </div>

            {/* Security Badge */}
            <div className="bg-gradient-to-br from-cyber-surface/30 to-cyber-surface/10 rounded-2xl p-6 cyber-border">
              <div className="text-center">
                <Icon name="Shield" size={32} className="text-cyber-secondary mx-auto mb-3" />
                <h4 className="font-mono font-semibold text-cyber-text-primary mb-2">Security First</h4>
                <p className="text-xs font-mono text-cyber-text-secondary">
                  All repositories follow secure coding practices with automated security scanning
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GitHubActivity;