import { ArrowRight, Download, MapPin, Calendar, Briefcase } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Left Content */}
          <div className="flex-1 w-full lg:w-auto">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-green-600">Available for opportunities</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-6">
              Hi, I'm{' '}
              <span className="text-gradient">Harsha T G</span>
            </h1>

            <h2 className="text-xl sm:text-2xl text-muted-foreground font-medium mb-6">
              Computer Science Student &{' '}
              <span className="text-foreground">Aspiring Full-Stack Engineer</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-lg">
              Skilled in <span className="text-foreground font-medium">Java</span>, <span className="text-foreground font-medium">Web Development</span>, and <span className="text-foreground font-medium">Problem-Solving</span>. Passionate about building scalable applications.
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-10">
              {['Java', 'React.js', 'Node.js', 'MongoDB', 'Tailwind'].map((tech) => (
                <span 
                  key={tech} 
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium border border-border hover:border-primary/30 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button 
                onClick={() => scrollToSection('#portfolio')}
                className="group px-7 py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-1 flex items-center gap-2"
              >
                View Portfolio
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="/Harsha_TG_Resume.pdf"
                download="Harsha_TG_Resume.pdf"
                className="px-7 py-3.5 bg-secondary text-secondary-foreground rounded-xl font-semibold border-2 border-border hover:border-primary/30 hover:bg-secondary/80 transition-all flex items-center gap-2"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar size={14} className="text-primary" />
                </div>
                <span>B.E. CSE — 2026</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin size={14} className="text-primary" />
                </div>
                <span>Bangalore, India</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Briefcase size={14} className="text-accent" />
                </div>
                <span>Open to Internships</span>
              </div>
            </div>
          </div>

          {/* Right - Profile Image */}
          <div className="flex-shrink-0 w-full lg:w-auto flex justify-center">
            <div className="relative">
              {/* Decorative elements */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full opacity-20" />
              
              {/* Profile container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 rounded-full overflow-hidden border-4 border-background shadow-2xl">
                {/* Placeholder */}
                <div className="w-full h-full bg-gradient-to-br from-secondary to-muted flex flex-col items-center justify-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mb-4 shadow-lg">
                    <span className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white">H</span>
                  </div>
                  <p className="text-muted-foreground text-sm font-medium">Your Photo Here</p>
                </div>
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-4 left-4 sm:-left-4 bg-background rounded-2xl px-5 py-4 shadow-xl border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xl">
                    💻
                  </div>
                  <div>
                    <p className="font-bold text-foreground text-sm">Full-Stack Dev</p>
                    <p className="text-xs text-muted-foreground">Web Development</p>
                  </div>
                </div>
              </div>

              {/* Experience Badge */}
              <div className="absolute -top-2 right-4 sm:-right-4 bg-background rounded-xl px-4 py-2 shadow-xl border border-border">
                <p className="text-2xl font-bold text-primary">2+</p>
                <p className="text-xs text-muted-foreground">Projects</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
