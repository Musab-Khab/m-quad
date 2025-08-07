import React from 'react';
import { 
  Code, 
  Smartphone, 
  Brain, 
  Palette, 
  Server, 
  Cloud, 
  Share2, 
  TrendingUp, 
  Shield, 
  FolderKanban 
} from 'lucide-react';

const services = [
  { name: 'Web Development', icon: Code, description: 'Modern, responsive websites' },
  { name: 'Mobile App Development', icon: Smartphone, description: 'iOS & Android apps' },
  { name: 'AI/ML', icon: Brain, description: 'Intelligent solutions' },
  { name: 'UI/UX Design', icon: Palette, description: 'Beautiful user experiences' },
  { name: 'DevOps', icon: Server, description: 'Streamlined deployment' },
  { name: 'Cloud Computing', icon: Cloud, description: 'Scalable infrastructure' },
  { name: 'Social Media Management', icon: Share2, description: 'Digital presence' },
  { name: 'Digital Marketing', icon: TrendingUp, description: 'Growth strategies' },
  { name: 'Cybersecurity', icon: Shield, description: 'Data protection' },
  { name: 'Project Management', icon: FolderKanban, description: 'Efficient execution' },
];

const Services = () => {
  return (
    <section id="services" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Cutting-edge solutions tailored for the digital age. We transform ideas into reality with precision and innovation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {services.map((service, index) => (
            <div key={service.name} className="service-card group" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-icon-container">
                <service.icon className="service-icon" />
                <div className="icon-glow"></div>
              </div>
              <h3 className="service-title">{service.name}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-border"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="cta-button">
            Discuss Your Project
            <div className="button-glow"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;