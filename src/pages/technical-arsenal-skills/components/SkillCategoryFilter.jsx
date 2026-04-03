import React from 'react';
import Icon from '../../../components/AppIcon';

const SkillCategoryFilter = ({ categories, activeCategory, onCategoryChange, skillCounts }) => {
  const getCategoryIcon = (category) => {
    const iconMap = {
      'All': 'Grid3X3',
      'Security': 'Shield',
      'Development': 'Code',
      'Cloud': 'Cloud',
      'Tools': 'Wrench',
      'Mobile': 'Smartphone',
      'Database': 'Database'
    };
    return iconMap?.[category] || 'Circle';
  };

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories?.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 ${
            activeCategory === category
              ? 'bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background cyber-glow' :'bg-cyber-surface text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/80 border border-border hover:border-cyber-primary/50'
          }`}
        >
          <Icon 
            name={getCategoryIcon(category)} 
            size={16} 
            className={`transition-colors duration-300 ${
              activeCategory === category ? 'text-background' : ''
            }`} 
          />
          <span>{category}</span>
          {skillCounts?.[category] && (
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
              activeCategory === category
                ? 'bg-background/20 text-background' :'bg-cyber-primary/20 text-cyber-primary'
            }`}>
              {skillCounts?.[category]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

export default SkillCategoryFilter;