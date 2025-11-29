import { Code, Globe, Wrench, BookOpen } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      color: 'primary',
      skills: [
        { name: 'Java', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'C', level: 75 },
      ],
    },
    {
      title: 'Web Development',
      icon: Globe,
      color: 'accent',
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
      color: 'primary',
      skills: [
        { name: 'Git', level: 85 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'Bootstrap', level: 80 },
        { name: 'Postman', level: 75 },
        { name: 'Redux Toolkit', level: 70 },
        { name: 'Cloudinary', level: 70 },
      ],
    },
    {
      title: 'CS Fundamentals',
      icon: BookOpen,
      color: 'accent',
      skills: [
        { name: 'Data Structures', level: 85 },
        { name: 'Algorithms', level: 80 },
        { name: 'Operating Systems', level: 75 },
        { name: 'DBMS', level: 80 },
        { name: 'Computer Networking', level: 70 },
      ],
    },
  ];

  const SkillBar = ({ name, level }) => (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-foreground">{name}</span>
        <span className="text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div 
          className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">Skills</span>
          <h2 className="section-title mt-2">Technical Expertise</h2>
          <p className="section-subtitle mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <div 
                key={category.title}
                className={`glass-card rounded-xl p-6 animate-fade-in`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    category.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10'
                  }`}>
                    <IconComponent 
                      size={20} 
                      className={category.color === 'primary' ? 'text-primary' : 'text-accent'} 
                    />
                  </div>
                  <h3 className="font-semibold text-foreground text-lg">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills Tags */}
        <div className="mt-12 text-center animate-fade-in animation-delay-500">
          <h3 className="font-semibold text-foreground mb-4">Also Familiar With</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {['Express.js', 'Socket.io', 'REST APIs', 'Vite', 'npm', 'JWT', 'bcrypt', 'Leaflet'].map((skill) => (
              <span key={skill} className="skill-badge">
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
