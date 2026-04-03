import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const PersonalInterests = () => {
  const [activeInterest, setActiveInterest] = useState('threats');

  const interests = [
    {
      id: 'cybersecurity',
      title: 'Cybersecurity & Digital Forensics',
      icon: 'Shield',
      description: 'Investigating and analyzing digital systems to identify vulnerabilities and prevent attacks.',
      details: [
        'Conducting penetration tests and security audits',
        'Analyzing malware and network threats',
        'Performing digital evidence investigations',
        'Responding to security incidents and breaches'
      ],
      stats: { label: 'Incidents Handled', value: '50+' }
    },
    {
      id: 'development',
      title: 'Web & Mobile Development',
      icon: 'Globe',
      description: 'Building secure, performant, and user-friendly applications across web and mobile platforms.',
      details: [
        'Developing web apps with React and Node.js',
        'Building mobile apps with React Native and Flutter',
        'Integrating secure APIs and databases',
        'Implementing secure coding practices'
      ],
      stats: { label: 'Projects Completed', value: '20+' }
    },
    {
      id: 'opensource',
      title: 'Open Source & Community',
      icon: 'Github',
      description: 'Contributing to tools and sharing knowledge with the cybersecurity and developer community.',
      details: [
        'Maintaining open-source security tools',
        'Participating in forums and discussions',
        'Mentoring aspiring developers and security enthusiasts',
        'Sharing tutorials and guides online'
      ],
      stats: { label: 'Contributions', value: '10+' }
    },
    {
      id: 'gaming-anime',
      title: 'Gaming & Anime',
      icon: 'Gamepad',
      description: 'Balancing work with hobbies that enhance creativity and strategic thinking.',
      details: [
        'Playing strategy and competitive games',
        'Exploring story-driven games for problem-solving inspiration',
        'Watching anime to enjoy creative storytelling and animation',
        'Analyzing narrative and artistic techniques for inspiration'
      ],
      stats: { label: 'Hours/Week', value: '10+' }
    }
  ];

  const hobbies = [
    {
      name: 'Digital Forensics',
      icon: 'Search',
      description: 'Investigating digital systems, analyzing malware, and responding to security incidents.'
    },
    {
      name: 'Web & Mobile Development',
      icon: 'Globe',
      description: 'Creating web apps with React/Node.js and mobile apps with React Native & Flutter.'
    },
    {
      name: 'Mentorship',
      icon: 'Users',
      description: 'Guiding junior developers and security enthusiasts to grow in their careers.'
    },
    {
      name: 'Gaming',
      icon: 'Gamepad',
      description: 'Enjoys strategic and competitive games to relax and improve problem-solving skills.'
    },
    {
      name: 'Anime & Comics',
      icon: 'Film',
      description: 'Passionate about anime, manga, manhwa, manhua, and donghua for storytelling inspiration and creative exploration.'
    },
    {
      name: 'Cycling',
      icon: 'Activity', // tu peux remplacer par un autre icône si tu as un vélo spécifique
      description: 'Practicing cycling regularly to stay active and clear the mind.'
    }
  ];

  // const communityInvolvement = [
  //   {
  //     organization: 'Local Cybersecurity Community',
  //     role: 'Mentor & Volunteer',
  //     period: '2021 - Present',
  //     description: 'Helping newcomers learn web security, penetration testing, and digital forensics.'
  //   },
  //   {
  //     organization: 'Open-Source Security Tools',
  //     role: 'Contributor',
  //     period: '2020 - Present',
  //     description: 'Developing and maintaining tools for vulnerability scanning and incident response.'
  //   }
  // ];

  return (
    <div className="bg-card rounded-xl p-8 cyber-border">
      <div className="flex items-center space-x-3 mb-8">
        <Icon name="Heart" size={24} className="text-cyber-primary" />
        <h2 className="text-2xl font-mono font-bold text-cyber-text-primary">Personal Interests {/*& Community*/}</h2>
      </div>

      {/* Interest Tabs */}
      <div className="mb-12">
        <div className="flex flex-wrap gap-2 mb-6 border-b border-cyber-primary/20">
          {interests.map((interest) => (
            <button
              key={interest.id}
              onClick={() => setActiveInterest(interest.id)}
              className={`flex items-center space-x-2 px-4 py-3 font-mono text-sm transition-all duration-300 border-b-2 ${activeInterest === interest.id
                  ? 'text-cyber-primary border-cyber-primary bg-cyber-surface/30'
                  : 'text-cyber-text-secondary border-transparent hover:text-cyber-primary hover:border-cyber-primary/50'
                }`}
            >
              <Icon name={interest.icon} size={16} />
              <span>{interest.title}</span>
            </button>
          ))}
        </div>

        {/* Active Interest Content */}
        {interests.map(
          (interest) =>
            activeInterest === interest.id && (
              <div key={interest.id} className="bg-cyber-surface/50 rounded-lg p-6 border border-cyber-primary/20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <p className="text-cyber-text-secondary font-mono mb-6 leading-relaxed">
                      {interest.description}
                    </p>
                    <div className="space-y-3">
                      <h4 className="text-sm font-mono font-semibold text-cyber-text-primary">Key Activities:</h4>
                      <ul className="space-y-2">
                        {interest.details.map((detail, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <Icon name="ArrowRight" size={14} className="text-cyber-primary mt-0.5 flex-shrink-0" />
                            <span className="text-cyber-text-secondary font-mono text-sm">{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex flex-col items-center justify-center bg-cyber-surface/30 rounded-lg p-6 border border-cyber-primary/10">
                    <div className="text-3xl font-mono font-bold text-cyber-primary mb-2">
                      {interest.stats.value}
                    </div>
                    <div className="text-cyber-text-secondary font-mono text-sm text-center">
                      {interest.stats.label}
                    </div>
                  </div>
                </div>
              </div>
            )
        )}
      </div>

      {/* Hobbies */}
      <div className="mb-12">
        <h3 className="text-xl font-mono font-semibold text-cyber-text-primary mb-6">Hobbies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {hobbies.map((hobby, index) => (
            <div
              key={index}
              className="bg-cyber-surface/30 rounded-lg p-6 border border-cyber-primary/10 hover:border-cyber-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-cyber-primary/20 rounded-lg flex items-center justify-center group-hover:bg-cyber-primary/30 transition-colors duration-300">
                  <Icon name={hobby.icon} size={20} className="text-cyber-primary" />
                </div>
                <h4 className="text-lg font-mono font-semibold text-cyber-text-primary">{hobby.name}</h4>
              </div>
              <p className="text-cyber-text-secondary font-mono text-sm leading-relaxed">{hobby.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Community Involvement
      <div>
        <h3 className="text-xl font-mono font-semibold text-cyber-text-primary mb-6">Community Involvement</h3>
        <div className="space-y-6">
          {communityInvolvement.map((ci, index) => (
            <div key={index} className="bg-cyber-surface/50 rounded-lg p-6 border border-cyber-primary/20">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <div>
                  <h4 className="text-lg font-mono font-semibold text-cyber-text-primary">{ci.organization}</h4>
                  <p className="text-cyber-primary font-mono text-sm">{ci.role}</p>
                </div>
                <div className="text-cyber-text-secondary font-mono text-sm mt-2 sm:mt-0">{ci.period}</div>
              </div>
              <p className="text-cyber-text-secondary font-mono text-sm leading-relaxed">{ci.description}</p>
            </div>
          ))}
        </div>
      </div> */}

      {/* Personal Mission */}
      <div className="mt-12 bg-gradient-to-r from-cyber-surface/50 to-cyber-surface/30 rounded-lg p-6 border border-cyber-primary/20">
        <div className="flex items-center space-x-3 mb-4">
          <Icon name="Compass" size={20} className="text-cyber-secondary" />
          <h4 className="text-lg font-mono font-semibold text-cyber-text-primary">Personal Mission</h4>
        </div>
        <p className="text-cyber-text-secondary font-mono leading-relaxed">
          I aim to combine web/mobile development, cybersecurity, and digital forensics with a passion for gaming and anime,
          balancing professional growth with hobbies that inspire creativity. By contributing to open-source projects, mentoring
          others, and participating in the community, I strive to protect digital systems while sharing knowledge and fostering
          the next generation of tech enthusiasts.
        </p>
      </div>
    </div>
  );
};

export default PersonalInterests;
