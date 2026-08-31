import { GraduationCap, Target, Code, Download, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-secondary/50 to-background" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles size={16} className="text-primary" />
            <span className="text-sm font-semibold text-primary">About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Get to Know Me
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A passionate developer with a strong foundation in computer science fundamentals
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <div className="space-y-6">
            <div className="bg-background rounded-2xl p-8 shadow-lg border border-border">
              <h3 className="text-xl font-bold text-foreground mb-4">My Story</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm a Computer Science student at <span className="text-foreground font-medium">Dr. Ambedkar Institute of Technology, Bangalore</span>, with a passion for building efficient and scalable backend systems.
                </p>
                <p>
                  I'm currently a <span className="text-foreground font-medium">Backend Software Engineer Intern at lastminute.com</span>, where I build and maintain Spring Boot microservices on the Global Hotels platform, working with REST APIs, RabbitMQ, and GitOps-based Kubernetes deployments.
                </p>
                <p>
                  My journey in programming started with Java and has expanded to include full-stack web development. I enjoy solving complex problems, tracing production issues across microservices, and applying data structures & algorithms to real-world scenarios.
                </p>
              </div>
              
              <a
                href="/Harsha_T_G.pdf"
                download="Harsha_T_G.pdf"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/25"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </div>

          {/* Info Cards */}
          <div className="space-y-4">
            {/* Education Card */}
            <div className="bg-background rounded-2xl p-6 shadow-lg border border-border hover:border-primary/30 transition-colors group">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center flex-shrink-0 group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                  <GraduationCap className="text-primary" size={26} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-lg mb-3">Education</h3>
                  
                  {/* B.E. */}
                  <div className="mb-4">
                    <p className="font-medium text-foreground">B.E. in Computer Science & Engineering</p>
                    <p className="text-muted-foreground text-sm">Dr. Ambedkar Institute of Technology, Bangalore</p>
                    <span className="inline-block mt-1 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      CGPA: 9.20 • Expected 2026
                    </span>
                  </div>
                  
                  {/* PUC */}
                  <div className="mb-4 pt-3 border-t border-border/50">
                    <p className="font-medium text-foreground">PUC (PCMB)</p>
                    <p className="text-muted-foreground text-sm">Vidyanidhi Independent PU College, Doddaballapur</p>
                    <span className="inline-block mt-1 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      95.5% • 2022
                    </span>
                  </div>
                  
                  {/* SSLC */}
                  <div className="pt-3 border-t border-border/50">
                    <p className="font-medium text-foreground">SSLC</p>
                    <p className="text-muted-foreground text-sm">Karnataka Public School, Thyamagondlu</p>
                    <span className="inline-block mt-1 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      97.12% • 2020
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Goals Card */}
            <div className="bg-background rounded-2xl p-6 shadow-lg border border-border hover:border-accent/30 transition-colors group">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center flex-shrink-0 group-hover:from-accent/20 group-hover:to-accent/10 transition-colors">
                  <Target className="text-accent" size={26} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-1">Professional Goals</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Aspiring to become a Full-Stack Engineer with expertise in building scalable, production-ready applications. Interested in system design and cloud technologies.
                  </p>
                </div>
              </div>
            </div>

            {/* Current Focus Card */}
            <div className="bg-background rounded-2xl p-6 shadow-lg border border-border hover:border-primary/30 transition-colors group">
              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center flex-shrink-0 group-hover:from-primary/20 group-hover:to-primary/10 transition-colors">
                  <Code className="text-primary" size={26} />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-lg mb-2">Current Focus</h3>
                  <ul className="space-y-1.5">
                    {[
                      'Full-stack development with React & Node.js',
                      'Data Structures & Algorithms',
                      'System Design fundamentals',
                      'Building real-time applications'
                    ].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-muted-foreground text-sm">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
