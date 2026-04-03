import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    budget: '',
    timeline: '',
    requirements: '',
    priority: 'normal'
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEncrypted, setIsEncrypted] = useState(false);
  const [characterCount, setCharacterCount] = useState(0);

  const projectTypeOptions = [
    { value: 'security-audit', label: 'Security Audit', description: 'Comprehensive security assessment' },
    { value: 'development', label: 'Development Project', description: 'Custom software development' },
    { value: 'consulting', label: 'Consulting', description: 'Strategic cybersecurity guidance' },
    { value: 'recruitment', label: 'Recruitment', description: 'Full-time position opportunity' },
    { value: 'penetration-testing', label: 'Penetration Testing', description: 'Ethical hacking assessment' },
    { value: 'mobile-security', label: 'Mobile Security', description: 'Mobile app security review' }
  ];

  const budgetOptions = [
    { value: 'under-5k', label: 'Under $5,000', description: 'Small project scope' },
    { value: '5k-15k', label: '$5,000 - $15,000', description: 'Medium project scope' },
    { value: '15k-50k', label: '$15,000 - $50,000', description: 'Large project scope' },
    { value: '50k-plus', label: '$50,000+', description: 'Enterprise-level engagement' },
    { value: 'hourly', label: 'Hourly Rate', description: 'Flexible hourly engagement' },
    { value: 'discuss', label: 'Let\'s Discuss', description: 'Budget to be determined' }
  ];

  const timelineOptions = [
    { value: 'urgent', label: 'Urgent (1-2 weeks)', description: 'Critical priority' },
    { value: 'fast', label: 'Fast Track (2-4 weeks)', description: 'High priority' },
    { value: 'standard', label: 'Standard (1-2 months)', description: 'Normal timeline' },
    { value: 'flexible', label: 'Flexible (2+ months)', description: 'No rush' },
    { value: 'ongoing', label: 'Ongoing Partnership', description: 'Long-term engagement' }
  ];

  const priorityOptions = [
    { value: 'low', label: 'Low Priority', description: 'General inquiry' },
    { value: 'normal', label: 'Normal Priority', description: 'Standard response' },
    { value: 'high', label: 'High Priority', description: 'Urgent response needed' },
    { value: 'critical', label: 'Critical', description: 'Emergency consultation' }
  ];

  useEffect(() => {
    setCharacterCount(formData?.requirements?.length);
  }, [formData?.requirements]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsEncrypted(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Name is required for secure communication';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'Email is required for encrypted response';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Please provide a valid email address';
    }

    if (!formData?.projectType) {
      newErrors.projectType = 'Please specify the type of engagement';
    }

    if (!formData?.requirements?.trim()) {
      newErrors.requirements = 'Project requirements are mandatory';
    } else if (formData?.requirements?.length < 50) {
      newErrors.requirements = 'Please provide more detailed requirements (minimum 50 characters)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        budget: '',
        timeline: '',
        requirements: '',
        priority: 'normal'
      });
      
      alert('Secure message transmitted successfully! You will receive an encrypted response within 24 hours.');
    } catch (error) {
      alert('Transmission failed. Please try again or use alternative contact methods.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-cyber-primary to-cyber-secondary rounded-lg flex items-center justify-center">
            <Icon name="Shield" size={16} className="text-background" />
          </div>
          <div>
            <h3 className="text-lg font-mono font-semibold text-cyber-text-primary">Secure Contact Form</h3>
            <p className="text-sm text-cyber-text-secondary font-mono">End-to-end encrypted communication</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${isEncrypted ? 'bg-cyber-secondary' : 'bg-warning'} animate-glow-pulse`}></div>
          <span className="text-xs font-mono text-cyber-text-secondary">
            {isEncrypted ? 'ENCRYPTED' : 'ENCRYPTING...'}
          </span>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            value={formData?.name}
            onChange={(e) => handleInputChange('name', e?.target?.value)}
            error={errors?.name}
            required
            className="cyber-glow-hover"
          />

          <Input
            label="Email Address"
            type="email"
            placeholder="your.email@company.com"
            value={formData?.email}
            onChange={(e) => handleInputChange('email', e?.target?.value)}
            error={errors?.email}
            description="Encrypted response guaranteed"
            required
            className="cyber-glow-hover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Company/Organization"
            type="text"
            placeholder="Your company name (optional)"
            value={formData?.company}
            onChange={(e) => handleInputChange('company', e?.target?.value)}
            className="cyber-glow-hover"
          />

          <Select
            label="Project Type"
            placeholder="Select engagement type"
            options={projectTypeOptions}
            value={formData?.projectType}
            onChange={(value) => handleInputChange('projectType', value)}
            error={errors?.projectType}
            required
            searchable
            className="cyber-glow-hover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Budget Range"
            placeholder="Select budget range"
            options={budgetOptions}
            value={formData?.budget}
            onChange={(value) => handleInputChange('budget', value)}
            description="All discussions confidential"
            className="cyber-glow-hover"
          />

          <Select
            label="Timeline"
            placeholder="Select project timeline"
            options={timelineOptions}
            value={formData?.timeline}
            onChange={(value) => handleInputChange('timeline', value)}
            className="cyber-glow-hover"
          />
        </div>

        <div>
          <label className="block text-sm font-mono font-medium text-cyber-text-primary mb-2">
            Project Requirements *
          </label>
          <div className="relative">
            <textarea
              value={formData?.requirements}
              onChange={(e) => handleInputChange('requirements', e?.target?.value)}
              placeholder="Describe your project requirements, security concerns, technical specifications, and any specific challenges you're facing..."
              rows={6}
              className="w-full px-4 py-3 bg-input border border-border rounded-lg text-cyber-text-primary placeholder-cyber-text-secondary font-mono text-sm focus:outline-none focus:ring-2 focus:ring-cyber-primary focus:border-transparent cyber-glow-hover resize-none"
              maxLength={2000}
            />
            <div className="absolute bottom-3 right-3 flex items-center space-x-2">
              <span className={`text-xs font-mono ${characterCount > 1800 ? 'text-warning' : 'text-cyber-text-secondary'}`}>
                {characterCount}/2000
              </span>
              {characterCount >= 50 && (
                <Icon name="Check" size={14} className="text-cyber-secondary" />
              )}
            </div>
          </div>
          {errors?.requirements && (
            <p className="mt-1 text-sm text-error font-mono">{errors?.requirements}</p>
          )}
          <p className="mt-1 text-xs text-cyber-text-secondary font-mono">
            Minimum 50 characters required for detailed assessment
          </p>
        </div>

        <Select
          label="Priority Level"
          placeholder="Select priority level"
          options={priorityOptions}
          value={formData?.priority}
          onChange={(value) => handleInputChange('priority', value)}
          description="Determines response timeline"
          className="cyber-glow-hover"
        />

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button
            type="submit"
            variant="default"
            loading={isSubmitting}
            disabled={isSubmitting}
            className="flex-1 bg-gradient-to-r from-cyber-primary to-cyber-secondary text-background hover:shadow-cyber-glow-lg font-mono"
            iconName="Send"
            iconPosition="right"
          >
            {isSubmitting ? 'Transmitting...' : 'Send Secure Message'}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setFormData({
                name: '',
                email: '',
                company: '',
                projectType: '',
                budget: '',
                timeline: '',
                requirements: '',
                priority: 'normal'
              });
              setErrors({});
            }}
            className="border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-background font-mono"
            iconName="RotateCcw"
            iconPosition="left"
          >
            Reset Form
          </Button>
        </div>

        <div className="flex items-center justify-center space-x-4 pt-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={14} className="text-cyber-secondary" />
            <span className="text-xs font-mono text-cyber-text-secondary">SSL Encrypted</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Lock" size={14} className="text-cyber-secondary" />
            <span className="text-xs font-mono text-cyber-text-secondary">GDPR Compliant</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Eye" size={14} className="text-cyber-secondary" />
            <span className="text-xs font-mono text-cyber-text-secondary">Privacy Protected</span>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;