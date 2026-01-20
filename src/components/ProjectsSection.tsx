import { motion } from 'framer-motion';
import { ExternalLink, Github, Folder } from 'lucide-react';

const projects = [
  {
    title: 'AI Lead Automation System',
    description: 'Multi-step n8n workflow automating lead capture, data filtering, and CRM synchronization with API connections.',
    tags: ['n8n', 'API Integration', 'CRM'],
    github: '#',
    live: '#',
  },
  {
    title: 'GoHighLevel CRM Funnel',
    description: 'Complete CRM setup with automated email sequences, appointment booking, and pipeline management for a real estate client.',
    tags: ['GoHighLevel', 'Email Marketing', 'Automation'],
    github: '#',
    live: '#',
  },
  {
    title: 'Zapier Form Processor',
    description: 'Advanced Zapier automation with formatters, delays, paths, and webhooks for seamless form processing and notifications.',
    tags: ['Zapier', 'Webhooks', 'Forms'],
    github: '#',
    live: '#',
  },
  {
    title: 'WordPress Business Site',
    description: 'Modern, responsive business website built with WordPress and Elementor, optimized for speed and SEO.',
    tags: ['WordPress', 'Elementor', 'SEO'],
    github: '#',
    live: '#',
  },
  {
    title: 'Make.com Error Handler',
    description: 'Robust Make.com scenarios with error handling, looping, and multi-app integrations for data processing.',
    tags: ['Make.com', 'Error Handling', 'Integration'],
    github: '#',
    live: '#',
  },
  {
    title: 'AI Prompt Engineering Suite',
    description: 'Custom AI prompts engineered for data processing, customer query handling, and automated response generation.',
    tags: ['AI', 'Prompt Engineering', 'NLP'],
    github: '#',
    live: '#',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-navy-light/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A selection of automation projects and web solutions I've built for clients.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 flex flex-col"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Folder className="w-6 h-6 text-primary" />
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.live}
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <h3 className="font-display text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs font-mono text-primary/80 bg-primary/5 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
