import { Globe, Server, Database, Smartphone, Zap, MessageSquare } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Frontend Development',
      description: 'Building responsive, interactive user interfaces with React.js, modern CSS frameworks, and best practices for performance.',
      features: ['React.js Applications', 'Responsive Design', 'Interactive UIs', 'Tailwind/Bootstrap'],
    },
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Creating robust server-side applications with Node.js and Express, including RESTful APIs and authentication systems.',
      features: ['Node.js/Express', 'REST APIs', 'Authentication', 'Server Logic'],
    },
    {
      icon: Database,
      title: 'Database Design',
      description: 'Designing and implementing efficient database schemas with MongoDB and MySQL for optimal data management.',
      features: ['MongoDB', 'MySQL', 'Schema Design', 'Data Modeling'],
    },
    {
      icon: MessageSquare,
      title: 'Real-Time Applications',
      description: 'Developing real-time features using Socket.IO for instant messaging, live updates, and collaborative features.',
      features: ['Socket.IO', 'Live Chat', 'Real-time Updates', 'WebSockets'],
    },
    {
      icon: Smartphone,
      title: 'Responsive Web Apps',
      description: 'Creating mobile-first, cross-device compatible web applications that work seamlessly across all screen sizes.',
      features: ['Mobile-First', 'Cross-Platform', 'PWA Ready', 'Touch Optimized'],
    },
    {
      icon: Zap,
      title: 'API Integration',
      description: 'Integrating third-party APIs and services like Cloudinary, payment gateways, and map services.',
      features: ['Third-party APIs', 'Cloudinary', 'Map Integration', 'Payment Systems'],
    },
  ];

  return (
    <section id="services" className="py-20 bg-secondary/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Services</span>
          <h2 className="section-title mt-2">What I Offer</h2>
          <p className="section-subtitle mx-auto">
            Full-stack web development services from concept to deployment
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.title}
                className="glass-card rounded-xl p-6 group hover:border-primary/30 transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <IconComponent className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold text-foreground text-lg mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-1">
                  {service.features.map((feature) => (
                    <li key={feature} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center animate-fade-in">
          <div className="glass-card rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="font-semibold text-foreground text-xl mb-3">
              Looking for a Developer?
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm currently open to internships and freelance opportunities. 
              Let's discuss how I can help bring your ideas to life.
            </p>
            <a 
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary inline-flex items-center gap-2"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
