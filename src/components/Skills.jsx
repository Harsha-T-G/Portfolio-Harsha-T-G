import { Sparkles } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'JavaScript', 'C'],
    },
    {
      title: 'Web Development',
      skills: ['React.js', 'Node.js', 'Express.js', 'HTML', 'CSS', 'MongoDB', 'MySQL'],
    },
    {
      title: 'Tools & Frameworks',
      skills: ['Git', 'Tailwind CSS', 'Bootstrap', 'Socket.io', 'Redux', 'Vite', 'Postman'],
    },
    {
      title: 'CS Fundamentals',
      skills: ['Data Structures', 'Algorithms', 'DBMS', 'Operating Systems', 'Computer Networking'],
    },
    {
      title: 'Other',
      skills: ['REST APIs', 'JWT', 'bcrypt', 'Cloudinary', 'Leaflet.js'],
    },
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles size={16} className="text-primary" />
            <span className="text-sm font-semibold text-primary">Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Technical Expertise
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I work with
          </p>
        </div>

        {/* Skills by Category */}
        <div className="space-y-8">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-lg font-semibold text-foreground mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span 
                    key={skill} 
                    className="px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium border border-border hover:border-primary/30 hover:bg-primary/5 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;