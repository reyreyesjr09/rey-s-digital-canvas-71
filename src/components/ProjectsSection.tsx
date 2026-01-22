import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Folder } from 'lucide-react';
import ProjectGallery from './ProjectGallery';

interface Project {
  title: string;
  description: string;
  tags: string[];
  thumbnails: string[];
}

const projects: Project[] = [
  {
    title: 'AI Lead Automation System',
    description: 'Multi-step n8n workflow automating lead capture, data filtering, and CRM synchronization with advanced API connections and real-time notifications.',
    tags: ['n8n', 'API Integration', 'CRM'],
    thumbnails: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=450&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=450&fit=crop',
    ],
  },
  {
    title: 'GoHighLevel CRM Funnel',
    description: 'Complete CRM setup with automated email sequences, appointment booking, and pipeline management for a real estate client with 300% increase in lead conversion.',
    tags: ['GoHighLevel', 'Email Marketing', 'Automation'],
    thumbnails: [
      'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=800&h=450&fit=crop',
      'https://images.unsplash.com/photo-1552581234-26160f608093?w=800&h=450&fit=crop',
    ],
  },
  {
    title: 'Zapier Form Processor',
    description: 'Advanced Zapier automation with formatters, delays, paths, and webhooks for seamless form processing, lead scoring, and multi-channel notifications.',
    tags: ['Zapier', 'Webhooks', 'Forms'],
    thumbnails: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=450&fit=crop',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=450&fit=crop',
      'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=450&fit=crop',
    ],
  },
  {
    title: 'WordPress Business Site',
    description: 'Modern, responsive business website built with WordPress and Elementor, optimized for speed and SEO with custom integrations and lead capture forms.',
    tags: ['WordPress', 'Elementor', 'SEO'],
    thumbnails: [
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=450&fit=crop',
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=800&h=450&fit=crop',
    ],
  },
  {
    title: 'Make.com Error Handler',
    description: 'Robust Make.com scenarios with error handling, looping, and multi-app integrations for data processing across 15+ connected platforms.',
    tags: ['Make.com', 'Error Handling', 'Integration'],
    thumbnails: [
      'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&h=450&fit=crop',
    ],
  },
  {
    title: 'AI Prompt Engineering Suite',
    description: 'Custom AI prompts engineered for data processing, customer query handling, and automated response generation with 95% accuracy rate.',
    tags: ['AI', 'Prompt Engineering', 'NLP'],
    thumbnails: [
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=450&fit=crop',
      'https://images.unsplash.com/photo-1675271591211-126ad94e495d?w=800&h=450&fit=crop',
      'https://images.unsplash.com/photo-1676277791608-ac54525aa94d?w=800&h=450&fit=crop',
    ],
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
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openGallery = (project: Project) => {
    setSelectedProject(project);
    setGalleryOpen(true);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
    setSelectedProject(null);
  };

  return (
    <>
      <section id="projects" className="section-padding relative overflow-hidden">
        {/* Background grid pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--primary)) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--primary)) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
        
        {/* Gradient overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at top, hsl(var(--primary) / 0.05) 0%, transparent 50%)',
          }}
        />

        <div className="container-custom relative z-10">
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
                className="group relative rounded-xl bg-card border border-border 
                  hover:border-primary/50 transition-all duration-300 flex flex-col overflow-hidden"
                style={{ 
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
                  style={{
                    boxShadow: '0 0 40px hsl(var(--primary) / 0.3), inset 0 0 40px hsl(var(--primary) / 0.05)',
                  }}
                />

                {/* Thumbnails Grid */}
                <div className="relative p-4 pb-0">
                  <div className={`grid gap-2 ${
                    project.thumbnails.length === 1 
                      ? 'grid-cols-1' 
                      : project.thumbnails.length === 2 
                        ? 'grid-cols-2' 
                        : 'grid-cols-3'
                  }`}>
                    {project.thumbnails.slice(0, 3).map((thumb, i) => (
                      <motion.button
                        key={i}
                        onClick={() => openGallery(project)}
                        className="relative aspect-video rounded-lg overflow-hidden cursor-pointer
                          border border-border/50 hover:border-primary/50 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <img
                          src={thumb}
                          alt={`${project.title} thumbnail ${i + 1}`}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                        {/* Overlay on hover */}
                        <div className="absolute inset-0 bg-primary/0 hover:bg-primary/20 
                          transition-colors duration-300 flex items-center justify-center">
                          <Eye 
                            size={20} 
                            className="text-white opacity-0 group-hover:opacity-100 
                              transition-opacity duration-300 drop-shadow-lg" 
                          />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center 
                      group-hover:bg-primary/20 transition-colors border border-primary/20">
                      <Folder className="w-5 h-5 text-primary" />
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-bold text-foreground mb-2 
                    group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono text-primary/80 bg-primary/5 
                          border border-primary/20 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* View Screenshots Button */}
                  <motion.button
                    onClick={() => openGallery(project)}
                    className="w-full py-2.5 px-4 rounded-lg bg-primary/10 border border-primary/30
                      text-primary font-medium text-sm
                      hover:bg-primary hover:text-primary-foreground
                      transition-all duration-300 flex items-center justify-center gap-2"
                    whileHover={{ 
                      boxShadow: '0 0 20px hsl(var(--primary) / 0.4)',
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Eye size={16} />
                    View Screenshots
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery Modal */}
      {selectedProject && (
        <ProjectGallery
          images={selectedProject.thumbnails}
          isOpen={galleryOpen}
          onClose={closeGallery}
          projectTitle={selectedProject.title}
        />
      )}
    </>
  );
};

export default ProjectsSection;
