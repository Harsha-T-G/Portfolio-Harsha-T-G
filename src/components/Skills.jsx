import { Code, Globe, Wrench, BookOpen, Sparkles } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      gradient: 'from-blue-500 to-indigo-500',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'C', level: 75 },
      ],
    },
    {
      title: 'Web Development',
      icon: Globe,
      gradient: 'from-emerald-500 to-teal-500',
      skills: [
        { name: 'React.js', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'HTML/CSS', level: 90 },
        { name: 'MongoDB', level: 75 },
        { name: 'MySQL', level: 70 },
      ],
    },
    {
      title: 'Tools & Frameworks',
      icon: Wrench,
      gradient: 'from-orange-500 to-amber-500',
      skills: [
        { name: 'Git', level: 85 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'Express.js', level: 80 },
        { name: 'Socket.io', level: 75 },
        { name: 'Redux', level: 70 },
      ],
    },
    {
      title: 'CS Fundamentals',
      icon: BookOpen,
      gradient: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Data Structures', level: 85 },
        { name: 'Algorithms', level: 80 },
        { name: 'DBMS', level: 80 },
        { name: 'OS', level: 75 },
        { name: 'Networking', level: 70 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles size={16} className="text-primary" />
            <span className="text-sm font-semibold text-primary">Skills</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Technical Expertise
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div 
                key={category.title}
                className="bg-background rounded-2xl p-6 shadow-lg border border-border hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}>
                    <IconComponent size={22} className="text-white" />
                  </div>
                  <h3 className="font-bold text-foreground text-lg">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium text-foreground">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className={`h-full bg-gradient-to-r ${category.gradient} rounded-full transition-all duration-1000`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills */}
        <div className="mt-12 text-center">
          <h3 className="font-semibold text-foreground mb-6">Also Experienced With</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {['REST APIs', 'JWT', 'bcrypt', 'Cloudinary', 'Postman', 'Vite', 'Leaflet.js', 'Bootstrap'].map((skill) => (
              <span 
                key={skill} 
                className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium border border-border hover:border-primary/30 hover:bg-primary/5 transition-all cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
