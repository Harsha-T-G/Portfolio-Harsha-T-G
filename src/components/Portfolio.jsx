import { useState } from 'react';
import { ExternalLink, Github, X, MessageCircle, MapPin } from 'lucide-react';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Web-Chat',
      subtitle: 'Real-Time Chat Application',
      description: 'A full-stack real-time chat application with user authentication and image sharing capabilities.',
      image: null, // Replace with actual image path
      tags: ['Node.js', 'Express', 'MongoDB', 'React', 'Socket.io'],
      icon: MessageCircle,
      github: 'https://github.com/Harsha-T-G',
      live: null, // Add live demo link if available
      highlights: [
        'Implemented user signup/login with secure JWT & bcrypt authentication',
        'Built real-time one-to-one messaging using Socket.IO',
        'Integrated Cloudinary for seamless image uploads and storage',
        'Designed MongoDB schema for users and message storage',
        'Created RESTful API endpoints with Express.js',
        'Developed responsive React frontend for seamless user experience',
      ],
      techDetails: {
        frontend: 'React.js with modern hooks and state management',
        backend: 'Node.js + Express.js REST API',
        database: 'MongoDB with Mongoose ODM',
        realtime: 'Socket.IO for bidirectional communication',
        auth: 'JWT tokens with bcrypt password hashing',
        storage: 'Cloudinary for image upload and management',
      },
    },
    {
      id: 2,
      title: 'WorldWise',
      subtitle: 'Track Your Adventures',
      description: 'An interactive world map application to track visited cities and plan travel adventures.',
      image: null, // Replace with actual image path
      tags: ['React.js', 'Leaflet API', 'Context API', 'Vite'],
      icon: MapPin,
      github: 'https://github.com/Harsha-T-G',
      live: null, // Add live demo link if available
      highlights: [
        'Interactive world map powered by Leaflet API',
        'Mark and save visited cities with custom notes',
        'Share travel routes and adventures with others',
        'Smooth navigation with React Router',
        'Efficient state management using Context API & useReducer',
        'Modern development setup with Vite for fast builds',
      ],
      techDetails: {
        frontend: 'React.js with functional components',
        routing: 'React Router for seamless navigation',
        state: 'Context API + useReducer for global state',
        maps: 'Leaflet.js for interactive map features',
        build: 'Vite for lightning-fast development',
        styling: 'CSS Modules for scoped styling',
      },
    },
  ];

  const ProjectModal = ({ project, onClose }) => (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-background rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-background border-b border-border p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <project.icon className="text-primary" size={20} />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-xl">{project.title}</h3>
              <p className="text-muted-foreground text-sm">{project.subtitle}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6">
          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="skill-badge text-xs">
                {tag}
              </span>
            ))}
          </div>

          {/* Description */}
          <p className="text-muted-foreground leading-relaxed">
            {project.description}
          </p>

          {/* Key Features */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">Key Features & Highlights</h4>
            <ul className="space-y-2">
              {project.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-2 text-muted-foreground">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Details */}
          <div>
            <h4 className="font-semibold text-foreground mb-3">Technical Implementation</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              {Object.entries(project.techDetails).map(([key, value]) => (
                <div key={key} className="bg-secondary/50 rounded-lg p-3">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    {key}
                  </p>
                  <p className="text-sm text-foreground">{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-4 border-t border-border">
            <a 
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Github size={18} />
              View on GitHub
            </a>
            {project.live && (
              <a 
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="portfolio" className="py-20">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Portfolio</span>
          <h2 className="section-title mt-2">Featured Projects</h2>
          <p className="section-subtitle mx-auto">
            A showcase of my recent work and technical capabilities
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <article 
                key={project.id}
                className="project-card cursor-pointer group animate-fade-in"
                style={{ animationDelay: `${index * 150}ms` }}
                onClick={() => setSelectedProject(project)}
              >
                {/* Project Image/Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center relative overflow-hidden">
                  <IconComponent size={64} className="text-primary/30" />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors" />
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-primary text-primary-foreground text-sm px-3 py-1 rounded-full">
                      View Details
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <h3 className="font-bold text-foreground text-xl mb-1 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-3">{project.subtitle}</p>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-xs text-muted-foreground">+{project.tags.length - 4} more</span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 text-sm"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                    {project.live && (
                      <a 
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1 text-sm"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View More CTA */}
        <div className="mt-12 text-center animate-fade-in">
          <a 
            href="https://github.com/Harsha-T-G"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <Github size={18} />
            View All Projects on GitHub
          </a>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

export default Portfolio;
