import { motion } from 'framer-motion';
import { Briefcase, Calendar, Award } from 'lucide-react';
import { experiences, certificationGroups } from '@/data/resume';

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Professional <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            15+ years of delivering results across customer service, sales, technical support and AI automation.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2 hidden md:block" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 md:mb-16 ${
                index % 2 === 0 ? 'md:pr-8 md:mr-auto md:w-1/2' : 'md:pl-8 md:ml-auto md:w-1/2'
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`hidden md:block absolute top-0 w-4 h-4 rounded-full bg-primary border-4 border-background ${
                  index % 2 === 0 ? '-right-2' : '-left-2'
                }`}
              />

              <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <Briefcase className="w-5 h-5 text-primary" />
                  <span className="text-primary font-medium text-sm">{exp.company}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {exp.title}
                </h3>

                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                </div>

                <ul className="space-y-2 text-muted-foreground">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="text-sm leading-relaxed flex gap-2">
                      <span aria-hidden="true">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <h3 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
            Certifications &amp; Training
          </h3>

          <div className="space-y-10">
            {certificationGroups.map((group) => (
              <div key={group.heading} className="text-center">
                <h4
                  className={`font-display text-lg font-semibold mb-1 flex items-center justify-center gap-2 ${
                    group.highlight ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  {group.highlight && <Award className="w-5 h-5" />}
                  {group.heading}
                </h4>
                {group.note && (
                  <p className="text-muted-foreground text-sm mb-4">{group.note}</p>
                )}
                <div className="flex flex-wrap justify-center gap-3">
                  {group.items.map((cert, index) => (
                    <motion.span
                      key={cert}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className={`px-4 py-2 rounded-full text-sm border transition-colors ${
                        group.highlight
                          ? 'bg-primary/10 text-foreground border-primary/50 hover:border-primary'
                          : 'bg-secondary text-muted-foreground border-border hover:border-primary/50'
                      }`}
                    >
                      {cert}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
