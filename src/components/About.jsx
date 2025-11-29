import { GraduationCap, Target, Code, Download } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">About Me</span>
          <h2 className="section-title mt-2">Get to Know Me</h2>
          <p className="section-subtitle mx-auto">
            A passionate developer with a strong foundation in computer science fundamentals
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio Section */}
          <div className="space-y-6 animate-fade-in">
            <div className="prose prose-slate max-w-none">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I'm a Computer Science student at Dr. Ambedkar Institute of Technology, Bangalore, 
                with a passion for building efficient and scalable web applications. My journey in 
                programming started with Java and has expanded to include full-stack web development.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                I enjoy solving complex problems and applying data structures & algorithms to 
                real-world scenarios. Currently, I'm focusing on mastering full-stack technologies 
                and contributing to open-source projects.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, participating in 
                coding competitions on LeetCode, or learning about system design and software architecture.
              </p>
            </div>

            {/* Download Resume Button */}
            <button className="btn-primary inline-flex items-center gap-2 mt-4">
              <Download size={18} />
              Download Resume
            </button>
            <p className="text-xs text-muted-foreground">
              * Add your resume PDF link to enable download
            </p>
          </div>

          {/* Education & Goals Cards */}
          <div className="space-y-6 animate-fade-in animation-delay-200">
            {/* Education Card */}
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">Education</h3>
                  <p className="font-medium text-foreground">
                    Bachelor of Engineering in Computer Science and Engineering
                  </p>
                  <p className="text-muted-foreground">
                    Dr. Ambedkar Institute of Technology, Bangalore
                  </p>
                  <p className="text-sm text-primary mt-2">Expected Graduation: 2026</p>
                </div>
              </div>
            </div>

            {/* Goals Card */}
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Target className="text-accent" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">Professional Goals</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Aspiring to become a Full-Stack Engineer with expertise in building scalable, 
                    production-ready applications. Interested in system design, cloud technologies, 
                    and contributing to impactful software products.
                  </p>
                </div>
              </div>
            </div>

            {/* Current Focus Card */}
            <div className="glass-card rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Code className="text-primary" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-lg mb-2">Current Focus</h3>
                  <ul className="text-muted-foreground space-y-1">
                    <li>• Full-stack development with React & Node.js</li>
                    <li>• Data Structures & Algorithms</li>
                    <li>• System Design fundamentals</li>
                    <li>• Building real-time applications</li>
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
