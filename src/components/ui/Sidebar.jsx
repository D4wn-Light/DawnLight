import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [threatCount, setThreatCount] = useState(1247);
  const [systemsSecured, setSystemsSecured] = useState(89);
  const location = useLocation();

  const navigationItems = [
    { 
      name: 'Command Center', 
      path: '/command-center-homepage', 
      icon: 'Home',
      description: 'Mission Control Hub'
    },
    { 
      name: 'Operator Profile', 
      path: '/operator-profile-about', 
      icon: 'User',
      description: 'Personal Intel File'
    },
    { 
      name: 'Technical Arsenal', 
      path: '/technical-arsenal-skills', 
      icon: 'Code',
      description: 'Skill Matrix Database'
    },
    // { 
    //   name: 'Mission Reports', 
    //   path: '/mission-reports-projects', 
    //   icon: 'FolderOpen',
    //   description: 'Project Case Files'
    // },
    // { 
    //   name: 'Credentials Archive', 
    //   path: '/credentials-archive-resume', 
    //   icon: 'FileText',
    //   description: 'Certification Vault'
    // },
    { 
      name: 'Secure Channel', 
      path: '/secure-channel-contact', 
      icon: 'MessageSquare',
      description: 'Encrypted Communications'
    }
  ];

  const quickActions = [
    { name: 'Security Scan', icon: 'Shield', action: 'scan' },
    { name: 'Deploy Code', icon: 'Info', action: 'deploy' },
    { name: 'Monitor Systems', icon: 'Activity', action: 'monitor' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setThreatCount(prev => prev + Math.floor(Math.random() * 3));
      if (Math.random() > 0.7) {
        setSystemsSecured(prev => prev + 1);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const handleQuickAction = (action) => {
    console.log(`Executing ${action} action`);
  };

  const sidebarWidth = isCollapsed && !isHovered ? 'w-16' : 'w-64';

  return (
    <aside 
      className={`fixed left-0 top-16 bottom-0 ${sidebarWidth} bg-card border-r border-border transition-all duration-300 z-40 cyber-glow`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border">
          <div className={`flex items-center justify-between ${isCollapsed && !isHovered ? 'justify-center' : ''}`}>
            {(!isCollapsed || isHovered) && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
                  <Icon name="Terminal" size={16} className="text-background" />
                </div>
                <div>
                  <h3 className="text-sm font-mono font-semibold text-cyber-text-primary">Dawn Light</h3>
                  <p className="text-xs text-cyber-text-secondary font-mono">v2.1.0</p>
                </div>
              </div>
            )}
            
            {onToggle && (
              <button
                onClick={onToggle}
                className="p-1 rounded-md text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50 transition-colors duration-300"
              >
                <Icon name={isCollapsed ? "ChevronRight" : "ChevronLeft"} size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Security Status */}
        {(!isCollapsed || isHovered) && (
          <div className="p-4 border-b border-border">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyber-text-secondary">SECURITY STATUS</span>
                <div className="w-2 h-2 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-cyber-text-secondary">Threats Blocked</span>
                  <span className="text-xs font-mono text-cyber-secondary font-bold">{threatCount?.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-xs font-mono text-cyber-text-secondary">Systems Secured</span>
                  <span className="text-xs font-mono text-cyber-primary font-bold">{systemsSecured}</span>
                </div>
                
                <div className="w-full bg-cyber-surface rounded-full h-1">
                  <div className="bg-gradient-to-r from-cyber-primary to-cyber-secondary h-1 rounded-full w-4/5 animate-glow-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`group relative flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-300 ${
                isActivePath(item?.path)
                  ? 'text-cyber-primary bg-cyber-surface cyber-border' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
              } ${isCollapsed && !isHovered ? 'justify-center' : ''}`}
            >
              <Icon 
                name={item?.icon} 
                size={18} 
                className={`transition-colors duration-300 ${
                  isActivePath(item?.path) ? 'text-cyber-primary' : 'group-hover:text-cyber-primary'
                }`} 
              />
              
              {(!isCollapsed || isHovered) && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-mono font-medium truncate">{item?.name}</p>
                  <p className="text-xs text-cyber-text-secondary font-mono truncate">{item?.description}</p>
                </div>
              )}

              {isActivePath(item?.path) && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyber-primary to-cyber-secondary rounded-r"></div>
              )}

              {/* Tooltip for collapsed state */}
              {isCollapsed && !isHovered && (
                <div className="absolute left-full ml-2 px-3 py-2 bg-card border border-border rounded-lg shadow-cyber-glow opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 whitespace-nowrap">
                  <p className="text-sm font-mono font-medium text-cyber-text-primary">{item?.name}</p>
                  <p className="text-xs text-cyber-text-secondary font-mono">{item?.description}</p>
                </div>
              )}
            </Link>
          ))}
        </nav>

        {/* Quick Actions */}
        {(!isCollapsed || isHovered) && (
          <div className="p-4 border-t border-border">
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-semibold text-cyber-text-secondary uppercase tracking-wider">
                Quick Actions
              </h4>
              
              <div className="grid grid-cols-1 gap-2">
                {quickActions?.map((action) => (
                  <Button
                    key={action?.action}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleQuickAction(action?.action)}
                    className="justify-start text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50 font-mono"
                  >
                    <Icon name={action?.icon} size={14} className="mr-2" />
                    {action?.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-4 border-t border-border">
          {(!isCollapsed || isHovered) ? (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-full flex items-center justify-center">
                <Icon name="User" size={14} className="text-background" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-mono font-medium text-cyber-text-primary truncate">Security Operator</p>
                <p className="text-xs text-cyber-text-secondary font-mono truncate">Online • Active</p>
              </div>
              <div className="w-2 h-2 bg-cyber-secondary rounded-full animate-glow-pulse"></div>
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-full flex items-center justify-center">
                <Icon name="User" size={14} className="text-background" />
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Animated scan line effect */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-30 animate-scan-line"></div>
    </aside>
  );
};

export default Sidebar;