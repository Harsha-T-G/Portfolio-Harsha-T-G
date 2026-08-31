import { useState } from 'react';
import { ExternalLink, Github, X, MessageCircle, MapPin, Sparkles, Hotel, Car, Pizza, Briefcase } from 'lucide-react';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 6,
      title: 'Job Portal REST API',
      subtitle: 'Java Spring Boot Backend',
      description: 'A RESTful backend for a job portal supporting job postings, applications, and user profiles with JWT-based authentication and role-based authorization.',
      gradient: 'from-teal-500 to-emerald-600',
      icon: Briefcase,
      tags: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'JWT'],
      github: 'https://github.com/Harsha-T-G/Job-Portal-Java-Backend',
      highlights: [
        'Layered architecture (Controller–Service–Repository) using Spring MVC',
        'Spring Data JPA with MySQL for persistence',
        'JWT-based authentication and role-based authorization with Spring Security',
        'REST best practices with proper HTTP status codes and validation',
        'Robust exception handling across all endpoints',
        'Support for job postings, applications, and user profiles',
      ],
    },
    {
      id: 1,
      title: 'The Wild Oasis',
      subtitle: 'Hotel Management System',
      description: 'A custom-built application for a small boutique hotel with 8 luxurious wooden cabins to manage bookings, cabins, and guests.',
      gradient: 'from-amber-500 to-orange-500',
      icon: Hotel,
      tags: ['React', 'Styled Components', 'Supabase'],
      github: 'https://github.com/Harsha-T-G/the-wild-oasis-the-hotel-rental-web-application-using-react',
      liveUrl: 'https://the-wild-oasis-rental-hotels.netlify.app/',
      highlights: [
        'Manage cabins with images, capacity, price, and discounts',
        'Create, update, and delete cabin records',
        'Track bookings with arrival/departure dates and status',
        'Dashboard with sales graphs and stay duration analytics',
        'Guest management with name, email, and nationality',
        'Light and dark mode support',
      ],
    },
    {
      id: 2,
      title: 'Web-Chat',
      subtitle: 'Real-Time Chat Application',
      description: 'A full-stack real-time chat application with user authentication, instant messaging, and image sharing capabilities.',
      gradient: 'from-blue-500 to-purple-500',
      icon: MessageCircle,
      tags: ['Node.js', 'Express', 'MongoDB', 'React', 'Socket.io'],
      github: 'https://github.com/Harsha-T-G/web-chat',
      liveUrl: 'https://web-chat-backend.netlify.app',
      highlights: [
        'Implemented secure JWT & bcrypt authentication',
        'Real-time one-to-one messaging with Socket.IO',
        'Cloudinary integration for image uploads',
        'MongoDB schema design for users & messages',
        'RESTful API endpoints with Express.js',
        'Responsive React frontend',
      ],
    },
    {
      id: 3,
      title: 'Zone-Based Vehicle Speed Control',
      subtitle: 'Speed Control in Sensitive Zones',
      description: 'An IoT-based system to monitor and regulate vehicle speeds in sensitive zones like schools, traffic signals, and road curves.',
      gradient: 'from-rose-500 to-pink-500',
      icon: Car,
      tags: ['IoT', 'RFID', 'Microcontrollers', 'Sensors'],
      highlights: [
        'Line-following robotic vehicle implementation',
        'RFID-based zone detection system',
        'Automatic speed control in simulated zones',
        'School areas and traffic signal detection',
        'Real-time alerts for speed violations',
        'Automated speed regulation with microcontrollers',
      ],
    },
    {
      id: 4,
      title: 'Fast React Pizza',
      subtitle: 'Pizza Ordering Platform',
      description: 'A modern web application for ordering pizzas, built with React. Features dynamic menus, cart management, and order tracking with a responsive design.',
      gradient: 'from-red-500 to-orange-500',
      icon: Pizza,
      tags: ['React', 'JavaScript', 'React Router', 'Tailwind CSS'],
      github: 'https://github.com/Harsha-T-G/react-pizza-shop',
      liveUrl: 'https://fast-del-pizzas.netlify.app/',
      highlights: [
        'Dynamic pizza menus with real-time updates',
        'Cart management and order tracking',
        'Client-side navigation with React Router',
        'Component-based architecture for maintainability',
        'Mobile responsive design with Tailwind CSS',
      ],
    },
    {
      id: 5,
      title: 'WorldWise',
      subtitle: 'Track Your Adventures',
      description: 'An interactive world map application to track visited cities, plan travel adventures, and share routes with others.',
      gradient: 'from-emerald-500 to-cyan-500',
      icon: MapPin,
      tags: ['React.js', 'Leaflet API', 'Context API', 'Vite'],
      github: 'https://github.com/Harsha-T-G/World-wise-React',
      highlights: [
        'Interactive world map with Leaflet API',
        'Mark and save visited cities with notes',
        'Share travel routes and adventures',
        'React Router for seamless navigation',
        'Context API & useReducer state management',
        'Fast builds with Vite',
      ],
    },
  ];

  return (
    <section id="portfolio" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles size={16} className="text-primary" />
            <span className="text-sm font-semibold text-primary">Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my recent work and technical capabilities
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {projects.map((project) => {
            const IconComponent = project.icon;
            return (
              <div 
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group bg-background rounded-xl overflow-hidden shadow-md border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                {/* Project Header */}
                <div className={`h-28 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <IconComponent size={36} className="text-white/30" />
                  </div>
                  <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="px-2 py-1 bg-white/90 text-foreground rounded text-xs font-medium shadow-lg">
                      View →
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3">
                  <h3 className="text-sm font-bold text-foreground mb-0.5 group-hover:text-primary transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-xs mb-2 line-clamp-1">{project.subtitle}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-2">
                    {project.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-1.5 py-0.5 bg-secondary text-secondary-foreground rounded text-[10px] font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Github size={11} />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink size={11} />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All CTA */}
        <div className="mt-12 text-center">
          <a 
            href="https://github.com/Harsha-T-G"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-xl font-semibold border border-border hover:border-primary/30 hover:bg-primary/5 transition-all"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-background rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl border border-border"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`h-32 bg-gradient-to-br ${selectedProject.gradient} relative`}>
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <X size={20} />
              </button>
              <div className="absolute -bottom-8 left-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${selectedProject.gradient} flex items-center justify-center shadow-xl border-4 border-background`}>
                  <selectedProject.icon size={28} className="text-white" />
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 pt-12">
              <h3 className="text-2xl font-bold text-foreground mb-1">{selectedProject.title}</h3>
              <p className="text-muted-foreground mb-4">{selectedProject.subtitle}</p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-muted-foreground mb-6">{selectedProject.description}</p>

              {/* Highlights */}
              <h4 className="font-semibold text-foreground mb-3">Key Features</h4>
              <ul className="space-y-2 mb-6">
                {selectedProject.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground text-sm">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Actions */}
              <div className="flex gap-4 pt-4 border-t border-border">
                {selectedProject.github && (
                  <a 
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all"
                  >
                    <Github size={18} />
                    GitHub
                  </a>
                )}
                {selectedProject.liveUrl && (
                  <a 
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-xl font-semibold border border-border hover:border-primary/30 hover:bg-primary/5 transition-all"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;
