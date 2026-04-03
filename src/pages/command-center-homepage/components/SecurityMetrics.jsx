import React, { useState, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const SecurityMetrics = () => {
  const [realTimeData, setRealTimeData] = useState({
    threatsBlocked: 12847,
    systemsSecured: 89,
    uptimePercentage: 99.97,
    vulnerabilitiesPatched: 156
  });

  const [threatData, setThreatData] = useState([]);
  const [performanceData, setPerformanceData] = useState([]);

  // Generate mock real-time data
  useEffect(() => {
    const generateThreatData = () => {
      const data = [];
      const now = new Date();
      
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        data?.push({
          time: time?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          threats: Math.floor(Math.random() * 50) + 10,
          blocked: Math.floor(Math.random() * 45) + 8
        });
      }
      setThreatData(data);
    };

    const generatePerformanceData = () => {
      const data = [];
      for (let i = 29; i >= 0; i--) {
        const date = new Date();
        date?.setDate(date?.getDate() - i);
        data?.push({
          date: date?.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          uptime: 99.5 + Math.random() * 0.5,
          response: 50 + Math.random() * 30
        });
      }
      setPerformanceData(data);
    };

    generateThreatData();
    generatePerformanceData();

    // Update real-time metrics
    const interval = setInterval(() => {
      setRealTimeData(prev => ({
        ...prev,
        threatsBlocked: prev?.threatsBlocked + Math.floor(Math.random() * 3),
        vulnerabilitiesPatched: prev?.vulnerabilitiesPatched + (Math.random() > 0.8 ? 1 : 0)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const threatDistribution = [
    { name: 'Malware', value: 35, color: '#ff4444' },
    { name: 'Phishing', value: 28, color: '#ffaa00' },
    { name: 'DDoS', value: 20, color: '#00ffff' },
    { name: 'Intrusion', value: 17, color: '#39ff14' }
  ];

  const securityLevels = [
    { level: 'Critical', count: 0, color: 'text-red-400', bgColor: 'bg-red-400/20' },
    { level: 'High', count: 2, color: 'text-orange-400', bgColor: 'bg-orange-400/20' },
    { level: 'Medium', count: 8, color: 'text-yellow-400', bgColor: 'bg-yellow-400/20' },
    { level: 'Low', count: 15, color: 'text-green-400', bgColor: 'bg-green-400/20' }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-2 h-2 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
            <h2 className="text-sm font-mono text-cyber-text-secondary uppercase tracking-wider">
              Security Operations Center
            </h2>
            <div className="w-2 h-2 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
          </div>
          
          <h3 className="text-3xl sm:text-4xl font-mono font-bold text-cyber-text-primary mb-4">
            Real-Time <span className="text-cyber-secondary">Threat Intelligence</span>
          </h3>
          
          <p className="text-lg text-cyber-text-secondary font-mono max-w-2xl mx-auto">
            Live security metrics and threat analysis from protected systems
          </p>
        </div>

        {/* Real-time Metrics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { 
              label: 'Threats Blocked', 
              value: realTimeData?.threatsBlocked?.toLocaleString(), 
              icon: 'Shield', 
              color: 'text-cyber-primary',
              trend: '+12 today'
            },
            { 
              label: 'Systems Secured', 
              value: realTimeData?.systemsSecured, 
              icon: 'Lock', 
              color: 'text-cyber-secondary',
              trend: '100% protected'
            },
            { 
              label: 'Uptime', 
              value: `${realTimeData?.uptimePercentage}%`, 
              icon: 'Activity', 
              color: 'text-green-400',
              trend: '30 days'
            },
            { 
              label: 'Vulnerabilities Patched', 
              value: realTimeData?.vulnerabilitiesPatched, 
              icon: 'CheckCircle', 
              color: 'text-blue-400',
              trend: 'This month'
            }
          ]?.map((metric, index) => (
            <div key={index} className="bg-cyber-surface/20 rounded-xl p-6 cyber-border hover:bg-cyber-surface/30 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <Icon name={metric?.icon} size={24} className={metric?.color} />
                <div className="w-2 h-2 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
              </div>
              
              <div className="space-y-2">
                <div className={`text-2xl font-mono font-bold ${metric?.color}`}>
                  {metric?.value}
                </div>
                <div className="text-sm font-mono text-cyber-text-primary font-medium">
                  {metric?.label}
                </div>
                <div className="text-xs font-mono text-cyber-text-secondary">
                  {metric?.trend}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Threat Detection Chart */}
          <div className="bg-cyber-surface/20 rounded-2xl p-6 cyber-border">
            <div className="flex items-center justify-between mb-6">
              <h4 className="font-mono font-semibold text-cyber-text-primary flex items-center">
                <Icon name="TrendingUp" size={18} className="mr-2 text-cyber-primary" />
                24-Hour Threat Activity
              </h4>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-cyber-primary rounded-full"></div>
                <span className="text-xs font-mono text-cyber-text-secondary">Live</span>
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={threatData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 212, 255, 0.1)" />
                  <XAxis 
                    dataKey="time" 
                    tick={{ fill: '#a0a0a0', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    stroke="rgba(0, 212, 255, 0.3)"
                  />
                  <YAxis 
                    tick={{ fill: '#a0a0a0', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                    stroke="rgba(0, 212, 255, 0.3)"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #00ffff', 
                      borderRadius: '8px',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '12px'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="threats"
                    stackId="1"
                    stroke="#ff4444"
                    fill="rgba(255, 68, 68, 0.2)"
                    strokeWidth={2}
                  />
                  <Area
                    type="monotone"
                    dataKey="blocked"
                    stackId="2"
                    stroke="#00ffff"
                    fill="rgba(0, 212, 255, 0.2)"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Threat Distribution */}
          <div className="bg-cyber-surface/20 rounded-2xl p-6 cyber-border">
            <h4 className="font-mono font-semibold text-cyber-text-primary mb-6 flex items-center">
              <Icon name="PieChart" size={18} className="mr-2 text-cyber-secondary" />
              Threat Distribution
            </h4>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={threatDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {threatDistribution?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry?.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a1a', 
                      border: '1px solid #00ffff', 
                      borderRadius: '8px',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '12px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              {threatDistribution?.map((threat, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: threat?.color }}
                  ></div>
                  <span className="text-xs font-mono text-cyber-text-secondary">
                    {threat?.name} ({threat?.value}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Security Levels */}
        <div className="bg-cyber-surface/20 rounded-2xl p-6 cyber-border">
          <h4 className="font-mono font-semibold text-cyber-text-primary mb-6 flex items-center">
            <Icon name="AlertTriangle" size={18} className="mr-2 text-cyber-primary" />
            Current Security Alerts
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {securityLevels?.map((level, index) => (
              <div key={index} className={`p-4 rounded-lg ${level?.bgColor} border border-current border-opacity-20`}>
                <div className="text-center">
                  <div className={`text-2xl font-mono font-bold ${level?.color} mb-1`}>
                    {level?.count}
                  </div>
                  <div className={`text-sm font-mono ${level?.color} opacity-80`}>
                    {level?.level}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-lg bg-cyber-surface/30 border border-cyber-secondary/30">
            <div className="flex items-center space-x-3">
              <Icon name="CheckCircle" size={20} className="text-cyber-secondary" />
              <div>
                <p className="font-mono font-medium text-cyber-text-primary">All Critical Threats Neutralized</p>
                <p className="text-sm font-mono text-cyber-text-secondary">Last scan completed 2 minutes ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SecurityMetrics;