import { ArrowRight, Download, ChevronDown, MapPin, Calendar, Briefcase } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="section-container w-full">
        <div className="flex flex-col-reverse lg:flex-row gap-12 lg:gap-16 items-center justify-between">
          {/* Left - Content */}
          <div className="flex-1 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary rounded-full mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-sm text-muted-foreground">Available for opportunities</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-4">
              Hi, I'm{' '}
              <span className="text-primary">Harsha T G</span>
            </h1>

            <h2 className="text-xl sm:text-2xl text-muted-foreground font-medium mb-6">
              Computer Science Student & Aspiring Full-Stack Engineer
            </h2>

            <p className="text-muted-foreground text-lg mb-8 max-w-xl leading-relaxed">
              Skilled in Java, Web Development, and Problem-Solving. Passionate about building 
              scalable applications and applying data structures & algorithms to real-world problems.
            </p>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-3 mb-8">
              {['Java', 'React.js', 'Node.js', 'MongoDB'].map((tech) => (
                <span key={tech} className="skill-badge">
                  {tech}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button 
                onClick={() => scrollToSection('#portfolio')}
                className="btn-primary inline-flex items-center gap-2"
              >
                View Portfolio
                <ArrowRight size={18} />
              </button>
              <button 
                onClick={() => scrollToSection('#contact')}
                className="btn-secondary inline-flex items-center gap-2"
              >
                Contact Me
              </button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-primary" />
                <span>B.E. CSE — Expected 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                <span>Bangalore, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-primary" />
                <span>Open to Internships</span>
              </div>
            </div>
          </div>

          {/* Right - Profile Image */}
          <div className="flex-shrink-0 flex justify-center animate-fade-in animation-delay-200">
            <div className="relative">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 blur-xl scale-110" />
              
              {/* Profile image container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-background shadow-2xl ring-1 ring-border">
                {/* Placeholder - Replace with actual image */}
                <div className="w-full h-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-primary/20 rounded-full flex items-center justify-center mb-4">
                      <span className="text-4xl sm:text-5xl font-bold text-primary">H</span>
                    </div>
                    <p className="text-sm text-muted-foreground px-4">
                      Replace with your photo
                    </p>
                  </div>
                </div>
                {/* When you have an actual image, use:
                <img 
                  src="/path-to-your-image.jpg" 
                  alt="Harsha T G — profile photo"
                  className="w-full h-full object-cover"
                />
                */}
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 glass-card rounded-xl px-4 py-3 animate-scale-in animation-delay-500">
                <p className="text-sm font-semibold text-foreground">Full-Stack Developer</p>
                <p className="text-xs text-muted-foreground">Web Development</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
          <button 
            onClick={() => scrollToSection('#about')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Scroll to about section"
          >
            <ChevronDown size={28} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
