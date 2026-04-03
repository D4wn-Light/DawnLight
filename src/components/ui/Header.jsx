import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: 'Command Center', path: '/command-center-homepage', icon: 'Home' },
    { name: 'Operator Profile', path: '/operator-profile-about', icon: 'User' },
    { name: 'Technical Arsenal', path: '/technical-arsenal-skills', icon: 'Code' },
    // { name: 'Mission Reports', path: '/mission-reports-projects', icon: 'FolderOpen' },
    { name: 'Secure Channel', path: '/secure-channel-contact', icon: 'MessageSquare' }
  ];

  const secondaryItems = [
    { name: 'Credentials Archive', path: '/credentials-archive-resume', icon: 'FileText' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background/95 backdrop-blur-md cyber-border border-b' : 'bg-background/80 backdrop-blur-sm'
    }`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            to="/command-center-homepage" 
            className="flex items-center space-x-3 group"
            onClick={closeMenu}
          >
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center cyber-glow group-hover:cyber-glow-lg transition-all duration-300">
                <Icon name="Shield" size={24} className="text-background" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg opacity-20 animate-glow-pulse"></div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-mono font-bold text-cyber-text-primary group-hover:text-cyber-primary transition-colors duration-300">
                Dawn Light
              </h1>
              <p className="text-xs text-cyber-text-secondary font-mono">Security-First Development</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 flex items-center space-x-2 group ${
                  isActivePath(item?.path)
                    ? 'text-cyber-primary bg-cyber-surface cyber-border' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
                }`}
              >
                <Icon 
                  name={item?.icon} 
                  size={16} 
                  className={`transition-colors duration-300 ${
                    isActivePath(item?.path) ? 'text-cyber-primary' : 'group-hover:text-cyber-primary'
                  }`} 
                />
                <span className="font-mono">{item?.name}</span>
                {isActivePath(item?.path) && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyber-primary to-cyber-secondary"></div>
                )}
              </Link>
            ))}

            {/* More Menu */}
            <div className="relative group">
              {/* <button className="px-4 py-2 rounded-lg font-medium text-sm text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50 transition-all duration-300 flex items-center space-x-2">
                <Icon name="MoreHorizontal" size={16} />
                <span className="font-mono">More</span>
              </button> */}
              
              <div className="absolute top-full right-0 mt-2 w-56 bg-card border border-border rounded-lg shadow-cyber-glow opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="py-2">
                  {secondaryItems?.map((item) => (
                    <Link
                      key={item?.path}
                      to={item?.path}
                      className={`flex items-center space-x-3 px-4 py-2 text-sm transition-colors duration-300 ${
                        isActivePath(item?.path)
                          ? 'text-cyber-primary bg-cyber-surface' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
                      }`}
                    >
                      <Icon name={item?.icon} size={16} />
                      <span className="font-mono">{item?.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              className="border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background cyber-glow-hover font-mono"
            >
              <Icon name="Download" size={16} className="mr-2" />
              Resume
            </Button>
            <Button
              variant="default"
              size="sm"
              className="bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background hover:shadow-cyber-glow-lg font-mono"
            >
              <Icon name="MessageSquare" size={16} className="mr-2" />
              Secure Contact
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 rounded-lg text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50 transition-all duration-300"
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={24} />
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="py-4 space-y-2 border-t border-border">
            {[...navigationItems, ...secondaryItems]?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={closeMenu}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActivePath(item?.path)
                    ? 'text-cyber-primary bg-cyber-surface cyber-border' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
                }`}
              >
                <Icon name={item?.icon} size={20} />
                <span className="font-mono font-medium">{item?.name}</span>
              </Link>
            ))}
            
            <div className="pt-4 space-y-2">
              <Button
                variant="outline"
                fullWidth
                className="border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background cyber-glow-hover font-mono"
              >
                <Icon name="Download" size={16} className="mr-2" />
                Download Resume
              </Button>
              <Button
                variant="default"
                fullWidth
                className="bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background hover:shadow-cyber-glow-lg font-mono"
              >
                <Icon name="MessageSquare" size={16} className="mr-2" />
                Secure Contact
              </Button>
            </div>
          </nav>
        </div>
      </div>
      {/* Animated border effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-50"></div>
    </header>
  );
};

export default Header;