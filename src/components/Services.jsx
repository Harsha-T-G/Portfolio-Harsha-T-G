import { Globe, Server, Database, Smartphone, Zap, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Frontend Development',
      description: 'Building responsive, interactive user interfaces with React.js and modern CSS frameworks.',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Server,
      title: 'Backend Development',
      description: 'Creating robust server-side applications with Node.js, Express, and RESTful APIs.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Database,
      title: 'Database Design',
      description: 'Designing efficient database schemas with MongoDB and MySQL for optimal data management.',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: MessageSquare,
      title: 'Real-Time Apps',
      description: 'Developing real-time features using Socket.IO for instant messaging and live updates.',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Creating mobile-first, cross-device compatible web applications for all screen sizes.',
      gradient: 'from-indigo-500 to-violet-500',
    },
    {
      icon: Zap,
      title: 'API Integration',
      description: 'Integrating third-party APIs like Cloudinary, payment gateways, and map services.',
      gradient: 'from-amber-500 to-yellow-500',
    },
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-secondary/30 to-background" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles size={16} className="text-primary" />
            <span className="text-sm font-semibold text-primary">Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What I Offer
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Full-stack web development services from concept to deployment
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.title}
                className="group bg-background rounded-2xl p-6 shadow-lg border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                  <IconComponent className="text-white" size={26} />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-2xl p-8 border border-border">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">
              Looking for a Developer?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              I'm currently open to internships and freelance opportunities. Let's bring your ideas to life!
            </p>
            <a 
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 group"
            >
              Get in Touch
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
