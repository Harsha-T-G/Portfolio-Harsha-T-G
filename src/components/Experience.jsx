import { Briefcase, MapPin, Calendar, Sparkles } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Software Engineer Intern (Backend)',
      company: 'lastminute.com',
      location: 'Bengaluru, India',
      period: 'Jan 2026 – Jul 2026',
      description:
        'Worked on the Global Hotels (GH) platform, a microservices-based system responsible for managing hotel properties and powering hotel bookings for the company.',
      highlights: [
        'Developed and maintained Spring Boot microservices in the BFF (Backend for Frontend) layer using Java, building and enhancing REST APIs consumed by frontend applications.',
        'Worked with RabbitMQ for asynchronous, message-driven communication between microservices in the booking pipeline.',
        'Resolved production bugs and Jira tickets by analyzing application logs, tracing request flows across microservices, and debugging multi-table SQL queries.',
        'Collaborated with cross-functional teams (frontend, QA, and product) and senior engineers through code reviews and Agile/Scrum ceremonies.',
        'Worked on CI/CD workflows using GitLab pipelines, ArgoCD for GitOps-based Kubernetes deployments, and Rundeck for automated job scheduling.',
        'Used Grafana for log monitoring and alerting, and tested APIs with Postman during development and debugging.',
      ],
      tags: [
        'Java',
        'Spring Boot',
        'REST APIs',
        'RabbitMQ',
        'Microservices',
        'GitLab CI/CD',
        'ArgoCD',
        'Kubernetes',
        'Grafana',
        'Postman',
        'Jira',
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-secondary/30 to-background" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Sparkles size={16} className="text-primary" />
            <span className="text-sm font-semibold text-primary">Experience</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Professional Journey
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hands-on backend engineering experience building production microservices
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div key={i} className="relative sm:pl-20">
                <div className="hidden sm:flex absolute left-0 top-6 w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent items-center justify-center shadow-lg shadow-primary/25">
                  <Briefcase className="text-white" size={22} />
                </div>

                <div className="bg-background rounded-2xl p-6 sm:p-8 shadow-lg border border-border hover:border-primary/30 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground">{exp.role}</h3>
                      <p className="text-primary font-semibold text-lg">{exp.company}</p>
                    </div>
                    <div className="flex flex-col sm:items-end gap-1 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={14} />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={14} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed mb-5">{exp.description}</p>

                  <ul className="space-y-2.5 mb-6">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-muted-foreground text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-lg text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
