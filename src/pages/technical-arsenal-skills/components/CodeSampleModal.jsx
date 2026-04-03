import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CodeSampleModal = ({ isOpen, onClose, skill }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard?.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  if (!isOpen || !skill) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-card border border-border rounded-lg cyber-glow overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
              <Icon name={skill?.icon} size={20} className="text-background" />
            </div>
            <div>
              <h2 className="text-xl font-mono font-bold text-cyber-text-primary">{skill?.name}</h2>
              <p className="text-sm text-cyber-text-secondary font-mono">Code Examples & Implementation</p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-cyber-text-secondary hover:text-cyber-primary"
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex flex-col h-[calc(90vh-120px)]">
          {/* Tabs */}
          {skill?.codeSamples && skill?.codeSamples?.length > 1 && (
            <div className="flex space-x-1 p-4 border-b border-border">
              {skill?.codeSamples?.map((sample, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`px-4 py-2 rounded-lg font-mono text-sm transition-all duration-300 ${
                    activeTab === index
                      ? 'bg-cyber-primary text-background' :'text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-surface/50'
                  }`}
                >
                  {sample?.title}
                </button>
              ))}
            </div>
          )}

          {/* Code Content */}
          <div className="flex-1 overflow-auto p-6">
            {skill?.codeSamples && skill?.codeSamples?.[activeTab] && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">
                    {skill?.codeSamples?.[activeTab]?.title}
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyCode(skill?.codeSamples?.[activeTab]?.code)}
                    className="border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background"
                  >
                    <Icon name={copied ? "Check" : "Copy"} size={16} className="mr-2" />
                    {copied ? 'Copied!' : 'Copy'}
                  </Button>
                </div>

                <p className="text-sm text-cyber-text-secondary font-mono mb-4">
                  {skill?.codeSamples?.[activeTab]?.description}
                </p>

                <div className="relative">
                  <pre className="bg-cyber-surface border border-border rounded-lg p-4 overflow-x-auto">
                    <code className="text-sm font-mono text-cyber-text-primary whitespace-pre">
                      {skill?.codeSamples?.[activeTab]?.code}
                    </code>
                  </pre>
                  
                  {/* Language indicator */}
                  <div className="absolute top-2 right-2 px-2 py-1 bg-cyber-primary text-background text-xs font-mono rounded">
                    {skill?.codeSamples?.[activeTab]?.language}
                  </div>
                </div>

                {/* Key Features */}
                {skill?.codeSamples?.[activeTab]?.features && (
                  <div className="mt-6">
                    <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-3">Key Features:</h4>
                    <ul className="space-y-2">
                      {skill?.codeSamples?.[activeTab]?.features?.map((feature, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <Icon name="ChevronRight" size={14} className="text-cyber-primary mt-0.5" />
                          <span className="text-sm text-cyber-text-secondary font-mono">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Related Projects */}
                {skill?.codeSamples?.[activeTab]?.relatedProjects && (
                  <div className="mt-6">
                    <h4 className="text-sm font-mono font-semibold text-cyber-text-primary mb-3">Used In Projects:</h4>
                    <div className="flex flex-wrap gap-2">
                      {skill?.codeSamples?.[activeTab]?.relatedProjects?.map((project, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-cyber-surface text-cyber-primary text-xs font-mono rounded-full border border-cyber-primary/30"
                        >
                          {project}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Animated border effect */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent opacity-50 animate-scan-line" />
      </div>
    </div>
  );
};

export default CodeSampleModal;