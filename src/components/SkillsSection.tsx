import { motion } from 'framer-motion';
import { skillGroups } from '@/data/resume';

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding bg-navy-light/30 lg:bg-transparent">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Skills &amp; <span className="text-gradient">Tools</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            The platforms and tools I use day to day to design, build and run automations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="p-6 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold text-foreground mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono text-primary/90 bg-primary/5 border border-primary/20 px-2 py-1 rounded"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
