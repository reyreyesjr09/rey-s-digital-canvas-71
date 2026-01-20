import { motion } from 'framer-motion';
import { Workflow, Globe, Bot, Database, Zap, Code } from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'Custom AI-powered workflows using n8n, Zapier, and Make.com to automate repetitive tasks and boost productivity.',
  },
  {
    icon: Workflow,
    title: 'No-Code Solutions',
    description: 'Build complex automations without code using GoHighLevel, Zapier paths, webhooks, and API integrations.',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Modern, responsive websites built with WordPress, Elementor, and custom solutions tailored to your needs.',
  },
  {
    icon: Database,
    title: 'CRM Implementation',
    description: 'Full GoHighLevel CRM setup including pipelines, funnels, email sequences, and appointment booking systems.',
  },
  {
    icon: Zap,
    title: 'Lead Generation',
    description: 'Strategic lead generation campaigns with cold/warm calling, qualification, and CRM data management.',
  },
  {
    icon: Code,
    title: 'Technical Support',
    description: 'Comprehensive virtual assistance including email management, troubleshooting, and process optimization.',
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

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-navy-light/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            What I <span className="text-gradient">Offer</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Leveraging years of experience and cutting-edge tools to deliver solutions 
            that save time and drive results.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
