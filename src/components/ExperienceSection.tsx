import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';

const experiences = [
  {
    title: 'AI Automation Projects',
    company: 'Technical Virtual Assistants PH',
    period: 'December 2025 – Present',
    responsibilities: [
      'Built multi-step n8n workflows automating lead capture → data filtering → CRM sync with API connections',
      'Created Zapier automations with formatters, delays, paths, and webhooks for form processing',
      'Designed Make.com scenarios including error handling, looping, and app integrations',
      'Developed GoHighLevel CRM funnels with automated email sequences and pipeline management',
      'Engineered custom AI prompts for data processing and customer query handling',
    ],
  },
  {
    title: 'Virtual Assistant & Lead Generation Specialist',
    company: 'Various Clients (Freelance/Remote)',
    period: 'August 2015 – December 2025 (Present)',
    responsibilities: [
      'Delivered comprehensive virtual assistance including email management, appointment booking, and social media campaigns',
      'Specialized in credit repair management (2017–2022): Full credit report assessments, dispute letters, and professional consultations',
      'Generated and qualified leads through cold/warm calling and outbound campaigns',
      'Streamlined administrative tasks using Podio, Trello, Asana, and Google Apps',
    ],
  },
  {
    title: 'Technical Support & Customer Service',
    company: 'VXI Global, Google, & Others',
    period: 'June 2009 – August 2015',
    responsibilities: [
      'Provided Tier 2 technical support for internet, phone, cable services, and Chromecast devices',
      'Resolved complex issues via phone and email while maintaining high customer satisfaction',
      'Handled billing, troubleshooting, warranty processes, and escalations',
    ],
  },
];

const certifications = [
  'WordPress Web Page Building and Maintenance – January 2026',
  'GoHighLevel CRM Full Training – December 2025',
  'AI Automation with n8n Full Training – December 2025',
  'Prompt Engineering Full Training – December 2025',
  'No-Code Automation with Make.com – December 2025',
  'No-Code Automation with Zapier – November 2025',
];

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
            15+ years of delivering results across customer service, sales, and technical support.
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
                index % 2 === 0 ? 'md:pr-8 md:text-right md:mr-auto md:w-1/2' : 'md:pl-8 md:ml-auto md:w-1/2'
              }`}
            >
              {/* Timeline dot */}
              <div 
                className={`hidden md:block absolute top-0 w-4 h-4 rounded-full bg-primary border-4 border-background ${
                  index % 2 === 0 ? '-right-2' : '-left-2'
                }`}
              />

              <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors">
                <div className={`flex items-center gap-2 mb-3 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                  <Briefcase className="w-5 h-5 text-primary" />
                  <span className="text-primary font-medium text-sm">{exp.company}</span>
                </div>
                
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {exp.title}
                </h3>
                
                <div className={`flex items-center gap-2 text-muted-foreground text-sm mb-4 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                </div>

                <ul className={`space-y-2 text-muted-foreground ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="text-sm leading-relaxed">
                      • {resp}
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
          <h3 className="font-display text-2xl font-bold text-foreground mb-6 text-center">
            Certifications
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {certifications.map((cert, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="px-4 py-2 rounded-full bg-secondary text-sm text-muted-foreground border border-border hover:border-primary/50 transition-colors"
              >
                {cert}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
