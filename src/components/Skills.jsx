import { Sparkles } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['Java', 'C', 'JavaScript', 'SQL'],
    },
    {
      title: 'Backend & Frameworks',
      skills: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Spring Security', 'REST APIs', 'Node.js', 'Express.js'],
    },
    {
      title: 'Web Technologies',
      skills: ['HTML', 'CSS', 'React.js'],
    },
    {
      title: 'Databases',
      skills: ['MySQL', 'MongoDB', 'Supabase'],
    },
    {
      title: 'Tools & Platforms',
      skills: ['Git', 'GitLab', 'Docker', 'Kubernetes', 'ArgoCD', 'Rundeck', 'Postman', 'Grafana', 'Jira', 'RabbitMQ', 'Cloudinary'],
    },
    {
      title: 'Core CS Concepts',
      skills: ['DSA', 'Operating Systems', 'DBMS', 'Computer Networks'],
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