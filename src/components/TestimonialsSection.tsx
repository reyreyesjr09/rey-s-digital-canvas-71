import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Rey transformed our lead generation process with his automation expertise. Our response time dropped from hours to minutes, and our conversion rate increased by 40%.",
    name: "Sarah Johnson",
    role: "Real Estate Agency Owner",
    avatar: "SJ",
  },
  {
    quote: "The GoHighLevel CRM setup Rey built for us is exceptional. Everything from email sequences to appointment booking works seamlessly. Highly recommended!",
    name: "Michael Chen",
    role: "Marketing Director",
    avatar: "MC",
  },
  {
    quote: "Working with Rey on our n8n automation was a game-changer. His attention to detail and understanding of our workflow needs was impressive.",
    name: "Emily Rodriguez",
    role: "Startup Founder",
    avatar: "ER",
  },
  {
    quote: "Rey's technical support and virtual assistance helped us scale our operations efficiently. He's reliable, proactive, and always delivers quality work.",
    name: "David Thompson",
    role: "E-commerce Business Owner",
    avatar: "DT",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Client <span className="text-gradient">Testimonials</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            What clients say about working with me.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
              className="p-8 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 relative"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />

              {/* Quote Text */}
              <p className="text-foreground/90 text-lg leading-relaxed mb-6 relative z-10">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-display font-semibold text-primary">
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className="font-display font-semibold text-foreground">
                    {testimonial.name}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
