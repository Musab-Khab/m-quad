import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Modern React-based shopping platform with AI recommendations',
    image: 'https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['React', 'Node.js', 'AI/ML', 'PostgreSQL'],
    category: 'Web Development'
  },
  {
    title: 'Mobile Banking App',
    description: 'Secure fintech mobile application with biometric authentication',
    image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['React Native', 'TypeScript', 'Blockchain', 'AWS'],
    category: 'Mobile Development'
  },
  {
    title: 'AI Analytics Dashboard',
    description: 'Real-time data visualization with machine learning insights',
    image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Python', 'TensorFlow', 'D3.js', 'Docker'],
    category: 'AI/ML'
  },
  {
    title: 'Brand Identity System',
    description: 'Complete visual identity and design system for tech startup',
    image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Figma', 'Adobe CC', 'Prototyping', 'Design Systems'],
    category: 'UI/UX Design'
  },
  {
    title: 'Cloud Infrastructure',
    description: 'Scalable microservices architecture with auto-scaling',
    image: 'https://images.pexels.com/photos/2881232/pexels-photo-2881232.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Kubernetes', 'Docker', 'AWS', 'Terraform'],
    category: 'DevOps'
  },
  {
    title: 'Social Media Campaign',
    description: 'Multi-platform digital marketing campaign with 300% ROI',
    image: 'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Analytics', 'Content Strategy', 'SEO', 'Social Media'],
    category: 'Digital Marketing'
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Showcasing our latest projects and innovative solutions that have transformed businesses across industries.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={project.title} className="portfolio-card group" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-t-xl">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-cyan-500/50 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-cyan-500/50 transition-colors">
                    <Github className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="text-sm text-cyan-400 mb-2">{project.category}</div>
                <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/30">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="cta-button">
            View All Projects
            <div className="button-glow"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;