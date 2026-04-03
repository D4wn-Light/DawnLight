import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectFilter = ({ 
  activeFilter, 
  onFilterChange, 
  activeCategory, 
  onCategoryChange, 
  activeTech, 
  onTechChange,
  searchQuery,
  onSearchChange 
}) => {
  const filterOptions = [
    { id: 'all', label: 'All Projects', icon: 'Grid3X3' },
    { id: 'development', label: 'Development', icon: 'Code' },
    { id: 'security', label: 'Security Audit', icon: 'Shield' },
    { id: 'consulting', label: 'Consulting', icon: 'Users' }
  ];

  const categoryOptions = [
    { id: 'all', label: 'All Industries', icon: 'Building' },
    { id: 'fintech', label: 'FinTech', icon: 'CreditCard' },
    { id: 'healthcare', label: 'Healthcare', icon: 'Heart' },
    { id: 'ecommerce', label: 'E-commerce', icon: 'ShoppingCart' },
    { id: 'iot', label: 'IoT', icon: 'Wifi' }
  ];

  const techOptions = [
    'React', 'Node.js', 'Python', 'Java', 'AWS', 'Docker', 
    'Kubernetes', 'MongoDB', 'PostgreSQL', 'Redis'
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-8">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Icon 
            name="Search" 
            size={18} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyber-text-secondary" 
          />
          <input
            type="text"
            placeholder="Search projects by name, technology, or description..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full pl-10 pr-4 py-3 bg-cyber-surface border border-border rounded-lg text-cyber-text-primary placeholder-cyber-text-secondary font-mono focus:outline-none focus:border-cyber-primary focus:cyber-glow transition-all duration-300"
          />
        </div>
      </div>
      {/* Project Type Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-mono font-semibold text-cyber-text-secondary uppercase tracking-wider mb-3">
          Project Type
        </h3>
        <div className="flex flex-wrap gap-2">
          {filterOptions?.map((option) => (
            <Button
              key={option?.id}
              variant={activeFilter === option?.id ? "default" : "ghost"}
              size="sm"
              onClick={() => onFilterChange(option?.id)}
              className={`font-mono ${
                activeFilter === option?.id
                  ? 'bg-cyber-primary text-background' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
              }`}
              iconName={option?.icon}
              iconPosition="left"
            >
              {option?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Industry Category Filter */}
      <div className="mb-6">
        <h3 className="text-sm font-mono font-semibold text-cyber-text-secondary uppercase tracking-wider mb-3">
          Industry Focus
        </h3>
        <div className="flex flex-wrap gap-2">
          {categoryOptions?.map((category) => (
            <Button
              key={category?.id}
              variant={activeCategory === category?.id ? "outline" : "ghost"}
              size="sm"
              onClick={() => onCategoryChange(category?.id)}
              className={`font-mono ${
                activeCategory === category?.id
                  ? 'border-cyber-secondary text-cyber-secondary' :'text-cyber-text-secondary hover:text-cyber-secondary hover:bg-cyber-surface/50'
              }`}
              iconName={category?.icon}
              iconPosition="left"
            >
              {category?.label}
            </Button>
          ))}
        </div>
      </div>
      {/* Technology Filter */}
      <div>
        <h3 className="text-sm font-mono font-semibold text-cyber-text-secondary uppercase tracking-wider mb-3">
          Technology Stack
        </h3>
        <div className="flex flex-wrap gap-2">
          {techOptions?.map((tech) => (
            <button
              key={tech}
              onClick={() => onTechChange(tech)}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-all duration-300 ${
                activeTech === tech
                  ? 'bg-cyber-secondary/20 text-cyber-secondary border border-cyber-secondary' :'bg-cyber-surface text-cyber-text-secondary border border-border hover:border-cyber-secondary hover:text-cyber-secondary'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>
      {/* Active Filters Summary */}
      {(activeFilter !== 'all' || activeCategory !== 'all' || activeTech || searchQuery) && (
        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Icon name="Filter" size={16} className="text-cyber-text-secondary" />
              <span className="text-sm font-mono text-cyber-text-secondary">Active Filters:</span>
              <div className="flex space-x-2">
                {activeFilter !== 'all' && (
                  <span className="px-2 py-1 bg-cyber-primary/20 text-cyber-primary text-xs font-mono rounded">
                    {filterOptions?.find(f => f?.id === activeFilter)?.label}
                  </span>
                )}
                {activeCategory !== 'all' && (
                  <span className="px-2 py-1 bg-cyber-secondary/20 text-cyber-secondary text-xs font-mono rounded">
                    {categoryOptions?.find(c => c?.id === activeCategory)?.label}
                  </span>
                )}
                {activeTech && (
                  <span className="px-2 py-1 bg-cyber-surface text-cyber-text-primary text-xs font-mono rounded">
                    {activeTech}
                  </span>
                )}
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                onFilterChange('all');
                onCategoryChange('all');
                onTechChange('');
                onSearchChange('');
              }}
              className="text-cyber-text-secondary hover:text-cyber-primary font-mono"
              iconName="X"
              iconPosition="left"
            >
              Clear All
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectFilter;